import { SCENE2_COUPONS } from "../lib/data";
import { COLORS, SCENE_BASE_CSS } from "../lib/theme";
import { cornerStarSvg, storeLogoSvg } from "../lib/vectors";
import type { SceneCompositionSpec } from "../lib/template";

const wheelCardsHtml = SCENE2_COUPONS.map(
  (c, i) => `
        <div class="s2-wheel-card" id="s2-card-${i}" data-slot="${i}">
          <div class="s2-store-icon">${storeLogoSvg(c.id)}</div>
          <div class="s2-card-center">
            <div class="s2-store-name">${c.store}</div>
            <div class="s2-code-pill">${c.code}</div>
          </div>
          <div class="s2-discount-pill">${c.discount}</div>
        </div>`,
).join("");

export const scene2Spec: SceneCompositionSpec = {
  id: "scene-2-coupons",
  filename: "scene-2-coupons.html",
  startSec: 3.35,
  durationSec: 3.35,
  runtimeEntry: "src/scenes/scene2.runtime.ts",
  css: `${SCENE_BASE_CSS}
    #s2-bg {
      position: absolute;
      inset: 0;
      background: ${COLORS.bgDark};
    }
    #s2-stage {
      position: absolute;
      inset: 0;
    }
    #s2-grid {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .s2-line-h-top {
      position: absolute;
      left: 0;
      right: 0;
      top: 32px;
      height: 1px;
      background: ${COLORS.gridDark};
    }
    .s2-line-h-bot {
      position: absolute;
      left: 0;
      right: 0;
      top: 688px;
      height: 1px;
      background: ${COLORS.gridDark};
    }
    .s2-line-v {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 768px;
      width: 1px;
      background: ${COLORS.gridDark};
    }
    .s2-star-top {
      position: absolute;
      left: 759.5px;
      top: 23.5px;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .s2-star-bot {
      position: absolute;
      left: 759.5px;
      top: 679.5px;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    #s2-copy {
      position: absolute;
      left: 85px;
      top: 263px;
      font-family: "SuisseIntl", "Inter", sans-serif;
      font-size: 98px;
      font-weight: 500;
      letter-spacing: -0.041em;
      line-height: 0.99;
      color: ${COLORS.white};
      will-change: transform;
    }
    .s2-line {
      display: flex;
      align-items: baseline;
      white-space: nowrap;
    }
    #s2-w-3m {
      color: ${COLORS.orangeText};
      margin-right: 17px;
      display: inline-block;
    }
    #s2-w-coupon {
      display: inline-block;
      opacity: 0;
    }
    #s2-w-codes {
      display: inline-block;
      opacity: 0;
    }

    #s2-wheel-viewport {
      position: absolute;
      left: 769px;
      top: 33px;
      width: 511px;
      height: 654px;
      overflow: hidden;
      perspective: 720px;
      perspective-origin: 50% 50.3%;
      opacity: 0;
    }
    #s2-wheel-drum {
      position: absolute;
      inset: 0;
      transform-style: preserve-3d;
    }
    .s2-wheel-card {
      position: absolute;
      left: 54px;
      top: 269px;
      width: 402px;
      height: 122px;
      border-radius: 16px;
      background: #1a1a1a;
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 0 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      backface-visibility: hidden;
      transform-origin: center center;
      will-change: transform, opacity;
    }
    .s2-store-icon {
      width: 60px;
      height: 60px;
      border-radius: 13px;
      background: #2b2b2b;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .s2-card-center {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }
    .s2-store-name {
      font-family: "SuisseIntl", "Inter", sans-serif;
      font-size: 21px;
      font-weight: 500;
      color: #f4f4f4;
      letter-spacing: -0.02em;
      line-height: 1.1;
    }
    .s2-code-pill {
      font-family: "GeistMono", "JetBrains Mono", monospace;
      font-size: 16.5px;
      font-weight: 400;
      color: #d4d4d4;
      letter-spacing: 0.04em;
      padding: 4px 12px;
      border-radius: 7px;
      border: 1px dashed rgba(255, 255, 255, 0.24);
      background: rgba(255, 255, 255, 0.03);
      line-height: 1.25;
    }
    .s2-discount-pill {
      font-family: "SuisseIntl", "Inter", sans-serif;
      font-size: 16px;
      font-weight: 500;
      color: #42b56c;
      background: rgba(34, 197, 94, 0.13);
      padding: 7px 13px;
      border-radius: 999px;
      line-height: 1;
      white-space: nowrap;
      flex-shrink: 0;
      align-self: flex-start;
      margin-top: 23px;
    }
    #s2-wheel-mask {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(
        180deg,
        #0a0a0a 0%,
        rgba(10, 10, 10, 0.35) 5%,
        rgba(10, 10, 10, 0) 14%,
        rgba(10, 10, 10, 0) 86%,
        rgba(10, 10, 10, 0.35) 95%,
        #0a0a0a 100%
      );
      z-index: 30;
    }
  `,
  html: `
    <div id="s2-bg" data-layout-ignore></div>
    <div id="s2-stage" class="clip" data-start="0" data-duration="3.35" data-track-index="0">
      <div id="s2-grid" data-layout-ignore>
        <div class="s2-line-h-top"></div>
        <div class="s2-line-h-bot"></div>
        <div class="s2-line-v"></div>
        <div class="s2-star-top">${cornerStarSvg("#3a3a3a", 18)}</div>
        <div class="s2-star-bot">${cornerStarSvg("#3a3a3a", 18)}</div>
      </div>

      <div id="s2-copy">
        <div class="s2-line">
          <span id="s2-w-3m" data-var-text="s2Stat">3M+</span>
          <span id="s2-w-coupon">coupon</span>
        </div>
        <div class="s2-line">
          <span id="s2-w-codes">codes tracked</span>
        </div>
      </div>

      <div id="s2-wheel-viewport" data-layout-allow-overflow>
        <div id="s2-wheel-drum">${wheelCardsHtml}
        </div>
        <div id="s2-wheel-mask" data-layout-ignore></div>
      </div>
    </div>
  `,
};
