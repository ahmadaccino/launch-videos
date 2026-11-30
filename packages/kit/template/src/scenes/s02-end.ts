import {css, defineScene, html} from '@launch/kit/build';
import {color} from '../brand';

/**
 * 0-24   the mark, then the line
 * 24-90  the hold: at least two seconds
 */
export const s02End = defineScene({
  id: 's02-end',
  from: 90,
  frames: 90,
  runtime: 'src/scenes/s02-end.runtime.ts',
  css: css`
    #s02-bg { position: absolute; inset: 0; background: ${color.ink}; }
    #s02-group { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: Inter, sans-serif; color: ${color.ground}; }
    #s02-mark { font-size: 120px; font-weight: 900; letter-spacing: -0.06em; }
    #s02-line { margin-top: 28px; font-size: 38px; letter-spacing: -0.02em; opacity: 0.7; }
  `,
  html: html`
    <div id="s02-bg"></div>
    <div id="s02-group">
      <div id="s02-mark">The real mark goes here</div>
      <div id="s02-line">What to do next.</div>
    </div>
  `,
});
