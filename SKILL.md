---
name: universal-horror-reel-skill
description: Universal open-source Dual-Engine 3D Indian Horror Instagram Reels & YouTube Shorts skill supporting BOTH Three.js (Fast Mode, 2-6 min) and Blender EEVEE/Cycles (Ultra Cinema Quality Mode), with multi-voice character DSP, procedural horror sound design, and Devanagari Mukta ExtraBold captions. Works across Antigravity, Claude Code, Gemini, Cursor, and Codex with zero paid image/video AI APIs.
metadata:
  author: Ashu Kumar (ARNZO)
  version: 1.1.0
  license: MIT
---

# Universal Horror Reel Skill (`v1.1.0` — Dual-Engine)

Build vertical **9:16 (1080×1920, 30fps)** 3D cinematic horror micro-drama Reels & Shorts **100% in code** with **zero paid image or video AI APIs**.

Works across **Antigravity, Claude Code, Gemini, Cursor, and Codex**.

## Dual-Engine Routing (Pick the Right Mode)
- **Fast Mode — Three.js + Headless Chrome (`engine/`):** Renders in **2–6 minutes** with zero Blender install, real 3D Devanagari phoneme lip-sync, and 100% cloud/CI compatibility. Best for daily reels or cloud agents.
- **Ultra Quality Mode — Blender EEVEE / Cycles (`blender-engine/`):** Renders in **3–6 min (EEVEE)** or **20–45 min (Cycles + OpenImageDenoise)** on local PC/Mac with true PBR subsurface skin, raytraced reflections, and volumetric world mist. Best for local Antigravity setups and 3-day flagship episode cadence.

## Core Architecture
1. **Multi-Voice Character Audio (`scripts/multi_voice_stitch.py`):** Distinct voices for narrator, elder/dadi (`-7%` aged pitch + warm EQ), outside caller (rain-door bandpass muffle), and ghost entity (sub-bass + eerie room echo) — automatically RMS-leveled and aligned to Devanagari lip-sync.
2. **Cinematic Wide & Tracking Shot Grammar (Zero Mugshot Spam):** Combines outdoor village sets (`alaav`, `haveli`, `mandir`, `sadak`), a coherent indoor room layout (`bridalRoom()` / `horror_scene_template.py`), over-the-shoulder two-shots, smooth dolly pans, and POV tracking shots.
3. **6-Stage 3D Horror Visual Look (`references/6-stage-pbr-guide.md`):** Geometry → PBR base/skin/brick textures → wet reflections → warm-fire vs. cold-moonlight chiaroscuro → volumetric mist/rain → AgX/ACES filmic post-processing & grain.
4. **40+ Procedural Horror SFX + Auto-Silence Before Scares (`engine/mix.py`):** Synthesizes knocks, heartbeats, temple bells, payal, bone cracks, screams, risers, and dark dread ambience.

## Workflow (Step-by-Step for AI Agents)

### Step 1: Story & 1-Rule Script
- Read `references/story-and-multi-voice.md`.
- Design an original **1-Rule Indian horror micro-drama** (45–60s per part, part-wise cliffhanger arc).
- Copy `templates/starter-episode/` into `projects/<series>-ep01/` and write `script.json` in Hindi Devanagari (`text` + `cap` with `*highlight` yellow words).

### Step 2: Multi-Voice Audio & Lip-Sync Alignment
- Generate or record separate voices per character (e.g., Gemini TTS `Leda` for female narrator, `Kore` for elder, `Fenrir` for deep male/ghost).
- Run `python3 scripts/multi_voice_stitch.py --manifest segments.json --out data/vo_master.wav`.
- Align words and generate 30fps mouth envelope:
  ```bash
  python3 engine/timeline.py --voice data/vo_master.wav
  ```

### Step 3: Visual Storyboard QA (Mandatory Before Full Render)
- **Three.js Fast Mode:**
  ```bash
  node engine/capture.mjs stills shots.js review/board
  python3 engine/board.py review/board "Episode Storyboard"
  ```
- **Blender Ultra Mode:**
  ```bash
  blender -b --factory-startup --python blender-engine/render_blender.py -- \
    --project projects/<series>-ep01 --mode eevee --scale 50 --stills
  ```
Inspect rendered stills visually before rendering full video. Fix any clipping, blocked faces, or caption overlap.

### Step 4: Render Final 1080×1920 30fps MP4
- **Three.js Fast Mode:** `./scripts/render_reel.sh projects/<series>-ep01`
- **Blender Ultra Mode:** `./scripts/render_reel_blender.sh projects/<series>-ep01 eevee` (or `cycles`)

## Safety & Content Guidelines
- Build dread through atmosphere, rules, framing, and twists — no gore, no real people, no harm to children, and no mocking of religion.
