import {createScene, ease, lerp, pop, popOut, rippleRank, span, typeOn} from '@launch/kit';
import {CHOSEN, FIELD, FIELD_ZOOM, FORM, HOURS, ORIGIN, PILL, PILL_ZOOM, PIN, PIN_ZOOM, REST, pins, underPills} from '../geometry';

const S = createScene('s02-finder', 30);
const clip = S.$('#s02-mapclip');
const world = S.$('#s02-world');
const ring = S.$('#s02-ring');
const head = S.$('#s02-head');
const zip = S.$('#s02-zip');
const label = S.$('#s02-zip-label');
const regular = S.$('#s02-zip-regular');
const medium = S.$('#s02-zip-medium');
const chevron = S.$<SVGElement>('#s02-zip-chevron');

const st = S.state({
  headIn: 0,
  headOut: 0,
  fieldIn: 0,
  grow: 0,
  dip: 1,
  morph: 0,
  travel: 0,
  pillsOut: 0,
  cam: 0,
  whip: 0,
  tail: 0,
  blur: 0,
  ring: 0,
  ringFade: 0.7,
});

/* ------------------------------- ZIP entry ------------------------------ */
S.tw(st, {headIn: [0, 1]}, 0, 14);
S.tw(st, {fieldIn: [0, 1]}, 4, 18);
// A slow push while the ZIP is typed, and a dip as it is submitted.
S.tw(st, {grow: [0, 0.02]}, 18, 48, ease.linear);
S.keys(st, 'dip', [44, 47, 52], [1, 0.97, 1], ease.inOut);
S.tw(st, {headOut: [0, 1]}, 46, 58, ease.inOut);
S.tw(st, {morph: [0, 1]}, 48, 68, ease.inOut);
S.tw(st, {travel: [0, 1]}, 60, 88, ease.inOut);
S.tw(st, {pillsOut: [0, 1]}, 150, 160, ease.inOut);
typeOn(S, [0, 1, 2, 3, 4].map((i) => `#s02-zr-${i}`), {at: 20, per: 2.6});
typeOn(S, [0, 1, 2, 3, 4].map((i) => `#s02-zm-${i}`), {at: 20, per: 2.6});

/* --------------------------------- camera ------------------------------- */
S.at(60, clip, {display: 'block'});
S.tw(st, {cam: [0, 1]}, 60, 156, ease.soft);
S.tw(st, {whip: [0, 1]}, 156, 190, ease.inOut);
// The push never quite stops, so the map is still moving as it fades.
S.tw(st, {tail: [0, 0.14]}, 190, 214, ease.linear);
S.tw(st, {blur: [0, 16]}, 198, 212, ease.inOut);

/* ---------------------------------- pins -------------------------------- */
// Pins ripple outward from where the ZIP code lands.
const rank = rippleRank(pins, ORIGIN);
pins.forEach((pin, i) => {
  if (underPills(pin)) {
    return;
  }
  const el = `#s02-pin-${i}`;
  const at = 78 + rank[i] * 1.5;
  S.init(el, {xPercent: -50, yPercent: -50});
  S.tw(el, {opacity: [0, 1]}, at, at + 5, ease.linear);
  S.tw(el, {scale: [0.6, 1], filter: ['blur(6px)', 'blur(0px)']}, at, at + 9);
  S.at(at + 9, el, {filter: 'none'});
});
// The chosen pin is pressed and turns blue; the press rings out from it.
const chosen = `#s02-pin-${CHOSEN}`;
S.keys(chosen, 'scale', [184, 187, 193], [1, 0.92, 1], ease.inOut);
S.tw(chosen, {backgroundColor: ['rgb(0, 38, 100)', 'rgb(0, 102, 197)']}, 185, 191, ease.linear);
S.at(188, ring, {display: 'block'});
S.at(206, ring, {display: 'none'});
S.tw(st, {ring: [0, 46]}, 188, 206);
S.tw(st, {ringFade: [0.7, 0]}, 188, 206, ease.linear);

/* ------------------------------ map controls ---------------------------- */
// Hours slides out from behind the location pill once it has landed.
S.init('#s02-hours', {filter: 'none'});
S.tw('#s02-hours', {opacity: [0, 1]}, 84, 92, ease.linear);
S.tw('#s02-hours', {x: [-HOURS.w * 0.5, 0]}, 84, 98);
S.tw('#s02-hours', {opacity: [1, 0], y: [0, -24], filter: ['blur(0px)', 'blur(6px)']}, 150, 160, ease.inOut);
pop(S, '#s02-caption', {at: 102, dur: 11, from: 0.86, blur: 10});
popOut(S, '#s02-caption', {at: 146, dur: 10, to: 0.86, blur: 10});
// Out to the plate the phone arrives on.
S.tw('#s02-paper', {opacity: [0, 1]}, 200, 214, ease.inOut);

S.render(() => {
  const {morph, travel, pillsOut} = st;
  const push = (1 + st.grow * (1 - morph)) * st.dip;
  // The control drifts up to the middle of the frame as it becomes the pill.
  const formY = lerp(605, FORM.y, morph);

  // The map opens out of the pill's own rectangle, starting just inside its edge.
  clip.style.clipPath = `inset(${lerp(formY - PILL.h / 2 + 6, 0, travel)}px ${lerp(FORM.x - PILL.w / 2 + 6, 0, travel)}px ${lerp(1080 - formY - PILL.h / 2 + 6, 0, travel)}px round ${lerp(PILL.r, 0, travel)}px)`;
  const z = lerp(lerp(1.6, 1.25, st.cam), 2.25, st.whip) + st.tail;
  const cx = lerp(lerp(905, 850, st.cam), pins[CHOSEN].x, st.whip);
  const cy = lerp(lerp(552, 535, st.cam), pins[CHOSEN].y, st.whip);
  world.style.translate = `${960 - cx * z}px ${540 - cy * z}px`;
  world.style.scale = String(z);
  // Blurred here, inside the frame's clip, so the edges of the frame stay solid.
  world.style.filter = st.blur > 0 ? `blur(${st.blur / z}px)` : '';
  ring.style.width = `${PIN.w * PIN_ZOOM + st.ring}px`;
  ring.style.height = `${PIN.h * PIN_ZOOM + st.ring}px`;
  ring.style.opacity = String(st.ringFade);

  head.style.opacity = String(st.headIn * (1 - st.headOut));
  head.style.translate = `0 ${30 * (1 - st.headIn) - 30 * st.headOut}px`;
  head.style.scale = String(push);
  head.style.filter = st.headIn < 1 || st.headOut > 0 ? `blur(${(1 - st.headIn) * 14 + st.headOut * 10}px)` : '';

  // The box closes in around the digits while the label lifts away and the chevron arrives.
  const w = lerp(FIELD.w, PILL.w, morph);
  const h = lerp(FIELD.h, PILL.h, morph);
  const size = lerp(16 * FIELD_ZOOM, 16 * PILL_ZOOM, morph);
  const focus = 1 - span(morph, 0, 0.5);
  const cx0 = lerp(FORM.x, REST.x, travel);
  const cy0 = lerp(formY, REST.y, travel) - 24 * pillsOut;
  zip.style.display = pillsOut < 1 ? 'block' : 'none';
  zip.style.left = `${cx0 - w / 2}px`;
  zip.style.top = `${cy0 - h / 2}px`;
  zip.style.width = `${w}px`;
  zip.style.height = `${h}px`;
  zip.style.borderRadius = `${lerp(FIELD.r, PILL.r, morph)}px`;
  zip.style.boxShadow = `inset 0 0 0 ${2 * FIELD_ZOOM * focus}px #0c0c0c, 0 ${10 * PILL_ZOOM}px ${40 * PILL_ZOOM}px rgba(1, 14, 36, ${0.08 * morph})`;
  zip.style.opacity = String(st.fieldIn * (1 - pillsOut));
  zip.style.scale = String(lerp(0.9, 1, st.fieldIn) * push);
  zip.style.filter = st.fieldIn < 1 || pillsOut > 0 ? `blur(${(1 - st.fieldIn) * 12 + pillsOut * 6}px)` : '';

  const labelIn = 1 - span(morph, 0, 0.4);
  label.style.display = labelIn > 0 ? 'block' : 'none';
  label.style.opacity = String(labelIn);
  label.style.translate = `0 ${-28 * (1 - labelIn)}px`;
  label.style.filter = labelIn < 1 ? `blur(${(1 - labelIn) * 6}px)` : '';

  // The digits go from Regular to Medium. Medium fades in over Regular, which only
  // then drops out, so the number never thins on the way.
  const mediumIn = span(morph, 0.3, 0.6);
  const regularIn = 1 - span(morph, 0.6, 0.7);
  for (const [el, opacity] of [
    [regular, regularIn],
    [medium, mediumIn],
  ] as const) {
    el.style.display = opacity > 0 ? 'block' : 'none';
    el.style.opacity = String(opacity);
    el.style.fontSize = `${size}px`;
    // Field: 17px in, line box 24..48. Pill: 20.27px in, line box 10..34.
    el.style.left = `${lerp(17 * FIELD_ZOOM, 20.27 * PILL_ZOOM, morph)}px`;
    el.style.top = `${lerp(36 * FIELD_ZOOM, 22 * PILL_ZOOM, morph) - size * 0.75}px`;
  }
  const chevronIn = span(morph, 0.5, 1);
  chevron.style.display = chevronIn > 0 ? 'block' : 'none';
  chevron.style.top = `${(h - 16 * PILL_ZOOM) / 2}px`;
  chevron.style.opacity = String(chevronIn);
  chevron.style.scale = String(lerp(0.5, 1, ease.out(chevronIn)));
});

S.done(214);
