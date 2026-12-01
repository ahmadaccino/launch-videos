import {ease, type Ease} from './ease';
import {drift, pop} from './motion';
import type {Scene} from './scene';

/**
 * Blocks: a few pieces arranged into one recognisable beat. They take element
 * ids that the scene's markup already contains (see the matching helpers in
 * `@launch/kit/build`), so the film still owns every word, size and colour.
 */

/**
 * A line arriving piece by piece. The pieces are `#<prefix>-0 ... #<prefix>-<n-1>`:
 * words (`splitWords`) or characters (`splitChars`).
 *   blur   each sharpens in place: quick, quiet, good for body lines and captions
 *   rise   each comes up from below its baseline: for a line that is the event
 *   ink    each goes from faint to full: the line is there, then is said
 *   on     each switches on, already sharp: a beat per word
 *   slide  each switches on and slides the last few pixels on a hard stop: crisp, technical.
 *          `offset` is the distance (negative comes from the left); `fade` frames soften the switch
 */
export const wordReveal = (
  S: Scene,
  prefix: string,
  count: number,
  o: {
    at: number;
    gap?: number;
    dur?: number;
    style?: 'blur' | 'rise' | 'ink' | 'on' | 'slide';
    offset?: number;
    fade?: number;
    easing?: Ease;
  },
) => {
  const {at, style = 'blur', offset = 24, fade = 0} = o;
  const gap = o.gap ?? {blur: 2, rise: 2, ink: 2.5, on: 3, slide: 5}[style];
  const dur = o.dur ?? {blur: 4, rise: 10, ink: 4, on: 0, slide: 12}[style];
  for (let i = 0; i < count; i++) {
    const el = `#${prefix}-${i}`;
    const from = at + i * gap;
    if (style === 'blur') {
      S.tw(el, {opacity: [0, 1], filter: ['blur(6px)', 'blur(0px)']}, from, from + dur, o.easing ?? ease.out);
      S.at(from + dur, el, {filter: 'none'});
    } else if (style === 'rise') {
      S.tw(el, {opacity: [0, 1], yPercent: [38, 0]}, from, from + dur, o.easing ?? ease.out);
    } else if (style === 'ink') {
      S.tw(el, {opacity: [0.22, 1]}, from, from + dur, ease.linear);
    } else {
      if (fade > 0) {
        S.tw(el, {opacity: [0, 1]}, from, from + fade, ease.linear);
      } else {
        S.init(el, {opacity: 0});
        S.at(from, el, {opacity: 1});
      }
      if (style === 'slide') {
        S.tw(el, {x: [offset, 0]}, from, from + dur, o.easing ?? ease.sharp);
      }
    }
  }
  /** The frame the last piece has landed on. */
  return at + (count - 1) * gap + dur;
};

/**
 * Words light up as they are said. `times` is the frame each word is spoken on;
 * without it they light at a steady `per` frames each. `dim` is how faint the
 * unspoken words sit.
 */
export const karaoke = (
  S: Scene,
  prefix: string,
  count: number,
  o: {at: number; per?: number; times?: readonly number[]; dim?: number; dur?: number},
) => {
  const {at, per = 5, times, dim = 0.28, dur = 4} = o;
  for (let i = 0; i < count; i++) {
    const from = times ? times[i] : at + i * per;
    S.tw(`#${prefix}-${i}`, {opacity: [dim, 1]}, from, from + dur, ease.linear);
  }
};

/**
 * One word of a line is replaced in place: the old one leaves upward as the
 * next comes up from below. `options` are stacked in one slot; `at` is the
 * frame each one after the first arrives.
 */
export const wordSwap = (
  S: Scene,
  options: readonly string[],
  o: {at: readonly number[]; dur?: number; travel?: number},
) => {
  const {at, dur = 4, travel = 30} = o;
  options.forEach((el, i) => {
    if (i > 0) {
      S.tw(el, {opacity: [0, 1], yPercent: [travel, 0]}, at[i - 1], at[i - 1] + dur, ease.out);
    }
    if (i < options.length - 1) {
      S.tw(el, {opacity: [1, 0], yPercent: [0, -travel]}, at[i] - dur * 0.4, at[i] + dur * 0.25, ease.in);
    }
  });
};

/**
 * A word of a sentence gives way to a thing: the sentence opens a gap and the
 * object (an icon row, a chip, a thumbnail) arrives in it. `slot` is an
 * inline-block wrapper around the object; `width` is the object's width in px.
 */
export const inlineSwap = (S: Scene, slot: HTMLElement, o: {at: number; width: number; dur?: number; gapEm?: number}) => {
  const {at, width, dur = 12, gapEm = 0.18} = o;
  const object = slot.firstElementChild as HTMLElement;
  const st = S.state({open: 0});
  slot.style.display = 'inline-block';
  slot.style.verticalAlign = 'middle';
  S.render(() => {
    slot.style.width = `${width * st.open}px`;
    slot.style.margin = `0 ${gapEm * st.open}em`;
  });
  S.tw(st, {open: [0, 1]}, at, at + dur, ease.inOut);
  pop(S, object, {at: at + dur * 0.35, dur: dur * 0.75, from: 0.6, blur: 8});
};

/**
 * The close: the mark arrives, the line follows, and the lockup holds. Pass
 * `creep` only when the hold would otherwise be a frozen frame.
 */
export const endCard = (
  S: Scene,
  o: {mark: string; line?: string; group?: string; at: number; hold: number; creep?: number},
) => {
  const {mark, line, group, at, hold, creep} = o;
  pop(S, mark, {at, dur: 16, from: 0.9, blur: 12});
  if (line) {
    S.tw(line, {opacity: [0, 1], y: [14, 0], filter: ['blur(8px)', 'blur(0px)']}, at + 8, at + 24, ease.out);
    S.at(at + 24, line, {filter: 'none'});
  }
  if (group && creep) {
    drift(S, group, {from: at, to: at + 24 + hold, amount: creep});
  }
  return at + 24 + hold;
};
