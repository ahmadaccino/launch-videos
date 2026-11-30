#!/usr/bin/env python3
"""Find the hard cuts of a reference.

  cuts.py --ref NAME

Prints the cut frames and writes refs/NAME/cuts.json (cuts, shot ranges, shot-length
statistics). A cut at frame n means frame n is the first frame of a new shot.
Dissolves and continuous moves are not cuts; look at a contact sheet for those.
"""
import json, os, sys

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv

n_frames = lv.cfg()['frames']
cache = os.path.join(lv.ref_dir(), 'diffs.npy')
if os.path.exists(cache) and len(np.load(cache)) == n_frames:
    d = np.load(cache)
else:
    prev, diffs = None, []
    for n in range(n_frames):
        small = cv2.resize(cv2.imread(lv.half_path(n)), (160, 90), interpolation=cv2.INTER_AREA).astype(np.float32)
        diffs.append(0.0 if prev is None else float(np.abs(small - prev).mean()))
        prev = small
    d = np.array(diffs)
    np.save(cache, d)

# A hard cut is a one-frame spike well above both neighbours.
cuts = [n for n in range(1, n_frames - 1) if d[n] > 12 and d[n] > 2.5 * (max(d[n - 1], d[n + 1]) + 0.5)]
edges = [0, *cuts, n_frames]
shots = [[a, b] for a, b in zip(edges, edges[1:])]
lengths = [b - a for a, b in shots]
out = {'cuts': cuts, 'shots': shots, 'median_shot_frames': int(np.median(lengths)),
       'shortest_shot_frames': int(min(lengths)), 'longest_shot_frames': int(max(lengths))}
with open(os.path.join(lv.ref_dir(), 'cuts.json'), 'w') as fh:
    json.dump(out, fh)
    fh.write('\n')
print(f'{len(cuts)} hard cuts (frame: strength):')
print(' '.join(f'{c}({d[c]:.0f})' for c in cuts))
print(f'shots: median {out["median_shot_frames"]}f, shortest {out["shortest_shot_frames"]}f, longest {out["longest_shot_frames"]}f')
