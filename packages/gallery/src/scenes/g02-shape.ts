import {css, defineScene, html} from '@launch/kit/build';

// Two shapes with the same commands: a pill and a speech bubble.
export const PILL = 'M60 20 H240 A40 40 0 0 1 240 100 H150 L150 100 L120 100 H60 A40 40 0 0 1 60 20 Z';
export const BUBBLE = 'M60 10 H240 A50 50 0 0 1 240 110 H150 L110 150 L120 110 H60 A50 50 0 0 1 60 10 Z';

/**
 * Shape and surface: morphPath, drawOn, gradientDrift, softWipe.
 * 0-90    the gradient plate keeps moving
 * 6-26    a path draws on
 * 20-44   one shape becomes another
 * 40-64   a soft-edged wipe reveals a line
 */
export const g02Shape = defineScene({
  id: 'g02-shape',
  from: 110,
  frames: 90,
  runtime: 'src/scenes/g02-shape.runtime.ts',
  css: css`
    #g02-plate {
      position: absolute;
      inset: 0;
      --gx: 40%;
      --gy: 45%;
      --ga: 0deg;
      background:
        radial-gradient(60% 70% at var(--gx) var(--gy), #ffd9a8 0%, transparent 70%),
        conic-gradient(from var(--ga) at 70% 60%, #f2e9ff, #ffe7d6, #e2f1ff, #f2e9ff);
    }
    #g02-svg { position: absolute; left: 160px; top: 180px; }
    #g02-line { position: absolute; left: 160px; top: 760px; font-family: Inter, sans-serif; font-size: 72px; letter-spacing: -0.03em; color: #14130f; white-space: nowrap; }
  `,
  html: html`
    <div id="g02-plate"></div>
    <svg id="g02-svg" width="1200" height="480" viewBox="0 0 600 240" fill="none">
      <path id="g02-draw" d="M20 200 C 120 40, 220 40, 300 120 S 480 220, 580 60" stroke="#14130f" stroke-width="4" stroke-linecap="round" pathLength="1" />
      <path id="g02-morph" d="${PILL}" fill="#d9480f" transform="translate(150 40)" />
    </svg>
    <div id="g02-line">Revealed with no visible edge.</div>
  `,
});
