#!/usr/bin/env python3
"""Like inkw.py, but sizes against Google Sans Flex with kerning (shape.py). usage: inkflex.py FRAME "x,y,w,h=Text@wght@opsz" ..."""
import sys, numpy as np
from ref import *
from shape import shape
im = frame(int(sys.argv[1])).astype(float)
for spec in sys.argv[2:]:
    roi, text = spec.split("=", 1); parts = text.split("@"); text = parts[0]
    w8 = float(parts[1]) if len(parts) > 1 else 400; op = float(parts[2]) if len(parts) > 2 else 144
    x, y, w, h = [int(v) for v in roi.split(",")]
    L = lum(im[y:y + h, x:x + w]); bg = np.median(L); m = L > bg + max(18, (L.max() - bg) * 0.35)
    b = bbox(m)
    if not b: print(text, "-"); continue
    mt = shape(text, w8, op); fs = (b[2] - b[0]) / mt["inkW"]
    print(f"{text!r}: ink x {b[0] + x}-{b[2] + x} y {b[1] + y}-{b[3] + y} w {b[2] - b[0]} h {b[3] - b[1]} -> {fs:.1f}px (wght {w8:.0f} opsz {op:.0f}) origin x {b[0] + x - mt['inkL'] * fs:.1f}")
