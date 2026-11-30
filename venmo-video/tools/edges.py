#!/usr/bin/env python3
"""edges.py <video> <startFrame> <endFrame> <rows csv> [thr=14] [xmin,xmax]
For each frame and row: leftmost/rightmost x whose colour is > thr away from white."""
import sys, cv2, numpy as np
video, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
rows = [int(v) for v in sys.argv[4].split(',')]
thr = int(sys.argv[5]) if len(sys.argv) > 5 else 14
xr = [int(v) for v in sys.argv[6].split(',')] if len(sys.argv) > 6 else [0, 1920]
cap = cv2.VideoCapture(video); cap.set(cv2.CAP_PROP_POS_FRAMES, a)
print('frame | ' + ' | '.join(f'y={r:4d}' .ljust(11) for r in rows))
for n in range(a, b + 1):
    ok, fr = cap.read()
    if not ok: break
    d = (255 - fr.astype(np.int16)).max(axis=2)
    cells = []
    for r in rows:
        xs = np.where(d[r, xr[0]:xr[1]] > thr)[0]
        cells.append(f'{xs.min()+xr[0]:4d}-{xs.max()+xr[0]:4d}' .ljust(11) if len(xs) else '    -      ')
    print(f'{n:5d} | ' + ' | '.join(cells))
