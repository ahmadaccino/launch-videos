/// <reference path="./globals.d.ts" />
export const FPS = 60;
/** frame number in the 60fps reference -> seconds */
export const f = (frame: number) => frame / FPS;

/**
 * The runtime mounts a sub-composition into its host and drops the inner root's id,
 * so everything is scoped by the host's data-composition-id instead.
 */
export function scene(id: string) {
  // (no interpolated selector: the HTML bundler's CSS parser cannot read those)
  const root = Array.from(document.querySelectorAll<HTMLElement>("[data-composition-id]")).find((el) => el.dataset.compositionId === id)!;
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector(sel) as T;
  const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll(sel)) as T[];
  return { root, $, $$ };
}

let easeId = 0;
/**
 * An ease measured off the reference: `values` are one sample per frame of the property itself.
 * Returns the tween's end points and a CustomEase that passes through every sample, so the move
 * is still "from A to B", just with the curve the original actually follows.
 */
export function measured(values: number[]) {
  const from = values[0], to = values[values.length - 1];
  const span = to - from || 1;
  const n = values.length - 1;
  let d = "M0,0";
  for (let i = 1; i <= n; i++) {
    const x0 = (i - 1) / n, x1 = i / n;
    const y0 = (values[i - 1] - from) / span, y1 = (values[i] - from) / span;
    // straight segment written as a cubic (CustomEase wants cubics)
    d += ` C${x0 + (x1 - x0) / 3},${y0 + (y1 - y0) / 3} ${x0 + ((x1 - x0) * 2) / 3},${y0 + ((y1 - y0) * 2) / 3} ${x1},${y1}`;
  }
  return { from, to, frames: n, ease: CustomEase.create(`m${easeId++}`, d) };
}

/** Tween `prop` of `target` along per-frame samples that start at `startFrame`. */
export function follow(tl: gsap.core.Timeline, target: gsap.TweenTarget, prop: string, startFrame: number, values: number[]) {
  const m = measured(values);
  tl.fromTo(target, { [prop]: m.from }, { [prop]: m.to, duration: f(m.frames), ease: m.ease, immediateRender: false }, f(startFrame));
  return tl;
}

/** Samples given as sparse [frame, value] keys -> one value per frame (linear between keys). */
export function keys(...k: [number, number][]) {
  const out: number[] = [];
  for (let i = 0; i < k.length - 1; i++) {
    const [fa, va] = k[i], [fb, vb] = k[i + 1];
    for (let fr = fa; fr < fb; fr++) out.push(va + ((vb - va) * (fr - fa)) / (fb - fa));
  }
  out.push(k[k.length - 1][1]);
  return { start: k[0][0], values: out };
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
/** Piecewise-linear lookup in a [frame, ...numbers] table. */
export function sample(table: number[][], frame: number): number[] {
  if (frame <= table[0][0]) return table[0].slice(1);
  const last = table[table.length - 1];
  if (frame >= last[0]) return last.slice(1);
  let i = 0;
  while (table[i + 1][0] < frame) i++;
  const a = table[i], b = table[i + 1];
  const t = (frame - a[0]) / (b[0] - a[0]);
  return a.slice(1).map((v, j) => lerp(v, b[j + 1], t));
}
