import { Easing, interpolate, useCurrentFrame } from "remotion";

/**
 * Scenes are authored in the reference video's absolute frame numbers, so every
 * keyframe in this project can be checked against the same frame of the source.
 * `useAbs(start)` converts a scene's local frame back to that absolute frame.
 */
export const useAbs = (start: number) => useCurrentFrame() + start;

export const ease = {
  /** Fast start, long settle. The reel's default "arrive" curve. */
  out: Easing.bezier(0.16, 1, 0.3, 1),
  /** Softer arrive. */
  soft: Easing.bezier(0.33, 1, 0.68, 1),
  /** Symmetric camera move. */
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  /** Snappier symmetric move used on cuts that whip. */
  whip: Easing.bezier(0.83, 0, 0.17, 1),
  /** Leave. */
  in: Easing.bezier(0.5, 0, 0.9, 0.4),
  linear: Easing.linear,
};

type EasingFn = (t: number) => number;

/** Clamped tween: `a` before `from`, `b` after `to`. */
export const tw = (
  frame: number,
  from: number,
  to: number,
  a = 0,
  b = 1,
  easing: EasingFn = ease.out,
) =>
  interpolate(frame, [from, to], [a, b], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Clamped multi-keyframe track, linear between measured keys unless eased. */
export const keys = (
  frame: number,
  input: readonly number[],
  output: readonly number[],
  easing: EasingFn = ease.linear,
) =>
  interpolate(frame, input as number[], output as number[], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Fade in over [a,b] and out over [c,d]. */
export const fade = (
  frame: number,
  a: number,
  b: number,
  c: number,
  d: number,
) =>
  Math.min(
    tw(frame, a, b, 0, 1, ease.linear),
    tw(frame, c, d, 1, 0, ease.linear),
  );

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Number of characters typed at `frame` for text that starts at `start`. */
export const typed = (
  frame: number,
  start: number,
  charsPerFrame: number,
  length: number,
) => Math.max(0, Math.min(length, Math.floor((frame - start) * charsPerFrame)));
