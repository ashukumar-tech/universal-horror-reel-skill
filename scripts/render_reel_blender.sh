#!/usr/bin/env bash
# One-command Blender EEVEE / Cycles Horror Reel Renderer & Instagram MP4 Muxer
# Usage: ./scripts/render_reel_blender.sh <project_dir> [eevee|cycles] [output_mp4]
set -euo pipefail

PROJ="${1:-.}"
MODE="${2:-eevee}"
OUT="${3:-$PROJ/renders/final-blender-$MODE.mp4}"
SAMPLES="${SAMPLES:-28}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

mkdir -p "$PROJ/renders/blender_frames" "$(dirname "$OUT")"

echo "[1/3] Synthesizing procedural horror SFX & dread mix..."
(cd "$PROJ" && python3 "$ROOT/engine/mix.py")

echo "[2/3] Rendering 1080x1920 30fps frames in Blender ($MODE, samples=$SAMPLES)..."
blender -b --factory-startup --python "$ROOT/blender-engine/render_blender.py" -- \
  --project "$PROJ" --mode "$MODE" --samples "$SAMPLES" --render

echo "[3/3] Muxing Blender frames + horror audio -> $OUT"
ffmpeg -v error -y -framerate 30 -i "$PROJ/renders/blender_frames/frame_%05d.jpg" \
  -i "$PROJ/data/mix.wav" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"

ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of compact "$OUT"
echo "Done: $OUT"
