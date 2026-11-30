#!/usr/bin/env python3
"""Measure the amount ("$347") off the reference and write src/data/s2.ts:
per-frame centre x of each glyph, the common scale, and the group's centre y, for f107..f244."""
import cv2, numpy as np, json
A, B = 107, 244
cap = cv2.VideoCapture('ref/source.mp4'); cap.set(cv2.CAP_PROP_POS_FRAMES, A)
WIPE_R = [1920, 1849, 1736, 1625, 1517, 1413, 1351, 1285, 1221, 1154, 1090, 1021, 955, 890, 825, 763, 701, 641, 583, 526, 471, 419,
          369, 323, 277, 237, 197, 162, 129, 101, 75, 54, 35, 21, 11, 5, 0]          # right edge of scene 1's field, f101 ->
H0 = 678.0                                   # glyph group height at full size
W = {'$': 391, '3': 403, '4': 413.5, '7': 380}   # glyph widths at full size
# packed layout at full size, ink boxes measured where nothing covers them: $ [0,433] 3 [446,849] 4 [856,1269] 7 [1238,1618]
PACK = {'$': 216.5, '3': 647.5, '4': 1062.75, '7': 1428}   # centre offsets from the group's left edge while packed
THREE_LEFT = 446                                        # the '3' is never clipped by scene 1's field, so it anchors the group
rows = []
for n in range(A, B + 1):
    ok, fr = cap.read()
    b, g, r = fr[:, :, 0].astype(int), fr[:, :, 1].astype(int), fr[:, :, 2].astype(int)
    m = (b > 200) & (r < 110) & (g > 110) & (g < 200)
    if n - 101 < len(WIPE_R): m[:, :WIPE_R[n - 101] + 6] = False
    if n >= 206: m[max(0, 1080 - (n - 200) * 14):] = False        # sky rising from the bottom
    cols = m.sum(axis=0) > 2
    runs, start = [], None
    for x in range(1920):
        if cols[x] and start is None: start = x
        if not cols[x] and start is not None:
            if x - start > 40: runs.append((start, x - 1))
            start = None
    if start is not None and 1919 - start > 40: runs.append((start, 1919))
    ys = np.where(m.sum(axis=1) > 2)[0]
    rec = {'f': n, 'h': None, 'cy': None, 'c': [None] * 4}
    if len(ys) and n <= 166:                 # before the chips cover anything: trust the full bbox
        rec['h'] = float(ys.max() - ys.min() + 1); rec['cy'] = float((ys.max() + ys.min()) / 2)
    if len(runs) == 4 and n >= 137:
        rec['c'] = [(a + b2) / 2 for a, b2 in runs]
    rows.append((rec, runs, ys))
# --- scale ---
h = np.array([np.nan if r[0]['h'] is None else r[0]['h'] for r in rows])
# entry: glyphs are clipped by the frame edge until f113, full size there
for i, (rec, runs, ys) in enumerate(rows):
    if rec['f'] < 113: h[i] = H0
# after f166 use the '$' glyph's own height (chips never cover its left part): rows of x<600 blue
cap.set(cv2.CAP_PROP_POS_FRAMES, A)
dollar_h, dollar_cy = {}, {}
for n in range(A, B + 1):
    ok, fr = cap.read()
    if n < 150: continue
    b, g, r = fr[:, :, 0].astype(int), fr[:, :, 1].astype(int), fr[:, :, 2].astype(int)
    m = (b > 200) & (r < 110) & (g > 110) & (g < 200)
    if n >= 205 and (n - 1) in dollar_cy:                                # the sky is blue too: only look where the glyph was
        c, hh = dollar_cy[n - 1], dollar_h[n - 1]
        m[:max(0, int(c - hh / 2 - 30))] = False; m[int(c + hh / 2 + 12):] = False
    sub = m[:, 150:640]
    cols = np.where(sub.sum(axis=0) > 2)[0]
    if len(cols) < 20: continue
    x0, x1 = cols.min() + 150, cols.max() + 150
    ys = np.where(m[:, x0:x0 + (x1 - x0) // 2].sum(axis=1) > 1)[0]      # left half of the '$'
    if n >= 205 and (n - 1) in dollar_cy:                                # the sky is blue too: stay near last frame's glyph
        c, hh = dollar_cy[n - 1], dollar_h[n - 1]
        ys = ys[(ys > c - hh / 2 - 30) & (ys < c + hh / 2 + 12)]
    if len(ys): dollar_h[n] = float(ys.max() - ys.min() + 1); dollar_cy[n] = float((ys.max() + ys.min()) / 2)
k = np.mean([h[n - A] / dollar_h[n] for n in range(155, 166)])          # '$' left half height -> group height
for n in range(167, 222):
    if n in dollar_h: h[n - A] = dollar_h[n] * k
h[222 - A:] = h[221 - A]                                                # size holds once the sky starts carrying it up
idx = np.arange(len(h)); ok = ~np.isnan(h); h = np.interp(idx, idx[ok], h[ok])
S = h / H0
# --- centre y ---
cy = np.full(len(rows), 536.5)
for n in range(167, B + 1):
    if n in dollar_cy: cy[n - A] = dollar_cy[n] + (536.5 - np.mean([dollar_cy[q] for q in range(160, 166)]))
# --- glyph centres ---
C = np.full((len(rows), 4), np.nan)
for i, (rec, runs, ys) in enumerate(rows):
    n = rec['f']
    if n < 137:
        if runs:
            if n < 113: x0 = [1960, 1908, 1886, 1856, 1818, 1766][n - 107]
            elif n < 116: x0 = runs[0][0]                       # only the '$' is in frame, and nothing covers it yet
            else:                                               # the field's edge hides the '$'s left side: anchor on the '3'
                three = runs[1][0] if len(runs) >= 2 else runs[0][0]
                x0 = three - THREE_LEFT * S[i]
            for j, key in enumerate('$347'): C[i, j] = x0 + PACK[key] * S[i]
    elif rec['c'][0] is not None:
        C[i] = rec['c']
# chips/cursor break runs later: fill from the '$' (always clean) by assuming the spread keeps its proportions
last = max(i for i in range(len(rows)) if not np.isnan(C[i, 1]) and rows[i][0]['f'] <= 166)
ratio = (C[last] - 967) / S[last]
for i in range(last + 1, len(rows)):
    C[i] = 967 + ratio * S[i]
for j in range(4):
    okj = ~np.isnan(C[:, j]); C[:, j] = np.interp(idx, idx[okj], C[okj, j])
# the cloud swallows the glyph from f241 on: continue the lift by hand from the frames where it is still readable
for n, v in zip(range(241, B + 1), [425, 400, 375, 347, 320, 295]):
    if n - A < len(cy): cy[n - A] = v
out = {'start': A, 'scale': [round(float(v), 4) for v in S], 'cy': [round(float(v), 1) for v in cy],
       'x': [[round(float(v), 1) for v in C[:, j]] for j in range(4)]}
with open('src/data/s2.ts', 'w') as fh:
    fh.write('// generated by tools/gen_s2.py from the reference: one sample per frame from `start`\n')
    fh.write('export const AMOUNT = ' + json.dumps(out) + ' as const;\n')
print('frames', A, B, 'scale f113/f136/f150/f165/f180/f200/f240:', [round(float(S[n - A]), 3) for n in (113, 136, 150, 165, 180, 200, 240)])
print('x[$]', [round(float(C[n - A, 0])) for n in (113, 116, 120, 124, 130, 136, 142, 150, 165, 176, 200, 240)])
print('x[7]', [round(float(C[n - A, 3])) for n in (113, 116, 120, 124, 130, 136, 142, 150, 165, 176, 200, 240)])
print('cy', [float(cy[n - A]) for n in (165, 200, 226, 230, 236, 240, 244)])
