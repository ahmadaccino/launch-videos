import {css, defineScene, grainCss, html, lobes, streaks} from '@launch/kit/build';

const TILE = {w: 860, h: 440};

/**
 * Grounds: lobes with lobeDrift (a glow, then liquid), streaks with spin, grainCss with grainJitter.
 * 0-20    four plates resolve in, three frames apart
 * 0-100   each one keeps moving: lobes wander, rays turn, grain shimmers
 */
export const g07Surface = defineScene({
  id: 'g07-surface',
  from: 516,
  frames: 100,
  runtime: 'src/scenes/g07-surface.runtime.ts',
  css: css`
    #g07-bg { position: absolute; inset: 0; background: #f4f3f0; }
    .g07-tile { position: absolute; width: ${TILE.w}px; height: ${TILE.h}px; border-radius: 36px; overflow: hidden; }
    #g07-t0 { left: 80px; top: 70px; }
    #g07-t1 { left: 980px; top: 70px; }
    #g07-t2 { left: 80px; top: 570px; }
    #g07-t3 { left: 980px; top: 570px; background: linear-gradient(120deg, #7a2e0e, #d9480f 45%, #f6a15a); }
    #g07-grain { position: absolute; inset: 0; background-image: ${grainCss({frequency: 0.8})}; mix-blend-mode: overlay; opacity: 0.25; }
    .g07-tag { position: absolute; left: 36px; bottom: 28px; font-family: Inter, sans-serif; font-size: 28px; font-weight: 500; letter-spacing: 0.01em; color: #fff; }
  `,
  html: html`
    <div id="g07-bg"></div>
    <div id="g07-t0" class="g07-tile">
      ${lobes(
        'g07-glow',
        [
          {color: '#d9480f', x: 30, y: 62, w: 62, h: 70},
          {color: '#f6a15a', x: 66, y: 40, w: 44, h: 56},
          {color: '#7a2e0e', x: 80, y: 84, w: 50, h: 60},
        ],
        {blur: 70, ground: '#14130f'},
      )}
      <div class="g07-tag">lobes + lobeDrift: a glow</div>
    </div>
    <div id="g07-t1" class="g07-tile">
      ${lobes(
        'g07-liquid',
        [
          {color: '#f6a15a', x: 20, y: 36, w: 30, h: 34},
          {color: '#d9480f', x: 60, y: 24, w: 56, h: 42},
          {color: '#5a200a', x: 82, y: 70, w: 54, h: 62},
          {color: '#e8692a', x: 38, y: 80, w: 50, h: 32},
          {color: '#7a2e0e', x: 8, y: 82, w: 36, h: 50},
          {color: '#fde3c8', x: 26, y: 50, w: 15, h: 18},
          {color: '#4a1a08', x: 62, y: 6, w: 74, h: 28},
          {color: '#8a340f', x: 44, y: 46, w: 26, h: 34},
        ],
        {blur: 22, ground: '#b23c0c', harden: 1.25},
      )}
      <div class="g07-tag">lobes, hardened: liquid</div>
    </div>
    <div id="g07-t2" class="g07-tile">
      ${streaks('g07-rays', {palette: ['#d9480f', '#14130f', '#f6c89b', '#7a2e0e', '#f4f3f0', '#f08c4a'], focus: [8, 112], seed: 'gallery', blur: 10})}
      <div class="g07-tag">streaks + spin</div>
    </div>
    <div id="g07-t3" class="g07-tile">
      <div id="g07-grain"></div>
      <div class="g07-tag">grainCss + grainJitter</div>
    </div>
  `,
});
