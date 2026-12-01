/**
 * Surfaces: the grounds a film sits on and the light that crosses them. Each
 * helper returns markup or CSS and takes every colour from the film. Their
 * runtime partners keep them moving: `lobeDrift`, `spin`, `gradientDrift`,
 * `grainJitter`, `lightBand`, `shimmer`.
 */

type Lobe = {
  readonly color: string;
  /** Centre and size, in percent of the plate. */
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly rotate?: number;
  readonly opacity?: number;
};

/**
 * A soft colour field: ellipses blurred together over a ground.
 *   a glow   two to four lobes, blur 80 to 120, on a dark or pale ground
 *   a blob   four to six warm lobes stacked off-centre, blur 75 to 120
 *   liquid   six to eight lobes, blur about 44, `harden` 1.25: the contrast
 *            pulls the blurred edges back into shapes that slide past each other
 * `id` goes on the element whose children are the lobes: pass it to `lobeDrift`.
 */
export const lobes = (id: string, specs: readonly Lobe[], o: {blur?: number; ground?: string; harden?: number} = {}) => {
  const {blur = 80, ground = 'transparent', harden = 0} = o;
  const items = specs
    .map(
      (l) =>
        `<div data-layout-allow-overflow data-x="${l.x}" data-y="${l.y}" data-rotate="${l.rotate ?? 0}" style="position:absolute;left:${l.x}%;top:${l.y}%;width:${l.w}%;height:${l.h}%;translate:-50% -50%;rotate:${l.rotate ?? 0}deg;border-radius:50%;background:${l.color}${l.opacity === undefined ? '' : `;opacity:${l.opacity}`}"></div>`,
    )
    .join('');
  const filter = harden ? `;filter:contrast(${harden}) saturate(1.15)` : '';
  return `<div style="position:absolute;inset:0;overflow:hidden;background:${ground}${filter}"><div id="${id}" data-layout-allow-overflow style="position:absolute;inset:-12%;filter:blur(${blur}px)">${items}</div></div>`;
};

/** Deterministic 0..1 from a string. */
const seeded = (seed: string) => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
};

/**
 * One fan of light rays as a CSS gradient: wedges of uneven width in the
 * palette's colours, fanned from `focus` (percent of the plate; put it at or
 * beyond an edge). The start angle reads `--spin`.
 */
export const streaksCss = (o: {
  palette: readonly string[];
  focus: readonly [number, number];
  seed: string;
  wedges?: number;
  /** How this fan turns relative to `--spin` (the second layer counter-turns). */
  turn?: number;
}) => {
  const {palette, focus, seed, wedges = 44, turn = 1} = o;
  const stops: string[] = [];
  let angle = 0;
  for (let i = 0; i < wedges; i++) {
    const color = palette[Math.floor(seeded(`${seed}-c${i}`) * palette.length)];
    angle += (360 / wedges) * (0.35 + 1.3 * seeded(`${seed}-w${i}`));
    stops.push(`${color} ${Math.min(360, angle).toFixed(1)}deg`);
  }
  stops.push(`${palette[0]} 360deg`);
  return `conic-gradient(from calc(${Math.round(seeded(seed) * 360)}deg + var(--spin, 0deg) * ${turn}) at ${focus[0]}% ${focus[1]}%, ${stops.join(', ')})`;
};

/**
 * A plate of light rays: two fans from nearly the same point, the second
 * fainter and turning the other way, blurred until the wedges read as streaks.
 * Pass the element with this `id` to `spin`.
 */
export const streaks = (
  id: string,
  o: {palette: readonly string[]; focus: readonly [number, number]; seed: string; blur?: number; wedges?: number},
) => {
  const {palette, focus, seed, blur = 20, wedges} = o;
  const layer = (salt: string, dx: number, opacity: number, turn: number) =>
    `<div data-layout-allow-overflow style="position:absolute;inset:-12%;background:${streaksCss({palette, focus: [focus[0] + dx, focus[1]], seed: seed + salt, wedges, turn})};filter:blur(${blur}px);scale:var(--grow, 1);opacity:${opacity}"></div>`;
  return `<div id="${id}" style="position:absolute;inset:0;overflow:hidden;background:${palette[0]}">${layer('a', 0, 1, 1)}${layer('b', 6, 0.55, -0.6)}</div>`;
};

/**
 * Film grain as a CSS background image: a tile of grey fractal noise centred on
 * mid-grey, so it adds texture without shifting the plate's colour. Put it on
 * a full-bleed overlay with `mix-blend-mode: overlay` and step it with
 * `grainJitter`. Opacity 0.1 is a trace, 0.2 is film stock, 0.3 is heavy;
 * encoding softens grain, so judge it in the render, not in a still.
 */
export const grainCss = (o: {frequency?: number; contrast?: number; seed?: number; size?: number} = {}) => {
  const {frequency = 0.8, contrast = 2.4, seed = 3, size = 256} = o;
  const lift = (0.5 * (1 - contrast)).toFixed(3);
  const channel = (c: string) => `<feFunc${c} type="linear" slope="${contrast}" intercept="${lift}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><filter id="n" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="2" seed="${seed}" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0.33 0.34 0.33 0 0 0.33 0.34 0.33 0 0 0.33 0.34 0.33 0 0 0 0 0 0 1"/><feComponentTransfer>${channel('R')}${channel('G')}${channel('B')}</feComponentTransfer></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

/**
 * A band of light for `lightBand`: a bright core between coloured shoulders
 * that fall away to nothing. `height` is the whole band in px.
 */
export const bandCss = (o: {core: string; shoulder: string; height: number; blur?: number}) =>
  `position:absolute;left:-10%;top:0;width:120%;height:${o.height}px;background:linear-gradient(to bottom, transparent 0%, ${o.shoulder} 32%, ${o.core} 50%, ${o.shoulder} 68%, transparent 100%);filter:blur(${o.blur ?? 40}px);`;

/** An overlay for `shimmer`: one soft highlight on a transparent field, placed by `--shimmer`. */
export const shimmerCss = (highlight: string, width = 18) =>
  `position:absolute;inset:0;pointer-events:none;background:linear-gradient(100deg, transparent calc(var(--shimmer, -20%) - ${width}%), ${highlight} var(--shimmer, -20%), transparent calc(var(--shimmer, -20%) + ${width}%));`;

/** Text that `shimmer` passes a highlight through: `base` is its resting colour, `lit` the highlight. */
export const shimmerTextCss = (base: string, lit: string, width = 18) =>
  `background:linear-gradient(90deg, ${base} calc(var(--shimmer, -20%) - ${width}%), ${lit} var(--shimmer, -20%), ${base} calc(var(--shimmer, -20%) + ${width}%));-webkit-background-clip:text;background-clip:text;color:transparent;`;

/** Text filled with a gradient. Move it by tweening `background-position`, or its stops with `gradientDrift`. */
export const gradientTextCss = (gradient: string) =>
  `background:${gradient};-webkit-background-clip:text;background-clip:text;color:transparent;`;
