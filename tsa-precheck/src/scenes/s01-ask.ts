import {css, defineScene, html} from '@launch/kit/build';
import {color, display} from '../brand';
import {ADVANCES, BOX, QUESTION_X, QUESTION_Y, SEND, ZOOM} from '../geometry';

// The capture holds the finished question; one cover per character is lifted in turn.
const covers = ADVANCES.slice(0, -1)
  .map(
    (start, i) =>
      `<div id="s01-cover-${i}" class="s01-cover" style="left:${QUESTION_X + start}px;width:${ADVANCES[i + 1] - start}px"></div>`,
  )
  .join('\n      ');

/**
 * 0-24     "Hello, America" fades up in red
 * 40-100   "Hello," leaves; "America" rises, inks to black and gains ".gov"
 * 81-99    the composer arrives once the wordmark has cleared its space
 * 102-121  the question types on
 * 131-160  send: the button floods the frame navy for the finder
 */
export const s01Ask = defineScene({
  id: 's01-ask',
  from: 0,
  frames: 160,
  runtime: 'src/scenes/s01-ask.runtime.ts',
  css: css`
    #s01-bg {
      position: absolute;
      inset: 0;
      background: ${color.white};
    }
    #s01-hello {
      position: absolute;
      left: 0;
      top: 293px;
      width: 1920px;
      text-align: center;
      ${display(270)}
    }
    #s01-stage {
      position: absolute;
      inset: 0;
      transform-origin: 960px 430px;
    }
    #s01-mark {
      position: absolute;
    }
    #s01-mark-ink {
      position: absolute;
      inset: 0;
      -webkit-mask-image: url("assets/greeting-wordmark.svg");
      mask-image: url("assets/greeting-wordmark.svg");
      -webkit-mask-size: 100% 100%;
      mask-size: 100% 100%;
    }
    #s01-composer {
      position: absolute;
      left: ${BOX.x}px;
      top: ${BOX.y}px;
      width: ${BOX.w}px;
      height: ${BOX.h}px;
    }
    #s01-composer-img {
      position: absolute;
      display: block;
      left: 0;
      top: 0;
      width: ${BOX.w}px;
      height: ${BOX.h}px;
    }
    .s01-cover {
      position: absolute;
      top: ${QUESTION_Y}px;
      height: ${27 * ZOOM}px;
      background: ${color.white};
    }
    #s01-flood {
      position: absolute;
      left: ${SEND.x}px;
      top: ${SEND.y}px;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: ${color.navy};
    }
  `,
  html: html`
    <div id="s01-bg"></div>
    <div id="s01-hello">Hello,</div>
    <div id="s01-stage" data-layout-allow-overflow>
      <div id="s01-mark"><div id="s01-mark-ink"></div></div>
      <div id="s01-composer">
        <img id="s01-composer-img" src="assets/composer.png" alt="" />
        ${covers}
      </div>
      <div id="s01-flood"></div>
    </div>
  `,
});
