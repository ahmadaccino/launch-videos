#!/usr/bin/env python3
"""Contact sheets: read a video's motion from stills instead of playback.

  sheet.py ref START END STEP   --ref NAME                 frames of the reference
  sheet.py pick F1 F2 ...       --ref NAME                 chosen reference frames
  sheet.py pick F1 F2 ...       --project DIR              chosen frames of your render (no --ref)
  sheet.py out START END STEP   --project DIR              frames of your render (tools/frames.sh first)
  sheet.py cmp F1 F2 ...        --ref NAME [--project DIR] reference above, your render below

  options: --cols N (6)  --tw TILE_WIDTH (320)  --out PATH (/tmp/sheet.jpg)
           --crop x,y,w,h   full-resolution pixels; reference tiles are then cut from the source at full quality

Every tile is labelled with its frame number, so a keyframe can be read straight off the sheet.
"""
import argparse, os, sys

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv


def font(size):
    for path in ('/System/Library/Fonts/Menlo.ttc', '/System/Library/Fonts/Helvetica.ttc',
                 '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            pass
    return ImageFont.load_default()


def load(n, kind, crop):
    """Returns the tile image, cropped if asked. `crop` is in full-resolution pixels."""
    if kind == 'ref':
        if crop:
            im, s = Image.open(lv.full_path(n)).convert('RGB'), 1.0
        else:
            im, s = Image.open(lv.half_path(n)).convert('RGB'), 1 / lv.scale()
    else:
        path = os.path.join(lv.out_frames_dir(), f'f_{n:05d}.jpg')
        if not os.path.exists(path):
            return Image.new('RGB', (960, 540), (255, 0, 255))   # not rendered: run tools/render.sh
        im, s = Image.open(path).convert('RGB'), 0.5              # render.sh renders at half scale
    if crop:
        x, y, w, h = crop
        im = im.crop((int(x * s), int(y * s), int((x + w) * s), int((y + h) * s)))
    return im


def label(im, text):
    draw = ImageDraw.Draw(im)
    f = font(max(11, im.width // 22))
    width = draw.textlength(text, font=f)
    draw.rectangle([0, 0, width + 8, f.size + 6], fill=(0, 0, 0))
    draw.text((4, 2), text, fill=(255, 255, 0), font=f)
    return im


def grid(tiles, cols, pad=3, bg=(255, 0, 0)):
    w, h = tiles[0].size
    rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * w + (cols + 1) * pad, rows * h + (rows + 1) * pad), bg)
    for i, tile in enumerate(tiles):
        sheet.paste(tile, (pad + (i % cols) * (w + pad), pad + (i // cols) * (h + pad)))
    return sheet


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('mode', choices=['ref', 'pick', 'out', 'cmp'])
    ap.add_argument('nums', nargs='+', type=int)
    ap.add_argument('--cols', type=int, default=6)
    ap.add_argument('--tw', type=int, default=320)
    ap.add_argument('--out', default='/tmp/sheet.jpg')
    ap.add_argument('--crop', default=None)
    a = ap.parse_args()
    crop = tuple(int(v) for v in a.crop.split(',')) if a.crop else None
    fps = lv.cfg()['fps'] if lv.has_ref() else lv.project_fps()

    def fit(im):
        return im.resize((a.tw, round(a.tw * im.height / im.width)), Image.LANCZOS)

    def tile(n, kind, prefix=''):
        return label(fit(load(n, kind, crop)), f'{prefix}{n} {n / fps:.2f}s' if not prefix else f'{prefix}{n}')

    if a.mode in ('ref', 'out'):
        if len(a.nums) != 3:
            sys.exit(f'{a.mode} needs START END STEP')
        start, end, step = a.nums
        sheet = grid([tile(n, a.mode) for n in range(start, end + 1, step)], a.cols)
    elif a.mode == 'pick':
        sheet = grid([tile(n, 'ref' if lv.has_ref() else 'out') for n in a.nums], a.cols)
    else:
        pairs = []
        for n in a.nums:
            top, bottom = tile(n, 'ref', 'REF '), tile(n, 'out', 'OUT ')
            pair = Image.new('RGB', (top.width, top.height + bottom.height + 2), (0, 255, 0))
            pair.paste(top, (0, 0))
            pair.paste(bottom, (0, top.height + 2))
            pairs.append(pair)
        sheet = grid(pairs, min(a.cols, len(pairs)))
    sheet.save(a.out, quality=88)
    print(a.out)


if __name__ == '__main__':
    main()
