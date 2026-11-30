#!/usr/bin/env python3
"""Fit a cubic-bezier ease to a measured per-frame series.

usage (as a module): fit(frames, values, v_end=None, v_start=None) -> prints best (f0, dur, x1,y1,x2,y2), named-ease errors
Run with: uv run --with scipy --with numpy --with pillow python fit.py  (reads "frame value" lines on stdin)
"""
import sys, numpy as np
from scipy.optimize import minimize

def bez(x1, y1, x2, y2):
    def e(x):
        x = np.clip(np.asarray(x, float), 0, 1)
        t = x.copy()
        cx, bx = 3 * x1, 3 * (x2 - x1) - 3 * x1; ax = 1 - cx - bx
        cy, by = 3 * y1, 3 * (y2 - y1) - 3 * y1; ay = 1 - cy - by
        lo, hi = np.zeros_like(t), np.ones_like(t)
        for _ in range(40):
            v = ((ax * t + bx) * t + cx) * t
            hi = np.where(v > x, t, hi); lo = np.where(v <= x, t, lo); t = (lo + hi) / 2
        return ((ay * t + by) * t + cy) * t
    return e

NAMED = {
    "power1.out": lambda x: 1 - (1 - x), "power2.out": lambda x: 1 - (1 - x) ** 2, "power3.out": lambda x: 1 - (1 - x) ** 3,
    "power4.out": lambda x: 1 - (1 - x) ** 4, "expo.out": lambda x: np.where(x >= 1, 1, 1 - 2 ** (-10 * x)),
    "power2.inOut": lambda x: np.where(x < .5, 2 * x * x, 1 - (-2 * x + 2) ** 2 / 2), "power3.inOut": lambda x: np.where(x < .5, 4 * x ** 3, 1 - (-2 * x + 2) ** 3 / 2),
    "power4.inOut": lambda x: np.where(x < .5, 8 * x ** 4, 1 - (-2 * x + 2) ** 4 / 2), "expo.inOut": lambda x: np.where(x < .5, 2 ** (20 * x - 10) / 2, (2 - 2 ** (-20 * x + 10)) / 2),
    "power2.in": lambda x: x ** 2, "power3.in": lambda x: x ** 3, "power4.in": lambda x: x ** 4, "expo.in": lambda x: np.where(x <= 0, 0, 2 ** (10 * x - 10)),
    "sine.inOut": lambda x: -(np.cos(np.pi * x) - 1) / 2, "sine.out": lambda x: np.sin(x * np.pi / 2), "circ.out": lambda x: np.sqrt(1 - (x - 1) ** 2),
}

def fit(fr, v, v_start=None, v_end=None, f0=None, f1=None, quiet=False):
    fr, v = np.asarray(fr, float), np.asarray(v, float)
    ve = v[-1] if v_end is None else v_end
    def model(p):
        a, d, vs, x1, y1, x2, y2 = p
        return vs + (ve - vs) * bez(np.clip(x1, 0, 1), y1, np.clip(x2, 0, 1), y2)((fr - a) / max(d, 0.5))
    def loss(p):
        pen = 0
        if f0 is not None: pen += 1e3 * (p[0] - f0) ** 2
        if f1 is not None: pen += 1e3 * (p[0] + p[1] - f1) ** 2
        if v_start is not None: pen += 1e3 * (p[2] - v_start) ** 2
        return ((model(p) - v) ** 2).mean() + pen
    best = None
    for a in ([f0] if f0 is not None else [fr[0] - 2, fr[0] - 1, fr[0]]):
        for d in ([f1 - a] if f1 is not None else [fr[-1] - a, (fr[-1] - a) * 1.4, (fr[-1] - a) * 2]):
            for c in [(0.2, 0, 0, 1), (0.25, 0.1, 0.25, 1), (0.4, 0, 0.2, 1), (0.65, 0, 0.35, 1), (0, 0, 0.2, 1), (0.5, 0, 1, 0.5), (0.16, 1, 0.3, 1)]:
                vs0 = v_start if v_start is not None else v[0]
                r = minimize(loss, [a, d, vs0, *c], method="Nelder-Mead", options={"maxiter": 6000, "xatol": 1e-4, "fatol": 1e-6})
                if best is None or r.fun < best.fun: best = r
    p = best.x
    rng = abs(ve - p[2]) or 1
    res = {"f0": round(p[0], 2), "dur_frames": round(p[1], 2), "v_start": round(p[2], 2), "v_end": round(float(ve), 2),
           "bez": [round(float(np.clip(p[3], 0, 1)), 3), round(p[4], 3), round(float(np.clip(p[5], 0, 1)), 3), round(p[6], 3)], "rmse": round(float(np.sqrt(best.fun)), 3), "rmse_pct": round(float(np.sqrt(best.fun)) / rng * 100, 2)}
    named = {}
    for k, e in NAMED.items():
        def l2(q, e=e):
            a, d, vs = q
            return ((vs + (ve - vs) * e(np.clip((fr - a) / max(d, 0.5), 0, 1)) - v) ** 2).mean()
        bb = None
        for a in [p[0], fr[0] - 1, fr[0]]:
            for d in [p[1], fr[-1] - a]:
                r = minimize(l2, [a, d, p[2]], method="Nelder-Mead", options={"maxiter": 3000})
                if bb is None or r.fun < bb.fun: bb = r
        named[k] = (round(float(np.sqrt(bb.fun)) / rng * 100, 2), round(bb.x[0], 1), round(bb.x[1], 1), round(bb.x[2], 1))
    top = sorted(named.items(), key=lambda kv: kv[1][0])[:4]
    res["named(rmse%,f0,dur,v0)"] = top
    if not quiet: print(res)
    return res

if __name__ == "__main__":
    rows = [l.split() for l in sys.stdin if l.strip()]
    fit([float(r[0]) for r in rows], [float(r[1]) for r in rows])
