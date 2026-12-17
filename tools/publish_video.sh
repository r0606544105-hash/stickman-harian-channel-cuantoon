#!/usr/bin/env bash
# Kompres MP4 hasil render dan simpan ke videos/YYYY-MM/<nama>.mp4 (siap di-commit).
# Usage: publish_video.sh <file_vN.mp4> <nama-tanpa-ekstensi>   mis. 2026-12-18_pagi_cokelat-meleleh
set -e
SRC=$1; NAME=$2
ROOT=$(cd "$(dirname "$0")/.." && pwd)
DIR="$ROOT/videos/${NAME:0:7}"; mkdir -p "$DIR"
ffmpeg -y -loglevel error -i "$SRC" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$DIR/$NAME.mp4"
ls -la "$DIR/$NAME.mp4"
