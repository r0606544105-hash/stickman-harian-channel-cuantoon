#!/usr/bin/env python3
"""Gemini TTS -> MP3. The API key is injected by the environment's network proxy
(header x-goog-api-key, saved as a network secret for generativelanguage.googleapis.com),
or read from GEMINI_API_KEY if set.

Usage: tts_gemini.py --text-file naskah.txt [--voice Achird] --out out.mp3 [--model ...] [--style "..."]
"""
import argparse, base64, json, os, subprocess, sys, tempfile, urllib.request, urllib.error

API = "https://generativelanguage.googleapis.com/v1beta"
DEFAULT_STYLE = ("Read ONLY the transcript below aloud, in casual Indonesian (Jakarta slang), "
                 "relaxed, expressive and funny, like a young guy telling a hilarious story to a friend. "
                 "Fairly fast pace, small pause before each punchline. Do not read these notes.")


def call(model, text, voice, style):
    body = {
        "contents": [{"parts": [{"text": f"### DIRECTOR'S NOTES\n{style}\n\n### TRANSCRIPT\n{text}"}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}},
        },
    }
    req = urllib.request.Request(
        f"{API}/models/{model}:generateContent",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json",
                 "x-goog-api-key": os.environ.get("GEMINI_API_KEY", "proxy-injected")},
    )
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            data = json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HTTP {e.code}: {e.read().decode()[:400]}") from None
    part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
    return base64.b64decode(part["data"]), part.get("mimeType", "")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--text-file", required=True)
    p.add_argument("--voice", default="Achird")
    p.add_argument("--out", required=True)
    p.add_argument("--model", default="gemini-3.8-flash-tts,gemini-2.5-flash-preview-tts,gemini-2.5-pro-preview-tts",
                   help="comma-separated; the next model is tried when one hits its quota (HTTP 429)")
    p.add_argument("--style", default=DEFAULT_STYLE)
    a = p.parse_args()
    text = open(a.text_file, encoding="utf-8").read().strip()
    for model in a.model.split(","):
        try:
            pcm, mime = call(model.strip(), text, a.voice, a.style)
            print(f"model: {model}")
            break
        except RuntimeError as e:
            print(f"{model}: {e}", file=sys.stderr)
            if "HTTP 429" not in str(e):
                sys.exit(1)
    else:
        sys.exit("semua model TTS kena kuota")
    is_wav = pcm[:4] == b"RIFF"
    rate = 24000
    if "rate=" in mime:
        rate = int(mime.split("rate=")[1].split(";")[0])
    with tempfile.NamedTemporaryFile(suffix=".wav" if is_wav else ".pcm", delete=False) as f:
        f.write(pcm)
    src = ["-i", f.name] if is_wav else ["-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", f.name]
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *src, "-b:a", "192k", a.out], check=True)
    os.unlink(f.name)
    dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.out],
                         capture_output=True, text=True).stdout.strip()
    print(f"OK {a.out} ({float(dur):.1f}s, {mime})")


if __name__ == "__main__":
    main()
