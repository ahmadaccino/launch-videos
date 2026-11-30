#!/usr/bin/env python3
"""Bounding box and column runs of dark pixels in one full-resolution reference frame.

  bbox.py FRAME [THRESHOLD=128] [x,y,w,h] --ref NAME

Reads glyph and bar positions to the pixel: run it over consecutive frames to turn
a logo or text animation into measured keyframes.
"""
import os, sys

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv


def frame(n):
    return cv2.imread(lv.full_path(n))


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    n = int(sys.argv[1])
    thr = int(sys.argv[2]) if len(sys.argv) > 2 else 128
    im = frame(n)
    x0 = y0 = 0
    if len(sys.argv) > 3:
        x0, y0, w, h = [int(v) for v in sys.argv[3].split(',')]
        im = im[y0:y0 + h, x0:x0 + w]
    mask = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY) < thr
    ys, xs = np.where(mask)
    if len(xs) == 0:
        print(n, 'no dark px')
        sys.exit()
    print(f'frame {n}: bbox x {xs.min() + x0}-{xs.max() + x0} y {ys.min() + y0}-{ys.max() + y0}  bg={im[5, 5][::-1]}')
    cols, runs, start = mask.any(axis=0), [], None
    for i, c in enumerate(cols):
        if c and start is None:
            start = i
        if not c and start is not None:
            runs.append((start + x0, i - 1 + x0))
            start = None
    if start is not None:
        runs.append((start + x0, len(cols) - 1 + x0))
    print('  col runs:', ' '.join(f'{a}-{b}' for a, b in runs))
