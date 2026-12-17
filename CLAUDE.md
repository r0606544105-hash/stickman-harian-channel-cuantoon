# Stickman Harian — panduan untuk sesi Claude (termasuk run terjadwal)

Channel: video stickman lucu, 2 video per hari. Video **pagi** siap **07.00 WIB**, video **siang** siap **12.00 WIB** (Asia/Jakarta).
Format: 9:16, 1080×1920, 30 fps, durasi 30–50 detik, ditutup CTA "+ FOLLOW". Animasi 100% kode lewat skill
`creative-aldi-stickman-animation` (tanpa AI image/video generator). Bahasa interaksi: Indonesia santai.

## Bahan
- `naskah/jadwal.json` — 56 naskah (17 Des 2026 – 13 Jan 2027), field `date`, `slot` (pagi/siang), `title`, `text`.
  Ambil: `python3 tools/naskah.py <YYYY-MM-DD> <pagi|siang> --out <file>`. **Jangan mengubah isi naskah.**
- Suara: Google Gemini TTS, suara **Achird** (pilihan pemilik channel). `tools/tts_gemini.py` — API key disuntikkan proxy
  (network secret `generativelanguage.googleapis.com`, header `x-goog-api-key`); tidak ada env var yang perlu diisi.
  Model utama **gemini-3.8-flash-tts** (pilihan pemilik channel, kualitas terbaik). Cadangan 2.5-flash HANYA bila kuota
  harian 3.8 (10 req, paket gratis) habis — sebutkan di ringkasan bila cadangan terpakai. (2.5-pro tidak punya kuota gratis.)
  **Jangan generate ulang tanpa alasan**: kuota kecil.
- Contoh project yang sudah lolos QC: `projects/2026-12-17_pagi_lubang-tutup-pulpen/`, `projects/2026-12-17_siang_kantong-kecil-jeans/`.
  Salin pola dari sana (lib/common.js, struktur adegan, overlay CTA Follow).

## Langkah satu video (DATE, SLOT)
1. `bash tools/setup.sh`
2. `python3 tools/naskah.py DATE SLOT --out /tmp/naskah.txt`  (catat `title`)
3. `python3 tools/tts_gemini.py --text-file /tmp/naskah.txt --out /tmp/narasi.mp3`
   Durasi > 50 dtk → `ffmpeg -i /tmp/narasi.mp3 -filter:a atempo=<durasi/49> /tmp/narasi2.mp3` (maks 1.12).
4. `SA=$(find ~/.claude/plugins -path '*creative-aldi-stickman-animation/scripts/sa.py' | head -1)`
   `python3 $SA new <DATE>_<SLOT>_<slug-judul> --audio /tmp/narasi.mp3 --script /tmp/naskah.txt --root projects`
   lalu `python3 $SA show projects/<nama>`.
5. Muat skill `creative-aldi-stickman-animation` (Skill tool) dan ikuti alurnya: baca `docs/SCENE_API.md` &
   `visual-rules/style-rules.md`, bagi 8–11 adegan (±3–6 dtk) via `startWord`, tulis `scenes/*.js` + `scenes/lib/common.js`.
   Engine: `backend3d: "lite"` (Lite3D) + adegan 2D untuk diagram/close-up.
6. Cek: `python3 $SA build projects/<nama>` → `stills ... --res 720p`, gabung jadi satu contact sheet (ffmpeg tile) dan
   **lihat dengan Read**. Perbaiki, lalu `python3 $SA make projects/<nama> --name <DATE>_<SLOT>_<slug>`.
   Buka `render/qc/sheet_*.jpg`; perbaiki adegan bermasalah dengan `--scenes sXX`.
7. Simpan video: `bash tools/publish_video.sh projects/<nama>/exports/<file>_vN.mp4 <DATE>_<SLOT>_<slug>` → `videos/YYYY-MM/`.
   (GitHub Release tidak diizinkan dari sesi cloud; video disimpan di repo, ±11 MB per video.)
8. Tulis caption untuk posting MANUAL: `videos/YYYY-MM/<nama>.caption.md` (contoh: `videos/2026-12/*.caption.md`).
   Isi: judul YouTube Shorts (≤100 karakter, hook + emoji, akhiri `#shorts`), deskripsi 2–4 kalimat yang nyambung dengan
   cerita + slang naskah + ajakan Follow, 8–10 hashtag (selalu `#shorts #stickman #fyp` + topik), dan caption singkat TikTok/Reels.
   Jangan spoiler twist di judul secara gamblang — bikin penasaran.
9. Commit project + video (render/exports sudah di .gitignore) dan push langsung ke `main`.

## Larangan
- **Jangan upload/posting ke platform mana pun** (YouTube, TikTok, dll.) dan jangan sentuh channel "the-quiet-stickman".
  Semua posting dilakukan manual oleh pemilik channel; tugas Claude hanya membuat video + caption.

## Pelajaran yang sudah terbukti (hindari bug lama)
- Target kamera: pakai **objek karakter** (`target: hero`) — string id (`'kid0'`) membidik KAKI.
- `S.drawStickman` di overlay: jangan isi `pose` dengan string (harus objek) — cukup `{style, expr:{eyes,mouth,brows}, t}`.
- `props.wallDecal` draw: koordinat x dari −w/2..w/2, y dari −h..0 (bawah). Bungkus dengan `ctx.translate(-w/2,-h)` bila
  menggambar dari pojok kiri atas.
- Karakter duduk di balik meja: pose `sit`, `pos` di belakang meja, `height` 1.45 untuk anak.
- Partikel "aura": kecil (`size` ≤ 0.025, `count` ≤ 15) dan jangan di depan wajah.
- Caption ada di y = 0.70. Stempel/label/CTA taruh di 0.10–0.45 dan jangan menutup wajah.
- Prompt TTS memakai format `### DIRECTOR'S NOTES` / `### TRANSCRIPT`, kalau tidak instruksi gaya ikut terbaca.
- `--budget 270` hanya perlu bila perintah dibatasi waktu.

## Bila gagal
Jangan memalsukan hasil. Tulis apa yang gagal (kuota TTS, render, upload) di ringkasan akhir run dan di
`projects/<nama>/NOTES.md`, commit, push.
