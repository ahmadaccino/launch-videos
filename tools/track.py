#!/usr/bin/env python3
"""Motion-track a rectangular patch of the reference through a frame range.

  track.py NAME SRC_FRAME x,y,w,h START END [--tex] --ref NAME [--project DIR]

SRC_FRAME is a frame where the patch is sharp and unobstructed; x,y,w,h is its box
there, in full-resolution pixels. Writes refs/<ref>/tracks/NAME.json with one
similarity transform per tracked frame (x, y of the patch's top-left corner, scale,
rotation). --tex also exports the patch to <project>/public/tex/NAME.jpg.

Tracking is SIFT + RANSAC, walked outward from SRC_FRAME and gated against the last
accepted frame, so blur and occlusion show up as gaps rather than as wrong data.
Fill the gaps with gen.py.
"""
import argparse, json, os, sys

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lv


def smooth(values, win):
    if len(values) < win:
        return values
    pad = win // 2
    padded = np.concatenate([np.repeat(values[:1], pad), values, np.repeat(values[-1:], pad)])
    return np.convolve(padded, np.ones(win) / win, mode='valid')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('name'); ap.add_argument('src', type=int); ap.add_argument('rect')
    ap.add_argument('start', type=int); ap.add_argument('end', type=int)
    ap.add_argument('--tex', action='store_true'); ap.add_argument('--quiet', action='store_true')
    ap.add_argument('--min', type=int, default=10, help='minimum RANSAC inliers')
    ap.add_argument('--smooth', type=int, default=5, help='moving-average window, frames')
    ap.add_argument('--maxrot', type=float, default=3.0, help='reject fits rotated more than this, degrees')
    ap.add_argument('--gate', type=float, default=160.0, help='largest believable move, px per frame')
    a = ap.parse_args()
    x, y, w, h = [int(v) for v in a.rect.split(',')]
    k = lv.scale()
    if a.tex:
        pub = os.path.join(lv.project_dir(), 'public', 'tex')
        os.makedirs(pub, exist_ok=True)
        cv2.imwrite(os.path.join(pub, f'{a.name}.jpg'), cv2.imread(lv.full_path(a.src))[y:y + h, x:x + w], [cv2.IMWRITE_JPEG_QUALITY, 93])

    sift = cv2.SIFT_create(nfeatures=4000, contrastThreshold=0.02)
    half = cv2.imread(lv.half_path(a.src))
    tpl = half[int(y / k):int((y + h) / k), int(x / k):int((x + w) / k)]
    tpl = cv2.resize(tpl, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)   # template in full-res pixels
    kp1, d1 = sift.detectAndCompute(cv2.cvtColor(tpl, cv2.COLOR_BGR2GRAY), None)
    matcher = cv2.BFMatcher()

    def fit(n):
        kp2, d2 = sift.detectAndCompute(cv2.cvtColor(cv2.imread(lv.half_path(n)), cv2.COLOR_BGR2GRAY), None)
        if d1 is None or d2 is None or len(kp2) < 4:
            return None
        pairs = matcher.knnMatch(d1, d2, k=2)
        good = [p[0] for p in pairs if len(p) == 2 and p[0].distance < 0.75 * p[1].distance]
        if len(good) < a.min:
            return None
        src = np.float32([kp1[g.queryIdx].pt for g in good])
        dst = np.float32([kp2[g.trainIdx].pt for g in good]) * k
        m, inliers = cv2.estimateAffinePartial2D(src, dst, method=cv2.RANSAC, ransacReprojThreshold=4)
        if m is None or int(inliers.sum()) < a.min:
            return None
        s = float(np.hypot(m[0, 0], m[1, 0]))
        rot = float(np.degrees(np.arctan2(m[1, 0], m[0, 0])))
        if abs(rot) >= a.maxrot or not 0.08 < s < 12:
            return None
        return [float(m[0, 2]), float(m[1, 2]), s, rot]

    acc = {a.src: [float(x), float(y), 1.0, 0.0]}
    for direction in (1, -1):
        last_n, last = a.src, acc[a.src]
        n = a.src + direction
        while a.start <= n <= a.end:
            r = fit(n)
            if r is not None:
                gap = abs(n - last_n)
                moved = np.hypot(r[0] - last[0], r[1] - last[1])
                zoomed = abs(np.log(r[2] / last[2]))
                if moved < a.gate * gap + 30 and zoomed < 0.12 * gap + 0.03:
                    acc[n] = r
                    last_n, last = n, r
            n += direction
    frames = sorted(n for n in acc if a.start <= n <= a.end)
    if len(frames) < 2:
        sys.exit(f'{a.name}: lost everywhere; pick a sharper SRC_FRAME or a more textured patch')
    arr = np.array([[n] + acc[n] for n in frames], dtype=float)
    runs = np.split(np.arange(len(arr)), np.where(np.diff(arr[:, 0]) > 1)[0] + 1)
    for run in runs:                       # smooth contiguous runs only
        for c in (1, 2, 3, 4):
            arr[run, c] = smooth(arr[run, c], a.smooth)
    tracks = os.path.join(lv.ref_dir(), 'tracks')
    os.makedirs(tracks, exist_ok=True)
    with open(os.path.join(tracks, f'{a.name}.json'), 'w') as fh:
        json.dump({'name': a.name, 'w': w, 'h': h, 'src': a.src,
                   'keys': [[int(r[0]), round(r[1], 1), round(r[2], 1), round(r[3], 4), round(r[4], 2)] for r in arr]}, fh)
    total = a.end - a.start + 1
    segs = ', '.join(f'{int(arr[r[0], 0])}-{int(arr[r[-1], 0])}' for r in runs)
    print(f'{a.name}: {len(arr)}/{total} frames; runs: {segs}')
    if not a.quiet:
        idx = np.linspace(0, len(arr) - 1, min(10, len(arr))).astype(int)
        print('   ' + ' | '.join(f'f{int(arr[i, 0])}: {arr[i, 1]:.0f},{arr[i, 2]:.0f} s{arr[i, 3]:.2f}' for i in idx))


if __name__ == '__main__':
    main()
