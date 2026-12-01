import {ease, type Ease} from './ease';

type Target = string | Element | object;
type Pair = readonly [number | string, number | string];

declare const gsap: {
  timeline(vars?: object): Timeline;
  set(target: unknown, vars: object): void;
};
type Timeline = {
  fromTo(target: unknown, from: object, to: object, position: number): Timeline;
  set(target: unknown, vars: object, position: number): Timeline;
  duration(): number;
};
declare global {
  interface Window {
    __timelines: Record<string, unknown>;
  }
}

/**
 * One scene's timeline, authored in frames.
 *
 * HyperFrames seeks a paused GSAP timeline; this wraps one so that a scene reads
 * as a list of moves ("frames 36-58: push in") while every move is still an
 * ordinary tween with a real duration and ease.
 */
export const createScene = (id: string, fps = 30) => {
  const tl = gsap.timeline({paused: true});
  const s = (frames: number) => frames / fps;
  const seeded = new Set<string>();
  const states = new WeakSet<object>();
  const renders: Array<() => void> = [];
  let building = true;
  const flush = () => {
    if (!building) {
      for (const render of renders) {
        render();
      }
    }
  };
  const key = (target: Target, prop: string) => `${typeof target === 'string' ? target : objectId(target)}|${prop}`;

  /** Before its first tween a property holds that tween's start value. */
  const seed = (target: Target, from: Record<string, number | string>) => {
    const fresh: Record<string, number | string> = {};
    for (const prop of Object.keys(from)) {
      if (!seeded.has(key(target, prop))) {
        seeded.add(key(target, prop));
        fresh[prop] = from[prop];
      }
    }
    if (Object.keys(fresh).length) {
      gsap.set(target, fresh);
    }
  };

  const scene = {
    id,
    fps,
    tl,
    /** Frames to seconds. */
    s,
    /** The element with this selector. Scene ids are unique across the film. */
    $: <T extends Element = HTMLElement>(selector: string) => {
      const el = document.querySelector<T>(selector);
      if (!el) {
        throw new Error(`${id}: no element matches ${selector}`);
      }
      return el;
    },
    /**
     * Tween properties from frame `from` to frame `to`.
     * `props` maps each property to its [start, end]; outside the range the
     * property holds the nearer end, like a clamped interpolation.
     */
    tw(target: Target, props: Record<string, Pair>, from: number, to: number, easing: Ease = ease.out) {
      // A tween on a state value that was never declared would set it without redrawing anything.
      if (typeof target === 'object' && states.has(target)) {
        for (const prop of Object.keys(props)) {
          if (!(prop in target)) {
            throw new Error(`${id}: this state has no "${prop}". Declare it in S.state({...}) before tweening it.`);
          }
        }
      }
      const a: Record<string, number | string> = {};
      const b: Record<string, number | string> = {};
      for (const prop of Object.keys(props)) {
        a[prop] = props[prop][0];
        b[prop] = props[prop][1];
      }
      seed(target, a);
      tl.fromTo(target, a, {...b, duration: s(to - from), ease: easing, immediateRender: false}, s(from));
      return scene;
    },
    /** A property through several keyframes; `easing` applies to each segment. */
    keys(target: Target, prop: string, frames: readonly number[], values: readonly (number | string)[], easing: Ease | readonly Ease[] = ease.linear) {
      for (let i = 0; i < frames.length - 1; i++) {
        const e = typeof easing === 'function' ? easing : easing[i];
        scene.tw(target, {[prop]: [values[i], values[i + 1]]}, frames[i], frames[i + 1], e);
      }
      return scene;
    },
    /** Set starting properties now, before the timeline runs (transform offsets, initial states). */
    init(target: Target, vars: Record<string, number | string>) {
      for (const prop of Object.keys(vars)) {
        seeded.add(key(target, prop));
      }
      gsap.set(target, vars);
      return scene;
    },
    /** Set properties at a frame (a cut, not a move). */
    at(frame: number, target: Target, vars: Record<string, number | string>) {
      tl.set(target, vars, s(frame));
      return scene;
    },
    /**
     * Numbers that tweens drive and `render` reads, for anything that is a
     * combination of moves: a camera, a morph, a value shared by two elements.
     */
    state<T extends Record<string, number>>(initial: T): T {
      const store: Record<string, number> = {...initial};
      const proxy = {} as T;
      for (const name of Object.keys(initial)) {
        Object.defineProperty(proxy, name, {
          enumerable: true,
          get: () => store[name],
          set: (value: number) => {
            if (store[name] !== value) {
              store[name] = value;
              flush();
            }
          },
        });
      }
      states.add(proxy);
      return proxy;
    },
    /** Draw whatever depends on state. Runs whenever a state value changes. */
    render(fn: () => void) {
      renders.push(fn);
      return scene;
    },
    /** Register the timeline. Call last. `frames` is the scene's length. */
    done(frames: number) {
      if (tl.duration() < s(frames)) {
        tl.set({}, {}, s(frames));
      }
      building = false;
      flush();
      window.__timelines = window.__timelines || {};
      window.__timelines[id] = tl;
    },
  };
  return scene;
};

export type Scene = ReturnType<typeof createScene>;

const ids = new WeakMap<object, number>();
let nextId = 0;
const objectId = (target: object) => {
  let n = ids.get(target);
  if (n === undefined) {
    n = ++nextId;
    ids.set(target, n);
  }
  return `#${n}`;
};
