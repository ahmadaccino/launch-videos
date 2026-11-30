#!/usr/bin/env python3
"""Font size that makes a string a given width, to match type by measurement.

  tw.py "text" WEIGHT TARGET_WIDTH_PX [FONT.ttf]

Defaults to Inter (tools/fonts/Inter.ttf). Pass another font file to measure it instead.
"""
import os, sys

from PIL import ImageFont

DEFAULT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts', 'Inter.ttf')


def width(text, size, wght, path=DEFAULT):
    font = ImageFont.truetype(path, 200)
    try:
        axes = font.get_variation_axes()
        font.set_variation_by_axes([wght if b'eight' in a['name'] else a['default'] for a in axes])
    except OSError:
        pass  # a static font: the weight is whatever the file is
    return font.getlength(text) * size / 200


if __name__ == '__main__':
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    text, wght, target = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
    path = sys.argv[4] if len(sys.argv) > 4 else DEFAULT
    w100 = width(text, 100, wght, path)
    print(f'{text!r} w={wght:g}: width@100px={w100:.1f}  size for {target:g}px = {target / w100 * 100:.1f}px')
