import {bandCss, css, defineScene, html} from '@launch/kit/build';
import {color, fire, ui} from '../brand';
import {line, lineCss, words, wordsCss} from '../lib/line';

export const URL = 'github.com/ahmadaccino/doom-on-vercel';

/**
 * What it adds up to, and the name.
 *
 *   0-30     a band of the game's fire climbs through the light plate and leaves the page's dark behind it
 *   20-40    "The whole function" / "is 102 lines" (api/play.js) sharpen in, word by word; read to 78
 *   78-88    they lift away
 *   86-102   "Doom on Vercel" melts in, as the game arrived; 100-120 the credit and the address come up
 *   120-192  the hold
 */
export const s05End = defineScene({
  id: 's05-end',
  from: 580,
  frames: 192,
  runtime: 'src/scenes/s05-end.runtime.ts',
  css: css`
    #s05-paper { position: absolute; inset: 0; background: ${color.ink}; }
    #s05-dark { position: absolute; inset: 0; background: ${color.ground}; }
    #s05-band { ${bandCss({core: fire.cream, shoulder: fire.orange, height: 760, blur: 46})} }
    #s05-band2 { ${bandCss({core: fire.red, shoulder: fire.blood, height: 1100, blur: 70})} }
    #s05-group { position: absolute; inset: 0; }
    ${lineCss()}
    ${wordsCss()}
    .s05-sub { position: absolute; left: 0; width: 1920px; text-align: center; font-family: ${ui}; white-space: nowrap; opacity: 0; }
    #s05-credit { top: 640px; font-size: 58px; font-weight: 650; letter-spacing: -0.02em; color: ${color.ink}; }
    #s05-credit b { font-weight: inherit; background: linear-gradient(90deg, ${fire.red}, ${fire.orange} 55%, ${fire.yellow}); -webkit-background-clip: text; background-clip: text; color: transparent; }
    #s05-url { top: 748px; font-size: 42px; color: ${color.muted}; }
  `,
  html: html`
    <div id="s05-paper"></div>
    <div id="s05-dark"></div>
    <div id="s05-band2" data-layout-allow-overflow></div>
    <div id="s05-band" data-layout-allow-overflow></div>
    <div id="s05-group">
      ${words('s05-a', 'The whole function', {top: 366, size: 150})}
      ${words('s05-b', 'is 102 lines', {top: 536, size: 150, lit: [1, 2]})}
      ${line('s05-mark', 'Doom on Vercel', {top: 270, size: 230})}
      <div id="s05-credit" class="s05-sub">Linux inside a Vercel Function, built on <b>Unkernel</b></div>
      <div id="s05-url" class="s05-sub">${URL}</div>
    </div>
  `,
});
