/**
 * Scene 3 — Prepares Your Call-Back List & Desktop Chat Zoom (f385–f475, 12.833s–15.833s, local f0–f90)
 *
 * Frame table (global / local 30fps frames):
 *  385–393 (0–8)   Hard cut! "Prepares your" (385), "call" (387), "-back" (389), "list" (391);
 *                  macOS Allo desktop app glides up smoothly from bottom
 *  395–402 (10–17) Bubble 2 ("Want to start calling them back?") fades & glides in
 *  409–416 (24–31) Bubble 3 ("Your Power Dialer session is ready. Want to start calling?") glides in
 *  417–436 (32–51) Smooth continuous camera zoom (1.0x -> 1.65x) & pan straight into the chat thread
 *                  until right-hand white pane fills 1920x1080
 *  426–438 (41–53) Black reply pill expands leftward word-by-word: "Let's go, I'll call them now."
 *  443–457 (58–72) Thread scrolls up cleanly as Bubble 4 ("Open Allo and hit Start. I'll text the ones you miss.") enters
 *  464–474 (79–89) Subtle gentle zoom drift (1.65x -> 1.72x) right into f475 hard cut
 */
import { COLORS } from "../lib/colors";
import { cubicBezier, ease, FPS, lerp, seg } from "../lib/easings";
import { bindSceneTimeline, fmt, roundedRectPath, setAttrs, svgEl } from "../lib/svg";
import { GrokBotRig } from "../lib/vectors/grokbot";
import { createBlueTeardropSvg, createGreenCloverSvg, createSearchIconSvg } from "../lib/vectors/macos";

const START_GLOBAL = 385;
const DURATION_FRAMES = 90; // f385..f475
const DURATION_SEC = DURATION_FRAMES / FPS;

function appendSvgChildren(target: SVGGElement, sourceSvg: SVGSVGElement): void {
  while (sourceSvg.firstChild) {
    target.appendChild(sourceSvg.firstChild);
  }
}

function initScene3(): void {
  const stage = document.getElementById("scene3-svg") as unknown as SVGSVGElement | null;
  if (!stage) return;

  const defs = svgEl("defs");

  // Soft macOS window elevation shadow
  const winShadow = svgEl("filter", { id: "s3-win-shadow", x: "-8%", y: "-8%", width: "116%", height: "120%" }, [
    svgEl("feDropShadow", {
      dx: "0",
      dy: "14",
      stdDeviation: "28",
      "flood-color": "#0F172A",
      "flood-opacity": "0.10",
    }),
  ]);

  // Soft Front Desk floating pill shadow
  const pillShadow = svgEl("filter", { id: "s3-pill-shadow", x: "-20%", y: "-30%", width: "140%", height: "180%" }, [
    svgEl("feDropShadow", {
      dx: "0",
      dy: "8",
      stdDeviation: "14",
      "flood-color": "#0F172A",
      "flood-opacity": "0.11",
    }),
  ]);

  // Window rounded top clip
  const winClip = svgEl("clipPath", { id: "s3-win-clip" }, [
    svgEl("rect", { x: 0, y: 0, width: 1626, height: 1100, rx: 30 }),
  ]);

  // Clip for expanding black reply bubble
  const replyClipRect = svgEl("rect", { x: 0, y: 0, width: 400, height: 72, rx: 36 });
  const replyClip = svgEl("clipPath", { id: "s3-reply-clip" }, [replyClipRect]);

  defs.append(winShadow, pillShadow, winClip, replyClip);
  stage.appendChild(defs);

  // Light background (#F7F9FD -> floods to pure #FFFFFF during zoom)
  const bgRect = svgEl("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: COLORS.bgLight });
  stage.appendChild(bgRect);

  // Whole camera wrapper so headline + macOS window zoom together seamlessly!
  const cameraGroup = svgEl("g", { id: "s3-camera" });

  // ---- HEADLINE: "Prepares your call-back list" ----
  // Measured f414: x=[379..1516] (center 948), y=[234..323] -> baseline 306, fontSize 95
  const titleGroup = svgEl("g", { id: "s3-title" });
  const makeSpan = (text: string): SVGTSpanElement => {
    const sp = svgEl("tspan", { opacity: 0 });
    sp.textContent = text;
    return sp;
  };
  const titleLine = svgEl("text", {
    x: 379,
    y: 306,
    fill: COLORS.black,
    "font-family": "Inter, sans-serif",
    "font-size": 98,
    "font-weight": 560,
    "letter-spacing": "-0.028em",
    "text-anchor": "start",
  });
  const tPrep = makeSpan("Prepares your");
  const tCall = makeSpan(" call");
  const tBack = makeSpan("-back");
  const tList = makeSpan(" list");
  titleLine.append(tPrep, tCall, tBack, tList);
  titleGroup.append(titleLine);
  cameraGroup.appendChild(titleGroup);

  // ---- MACOS ALLO DESKTOP WINDOW ----
  // Measured f414: outer x=[145..1771] (w=1626), top_y=482
  // Sidebar x=0..604 (canvas x=145..749), Right pane x=604..1626 (w=1022)
  // Bubble 1 measured at f414: canvas x=776..1436 (local x=631..1291, w=660, h=119), y=679 (local y=197)
  const macWindow = svgEl("g", { id: "s3-macos-window", transform: "translate(145 482)" });

  // Drop shadow base rect (fades cleanly as we zoom inside the white chat pane)
  const winShadowRect = svgEl("rect", {
    x: 0,
    y: 0,
    width: 1626,
    height: 1100,
    rx: 30,
    fill: COLORS.white,
    filter: "url(#s3-win-shadow)",
  });
  macWindow.appendChild(winShadowRect);

  const winContent = svgEl("g", { "clip-path": "url(#s3-win-clip)" });
  // Pure white right pane (expanded leftward on zoom so full frame becomes pure #FFFFFF!)
  winContent.appendChild(svgEl("rect", { x: -400, y: -400, width: 2400, height: 1900, fill: COLORS.white }));

  // ---- LEFT SIDEBAR GROUP (slides & fades cleanly out left as camera zooms into thread f421-425!) ----
  const sidebarGroup = svgEl("g", { id: "s3-sidebar" });
  sidebarGroup.append(
    svgEl("rect", { x: 0, y: 0, width: 604, height: 1100, fill: COLORS.macSidebarBg }),
    svgEl("line", { x1: 604, y1: 0, x2: 604, y2: 1100, stroke: COLORS.macDivider, "stroke-width": 2 }),
  );

  // Traffic lights (measured f414: canvas cx=187.5, 237.5, 287.5 -> local cx=42.5, 92.5, 142.5; cy=45.5, r=14)
  sidebarGroup.append(
    svgEl("circle", { cx: 42.5, cy: 45.5, r: 14, fill: COLORS.macDotRed }),
    svgEl("circle", { cx: 92.5, cy: 45.5, r: 14, fill: COLORS.macDotYellow }),
    svgEl("circle", { cx: 142.5, cy: 45.5, r: 14, fill: COLORS.macDotGreen }),
  );
  // '+' compose button top-right of sidebar
  sidebarGroup.append(
    svgEl("line", { x1: 554, y1: 33, x2: 554, y2: 59, stroke: "#6B7280", "stroke-width": 2.8, "stroke-linecap": "round" }),
    svgEl("line", { x1: 541, y1: 46, x2: 567, y2: 46, stroke: "#6B7280", "stroke-width": 2.8, "stroke-linecap": "round" }),
  );

  // Search input pill
  sidebarGroup.appendChild(
    svgEl("rect", { x: 25, y: 98, width: 556, height: 68, rx: 14, fill: COLORS.macSearchBg }),
  );
  const searchIconWrap = svgEl("g", { transform: "translate(44 118)" });
  appendSvgChildren(searchIconWrap, createSearchIconSvg(28));
  const searchPlaceholder = svgEl("text", {
    x: 88,
    y: 143,
    fill: COLORS.macMutedText,
    "font-family": "Inter, sans-serif",
    "font-size": 29,
    "font-weight": 430,
  });
  searchPlaceholder.textContent = "Search";
  sidebarGroup.append(searchIconWrap, searchPlaceholder);

  // Selected row highlight pill (Front Desk)
  sidebarGroup.appendChild(
    svgEl("rect", { x: 25, y: 184, width: 556, height: 118, rx: 20, fill: COLORS.macSelectedRow }),
  );

  // Row 1: Front Desk + mini Grok Bot
  const sideBot = new GrokBotRig(sidebarGroup, "s3-side-bot");
  sideBot.update({
    x: 86,
    y: 244,
    radius: 34,
    yaw: 0.28,
    pitch: 0.05,
    eyeHeightScale: 0.92,
    headphones: { visible: true, attached: true, wrapProgress: 1 },
  });

  // Row 2: Personal Assistant + Blue Teardrop SVG
  const blueDropWrap = svgEl("g", { transform: "translate(46 323) scale(0.76)" });
  appendSvgChildren(blueDropWrap, createBlueTeardropSvg(100));
  sidebarGroup.appendChild(blueDropWrap);

  // Row 3: Executive Assistant + Green Clover SVG
  const greenCloverWrap = svgEl("g", { transform: "translate(46 432) scale(0.76)" });
  appendSvgChildren(greenCloverWrap, createGreenCloverSvg(100));
  sidebarGroup.appendChild(greenCloverWrap);

  const addSidebarRowText = (yTop: number, title: string, time: string, preview: string): void => {
    const tName = svgEl("text", {
      x: 138,
      y: yTop,
      fill: COLORS.black,
      "font-family": "Inter, sans-serif",
      "font-size": 29,
      "font-weight": 480,
      "letter-spacing": "-0.02em",
    });
    tName.textContent = title;
    const tTime = svgEl("text", {
      x: 564,
      y: yTop - 1,
      fill: COLORS.macMutedText,
      "font-family": "Inter, sans-serif",
      "font-size": 24,
      "font-weight": 430,
      "text-anchor": "end",
    });
    tTime.textContent = time;
    const tPrev = svgEl("text", {
      x: 138,
      y: yTop + 38,
      fill: "#7D7F85",
      "font-family": "Inter, sans-serif",
      "font-size": 26,
      "font-weight": 420,
      "letter-spacing": "-0.015em",
    });
    tPrev.textContent = preview;
    sidebarGroup.append(tName, tTime, tPrev);
  };
  addSidebarRowText(236, "Front Desk", "6:42 PM", "Marie called back about Thu...");
  addSidebarRowText(355, "Personal Assistant", "6:15 PM", "Your car's due for its service n...");
  addSidebarRowText(460, "Executive Assistant", "4:31 PM", "The accountant needs the Q3...");
  winContent.appendChild(sidebarGroup);

  // ---- RIGHT CHAT PANE ----
  // Floating Front Desk header pill (centered at local x=1115 -> canvas x=1260)
  const headerPill = svgEl("g", { id: "s3-header-pill", transform: "translate(984 22)" });
  headerPill.appendChild(
    svgEl("rect", {
      x: 0,
      y: 0,
      width: 256,
      height: 82,
      rx: 41,
      fill: COLORS.white,
      filter: "url(#s3-pill-shadow)",
    }),
  );
  const pillBot = new GrokBotRig(headerPill, "s3-pill-bot");
  pillBot.update({
    x: 48,
    y: 42,
    radius: 22,
    yaw: 0.3,
    pitch: 0.05,
    eyeHeightScale: 0.92,
    headphones: { visible: true, attached: true, wrapProgress: 1 },
  });
  const pillTitle = svgEl("text", {
    x: 88,
    y: 51,
    fill: COLORS.black,
    "font-family": "Inter, sans-serif",
    "font-size": 29,
    "font-weight": 480,
    "letter-spacing": "-0.02em",
  });
  pillTitle.textContent = "Front Desk";
  headerPill.appendChild(pillTitle);

  const timeHeader = svgEl("text", {
    x: 1112,
    y: 156,
    fill: COLORS.macMutedText,
    "font-family": "Inter, sans-serif",
    "font-size": 25,
    "font-weight": 440,
    "text-anchor": "middle",
  });
  timeHeader.textContent = "9:41 AM";
  winContent.append(headerPill, timeHeader);

  // Scrollable message thread container (local x=631 corresponds to bubble left edge x=776 at 1.0x!)
  // At 1.65x zoom: bubble width 660 * 1.65 = 1089px! (Exact match to measured 1090px at f465!)
  const chatScrollGroup = svgEl("g", { id: "s3-chat-scroll" });

  const makeGreyBubble = (
    id: string,
    y: number,
    w: number,
    h: number,
    lines: string[],
  ): SVGGElement => {
    const g = svgEl("g", { id, transform: `translate(631 ${y})` });
    g.appendChild(
      svgEl("rect", { x: 0, y: 0, width: w, height: h, rx: 34, fill: COLORS.macBubbleGray }),
    );
    lines.forEach((line, idx) => {
      const t = svgEl("text", {
        x: 32,
        y: 50 + idx * 41,
        fill: COLORS.ink,
        "font-family": "Inter, sans-serif",
        "font-size": 30,
        "font-weight": 440,
        "letter-spacing": "-0.02em",
      });
      t.textContent = line;
      g.appendChild(t);
    });
    return g;
  };

  // Measured post-zoom heights / 1.65:
  // Bub1: 1090x196 -> 660x119 (y=197)
  // Bub2: 1090x129 -> 660x78  (y=331, gap 15)
  // Bub3: 1059x193 -> 642x117 (y=424, gap 15)
  // Black Reply: 642x117 -> 389x71 (y=564, right edge local x = 631 + 892 = 1523!)
  // Bub4: 1002x182 -> 607x110 (y=674)
  const bub1 = makeGreyBubble("s3-bub1", 197, 660, 119, [
    "14 missed calls today. Your callback list is",
    "ready.",
  ]);
  const bub2 = makeGreyBubble("s3-bub2", 331, 660, 78, [
    "Want to start calling them back?",
  ]);
  const bub3 = makeGreyBubble("s3-bub3", 424, 642, 117, [
    "Your Power Dialer session is ready. Want",
    "to start calling?",
  ]);
  const bub4 = makeGreyBubble("s3-bub4", 674, 607, 110, [
    "Open Allo and hit Start. I'll text the ones",
    "you miss.",
  ]);
  bub2.setAttribute("opacity", "0");
  bub3.setAttribute("opacity", "0");
  bub4.setAttribute("opacity", "0");

  // Black user reply bubble ("Let's go, I'll call them now.") right edge anchored at local x=1523, y=563
  const replyRightX = 1523;
  const replyYLocal = 563;
  const replyGroup = svgEl("g", { id: "s3-black-reply", transform: `translate(0 ${replyYLocal})`, opacity: 0 });
  const replyBg = svgEl("path", { fill: COLORS.black });
  const replyTextWrap = svgEl("g", { "clip-path": "url(#s3-reply-clip)" });
  const replyTxt = svgEl("text", {
    x: replyRightX - 32,
    y: 46,
    fill: COLORS.white,
    "font-family": "Inter, sans-serif",
    "font-size": 29,
    "font-weight": 440,
    "letter-spacing": "-0.02em",
    "text-anchor": "end",
  });
  replyTxt.textContent = "Let's go, I'll call them now.";
  replyTextWrap.appendChild(replyTxt);
  replyGroup.append(replyBg, replyTextWrap);

  chatScrollGroup.append(bub1, bub2, bub3, replyGroup, bub4);
  winContent.appendChild(chatScrollGroup);
  macWindow.appendChild(winContent);
  cameraGroup.appendChild(macWindow);
  stage.appendChild(cameraGroup);

  // Smooth analytical easing curves (C2-continuous, zero piecewise velocity jumps or jitter!)
  const easeWinGlide = cubicBezier(0.18, 0.88, 0.25, 1.0);
  const easeZoomScale = cubicBezier(0.56, 0.0, 0.10, 1.0);
  const easeZoomX = cubicBezier(0.56, 0.0, 0.08, 1.0);
  const easeZoomY = cubicBezier(0.50, 0.0, 0.12, 1.0);
  const easeReplyGrow = cubicBezier(0.16, 0.92, 0.24, 1.0);
  const easeChatScroll = cubicBezier(0.36, 0.0, 0.20, 1.0);
  const easeEndPush = cubicBezier(0.55, 0.0, 0.88, 0.45);

  function renderFrame(localF: number): void {
    const f = START_GLOBAL + localF;

    // ---- 1. HEADLINE WORD POPS (f385–f391) ----
    tPrep.setAttribute("opacity", f >= 385 ? "1" : "0");
    tCall.setAttribute("opacity", f >= 387 ? "1" : "0");
    tBack.setAttribute("opacity", f >= 389 ? "1" : "0");
    tList.setAttribute("opacity", f >= 391 ? "1" : "0");

    // Single C2-smooth rise across f385-416
    const titleDy = seg(f, 385, 416, 92, 0, easeWinGlide);
    titleGroup.setAttribute("transform", `translate(0 ${fmt(titleDy)})`);

    // ---- 2. MACOS WINDOW INITIAL GLIDE-UP (f385–f416) ----
    const winTopY = seg(f, 385, 416, 622, 482, easeWinGlide);
    macWindow.setAttribute("transform", `translate(145 ${fmt(winTopY)})`);

    // ---- 3. SEQUENTIAL INCOMING MESSAGE BUBBLES ----
    // Bubble 2 enters f395-f401
    const b2p = seg(f, 395, 401, 0, 1, ease.outCubic);
    bub2.setAttribute("opacity", fmt(b2p));
    bub2.setAttribute("transform", `translate(631 ${fmt(331 + (1 - b2p) * 26)})`);

    // Bubble 3 enters f409-f416
    const b3p = seg(f, 409, 416, 0, 1, ease.outCubic);
    bub3.setAttribute("opacity", fmt(b3p));
    bub3.setAttribute("transform", `translate(631 ${fmt(424 + (1 - b3p) * 26)})`);

    // ---- 4. CONTINUOUS RATIO-BASED CAMERA ZOOM INTO MESSAGE THREAD (f416–f441) + END PUSH (f464–f474) ----
    // Uses inverse-depth (ratio) interpolation 1 / lerp(1, 1/1.6515, u) on a single smooth cubic-bezier curve
    // so velocity & acceleration are monotonically smooth with zero jitter!
    const uZoomS = seg(f, 416, 440, 0, 1, easeZoomScale);
    const uZoomX = seg(f, 415.5, 439, 0, 1, easeZoomX);
    const uZoomY = seg(f, 418, 441.5, 0, 1, easeZoomY);

    const baseScale = 1 / lerp(1, 1 / 1.6515, uZoomS);
    const baseBub1X = lerp(776, 225, uZoomX);
    const baseBub1Y = lerp(winTopY + 197, 177, uZoomY);

    // Smooth end push-in across f464-f474 anchored on focal point (960, 460)
    const uEnd = seg(f, 464, 474, 0, 1, easeEndPush);
    const endMult = 1 / lerp(1, 1 / 1.076, uEnd);
    const zoomScale = baseScale * endMult;

    // Combine base camera transform + end push-in around (960, 480) smoothly
    const baseCamX = baseBub1X - baseScale * 776;
    const baseCamY = baseBub1Y - baseScale * (winTopY + 197);
    const focusX = 960;
    const focusY = 500;
    const camX = focusX + (baseCamX - focusX) * endMult;
    const camY = focusY + (baseCamY - focusY) * endMult;

    cameraGroup.setAttribute(
      "transform",
      `translate(${fmt(camX)} ${fmt(camY)}) scale(${fmt(zoomScale)})`,
    );

    // ---- 5. BLACK USER REPLY BUBBLE EXPANDS SMOOTHLY WORD BY WORD (f425.5–f441) ----
    if (f >= 425.5) {
      const rw = seg(f, 425.5, 441, 105, 389, easeReplyGrow);
      const rh = 71;
      const rx0 = replyRightX - rw;
      replyGroup.setAttribute("opacity", fmt(seg(f, 425.5, 426.5, 0, 1, ease.outQuad)));
      replyBg.setAttribute("d", roundedRectPath(rx0, 0, rw, rh, 35.5, 35.5, 35.5, 35.5));
      setAttrs(replyClipRect, { x: fmt(rx0), y: 0, width: fmt(rw), height: rh });

      // Crisp word-by-word reveal inside pill matching trans_callback_zoom.jpg
      if (f < 427) replyTxt.textContent = "Let's";
      else if (f < 428.5) replyTxt.textContent = "Let's go,";
      else if (f < 430.5) replyTxt.textContent = "Let's go, I'll";
      else if (f < 432.5) replyTxt.textContent = "Let's go, I'll call";
      else if (f < 434.5) replyTxt.textContent = "Let's go, I'll call them";
      else replyTxt.textContent = "Let's go, I'll call them now.";
    } else {
      replyGroup.setAttribute("opacity", "0");
    }

    // ---- 6. SINGLE SMOOTH THREAD SCROLL + FINAL BUBBLE (f441–f465) ----
    const scrollLocalY = seg(f, 440.5, 465, 0, -82.5, easeChatScroll);
    chatScrollGroup.setAttribute("transform", `translate(0 ${fmt(scrollLocalY)})`);

    // Slide & fade sidebar + window shadow/border cleanly away during zoom (f421–f425)
    // so full-frame becomes crisp pure #FFFFFF matching trans_callback_zoom.jpg!
    const sidebarOut = seg(f, 421, 425.2, 0, 1, ease.inOutQuad);
    sidebarGroup.setAttribute("opacity", fmt(1 - sidebarOut));
    sidebarGroup.setAttribute("transform", `translate(${fmt(-180 * sidebarOut)} 0)`);
    winShadowRect.setAttribute("opacity", fmt(1 - sidebarOut));

    // Full-bleed pure white flood once zoomed past f424 so zero border/shadow peeks on edges
    const whiteFlood = seg(f, 423.5, 425.5, 0, 1, ease.outQuad);
    bgRect.setAttribute("fill", whiteFlood > 0.5 ? COLORS.bgWhite : COLORS.bgLight);

    // Header pill lifts & fades off-screen slightly ahead of 9:41 AM (matching f425-426!)
    const pillOut = seg(f, 424.5, 426, 0, 1, ease.inQuad);
    headerPill.setAttribute("opacity", fmt(1 - pillOut));
    headerPill.setAttribute("transform", `translate(984 ${fmt(22 - pillOut * 90)})`);
    timeHeader.setAttribute("opacity", fmt(1 - seg(f, 426.2, 427.8, 0, 1, ease.inQuad)));

    // Bubble 4 ("Open Allo and hit Start. I'll text the ones you miss.") glides smoothly in f447-f457
    const b4p = seg(f, 447, 457, 0, 1, ease.inOutCubic);
    bub4.setAttribute("opacity", fmt(b4p));
    bub4.setAttribute("transform", `translate(631 ${fmt(674 + (1 - b4p) * 28)})`);
  }

  bindSceneTimeline("scene3-callback", DURATION_SEC, FPS, (localFrame) => {
    renderFrame(localFrame);
  });
}

initScene3();
