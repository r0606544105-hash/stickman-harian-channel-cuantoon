# Stickman Harian — Channel CuanToon

Pipeline video stickman lucu harian: **naskah → suara (Gemini TTS, suara Achird) → animasi kode (Lite3D/2D) → MP4 9:16**.

- Jadwal: 2 video/hari — pagi siap 07.00 WIB, siang siap 12.00 WIB.
- Naskah: `naskah/jadwal.json` (17 Des 2026 – 13 Jan 2027).
- Hasil video + caption siap salin (judul Shorts, deskripsi, hashtag): folder [`videos/`](videos/) —
  `videos/YYYY-MM/<tanggal>_<pagi|siang>_<judul>.mp4` dan `.caption.md`. Posting dilakukan manual.
- Project per video (adegan kode, storyboard, timing kata, narasi): `projects/`.
- Panduan langkah demi langkah untuk sesi Claude: `CLAUDE.md`.

```bash
python3 tools/naskah.py --list
```
