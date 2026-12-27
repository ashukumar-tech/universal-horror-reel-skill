# 6-Stage 3D Horror Visual Pipeline & Cinematic Shot Grammar

## The 6-Stage 3D Horror Look
1. **Model & Coherent World Geometry:** Build reusable room helpers (like `bridalRoom()` in `templates/starter-episode/people.js`) so the bed, door, clock, and lantern stay in consistent positions across shots instead of randomly teleporting backgrounds.
2. **Base Color & Surface Textures:** Use procedural cloth motifs, brickwork, weathered wood, and subtle skin variation (`age`, `freckle`, `bindi`, `pin`) so every surface reads clearly on mobile screens.
3. **Shading & Wet Reflections:** Keep `roughness` low on eyes, brass rings, lanterns, and damp surfaces so warm/blue highlights catch the viewer's eye immediately.
4. **Warm-vs-Cold Chiaroscuro Lighting:** Pair a low warm fire/lantern light (`#ff9a50` / `#ffba7e` = false safety) with a cold blue moonlight rim light (`#3b74ff` / `#4f86ff` = dread). Use `neeche()` under-lighting to turn faces eerie during reveals.
5. **Volumetric Fog, Mist & Storm Rain:** Add `K.mist()` and `K.rain()` on outdoor sets (`K.SETS.alaav`, `K.SETS.haveli`, `K.SETS.mandir`, `K.SETS.sadak`) and outside cracked wooden doors, paired with `bijli()` + `chamak()` lightning flashes.
6. **ACES Filmic Post-Processing:** Handled automatically in `engine/index.html` (ACESFilmic tone mapping, bloom, dread vignette, film grain, chromatic aberration on impact shakes, and crisp **Mukta ExtraBold** Devanagari captions).

## Cinematic Shot Grammar (Anti-Mugshot Rule)
Avoid chaining 4+ static front-facing close-ups in a row. Alternate shot scales intentionally:
- **Establishing Wide (`cam` → `cam2` glide):** Open in an atmospheric outdoor or full-room set (`alaav`, `haveli`, `bridalRoom`) with a ghost glimpse in the first 3 seconds.
- **Over-the-Shoulder (OTS) Two-Shot:** Place one character (`back: true, veiled: true`) on the side edge (15–20% of frame) looking toward the speaker.
- **Continuous Camera Pan (`ease: true`):** Pan smoothly from a character on the bed to a clue prop (wall clock, locked door, brass lantern).
- **POV Tracking Shot:** Move the camera forward down the room toward a rattling door with synchronized `shake` + `knock` cues.
- **Two-Shot Reveal:** Frame both the terrified protagonist in foreground and the entity behind them before cutting to the final jumpscare lunge.
