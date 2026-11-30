import {css, defineScene, html, splitWords} from '@launch/kit/build';
import {color} from '../brand';

export const LINE = 'Replace this with the one thing the film says';

/**
 * 0-30   the line arrives
 * 30-90  hold
 */
export const s01Open = defineScene({
  id: 's01-open',
  from: 0,
  frames: 90,
  runtime: 'src/scenes/s01-open.runtime.ts',
  css: css`
    #s01-bg { position: absolute; inset: 0; background: ${color.ground}; }
    #s01-line { position: absolute; left: 0; top: 470px; width: 1920px; text-align: center; font-family: Inter, sans-serif; font-size: 84px; letter-spacing: -0.035em; color: ${color.ink}; white-space: nowrap; }
    #s01-line .word { display: inline-block; }
  `,
  html: html`
    <div id="s01-bg"></div>
    <div id="s01-line">${splitWords(LINE, 's01-line')}</div>
  `,
});
