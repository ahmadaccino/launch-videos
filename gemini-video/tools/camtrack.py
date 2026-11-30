#!/usr/bin/env python3
"""Frame-to-frame similarity (scale + translation) of a UI under a moving camera, accumulated from a reference frame.
usage: camtrack.py A B REF  -> prints per frame: scale tx ty mapping REF-frame screen coords to that frame's screen coords."""
import sys, numpy as np, cv2, json
from ref import *
A, B, REF = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
sift = cv2.SIFT_create(nfeatures=4000, contrastThreshold=0.004, edgeThreshold=20)
bf = cv2.BFMatcher()
prev = None; rel = {}
fr = {}
for n, im in frames(A, B):
    g = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY)
    g = cv2.createCLAHE(clipLimit=4.0, tileGridSize=(8, 8)).apply(g)
    # hide the cursor: saturated blue outline and the white fill beside it
    a = im.astype(int); blue = ((a[..., 2] > 200) & (a[..., 0] < 130) & (a[..., 2] - a[..., 0] > 110)).astype(np.uint8)
    mask = 255 - cv2.dilate(blue, np.ones((90, 90), np.uint8)) * 255
    kp, des = sift.detectAndCompute(g, mask)
    if prev is not None and des is not None and prev[1] is not None:
        m = bf.knnMatch(prev[1], des, k=2)
        good = [x for x, y in m if x.distance < 0.7 * y.distance]
        M = None
        if len(good) >= 6:
            src = np.float32([prev[0][x.queryIdx].pt for x in good]); dst = np.float32([kp[x.trainIdx].pt for x in good])
            # static texture (grain, the backdrop) also matches; when the moved matches agree on one camera move, use it
            moved = np.hypot(*(dst - src).T) > 1.5
            M, inl = cv2.estimateAffinePartial2D(src, dst, method=cv2.RANSAC, ransacReprojThreshold=1.5)
            if moved.sum() >= 100:
                M2, inl2 = cv2.estimateAffinePartial2D(src[moved], dst[moved], method=cv2.RANSAC, ransacReprojThreshold=1.5)
                if M2 is not None and inl2.sum() >= 100 and 0.9 < np.hypot(M2[0, 0], M2[1, 0]) < 1.12: M, inl = M2, inl2
        if M is None: rel[n] = None
        else: rel[n] = (float(np.hypot(M[0, 0], M[1, 0])), float(M[0, 2]), float(M[1, 2]), int(inl.sum()), len(good))
    prev = (kp, des)
# accumulate from REF
T = {REF: (1.0, 0.0, 0.0)}
for n in range(REF + 1, B + 1):
    r = rel.get(n); s, tx, ty = T[n - 1]
    if r is None: T[n] = None; print(n, "LOST"); break
    T[n] = (s * r[0], r[0] * tx + r[1], r[0] * ty + r[2])
for n in range(REF - 1, A - 1, -1):
    r = rel.get(n + 1); 
    if r is None or T.get(n + 1) is None: print(n, "LOST"); break
    s, tx, ty = T[n + 1]
    # frame n -> n+1 is r ; REF->n = inverse(r) o (REF->n+1)
    T[n] = (s / r[0], (tx - r[1]) / r[0], (ty - r[2]) / r[0])
for n in sorted(T):
    if T[n] is None: continue
    r = rel.get(n)
    print(n, "s %.4f tx %.1f ty %.1f" % T[n], ("inl %d/%d" % (r[3], r[4])) if r else "")
json.dump({str(k): v for k, v in T.items() if v}, open(f"/tmp/cam_{A}_{B}_{REF}.json", "w"))
