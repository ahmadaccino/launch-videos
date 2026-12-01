import {type Scene, clamp, ease, type Ease} from '@launch/kit';
import {COLS, FRAME_H, FRAME_W, TIMES} from '../data/take';

/* ------------------------------ the game's frames ----------------------------- */

/** The frame that had arrived `ms` into the recorded session: the picture plays at its real cadence. */
export const frameAt = (ms: number) => {
  let lo = 0;
  let hi = TIMES.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (TIMES[mid] <= ms) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }
  return lo;
};

/** Show recorded frame `n` in a `.gf` element (a 320 x 200 window on the atlas). */
export const showFrame = (el: HTMLElement, n: number) => {
  const i = clamp(Math.round(n), 0, TIMES.length - 1);
  el.style.backgroundPosition = `${-(i % COLS) * FRAME_W}px ${-Math.floor(i / COLS) * FRAME_H}px`;
};

/* ---------------------------------- the melt ---------------------------------- */

const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * Doom's screen wipe, from f_wipe.c. `wipe_initMelt`: each column starts up to 15 tics late, and
 * no more than one tic apart from its neighbour. `wipe_doMelt`: once started a column falls
 * 1, 2, 4, 8, 16 lines and then 8 lines a tic.
 */
export const meltDelays = (columns: number, seed: number) => {
  const rand = mulberry(seed);
  const y = [-Math.floor(rand() * 16)];
  for (let i = 1; i < columns; i++) {
    y.push(clamp(y[i - 1] + Math.floor(rand() * 3) - 1, -15, 0));
  }
  return y;
};
const fallWhole = (delay: number, tics: number) => {
  let y = delay;
  for (let t = 0; t < tics; t++) {
    y += y < 0 ? 1 : y < 16 ? y + 1 : 8;
  }
  return Math.max(0, y);
};
/** Lines fallen after `tics` (fractional tics are interpolated: the film runs at 30 fps, the game at 35). */
export const meltFall = (delay: number, tics: number) => {
  const whole = Math.floor(tics);
  const a = fallWhole(delay, whole);
  return a + (fallWhole(delay, whole + 1) - a) * (tics - whole);
};

/**
 * Cut an element into columns that can melt: each column is a window on a copy of the element's
 * content. `column` is the width in px (12 is two game pixels at full frame, as in the game).
 * `lines` is how many of Doom's 200 lines the element's height stands for: it sets how far a
 * column has to fall, and so how long the melt takes.
 *   arrive(a, b)  columns fall into place from above the element's top edge
 *   leave(a, b)   columns fall away through its bottom edge
 * The element clips: give it the box the type should appear in.
 */
export const melt = (S: Scene, el: HTMLElement, o: {column?: number; lines?: number; seed?: number} = {}) => {
  const {column = 12, lines = 72, seed = 1} = o;
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const count = Math.ceil(w / column);
  const source = document.createElement('div');
  source.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;`;
  while (el.firstChild) {
    source.appendChild(el.firstChild);
  }
  // A layer's ground falls with its columns.
  source.style.background = getComputedStyle(el).backgroundColor;
  el.style.background = 'transparent';
  const delays = meltDelays(count, seed);
  const strips: HTMLElement[] = [];
  for (let i = 0; i < count; i++) {
    const strip = document.createElement('div');
    strip.style.cssText = `position:absolute;left:${i * column}px;top:0;width:${column}px;height:${h}px;overflow:hidden;`;
    const copy = source.cloneNode(true) as HTMLElement;
    copy.style.left = `${-i * column}px`;
    strip.appendChild(copy);
    el.appendChild(strip);
    strips.push(strip);
  }
  el.style.overflow = 'hidden';
  // The columns are copies of one line: the layout audit would read each as its own text.
  el.setAttribute('data-layout-ignore', '');
  const unit = h / lines;
  // every column is home (or gone) after this many tics
  const total = 15 + 5 + Math.ceil(Math.max(0, lines - 31) / 8) + 1;
  const st = S.state({arrive: 1, leave: 0});
  let was = '';
  S.render(() => {
    const key = `${st.arrive}|${st.leave}`;
    if (key === was) {
      return;
    }
    was = key;
    const toGo = (1 - st.arrive) * total;
    const gone = st.leave * total;
    for (let i = 0; i < count; i++) {
      const up = st.arrive < 1 ? meltFall(delays[i], toGo) : 0;
      const down = st.leave > 0 ? meltFall(delays[i], gone) : 0;
      const y = Math.min(lines, down) - Math.min(lines, up);
      strips[i].style.translate = `0 ${(y * unit).toFixed(1)}px`;
    }
  });
  return {
    total,
    arrive(from: number, to: number, easing: Ease = ease.linear) {
      S.tw(st, {arrive: [0, 1]}, from, to, easing);
      return this;
    },
    leave(from: number, to: number, easing: Ease = ease.linear) {
      S.tw(st, {leave: [0, 1]}, from, to, easing);
      return this;
    },
  };
};
