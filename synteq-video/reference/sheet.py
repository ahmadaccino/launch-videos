#!/usr/bin/env python3
"""Labeled contact sheet from extracted frames.
usage: sheet.py OUT START END STEP [COLS] [x,y,w,h] [cellwidth] [DIR]"""
import sys, cv2, numpy as np, os
out, s, e, step = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
cols = int(sys.argv[5]) if len(sys.argv) > 5 else 4
roi = [int(v) for v in sys.argv[6].split(',')] if len(sys.argv) > 6 and sys.argv[6] != '-' else None
cw = int(sys.argv[7]) if len(sys.argv) > 7 else 480
d = sys.argv[8] if len(sys.argv) > 8 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'frames')
cells = []
for f in range(s, e + 1, step):
    im = cv2.imread(os.path.join(d, f'{f:04d}.jpg'))
    if im is None: continue
    if roi: x, y, w, h = roi; im = im[y:y+h, x:x+w]
    h = int(im.shape[0] * cw / im.shape[1])
    im = cv2.resize(im, (cw, h), interpolation=cv2.INTER_AREA)
    label = f'{f} {f/60:.3f}s'
    cv2.rectangle(im, (0, 0), (len(label) * 9 + 6, 18), (0, 0, 0), -1)
    cv2.putText(im, label, (3, 13), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (255, 255, 255), 1, cv2.LINE_AA)
    cells.append(im)
rows = []
for i in range(0, len(cells), cols):
    r = cells[i:i+cols]
    while len(r) < cols: r.append(np.zeros_like(cells[0]))
    rows.append(np.hstack([np.pad(c, ((2,2),(2,2),(0,0)), constant_values=128) for c in r]))
cv2.imwrite(out, np.vstack(rows))
print(out, np.vstack(rows).shape)
