export type Ease = (t: number) => number;

/**
 * CSS cubic-bezier as a function, so the same four numbers mean the same curve
 * in a stylesheet, a design token and a tween.
 */
export const bezier = (x1: number, y1: number, x2: number, y2: number): Ease => {
  if (x1 === y1 && x2 === y2) {
    return (t) => t;
  }
  const SAMPLES = 11;
  const STEP = 1 / (SAMPLES - 1);
  const a = (p1: number, p2: number) => 1 - 3 * p2 + 3 * p1;
  const b = (p1: number, p2: number) => 3 * p2 - 6 * p1;
  const c = (p1: number) => 3 * p1;
  const at = (t: number, p1: number, p2: number) => ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t;
  const slope = (t: number, p1: number, p2: number) => 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1);
  const table = new Float32Array(SAMPLES);
  for (let i = 0; i < SAMPLES; i++) {
    table[i] = at(i * STEP, x1, x2);
  }
  const solve = (x: number) => {
    let start = 0;
    let i = 1;
    for (; i !== SAMPLES - 1 && table[i] <= x; i++) {
      start += STEP;
    }
    i--;
    const guess = start + ((x - table[i]) / (table[i + 1] - table[i])) * STEP;
    const s = slope(guess, x1, x2);
    if (s >= 0.001) {
      let t = guess;
      for (let n = 0; n < 4; n++) {
        const d = slope(t, x1, x2);
        if (d === 0) {
          return t;
        }
        t -= (at(t, x1, x2) - x) / d;
      }
      return t;
    }
    if (s === 0) {
      return guess;
    }
    let lo = start;
    let hi = start + STEP;
    let t = 0;
    for (let n = 0; n < 10; n++) {
      t = lo + (hi - lo) / 2;
      const dx = at(t, x1, x2) - x;
      if (Math.abs(dx) <= 1e-7) {
        break;
      }
      if (dx > 0) {
        hi = t;
      } else {
        lo = t;
      }
    }
    return t;
  };
  return (x) => (x <= 0 ? 0 : x >= 1 ? 1 : at(solve(x), y1, y2));
};

/**
 * A move in `n` equal jumps: text typed a character at a time, a picture that updates at a lower
 * rate than the film.
 */
export const steps = (n: number): Ease => (t) => Math.floor(t * n + 1e-6) / n;

/**
 * The curves the films are built on. Pick by what the thing is doing, not by
 * how it looked somewhere else.
 */
export const ease = {
  /** Arriving: fast start, long settle. The default for anything entering. */
  out: bezier(0.16, 1, 0.3, 1),
  /** A gentler arrival, and long settles. */
  soft: bezier(0.33, 1, 0.68, 1),
  /** Moving something already on screen: camera, morphs, reflows. */
  inOut: bezier(0.65, 0, 0.35, 1),
  /** A move that snaps: whip pans, hard reframes. */
  whip: bezier(0.83, 0, 0.17, 1),
  /** Leaving. */
  in: bezier(0.5, 0, 0.9, 0.4),
  /** One shape carrying into the next: late start, decisive landing. */
  travel: bezier(0.68, 0, 0.2, 1),
  /** A crisp slide that stops hard: type that arrives already sharp. */
  sharp: bezier(0.19, 1, 0.22, 1),
  /** Leaving in a hurry: an exit that accelerates into a cut. */
  inHard: ((t) => t * t * t * t) as Ease,
  /** A friendly arrival: a little past the mark, then back. */
  back: bezier(0.34, 1.38, 0.64, 1),
  /** Drift and anything that must not call attention to itself. */
  linear: ((t) => t) as Ease,
  quadOut: ((t) => 1 - (1 - t) * (1 - t)) as Ease,
  /** `--ease-out-quint`. */
  quint: bezier(0.22, 1, 0.36, 1),
  /** `--ease-drawer`: sheets and drawers. */
  drawer: bezier(0.32, 0.72, 0, 1),
};
