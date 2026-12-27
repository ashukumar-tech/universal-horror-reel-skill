#!/usr/bin/env python3
"""Headless Blender 4.x / 5.x Dual-Mode Horror Reel Renderer (EEVEE Fast + Cycles Ultra).

Run via Blender CLI:
  blender -b --factory-startup --python blender-engine/render_blender.py -- \
    --project projects/ep02 --mode eevee --stills
  blender -b --factory-startup --python blender-engine/render_blender.py -- \
    --project projects/ep02 --mode cycles --samples 28 --render
"""
import argparse, json, math, os, sys
from pathlib import Path
import bpy


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    p = argparse.ArgumentParser(description="Universal Horror Reel Skill — Blender EEVEE/Cycles Renderer")
    p.add_argument("--project", required=True, type=Path, help="Episode project folder containing data/timeline.json")
    p.add_argument("--mode", choices=["eevee", "cycles"], default="eevee", help="eevee (3-6 min) or cycles (ultra raytraced)")
    p.add_argument("--samples", type=int, default=28, help="Render samples (default 28 with denoiser)")
    p.add_argument("--scale", type=int, default=100, help="Resolution percentage of 1080x1920 (e.g. 50 for fast stills)")
    p.add_argument("--stills", action="store_true", help="Render 1 mid-frame QA still per shot into review/stills/")
    p.add_argument("--render", action="store_true", help="Render full frame sequence into renders/blender_frames/")
    return p.parse_args(argv)


def configure_render(mode="eevee", samples=28, scale=100):
    scene = bpy.context.scene
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = scale
    scene.render.fps = 30
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 92

    # 6-Stage Filmic / AgX Color Management
    for look in ("AgX", "Filmic"):
        try:
            scene.view_settings.view_transform = look
            break
        except TypeError:
            continue
    try:
        scene.view_settings.look = "Medium High Contrast"
    except TypeError:
        pass
    scene.view_settings.exposure = 0.1

    if mode == "cycles":
        scene.render.engine = "CYCLES"
        scene.cycles.samples = samples
        scene.cycles.use_denoising = True
        try:
            scene.cycles.denoiser = "OPENIMAGEDENOISE"
        except Exception:
            pass
        # Auto-enable GPU if available
        prefs = bpy.context.preferences.addons.get("cycles")
        if prefs:
            for backend in ("OPTIX", "CUDA", "METAL", "HIP"):
                try:
                    prefs.preferences.compute_device_type = backend
                    prefs.preferences.get_devices()
                    if any(d.type != "CPU" for d in prefs.preferences.devices):
                        for d in prefs.preferences.devices:
                            d.use = True
                        scene.cycles.device = "GPU"
                        break
                except Exception:
                    continue
    else:
        # Blender 4.2+ / 5.x uses BLENDER_EEVEE_NEXT; older 4.x uses BLENDER_EEVEE
        for eng in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE"):
            try:
                scene.render.engine = eng
                break
            except TypeError:
                continue
        if hasattr(scene, "eevee"):
            scene.eevee.taa_render_samples = max(16, samples)
            if hasattr(scene.eevee, "use_raytracing"):
                scene.eevee.use_raytracing = True
            if hasattr(scene.eevee, "use_ssr"):
                scene.eevee.use_ssr = True
            if hasattr(scene.eevee, "use_bloom"):
                scene.eevee.use_bloom = True

    # Subtle Compositor Fog Glow + Dark Vignette
    scene.use_nodes = True
    nt = scene.node_tree
    nt.nodes.clear()
    rl = nt.nodes.new("CompositorNodeRLayers")
    glare = nt.nodes.new("CompositorNodeGlare")
    glare.glare_type = "FOG_GLOW"
    glare.quality = "MEDIUM"
    glare.threshold = 1.15
    glare.mix = -0.35
    comp = nt.nodes.new("CompositorNodeComposite")
    nt.links.new(rl.outputs["Image"], glare.inputs["Image"])
    nt.links.new(glare.outputs["Image"], comp.inputs["Image"])


def main():
    args = parse_args()
    proj = args.project.resolve()
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import horror_scene_template as hst

    tl_path = proj / "data" / "timeline.json"
    timeline = json.loads(tl_path.read_text(encoding="utf-8")) if tl_path.exists() else {"duration": 10.0, "env": []}

    hst.build_bridal_room_scene()
    configure_render(mode=args.mode, samples=args.samples, scale=args.scale)
    scene = bpy.context.scene
    total_frames = max(30, int(round(timeline.get("duration", 10.0) * 30)))
    scene.frame_start = 1
    scene.frame_end = total_frames

    if args.stills or not args.render:
        out_dir = proj / "review" / "stills"
        out_dir.mkdir(parents=True, exist_ok=True)
        # Render 4 key sample frames across the timeline for visual QA
        sample_frames = [max(1, int(total_frames * f)) for f in (0.12, 0.38, 0.65, 0.90)]
        for idx, fr in enumerate(sample_frames, 1):
            scene.frame_set(fr)
            hst.animate_frame(fr, total_frames, timeline)
            scene.render.filepath = str(out_dir / f"shot_{idx:02d}.jpg")
            bpy.ops.render.render(write_still=True)
        print(f"Rendered {len(sample_frames)} Blender {args.mode.upper()} QA stills to {out_dir}")
    else:
        out_dir = proj / "renders" / "blender_frames"
        out_dir.mkdir(parents=True, exist_ok=True)
        for fr in range(1, total_frames + 1):
            fp = out_dir / f"frame_{fr:05d}.jpg"
            if fp.exists():
                continue  # Resumable rendering
            scene.frame_set(fr)
            hst.animate_frame(fr, total_frames, timeline)
            scene.render.filepath = str(fp)
            bpy.ops.render.render(write_still=True)
        print(f"Rendered {total_frames} Blender {args.mode.upper()} frames to {out_dir}")


if __name__ == "__main__":
    main()
