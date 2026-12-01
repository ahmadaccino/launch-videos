import {css, defineScene, html} from '@launch/kit/build';

/**
 * Scale and exits: landFrom, dimShift, whipOut.
 * 0-16    a word is on screen from the first frame, far too big, and falls to size
 * 32-49   it steps up and dims as the next line arrives under it
 * 70-75   both leave in a hurry, straight into the cut
 */
export const g06Scale = defineScene({
  id: 'g06-scale',
  from: 440,
  frames: 76,
  runtime: 'src/scenes/g06-scale.runtime.ts',
  css: css`
    #g06-bg { position: absolute; inset: 0; background: #f4f3f0; }
    #g06-group { position: absolute; inset: 0; font-family: Inter, sans-serif; color: #14130f; }
    .g06-line { position: absolute; left: 0; width: 1920px; text-align: center; font-size: 150px; font-weight: 700; letter-spacing: -0.05em; line-height: 1; white-space: nowrap; }
    #g06-a { top: 465px; }
    #g06-b { top: 555px; color: #d9480f; }
  `,
  html: html`
    <div id="g06-bg"></div>
    <div id="g06-group" data-layout-allow-overflow>
      <div id="g06-a" class="g06-line">Said large.</div>
      <div id="g06-b" class="g06-line">Then answered.</div>
    </div>
  `,
});
