import {clamp, createScene, dimShift, ease, lerp, whipOut, wordReveal} from '@launch/kit';
import {fire} from '../brand';
import {TAKE, WIRE} from '../geometry';
import {frameAt, showFrame} from '../lib/fx';
import {CORE, KEYS} from './s04-wire';

const S = createScene('s04-wire', 30);
const FRAMES = 284;
const JOIN = 124;
const {half, pitch, first, far, panels: POOL} = WIRE;
/** The zoom at which the game alone is the frame. */
const OUTER_ZOOM = 1920 / CORE.w;
const world = S.$('#s04-world');
const core = {x: CORE.x + CORE.w / 2, y: CORE.y + CORE.h / 2};
world.style.transformOrigin = `${core.x}px ${core.y}px`;

const stage = S.$('#s04-stage');
const bloom = S.$('#s04-bloom');
const wire = S.$('#s04-line');
const panels = Array.from({length: POOL}, (_, i) => ({el: S.$(`#s04-panel-${i}`), gf: S.$(`#s04-gf-${i}`)}));
const keys = KEYS.map((_, i) => S.$(`#s04-key-${i}`));

const st = S.state({f: 0, turn: 0, travel: 0, reach: 0, bloom: 0, lz: Math.log(OUTER_ZOOM)});
S.tw(st, {f: [0, FRAMES]}, 0, FRAMES, ease.linear);

/* --------------------------- out through what it runs inside -------------------------- */
// Zoom moves as a ratio, so every layer passes the frame's edge at the same pace.
S.tw(st, {lz: [Math.log(OUTER_ZOOM), 0]}, 20, 80, ease.inOut);

/* ------------------------- the picture becomes the first frame ------------------------ */
S.tw(st, {turn: [0, 1]}, JOIN, JOIN + 24, ease.inOut);
// The lights come on down the corridor as the picture turns.
S.tw(st, {reach: [0, far + 600]}, JOIN + 6, JOIN + 32, ease.soft);
// Slow away, then a steady 110 px a frame up the wire.
S.tw(st, {travel: [0, 1320]}, JOIN, JOIN + 24, (t) => t * t);
S.tw(st, {travel: [1320, 1320 + 110 * 56]}, JOIN + 24, JOIN + 80, ease.linear);

/* ---------------------------------- the far light ----------------------------------- */
S.tw(st, {bloom: [0, 150]}, 142, 178, ease.inOut);
S.tw(st, {bloom: [150, 4400]}, 178, 200, (t) => t * t * t);
S.tw('#s04-paper', {opacity: [0, 1]}, 198, 206, ease.inOut);
S.at(206, stage, {opacity: 0});
S.at(206, bloom, {opacity: 0});

/* -------------------------------------- the lines ----------------------------------- */
// The first comes out of the light (the mask in `render`); the second rises under it.
S.init(wire, {opacity: 0});
S.at(184, wire, {opacity: 1});
dimShift(S, wire, {at: 222, y: -95, to: 0.42});
wordReveal(S, 's04-function', 5, {at: 224, style: 'rise', gap: 2, dur: 10});
whipOut(S, wire, {at: 272, dur: 6, y: -420, fade: true});
whipOut(S, '#s04-function', {at: 273, dur: 6, y: -420, fade: true});

const slotZ = (j: number) => first - (j * pitch) / 2 + st.travel;
/** The session goes on up the wire: one panel further, two frames later. */
const LAST = frameAt(TAKE.start + ((8 + JOIN) * 1000) / 30);
const slotFrame = (j: number) => LAST + j * 2;

S.render(() => {
  const live = frameAt(TAKE.start + ((8 + Math.min(st.f, JOIN)) * 1000) / 30);
  const jmin = Math.max(0, Math.ceil((first + st.travel - 460) / (pitch / 2)));
  for (let p = 0; p < POOL; p++) {
    const j = jmin + ((((p - jmin) % POOL) + POOL) % POOL);
    const {el, gf} = panels[p];
    const side = j % 2 ? 1 : -1;
    const z = slotZ(j);
    if (j === 0) {
      const t = st.turn;
      el.style.opacity = z > 460 ? '0' : '1';
      el.style.transform = `translate3d(${lerp(0, -half, t)}px, 0, ${lerp(0, z, t)}px) rotateY(${90 * t}deg) scale(${lerp(1, 0.5, t)})`;
      // The game starts as the frame and ends in its place, lower right, inside everything else.
      const zoom = Math.exp(st.lz);
      const back = (zoom - 1) / (OUTER_ZOOM - 1);
      world.style.scale = zoom.toFixed(5);
      world.style.translate = `${((960 - core.x) * back).toFixed(2)}px ${((540 - core.y) * back).toFixed(2)}px`;
      showFrame(gf, live);
      continue;
    }
    const depth = -z;
    const fog = Math.pow(clamp(1 - depth / far), 1.3) * clamp((st.reach - depth) / 700);
    el.style.opacity = fog.toFixed(3);
    el.style.transform = `translate3d(${side * half}px, 0, ${z}px) rotateY(${-side * 90}deg)`;
    showFrame(gf, slotFrame(j));
  }
  // Key presses go down the wire, away from the camera.
  keys.forEach((el, i) => {
    const run = (st.travel * 1.5 + i * 760) % 6080;
    const z = 520 - run;
    const depth = -z;
    const on = st.travel > 0 ? Math.pow(clamp(1 - depth / far), 1.3) * clamp((st.reach - depth) / 700) * clamp((520 - z) / 300) : 0;
    el.style.opacity = on.toFixed(3);
    el.style.transform = `translate3d(${i % 2 ? 150 : -150}px, 330px, ${z}px)`;
  });

  const r = st.bloom;
  bloom.style.opacity = r > 0 ? '1' : '0';
  bloom.style.background = `radial-gradient(circle at 50% 50%, ${fire.white} 0px, ${fire.white} ${r * 0.3}px, ${fire.cream} ${r * 0.42}px, ${fire.yellow} ${r * 0.54}px, ${fire.orange} ${r * 0.68}px, ${fire.red} ${r * 0.8}px, ${fire.blood} ${r * 0.9}px, ${fire.ember} ${r * 0.96}px, transparent ${r}px)`;
  // The line is in the dark until the light reaches it.
  const mask = r * 0.3 > 1200 ? 'none' : `radial-gradient(circle at 960px 64px, #000 ${Math.max(0, r * 0.36 - 60)}px, transparent ${r * 0.36}px)`;
  wire.style.maskImage = mask;
  wire.style.webkitMaskImage = mask;
});

S.done(FRAMES);
