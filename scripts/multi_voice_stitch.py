#!/usr/bin/env python3
"""Multi-Voice Character Audio Stitcher & DSP Processor for Universal Horror Reel Skill.

Usage:
  python3 scripts/multi_voice_stitch.py --manifest segments.json --out data/vo_master.wav

Manifest JSON example:
{
  "segments": [
    {"file": "meera.wav", "start": 0.0, "end": 4.6, "role": "narrator", "gap_after": 0.28},
    {"file": "dadi.wav", "role": "elder", "gap_after": 0.32},
    {"file": "bhoot.wav", "start": 0.0, "end": 4.15, "role": "outside_door", "gap_after": 0.28},
    {"file": "bhoot.wav", "start": 4.45, "end": 9.55, "role": "ghost", "gap_after": 0.0}
  ]
}
"""
import argparse, json, subprocess, sys, wave
from pathlib import Path
import numpy as np

SR = 48000

ROLE_DSP = {
    "narrator": "atempo=1.10,equalizer=f=220:t=q:w=1.2:g=2,highpass=f=80",
    "elder": "asetrate=48000*0.92,aresample=48000,atempo=1.16,equalizer=f=170:t=q:w=1.2:g=3.5,lowpass=f=4800",
    "outside_door": "atempo=1.06,highpass=f=180,lowpass=f=2400,aecho=0.8:0.7:35:0.25",
    "ghost": "atempo=1.02,equalizer=f=120:t=q:w=1.1:g=4.5,aecho=0.85:0.75:55:0.22",
}


def load_segment(path, start=None, end=None, role="narrator", custom_af=None):
    af = custom_af or ROLE_DSP.get(role, ROLE_DSP["narrator"])
    cmd = ["ffmpeg", "-v", "error"]
    if start is not None:
        cmd += ["-ss", str(start)]
    if end is not None:
        cmd += ["-to", str(end)]
    cmd += ["-i", str(path), "-af", f"aresample={SR},{af}", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32)
    rms = np.sqrt(np.mean(x ** 2) + 1e-12)
    return x / rms * 0.10


def main():
    p = argparse.ArgumentParser(description="Stitch multi-character horror dialogue with per-role DSP.")
    p.add_argument("--manifest", required=True, type=Path, help="Path to JSON segment manifest")
    p.add_argument("--out", required=True, type=Path, help="Output master WAV path (e.g. data/vo_master.wav)")
    args = p.parse_args()

    cfg = json.loads(args.manifest.read_text(encoding="utf-8"))
    parts = []
    for seg in cfg["segments"]:
        audio = load_segment(
            seg["file"],
            start=seg.get("start"),
            end=seg.get("end"),
            role=seg.get("role", "narrator"),
            custom_af=seg.get("af"),
        )
        parts.append(audio)
        gap = float(seg.get("gap_after", 0.25))
        if gap > 0:
            parts.append(np.zeros(int(SR * gap), np.float32))

    full = np.clip(np.concatenate(parts), -0.95, 0.95)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(args.out), "wb") as wf:
        wf.setparams((1, 2, SR, 0, "NONE", ""))
        wf.writeframes((full * 32767).astype("<i2").tobytes())
    print(f"Wrote {args.out} ({len(full) / SR:.2f}s, {len(cfg['segments'])} character segments)")


if __name__ == "__main__":
    main()
