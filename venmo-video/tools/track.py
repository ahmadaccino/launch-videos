#!/usr/bin/env python3
"""track.py <startFrame> <endFrame> <x,y,w,h> <key> [thr]
key: nonwhite | dark (luma<thr, default 110) | blue | white | rgb:r,g,b (distance<thr, default 40)
Prints per-frame bbox of matching pixels inside the ROI (video pixels)."""
import sys, cv2, numpy as np
a, b = int(sys.argv[1]), int(sys.argv[2])
x, y, w, h = [int(v) for v in sys.argv[3].split(',')]
key = sys.argv[4]
thr = float(sys.argv[5]) if len(sys.argv) > 5 else None
cap = cv2.VideoCapture('ref/source.mp4'); cap.set(cv2.CAP_PROP_POS_FRAMES, a)
print('frame   x0   x1   y0   y1    w    h     cx     cy   area')
for n in range(a, b + 1):
    ok, fr = cap.read()
    if not ok: break
    roi = fr[y:y+h, x:x+w].astype(np.int16)
    B, G, R = roi[:, :, 0], roi[:, :, 1], roi[:, :, 2]
    if key == 'nonwhite': m = (255 - roi).max(axis=2) > (thr or 14)
    elif key == 'dark': m = (0.114*B + 0.587*G + 0.299*R) < (thr or 110)
    elif key == 'blue': m = (B > 180) & (R < (thr or 120))
    elif key == 'white': m = roi.min(axis=2) > (thr or 235)
    elif key.startswith('rgb:'):
        r0, g0, b0 = [int(v) for v in key[4:].split(',')]
        m = np.sqrt((R-r0)**2 + (G-g0)**2 + (B-b0)**2) < (thr or 40)
    ys, xs = np.where(m)
    if len(xs) < 6: print(f'{n:5d}  -'); continue
    x0, x1, y0, y1 = xs.min()+x, xs.max()+x, ys.min()+y, ys.max()+y
    print(f'{n:5d} {x0:4d} {x1:4d} {y0:4d} {y1:4d} {x1-x0+1:4d} {y1-y0+1:4d} {xs.mean()+x:6.1f} {ys.mean()+y:6.1f} {len(xs):6d}')
