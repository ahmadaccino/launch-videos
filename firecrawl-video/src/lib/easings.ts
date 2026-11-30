export type EaseFn = (t: number) => number;

export const FPS = 60;
export const WIDTH = 1280;
export const HEIGHT = 720;
export const TOTAL_DURATION = 19.25;

export function frameToSec(frame: number): number {
  return frame / FPS;
}

export function clamp01(t: number): number {
  return t <= 0 ? 0 : t >= 1 ? 1 : t;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function remap(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  ease?: EaseFn,
): number {
  const raw = clamp01((value - inMin) / (inMax - inMin));
  const p = ease ? ease(raw) : raw;
  return lerp(outMin, outMax, p);
}

/**
 * Exact CSS/After Effects cubic-bezier(x1, y1, x2, y2) solver.
 * Works directly as a GSAP ease function `(t: number) => number`.
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): EaseFn {
  const ax = 3 * x1 - 3 * x2 + 1;
  const bx = 3 * x2 - 6 * x1;
  const cx = 3 * x1;

  const ay = 3 * y1 - 3 * y2 + 1;
  const by = 3 * y2 - 6 * y1;
  const cy = 3 * y1;

  const sampleX = (u: number) => ((ax * u + bx) * u + cx) * u;
  const sampleY = (u: number) => ((ay * u + by) * u + cy) * u;
  const sampleDerivX = (u: number) => (3 * ax * u + 2 * bx) * u + cx;

  return (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 6; i++) {
      const dx = sampleX(u) - t;
      if (Math.abs(dx) < 1e-7) break;
      const d = sampleDerivX(u);
      if (Math.abs(d) < 1e-6) break;
      u -= dx / d;
    }
    if (u < 0 || u > 1 || Math.abs(sampleX(u) - t) > 1e-5) {
      let lo = 0;
      let hi = 1;
      u = t;
      for (let i = 0; i < 20; i++) {
        const x = sampleX(u);
        if (Math.abs(x - t) < 1e-7) break;
        if (t > x) lo = u;
        else hi = u;
        u = 0.5 * (lo + hi);
      }
    }
    return sampleY(u);
  };
}

export const EASE = {
  linear: (t: number) => clamp01(t),
  expoOut: (t: number) => (t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(2, -10 * t)),
  expoIn: (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, 10 * (t - 1))),
  power2Out: (t: number) => 1 - Math.pow(1 - clamp01(t), 2),
  power3Out: (t: number) => 1 - Math.pow(1 - clamp01(t), 3),
  power4Out: (t: number) => 1 - Math.pow(1 - clamp01(t), 4),
  power3In: (t: number) => Math.pow(clamp01(t), 3),
  power4In: (t: number) => Math.pow(clamp01(t), 4),
  power3InOut: (t: number) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  },
  snappyOut: cubicBezier(0.16, 1, 0.3, 1),
  quintOut: cubicBezier(0.22, 1, 0.36, 1),
  sharpOut: cubicBezier(0.19, 1, 0.22, 1),
  scrollInOut: cubicBezier(0.68, 0, 0.22, 1),
  power2InOut: (t: number) => {
    const x = clamp01(t);
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  },
  exitWhipIn: cubicBezier(0.7, 0, 0.84, 0),
  iconPop: cubicBezier(0.22, 1.08, 0.36, 1),
} as const;

export function interpolatePathNumbers(
  template: string,
  a: readonly number[],
  b: readonly number[],
  t: number,
): string {
  let idx = 0;
  return template.replace(/\{\}/g, () => {
    const v = a[idx] + (b[idx] - a[idx]) * t;
    idx++;
    return v.toFixed(2);
  });
}
