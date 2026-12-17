#!/usr/bin/env bash
# Unggah MP4 ke GitHub Release bertag video-<tanggal>. Usage: release.sh 2026-12-18 file1.mp4 [file2.mp4]
set -e
REPO=r0606544105-hash/stickman-harian-channel-cuantoon
DATE=$1; shift
TAG="video-$DATE"
ID=$(gh api "repos/$REPO/releases/tags/$TAG" --jq .id 2>/dev/null) || ID=""
if [ -z "$ID" ]; then
  ID=$(gh api "repos/$REPO/releases" -f tag_name="$TAG" -f target_commitish=main -f name="Video $DATE" -f body="Video stickman harian untuk $DATE (pagi 07.00 WIB, siang 12.00 WIB)." --jq .id)
fi
for F in "$@"; do
  N=$(basename "$F")
  OLD=$(gh api "repos/$REPO/releases/$ID/assets" --jq ".[] | select(.name==\"$N\") | .id")
  [ -n "$OLD" ] && gh api -X DELETE "repos/$REPO/releases/assets/$OLD"
  gh api -X POST "https://uploads.github.com/repos/$REPO/releases/$ID/assets?name=$N" -H "Content-Type: video/mp4" --input "$F" --jq .browser_download_url
done
