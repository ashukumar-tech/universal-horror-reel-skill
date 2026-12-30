# Universal Horror Reel Skill (`v1.1.0` — Dual-Engine)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Fast Mode: Three.js](https://img.shields.io/badge/Fast_Mode-Three.js-black.svg)](https://threejs.org/)
[![Ultra Mode: Blender EEVEE/Cycles](https://img.shields.io/badge/Ultra_Mode-Blender_EEVEE_%2F_Cycles-orange.svg)](https://www.blender.org/)
[![AI Agents](https://img.shields.io/badge/Works_With-Antigravity_%7C_Claude_Code_%7C_Gemini_%7C_Cursor_%7C_Codex-blue.svg)](llms.txt)

An open-source, **zero-API-cost**, **Dual-Engine** 3D Indian Horror Instagram Reels & YouTube Shorts production skill:
- **Fast Mode (`engine/`):** Three.js + Headless Chrome — renders in **2–6 minutes** anywhere (even without Blender/GPU).
- **Ultra Quality Mode (`blender-engine/`):** Headless **Blender EEVEE / Cycles** — cinema-grade PBR skin/brickwork, raytraced reflections, volumetric world mist, and AgX filmic color grading.

Both modes share the same **Multi-Voice Character DSP**, **Devanagari Lip-Sync Aligner**, **40+ Procedural Horror SFX**, and **Mukta ExtraBold Captions**.

---

## Dual-Engine Comparison

| Feature | Fast Mode (Three.js) | Ultra Mode (Blender EEVEE) | Cinema Mode (Blender Cycles) |
|---|---|---|---|
| **Render Time (50s Reel)** | **2–6 min** | **3–6 min** | 20–45 min (Denoised) |
| **Visual Style** | Stylized 3D Puppet Horror | High-PBR + Reflections + Fog Glow | Raytraced Pixar/Stop-Motion Realism |
| **Best Cadence** | Daily Reels / Cloud Agents | Every 1–3 Days (Local PC/Mac) | Flagship Episodes (Every 3 Days) |
| **Paid Video AI Cost** | **$0** | **$0** | **$0** |

---

## Quick Start

### Fast Mode (Three.js)
```bash
mkdir -p projects && cp -r templates/starter-episode projects/ep01
cd projects/ep01
python3 ../../engine/timeline.py --voice /path/to/voice.wav
../../scripts/render_reel.sh .
```

### Ultra Quality Mode (Blender EEVEE / Cycles)
```bash
# Install Blender once: winget install BlenderFoundation.Blender (Windows) | brew install --cask blender (macOS)
blender -b --factory-startup --python blender-engine/render_blender.py -- \
  --project projects/ep01 --mode eevee --scale 50 --stills

# Render full 1080x1920 30fps MP4 with procedural horror SFX
./scripts/render_reel_blender.sh projects/ep01 eevee   # or 'cycles'
```

---

## Repository Structure

```text
universal-horror-reel-skill/
├── SKILL.md                        # Universal AI agent skill (v1.1.0 Dual-Engine)
├── llms.txt                        # Machine-readable index for AI coding tools
├── README.md / CHANGELOG.md / LICENSE
├── engine/                         # Fast Mode: Three.js + Lip-Sync + 40+ SFX + Fonts
├── blender-engine/                 # Ultra Mode: Blender 4.x/5.x EEVEE & Cycles CLI
│   ├── render_blender.py           # Headless EEVEE/Cycles renderer + Fog Glow compositor
│   ├── horror_scene_template.py    # 6-stage PBR rural bridal room + volumetric mist
│   └── README.md                   # Blender install & EEVEE vs. Cycles guide
├── scripts/
│   ├── multi_voice_stitch.py       # 3-character DSP & RMS-leveled audio stitcher
│   ├── render_reel.sh              # One-command Three.js renderer & MP4 muxer
│   └── render_reel_blender.sh      # One-command Blender EEVEE/Cycles renderer & MP4 muxer
├── references/
│   ├── 6-stage-pbr-guide.md        # 6-stage PBR look & wide/tracking shot grammar
│   └── story-and-multi-voice.md    # 1-Rule horror story & multi-voice casting guide
└── templates/
    └── starter-episode/            # Coherent courtyard + bridal bedroom starter episode
```

---

## FAQ

### Do I need paid video AI APIs (Runway, Kling, Sora, ElevenLabs)?
No. Both Fast Mode (Three.js + Headless Chrome) and Ultra Mode (Blender EEVEE/Cycles) render locally at **$0 video AI cost**, with procedural horror SFX (`engine/mix.py`) and multi-voice DSP stitching (`scripts/multi_voice_stitch.py`).

### Should I use Fast Mode (Three.js) or Ultra Mode (Blender)?
Use **Fast Mode** for daily Reels or cloud/CPU-only environments (2–6 min). Use **Ultra Mode (Blender EEVEE)** on a local PC/Mac for cinema-grade PBR textures, reflections, and volumetric mist (3–6 min), or **Cycles** for flagship episodes.

### Which AI coding tools work with this skill?
Any agent supporting Markdown skill files (`SKILL.md` / `llms.txt`) — including **Antigravity, Claude Code, Gemini, Cursor, and OpenAI Codex**.

---

## License

MIT License — Created by **[Ashu Kumar](https://github.com/ashukumar-tech)** ([ARNZO™](https://arnzo.com)).

Part of the ARNZO Open-Source Agent Skills Suite:
[universal-video-skill](https://github.com/ashukumar-tech/universal-video-skill) •
[universal-game-skill](https://github.com/ashukumar-tech/universal-game-skill) •
[antigravity-unlimited-kit](https://github.com/ashukumar-tech/antigravity-unlimited-kit) •
[universal-seo-skill](https://github.com/ashukumar-tech/universal-seo-skill) •
[premium-site-audit-skill](https://github.com/ashukumar-tech/premium-site-audit-skill)
