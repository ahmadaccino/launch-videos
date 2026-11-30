#!/usr/bin/env python3
"""Ink box of text inside ROIs of a frame, and the font size that sets the given string to that width.
usage: inkw.py FRAME "x,y,w,h=Text[@weight[@font]]" ...   (bright text on dark; add ! after = for dark on light)"""
import sys, numpy as np
from ref import *
from fontm import metrics
FONTS = {"inter": "../assets/fonts/Inter-latin.woff2", "gs": "../assets/fonts/GoogleSans-latin.woff2"}
im = frame(int(sys.argv[1])).astype(float)
for spec in sys.argv[2:]:
    roi, text = spec.split("=", 1)
    dark = text.startswith("!"); text = text.lstrip("!")
    parts = text.split("@"); text = parts[0]; wght = float(parts[1]) if len(parts) > 1 else 400; font = parts[2] if len(parts) > 2 else "inter"
    x, y, w, h = [int(v) for v in roi.split(",")]
    L = lum(im[y:y + h, x:x + w]); bg = np.median(L)
    m = (L < bg - 40) if dark else (L > bg + max(18, (L.max() - bg) * 0.35))
    b = bbox(m)
    if not b: print(text, "-"); continue
    mt = metrics(text, FONTS[font], wght); inkw = mt["ink"][1] - mt["ink"][0]
    fs = (b[2] - b[0]) / inkw
    print(f"{text!r}: ink x {b[0] + x}-{b[2] + x} y {b[1] + y}-{b[3] + y} w {b[2] - b[0]} h {b[3] - b[1]} -> font-size {fs:.1f}px (wght {wght:.0f}), text origin x {b[0] + x - mt['ink'][0] * fs:.1f}, colour {hexc(im[y:y+h, x:x+w][m].mean(axis=0))}")
