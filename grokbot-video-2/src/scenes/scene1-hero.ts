/**
 * Scene 1 — Hero Continuous Shot (f000–f291, 0.000s–9.700s)
 *
 * Frame table (global 30fps frames):
 *   0–24   Bot swoops in huge from top-right, tumbles clockwise to upper center (960, 405)
 *  24–46   Bot drops into center (960, 540) with stretch & damped spring bounce
 *  46–68   Green headphones arc in from top-right; bot looks up & blinks; headphones SLAM on at f68
 *  68–82   Hero pop-up (r=164) & joyful head tilt + blink
 *  82–114  Bot eases to inline size (r=108); "Give" (83) "your" (86) "a" (90) "phone" (92) pop in
 * 114–129  Bot drops to lower center (950, 790); "Give" (123) "your" (125) "a phone" (128) pop out
 * 129–152  "Its" (129) "own" (133) "number" (137) pop in above bot
 * 152–172  Green circle pops (152–155) then expands into Allo phone pill (381x111), parting words
 * 184–191  "Its own [pill] number" whips upward; iPhone rises from bottom edge
 * 190–222  Dynamic Island expands to incoming call; bot hops up-right, looks down, dives into avatar
 * 223–242  White Grok Bot lands inside banner; "mobile/Gonzalo Rascon" morphs to "Grok Bot/Forwarding Call" + waveform
 * 250–290  iPhone glides down; "Answers" (260) "your" (263) "calls" (266) pop in; subtle anticipation rise into f291 cut
 */
import { COLORS } from "../lib/colors";
import { clamp, ease, FPS, kf, lerp, seg } from "../lib/easings";
import { bindSceneTimeline, fmt, setAttrs, svgEl } from "../lib/svg";
import type { GrokBotState } from "../lib/types";
import { createAlloGlyphGroup } from "../lib/vectors/allo";
import { GrokBotRig } from "../lib/vectors/grokbot";
import { IphoneVectorRig } from "../lib/vectors/iphone";

const DURATION_SEC = 291 / FPS; // 9.700s (frame 290 = last iPhone frame, frame 291 = cut to Scene 2!)

function initScene1(): void {
  const stage = document.getElementById("scene1-svg") as unknown as SVGSVGElement | null;
  if (!stage) return;

  const defs = svgEl("defs");
  stage.appendChild(defs);

  // Background plate (#F7F9FD)
  stage.appendChild(svgEl("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: COLORS.bgLight }));

  // ---- LAYER 1: TEXT & PILL GROUPS (using <tspan> for exact Inter word spacing!) ----
  const givePhoneGroup = svgEl("g", { id: "s1-give-phone" });
  const makeTextLine = (x: number, y: number, size: number, anchor = "start"): SVGTextElement =>
    svgEl("text", {
      x,
      y,
      fill: COLORS.black,
      "font-family": "Inter, sans-serif",
      "font-size": size,
      "font-weight": 560,
      "letter-spacing": "-0.04em",
      "text-anchor": anchor,
    });
  const makeSpan = (text: string): SVGTSpanElement => {
    const sp = svgEl("tspan", { opacity: 0 });
    sp.textContent = text;
    return sp;
  };

  // Measured f100: 'Give your' x=[374..770], 'a phone' x=[1184..1523], baseline 569, fontSize 96
  const wGive = makeSpan("Give");
  const wYour1 = makeSpan(" your");
  const lineGiveYour = makeTextLine(770, 569, 96, "end");
  lineGiveYour.append(wGive, wYour1);

  const wA = makeSpan("a");
  const wPhone = makeSpan(" phone");
  const lineAPhone = makeTextLine(1184, 569, 96, "start");
  lineAPhone.append(wA, wPhone);
  givePhoneGroup.append(lineGiveYour, lineAPhone);

  // "Its own [pill] number" group (f129–f190)
  // Measured f141: 'Its own number' x=[622..1282] (center 952) baseline 346, fontSize 84
  // Measured f174: 'Its own' x=[413..718] (right edge 718), pill x=[747..1128], 'number' x=[1164..1492] (left edge 1164)
  const ownNumberGroup = svgEl("g", { id: "s1-own-number" });
  const wIts = makeSpan("Its");
  const wOwn = makeSpan(" own");
  const lineItsOwn = makeTextLine(0, 355, 84, "end");
  lineItsOwn.append(wIts, wOwn);
  const itsOwnLeft = svgEl("g", { id: "s1-its-own-left" }, [lineItsOwn]);

  const wNumber = makeSpan("number");
  const lineNumber = makeTextLine(0, 355, 84, "start");
  lineNumber.append(wNumber);
  const numberRight = svgEl("g", { id: "s1-number-right" }, [lineNumber]);

  // Green morphing phone number pill
  const pillGroup = svgEl("g", { id: "s1-phone-pill", opacity: 0 });
  const pillClipId = "s1-pill-clip";
  const pillClipRect = svgEl("rect", { x: 938, y: 333, width: 0, height: 0, rx: 56 });
  defs.appendChild(svgEl("clipPath", { id: pillClipId }, [pillClipRect]));

  const pillRect = svgEl("rect", {
    x: 938,
    y: 333,
    width: 0,
    height: 0,
    rx: 56,
    fill: COLORS.green,
  });
  const pillInner = svgEl("g", { "clip-path": `url(#${pillClipId})` });
  // White Allo handset + sparkles inside left of pill (scaled to ~46x46 at x=798, y=333)
  const pillIconWrap = svgEl("g", { transform: "translate(788 302) scale(0.31)" });
  pillIconWrap.appendChild(createAlloGlyphGroup(COLORS.white));
  pillInner.appendChild(pillIconWrap);

  // 10 crisp white dots inside the green pill matching its_own_number_f174.png
  const pillDots: SVGCircleElement[] = [];
  for (let i = 0; i < 10; i++) {
    const dot = svgEl("circle", {
      cx: fmt(868 + i * 23.5),
      cy: 333,
      r: 6.4,
      fill: COLORS.white,
      opacity: 0,
    });
    pillDots.push(dot);
    pillInner.appendChild(dot);
  }
  pillGroup.append(pillRect, pillInner);
  ownNumberGroup.append(itsOwnLeft, numberRight, pillGroup);

  // "Answers your calls" headline (f260–f290)
  // Measured f280: exact left x=548..1345, baseline 341, fontSize 95
  const answersGroup = svgEl("g", { id: "s1-answers" });
  const wAnswers = makeSpan("Answers");
  const wYour2 = makeSpan(" your");
  const wCalls = makeSpan(" calls");
  const lineAnswers = makeTextLine(548, 341, 95, "start");
  lineAnswers.setAttribute("letter-spacing", "-0.032em");
  lineAnswers.append(wAnswers, wYour2, wCalls);
  answersGroup.append(lineAnswers);

  stage.append(givePhoneGroup, ownNumberGroup, answersGroup);

  // ---- LAYER 2: IPHONE VECTOR RIG (behind diving bot until bot lands inside banner at f223!) ----
  const iphone = new IphoneVectorRig(stage, defs);
  iphone.setPosition(1200, 1);

  // ---- LAYER 3: GROK BOT VECTOR RIG ----
  const bot = new GrokBotRig(stage, "s1-bot");

  // ---- EXACT KEYFRAME TRACKS (MEASURED FRAME BY FRAME FROM REFERENCE) ----
  const botXKeys = [
    { f: 0, v: 2040 },
    { f: 3, v: 1808, ease: ease.outQuad },
    { f: 5, v: 1502, ease: ease.inOutQuad },
    { f: 6, v: 1198, ease: ease.linear },
    { f: 7, v: 893, ease: ease.linear },
    { f: 8, v: 689, ease: ease.outQuad },
    { f: 9, v: 594, ease: ease.outQuad },
    { f: 10, v: 610, ease: ease.inOutQuad },
    { f: 11, v: 709, ease: ease.inOutQuad },
    { f: 12, v: 831, ease: ease.inOutQuad },
    { f: 13, v: 917, ease: ease.outQuad },
    { f: 15, v: 956, ease: ease.outCubic },
    { f: 19, v: 960, ease: ease.outQuad },
    { f: 51, v: 960 },
    { f: 58, v: 933, ease: ease.inOutCubic },
    { f: 65, v: 931 },
    { f: 67, v: 954, ease: ease.inQuad },
    { f: 68, v: 1008, ease: ease.outCubic },
    { f: 70, v: 1016, ease: ease.outQuad },
    { f: 77, v: 987, ease: ease.inOutCubic },
    { f: 86, v: 976, ease: ease.inOutQuad },
    { f: 94, v: 960, ease: ease.outCubic },
    { f: 126, v: 960 },
    { f: 135, v: 944, ease: ease.inOutQuad },
    { f: 153, v: 934, ease: ease.inOutQuad },
    { f: 165, v: 950, ease: ease.inOutCubic },
    { f: 181, v: 954, ease: ease.linear },
    { f: 187, v: 1009, ease: ease.inQuad },
    { f: 192, v: 1191, ease: ease.outQuad },
    { f: 194, v: 1215, ease: ease.outQuad },
    { f: 204, v: 1137, ease: ease.inOutQuad },
    { f: 212, v: 1047, ease: ease.inQuad },
    { f: 216, v: 930, ease: ease.inQuad },
    { f: 220, v: 714, ease: ease.inQuad },
    { f: 222.5, v: 495, ease: ease.inCubic },
  ];

  const botYKeys = [
    { f: 0, v: -40 },
    { f: 4, v: 78, ease: ease.outQuad },
    { f: 6, v: 133, ease: ease.inQuad },
    { f: 7, v: 251, ease: ease.linear },
    { f: 8, v: 427, ease: ease.linear },
    { f: 9, v: 590, ease: ease.outQuad },
    { f: 10, v: 685, ease: ease.outQuad },
    { f: 11, v: 717, ease: ease.outQuad },
    { f: 12, v: 687, ease: ease.inQuad },
    { f: 13, v: 599, ease: ease.outQuad },
    { f: 15, v: 472, ease: ease.outCubic },
    { f: 19, v: 405, ease: ease.outCubic },
    { f: 24, v: 406.5 },
    { f: 26, v: 450, ease: ease.inQuad },
    { f: 27, v: 514, ease: ease.linear },
    { f: 28, v: 540, ease: ease.outQuad },
    { f: 31, v: 571, ease: ease.outQuad },
    { f: 38, v: 528, ease: ease.inOutQuad },
    { f: 46, v: 544, ease: ease.inOutQuad },
    { f: 52, v: 536, ease: ease.inOutQuad },
    { f: 58, v: 459, ease: ease.inOutCubic },
    { f: 63, v: 453 },
    { f: 67, v: 515, ease: ease.inQuad },
    { f: 70, v: 584, ease: ease.outCubic },
    { f: 77, v: 544, ease: ease.inOutCubic },
    { f: 84, v: 558, ease: ease.inOutQuad },
    { f: 94, v: 554, ease: ease.outQuad },
    { f: 113, v: 555 },
    { f: 121, v: 702, ease: ease.inOutQuad },
    { f: 128, v: 790, ease: ease.outCubic },
    { f: 153, v: 781, ease: ease.inOutQuad },
    { f: 164, v: 702, ease: ease.inOutCubic },
    { f: 174, v: 678, ease: ease.outCubic },
    { f: 184, v: 668, ease: ease.inOutQuad },
    { f: 189, v: 678, ease: ease.inOutQuad },
    { f: 192, v: 612, ease: ease.outQuad },
    { f: 194, v: 492, ease: ease.outQuad },
    { f: 198, v: 380, ease: ease.outCubic },
    { f: 204, v: 328, ease: ease.outCubic },
    { f: 214, v: 289, ease: ease.inOutQuad },
    { f: 218, v: 291, ease: ease.linear },
    { f: 220, v: 308, ease: ease.inQuad },
    { f: 222.5, v: 452, ease: ease.inQuad },
  ];

  const botRadiusKeys = [
    { f: 0, v: 180 },
    { f: 5, v: 160, ease: ease.linear },
    { f: 7, v: 135, ease: ease.outQuad },
    { f: 9, v: 94, ease: ease.outQuad },
    { f: 11, v: 89, ease: ease.outQuad },
    { f: 66, v: 90 },
    { f: 67, v: 94, ease: ease.inQuad },
    { f: 68, v: 147, ease: ease.outCubic },
    { f: 71, v: 164, ease: ease.outCubic },
    { f: 77, v: 161, ease: ease.inOutQuad },
    { f: 84, v: 126, ease: ease.inOutCubic },
    { f: 92, v: 108, ease: ease.outCubic },
    { f: 114, v: 108 },
    { f: 126, v: 135, ease: ease.inOutCubic },
    { f: 214, v: 135 },
    { f: 220, v: 102, ease: ease.inQuad },
    { f: 222.5, v: 86, ease: ease.inQuad },
  ];

  // iPhone top_y exact dense measured trajectory f186–f290 (every 2-4 frames for sub-2px fidelity!)
  const iphoneYKeys = [
    { f: 186, v: 1120 },
    { f: 188, v: 1016, ease: ease.outQuad },
    { f: 190, v: 873, ease: ease.outQuad },
    { f: 192, v: 785, ease: ease.outQuad },
    { f: 194, v: 738, ease: ease.outQuad },
    { f: 196, v: 710, ease: ease.outQuad },
    { f: 198, v: 693, ease: ease.linear },
    { f: 200, v: 683, ease: ease.linear },
    { f: 204, v: 670, ease: ease.linear },
    { f: 208, v: 657, ease: ease.linear },
    { f: 212, v: 638, ease: ease.linear },
    { f: 215, v: 608, ease: ease.inQuad },
    { f: 217, v: 570, ease: ease.linear },
    { f: 218, v: 537, ease: ease.linear },
    { f: 219, v: 483, ease: ease.linear },
    { f: 220, v: 412, ease: ease.linear },
    { f: 221, v: 360, ease: ease.linear },
    { f: 222, v: 326, ease: ease.linear },
    { f: 223, v: 301, ease: ease.linear },
    { f: 224, v: 281, ease: ease.linear },
    { f: 226, v: 252, ease: ease.linear },
    { f: 228, v: 231, ease: ease.linear },
    { f: 230, v: 216, ease: ease.linear },
    { f: 232, v: 203, ease: ease.linear },
    { f: 235, v: 189, ease: ease.linear },
    { f: 240, v: 175, ease: ease.linear },
    { f: 245, v: 166, ease: ease.linear },
    { f: 249, v: 158, ease: ease.linear },
    { f: 251, v: 164, ease: ease.linear },
    { f: 253, v: 176, ease: ease.linear },
    { f: 255, v: 198, ease: ease.linear },
    { f: 257, v: 240, ease: ease.linear },
    { f: 258, v: 275, ease: ease.linear },
    { f: 259, v: 323, ease: ease.linear },
    { f: 260, v: 372, ease: ease.linear },
    { f: 261, v: 413, ease: ease.linear },
    { f: 262, v: 441, ease: ease.linear },
    { f: 263, v: 463, ease: ease.linear },
    { f: 264, v: 480, ease: ease.linear },
    { f: 266, v: 503, ease: ease.linear },
    { f: 268, v: 519, ease: ease.linear },
    { f: 270, v: 529, ease: ease.linear },
    { f: 273, v: 538, ease: ease.linear },
    { f: 276, v: 541, ease: ease.linear },
    { f: 280, v: 539, ease: ease.linear },
    { f: 284, v: 527, ease: ease.linear },
    { f: 287, v: 506, ease: ease.linear },
    { f: 290, v: 460, ease: ease.linear },
  ];

  // Detached headphone arrival curve f046–f067
  const hpWorldXKeys = [
    { f: 46, v: 1354 },
    { f: 48, v: 1238, ease: ease.outQuad },
    { f: 52, v: 1023, ease: ease.outCubic },
    { f: 57, v: 896, ease: ease.outCubic },
    { f: 62, v: 837, ease: ease.inOutQuad },
    { f: 66, v: 790, ease: ease.inOutQuad },
    { f: 67, v: 880, ease: ease.inQuad },
  ];
  const hpWorldYKeys = [
    { f: 46, v: 118 },
    { f: 51, v: 215, ease: ease.outCubic },
    { f: 60, v: 155, ease: ease.inOutQuad },
    { f: 64, v: 201, ease: ease.inQuad },
    { f: 66, v: 328, ease: ease.inQuad },
    { f: 67, v: 485, ease: ease.inQuad },
  ];
  const hpWorldScaleKeys = [
    { f: 45, v: 0.01 },
    { f: 46, v: 0.08, ease: ease.outQuad },
    { f: 50, v: 0.68, ease: ease.outCubic },
    { f: 55, v: 0.88, ease: ease.outCubic },
    { f: 66, v: 0.90, ease: ease.linear },
    { f: 67, v: 0.98, ease: ease.inQuad },
  ];
  const hpWorldRotKeys = [
    { f: 46, v: 26 },
    { f: 53, v: 8, ease: ease.outCubic },
    { f: 60, v: -14, ease: ease.inOutQuad },
    { f: 65, v: -24, ease: ease.inOutQuad },
    { f: 67, v: -8, ease: ease.inQuad },
  ];

  function renderFrame(f: number): void {
    // ---- 1. GROK BOT POSE & EXPRESSION ----
    const bx = kf(f, botXKeys);
    const by = kf(f, botYKeys);
    const br = kf(f, botRadiusKeys);

    // Squash & stretch during high-velocity swoop (f002-f013) and vertical drop (f025-f032) and slam (f068-f073)
    let scaleX = 1;
    let scaleY = 1;
    let rot = 0;

    if (f < 15) {
      // Stretch along swoop tangent
      const stretch = kf(f, [
        { f: 1, v: 1.45 },
        { f: 5, v: 1.48, ease: ease.linear },
        { f: 7, v: 1.28, ease: ease.outQuad },
        { f: 11, v: 1.24, ease: ease.inOutQuad },
        { f: 14, v: 1.04, ease: ease.outCubic },
        { f: 15, v: 1.0, ease: ease.outQuad },
      ]);
      scaleX = stretch;
      scaleY = 1 / Math.sqrt(stretch);
      rot = kf(f, [
        { f: 2, v: -12 },
        { f: 6, v: -36, ease: ease.inOutQuad },
        { f: 8, v: -55, ease: ease.inOutQuad },
        { f: 10, v: -15, ease: ease.inOutQuad },
        { f: 12, v: -38, ease: ease.inOutQuad },
        { f: 14, v: -80, ease: ease.outQuad },
        { f: 15, v: 0, ease: ease.outQuad },
      ]);
    } else if (f >= 24 && f <= 33) {
      // Vertical stretch on drop & slight squash on bottom bounce
      scaleY = kf(f, [
        { f: 24, v: 1.0 },
        { f: 26.5, v: 1.13, ease: ease.inQuad },
        { f: 28, v: 0.96, ease: ease.outQuad },
        { f: 30, v: 1.02, ease: ease.inOutQuad },
        { f: 33, v: 1.0, ease: ease.outQuad },
      ]);
      scaleX = 1 / Math.sqrt(scaleY);
    } else if (f >= 67.5 && f <= 76) {
      // Juicy settle tilt on headphone slam
      rot = kf(f, [
        { f: 67.5, v: -8 },
        { f: 70, v: -5, ease: ease.outQuad },
        { f: 76, v: 0, ease: ease.outCubic },
      ]);
    } else if (f >= 216 && f <= 223) {
      // Dive stretch downward-left into Dynamic Island
      rot = seg(f, 216, 222.5, 0, -24, ease.inQuad);
    }

    // Eye 360 tumble roll during f010–f026 (matches s1_bot_intro.jpg!)
    let eyeRollDeg = 0;
    if (f >= 7 && f < 26.5) {
      eyeRollDeg = kf(f, [
        { f: 7, v: -20 },
        { f: 10, v: -35, ease: ease.linear },
        { f: 14, v: 12, ease: ease.inOutQuad },
        { f: 16, v: 95, ease: ease.inOutQuad },
        { f: 19, v: 165, ease: ease.outQuad },
        { f: 23, v: 210, ease: ease.linear },
        { f: 26.5, v: 360, ease: ease.inOutCubic },
      ]);
    }

    // Gaze yaw & pitch across Scene 1
    const yaw = kf(f, [
      { f: 0, v: 0.0 },
      { f: 46, v: 0.0 },
      { f: 56, v: -0.08, ease: ease.inOutQuad },
      { f: 65, v: -0.15, ease: ease.inOutQuad },
      { f: 68, v: 0.36, ease: ease.outCubic },
      { f: 78, v: 0.44, ease: ease.inOutQuad },
      { f: 96, v: 0.36, ease: ease.inOutCubic },
      { f: 115, v: 0.32, ease: ease.inOutQuad },
      { f: 128, v: 0.02, ease: ease.inOutCubic },
      { f: 178, v: 0.0 },
      { f: 192, v: -0.06, ease: ease.inOutQuad },
      { f: 204, v: -0.12, ease: ease.inOutQuad },
      { f: 215, v: 0.08, ease: ease.inOutQuad },
      { f: 222, v: 0.2, ease: ease.outQuad },
    ]);

    const pitch = kf(f, [
      { f: 0, v: 0.05 },
      { f: 25, v: 0.05 },
      { f: 50, v: 0.02 },
      { f: 57, v: -0.52, ease: ease.inOutCubic },
      { f: 65, v: -0.58, ease: ease.linear },
      { f: 68, v: -0.15, ease: ease.outCubic },
      { f: 78, v: -0.18, ease: ease.inOutQuad },
      { f: 96, v: -0.08, ease: ease.inOutCubic },
      { f: 124, v: -0.35, ease: ease.inOutCubic },
      { f: 152, v: -0.38, ease: ease.linear },
      { f: 159, v: -0.62, ease: ease.outCubic },
      { f: 184, v: -0.52, ease: ease.inOutQuad },
      { f: 194, v: 0.25, ease: ease.inOutCubic },
      { f: 205, v: 0.56, ease: ease.outCubic },
      { f: 214, v: 0.48, ease: ease.inOutQuad },
      { f: 222, v: 0.25, ease: ease.outQuad },
    ]);

    // Natural expressive blinks at exact observed frames: f50-52, f76-78, f155-157, f205-207
    const blinkAt = (center: number, halfDur = 2.2): number => {
      const d = Math.abs(f - center);
      if (d >= halfDur) return 1;
      const u = d / halfDur;
      return lerp(0.11, 1, ease.inOutQuad(u));
    };
    const eyeOpen = Math.min(
      blinkAt(51, 2.3),
      blinkAt(77, 2.0),
      blinkAt(156, 2.0),
      blinkAt(205, 2.0),
    );

    const eyeHeightScale = kf(f, [
      { f: 0, v: 1.0 },
      { f: 66, v: 1.0 },
      { f: 69, v: 0.84, ease: ease.outQuad },
      { f: 88, v: 0.96, ease: ease.inOutQuad },
      { f: 150, v: 0.94 },
    ]);

    const hpAttached = f >= 67.6;
    const hpVisible = f >= 46;

    // Headphone bounce settle offset right after slam at f68
    const hpDropOffset = hpAttached
      ? kf(f, [
          { f: 67.6, v: -26 },
          { f: 69.5, v: 6, ease: ease.outCubic },
          { f: 73, v: 0, ease: ease.outQuad },
        ])
      : 0;

    // Bot vanishes at f223 as it lands inside the iPhone call banner
    const botVisible = f < 222.8;
    const botState: GrokBotState = {
      x: bx,
      y: by,
      radius: br,
      scaleX,
      scaleY,
      rotation: rot,
      yaw,
      pitch,
      eyeOpen,
      eyeHeightScale,
      eyeRollDeg,
      eyesVisible: f >= 3,
      inverted: false,
      opacity: botVisible ? 1 : 0,
      headphones: {
        visible: hpVisible,
        attached: hpAttached,
        worldX: kf(f, hpWorldXKeys),
        worldY: kf(f, hpWorldYKeys),
        worldScale: kf(f, hpWorldScaleKeys),
        worldRot: kf(f, hpWorldRotKeys),
        dropOffsetY: hpDropOffset,
        opacity: hpVisible ? 1 : 0,
      },
    };
    bot.update(botState);

    // ---- 2. "GIVE YOUR [BOT] A PHONE" (f083–f128) ----
    // Crisp beat-synced word pops matching measured ink counts
    wGive.setAttribute("opacity", f >= 83 && f < 123 ? "1" : "0");
    wYour1.setAttribute("opacity", f >= 86 && f < 125 ? "1" : "0");
    wA.setAttribute("opacity", f >= 90 && f < 128 ? "1" : "0");
    wPhone.setAttribute("opacity", f >= 92 && f < 128 ? "1" : "0");
    // Subtle vertical exit nudge on f121-127
    if (f >= 121 && f < 129) {
      const dyL = seg(f, 121, 125, 0, -14, ease.inQuad);
      const dyR = seg(f, 124, 128, 0, -14, ease.inQuad);
      lineGiveYour.setAttribute("transform", `translate(0 ${fmt(dyL)})`);
      lineAPhone.setAttribute("transform", `translate(0 ${fmt(dyR)})`);
    } else {
      lineGiveYour.setAttribute("transform", "");
      lineAPhone.setAttribute("transform", "");
    }

    // ---- 3. "ITS OWN [GREEN PILL] NUMBER" (f129–f188.5) ----
    // Measured f184..f189: rises off-screen smoothly f183->f188.5 so it's completely gone by f189 (matching REF f189!)
    const ownExitY = seg(f, 183.5, 188.8, 0, -480, ease.inQuad);
    const ownOpacity = f >= 129 && f < 188.8 ? 1 : 0;
    ownNumberGroup.setAttribute("opacity", fmt(ownOpacity));
    ownNumberGroup.setAttribute("transform", `translate(0 ${fmt(ownExitY)})`);

    wIts.setAttribute("opacity", f >= 129 ? "1" : "0");
    wOwn.setAttribute("opacity", f >= 133 ? "1" : "0");
    wNumber.setAttribute("opacity", f >= 137 ? "1" : "0");

    // Pill dimensions: circle 0->49 (f151.5-f155), then expands horizontally to 381x111 (f155-f171)
    const pillW = kf(f, [
      { f: 151.2, v: 0 },
      { f: 155, v: 49, ease: ease.outQuad },
      { f: 162, v: 341, ease: ease.outCubic },
      { f: 171, v: 381, ease: ease.outQuad },
    ]);
    const pillH = kf(f, [
      { f: 151.2, v: 0 },
      { f: 155, v: 49, ease: ease.outQuad },
      { f: 161.5, v: 111, ease: ease.outCubic },
    ]);

    const pillExpandFrac = clamp(pillW / 381, 0, 1);
    // Right edge of "Its own" starts at 930 (natural space before "number" at 952) and parts cleanly to 718;
    // Left edge of "number" starts at 952 and parts cleanly to 1164!
    const leftRightEdgeX = lerp(928, 718, pillExpandFrac);
    const rightLeftEdgeX = lerp(950, 1164, pillExpandFrac);
    itsOwnLeft.setAttribute("transform", `translate(${fmt(leftRightEdgeX)} 0)`);
    numberRight.setAttribute("transform", `translate(${fmt(rightLeftEdgeX)} 0)`);

    if (pillW > 0.5) {
      const pcx = 938;
      const pcy = 333;
      const px = pcx - pillW / 2;
      const py = pcy - pillH / 2;
      const pr = pillH / 2;
      pillGroup.setAttribute("opacity", "1");
      setAttrs(pillRect, { x: fmt(px), y: fmt(py), width: fmt(pillW), height: fmt(pillH), rx: fmt(pr) });
      setAttrs(pillClipRect, { x: fmt(px), y: fmt(py), width: fmt(pillW), height: fmt(pillH), rx: fmt(pr) });
      const iconOp = seg(f, 155.5, 158, 0, 1, ease.outQuad);
      pillIconWrap.setAttribute("opacity", fmt(iconOp));
      for (let i = 0; i < pillDots.length; i++) {
        const dotStart = 156.5 + i * 0.72;
        const dotOp = seg(f, dotStart, dotStart + 1.5, 0, 1, ease.outQuad);
        pillDots[i]!.setAttribute("opacity", fmt(dotOp));
      }
    } else {
      pillGroup.setAttribute("opacity", "0");
    }

    // ---- 4. IPHONE + DYNAMIC ISLAND CALL BANNER (f186–f290) ----
    const phoneY = kf(f, iphoneYKeys);
    iphone.root.setAttribute("opacity", f >= 186 ? "1" : "0");
    if (f >= 186) {
      iphone.setPosition(phoneY, 1);
      // Dynamic Island opens quickly at f197.5->f201 into compact 0.82x incoming-call pill,
      // then smoothly settles to full width 1.00x by f205 (matching iphone_incoming_f208.png full width!)
      const bannerExpand = seg(f, 197.5, 202.5, 0, 1, ease.outCubic);
      const bannerScale = kf(f, [
        { f: 197, v: 0.82 },
        { f: 201, v: 0.88, ease: ease.outQuad },
        { f: 205, v: 1.0, ease: ease.outCubic },
      ]);
      const botLanded = f >= 222.8 ? 1 : 0;
      const botAvatarScale = kf(f, [
        { f: 222.5, v: 0.78 },
        { f: 224.5, v: 1.07, ease: ease.outBackSoft },
        { f: 227.5, v: 1.0, ease: ease.outQuad },
      ]);
      const textMorph = seg(f, 229, 241.5, 0, 1, ease.inOutQuad);
      const activeMorph = seg(f, 229, 235.5, 0, 1, ease.inOutCubic);

      // Inside call banner, white Grok Bot looks lively toward caller/waveform & blinks
      const bannerYaw = kf(f, [
        { f: 223, v: 0.25 },
        { f: 235, v: 0.36, ease: ease.inOutQuad },
        { f: 265, v: 0.32, ease: ease.inOutQuad },
        { f: 285, v: 0.38, ease: ease.inOutQuad },
      ]);
      const bannerPitch = kf(f, [
        { f: 223, v: -0.05 },
        { f: 245, v: -0.14, ease: ease.inOutQuad },
        { f: 270, v: -0.1, ease: ease.inOutQuad },
      ]);
      const bannerBlink = Math.min(blinkAt(246, 2.0), blinkAt(278, 2.0));

      iphone.updateBanner({
        expand: bannerExpand,
        bannerScale,
        botLanded,
        botAvatarScale,
        textMorph,
        activeMorph,
        frame: f,
        botYaw: bannerYaw,
        botPitch: bannerPitch,
        botEyeOpen: bannerBlink,
      });
    }

    // ---- 5. "ANSWERS YOUR CALLS" (f260–f290) ----
    wAnswers.setAttribute("opacity", f >= 260 ? "1" : "0");
    wYour2.setAttribute("opacity", f >= 263 ? "1" : "0");
    wCalls.setAttribute("opacity", f >= 266 ? "1" : "0");
    const ansExitY = seg(f, 283, 290, 0, -24, ease.inQuad);
    answersGroup.setAttribute("transform", `translate(0 ${fmt(ansExitY)})`);
  }

  bindSceneTimeline("scene1-hero", DURATION_SEC, FPS, (localFrame) => {
    renderFrame(localFrame);
  });
}

initScene1();
