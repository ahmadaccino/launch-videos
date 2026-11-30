#!/usr/bin/env python3
"""Track the arrow cursor (white fill, blue outline): tip, centroid, heading and size per frame.

usage: cursor.py A B [--roi x,y,w,h] [--step N] [--fill white|mint] [--video file]
The tip is the outline point farthest from the fill's centroid; heading is centroid->tip in degrees (-135 = up-left).
"""
import argparse, numpy as np, cv2
from ref import *
p = argparse.ArgumentParser()
p.add_argument("a", type=int); p.add_argument("b", type=int); p.add_argument("--roi"); p.add_argument("--step", type=int, default=1)
p.add_argument("--video", default=SRC); p.add_argument("--min", type=int, default=250)
a = p.parse_args()
x0, y0, w, h = [int(v) for v in a.roi.split(",")] if a.roi else (0, 0, 1920, 1080)
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17))
for n, im in frames(a.a, a.b, a.video):
    if (n - a.a) % a.step: continue
    reg = im[y0:y0 + h, x0:x0 + w].astype(int)
    r, g, b = reg[..., 0], reg[..., 1], reg[..., 2]
    blue = ((b > 200) & (r < 130) & (g > 85) & (g < 185) & (b - r > 110)).astype(np.uint8)
    white = ((reg.min(axis=2) > 222)).astype(np.uint8)
    near = cv2.dilate(blue, k)
    cand = white & near
    num, lab, stats, cent = cv2.connectedComponentsWithStats(cand, 8)
    best = None
    for i in range(1, num):
        if stats[i, cv2.CC_STAT_AREA] < a.min: continue
        comp = (lab == i).astype(np.uint8)
        ring = cv2.dilate(comp, k) & blue
        score = ring.sum() / max(1, cv2.dilate(comp, k).sum() - comp.sum())
        if score > 0.35 and (best is None or stats[i, cv2.CC_STAT_AREA] > best[1]): best = (i, stats[i, cv2.CC_STAT_AREA], ring, score)
    if best is None: print(n, "-"); continue
    i, area, ring, score = best
    cx, cy = cent[i]
    ys, xs = np.where(ring > 0)
    d = (xs - cx) ** 2 + (ys - cy) ** 2
    j = d.argmax()
    tx, ty = xs[j], ys[j]
    ang = np.degrees(np.arctan2(ty - cy, tx - cx))
    print(f"{n} tip {tx + x0} {ty + y0} cen {cx + x0:.0f} {cy + y0:.0f} head {ang:.0f} len {np.sqrt(d[j]):.0f} area {area}")
