import { SCENE4_TABLE_ROWS } from "../lib/data";
import { COLORS, SCENE_BASE_CSS } from "../lib/theme";
import { CHAT_ICONS, firecrawlFlameSvg } from "../lib/vectors";
import type { SceneCompositionSpec } from "../lib/template";

const tableRowsHtml = SCENE4_TABLE_ROWS.map(
  (r, i) => `
          <div class="s4-tr s4-stream-line" id="s4-row-${i + 1}">
            <div class="s4-col-code">${r.code}</div>
            <div class="s4-col-disc">${r.discount}</div>
            <div class="s4-col-dates">${r.datesStart} ${CHAT_ICONS.arrowRight} ${r.datesEnd}</div>
            <div class="s4-col-ver">${r.verified}</div>
            <div class="s4-col-src"><span class="s4-dotted">${r.source}</span>${CHAT_ICONS.arrowUpRight}</div>
          </div>`,
).join("");

export const scene4Spec: SceneCompositionSpec = {
  id: "scene-4-chat",
  filename: "scene-4-chat.html",
  startSec: 9.1,
  durationSec: 4.75,
  runtimeEntry: "src/scenes/scene4.runtime.ts",
  css: `${SCENE_BASE_CSS}
    #s4-bg {
      position: absolute;
      inset: 0;
      background: ${COLORS.bgDark};
    }
    #s4-stage {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    #s4-viewport {
      position: absolute;
      left: 0;
      top: 0;
      width: 1280px;
      will-change: transform, filter, opacity;
    }
    #s4-bubble {
      position: absolute;
      left: 562px;
      top: 30px;
      width: 555px;
      min-height: 101px;
      background: ${COLORS.bubbleBg};
      border-radius: 22px;
      padding: 20px 26px;
      color: ${COLORS.bubbleText};
      font-size: 21px;
      font-weight: 400;
      line-height: 1.44;
      letter-spacing: -0.014em;
      opacity: 0;
      will-change: transform, opacity;
    }
    #s4-card {
      position: absolute;
      left: 164px;
      top: 147px;
      width: 951px;
      background: ${COLORS.chatCardBg};
      border: 1px solid ${COLORS.chatCardBorder};
      border-radius: 22px;
      padding: 37px 40px 28px;
      color: ${COLORS.chatText};
      opacity: 0;
      will-change: transform, opacity;
    }
    #s4-worked {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 19px;
      font-weight: 400;
      color: #828282;
      letter-spacing: -0.01em;
      margin-bottom: 24px;
      opacity: 0;
    }
    .s4-tool-row {
      display: flex;
      align-items: center;
      gap: 13px;
      font-size: 19.5px;
      font-weight: 400;
      letter-spacing: -0.012em;
      line-height: 1.35;
      margin-bottom: 18px;
    }
    .s4-tool-icon {
      width: 17px;
      height: 21px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .s4-tool-text {
      color: #8c8c8c;
      background-clip: text;
      -webkit-background-clip: text;
    }
    .s4-p1 {
      margin-top: 23px;
      font-size: 21px;
      line-height: 1.72;
      letter-spacing: -0.015em;
      color: #e6e6e6;
    }
    .s4-p1 strong,
    .s4-p2 strong,
    .s4-bullet strong {
      font-weight: 600;
      color: #ffffff;
    }
    .s4-stream-line {
      display: block;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
    }
    .s4-table {
      margin-top: 28px;
      width: 100%;
      font-size: 17.5px;
      line-height: 1.25;
      letter-spacing: -0.01em;
    }
    .s4-thead {
      display: flex;
      align-items: center;
      padding: 0 0 15px;
      border-bottom: 1px solid #292929;
      color: #f3f3f3;
      font-weight: 600;
    }
    .s4-tr {
      display: flex;
      align-items: center;
      height: 47px;
      border-bottom: 1px solid #242424;
      color: #dfdfdf;
      font-weight: 400;
    }
    .s4-tr:last-child {
      border-bottom: none;
    }
    .s4-col-code { width: 149px; flex-shrink: 0; }
    .s4-col-disc { width: 198px; flex-shrink: 0; }
    .s4-col-dates { width: 276px; flex-shrink: 0; }
    .s4-col-ver { width: 103px; flex-shrink: 0; }
    .s4-col-src { flex: 1 1 auto; }
    .s4-dotted {
      border-bottom: 1px dotted #787878;
      padding-bottom: 2px;
    }
    .s4-p2 {
      margin-top: 24px;
      font-size: 20.5px;
      line-height: 1.7;
      letter-spacing: -0.014em;
      color: #e2e2e2;
    }
    #s4-divider {
      height: 1px;
      background: #242424;
      margin: 25px 0 21px;
      opacity: 0;
    }
    .s4-bullet {
      display: flex;
      align-items: baseline;
      gap: 11px;
      font-size: 18px;
      line-height: 1.72;
      letter-spacing: -0.012em;
      color: #cfcfcf;
      margin-bottom: 7px;
    }
    .s4-bullet-dot {
      width: 4.5px;
      height: 4.5px;
      border-radius: 50%;
      background: #e6541c;
      flex-shrink: 0;
      transform: translateY(-3px);
    }
    #s4-actions {
      display: flex;
      align-items: center;
      gap: 18px;
      margin-top: 20px;
      color: #6b6b6b;
      opacity: 0;
    }
  `,
  html: `
    <div id="s4-bg" data-layout-ignore></div>
    <div id="s4-stage" class="clip" data-start="0" data-duration="4.75" data-track-index="0" data-layout-allow-overflow>
      <div id="s4-viewport">
        <div id="s4-bubble" data-var-text="s4Prompt">What&rsquo;s the best Black Friday code for Nike running shoes this weekend?</div>

        <div id="s4-card">
          <div id="s4-worked">
            <span>Worked for 38s</span>
            ${CHAT_ICONS.chevronDown}
          </div>

          <div class="s4-tool-row" id="s4-tool-row-1">
            <span class="s4-tool-icon">${firecrawlFlameSvg({ width: 15, height: 19, fill: "#e6541c", maskId: "s4-fm-1" })}</span>
            <span class="s4-tool-text" id="s4-tool-1">Querying joinhoney.com via Firecrawl Alexandria: store coupons</span>
          </div>
          <div class="s4-tool-row" id="s4-tool-row-2">
            <span class="s4-tool-icon">${firecrawlFlameSvg({ width: 15, height: 19, fill: "#e6541c", maskId: "s4-fm-2" })}</span>
            <span class="s4-tool-text" id="s4-tool-2">Querying slickdeals.net via Firecrawl Alexandria: search deals</span>
          </div>

          <div class="s4-p1">
            <span class="s4-stream-line" id="s4-p1-l1"><strong>BLACK25 takes 25% off at Nike</strong> and is the best live code for running shoes</span>
            <span class="s4-stream-line" id="s4-p1-l2">through Nov 30, 2026, according to Firecrawl Alexandria&rsquo;s coupon data.</span>
          </div>

          <div class="s4-table">
            <div class="s4-thead s4-stream-line" id="s4-thead">
              <div class="s4-col-code">Code</div>
              <div class="s4-col-disc">Discount</div>
              <div class="s4-col-dates">Starts ${CHAT_ICONS.arrowRight} ends</div>
              <div class="s4-col-ver">Verified</div>
              <div class="s4-col-src">Source</div>
            </div>${tableRowsHtml}
          </div>

          <div class="s4-p2">
            <span class="s4-stream-line" id="s4-p2-l1">All four codes are <strong>live on nike.com</strong> right now and stack with the sale prices</span>
            <span class="s4-stream-line" id="s4-p2-l2">in Black Friday ads &amp; deals from 9 deal sites.</span>
          </div>

          <div id="s4-divider"></div>

          <div class="s4-bullet s4-stream-line" id="s4-b1">
            <span class="s4-bullet-dot"></span>
            <span><strong>Best value:</strong> BLACK25 beats FRIDAY20&rsquo;s $20 off on any order over $80.</span>
          </div>
          <div class="s4-bullet s4-stream-line" id="s4-b2">
            <span class="s4-bullet-dot"></span>
            <span><strong>Live codes:</strong> 3M+ coupon codes tracked, 40,000+ live right now on <span class="s4-dotted">alexandria.firecrawl.dev/...</span></span>
          </div>

          <div id="s4-actions">
            ${CHAT_ICONS.copy}
            ${CHAT_ICONS.thumbsUp}
            ${CHAT_ICONS.thumbsDown}
            ${CHAT_ICONS.share}
          </div>
        </div>
      </div>
    </div>
  `,
};
