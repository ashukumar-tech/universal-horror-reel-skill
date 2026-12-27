# Changelog

## v1.1.0 — Dual-Engine Edition (Three.js Fast + Blender EEVEE/Cycles Ultra)
- Added `blender-engine/render_blender.py`: Headless Blender 4.x/5.x CLI supporting both **EEVEE** (3–6 min high-PBR) and **Cycles** (raytraced OpenImageDenoise + auto GPU detection).
- Added `blender-engine/horror_scene_template.py`: 6-stage PBR rural Indian bedroom template with procedural brick/wood/quilt bump maps, world volumetric mist, warm flickering lantern vs. cold blue moonlight, and smooth camera dolly.
- Added `scripts/render_reel_blender.sh`: One-command Blender render + procedural horror SFX + Instagram H.264 MP4 muxer.
- Updated `SKILL.md`, `README.md`, and `llms.txt` with Dual-Engine routing guidelines.

## v1.0.0 — Initial Release
- Self-contained Three.js 3D horror engine with Devanagari phoneme lip-sync and Mukta ExtraBold captions.
- Multi-voice character DSP audio stitcher (`scripts/multi_voice_stitch.py`).
- 40+ procedural horror SFX synthesizer (`engine/mix.py`).
- Coherent 3D village courtyard + bridal bedroom starter episode.
