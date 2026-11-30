import { COLORS, SCENE_BASE_CSS } from "../lib/theme";
import { firecrawlFlameSvg, firecrawlWordmarkSvg } from "../lib/vectors";
import type { SceneCompositionSpec } from "../lib/template";

export const scene6Spec: SceneCompositionSpec = {
  id: "scene-6-outro",
  filename: "scene-6-outro.html",
  startSec: 16.25,
  durationSec: 3.0,
  runtimeEntry: "src/scenes/scene6.runtime.ts",
  css: `${SCENE_BASE_CSS}
    #s6-bg {
      position: absolute;
      inset: 0;
      background: ${COLORS.bgWhite};
    }
    #s6-stage {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    #s6-grid {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .s6-line-h-1 {
      position: absolute;
      left: 0;
      right: 0;
      top: 261px;
      height: 1px;
      background: ${COLORS.gridLight};
    }
    .s6-line-h-2 {
      position: absolute;
      left: 0;
      right: 0;
      top: 459px;
      height: 1px;
      background: ${COLORS.gridLight};
    }
    .s6-line-v-1 {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 344.5px;
      width: 1px;
      background: ${COLORS.gridLight};
    }
    .s6-line-v-2 {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 934.5px;
      width: 1px;
      background: ${COLORS.gridLight};
    }
    .s6-dot {
      position: absolute;
      width: 5px;
      height: 5px;
      background: ${COLORS.orangeText};
    }
    #s6-dot-tl { left: 342.5px; top: 259px; }
    #s6-dot-tr { left: 932.5px; top: 259px; }
    #s6-dot-bl { left: 342.5px; top: 457px; }
    #s6-dot-br { left: 932.5px; top: 457px; }

    #s6-lockup {
      position: absolute;
      left: 405px;
      top: 299px;
      width: 472px;
      height: 110px;
      display: flex;
      align-items: center;
      will-change: transform;
    }
    #s6-flame-wrap {
      width: 82px;
      height: 110px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    #s6-wordmark-wrap {
      margin-left: 30px;
      margin-top: 10px;
      width: 360px;
      height: 68px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
    }
  `,
  html: `
    <div id="s6-bg" data-layout-ignore></div>
    <div id="s6-stage" class="clip" data-start="0" data-duration="3" data-track-index="0">
      <div id="s6-grid" data-layout-ignore>
        <div class="s6-line-h-1"></div>
        <div class="s6-line-h-2"></div>
        <div class="s6-line-v-1"></div>
        <div class="s6-line-v-2"></div>
        <div class="s6-dot" id="s6-dot-tl"></div>
        <div class="s6-dot" id="s6-dot-tr"></div>
        <div class="s6-dot" id="s6-dot-bl"></div>
        <div class="s6-dot" id="s6-dot-br"></div>
      </div>

      <div id="s6-lockup">
        <div id="s6-flame-wrap">
          ${firecrawlFlameSvg({ width: 82, height: 110, fill: "#e6541c", maskId: "s6-flame-mask", pathId: "s6-flame-path" })}
        </div>

        <div id="s6-wordmark-wrap" data-hold>
          ${firecrawlWordmarkSvg(360, 68, "#242424")}
        </div>
      </div>
    </div>
  `,
};
