import {css, defineScene, html} from '@launch/kit/build';
import {color, paper} from '../brand';
import {BEZEL, CSS_PX, INSET, SCREEN, phone} from '../geometry';

/**
 * 0-18     the phone fades up, already framed the way the camera will hold it
 * 8-28     the location sheet slides up with the product's drawer easing
 * 36-58    move in until the sheet fills the frame
 * 58-98    hold there, so the name, address and hours can be read
 * 98-114   on to Make appointment
 * 116-124  Make appointment is pressed and its label goes
 * 124-130  the phone falls away, leaving only the button
 * 128-140  the button opens out until its navy is the whole frame
 */
export const s03Location = defineScene({
  id: 's03-location',
  from: 374,
  frames: 142,
  runtime: 'src/scenes/s03-location.runtime.ts',
  css: css`
    #s03-bg {
      position: absolute;
      inset: 0;
      background: ${paper};
    }
    #s03-phone {
      position: absolute;
      left: 0;
      top: 0;
      width: ${BEZEL.w}px;
      height: ${BEZEL.h}px;
      transform-origin: 0 0;
    }
    #s03-screen {
      position: absolute;
      left: ${SCREEN.x}px;
      top: ${SCREEN.y}px;
      width: ${SCREEN.w}px;
      height: ${SCREEN.h}px;
      border-radius: ${SCREEN.r}px;
      overflow: hidden;
      background: ${color.white};
    }
    /* Everything in here is laid out in the product's CSS pixels. */
    #s03-css {
      position: absolute;
      left: ${INSET}px;
      top: 0;
      width: ${phone.viewport.w}px;
      height: ${phone.viewport.h}px;
      transform-origin: 0 0;
      scale: ${CSS_PX};
    }
    .s03-plate {
      position: absolute;
      display: block;
      left: 0;
      top: 0;
      width: ${phone.viewport.w}px;
      height: ${phone.viewport.h}px;
    }
    #s03-sheet {
      position: absolute;
      left: 0;
      width: ${phone.sheet.w}px;
      height: ${phone.sheet.h}px;
      border-radius: 32px 32px 0 0;
      overflow: hidden;
      box-shadow: 0 4px 24px rgba(1, 14, 36, 0.16);
    }
    #s03-open {
      top: ${-phone.sheet.y}px;
    }
    /* Pressed: the button alone dips and darkens, over a patch of the sheet's white. */
    #s03-press-patch {
      position: absolute;
      display: none;
      left: ${phone.book.x - 2}px;
      top: ${phone.book.y - phone.sheet.y - 2}px;
      width: ${phone.book.w + 4}px;
      height: ${phone.book.h + 4}px;
      background: ${color.white};
    }
    #s03-press-btn {
      position: absolute;
      display: none;
      left: ${phone.book.x}px;
      top: ${phone.book.y - phone.sheet.y}px;
      width: ${phone.book.w}px;
      height: ${phone.book.h}px;
      border-radius: ${phone.book.h / 2}px;
      overflow: hidden;
    }
    #s03-press-img {
      left: ${-phone.book.x}px;
      top: ${-phone.book.y}px;
    }
    #s03-press-shade {
      position: absolute;
      inset: 0;
      background: #00163b;
    }
    #s03-bezel {
      position: absolute;
      left: 0;
      top: 0;
      width: ${BEZEL.w}px;
      height: ${BEZEL.h}px;
    }
    #s03-fill {
      position: absolute;
      display: none;
      background: ${color.navy};
    }
  `,
  html: html`
    <div id="s03-bg"></div>
    <div id="s03-phone" data-layout-allow-overflow>
      <div id="s03-screen">
        <div id="s03-css">
          <img id="s03-selected" class="s03-plate" src="assets/v3/phone-selected.jpg" alt="" />
          <img id="s03-backdrop" class="s03-plate" src="assets/v3/phone-backdrop.jpg" alt="" />
          <div id="s03-sheet">
            <img id="s03-open" class="s03-plate" src="assets/v3/phone-open.jpg" alt="" />
            <div id="s03-press-patch"></div>
            <div id="s03-press-btn">
              <img id="s03-press-img" class="s03-plate" src="assets/v3/phone-open.jpg" alt="" />
              <div id="s03-press-shade"></div>
            </div>
          </div>
        </div>
      </div>
      <img id="s03-bezel" src="assets/bezel.png" alt="" />
    </div>
    <div id="s03-fill"></div>
  `,
});
