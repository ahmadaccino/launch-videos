import {css, defineScene, html, splitWords} from '@launch/kit/build';

export const ON = 'Each word can switch on with the beat';
export const SLIDE = 'or slide the last few pixels and stop';
export const SAID = 'or light up as it is being said';
export const SWAPS = ['languages', 'frameworks', 'runtimes'];

/**
 * More ways for a line to arrive and change: wordReveal (on, slide), karaoke, wordSwap.
 * 4-25    words switch on, three frames apart
 * 22-64   words slide in from the right and stop hard
 * 40-46   a line fades up faint; 48-86 it lights word by word
 * 58-68   a fourth line rises; 78 and 98: its last word is replaced in place
 * 98-130  all four hold long enough to be read
 */
export const g05Words = defineScene({
  id: 'g05-words',
  from: 310,
  frames: 130,
  runtime: 'src/scenes/g05-words.runtime.ts',
  css: css`
    #g05-bg { position: absolute; inset: 0; background: #f4f3f0; }
    .g05-line { position: absolute; left: 160px; font-family: Inter, sans-serif; font-size: 76px; font-weight: 500; letter-spacing: -0.035em; color: #14130f; white-space: nowrap; }
    .g05-line .word { display: inline-block; }
    #g05-a { top: 150px; }
    #g05-b { top: 330px; }
    #g05-c { top: 510px; }
    #g05-d { top: 690px; }
    #g05-slot { display: inline-block; position: relative; width: 520px; height: 1.2em; vertical-align: top; color: #d9480f; }
    #g05-slot span { position: absolute; left: 0; top: 0; }
    .g05-tag { position: absolute; left: 160px; font-family: Inter, sans-serif; font-size: 28px; font-weight: 500; letter-spacing: 0.01em; color: #6b675d; }
  `,
  html: html`
    <div id="g05-bg"></div>
    <div class="g05-tag" style="top:106px">wordReveal, on</div>
    <div id="g05-a" class="g05-line">${splitWords(ON, 'g05-a')}</div>
    <div class="g05-tag" style="top:286px">wordReveal, slide</div>
    <div id="g05-b" class="g05-line">${splitWords(SLIDE, 'g05-b')}</div>
    <div class="g05-tag" style="top:466px">karaoke</div>
    <div id="g05-c" class="g05-line">${splitWords(SAID, 'g05-c')}</div>
    <div class="g05-tag" style="top:646px">wordSwap</div>
    <div id="g05-d" class="g05-line">Thousands of <span id="g05-slot">${SWAPS.map((w, i) => `<span id="g05-s${i}">${w}</span>`).join('')}</span></div>
  `,
});
