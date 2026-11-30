#!/usr/bin/env python3
"""Merge tracks into one dense per-frame file a Remotion scene can import.

  gen.py SCENE START END name[:from[:to]] ... --ref NAME [--project DIR]

Frames a card was not tracked on are filled by carrying it along with the scene's
global motion (the median per-frame translation and zoom of every card that was
tracked on that frame), so each card has a position on every frame of [from, to].
Writes <project>/src/data/SCENE.json:
  {start, cards: {name: {w, h, from, keys: [[x, y, scale], ...]}}}
"""
import json, os, sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv

if len(sys.argv) < 5:
    sys.exit(__doc__)
scene, start, end = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
specs = []
for arg in sys.argv[4:]:
    p = arg.split(':')
    specs.append((p[0], int(p[1]) if len(p) > 1 and p[1] else start, int(p[2]) if len(p) > 2 and p[2] else end))
centre_of_frame = np.array([lv.cfg()['width'] / 2, lv.cfg()['height'] / 2])
tracks = {}
for name, _, _ in specs:
    with open(os.path.join(lv.ref_dir(), 'tracks', f'{name}.json')) as fh:
        t = json.load(fh)
    tracks[name] = {'w': t['w'], 'h': t['h'], 'k': {k[0]: np.array(k[1:4]) for k in t['keys']}}


def centre(t, k):
    return np.array([k[0] + t['w'] * k[2] / 2, k[1] + t['h'] * k[2] / 2])


# global motion from frame n to n + 1: a zoom about the frame centre plus a translation
glob = {}
for n in range(start, end):
    zooms, moves = [], []
    for t in tracks.values():
        if n in t['k'] and n + 1 in t['k']:
            a, b = t['k'][n], t['k'][n + 1]
            r = b[2] / a[2]
            zooms.append(r)
            moves.append(centre(t, b) - centre_of_frame - (centre(t, a) - centre_of_frame) * r)
    if zooms:
        glob[n] = (float(np.median(zooms)), np.median(np.array(moves), axis=0))
if not glob:
    sys.exit('no two consecutive tracked frames anywhere in the range')
known = sorted(glob)


def motion(n):
    return glob[n] if n in glob else glob[min(known, key=lambda k: abs(k - n))]


out = {'start': start, 'cards': {}}
for name, a, b in specs:
    t = tracks[name]
    ks = dict(t['k'])
    have = sorted(k for k in ks if a <= k <= b) or sorted(ks)
    lo, hi = have[0], have[-1]
    for n0, n1 in zip(have, have[1:]):               # interior gaps: straight line
        for n in range(n0 + 1, n1):
            u = (n - n0) / (n1 - n0)
            ks[n] = ks[n0] * (1 - u) + ks[n1] * u
    for n in range(hi, b):                            # after the track: ride the global motion
        r, move = motion(n)
        c = centre_of_frame + (centre(t, ks[n]) - centre_of_frame) * r + move
        s = ks[n][2] * r
        ks[n + 1] = np.array([c[0] - t['w'] * s / 2, c[1] - t['h'] * s / 2, s])
    for n in range(lo, a, -1):                        # before it: the same, inverted
        r, move = motion(n - 1)
        c = centre_of_frame + (centre(t, ks[n]) - move - centre_of_frame) / r
        s = ks[n][2] / r
        ks[n - 1] = np.array([c[0] - t['w'] * s / 2, c[1] - t['h'] * s / 2, s])
    out['cards'][name] = {'w': t['w'], 'h': t['h'], 'from': a,
                          'keys': [[round(float(ks[n][0]), 1), round(float(ks[n][1]), 1), round(float(ks[n][2]), 4)] for n in range(a, b + 1)]}
    print(f'{name}: {a}-{b} (tracked {lo}-{hi})')
dest = os.path.join(lv.project_dir(), 'src', 'data')
os.makedirs(dest, exist_ok=True)
path = os.path.join(dest, f'{scene}.json')
with open(path, 'w') as fh:
    json.dump(out, fh, separators=(',', ':'))
print('wrote', path)
