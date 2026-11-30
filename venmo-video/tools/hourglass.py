#!/usr/bin/env python3
"""Fit the scene-1 hourglass per frame: upper/lower left+right edge lines, waist point, slopes."""
import sys, cv2, numpy as np
a, b = int(sys.argv[1]), int(sys.argv[2])
cap = cv2.VideoCapture('ref/source.mp4'); cap.set(cv2.CAP_PROP_POS_FRAMES, a)
for n in range(a, b + 1):
    ok, fr = cap.read()
    d = (255 - fr.astype(np.int16)).max(axis=2)
    L, R, Y = [], [], []
    for y in range(2, 1080, 6):
        xs = np.where(d[y] > 14)[0]
        if len(xs) > 20:
            L.append(xs.min()); R.append(xs.max()); Y.append(y)
    L, R, Y = np.array(L), np.array(R), np.array(Y)
    if len(Y) < 10: print(n, 'no shape'); continue
    wy = Y[np.argmax(L)]                       # waist row = where the left edge is furthest right
    def fit(mask, X):
        if mask.sum() < 4: return (np.nan, np.nan)
        m, c = np.polyfit(Y[mask], X[mask], 1); return m, c
    up, dn = (Y < wy - 12) & (L > 2), (Y > wy + 12) & (L > 2)
    lu, ld = fit(up, L), fit(dn, L)
    upr, dnr = (Y < wy - 12) & (R < 1917), (Y > wy + 12) & (R < 1917)
    ru, rd = fit(upr, R), fit(dnr, R)
    print(f'{n:3d} waistY={wy:4d} L@waist={L.max():5d} R@waist={R[np.argmax(L)]:5d} | '
          f'L up slope={lu[0]:+.4f} x0={lu[1]:7.1f} dn slope={ld[0]:+.4f} | R up slope={ru[0]:+.4f} x0={ru[1]:7.1f} dn slope={rd[0]:+.4f} | rows {Y.min()}..{Y.max()}')
