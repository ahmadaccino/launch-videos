import {ease, type Ease} from './ease';
import {zoomLerp} from './math';
import type {Scene} from './scene';

type El = string | Element;

/**
 * Motion pieces. Each adds ordinary tweens to a scene's timeline, in frames.
 * Defaults are the timings measured across the reference films; every one of
 * them is an argument, because the right number depends on the shot.
 */

/** Arrive: resolve out of a blur while growing the last few percent. */
export const pop = (S: Scene, el: El, o: {at: number; dur?: number; from?: number; blur?: number; easing?: Ease}) => {
  const {at, dur = 9, from = 0.86, blur = 14, easing = ease.out} = o;
  S.tw(el, {opacity: [0, 1], scale: [from, 1], filter: [`blur(${blur}px)`, 'blur(0px)']}, at, at + dur, easing);
  S.at(at + dur, el, {filter: 'none'});
};

/** Leave the way it came. */
export const popOut = (S: Scene, el: El, o: {at: number; dur?: number; to?: number; blur?: number; easing?: Ease}) => {
  const {at, dur = 6, to = 0.86, blur = 10, easing = ease.inOut} = o;
  S.tw(el, {opacity: [1, 0], scale: [1, to], filter: ['blur(0px)', `blur(${blur}px)`]}, at, at + dur, easing);
};

/** Text arriving: fade, rise and sharpen. */
export const rise = (S: Scene, el: El, o: {at: number; dur?: number; y?: number; blur?: number; scale?: number; easing?: Ease}) => {
  const {at, dur = 14, y = 30, blur = 14, scale = 1, easing = ease.out} = o;
  S.tw(el, {opacity: [0, 1], y: [y, 0], scale: [scale, 1], filter: [`blur(${blur}px)`, 'blur(0px)']}, at, at + dur, easing);
  S.at(at + dur, el, {filter: 'none'});
};

/** Text leaving upward. */
export const lift = (S: Scene, el: El, o: {at: number; dur?: number; y?: number; blur?: number; scale?: number; easing?: Ease}) => {
  const {at, dur = 12, y = -30, blur = 10, scale = 1, easing = ease.inOut} = o;
  S.tw(el, {opacity: [1, 0], y: [0, y], scale: [1, scale], filter: ['blur(0px)', `blur(${blur}px)`]}, at, at + dur, easing);
};

/**
 * Type on, one element per character (split the text when the scene is built).
 * `per` is frames per character; each fades in over `fade` frames, so a fast
 * line still reads as smooth. `cover: true` fades covers out over captured text.
 */
export const typeOn = (
  S: Scene,
  els: readonly El[],
  o: {at: number; per: number; fade?: number; cover?: boolean; easing?: Ease},
) => {
  const {at, per, fade = 3, cover = false, easing = ease.quadOut} = o;
  els.forEach((el, i) => S.tw(el, {opacity: cover ? [1, 0] : [0, 1]}, at + i * per, at + i * per + fade, easing));
};

/** A press: dip and recover. */
export const press = (S: Scene, el: El, o: {at: number; depth?: number; down?: number; up?: number}) => {
  const {at, depth = 0.92, down = 3, up = 6} = o;
  S.keys(el, 'scale', [at, at + down, at + down + up], [1, depth, 1], ease.inOut);
};

/** The slow creep under a hold. Nothing on screen is ever frozen. */
export const drift = (S: Scene, el: El, o: {from: number; to: number; amount?: number}) => {
  S.tw(el, {scale: [1, 1 + (o.amount ?? 0.03)]}, o.from, o.to, ease.linear);
};

/** Cross-dissolve between two stacked elements. */
export const crossfade = (S: Scene, from: El, to: El, o: {at: number; dur?: number; easing?: Ease}) => {
  const {at, dur = 8, easing = ease.inOut} = o;
  S.tw(from, {opacity: [1, 0]}, at, at + dur, easing);
  S.tw(to, {opacity: [0, 1]}, at, at + dur, easing);
};

/** Stroke a path on. The path needs `pathLength="1"`. */
export const drawOn = (S: Scene, path: El, o: {at: number; dur?: number; easing?: Ease}) => {
  const {at, dur = 18, easing = ease.inOut} = o;
  S.tw(path, {strokeDasharray: [1, 1], strokeDashoffset: [1, 0]}, at, at + dur, easing);
};

/** Order in which points are reached by a ripple spreading from `origin`. */
export const rippleRank = (points: readonly {x: number; y: number}[], origin: {x: number; y: number}) => {
  const order = points
    .map((p, i) => ({i, d: Math.hypot(p.x - origin.x, p.y - origin.y)}))
    .sort((a, b) => a.d - b.d)
    .map(({i}) => i);
  return points.map((_, i) => order.indexOf(i));
};

/**
 * A camera over a `world` element laid out in its own pixels.
 * The point (x, y) of the world sits at the centre of the frame at `zoom`;
 * zoom moves as a ratio so a push feels even from start to finish.
 */
export const camera = (
  S: Scene,
  world: HTMLElement,
  o: {frame: readonly [number, number]; x: number; y: number; zoom: number},
) => {
  const cam = S.state({x: o.x, y: o.y, lz: Math.log(o.zoom), creep: 0});
  world.style.transformOrigin = '0 0';
  S.render(() => {
    const zoom = Math.exp(cam.lz) * (1 + cam.creep);
    world.style.translate = `${o.frame[0] / 2 - cam.x * zoom}px ${o.frame[1] / 2 - cam.y * zoom}px`;
    world.style.scale = String(zoom);
  });
  let last = {x: o.x, y: o.y, zoom: o.zoom};
  let crept = 0;
  return {
    /** Move to a new framing between two frames. */
    to(from: number, to: number, next: {x?: number; y?: number; zoom?: number}, easing: Ease = ease.inOut) {
      const target = {...last, ...next};
      S.tw(cam, {x: [last.x, target.x], y: [last.y, target.y], lz: [Math.log(last.zoom), Math.log(target.zoom)]}, from, to, easing);
      last = target;
      return this;
    },
    /** Creep in by `amount` (0.02 = 2%) over a hold. */
    creep(from: number, to: number, amount: number) {
      S.tw(cam, {creep: [crept, crept + amount]}, from, to, ease.linear);
      crept += amount;
      return this;
    },
    /** Where a world point lands on screen right now. */
    project(x: number, y: number) {
      const zoom = Math.exp(cam.lz) * (1 + cam.creep);
      return {x: o.frame[0] / 2 + (x - cam.x) * zoom, y: o.frame[1] / 2 + (y - cam.y) * zoom, zoom};
    },
  };
};

/**
 * Reveal with a soft edge travelling across the element (no visible wipe line).
 * `feather` is the width of the soft edge as a percentage of the element.
 */
export const softWipe = (
  S: Scene,
  el: HTMLElement,
  o: {at: number; dur?: number; feather?: number; from?: number; angle?: string; easing?: Ease},
) => {
  const {at, dur = 20, feather = 23, from = 0, angle = 'to right', easing = ease.quadOut} = o;
  const st = S.state({edge: from - feather});
  S.render(() => {
    const mask = `linear-gradient(${angle}, black ${st.edge}%, transparent ${st.edge + feather}%)`;
    el.style.maskImage = mask;
    el.style.webkitMaskImage = mask;
  });
  S.tw(st, {edge: [from - feather, 100]}, at, at + dur, easing);
};

/**
 * One shape becomes the next plate: a rounded box opens until it is the frame.
 * `box()` returns where the shape is on screen when the takeover starts.
 */
export const takeover = (
  S: Scene,
  el: HTMLElement,
  o: {
    at: number;
    dur?: number;
    frame: readonly [number, number];
    box: () => {x: number; y: number; w: number; h: number; r: number};
    easing?: Ease;
  },
) => {
  const {at, dur = 12, frame, box, easing = ease.travel} = o;
  const st = S.state({open: 0});
  S.render(() => {
    const b = box();
    const t = st.open;
    el.style.left = `${b.x * (1 - t)}px`;
    el.style.top = `${b.y * (1 - t)}px`;
    el.style.width = `${b.w + (frame[0] - b.w) * t}px`;
    el.style.height = `${b.h + (frame[1] - b.h) * t}px`;
    el.style.borderRadius = `${b.r * (1 - t)}px`;
  });
  S.tw(st, {open: [0, 1]}, at, at + dur, easing);
  return st;
};

/** A number counting up or down in place. */
export const count = (
  S: Scene,
  el: HTMLElement,
  o: {at: number; dur: number; from: number; to: number; format?: (n: number) => string; easing?: Ease},
) => {
  const {at, dur, from, to, format = (n) => String(Math.round(n)), easing = ease.out} = o;
  const st = S.state({n: from});
  S.render(() => {
    el.textContent = format(st.n);
  });
  S.tw(st, {n: [from, to]}, at, at + dur, easing);
};

/**
 * Morph between SVG paths that share the same commands (same letters, same
 * count of numbers): every number tweens. For unrelated shapes use GSAP's
 * MorphSVGPlugin instead.
 */
export const morphPath = (
  S: Scene,
  path: SVGPathElement,
  shapes: readonly string[],
  frames: readonly number[],
  easing: Ease = ease.inOut,
) => {
  const parsed = shapes.map((d) => d.match(/-?\d*\.?\d+(?:e-?\d+)?/g)?.map(Number) ?? []);
  const skeleton = shapes[0].split(/-?\d*\.?\d+(?:e-?\d+)?/g);
  if (parsed.some((p) => p.length !== parsed[0].length)) {
    throw new Error(`${S.id}: morphPath shapes must share one command structure`);
  }
  const st = S.state({t: 0});
  S.render(() => {
    const i = Math.min(shapes.length - 2, Math.floor(st.t));
    const u = st.t - i;
    const nums = parsed[i].map((n, k) => n + (parsed[i + 1][k] - n) * u);
    path.setAttribute('d', skeleton.map((part, k) => part + (k < nums.length ? +nums[k].toFixed(3) : '')).join(''));
  });
  S.keys(st, 't', frames, shapes.map((_, i) => i), easing);
};

/**
 * Slowly move the colour stops of a gradient plate. Give the element CSS that
 * reads `--gx`, `--gy` (percent) and `--ga` (degrees); the plate stays alive
 * without any element changing place.
 */
export const gradientDrift = (
  S: Scene,
  el: HTMLElement,
  o: {from: number; to: number; x?: readonly [number, number]; y?: readonly [number, number]; angle?: readonly [number, number]},
) => {
  const {from, to, x = [40, 60], y = [45, 55], angle = [0, 24]} = o;
  const st = S.state({t: 0});
  S.render(() => {
    el.style.setProperty('--gx', `${x[0] + (x[1] - x[0]) * st.t}%`);
    el.style.setProperty('--gy', `${y[0] + (y[1] - y[0]) * st.t}%`);
    el.style.setProperty('--ga', `${angle[0] + (angle[1] - angle[0]) * st.t}deg`);
  });
  S.tw(st, {t: [0, 1]}, from, to, ease.linear);
};

export {zoomLerp};
