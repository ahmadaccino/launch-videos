import {createScene, ease, lerp, typeOn} from '@launch/kit';
import {ADVANCES, BOX, SPLIT, composer} from '../geometry';

const S = createScene('s01-ask', 30);
const hello = S.$('#s01-hello');
const stage = S.$('#s01-stage');
const mark = S.$('#s01-mark');
const markInk = S.$('#s01-mark-ink');
const box = S.$('#s01-composer');

const FEATHER = 23;

const st = S.state({appear: 0, lift: 0, suffix: 0, send: 0, creep: 1, dip: 1, enter: 0});
S.tw(st, {appear: [0, 1]}, 5, 24, ease.quint);
S.tw(st, {lift: [0, 1]}, 44, 100, ease.travel);
S.tw(st, {suffix: [0, 1]}, 71, 91, ease.quadOut);
S.tw(st, {enter: [0, 1]}, 81, 99, ease.quint);
S.tw(st, {send: [0, 1]}, 131, 147, ease.travel);
// Nothing sits still: a slow push while the question is read, and a dip as it is sent.
S.tw(st, {creep: [1, 1.03]}, 99, 147, ease.linear);
S.keys(st, 'dip', [131, 135, 141], [1, 0.985, 1], ease.inOut);

// "Hello," fades up with the wordmark and leaves on its own.
S.tw(hello, {opacity: [0, 1], y: [32, 0]}, 5, 24, ease.quint);
S.tw(hello, {opacity: [1, 0], y: [0, -20]}, 40, 54, ease.quint);

// The question: 32 characters in 16 frames, each fading in as the next starts.
typeOn(
  S,
  ADVANCES.slice(0, -1).map((_, i) => `#s01-cover-${i}`),
  {at: 102, per: 16 / (composer.q.length - 1), cover: true},
);

// Send: the button floods the frame navy.
S.init('#s01-flood', {xPercent: -50, yPercent: -50});
S.tw('#s01-flood', {scale: [0, 1100]}, 141, 160, ease.travel);

S.render(() => {
  const rise = 32 * (1 - st.appear);
  const markW = lerp(1550, 290, st.lift);
  const markH = (markW * 48) / 258.669;
  const markY = lerp(508, 228, st.lift) + rise - 30 * st.send;
  const shown = lerp(SPLIT, 1, st.suffix);
  const ink = `rgb(${Math.round(177 * (1 - st.lift))}, ${Math.round(4 * (1 - st.lift))}, ${Math.round(16 * (1 - st.lift))})`;
  // The hard split stays in the gap before the period; only a soft gradient crosses ".gov".
  const edge = lerp(SPLIT * 100 - FEATHER, 100, st.suffix);
  const reveal = `linear-gradient(to right, black ${SPLIT * 100}%, transparent ${SPLIT * 100}%), linear-gradient(to right, black ${edge}%, transparent ${edge + FEATHER}%)`;
  // Gate the composer on the wordmark's real bottom edge, so the two never share space.
  const enter = markY + markH < BOX.y ? st.enter : 0;

  hello.style.color = ink;
  stage.style.scale = String(st.creep * st.dip);
  mark.style.left = `${960 - (markW * shown) / 2}px`;
  mark.style.top = `${markY}px`;
  mark.style.width = `${markW}px`;
  mark.style.height = `${markH}px`;
  mark.style.opacity = String(st.appear * (1 - st.send));
  mark.style.maskImage = reveal;
  mark.style.webkitMaskImage = reveal;
  markInk.style.background = ink;
  box.style.opacity = String(enter);
  box.style.translate = `0 ${16 * (1 - enter)}px`;
  box.style.scale = String(0.98 + 0.02 * enter);
});

S.done(160);
