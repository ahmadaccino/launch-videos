import {css, defineScene, html, splitChars, splitWords} from '@launch/kit/build';

export const LINE = 'A line can arrive word by word';
export const TYPED = 'or be typed, fast and smooth.';

/**
 * Text: wordReveal (three styles), typeOn, inlineSwap, count.
 * 0-30    three lines arrive: blur, rise, ink
 * 36-58   a line types on
 * 60-80   a word gives way to an object; the sentence opens for it
 * 70-100  a number counts up
 */
export const g01Type = defineScene({
  id: 'g01-type',
  from: 0,
  frames: 110,
  runtime: 'src/scenes/g01-type.runtime.ts',
  css: css`
    #g01-bg { position: absolute; inset: 0; background: #f4f3f0; }
    .g01-line { position: absolute; left: 160px; font-family: Inter, sans-serif; font-size: 64px; font-weight: 400; letter-spacing: -0.03em; color: #14130f; white-space: nowrap; }
    .g01-line .word, .g01-line .ch { display: inline-block; }
    #g01-a { top: 150px; }
    #g01-b { top: 270px; }
    #g01-c { top: 390px; }
    #g01-d { top: 540px; color: #5b584f; }
    #g01-e { top: 690px; }
    #g01-chip { display: inline-flex; align-items: center; height: 72px; padding: 0 26px; border-radius: 36px; background: #14130f; color: #f4f3f0; font-size: 34px; letter-spacing: -0.02em; }
    #g01-n { position: absolute; left: 160px; top: 830px; font-family: Inter, sans-serif; font-size: 120px; font-weight: 700; letter-spacing: -0.05em; color: #d9480f; font-variant-numeric: tabular-nums; }
  `,
  html: html`
    <div id="g01-bg"></div>
    <div id="g01-a" class="g01-line">${splitWords(LINE, 'g01-a')}</div>
    <div id="g01-b" class="g01-line">${splitWords(LINE, 'g01-b')}</div>
    <div id="g01-c" class="g01-line">${splitWords(LINE, 'g01-c')}</div>
    <div id="g01-d" class="g01-line">${splitChars(TYPED, 'g01-d')}</div>
    <div id="g01-e" class="g01-line">A word becomes <span id="g01-slot"><span id="g01-chip">the thing itself</span></span> in place.</div>
    <div id="g01-n">0</div>
  `,
});
