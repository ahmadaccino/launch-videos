import { COLORS, SCENE_BASE_CSS } from "../lib/theme";
import type { SceneCompositionSpec } from "../lib/template";

export const scene5Spec: SceneCompositionSpec = {
  id: "scene-5-plugin",
  filename: "scene-5-plugin.html",
  startSec: 13.85,
  durationSec: 2.4,
  runtimeEntry: "src/scenes/scene5.runtime.ts",
  css: `${SCENE_BASE_CSS}
    #s5-bg {
      position: absolute;
      inset: 0;
      background: ${COLORS.bgOrange};
    }
    #s5-stage {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    #s5-type {
      position: absolute;
      left: 36px;
      top: 12px;
      font-family: "SuisseIntl", "Inter", sans-serif;
      font-size: 170px;
      font-weight: 500;
      letter-spacing: -0.050em;
      line-height: 0.99;
      color: ${COLORS.white};
    }
    #s5-row-1 {
      display: flex;
      align-items: baseline;
      white-space: nowrap;
      will-change: transform, opacity;
    }
    #s5-row-2 {
      display: flex;
      align-items: baseline;
      white-space: nowrap;
      will-change: transform, opacity;
    }
    .s5-word {
      display: inline-block;
      will-change: transform, opacity;
    }
    #s5-w-now { margin-right: 30px; }
    #s5-w-in { margin-right: 30px; opacity: 0; }
    #s5-w-the { opacity: 0; }
    #s5-w-firecrawl { margin-right: 34px; opacity: 0; }
    #s5-w-plugin { opacity: 0; }

    #s5-morph-svg {
      position: absolute;
      inset: 0;
      width: 1280px;
      height: 720px;
      pointer-events: none;
      z-index: 20;
    }
  `,
  html: `
    <div id="s5-bg" data-layout-ignore></div>
    <div id="s5-stage" class="clip" data-start="0" data-duration="2.4" data-track-index="0" data-layout-allow-overflow>
      <div id="s5-type" data-layout-allow-overflow>
        <div id="s5-row-1">
          <span class="s5-word" id="s5-w-now">Now</span>
          <span class="s5-word" id="s5-w-in">in</span>
          <span class="s5-word" id="s5-w-the">the</span>
        </div>
        <div id="s5-row-2">
          <span class="s5-word" id="s5-w-firecrawl" data-var-text="brandName">Firecrawl</span>
          <span class="s5-word" id="s5-w-plugin">plugin</span>
        </div>
      </div>

      <!-- Independent vector period square that pops in and expands to wipe the full 1280x720 frame to white -->
      <svg id="s5-morph-svg" viewBox="0 0 1280 720" fill="none" xmlns="http://www.w3.org/2000/svg" data-layout-ignore>
        <rect id="s5-period-rect" x="1164" y="300" width="0" height="0" fill="#ffffff" />
      </svg>
    </div>
  `,
};
