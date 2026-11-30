/**
 * Scene 4 — Dark Emerald End Card (f475–f607, 15.833s–20.233s, local f0–f132)
 *
 * Frame table (global / local 30fps frames):
 *  475–486 (0–11)   Hard cut to dark emerald glowing dot-grid stage!
 *                   Yellow Allo squircle scales up from 186px -> 250px at center (960, 540)
 *  492–506 (17–31)  Allo icon shrinks slightly (250 -> 206px) & slides left (cx 964 -> 740);
 *                   geometric vector letters "a", "l", "l", "o" stagger-reveal out to the right
 *  506–521 (31–46)  Clean hold on [Allo icon] allo with gentle ambient glow drift
 *  521–529 (46–54)  Allo lockup shrinks down cleanly; at f528 icon exits & "Connect" pops left of "allo"
 *  530–538 (55–63)  "Connect Allo" (530) -> "to" (532) -> "Grok" (534) -> "Bot" (536)
 *  540–564 (65–89)  White dot pops between "to" and "Grok Bot" (540), expands into white Grok Bot circle,
 *                   parting text smoothly left/right; green headphones wrap on & head turns 2.5D to front-right
 *  564–606 (89–131) Confident hold on "Connect Allo to [Grok Bot] Grok Bot" with expressive blink & subtle push-in
 */
import { COLORS } from "../lib/colors";
import { clamp, ease, FPS, kf, lerp, seg } from "../lib/easings";
import { bindSceneTimeline, fmt, setAttrs, svgEl } from "../lib/svg";
import { createAlloAppIcon, createAlloWordmark } from "../lib/vectors/allo";
import { GrokBotRig } from "../lib/vectors/grokbot";

const START_GLOBAL = 475;
const DURATION_FRAMES = 132; // f475..f607
const DURATION_SEC = DURATION_FRAMES / FPS;

function initScene4(): void {
  const stage = document.getElementById("scene4-svg") as unknown as SVGSVGElement | null;
  if (!stage) return;

  const defs = svgEl("defs");

  // Exact emerald lighting calibrated directly to measured 4x4 cell RGB matrix of f580:
  //   c0 (left column): r0=(3.5,27,17), r1=(4.4,38,24), r2=(6.5,54,34), r3=(7,61,39)
  //   c3 (right col):   r0=(3.3,27,18), r1=(2.7,20,13), r2=(2.4,13,7),  r3=(1.8,7.6,4.5)
  //   center/mid:       (2.5, 15, 9) -> dark bottom-right (1.7, 7, 4.5)
  const glowLeft = svgEl("radialGradient", { id: "s4-glow-bl", cx: "4%", cy: "78%", r: "62%", fx: "0%", fy: "86%" }, [
    svgEl("stop", { offset: "0%", "stop-color": "#0A6440", "stop-opacity": "1" }),
    svgEl("stop", { offset: "32%", "stop-color": "#074B30", "stop-opacity": "0.90" }),
    svgEl("stop", { offset: "60%", "stop-color": "#042A1B", "stop-opacity": "0.54" }),
    svgEl("stop", { offset: "100%", "stop-color": "#010A05", "stop-opacity": "0" }),
  ]);

  const glowTL = svgEl("radialGradient", { id: "s4-glow-tl", cx: "2%", cy: "18%", r: "42%" }, [
    svgEl("stop", { offset: "0%", "stop-color": "#053322", "stop-opacity": "0.85" }),
    svgEl("stop", { offset: "55%", "stop-color": "#031D13", "stop-opacity": "0.42" }),
    svgEl("stop", { offset: "100%", "stop-color": "#010A05", "stop-opacity": "0" }),
  ]);

  const glowTR = svgEl("radialGradient", { id: "s4-glow-tr", cx: "95%", cy: "8%", r: "46%" }, [
    svgEl("stop", { offset: "0%", "stop-color": "#053626", "stop-opacity": "0.92" }),
    svgEl("stop", { offset: "48%", "stop-color": "#031E14", "stop-opacity": "0.50" }),
    svgEl("stop", { offset: "100%", "stop-color": "#010A05", "stop-opacity": "0" }),
  ]);

  // Exact measured 10.00px x 10.00px micro-dot grid at exact sub-pixel phase (cx=9.2, cy=9.6)!
  // Placed inside the zooming stage camera so it scales identically (1.000x -> 1.031x @ f580 -> 1.040x @ f605)!
  const dotPattern = svgEl(
    "pattern",
    { id: "s4-dot-grid", width: 10, height: 10, patternUnits: "userSpaceOnUse" },
    [svgEl("circle", { cx: 9.2, cy: 9.6, r: 1.15, fill: "#3FD892", opacity: "0.14" })],
  );

  defs.append(glowLeft, glowTR, glowTL, dotPattern);
  stage.appendChild(defs);

  // ---- UNIFIED CAMERA STAGE (zooms 1.000 -> 1.040 around center 960,540 during f540-606!) ----
  stage.appendChild(svgEl("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: "#020E08" }));
  const endCamera = svgEl("g", { id: "s4-camera" });

  // ---- LAYER 0: DARK EMERALD ANIMATED GLOW + DOT GRID ----
  const glowLayer = svgEl("g", { id: "s4-glows" }, [
    svgEl("rect", { x: -160, y: -160, width: 2240, height: 1400, fill: "url(#s4-glow-bl)" }),
    svgEl("rect", { x: -160, y: -160, width: 2240, height: 1400, fill: "url(#s4-glow-tr)" }),
    svgEl("rect", { x: -160, y: -160, width: 2240, height: 1400, fill: "url(#s4-glow-tl)" }),
  ]);
  const gridRect = svgEl("rect", { x: -160, y: -160, width: 2240, height: 1400, fill: "url(#s4-dot-grid)" });
  endCamera.append(glowLayer, gridRect);

  // ---- LAYER 1: ALLO ICON + EXACT VECTOR "allo" WORDMARK (f475–f529) ----
  const alloLockup = svgEl("g", { id: "s4-allo-lockup" });
  const alloIcon = createAlloAppIcon(defs, "s4-allo");
  const alloWord = createAlloWordmark();
  // Measured at f514: icon cx=740, cy=542, size=206; wordmark starts at x=885, y=454 (total 373x174)
  alloWord.group.setAttribute("transform", "translate(885 454)");
  alloLockup.append(alloWord.group, alloIcon);
  endCamera.appendChild(alloLockup);

  // ---- LAYER 2: "Connect Allo to [Grok Bot] Grok Bot" (f528–f606) ----
  // Measured at f580:
  //   'C' cap height = 68px (y=526..593) -> font-size 96px, baseline 593, weight 530, letter-spacing -0.025em
  //   "Connect Allo to" x=[272..938], white bot cx=1108 cy=552 r=93, "Grok Bot" x=[1244..1624]
  const connectStage = svgEl("g", { id: "s4-connect-stage", opacity: 0 });
  const makeSpan = (text: string): SVGTSpanElement => {
    const sp = svgEl("tspan", { opacity: 0 });
    sp.textContent = text;
    return sp;
  };
  const makeTextBlock = (anchor: "start" | "end"): SVGTextElement =>
    svgEl("text", {
      x: 0,
      y: 593,
      fill: COLORS.white,
      "font-family": "Inter, sans-serif",
      "font-size": 99,
      "font-weight": 530,
      "letter-spacing": "-0.02em",
      "text-anchor": anchor,
    });

  // Left block anchored on its RIGHT edge so "Connect Allo to" keeps exact Inter word spacing!
  const leftBlock = svgEl("g", { id: "s4-left-block" });
  const leftLine = makeTextBlock("end");
  const cConnect = makeSpan("Connect");
  const cAllo = makeSpan(" Allo");
  const cTo = makeSpan(" to");
  leftLine.append(cConnect, cAllo, cTo);
  leftBlock.appendChild(leftLine);

  // Right block anchored on its LEFT edge so "Grok Bot" keeps exact Inter word spacing!
  const rightBlock = svgEl("g", { id: "s4-right-block" });
  const rightLine = makeTextBlock("start");
  const cGrok = makeSpan("Grok");
  const cBot = makeSpan(" Bot");
  rightLine.append(cGrok, cBot);
  rightBlock.appendChild(rightLine);

  // White inverted Grok Bot with green headphones between "to" and "Grok Bot"
  const endBot = new GrokBotRig(connectStage, "s4-end-bot");

  connectStage.append(leftBlock, rightBlock);
  endCamera.appendChild(connectStage);

  // Brief transition bridge at f528 ("Connect" + bold "allo") matching trans_endcard.jpg f528!
  const bridgeConnect = svgEl("text", {
    x: 450,
    y: 593,
    fill: COLORS.white,
    "font-family": "Inter, sans-serif",
    "font-size": 96,
    "font-weight": 530,
    "letter-spacing": "-0.025em",
    opacity: 0,
  });
  bridgeConnect.textContent = "Connect";
  endCamera.appendChild(bridgeConnect);
  stage.appendChild(endCamera);

  function renderFrame(localF: number): void {
    const f = START_GLOBAL + localF;

    // Exact measured stage camera push-in (from dot grid period measurements!):
    //   f475-538: 1.0000x -> f550: 1.0046x -> f580: 1.0308x -> f605: 1.0396x
    const camScale = kf(f, [
      { f: 475, v: 1.0 },
      { f: 538, v: 1.0 },
      { f: 550, v: 1.0046, ease: ease.inQuad },
      { f: 580, v: 1.0308, ease: ease.inOutQuad },
      { f: 605, v: 1.0396, ease: ease.outQuad },
    ]);
    endCamera.setAttribute(
      "transform",
      `translate(960 540) scale(${fmt(camScale)}) translate(-960 -540)`,
    );

    // Subtle organic ambient emerald glow drift across the entire endcard
    const glowDx = Math.sin(localF * 0.032) * 32;
    const glowDy = Math.cos(localF * 0.026) * 20;
    glowLayer.setAttribute("transform", `translate(${fmt(glowDx)} ${fmt(glowDy)})`);

    // =========================================================================
    // PHASE 1: ALLO ICON & WORDMARK (f475–f529)
    // =========================================================================
    if (f < 529.5) {
      alloLockup.setAttribute("opacity", "1");

      // Allo icon size (diameter) measured: f475=186 -> f485=250 -> f496=210 -> f510=206 -> f520=202 -> f526=150
      const iconSize = kf(f, [
        { f: 475, v: 186 },
        { f: 485, v: 250, ease: ease.outCubic },
        { f: 492, v: 236, ease: ease.inOutQuad },
        { f: 496, v: 210, ease: ease.inOutCubic },
        { f: 505, v: 206, ease: ease.outQuad },
        { f: 520, v: 202, ease: ease.linear },
        { f: 526, v: 148, ease: ease.inCubic },
        { f: 528, v: 0, ease: ease.inQuad },
      ]);
      const iconCx = kf(f, [
        { f: 475, v: 962 },
        { f: 491, v: 962 },
        { f: 494, v: 930, ease: ease.inQuad },
        { f: 496, v: 838, ease: ease.inOutQuad },
        { f: 500, v: 765, ease: ease.outCubic },
        { f: 505, v: 746, ease: ease.outCubic },
        { f: 514, v: 738, ease: ease.outQuad },
        { f: 520, v: 734, ease: ease.linear },
        { f: 526, v: 789, ease: ease.inCubic },
      ]);
      const iconCy = 542;
      const iconScale = iconSize / 200;
      alloIcon.setAttribute(
        "transform",
        `translate(${fmt(iconCx)} ${fmt(iconCy)}) scale(${fmt(iconScale)})`,
      );
      alloIcon.setAttribute("opacity", f < 527.8 ? "1" : "0");

      // Staggered letter reveals for "a", "l", "l", "o" (f493–f505) + shrink out (f521–f529)
      const lockScale = kf(f, [
        { f: 493, v: 1.0 },
        { f: 520, v: 1.0 },
        { f: 526, v: 0.72, ease: ease.inCubic },
        { f: 528, v: 0.52, ease: ease.inQuad },
      ]);
      // Scale wordmark cleanly around center (960, 542) during exit
      const wmX = lerp(960, 885, lockScale) + (f >= 527.5 ? 24 : 0);
      const wmY = lerp(542, 454, lockScale) + (f >= 527.5 ? 16 : 0);
      alloWord.group.setAttribute(
        "transform",
        `translate(${fmt(wmX)} ${fmt(wmY)}) scale(${fmt(lockScale)})`,
      );

      const animateLetter = (el: SVGGElement, startF: number) => {
        const p = seg(f, startF, startF + 5.5, 0, 1, ease.outCubic);
        const dx = lerp(-24, 0, p);
        el.setAttribute("opacity", fmt(p));
        el.setAttribute("transform", `translate(${fmt(dx)} 0)`);
      };
      animateLetter(alloWord.a, 493.5);
      animateLetter(alloWord.l1, 495.5);
      animateLetter(alloWord.l2, 497.5);
      animateLetter(alloWord.o, 499.5);

      // Brief "Connect" flash on f528 beside shrunk "allo" (matching trans_endcard.jpg f528!)
      bridgeConnect.setAttribute("opacity", f >= 527.5 && f < 529.5 ? "1" : "0");
    } else {
      alloLockup.setAttribute("opacity", "0");
      bridgeConnect.setAttribute("opacity", "0");
    }

    // =========================================================================
    // PHASE 2: "Connect Allo to [Grok Bot] Grok Bot" (f530–f606)
    // =========================================================================
    if (f >= 529.5) {
      connectStage.setAttribute("opacity", "1");
      // Camera zoom already applied uniformly to endCamera (dot grid + glow + connectStage together!)
      connectStage.setAttribute("transform", "");

      // Word pops at exact measured frames
      cConnect.setAttribute("opacity", f >= 529.5 ? "1" : "0");
      cAllo.setAttribute("opacity", f >= 529.5 ? "1" : "0");
      cTo.setAttribute("opacity", f >= 531.5 ? "1" : "0");
      cGrok.setAttribute("opacity", f >= 533.5 ? "1" : "0");
      cBot.setAttribute("opacity", f >= 535.5 ? "1" : "0");

      // Bot pop-in & parting of "Connect Allo to" (left) and "Grok Bot" (right) across f539–f560!
      // Before bot expands (f530-539): center text cleanly around x=960
      //   f530 ("Connect Allo", w=552): leftX = 463 (measured 463!)
      //   f532 ("Connect Allo to", w=667): leftX = 445
      //   f534 ("Connect Allo to Grok"): leftX = 438, rightX = 1143
      //   f538 ("Connect Allo to Grok Bot"): leftX = 424, rightX = 1118
      // After bot expands (f560): leftX = 278, botCx = 1094, rightX = 1244!
      const botExpand = kf(f, [
        { f: 539, v: 0 },
        { f: 542, v: 0.34, ease: ease.outQuad },
        { f: 546, v: 0.78, ease: ease.outCubic },
        { f: 552, v: 0.96, ease: ease.outCubic },
        { f: 560, v: 1.0, ease: ease.outQuad },
      ]);

      // Left block is anchored on its RIGHT edge ("Connect Allo to" ends at x=942 after bot expands!)
      // Before bot expands (f538): "Connect Allo to" ends around x=1092, "Grok Bot" starts at x=1118
      const preLeftRightEdge = kf(f, [
        { f: 530, v: 1126 },
        { f: 532, v: 1110, ease: ease.outQuad },
        { f: 534, v: 1102, ease: ease.outQuad },
        { f: 538, v: 1090, ease: ease.outQuad },
      ]);
      const leftRightEdgeX = lerp(preLeftRightEdge, 938, botExpand);
      const rightLeftEdgeX = lerp(1118, 1244, botExpand);

      leftBlock.setAttribute("transform", `translate(${fmt(leftRightEdgeX)} 0)`);
      rightBlock.setAttribute("transform", `translate(${fmt(rightLeftEdgeX)} 0)`);

      // White inverted Grok Bot pops from tiny dot (f539.5) -> full circle (r=93) at measured cx=1106, cy=552!
      const botR = kf(f, [
        { f: 539.2, v: 0 },
        { f: 540, v: 14, ease: ease.outQuad },
        { f: 544, v: 66, ease: ease.outCubic },
        { f: 548, v: 86, ease: ease.outCubic },
        { f: 554, v: 92, ease: ease.outCubic },
        { f: 560, v: 93, ease: ease.outQuad },
      ]);

      const hpWrap = seg(f, 544, 555, 0, 1, ease.outCubic);

      // 2.5D head turn right as headphones wrap on (f546->f564): matches REF f552 still in profile before turning!
      const botYaw = kf(f, [
        { f: 544, v: 1.62 },
        { f: 552, v: 1.38, ease: ease.outQuad },
        { f: 559, v: 0.48, ease: ease.outCubic },
        { f: 566, v: 0.34, ease: ease.outQuad },
        { f: 582, v: 0.34 },
        { f: 594, v: 0.40, ease: ease.inOutQuad },
        { f: 606, v: 0.36, ease: ease.inOutQuad },
      ]);

      const botPitch = kf(f, [
        { f: 542, v: -0.05 },
        { f: 560, v: -0.10, ease: ease.outQuad },
        { f: 585, v: -0.14, ease: ease.inOutQuad },
        { f: 606, v: -0.10, ease: ease.inOutQuad },
      ]);

      // Cute natural blink at f574
      const blinkD = Math.abs(f - 574);
      const eyeOpen = blinkD < 2.2 ? lerp(0.11, 1, ease.inOutQuad(blinkD / 2.2)) : 1;

      endBot.update({
        x: 1106,
        y: 552,
        radius: botR,
        yaw: botYaw,
        pitch: botPitch,
        eyeOpen,
        eyeHeightScale: 0.96,
        eyesVisible: f >= 554.5,
        inverted: true,
        opacity: botR > 0.5 ? 1 : 0,
        headphones: {
          visible: f >= 544,
          attached: true,
          wrapProgress: hpWrap,
        },
      });
    } else {
      connectStage.setAttribute("opacity", "0");
    }
  }

  bindSceneTimeline("scene4-endcard", DURATION_SEC, FPS, (localFrame) => {
    renderFrame(localFrame);
  });
}

initScene4();
