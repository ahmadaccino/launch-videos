#!/usr/bin/env python3
"""Shaped (kerned) ink metrics of strings in Google Sans Flex at an optical size and weight, in em.
usage: shape.py "text|text" [wght=400] [opsz=144]   -> adv, ink left, ink width, per-glyph x offsets
Run: uv run --with fonttools --with brotli --with uharfbuzz python shape.py ..."""
import sys, io
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
import uharfbuzz as hb
PATH = "../assets/fonts/GoogleSansFlex-latin.woff2"
_cache = {}
def font(wght, opsz):
    k = (wght, opsz)
    if k not in _cache:
        f = instantiateVariableFont(TTFont(PATH), {"wght": wght, "opsz": opsz})
        f.flavor = None; buf = io.BytesIO(); f.save(buf)
        face = hb.Face(buf.getvalue()); _cache[k] = (hb.Font(face), face.upem, f)
    return _cache[k]
def shape(text, wght=400, opsz=144):
    fnt, upm, tt = font(wght, opsz)
    b = hb.Buffer(); b.add_str(text); b.guess_segment_properties(); hb.shape(fnt, b)
    x = 0; lo = hi = None; offs = []
    for info, pos in zip(b.glyph_infos, b.glyph_positions):
        ext = fnt.get_glyph_extents(info.codepoint)
        offs.append(x / upm)
        if ext and ext.width:
            l = x + pos.x_offset + ext.x_bearing; r = l + ext.width
            lo = l if lo is None else min(lo, l); hi = r if hi is None else max(hi, r)
        x += pos.x_advance
    return {"adv": x / upm, "inkL": (lo or 0) / upm, "inkW": ((hi or 0) - (lo or 0)) / upm, "offs": offs, "asc": tt["hhea"].ascent / upm, "desc": tt["hhea"].descent / upm}
if __name__ == "__main__":
    w = float(sys.argv[2]) if len(sys.argv) > 2 else 400; o = float(sys.argv[3]) if len(sys.argv) > 3 else 144
    for t in sys.argv[1].split("|"):
        m = shape(t, w, o)
        print(f"{t!r} wght {w:.0f} opsz {o:.0f}: adv {m['adv']:.4f} inkL {m['inkL']:.4f} inkW {m['inkW']:.4f} asc {m['asc']:.3f} desc {m['desc']:.3f}")
