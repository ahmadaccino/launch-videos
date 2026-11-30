import {css, defineScene, html} from '@launch/kit/build';

export const WORLD = {w: 1600, h: 900};
export const BUTTON = {x: 1040, y: 560, w: 320, h: 96};

/**
 * Staging: camera (move and creep), press, takeover.
 * 0-20    the card resolves in, framed wide
 * 24-46   the camera moves in on what must be read, and holds with a creep
 * 64-80   on to the button
 * 82-91   the button is pressed
 * 90-108  the button opens until its colour is the whole frame
 */
export const g03Stage = defineScene({
  id: 'g03-stage',
  from: 200,
  frames: 110,
  runtime: 'src/scenes/g03-stage.runtime.ts',
  css: css`
    #g03-bg { position: absolute; inset: 0; background: #f4f3f0; }
    #g03-world { position: absolute; left: 0; top: 0; width: ${WORLD.w}px; height: ${WORLD.h}px; }
    #g03-card { position: absolute; left: 200px; top: 120px; width: 1200px; height: 660px; border-radius: 40px; background: #fff; box-shadow: 0 30px 80px rgba(20, 19, 15, 0.12); font-family: Inter, sans-serif; color: #14130f; }
    #g03-title { position: absolute; left: 80px; top: 70px; font-size: 56px; font-weight: 700; letter-spacing: -0.03em; }
    .g03-row { position: absolute; left: 80px; width: 620px; height: 30px; border-radius: 15px; background: #e9e7e1; }
    #g03-button { position: absolute; left: ${BUTTON.x}px; top: ${BUTTON.y}px; width: ${BUTTON.w}px; height: ${BUTTON.h}px; border-radius: ${BUTTON.h / 2}px; background: #14130f; color: #fff; font-family: Inter, sans-serif; font-size: 34px; display: flex; align-items: center; justify-content: center; }
    #g03-fill { position: absolute; background: #14130f; display: none; }
  `,
  html: html`
    <div id="g03-bg"></div>
    <div id="g03-world" data-layout-allow-overflow>
      <div id="g03-card">
        <div id="g03-title">Something worth reading</div>
        <div class="g03-row" style="top:190px"></div>
        <div class="g03-row" style="top:250px;width:520px"></div>
        <div class="g03-row" style="top:310px;width:580px"></div>
      </div>
      <div id="g03-button">Continue</div>
    </div>
    <div id="g03-fill"></div>
  `,
});
