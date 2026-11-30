import {createScene, ease, lerp, zoomLerp} from '@launch/kit';
import {BOOK, BOOK_FOCUS, BOOK_ZOOM, CSS_PX, REST_ZOOM, SHEET_FOCUS, SHEET_ZOOM, WHOLE, phone} from '../geometry';

const FRAMES = 142;
const S = createScene('s03-location', 30);
const device = S.$('#s03-phone');
const selected = S.$('#s03-selected');
const sheet = S.$('#s03-sheet');
const patch = S.$('#s03-press-patch');
const button = S.$('#s03-press-btn');
const shade = S.$('#s03-press-shade');
const fill = S.$('#s03-fill');

const st = S.state({
  arrive: 0,
  fadeIn: 0,
  rise: 0,
  toSheet: 0,
  toBook: 0,
  creepRest: 0,
  creepSheet: 0,
  creepBook: 0,
  press: 0,
  fill: 0,
  away: 0,
  open: 0,
});

S.tw(st, {arrive: [0, 1]}, 0, 18);
S.tw(st, {fadeIn: [0, 1]}, 0, 12, ease.linear);
// The sheet slides up with the product's own drawer easing.
S.tw(st, {rise: [0, 1]}, 8, 28, ease.drawer);
S.tw('#s03-backdrop', {opacity: [0, 1]}, 8, 24, ease.linear);
// Move in until the sheet fills the frame, hold so it can be read, then on to the button.
S.tw(st, {toSheet: [0, 1]}, 36, 58, ease.inOut);
S.tw(st, {toBook: [0, 1]}, 98, 114, ease.inOut);
// A slow creep under every hold, so the frame is never frozen.
S.tw(st, {creepRest: [0, 0.015]}, 18, 36, ease.linear);
S.tw(st, {creepSheet: [0, 0.03]}, 58, 98, ease.linear);
S.tw(st, {creepBook: [0, 0.02]}, 114, FRAMES, ease.linear);
S.keys(st, 'press', [116, 119, 124], [0, 1, 0], ease.inOut);
// The label goes under the button's own colour, then the phone falls away, and only
// then does the button open out. No text is on screen while the navy takes over.
S.tw(st, {fill: [0, 1]}, 121, 124, ease.linear);
S.tw(st, {away: [0, 1]}, 124, 130, ease.inOut);
S.tw(st, {open: [0, 1]}, 128, FRAMES - 2, ease.travel);

S.render(() => {
  const {arrive, toSheet, toBook, rise, press, away, open} = st;
  const creep = 1 + st.creepRest * (1 - toSheet) + st.creepSheet * (1 - toBook) + st.creepBook;
  const zoom = zoomLerp(zoomLerp(REST_ZOOM, SHEET_ZOOM, toSheet), BOOK_ZOOM, toBook) * creep;
  const focus = {
    x: lerp(lerp(WHOLE.x, SHEET_FOCUS.x, toSheet), BOOK_FOCUS.x, toBook),
    y: lerp(lerp(WHOLE.y, SHEET_FOCUS.y, toSheet), BOOK_FOCUS.y, toBook),
  };

  device.style.translate = `${960 - focus.x * zoom}px ${540 - focus.y * zoom + 64 * (1 - arrive)}px`;
  device.style.scale = String(zoom);
  device.style.opacity = String(st.fadeIn * (1 - away));
  device.style.filter = `drop-shadow(0 12px 18px rgba(23, 41, 52, 0.14))${arrive < 1 || away > 0 ? ` blur(${(1 - arrive) * 6 + away * 3}px)` : ''}`;

  // Eases the map toward the product's backdrop blur while the capture above it fades in.
  selected.style.filter = rise > 0 ? `blur(${12.5 * rise}px)` : '';
  sheet.style.top = `${phone.sheet.y + (1 - rise) * phone.sheet.h}px`;

  patch.style.display = press > 0 ? 'block' : 'none';
  button.style.display = press > 0 ? 'block' : 'none';
  button.style.scale = String(1 - 0.03 * press);
  shade.style.opacity = String(0.3 * press);

  // The button on screen once the camera has pushed in.
  const on = {
    x: 960 + (BOOK.x - focus.x) * zoom,
    y: 540 + (BOOK.y - focus.y) * zoom,
    w: phone.book.w * CSS_PX * zoom,
    h: phone.book.h * CSS_PX * zoom,
  };
  fill.style.display = st.fill > 0 ? 'block' : 'none';
  fill.style.left = `${lerp(on.x - on.w / 2, 0, open)}px`;
  fill.style.top = `${lerp(on.y - on.h / 2, 0, open)}px`;
  fill.style.width = `${lerp(on.w, 1920, open)}px`;
  fill.style.height = `${lerp(on.h, 1080, open)}px`;
  fill.style.borderRadius = `${lerp(on.h / 2, 0, open)}px`;
  fill.style.opacity = String(st.fill);
});

S.done(FRAMES);
