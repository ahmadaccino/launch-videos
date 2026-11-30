#!/usr/bin/env python3
"""Contact sheets of reference frames, labelled with frame number and time.

usage: sheet.py START END STEP [--cols N] [--w PX] [--roi x,y,w,h] [--src reference|render] [-o out.png]
Frames are 0-based native frames of the 30000/1001 source. --roi is in 1920x1080 px and
reads the full-res video instead of the 960x540 proxies.
"""
import argparse, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

FPS = 30000 / 1001
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def full_frame(video, n):
    t = n / FPS
    out = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(t - 0.001, 0):.5f}", "-i", video, "-frames:v", "1",
                          "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
    from io import BytesIO
    return Image.open(BytesIO(out)).convert("RGB")

def main():
    p = argparse.ArgumentParser()
    p.add_argument("start", type=int); p.add_argument("end", type=int); p.add_argument("step", type=int, nargs="?", default=1)
    p.add_argument("--cols", type=int, default=6); p.add_argument("--w", type=int, default=320)
    p.add_argument("--roi"); p.add_argument("--video", default=os.path.join(ROOT, "reference/source.mp4"))
    p.add_argument("--frames", default=os.path.join(ROOT, "reference/frames"))
    p.add_argument("-o", "--out", default=None)
    a = p.parse_args()
    ns = list(range(a.start, a.end + 1, a.step))
    roi = [int(v) for v in a.roi.split(",")] if a.roi else None
    use_full = roi is not None or a.video != os.path.join(ROOT, "reference/source.mp4")
    tiles = []
    for n in ns:
        if use_full:
            im = full_frame(a.video, n)
            if roi: im = im.crop((roi[0], roi[1], roi[0] + roi[2], roi[1] + roi[3]))
        else:
            im = Image.open(os.path.join(a.frames, f"f{n:04d}.jpg"))
        h = round(im.height * a.w / im.width)
        tiles.append(im.resize((a.w, h), Image.LANCZOS))
    th = tiles[0].height
    cols = min(a.cols, len(tiles)); rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (a.w + 2), rows * (th + 2)), (255, 0, 80))
    d = ImageDraw.Draw(sheet)
    try: font = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 12)
    except Exception: font = ImageFont.load_default()
    for i, (n, im) in enumerate(zip(ns, tiles)):
        x, y = (i % cols) * (a.w + 2), (i // cols) * (th + 2)
        sheet.paste(im, (x, y))
        label = f"{n} {n / FPS:.3f}"
        d.rectangle((x, y, x + 8 * len(label) + 4, y + 15), fill=(0, 0, 0))
        d.text((x + 2, y + 1), label, fill=(255, 255, 0), font=font)
    out = a.out or os.path.join(ROOT, f"reference/sheets/s_{a.start}_{a.end}_{a.step}{'_roi' if roi else ''}.png")
    sheet.save(out); print(out, sheet.size)

main()
