/**
 * Every size in the film, derived from measurements of the live product
 * (scripts/capture-ui.mjs). Shared by the markup (built in Bun) and the
 * timelines (run in the browser), so the two can never disagree.
 */
import composer from '../assets/composer.json';
import phone from '../assets/v3/phone.json';
import pins from '../assets/v3/pins.json';

export {composer, phone, pins};

/* ------------------------------- s01: composer ------------------------------ */

// The composer is the real one from america.gov at 390px wide, drawn at 4x.
export const ZOOM = 4;
const {clip, geo} = composer;
export const BOX = {x: (1920 - clip.width * ZOOM) / 2, y: 326, w: clip.width * ZOOM, h: clip.height * ZOOM};
export const SEND = {
  x: BOX.x + (geo.outer.x - clip.x + geo.button.x + geo.button.w / 2) * ZOOM,
  y: BOX.y + (geo.outer.y - clip.y + geo.button.y + geo.button.h / 2) * ZOOM,
};
export const QUESTION_X = (geo.outer.x - clip.x + geo.text.x) * ZOOM;
export const QUESTION_Y = (geo.outer.y - clip.y + geo.text.y + 6) * ZOOM;
// Left edge of each character of the question in the captured composer, in 4x pixels.
export const ADVANCES = [
  0, 45, 82, 128, 143, 180, 216, 232, 246, 262, 296, 333, 369, 384, 416, 432, 453, 488, 510, 525, 564, 604, 648, 663, 703,
  724, 759, 804, 840, 876, 909, 943, 981,
];
// Where "America" ends and ".gov" begins, as a fraction of the wordmark's width.
export const SPLIT = 180 / 258.669;

/* --------------------------------- s02: finder ------------------------------ */

// The product's own CSS pixels times a zoom factor for the 1920x1080 frame.
export const FIELD_ZOOM = 4;
export const PILL_ZOOM = 2.5;
/** TextField on the finder card: 206x56, 16px corners, a 2px ring when focused. */
export const FIELD = {w: 206 * FIELD_ZOOM, h: 56 * FIELD_ZOOM, r: 16 * FIELD_ZOOM};
/** The map's location pill: 107x44, fully rounded. */
export const PILL = {w: 107 * PILL_ZOOM, h: 44 * PILL_ZOOM, r: 22 * PILL_ZOOM};
/** The map's Hours pill. */
export const HOURS = {w: 102.3125 * PILL_ZOOM, h: 44 * PILL_ZOOM, gap: 8 * PILL_ZOOM};
// The wide map is the finder's own map at 1680x1050 CSS pixels; pins are drawn at 1.5x on it.
export const MAP = {w: 1680, h: 1050};
export const PIN_ZOOM = 1.5;
/** A price pin in the product's CSS pixels. */
export const PIN = {w: 78.0625, h: 36};
export const CHOSEN = 12;
// Pins ripple outward from where the ZIP code lands.
export const ORIGIN = {x: 890, y: 555};
// The far north-west pins would sit under, or crowd, the location and Hours pills in this framing.
export const underPills = (pin: {x: number; y: number}) => pin.x < 340 && pin.y < 300;
// Where the location pill rests on the map, and where it forms.
export const REST = {x: 75 + PILL.w / 2, y: 64 + PILL.h / 2};
export const FORM = {x: 960, y: 540};

/* -------------------------------- s03: location ----------------------------- */

// The phone frame America's release clips use (guidance-phone-frame.png), 440 wide.
export const BEZEL = {w: 440, h: (440 * 721.461) / 349.977};
const B = BEZEL.w / 349.977;
export const SCREEN = {x: 15.106 * B, y: 12.747 * B, w: 320.237 * B, h: 696.236 * B, r: 49.73 * B};
// The finder was captured at 390x844 CSS pixels; this is one CSS pixel in phone units.
export const CSS_PX = SCREEN.h / phone.viewport.h;
export const INSET = (SCREEN.w - phone.viewport.w * CSS_PX) / 2;
/** A point of the captured screen, in phone units. */
export const onPhone = (x: number, y: number) => ({x: SCREEN.x + INSET + x * CSS_PX, y: SCREEN.y + y * CSS_PX});
export const BOOK = onPhone(phone.book.x + phone.book.w / 2, phone.book.y + phone.book.h / 2);
// The camera rests on the whole phone, moves in to read the sheet, then goes to the booking button.
export const WHOLE = {x: BEZEL.w / 2, y: BEZEL.h / 2};
export const REST_ZOOM = 1.04;
// The whole sheet in frame: name, address, hours and the button.
export const SHEET_FOCUS = {x: BEZEL.w / 2, y: (onPhone(0, phone.sheet.y).y + SCREEN.y + SCREEN.h) / 2 + 4};
export const SHEET_ZOOM = 2.25;
export const BOOK_FOCUS = {x: BEZEL.w / 2, y: 800};
export const BOOK_ZOOM = 2.7;
