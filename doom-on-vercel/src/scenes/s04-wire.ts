import {css, defineScene, html} from '@launch/kit/build';
import {color, fireText, mono, ui} from '../brand';
import {WIRE} from '../geometry';
import {words, wordsCss} from '../lib/line';

/** What the browser sends back, as public/game.js writes it: these are from the recorded session. */
export const KEYS = ['1:ArrowRight', '0:ArrowRight', '1:KeyW', '1:Space', '0:Space', '1:Fire', '0:KeyW', '1:ArrowRight'];

const panels = Array.from({length: WIRE.panels - 1}, (_, k) => k + 1).map((i) => `<div id="s04-panel-${i}" class="s04-panel"><div id="s04-gf-${i}" class="gf"></div></div>`).join('\n');
/** What the game is running inside, outermost first. Each is `ratio` the size of the one around it. */
export const LAYERS = [
  {name: 'Vercel Function', note: 'Node.js 24'},
  {name: 'unkernel.wasm', note: 'WebAssembly'},
  {name: 'Linux 7.3.4', note: 'a real kernel'},
  {name: 'kwemu', note: 'an ARM64 CPU, emulated', lit: true},
  {name: 'doomgeneric', note: 'ARM64 Linux binary'},
];
/**
 * Each layer is a box inside the one before it, with its name on the band it leaves along its
 * top edge. The game is what is left in the middle: `CORE`, in px of the frame.
 */
const INSET = {left: 170, top: 84, right: 28, bottom: 24};
const rect = (k: number) => ({
  x: 20 + INSET.left * k,
  y: 20 + INSET.top * k,
  w: 1880 - (INSET.left + INSET.right) * k,
  h: 1040 - (INSET.top + INSET.bottom) * k,
});
export const CORE = rect(LAYERS.length);
const boxes = LAYERS.map((layer, i) => {
  const r = rect(i);
  return `<div class="s04-box" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"><div class="s04-legend${layer.lit ? ' lit' : ''}"><b>${layer.name}</b>${layer.note}</div></div>`;
}).join('\n');
const gfScale = CORE.w / 320;
const stack = `<div id="s04-panel-0" class="s04-stack"><div id="s04-world">${boxes}<div id="s04-core" style="left:${CORE.x}px;top:${CORE.y}px;width:${CORE.w}px;height:${CORE.h}px"><div id="s04-gf-0" class="gf" style="scale:${gfScale.toFixed(4)} ${(gfScale * 1.2).toFixed(4)};top:${(CORE.h - 200 * gfScale * 1.2).toFixed(1)}px"></div></div></div></div>`;
const keys = KEYS.map((key, i) => `<div id="s04-key-${i}" class="s04-key" data-layout-ignore>${key}</div>`).join('\n');

/**
 * The game runs; what it is running inside; then the way its picture gets out.
 *
 *   0-20     the game, full frame, at the pace its frames arrived
 *   20-80    the camera backs out through everything the game is inside: the binary, the CPU,
 *            the kernel, the wasm module, the function. Each is named on its own edge
 *   80-124   all five at once, the game still running where they leave it
 *   124-148  the whole picture turns and is the first frame of a corridor of frames
 *   148-192  up the wire: every panel is a later frame of the session; key presses go the other way
 *   178-200  the light at the far end takes the frame, red through white, and cools to the light plate
 *   190-222  "Every frame crosses a WebSocket", out of the light
 *   222-272  it steps up and dims; "out of one Vercel Function" rises under it, word by word
 *   272-284  both are thrown off: a clean light plate
 */
export const s04Wire = defineScene({
  id: 's04-wire',
  from: 296,
  frames: 284,
  runtime: 'src/scenes/s04-wire.runtime.ts',
  css: css`
    #s04-bg { position: absolute; inset: 0; background: ${color.black}; }
    .gf { position: absolute; left: 0; top: 0; width: 320px; height: 200px; background-image: url("assets/game/atlas.png"); background-repeat: no-repeat; image-rendering: pixelated; transform-origin: 0 0; }
    #s04-stage { position: absolute; inset: 0; perspective: ${WIRE.perspective}px; perspective-origin: 50% 50%; overflow: hidden; }
    .s04-panel { position: absolute; left: 480px; top: 180px; width: 960px; height: 720px; background: ${color.black}; opacity: 0; }
    .s04-panel .gf { scale: 3 3.6; }
    .s04-stack { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; background: ${color.black}; overflow: hidden; }
    #s04-world { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    .s04-box { position: absolute; border: 2px solid rgba(188, 188, 181, 0.5); background: ${color.black}; }
    .s04-legend { position: absolute; left: 30px; top: 0; height: ${INSET.top - 2}px; font: 400 38px/${INSET.top - 2}px ${ui}; letter-spacing: -0.02em; color: ${color.muted}; white-space: nowrap; }
    .s04-legend b { font-weight: 700; color: ${color.ink}; margin-right: 0.45em; }
    .s04-legend.lit b { background: ${fireText}; -webkit-background-clip: text; background-clip: text; color: transparent; }
    #s04-core { position: absolute; overflow: hidden; background: ${color.black}; }
    .s04-key { position: absolute; left: 660px; top: 500px; width: 600px; height: 80px; text-align: center; font: 500 56px/80px ${mono}; color: ${color.ink}; opacity: 0; white-space: nowrap; }
    #s04-bloom { position: absolute; inset: -6%; filter: blur(36px); opacity: 0; }
    #s04-paper { position: absolute; inset: 0; background: ${color.ink}; opacity: 0; }
    ${wordsCss(color.ground, false)}
  `,
  html: html`
    <div id="s04-bg"></div>
    <div id="s04-stage" data-layout-allow-overflow>
      ${stack}
      ${panels}
      ${keys}
    </div>
    <div id="s04-bloom" data-layout-allow-overflow></div>
    <div id="s04-paper"></div>
    ${words('s04-line', 'Every frame crosses a WebSocket', {top: 476, size: 108, lit: [4, 4]})}
    ${words('s04-function', 'out of one Vercel Function', {top: 571, size: 108, lit: [3, 4]})}
  `,
});
