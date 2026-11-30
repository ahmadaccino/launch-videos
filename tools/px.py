#!/usr/bin/env python3
"""Colour of full-resolution reference pixels (5x5 mean).

  px.py FRAME x,y [x,y ...] --ref NAME
"""
import os, sys

import cv2

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv

if len(sys.argv) < 3:
    sys.exit(__doc__)
n = int(sys.argv[1])
im = cv2.imread(lv.full_path(n))
out = []
for p in sys.argv[2:]:
    x, y = [int(v) for v in p.split(',')]
    b, g, r = im[max(0, y - 2):y + 3, max(0, x - 2):x + 3].reshape(-1, 3).mean(axis=0)
    out.append(f'({x},{y})=#{int(r):02x}{int(g):02x}{int(b):02x}')
print(n, ' '.join(out))
