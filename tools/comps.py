#!/usr/bin/env python3
"""Bounding boxes of blobs in reference frames, for tracking cards, chips and buttons by number.

  comps.py MODE FRAMES... [min=AREA] --ref NAME
    MODE    white  (every channel >= 251)
            dark   (every channel < 60)
            nonbg  (differs from the top-left corner colour)
    FRAMES  a frame (120), a range (120-180) or a stepped range (120-180-4)

Boxes are [x,y WxH] in full-resolution pixels, sorted left to right.
"""
import os, sys

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv

if len(sys.argv) < 3:
    sys.exit(__doc__)
mode, k, min_area = sys.argv[1], lv.scale(), 150
for arg in sys.argv[2:]:
    if arg.startswith('min='):
        min_area = int(arg[4:])
        continue
    parts = arg.split('-')
    frames = range(int(parts[0]), int(parts[1]) + 1, int(parts[2]) if len(parts) > 2 else 1) if len(parts) > 1 else [int(arg)]
    for n in frames:
        im = cv2.imread(lv.half_path(n))
        if mode == 'white':
            mask = im.min(axis=2) >= 251
        elif mode == 'dark':
            mask = im.max(axis=2) < 60
        else:
            mask = np.abs(im.astype(int) - im[2, 2].astype(int)).sum(axis=2) > 24
        count, _, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
        boxes = sorted((round(stats[i, 0] * k), round(stats[i, 1] * k), round(stats[i, 2] * k), round(stats[i, 3] * k))
                       for i in range(1, count) if stats[i, 4] >= min_area)
        print(n, ' '.join(f'[{x},{y} {w}x{h}]' for x, y, w, h in boxes[:12]))
