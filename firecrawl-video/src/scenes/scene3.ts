import { COLORS, SCENE_BASE_CSS } from "../lib/theme";
import type { SceneCompositionSpec } from "../lib/template";

export const scene3Spec: SceneCompositionSpec = {
  id: "scene-3-stores",
  filename: "scene-3-stores.html",
  startSec: 6.7,
  durationSec: 2.4,
  runtimeEntry: "src/scenes/scene3.runtime.ts",
  css: `${SCENE_BASE_CSS}
    #s3-bg {
      position: absolute;
      inset: 0;
      background: ${COLORS.bgDark};
    }
    #s3-stage {
      position: absolute;
      inset: 0;
    }
    #s3-type {
      position: absolute;
      left: 37px;
      top: 16px;
      font-family: "SuisseIntl", "Inter", sans-serif;
      font-size: 172px;
      font-weight: 500;
      letter-spacing: -0.052em;
      line-height: 0.975;
      color: ${COLORS.white};
      will-change: transform;
    }
    .s3-row {
      display: flex;
      align-items: baseline;
      white-space: nowrap;
    }
    .s3-word {
      display: inline-block;
      will-change: transform, opacity;
    }
    #s3-w-30k {
      color: ${COLORS.orangeText};
      margin-right: 28px;
      opacity: 0;
    }
    #s3-w-stores {
      opacity: 0;
    }
    #s3-w-in {
      margin-right: 24px;
      opacity: 0;
    }
    #s3-w-one {
      margin-right: 24px;
      opacity: 0;
    }
    #s3-w-call {
      opacity: 0;
    }
  `,
  html: `
    <div id="s3-bg" data-layout-ignore></div>
    <div id="s3-stage" class="clip" data-start="0" data-duration="2.4" data-track-index="0">
      <div id="s3-type" data-layout-allow-overflow>
        <div class="s3-row">
          <span class="s3-word" id="s3-w-check">Check</span>
        </div>
        <div class="s3-row">
          <span class="s3-word" id="s3-w-30k" data-var-text="s3Stat">30,000+</span>
          <span class="s3-word" id="s3-w-stores">stores</span>
        </div>
        <div class="s3-row">
          <span class="s3-word" id="s3-w-in">in</span>
          <span class="s3-word" id="s3-w-one">one</span>
          <span class="s3-word" id="s3-w-call">call.</span>
        </div>
      </div>
    </div>
  `,
};
