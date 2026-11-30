#!/usr/bin/env python3
"""Side-by-side reference vs. project snapshot at native frame numbers.

usage: cmp.py F1,F2,... | A-B[:STEP]  [--w 390] [--cols 4] [--roi x,y,w,h] [-o out.png] [--ref-only]
Each tile column holds the reference on top and the project's snapshot below.
"""
import argparse, os, subprocess, sys, shutil, glob, re
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont

FPS = 30000 / 1001
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def ref_frame(n):
    out = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(n / FPS - 0.001, 0):.5f}", "-i", os.path.join(ROOT, "reference/source.mp4"),
                          "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
    return Image.open(BytesIO(out)).convert("RGB")

def parse(spec):
    ns = []
    for part in spec.split(","):
        m = re.match(r"^(\d+)-(\d+)(?::(\d+))?$", part)
        if m: ns += list(range(int(m[1]), int(m[2]) + 1, int(m[3] or 1)))
        else: ns.append(int(part))
    return ns

def snapshots(ns):
    out = os.path.join(ROOT, ".hyperframes/cmp")
    shutil.rmtree(out, ignore_errors=True)
    ats = ",".join(f"{n / FPS + 0.0002:.4f}" for n in ns)
    r = subprocess.run(["bunx", "hyperframes", "snapshot", "--at", ats, "--no-end", "-o", out], cwd=ROOT, capture_output=True, text=True)
    files = sorted(glob.glob(os.path.join(out, "frame-*.png")))
    if len(files) != len(ns):
        print(r.stdout[-3000:], r.stderr[-3000:]); sys.exit(1)
    for line in (r.stdout + r.stderr).splitlines():
        if re.search(r"error|warn|fail", line, re.I): print("  hf:", line.strip()[:300])
    return [Image.open(f).convert("RGB") for f in files]

def main():
    p = argparse.ArgumentParser()
    p.add_argument("frames"); p.add_argument("--w", type=int, default=390); p.add_argument("--cols", type=int, default=4)
    p.add_argument("--roi"); p.add_argument("-o", "--out", default=os.path.join(ROOT, ".hyperframes/cmp.png"))
    p.add_argument("--ref-only", action="store_true")
    a = p.parse_args()
    ns = parse(a.frames)
    roi = [int(v) for v in a.roi.split(",")] if a.roi else None
    refs = [ref_frame(n) for n in ns]
    mine = None if a.ref_only else snapshots(ns)
    def prep(im):
        if roi: im = im.crop((roi[0], roi[1], roi[0] + roi[2], roi[1] + roi[3]))
        return im.resize((a.w, round(im.height * a.w / im.width)), Image.LANCZOS)
    th = prep(refs[0]).height
    rows_per = 1 if a.ref_only else 2
    cols = min(a.cols, len(ns)); rows = (len(ns) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (a.w + 2), rows * (rows_per * th + 6)), (255, 0, 80))
    d = ImageDraw.Draw(sheet)
    try: font = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 12)
    except Exception: font = ImageFont.load_default()
    for i, n in enumerate(ns):
        x, y = (i % cols) * (a.w + 2), (i // cols) * (rows_per * th + 6)
        sheet.paste(prep(refs[i]), (x, y))
        if mine: sheet.paste(prep(mine[i]), (x, y + th + 2))
        label = f"{n} {n / FPS:.3f}"
        d.rectangle((x, y, x + 8 * len(label) + 4, y + 15), fill=(0, 0, 0)); d.text((x + 2, y + 1), label, fill=(255, 255, 0), font=font)
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    sheet.save(a.out); print(a.out, sheet.size)

main()
