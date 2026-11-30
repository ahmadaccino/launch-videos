#!/usr/bin/env python3
"""Ink metrics of a string in one of the project's fonts, in em: fontm.py "text" [font-file] [wght]
Prints advance width, ink left/right (first/last glyph bearings applied) and per-char x offsets."""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.boundsPen import BoundsPen
def metrics(text, path="../assets/fonts/GoogleSans-latin.woff2", wght=400):
    f = TTFont(path)
    if "fvar" in f:
        axes = {a.axisTag: a.defaultValue for a in f["fvar"].axes}; axes["wght"] = wght
        f = instantiateVariableFont(f, axes)
    upm = f["head"].unitsPerEm; cmap = f.getBestCmap(); gs = f.getGlyphSet(); hmtx = f["hmtx"]
    x = 0; offs = []; ink = [None, None]
    for ch in text:
        g = cmap.get(ord(ch)); adv, lsb = hmtx[g]
        bp = BoundsPen(gs); gs[g].draw(bp)
        if bp.bounds:
            l, r = x + bp.bounds[0], x + bp.bounds[2]
            ink[0] = l if ink[0] is None else min(ink[0], l); ink[1] = r if ink[1] is None else max(ink[1], r)
        offs.append(x / upm); x += adv
    os2 = f["OS/2"]
    ink = [v or 0 for v in ink]
    return {"adv": x / upm, "ink": (ink[0] / upm, ink[1] / upm), "offs": offs, "cap": os2.sCapHeight / upm, "xh": os2.sxHeight / upm, "asc": f["hhea"].ascent / upm, "desc": f["hhea"].descent / upm}
if __name__ == "__main__":
    for t in sys.argv[1].split("|"):
        m = metrics(t, *(sys.argv[2:3] or ["../assets/fonts/GoogleSans-latin.woff2"]), wght=float(sys.argv[3]) if len(sys.argv) > 3 else 400)
        print(repr(t), "adv %.4f ink %.4f..%.4f inkw %.4f cap %.3f xh %.3f asc %.3f desc %.3f" % (m["adv"], m["ink"][0], m["ink"][1], m["ink"][1] - m["ink"][0], m["cap"], m["xh"], m["asc"], m["desc"]))
