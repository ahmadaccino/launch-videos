import { SCENE1_PRODUCTS } from "../lib/data";
import { COLORS, SCENE_BASE_CSS } from "../lib/theme";
import { agentIconSvg } from "../lib/vectors";
import type { SceneCompositionSpec } from "../lib/template";

const iconIndices = [1, 2, 3, 4, 5, 6] as const;

const iconsHtml = iconIndices
  .map(
    (idx) =>
      `<span class="s1-agent-icon" id="s1-icon-${idx}" data-icon-idx="${idx}">${agentIconSvg(idx)}</span>`,
  )
  .join("\n          ");

const cardsHtml = SCENE1_PRODUCTS.map((p, i) => {
  const heroClass = p.isHero ? " s1-card-hero" : "";
  return `
      <div class="s1-card${heroClass}" id="s1-card-${i}" data-card-index="${i}" data-base-width="${p.width}" data-is-hero="${p.isHero ? "1" : "0"}">
        <div class="s1-card-well">
          <img class="s1-card-img" src="${p.image}" alt="${p.name}" />
        </div>
        <div class="s1-card-meta">
          <div class="s1-card-name">${p.name}</div>
          <div class="s1-card-price-row">
            <div class="s1-card-prices">
              <span class="s1-card-price">${p.price}</span>
              <span class="s1-card-orig">${p.originalPrice}</span>
            </div>
            <span class="s1-card-badge">${p.discount}</span>
          </div>
        </div>
      </div>`;
}).join("");

export const scene1Spec: SceneCompositionSpec = {
  id: "scene-1-intro",
  filename: "scene-1-intro.html",
  startSec: 0,
  durationSec: 3.35,
  runtimeEntry: "src/scenes/scene1.runtime.ts",
  css: `${SCENE_BASE_CSS}
    #s1-bg {
      position: absolute;
      inset: 0;
      background: ${COLORS.bgDark};
    }
    #s1-stage {
      position: absolute;
      inset: 0;
    }
    #s1-headline {
      position: absolute;
      left: 0;
      right: 0;
      top: 125px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      color: ${COLORS.white};
      font-family: "SuisseIntl", "Inter", sans-serif;
      font-size: 75px;
      font-weight: 500;
      letter-spacing: -0.048em;
      line-height: 1.12;
      will-change: transform;
    }
    .s1-line-1 {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: 0.195em;
      white-space: nowrap;
    }
    .s1-line-2 {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 8px;
      white-space: nowrap;
    }
    .s1-word {
      display: inline-block;
      opacity: 0;
    }
    #s1-w-for {
      margin-right: 17px;
    }
    #s1-w-agents {
      margin-left: 22px;
    }
    #s1-icons-row {
      display: inline-flex;
      align-items: center;
      height: 74px;
    }
    .s1-agent-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 72px;
      height: 72px;
      border-radius: 18px;
      background: #ffffff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.9);
      position: relative;
      opacity: 0;
      flex-shrink: 0;
    }
    .s1-agent-icon + .s1-agent-icon {
      margin-left: -6px;
    }
    #s1-icon-1 { z-index: 6; }
    #s1-icon-2 { z-index: 5; }
    #s1-icon-3 { z-index: 4; }
    #s1-icon-4 { z-index: 3; }
    #s1-icon-5 { z-index: 2; }
    #s1-icon-6 { z-index: 1; }

    #s1-carousel-wrap {
      position: absolute;
      left: 0;
      right: 0;
      top: 340px;
      bottom: 0;
      overflow: hidden;
      opacity: 0;
    }
    #s1-carousel-track {
      position: absolute;
      left: 0;
      top: 0;
      width: 1280px;
      height: 380px;
    }
    .s1-card {
      position: absolute;
      bottom: 43px;
      left: 0;
      height: 172px;
      border-radius: 14px;
      background: #131313;
      border: 1px solid rgba(255, 255, 255, 0.05);
      padding: 7px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      transform-origin: center bottom;
      will-change: transform;
    }
    .s1-card-well {
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      border-radius: 9px;
      background: #1c1c1c;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 0;
    }
    .s1-card-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .s1-card-meta {
      padding: 7px 3px 1px;
      flex-shrink: 0;
    }
    .s1-card-name {
      font-size: 11px;
      font-weight: 500;
      color: #ededed;
      letter-spacing: -0.015em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.25;
    }
    .s1-card-price-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 3px;
    }
    .s1-card-prices {
      display: flex;
      align-items: baseline;
      gap: 5px;
    }
    .s1-card-price {
      font-size: 15.5px;
      font-weight: 500;
      color: #ffffff;
      letter-spacing: -0.025em;
      line-height: 1.1;
    }
    .s1-card-orig {
      font-size: 10px;
      font-weight: 400;
      color: #6b6b6b;
      text-decoration: line-through;
      letter-spacing: -0.01em;
    }
    .s1-card-badge {
      font-size: 9.5px;
      font-weight: 500;
      color: #4ade80;
      background: rgba(34, 197, 94, 0.14);
      padding: 2px 5.5px;
      border-radius: 999px;
      line-height: 1.2;
      flex-shrink: 0;
    }
    .s1-card-hero .s1-card-well {
      background: #272727;
    }
    #s1-carousel-vignette {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(
        90deg,
        #0a0a0a 0%,
        rgba(10, 10, 10, 0.35) 3.5%,
        rgba(10, 10, 10, 0) 9%,
        rgba(10, 10, 10, 0) 91%,
        rgba(10, 10, 10, 0.35) 96.5%,
        #0a0a0a 100%
      );
      z-index: 20;
    }
  `,
  html: `
    <div id="s1-bg" data-layout-ignore></div>
    <div id="s1-stage" class="clip" data-start="0" data-duration="3.35" data-track-index="0">
      <div id="s1-headline">
        <div class="s1-line-1">
          <span class="s1-word" id="s1-w-introducing" data-var-text="s1Word1">Introducing</span>
          <span class="s1-word" id="s1-w-black">Black</span>
          <span class="s1-word" id="s1-w-friday">Friday</span>
          <span class="s1-word" id="s1-w-deals">deals</span>
        </div>
        <div class="s1-line-2">
          <span class="s1-word" id="s1-w-for">for</span>
          <span id="s1-icons-row">
          ${iconsHtml}
          </span>
          <span class="s1-word" id="s1-w-agents">agents</span>
        </div>
      </div>

      <div id="s1-carousel-wrap" data-layout-allow-overflow>
        <div id="s1-carousel-track">${cardsHtml}
        </div>
        <div id="s1-carousel-vignette" data-layout-ignore></div>
      </div>
    </div>
  `,
};
