/**
 * Scene 2 — Text Your Customers & Quote Thread (f291–f385, 9.700s–12.833s, local f0–f94)
 *
 * Frame table (global / local 30fps frames):
 *  291–300 (0–9)   Hard cut! Bot does 2.5D turn from side-profile (f293) to front-right;
 *                  "Text" (292) "your" (295) "customers" (298); green speech bubble pops in (295–299)
 *  300–318 (9–27)  Three animated white typing dots pulse then vanish one by one (308–317)
 *  319–324 (28–33) Bubble smoothly expands to show "Hi" (319) -> "Hi Gonzalo!" (323)
 *  325     (34)    Hard cut to expanded messaging canvas! Small bot top-left, green bubble stretches right
 *  325–336 (34–45) Bubble reveals "Hi" -> "Hi Gonzalo!" -> "Hi Gonzalo! Here's your quote:" while rising
 *  333–345 (42–54) Quote Preview Card ($1,000.00 / Project Quote / startaproject.com) fades & settles below
 *  349–362 (58–71) Black customer reply bubble pops in bottom-right with typing dots (•••)
 *  362–375 (71–84) Black bubble expands leftward revealing "Thanks, that was fast!"
 *  376–384 (85–93) Whole message stack drifts/accelerates upward into f385 cut
 */
import { COLORS } from "../lib/colors";
import { clamp, ease, FPS, kf, lerp, seg } from "../lib/easings";
import { bindSceneTimeline, fmt, roundedRectPath, setAttrs, svgEl } from "../lib/svg";
import { GrokBotRig } from "../lib/vectors/grokbot";
import { createChainLinkSvg } from "../lib/vectors/macos";

const START_GLOBAL = 291;
const DURATION_FRAMES = 94; // f291..f385 (frame 290 is last iPhone frame, frame 291 starts Scene 2!)
const DURATION_SEC = DURATION_FRAMES / FPS;

function initScene2(): void {
  const stage = document.getElementById("scene2-svg") as unknown as SVGSVGElement | null;
  if (!stage) return;

  const defs = svgEl("defs");

  // Dark navy -> emerald gradient for Quote Card preview top
  const cardBgGrad = svgEl("linearGradient", { id: "s2-card-bg", x1: "0%", y1: "40%", x2: "100%", y2: "15%" }, [
    svgEl("stop", { offset: "0%", "stop-color": "#0A172A" }),
    svgEl("stop", { offset: "45%", "stop-color": "#093230" }),
    svgEl("stop", { offset: "100%", "stop-color": "#0D6E48" }),
  ]);
  const cardClip = svgEl("clipPath", { id: "s2-card-clip" }, [
    svgEl("rect", { x: 0, y: 0, width: 740, height: 422, rx: 24 }),
  ]);
  const topBubClipRect = svgEl("rect", { x: 0, y: 0, width: 740, height: 112, rx: 56 });
  const topBubClip = svgEl("clipPath", { id: "s2-topbub-clip" }, [topBubClipRect]);
  const replyClipRect = svgEl("rect", { x: 0, y: 0, width: 560, height: 103, rx: 51 });
  const replyClip = svgEl("clipPath", { id: "s2-reply-clip" }, [replyClipRect]);

  defs.append(cardBgGrad, cardClip, topBubClip, replyClip);
  stage.appendChild(defs);

  // Light background (#F7F9FD)
  stage.appendChild(svgEl("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: COLORS.bgLight }));

  // =========================================================================
  // PART A: "Text your customers" + Bot 2.5D Turn + Typing Bubble (f291–f324)
  // =========================================================================
  const partA = svgEl("g", { id: "s2-part-a" });

  // Headline: measured f305 x=[528..1390] (center 959), baseline 343, fontSize 94
  const makeSpan = (text: string): SVGTSpanElement => {
    const sp = svgEl("tspan", { opacity: 0 });
    sp.textContent = text;
    return sp;
  };
  const headlineA = svgEl("text", {
    x: 959,
    y: 343,
    fill: COLORS.black,
    "font-family": "Inter, sans-serif",
    "font-size": 94,
    "font-weight": 560,
    "letter-spacing": "-0.04em",
    "text-anchor": "middle",
  });
  const wText = makeSpan("Text");
  const wYour = makeSpan(" your");
  const wCust = makeSpan(" customers");
  headlineA.append(wText, wYour, wCust);
  partA.append(headlineA);

  // Bot A (2.5D head turn)
  const botA = new GrokBotRig(partA, "s2-bot-a");

  // Speech bubble A (green, bottom-left corner sharper like iMessage/WhatsApp)
  const bubAGroup = svgEl("g", { id: "s2-bub-a" });
  const bubAPath = svgEl("path", { fill: COLORS.green });
  const bubADots: SVGCircleElement[] = [0, 1, 2].map((i) =>
    svgEl("circle", { cx: 0, cy: 0, r: 14, fill: COLORS.white, opacity: 1 }),
  );
  const bubAText = svgEl("text", {
    x: 0,
    y: 0,
    fill: COLORS.white,
    "font-family": "Inter, sans-serif",
    "font-size": 52,
    "font-weight": 500,
    "letter-spacing": "-0.02em",
    opacity: 0,
  });
  bubAGroup.append(bubAPath, ...bubADots, bubAText);
  partA.appendChild(bubAGroup);
  stage.appendChild(partA);

  // =========================================================================
  // PART B: Expanded Messaging Thread + Quote Card + Black Reply (f325–f384)
  // =========================================================================
  const partB = svgEl("g", { id: "s2-part-b", opacity: 0 });
  const threadStack = svgEl("g", { id: "s2-thread-stack" });

  // Small bot avatar on left of top green bubble (f374 measured circle: x=304..433 -> cx=369, r=66)
  const botB = new GrokBotRig(threadStack, "s2-bot-b");

  // Top green bubble: measured f374 x=[484..1224] (w=740, h=110), top y=0 in local threadStack coords
  const topBubGroup = svgEl("g", { id: "s2-top-bub", transform: "translate(484 0)" });
  const topBubBg = svgEl("path", { fill: COLORS.green });
  const topBubTextWrap = svgEl("g", { "clip-path": "url(#s2-topbub-clip)" });
  const topBubText = svgEl("text", {
    x: 48,
    y: 72,
    fill: COLORS.white,
    "font-family": "Inter, sans-serif",
    "font-size": 46,
    "font-weight": 480,
    "letter-spacing": "-0.02em",
  });
  topBubText.textContent = "Hi Gonzalo! Here's your quote:";
  topBubTextWrap.appendChild(topBubText);
  topBubGroup.append(topBubBg, topBubTextWrap);

  // Quote Preview Card: measured f374 x=[484..1224] (w=740), y=[128..550] (h=422) relative to topBub y=160
  const quoteCardGroup = svgEl("g", {
    id: "s2-quote-card",
    transform: "translate(484 126)",
    opacity: 0,
  });
  const cardInner = svgEl("g", { "clip-path": "url(#s2-card-clip)" });
  // Dark emerald-navy top panel
  cardInner.appendChild(svgEl("rect", { x: 0, y: 0, width: 740, height: 294, fill: "url(#s2-card-bg)" }));
  // White document preview inside card (inset left=70, top=68, w=592, h=226)
  cardInner.appendChild(
    svgEl("rect", { x: 68, y: 68, width: 592, height: 236, rx: 12, fill: COLORS.white }),
  );
  // Subtle light grey eyebrow bar above $1,000.00
  cardInner.appendChild(
    svgEl("rect", { x: 106, y: 106, width: 62, height: 9, rx: 4.5, fill: "#E5E7EB" }),
  );
  // "$1,000.00" figure
  const amtText = svgEl("text", {
    x: 104,
    y: 175,
    fill: COLORS.quoteAmountInk,
    "font-family": "Inter, sans-serif",
    "font-size": 64,
    "font-weight": 540,
    "letter-spacing": "-0.03em",
  });
  amtText.textContent = "$1,000.00";
  cardInner.appendChild(amtText);

  // Two subtle skeleton boxes below $1,000.00 matching quote_card_f374.png
  const makeSkeletonBox = (bx: number): SVGGElement => {
    const g = svgEl("g", { transform: `translate(${bx} 206)` });
    g.append(
      svgEl("rect", {
        x: 0,
        y: 0,
        width: 266,
        height: 82,
        rx: 8,
        fill: "#FFFFFF",
        stroke: "#ECEEF2",
        "stroke-width": 1.6,
      }),
      svgEl("rect", { x: 12, y: 12, width: 38, height: 7, rx: 3.5, fill: "#E5E7EB" }),
      svgEl("rect", { x: 12, y: 28, width: 152, height: 8, rx: 4, fill: "#EAECEF" }),
      svgEl("rect", { x: 12, y: 44, width: 172, height: 8, rx: 4, fill: "#F1F3F5" }),
      svgEl("rect", { x: 12, y: 60, width: 140, height: 8, rx: 4, fill: "#F1F3F5" }),
    );
    return g;
  };
  cardInner.append(makeSkeletonBox(88), makeSkeletonBox(374));

  // Green bottom footer bar (y=292..422, h=130)
  cardInner.appendChild(svgEl("rect", { x: 0, y: 292, width: 740, height: 130, fill: COLORS.green }));
  const pqTitle = svgEl("text", {
    x: 48,
    y: 353,
    fill: COLORS.white,
    "font-family": "Inter, sans-serif",
    "font-size": 34,
    "font-weight": 520,
    "letter-spacing": "-0.02em",
  });
  pqTitle.textContent = "Project Quote";
  const pqUrl = svgEl("text", {
    x: 48,
    y: 388,
    fill: COLORS.quoteSubtleLink,
    "font-family": "Inter, sans-serif",
    "font-size": 21,
    "font-weight": 450,
  });
  pqUrl.textContent = "startaproject.com";
  const linkIconWrap = svgEl("g", { transform: "translate(630 330)" });
  const linkSvg = createChainLinkSvg(56, "#FFFFFF");
  // Move SVG children into <g> cleanly
  while (linkSvg.firstChild) linkIconWrap.appendChild(linkSvg.firstChild);
  cardInner.append(pqTitle, pqUrl, linkIconWrap);
  quoteCardGroup.appendChild(cardInner);

  // Bottom-right black customer reply bubble: right edge fixed at x=1648, y=624 in threadStack coords (160+624=784 at f374!)
  const replyGroup = svgEl("g", { id: "s2-reply-bub", opacity: 0 });
  const replyPath = svgEl("path", { fill: COLORS.black });
  const replyDots: SVGCircleElement[] = [0, 1, 2].map(() =>
    svgEl("circle", { cx: 0, cy: 51.5, r: 9.5, fill: COLORS.white, opacity: 0 }),
  );
  const replyTextWrap = svgEl("g", { "clip-path": "url(#s2-reply-clip)" });
  const replyText = svgEl("text", {
    x: 1602,
    y: 67,
    fill: COLORS.white,
    "font-family": "Inter, sans-serif",
    "font-size": 46,
    "font-weight": 480,
    "letter-spacing": "-0.02em",
    "text-anchor": "end",
    opacity: 0,
  });
  replyText.textContent = "Thanks, that was fast!";
  replyTextWrap.appendChild(replyText);
  replyGroup.append(replyPath, ...replyDots, replyTextWrap);

  threadStack.append(botB.root, topBubGroup, quoteCardGroup, replyGroup);
  partB.appendChild(threadStack);
  stage.appendChild(partB);

  function renderFrame(localF: number): void {
    const f = START_GLOBAL + localF;

    if (f < 324.5) {
      // ---- PART A: "Text your customers" ----
      partA.setAttribute("opacity", "1");
      partB.setAttribute("opacity", "0");

      wText.setAttribute("opacity", f >= 292 ? "1" : "0");
      wYour.setAttribute("opacity", f >= 295 ? "1" : "0");
      wCust.setAttribute("opacity", f >= 298 ? "1" : "0");

      // Subtle vertical slide up of headline on f320-324
      const headLift = seg(f, 319, 324, 0, -56, ease.inQuad);
      headlineA.setAttribute("transform", `translate(0 ${fmt(headLift)})`);

      // Bot 2.5D head turn: f291 faces side-left profile -> turns smoothly to face front-right by f299!
      // Remember in GrokBotRig: yaw = +PI/2 puts left earcup dead center in front of black circle (matching f293!)
      const yaw = kf(f, [
        { f: 291, v: 1.95 },
        { f: 293, v: 1.56, ease: ease.linear },
        { f: 296, v: 0.85, ease: ease.outCubic },
        { f: 299, v: 0.36, ease: ease.outCubic },
        { f: 318, v: 0.36 },
        { f: 324, v: 0.42, ease: ease.inOutQuad },
      ]);
      const bx = kf(f, [
        { f: 291, v: 780 },
        { f: 299, v: 778, ease: ease.outQuad },
        { f: 318, v: 778 },
        { f: 324, v: 830, ease: ease.inOutQuad },
      ]);
      const by = kf(f, [
        { f: 291, v: 845 },
        { f: 299, v: 775, ease: ease.outCubic },
        { f: 318, v: 745, ease: ease.linear },
        { f: 324, v: 690, ease: ease.inOutQuad },
      ]);
      const br = kf(f, [
        { f: 291, v: 132 },
        { f: 318, v: 132 },
        { f: 324, v: 108, ease: ease.inQuad },
      ]);

      // Blink around f311
      const blinkDist = Math.abs(f - 311);
      const eyeOpen = blinkDist < 2.2 ? lerp(0.12, 1, ease.inOutQuad(blinkDist / 2.2)) : 1;

      botA.update({
        x: bx,
        y: by,
        radius: br,
        yaw,
        pitch: -0.06,
        eyeOpen,
        eyeHeightScale: 0.94,
        headphones: { visible: true, attached: true, wrapProgress: 1 },
      });

      // Green speech bubble pops in f295-f300, typing dots fade out f308-317, expands for "Hi" / "Hi Gonzalo!" f319-324
      const pop = seg(f, 295, 300, 0, 1, ease.outBackSoft);
      if (pop > 0.01) {
        const bw = kf(f, [
          { f: 295, v: 50 },
          { f: 300, v: 312, ease: ease.outBackSoft },
          { f: 318, v: 312 },
          { f: 322, v: 312 },
          { f: 324, v: 425, ease: ease.outCubic },
        ]);
        const bh = kf(f, [
          { f: 295, v: 40 },
          { f: 300, v: 172, ease: ease.outBackSoft },
          { f: 318, v: 172 },
          { f: 324, v: 134, ease: ease.outCubic },
        ]);
        const bubX = kf(f, [
          { f: 295, v: 970 },
          { f: 300, v: 1010, ease: ease.outCubic },
          { f: 318, v: 1010 },
          { f: 324, v: 1005, ease: ease.inOutQuad },
        ]);
        const bubY = kf(f, [
          { f: 295, v: 800 },
          { f: 300, v: 690, ease: ease.outCubic },
          { f: 318, v: 660, ease: ease.linear },
          { f: 324, v: 615, ease: ease.inOutQuad },
        ]);
        const tilt = kf(f, [
          { f: 295, v: 14 },
          { f: 300, v: -2.5, ease: ease.outCubic },
          { f: 308, v: 0, ease: ease.outQuad },
        ]);

        bubAGroup.setAttribute("opacity", "1");
        bubAGroup.setAttribute("transform", `translate(${fmt(bubX)} ${fmt(bubY)}) rotate(${fmt(tilt)})`);
        const rad = bh / 2;
        bubAPath.setAttribute("d", roundedRectPath(0, 0, bw, bh, rad, rad, rad, 12));

        // 3 typing dots: pulse gently f300-308, vanish right-to-left f308-317
        const dotBaseX = bw / 2;
        const dotY = bh / 2;
        for (let i = 0; i < 3; i++) {
          const dot = bubADots[i]!;
          const vanishStart = 314 - i * 3; // dot 2 vanishes at 308, dot 1 at 311, dot 0 at 314
          const vanish = 1 - seg(f, vanishStart, vanishStart + 2.5, 0, 1, ease.inQuad);
          const wave = 0.72 + 0.28 * Math.sin((f - 299) * 0.45 - i * 1.1);
          const op = pop * vanish * (f < 308 ? wave : 1);
          setAttrs(dot, {
            cx: fmt(dotBaseX + (i - 1) * 46),
            cy: fmt(dotY),
            r: fmt(14.5 * Math.min(1, pop) * vanish),
            opacity: fmt(op),
          });
        }

        // "Hi" (f319-322) -> "Hi Gonzalo!" (f323-324)
        if (f >= 319) {
          bubAText.textContent = f >= 323 ? "Hi Gonzalo!" : "Hi";
          setAttrs(bubAText, {
            x: 42,
            y: fmt(bh / 2 + 18),
            opacity: fmt(seg(f, 319, 320.5, 0, 1, ease.outQuad)),
          });
        } else {
          bubAText.setAttribute("opacity", "0");
        }
      } else {
        bubAGroup.setAttribute("opacity", "0");
      }
      return;
    }

    // ---- PART B: Expanded Quote Messaging Thread (f325–f384) ----
    partA.setAttribute("opacity", "0");
    partB.setAttribute("opacity", "1");

    // Vertical drift of entire threadStack (exact measured topBub y: f325=406..f347=255, f349=244, f351=221, f353=204..f374=160..f384=101)
    const stackY = kf(f, [
      { f: 325, v: 406 },
      { f: 327, v: 351, ease: ease.linear },
      { f: 329, v: 319, ease: ease.linear },
      { f: 331, v: 297, ease: ease.linear },
      { f: 333, v: 283, ease: ease.linear },
      { f: 335, v: 273, ease: ease.linear },
      { f: 339, v: 263, ease: ease.linear },
      { f: 345, v: 259, ease: ease.linear },
      { f: 347, v: 255, ease: ease.linear },
      { f: 349, v: 244, ease: ease.linear },
      { f: 351, v: 221, ease: ease.linear },
      { f: 353, v: 204, ease: ease.linear },
      { f: 355, v: 194, ease: ease.linear },
      { f: 359, v: 182, ease: ease.linear },
      { f: 365, v: 174, ease: ease.linear },
      { f: 375, v: 161, ease: ease.linear },
      { f: 379, v: 150, ease: ease.linear },
      { f: 381, v: 139, ease: ease.linear },
      { f: 384, v: 101, ease: ease.inQuad },
    ]);
    threadStack.setAttribute("transform", `translate(0 ${fmt(stackY)})`);

    // Small Grok Bot avatar on top-left (x=369, y=82 relative to topBub y=0 -> y=242 at f374)
    const botBOpen = Math.abs(f - 356) < 2.0 ? lerp(0.12, 1, Math.abs(f - 356) / 2.0) : 1;
    botB.update({
      x: 369,
      y: 86,
      radius: 66,
      yaw: 0.36,
      pitch: seg(f, 348, 360, -0.05, 0.22, ease.inOutQuad),
      eyeOpen: botBOpen,
      eyeHeightScale: 0.94,
      headphones: { visible: true, attached: true, wrapProgress: 1 },
    });

    // Top green bubble width stretches rightwards: f325=460 -> f334=740
    const topW = kf(f, [
      { f: 325, v: 470 },
      { f: 331, v: 675, ease: ease.outCubic },
      { f: 337, v: 740, ease: ease.outQuad },
    ]);
    const topH = 110;
    topBubBg.setAttribute("d", roundedRectPath(0, 0, topW, topH, 55, 55, 55, 10));
    setAttrs(topBubClipRect, { width: fmt(topW), height: topH });

    // Word-by-word text inside top green bubble matching trans_text_quote.jpg
    if (f < 328) topBubText.textContent = "Hi";
    else if (f < 330) topBubText.textContent = "Hi Gonzalo!";
    else if (f < 332) topBubText.textContent = "Hi Gonzalo! Here's";
    else if (f < 334) topBubText.textContent = "Hi Gonzalo! Here's your";
    else topBubText.textContent = "Hi Gonzalo! Here's your quote:";

    // Quote card fades & rises gently into place (f332–f343, lands at exact measured y=126!)
    const cardOp = seg(f, 332, 343, 0, 1, ease.outQuad);
    const cardDy = seg(f, 332, 343, 38, 0, ease.outCubic);
    quoteCardGroup.setAttribute("opacity", fmt(cardOp));
    quoteCardGroup.setAttribute("transform", `translate(484 ${fmt(126 + cardDy)})`);

    // Black customer reply bubble (f349–f384): solid black crisp pop-in right at f348.5!
    if (f >= 348.2) {
      const replyOp = seg(f, 348.2, 349.0, 0, 1, ease.outQuad);
      const replyW = kf(f, [
        { f: 348.2, v: 145 },
        { f: 349, v: 168, ease: ease.outQuad },
        { f: 353, v: 180, ease: ease.outCubic },
        { f: 361.5, v: 186, ease: ease.linear },
        { f: 365, v: 384, ease: ease.outCubic },
        { f: 370, v: 525, ease: ease.outCubic },
        { f: 376, v: 560, ease: ease.outQuad },
      ]);
      const replyH = 103;
      const rx0 = 1648 - replyW;
      const replyY = 624 + seg(f, 348.2, 353, 24, 0, ease.outCubic);

      replyGroup.setAttribute("opacity", fmt(clamp(replyOp, 0, 1)));
      replyGroup.setAttribute("transform", `translate(0 ${fmt(replyY)})`);
      replyPath.setAttribute("d", roundedRectPath(rx0, 0, replyW, replyH, 51.5, 51.5, 8, 51.5));
      setAttrs(replyClipRect, { x: fmt(rx0), y: 0, width: fmt(replyW), height: replyH });

      // Typing dots f349-f362
      const dotsVisible = f < 363;
      for (let i = 0; i < 3; i++) {
        const dot = replyDots[i]!;
        if (!dotsVisible) {
          dot.setAttribute("opacity", "0");
          continue;
        }
        const dotFade = 1 - seg(f, 359.5 + (2 - i) * 0.9, 361 + (2 - i) * 0.9, 0, 1, ease.inQuad);
        const pulse = 0.65 + 0.35 * Math.sin((f - 349) * 0.55 - i * 1.1);
        setAttrs(dot, {
          cx: fmt(1648 - 93 + (i - 1) * 32),
          cy: 51.5,
          r: fmt(9 * dotFade),
          opacity: fmt(dotFade * pulse),
        });
      }

      // Text reveals right-to-left naturally via right-aligned text clipped by expanding left edge of bubble!
      const txtOp = seg(f, 362.5, 364, 0, 1, ease.outQuad);
      replyText.setAttribute("opacity", fmt(txtOp));
    } else {
      replyGroup.setAttribute("opacity", "0");
    }
  }

  bindSceneTimeline("scene2-texting", DURATION_SEC, FPS, (localFrame) => {
    renderFrame(localFrame);
  });
}

initScene2();
