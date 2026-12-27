#!/usr/bin/env bash
# One-command Three.js 3D Horror Reel Renderer & Instagram MP4 Muxer
# Usage: ./scripts/render_reel.sh <project_dir> [output_mp4]
set -euo pipefail

PROJ="${1:-.}"
OUT="${2:-$PROJ/renders/final-reel.mp4}"
WORKERS="${WORKERS:-2}"
SAFE="${SAFE:-1}"

cd "$PROJ"
mkdir -p data renders/shots "$(dirname "$OUT")"

echo "[1/4] Extracting 3D sound cues..."
node engine/capture.mjs cues

echo "[2/4] Synthesizing procedural horror SFX & dread mix..."
python3 engine/mix.py

echo "[3/4] Rendering Three.js 3D motion shots (WORKERS=$WORKERS, SAFE=$SAFE)..."
SAFE="$SAFE" WORKERS="$WORKERS" node engine/capture.mjs video

echo "[4/4] Muxing Instagram-ready 1080x1920 30fps H.264 MP4 -> $OUT"
ffmpeg -v error -y -i renders/video.mp4 -i data/mix.wav \
  -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"

python3 engine/levels.py || true
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of compact "$OUT"
echo "Done: $OUT"
