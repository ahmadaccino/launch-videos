#!/usr/bin/env python3
"""Per-frame ink box inside a region of the reference (or --video): where things are, how big, what colour.

usage: track.py A B --roi x,y,w,h [--step N] [--thr 0.45] [--min 40] [--dark] [--bg r,g,b] [--video file]
 bright ink by default (lum > max(min, thr*max)); --dark for dark ink on light; --bg for distance from a colour.
"""
import argparse, numpy as np
from ref import *
p = argparse.ArgumentParser()
p.add_argument("a", type=int); p.add_argument("b", type=int); p.add_argument("--roi", required=True)
p.add_argument("--step", type=int, default=1); p.add_argument("--thr", type=float, default=0.45); p.add_argument("--min", type=float, default=40)
p.add_argument("--dark", action="store_true"); p.add_argument("--bg"); p.add_argument("--video", default=SRC)
a = p.parse_args()
x, y, w, h = [int(v) for v in a.roi.split(",")]
for n, im in frames(a.a, a.b, a.video):
    if (n - a.a) % a.step: continue
    reg = im[y:y + h, x:x + w].astype(float)
    if a.bg:
        bg = np.array([float(v) for v in a.bg.split(",")]); L = np.abs(reg - bg).sum(axis=2); m = L > a.min
    else:
        L = lum(reg)
        m = (L < min(255 - a.min, L.min() + (1 - a.thr) * (L.max() - L.min()))) if a.dark else (L > max(a.min, a.thr * L.max()))
    b = bbox(m)
    if not b: print(n, "-"); continue
    x0, y0, x1, y1 = b
    print(f"{n} x {x0 + x}-{x1 + x} y {y0 + y}-{y1 + y} w {x1 - x0} h {y1 - y0} cx {(x0 + x1) / 2 + x:.1f} cy {(y0 + y1) / 2 + y:.1f} area {int(m.sum())} mean {hexc(reg[m].mean(axis=0))} peak {L.max():.0f}")
