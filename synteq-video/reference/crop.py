#!/usr/bin/env python3
"""Stack crops vertically. usage: crop.py OUT [DIR=frames] frame:x,y,w,h[:scale] ..."""
import sys, cv2, numpy as np, os
out = sys.argv[1]; args = sys.argv[2:]
base = os.path.dirname(os.path.abspath(__file__))
d = os.path.join(base, 'frames')
if args and ':' not in args[0]: d = args[0]; args = args[1:]
ims = []
for a in args:
    p = a.split(':'); f = int(p[0]); x, y, w, h = [int(v) for v in p[1].split(',')]
    sc = float(p[2]) if len(p) > 2 else 1.0
    im = cv2.imread(os.path.join(d, f'{f:04d}.jpg'))
    if im is None: im = cv2.imread(os.path.join(d, f'{f:04d}.png'))
    im = im[y:y+h, x:x+w]
    if sc != 1: im = cv2.resize(im, None, fx=sc, fy=sc, interpolation=cv2.INTER_CUBIC)
    cv2.putText(im, str(f), (4, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 255), 1, cv2.LINE_AA)
    ims.append(im)
W = max(i.shape[1] for i in ims)
ims = [np.pad(i, ((0, 3), (0, W - i.shape[1]), (0, 0)), constant_values=128) for i in ims]
cv2.imwrite(out, np.vstack(ims)); print(out, np.vstack(ims).shape)
