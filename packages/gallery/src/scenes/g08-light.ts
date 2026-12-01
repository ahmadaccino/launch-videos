import {bandCss, css, defineScene, gradientTextCss, html, shimmerCss, shimmerTextCss} from '@launch/kit/build';

export const DOT = {x: 1500, y: 800};

/**
 * Light: shimmer (through text, over a row), gradient text, iris, lightBand, flood.
 * 4-18    a highlight passes through a line of text; 12-26 over a row
 * 10-60   a gradient moves inside a word
 * 30-46   a panel is revealed through a soft circle
 * 50-86   a band of light climbs through the frame
 * 84-103  a dot floods the frame with the next scene's ground
 */
export const g08Light = defineScene({
  id: 'g08-light',
  from: 616,
  frames: 110,
  runtime: 'src/scenes/g08-light.runtime.ts',
  css: css`
    #g08-bg { position: absolute; inset: 0; background: #f4f3f0; }
    .g08-tag { position: absolute; font-family: Inter, sans-serif; font-size: 28px; font-weight: 500; letter-spacing: 0.01em; color: #6b675d; }
    #g08-status { position: absolute; left: 160px; top: 150px; font-family: Inter, sans-serif; font-size: 56px; font-weight: 500; letter-spacing: -0.03em; white-space: nowrap; ${shimmerTextCss('#8a867a', '#14130f')} }
    #g08-row { position: absolute; left: 160px; top: 300px; width: 700px; height: 96px; border-radius: 28px; background: #14130f; overflow: hidden; }
    #g08-row-light { ${shimmerCss('rgba(244, 243, 240, 0.38)')} }
    #g08-word { position: absolute; left: 160px; top: 520px; font-family: Inter, sans-serif; font-size: 190px; font-weight: 800; letter-spacing: -0.06em; line-height: 1; white-space: nowrap; ${gradientTextCss('linear-gradient(90deg, #14130f 0%, #d9480f 40%, #f6a15a 60%, #14130f 100%)')} background-size: 220% 100%; }
    #g08-panel { position: absolute; left: 1040px; top: 130px; width: 720px; height: 440px; border-radius: 36px; background: linear-gradient(135deg, #d9480f, #7a2e0e); }
    #g08-panel-text { position: absolute; left: 48px; bottom: 44px; font-family: Inter, sans-serif; font-size: 52px; font-weight: 700; letter-spacing: -0.03em; color: #f4f3f0; }
    #g08-band { ${bandCss({core: '#fff7ee', shoulder: 'rgba(217, 72, 15, 0.55)', height: 620, blur: 36})} }
    #g08-dot { position: absolute; left: ${DOT.x}px; top: ${DOT.y}px; width: 4px; height: 4px; border-radius: 50%; background: #14130f; }
  `,
  html: html`
    <div id="g08-bg"></div>
    <div class="g08-tag" style="left:160px;top:100px">shimmer, through text and over a row</div>
    <div id="g08-status">Checking thirty thousand stores</div>
    <div id="g08-row"><div id="g08-row-light"></div></div>
    <div class="g08-tag" style="left:160px;top:470px">gradient text</div>
    <div id="g08-word">Gradient</div>
    <div class="g08-tag" style="left:1040px;top:80px">iris</div>
    <div id="g08-panel"><div id="g08-panel-text">Through a soft circle</div></div>
    <div class="g08-tag" style="left:1040px;top:640px">lightBand, then flood</div>
    <div id="g08-band" data-layout-allow-overflow></div>
    <div id="g08-dot" data-layout-allow-overflow></div>
  `,
});
