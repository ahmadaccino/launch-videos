#!/usr/bin/env python3
"""Blob tracker. usage: track.py START END STEP x,y,w,h [thr=40] [dilate=0] [minarea=6] [bg=auto|r,g,b]
Prints per frame: blobs as x,y,w,h(cx,cy)#rrggbb. Coordinates in full-frame pixels."""
import sys, cv2, numpy as np, os
s, e, st = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
X, Y, W, H = [int(v) for v in sys.argv[4].split(',')]
thr = int(sys.argv[5]) if len(sys.argv) > 5 else 40
dil = int(sys.argv[6]) if len(sys.argv) > 6 else 0
mina = int(sys.argv[7]) if len(sys.argv) > 7 else 6
bgarg = sys.argv[8] if len(sys.argv) > 8 else 'auto'
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), os.environ.get('FRAMES', 'frames'))
for f in range(s, e + 1, st):
    im = cv2.imread(os.path.join(d, f'{f:04d}.jpg'))
    if im is None: im = cv2.imread(os.path.join(d, f'{f:04d}.png'))
    roi = im[Y:Y+H, X:X+W].astype(int)
    if bgarg == 'auto':
        border = np.concatenate([roi[0], roi[-1], roi[:, 0], roi[:, -1]])
        bg = np.median(border, axis=0)
    else:
        r, g, b = [int(v) for v in bgarg.split(',')]; bg = np.array([b, g, r])
    diff = np.abs(roi - bg).sum(axis=2)
    m = (diff > thr).astype(np.uint8)
    if dil: m2 = cv2.dilate(m, np.ones((dil, dil), np.uint8))
    else: m2 = m
    n, lab, stats, cent = cv2.connectedComponentsWithStats(m2, 8)
    out = []
    for i in range(1, n):
        x, y, w, h, a = stats[i]
        if a < mina: continue
        sel = (lab == i) & (m > 0)
        ys, xs = np.where(sel)
        if len(xs) == 0: continue
        x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
        px = roi[sel]; dd = diff[sel]
        col = px[dd >= np.percentile(dd, 70)].mean(axis=0)
        out.append((x0 + X, y0 + Y, x1 - x0 + 1, y1 - y0 + 1, col))
    out.sort(key=lambda b: (b[0], b[1]))
    print(f'{f:4d}', ' '.join(f'{x},{y},{w},{h}({x+w/2:.1f},{y+h/2:.1f})#{int(c[2]):02x}{int(c[1]):02x}{int(c[0]):02x}' for x, y, w, h, c in out))
