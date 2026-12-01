import {css} from '@launch/kit/build';

/** The page's own colours, read from `public/index.html` in ahmadaccino/doom-on-vercel. */
export const color = {
  /** `body { background }`: the page. */
  ground: '#101110',
  /** `body { color }`: the page's text, and the film's light plate. */
  ink: '#f4f3ef',
  /** `p, footer { color }`. */
  muted: '#bcbcb5',
  /** `section { outline }`: the hairline round the canvas. */
  line: '#343432',
  /** `section { background }`: what the canvas sits on before the first frame. */
  black: '#000000',
  /** `button { background }` / `button { color }`. */
  button: '#eeeeee',
  buttonInk: '#151515',
};

/**
 * The film's one accent is the game's own fire: entries of PLAYPAL, the palette lump of the
 * IWAD the capture ran (indices in the comment). Nothing else on screen is coloured.
 */
export const fire = {
  ember: '#430000', // 191
  blood: '#8b0000', // 185
  red: '#ff0000', // 176
  orange: '#ff7f1b', // 215
  amber: '#ffa35b', // 213
  yellow: '#ffff47', // 229
  cream: '#ffffd7', // 225
  white: '#ffffff', // 224
};

/** Red through white-hot, for text fills and the lit tokens. */
export const fireText = `linear-gradient(90deg, ${fire.red} 0%, ${fire.orange} 38%, ${fire.yellow} 72%, ${fire.cream} 100%)`;

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;

/**
 * The page sets everything in `system-ui`; headings are the browser's bold at -0.05em.
 * The guest's console has no face of its own: it is set in a bundled monospace.
 */
export const ui = 'system-ui, sans-serif';
export const mono = '"JetBrains Mono", monospace';

export const fonts = css``;

/** The film's display line: the page's `h1` rule at film size. */
export const display = (size: number) =>
  `font-family:${ui};font-weight:700;font-size:${size}px;line-height:1;letter-spacing:-0.05em;white-space:nowrap;`;
