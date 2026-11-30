import {css, defineScene, html} from '@launch/kit/build';
import {color, display, text} from '../brand';

/**
 * 0-16    "Book with the provider." resolves out of a blur
 * 44-56   it lifts away
 * 54-78   the wordmark and the invitation arrive in its place
 * 78-145  and hold for a little over two seconds, still drifting in
 */
export const s04Signoff = defineScene({
  id: 's04-signoff',
  from: 516,
  frames: 145,
  runtime: 'src/scenes/s04-signoff.runtime.ts',
  css: css`
    #s04-bg {
      position: absolute;
      inset: 0;
      background: ${color.navy};
    }
    #s04-line {
      position: absolute;
      left: 0;
      top: 480px;
      width: 1920px;
      text-align: center;
      color: ${color.white};
      ${display(119)}
    }
    #s04-group {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    #s04-mark {
      width: 510px;
      height: ${(510 * 48) / 258.669}px;
      background: ${color.white};
      -webkit-mask-image: url("assets/america.svg");
      mask-image: url("assets/america.svg");
      -webkit-mask-size: 100% 100%;
      mask-size: 100% 100%;
    }
    #s04-invite {
      margin-top: 37px;
      color: #d3e6ff;
      ${text(36)}
      line-height: 1.2;
    }
  `,
  html: html`
    <div id="s04-bg"></div>
    <div id="s04-line">Book with the provider.</div>
    <div id="s04-group">
      <div id="s04-mark"></div>
      <div id="s04-invite">Ask about TSA PreCheck.</div>
    </div>
  `,
});
