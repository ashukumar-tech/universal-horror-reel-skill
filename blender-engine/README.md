# Blender EEVEE / Cycles Ultra-Quality Engine

Use this mode on a local PC or Mac when you want **cinema-grade PBR skin shading, raytraced reflections, volumetric mist, and cloth physics** (ideal for a 1-episode-every-3-days release cadence).

## Install Blender (Free)
- **Windows:** `winget install BlenderFoundation.Blender`
- **macOS:** `brew install --cask blender`
- **Linux:** `sudo apt install blender` (or download Blender 4.2+/5.x from blender.org)

## Render Modes
| Mode | Flag | Quality | Speed (50s Reel) | Best For |
|---|---|---|---|---|
| **EEVEE** | `--mode eevee` | High PBR + Reflections + Fog Glow | **3–6 min** | Fast high-quality weekly/3-day reels |
| **Cycles** | `--mode cycles --samples 28` | Raytraced Pixar/Stop-Motion Realism (OpenImageDenoise) | **20–45 min** | Flagship Season 1 episodes |

## Commands
```bash
# 1. Render 4 visual QA stills first (fast)
blender -b --factory-startup --python blender-engine/render_blender.py -- \
  --project projects/ep02 --mode eevee --scale 50 --stills

# 2. Full render + procedural horror SFX + Instagram MP4 mux
./scripts/render_reel_blender.sh projects/ep02 eevee
```
