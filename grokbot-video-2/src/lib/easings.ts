import type { EaseFn, Keyframe, Point2D } from "./types";

export const FPS = 30;

export const clamp = (v: number, min: number, max: number): number =>
  v < min ? min : v > max ? max : v;

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const invLerp = (a: number, b: number, v: number): number =>
  a === b ? 0 : clamp((v - a) / (b - a), 0, 1);

export const linear: EaseFn = (t) => t;

/**
 * Exact cubic-bezier(x1, y1, x2, y2) solver matching CSS / After Effects value graphs.
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): EaseFn {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;

  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (u: number): number => ((ax * u + bx) * u + cx) * u;
  const sampleY = (u: number): number => ((ay * u + by) * u + cy) * u;
  const sampleDerivX = (u: number): number => (3 * ax * u + 2 * bx) * u + cx;

  return (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 6; i++) {
      const xErr = sampleX(u) - t;
      if (Math.abs(xErr) < 1e-6) break;
      const d = sampleDerivX(u);
      if (Math.abs(d) < 1e-6) break;
      u -= xErr / d;
    }
    if (u < 0 || u > 1) {
      let lo = 0;
      let hi = 1;
      u = t;
      for (let i = 0; i < 14; i++) {
        const x = sampleX(u);
        if (Math.abs(x - t) < 1e-6) break;
        if (x < t) lo = u;
        else hi = u;
        u = 0.5 * (lo + hi);
      }
    }
    return sampleY(u);
  };
}

export const ease = {
  linear,
  // Classic motion-design curves matching Bitmap Studio / After Effects graphs
  outQuad: cubicBezier(0.25, 0.46, 0.45, 0.94),
  outCubic: cubicBezier(0.22, 1, 0.36, 1),
  outQuart: cubicBezier(0.165, 0.84, 0.44, 1),
  outQuint: cubicBezier(0.23, 1, 0.32, 1),
  outExpo: cubicBezier(0.16, 1, 0.3, 1),
  inQuad: cubicBezier(0.55, 0.085, 0.68, 0.53),
  inCubic: cubicBezier(0.55, 0.055, 0.675, 0.19),
  inQuart: cubicBezier(0.895, 0.03, 0.685, 0.22),
  inExpo: cubicBezier(0.7, 0, 0.84, 0),
  inOutQuad: cubicBezier(0.455, 0.03, 0.515, 0.955),
  inOutCubic: cubicBezier(0.65, 0, 0.35, 1),
  inOutQuart: cubicBezier(0.76, 0, 0.24, 1),
  inOutQuint: cubicBezier(0.83, 0, 0.17, 1),
  inOutExpo: cubicBezier(0.87, 0, 0.13, 1),
  // Whip curve (tight S-curve used for iPhone drops & camera zooms)
  whip: cubicBezier(0.78, 0, 0.16, 1),
  // Subtle overshoot pop
  outBack: cubicBezier(0.34, 1.38, 0.64, 1),
  outBackSoft: cubicBezier(0.34, 1.18, 0.64, 1),
  // Snappy settle for pills & bubbles
  pillExpand: cubicBezier(0.18, 0.98, 0.24, 1),
  // Smooth step
  smooth: (t: number): number => t * t * (3 - 2 * t),
} as const;

/**
 * Closed-form underdamped harmonic spring response (0 -> 1 with overshoot & damped oscillation).
 */
export function dampedSpring(
  t: number,
  omega = 15,
  zeta = 0.42,
): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const wd = omega * Math.sqrt(Math.max(1e-4, 1 - zeta * zeta));
  const env = Math.exp(-zeta * omega * t);
  const val = 1 - env * (Math.cos(wd * t) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd * t));
  // Normalize end to hit 1 cleanly
  const envEnd = Math.exp(-zeta * omega);
  const endVal = 1 - envEnd * (Math.cos(wd) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(wd));
  return endVal === 0 ? val : val / endVal;
}

/**
 * Evaluate a piecewise keyframe track at `frame`.
 * Each keyframe's `ease` applies to the segment ENDING at that keyframe (from prev -> curr).
 */
export function kf(frame: number, keys: readonly Keyframe[]): number {
  if (keys.length === 0) return 0;
  const first = keys[0]!;
  if (frame <= first.f) return first.v;
  const last = keys[keys.length - 1]!;
  if (frame >= last.f) return last.v;

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i]!;
    const b = keys[i + 1]!;
    if (frame >= a.f && frame <= b.f) {
      if (b.f === a.f) return b.v;
      const u = (frame - a.f) / (b.f - a.f);
      const e = b.ease ? b.ease(u) : u;
      return a.v + (b.v - a.v) * e;
    }
  }
  return last.v;
}

/**
 * Map frame range [f0, f1] to [v0, v1] with an easing function, clamped outside.
 */
export function seg(
  frame: number,
  f0: number,
  f1: number,
  v0: number,
  v1: number,
  easeFn: EaseFn = linear,
): number {
  if (frame <= f0) return v0;
  if (frame >= f1) return v1;
  return v0 + (v1 - v0) * easeFn((frame - f0) / (f1 - f0));
}

/**
 * Evaluate a cubic Bezier 2D curve at parameter u in [0, 1].
 */
export function bezier2D(
  u: number,
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
): Point2D {
  const m = 1 - u;
  const m2 = m * m;
  const u2 = u * u;
  return {
    x: m2 * m * p0.x + 3 * m2 * u * p1.x + 3 * m * u2 * p2.x + u2 * u * p3.x,
    y: m2 * m * p0.y + 3 * m2 * u * p1.y + 3 * m * u2 * p2.y + u2 * u * p3.y,
  };
}
