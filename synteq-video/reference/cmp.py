#!/usr/bin/env python3
"""Reference (top) vs mine (bottom) pairs. usage: cmp.py OUT START END STEP [COLS] [x,y,w,h] [cellwidth]"""
import sys, cv2, numpy as np, os
out, s, e, step = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
cols = int(sys.argv[5]) if len(sys.argv) > 5 else 4
roi = [int(v) for v in sys.argv[6].split(',')] if len(sys.argv) > 6 and sys.argv[6] != '-' else None
cw = int(sys.argv[7]) if len(sys.argv) > 7 else 480
base = os.path.dirname(os.path.abspath(__file__))
cells = []
for f in range(s, e + 1, step):
    pair = []
    for d, tag in (('frames', 'REF'), ('mine', 'MINE')):
        im = cv2.imread(os.path.join(base, d, f'{f:04d}.jpg'))
        if im is None: im = np.zeros((1080, 1920, 3), np.uint8)
        if roi: x, y, w, h = roi; im = im[y:y+h, x:x+w]
        h = int(im.shape[0] * cw / im.shape[1]); im = cv2.resize(im, (cw, h), interpolation=cv2.INTER_AREA)
        label = f'{tag} {f}'
        cv2.rectangle(im, (0, 0), (len(label) * 9 + 6, 18), (0, 0, 0) if tag == 'REF' else (120, 0, 0), -1)
        cv2.putText(im, label, (3, 13), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (255, 255, 255), 1, cv2.LINE_AA)
        pair.append(im)
    cells.append(np.pad(np.vstack(pair), ((3, 3), (2, 2), (0, 0)), constant_values=128))
rows = []
for i in range(0, len(cells), cols):
    r = cells[i:i+cols]
    while len(r) < cols: r.append(np.zeros_like(cells[0]))
    rows.append(np.hstack(r))
cv2.imwrite(out, np.vstack(rows)); print(out, np.vstack(rows).shape)
