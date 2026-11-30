import { EASE, clamp01, frameToSec, lerp } from "../lib/easings";

interface StreamItem {
  id: string;
  startFrame: number; // local frame relative to global f546
  endFrame: number;
}

/**
 * Exact streaming schedule measured from ref/frames (local frame = global - 546):
 *   f608 (62): Worked for 38s + P1 line 1 starts
 *   f626 (80): P1 line 2
 *   f643 (97): Table header
 *   f653 (107): Row 1 BLACK25
 *   f661 (115): Row 2 FRIDAY20
 *   f668 (122): Row 3 MEMBER10
 *   f675 (129): Row 4 RUN15
 *   f686 (140): P2 line 1
 *   f700 (154): P2 line 2
 *   f722 (176): Bullet 1
 *   f736 (190): Bullet 2
 */
const STREAM_ITEMS: StreamItem[] = [
  { id: "s4-p1-l1", startFrame: 62, endFrame: 76 },
  { id: "s4-p1-l2", startFrame: 80, endFrame: 93 },
  { id: "s4-thead", startFrame: 97, endFrame: 106 },
  { id: "s4-row-1", startFrame: 107, endFrame: 118 },
  { id: "s4-row-2", startFrame: 115, endFrame: 126 },
  { id: "s4-row-3", startFrame: 122, endFrame: 133 },
  { id: "s4-row-4", startFrame: 129, endFrame: 140 },
  { id: "s4-p2-l1", startFrame: 140, endFrame: 155 },
  { id: "s4-p2-l2", startFrame: 153, endFrame: 168 },
  { id: "s4-b1", startFrame: 176, endFrame: 192 },
  { id: "s4-b2", startFrame: 189, endFrame: 207 },
];

function applySoftMask(el: HTMLElement, progress: number): void {
  if (progress <= 0) {
    el.style.opacity = "0";
    el.style.webkitMaskImage = "none";
    el.style.maskImage = "none";
    return;
  }
  el.style.opacity = "1";
  if (progress >= 1) {
    el.style.webkitMaskImage = "none";
    el.style.maskImage = "none";
    return;
  }
  // Soft feathered leading edge (~10% gradient ramp) matching ChatGPT token fade-in
  const lead = progress * 110;
  const solid = Math.max(0, lead - 10);
  const grad = `linear-gradient(90deg, #000 0%, #000 ${solid.toFixed(2)}%, transparent ${lead.toFixed(2)}%)`;
  el.style.webkitMaskImage = grad;
  el.style.maskImage = grad;
}

function applyShimmer(el: HTMLElement, centerPct: number, active: boolean): void {
  if (!active) {
    el.style.backgroundImage = "none";
    el.style.color = "#8c8c8c";
    return;
  }
  const left = centerPct - 18;
  const right = centerPct + 18;
  el.style.color = "transparent";
  el.style.backgroundImage = `linear-gradient(90deg, #7c7c7c 0%, #7c7c7c ${left.toFixed(1)}%, #ffffff ${centerPct.toFixed(1)}%, #7c7c7c ${right.toFixed(1)}%, #7c7c7c 100%)`;
}

function initScene4(): void {
  const viewport = document.getElementById("s4-viewport") as HTMLElement;
  const tool1 = document.getElementById("s4-tool-1") as HTMLElement;
  const tool2 = document.getElementById("s4-tool-2") as HTMLElement;
  const streamEls = STREAM_ITEMS.map((item) => ({
    item,
    el: document.getElementById(item.id) as HTMLElement,
  }));

  const updateDynamic = (t: number): void => {
    // 1. Shimmer sweep on tool call rows during local f32..f64 (0.533s..1.067s)
    const shimmerActive = t >= frameToSec(30) && t <= frameToSec(64);
    if (shimmerActive) {
      const p1 = clamp01((t - frameToSec(32)) / frameToSec(28));
      const p2 = clamp01((t - frameToSec(38)) / frameToSec(26));
      applyShimmer(tool1, lerp(-15, 115, p1), true);
      applyShimmer(tool2, lerp(-15, 115, p2), true);
    } else {
      applyShimmer(tool1, 0, false);
      applyShimmer(tool2, 0, false);
    }

    // 2. Soft-feathered streaming reveal for every line/row
    for (const { item, el } of streamEls) {
      const startT = frameToSec(item.startFrame);
      const durT = frameToSec(item.endFrame - item.startFrame);
      const p = clamp01((t - startT) / durT);
      applySoftMask(el, p);
    }

    // 3. Exit vertical blur & fade on f264..f284 (global f810..f830)
    const exitP = clamp01((t - frameToSec(264)) / frameToSec(20));
    if (exitP > 0) {
      const e = EASE.expoIn(exitP);
      viewport.style.filter = `blur(${(e * 7).toFixed(2)}px)`;
      viewport.style.opacity = lerp(1, 0.35, e).toFixed(3);
    } else {
      viewport.style.filter = "none";
      viewport.style.opacity = "1";
    }
  };

  const tl = gsap.timeline({ paused: true });

  // User bubble fades in & slides up (f548..f590 = local 2..44)
  tl.fromTo(
    "#s4-bubble",
    { opacity: 0 },
    { opacity: 1, duration: frameToSec(8), ease: EASE.power2Out },
    frameToSec(2),
  );
  tl.fromTo(
    "#s4-bubble",
    { y: 54 },
    { y: 0, duration: frameToSec(42), ease: EASE.expoOut },
    frameToSec(2),
  );

  // Dark response card fades in & rises slightly (f574..f592 = local 28..46)
  tl.fromTo(
    "#s4-card",
    { opacity: 0, y: 26 },
    { opacity: 1, y: 0, duration: frameToSec(18), ease: EASE.snappyOut },
    frameToSec(28),
  );

  // "Worked for 38s" fades in at f608 (local 62)
  tl.fromTo(
    "#s4-worked",
    { opacity: 0 },
    { opacity: 1, duration: frameToSec(8), ease: EASE.power2Out },
    frameToSec(61),
  );

  // Divider above bullets fades in at f720 (local 174)
  tl.fromTo(
    "#s4-divider",
    { opacity: 0 },
    { opacity: 1, duration: frameToSec(8), ease: EASE.power2Out },
    frameToSec(174),
  );

  // Action icons row fades in at f755 (local 209)
  tl.fromTo(
    "#s4-actions",
    { opacity: 0, y: 6 },
    { opacity: 1, y: 0, duration: frameToSec(10), ease: EASE.power2Out },
    frameToSec(209),
  );

  // Smooth scroll up: f680..f760 (local 134..214 = 1.333s, dy = -242px, cubic-bezier(0.56, 0, 0.34, 1))
  tl.fromTo(
    viewport,
    { y: 0 },
    { y: -242, duration: frameToSec(80), ease: EASE.scrollInOut },
    frameToSec(134),
  );

  // Exit upward whip: f800..f830 (local 254..284 = 0.500s, expo.in)
  tl.to(
    viewport,
    { y: -525, duration: frameToSec(30), ease: EASE.expoIn },
    frameToSec(254),
  );

  const proxy = { t: 0 };
  tl.fromTo(
    proxy,
    { t: 0 },
    {
      t: 4.75,
      duration: 4.75,
      ease: "none",
      onUpdate: () => updateDynamic(proxy.t),
    },
    0,
  );

  updateDynamic(0);
  window.__timelines["scene-4-chat"] = tl;
  tl.seek(0);
}

initScene4();
