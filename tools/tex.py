#!/usr/bin/env python3
"""Crop textures out of the reference into <project>/public/tex/NAME.jpg.

  tex.py NAME FRAME x,y,w,h [NAME FRAME x,y,w,h ...] --ref NAME [--project DIR]

Only for photographic or footage content that cannot be redrawn. Crops are someone
else's material: fine for study, not for publishing.
"""
import os, sys

import cv2

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv

args = sys.argv[1:]
if not args or len(args) % 3:
    sys.exit(__doc__)
pub = os.path.join(lv.project_dir(), 'public', 'tex')
os.makedirs(pub, exist_ok=True)
for i in range(0, len(args), 3):
    name, n = args[i], int(args[i + 1])
    x, y, w, h = [int(v) for v in args[i + 2].split(',')]
    cv2.imwrite(os.path.join(pub, f'{name}.jpg'), cv2.imread(lv.full_path(n))[y:y + h, x:x + w], [cv2.IMWRITE_JPEG_QUALITY, 93])
    print(name, w, h)
