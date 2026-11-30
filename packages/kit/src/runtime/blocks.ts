import {ease, type Ease} from './ease';
import {drift, pop} from './motion';
import type {Scene} from './scene';

/**
 * Blocks: a few pieces arranged into one recognisable beat. They take element
 * ids that the scene's markup already contains (see the matching helpers in
 * `@launch/kit/build`), so the film still owns every word, size and colour.
 */

/**
 * A line arriving word by word. The words are `#<prefix>-0 ... #<prefix>-<n-1>`
 * (write them with `splitWords`).
 *   blur  each word sharpens in place: quick, quiet, good for body lines
 *   rise  each word comes up from below its baseline: for a line that is the event
 *   ink   each word goes from faint to full: the line is there, then is said
 */
export const wordReveal = (
  S: Scene,
  prefix: string,
  count: number,
  o: {at: number; gap?: number; dur?: number; style?: 'blur' | 'rise' | 'ink'; easing?: Ease},
) => {
  const {at, style = 'blur', easing = ease.out} = o;
  const gap = o.gap ?? (style === 'ink' ? 2.5 : 2);
  const dur = o.dur ?? (style === 'rise' ? 10 : 4);
  for (let i = 0; i < count; i++) {
    const el = `#${prefix}-${i}`;
    const from = at + i * gap;
    if (style === 'blur') {
      S.tw(el, {opacity: [0, 1], filter: ['blur(6px)', 'blur(0px)']}, from, from + dur, easing);
      S.at(from + dur, el, {filter: 'none'});
    } else if (style === 'rise') {
      S.tw(el, {opacity: [0, 1], yPercent: [38, 0]}, from, from + dur, easing);
    } else {
      S.tw(el, {opacity: [0.22, 1]}, from, from + dur, ease.linear);
    }
  }
  /** The frame the last word has landed on. */
  return at + (count - 1) * gap + dur;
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
