export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Progress of `v` through [a, b], clamped to 0..1. */
export const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

/** Zoom reads evenly when it is interpolated as a ratio, not a difference. */
export const zoomLerp = (a: number, b: number, t: number) => a * Math.pow(b / a, t);

/** `rgb()` between two [r, g, b] colours. */
export const mixRgb = (a: readonly number[], b: readonly number[], t: number) =>
  `rgb(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))})`;

/** Deterministic 0..1 from a string: renders must be identical every time. */
export const seeded = (seed: string) => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
};
