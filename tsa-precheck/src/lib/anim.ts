import {Easing, interpolate} from 'remotion';

/**
 * Motion vocabulary for the film. The first five curves are the ones the
 * ElevenLabs reel is built on; `quint` and `drawer` are America's own tokens
 * (`--ease-out-quint`, `--ease-drawer` in packages/ui/styles.css), used wherever
 * the film shows a product transition.
 */
export const ease = {
  /** Fast start, long settle. The default "arrive" curve. */
  out: Easing.bezier(0.16, 1, 0.3, 1),
  /** Softer arrive. */
  soft: Easing.bezier(0.33, 1, 0.68, 1),
  /** Symmetric move for things already on screen: camera, morphs. */
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  /** Snappier symmetric move for cuts that whip. */
  whip: Easing.bezier(0.83, 0, 0.17, 1),
  /** Leave. */
  in: Easing.bezier(0.5, 0, 0.9, 0.4),
  linear: Easing.linear,
  quint: Easing.bezier(0.22, 1, 0.36, 1),
  drawer: Easing.bezier(0.32, 0.72, 0, 1),
};

type EasingFn = (t: number) => number;

/** Clamped tween: `a` before `from`, `b` after `to`. */
export const tw = (frame: number, from: number, to: number, a = 0, b = 1, easing: EasingFn = ease.out) =>
  interpolate(frame, [from, to], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/** Clamped multi-keyframe track; each segment is eased on its own. */
export const keys = (frame: number, input: readonly number[], output: readonly number[], easing: EasingFn = ease.linear) =>
  interpolate(frame, input as number[], output as number[], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/** Fade in over [a,b] and out over [c,d]. */
export const fade = (frame: number, a: number, b: number, c: number, d: number) =>
  Math.min(tw(frame, a, b, 0, 1, ease.linear), tw(frame, c, d, 1, 0, ease.linear));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The reel's signature entrance and exit: an element resolves out of a blur
 * while it grows the last few percent, and leaves the same way.
 * `p` is 0 (gone) to 1 (settled).
 */
export const pop = (p: number, from = 0.86, blur = 14): {opacity: number; scale: string; filter?: string} => ({
  opacity: p,
  scale: String(lerp(from, 1, p)),
  filter: p < 1 ? `blur(${(1 - p) * blur}px)` : undefined,
});

/** Opacity of character `index` for text typed from `start` at `perChar` frames a character. */
export const typedChar = (frame: number, start: number, perChar: number, index: number, fadeFrames = 3) =>
  tw(frame, start + index * perChar, start + index * perChar + fadeFrames, 0, 1, Easing.out(Easing.quad));
