import {css, defineScene, html} from '@launch/kit/build';

/**
 * The close: endCard.
 * 0-24   the mark, then the line
 * 24-90  the hold, a little over two seconds
 */
export const g04End = defineScene({
  id: 'g04-end',
  from: 726,
  frames: 90,
  runtime: 'src/scenes/g04-end.runtime.ts',
  css: css`
    #g04-bg { position: absolute; inset: 0; background: #14130f; }
    #g04-group { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: Inter, sans-serif; color: #f4f3f0; }
    #g04-mark { font-size: 120px; font-weight: 900; letter-spacing: -0.06em; }
    #g04-line { margin-top: 28px; font-size: 38px; letter-spacing: -0.02em; color: #b9b5a8; }
  `,
  html: html`
    <div id="g04-bg"></div>
    <div id="g04-group">
      <div id="g04-mark">mark</div>
      <div id="g04-line">What to do next.</div>
    </div>
  `,
});
