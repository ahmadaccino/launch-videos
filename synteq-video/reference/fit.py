#!/usr/bin/env python3
"""Fit an ease to per-frame samples.
usage: fit.py "f:v f:v ..."  (frames may be sparse)  [--start F] [--end F] [--v0 V] [--v1 V]
Finds motion window (first..last change), normalises, reports best GSAP named ease + best cubic-bezier."""
import sys, math, itertools
import numpy as np
def named():
    E = {}
    E['none'] = lambda t: t
    for i, n in enumerate(['power1', 'power2', 'power3', 'power4'], start=2):
        E[n + '.in'] = (lambda p: lambda t: t ** p)(i)
        E[n + '.out'] = (lambda p: lambda t: 1 - (1 - t) ** p)(i)
        E[n + '.inOut'] = (lambda p: lambda t: (2 * t) ** p / 2 if t < .5 else 1 - (2 * (1 - t)) ** p / 2)(i)
    E['sine.in'] = lambda t: 1 - math.cos(t * math.pi / 2)
    E['sine.out'] = lambda t: math.sin(t * math.pi / 2)
    E['sine.inOut'] = lambda t: -(math.cos(math.pi * t) - 1) / 2
    E['expo.in'] = lambda t: 0 if t == 0 else 2 ** (10 * (t - 1))
    E['expo.out'] = lambda t: 1 if t == 1 else 1 - 2 ** (-10 * t)
    E['expo.inOut'] = lambda t: (2 ** (20 * t - 10) / 2 if t < .5 else (2 - 2 ** (-20 * t + 10)) / 2) if 0 < t < 1 else t
    E['circ.in'] = lambda t: 1 - math.sqrt(max(0, 1 - t * t))
    E['circ.out'] = lambda t: math.sqrt(max(0, 1 - (t - 1) ** 2))
    E['circ.inOut'] = lambda t: (1 - math.sqrt(max(0, 1 - (2 * t) ** 2))) / 2 if t < .5 else (math.sqrt(max(0, 1 - (-2 * t + 2) ** 2)) + 1) / 2
    for s in (1.2, 1.7, 2.5):
        E[f'back.out({s})'] = (lambda s: lambda t: 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2)(s)
    return E
def bez(x1, y1, x2, y2):
    def f(t):
        lo, hi = 0.0, 1.0
        for _ in range(30):
            u = (lo + hi) / 2
            x = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3
            if x < t: lo = u
            else: hi = u
        u = (lo + hi) / 2
        return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3
    return f
def fit(fr, va, start=None, end=None, v0=None, v1=None, quiet=False):
    fr = np.array(fr, float); va = np.array(va, float)
    v0 = va[0] if v0 is None else v0; v1 = va[-1] if v1 is None else v1
    rng = v1 - v0
    tol = max(abs(rng) * 0.004, 0.26)
    if start is None:
        idx = np.where(np.abs(va - v0) > tol)[0]; start = fr[max(0, idx[0] - 1)] if len(idx) else fr[0]
    if end is None:
        idx = np.where(np.abs(va - v1) > tol)[0]; end = fr[min(len(fr) - 1, idx[-1] + 1)] if len(idx) else fr[-1]
    best = []
    for s, e in itertools.product([start - 1, start, start + 1], [end - 1, end, end + 1, end + 3, end + 6]):
        if e - s < 2: continue
        m = (fr >= s) & (fr <= e); t = (fr[m] - s) / (e - s); p = (va[m] - v0) / rng
        for n, fn in named().items():
            err = math.sqrt(np.mean([(fn(tt) - pp) ** 2 for tt, pp in zip(t, p)])); best.append((err, n, s, e))
    best.sort()
    # bezier on the top window candidates
    bb = []
    for s, e in sorted({(b[2], b[3]) for b in best[:6]} | {(start, end)}):
        m = (fr >= s) & (fr <= e); t = (fr[m] - s) / (e - s); p = (va[m] - v0) / rng
        cur = (1e9, None)
        grid = [i / 10 for i in range(0, 11)]
        for x1 in grid:
            for x2 in grid:
                for y1 in [-.4, -.2, 0, .2, .4, .6, .8, 1, 1.2, 1.5]:
                    for y2 in [-.2, 0, .2, .4, .6, .8, 1, 1.2, 1.5]:
                        f = bez(x1, y1, x2, y2); err = math.sqrt(np.mean([(f(tt) - pp) ** 2 for tt, pp in zip(t, p)]))
                        if err < cur[0]: cur = (err, (x1, y1, x2, y2))
        x1, y1, x2, y2 = cur[1]; step = 0.05
        for _ in range(3):
            for dx1, dy1, dx2, dy2 in itertools.product([-step, 0, step], repeat=4):
                c = (min(1, max(0, x1 + dx1)), y1 + dy1, min(1, max(0, x2 + dx2)), y2 + dy2)
                f = bez(*c); err = math.sqrt(np.mean([(f(tt) - pp) ** 2 for tt, pp in zip(t, p)]))
                if err < cur[0]: cur = (err, c)
            x1, y1, x2, y2 = cur[1]; step /= 2
        bb.append((cur[0], cur[1], s, e))
    bb.sort()
    if not quiet:
        print(f'v {v0:g} -> {v1:g}  window guess f{start:g}..f{end:g}')
        for err, n, s, e in best[:4]: print(f'  {n:14s} f{s:g}-f{e:g} ({(e-s)/60:.3f}s @ {s/60:.3f}s) rms {err:.4f}')
        for err, c, s, e in bb[:2]: print(f'  bezier({c[0]:.3f},{c[1]:.3f},{c[2]:.3f},{c[3]:.3f}) f{s:g}-f{e:g} ({(e-s)/60:.3f}s) rms {err:.4f}')
    return best[:4], bb[:2]
if __name__ == '__main__':
    a = sys.argv[1:]; kw = {}
    while len(a) > 1 and a[-2].startswith('--'): kw[a[-2][2:]] = float(a[-1]); a = a[:-2]
    pts = [p.split(':') for p in a[0].split()]
    fit([float(p[0]) for p in pts], [float(p[1]) for p in pts], **kw)
