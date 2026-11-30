import { EASE, clamp01, frameToSec, lerp } from "../lib/easings";

const DOT_X = 1164;
const DOT_Y = 300;
const DOT_SIZE = 26;
const DOT_CX = DOT_X + DOT_SIZE / 2; // 1177
const DOT_CY = DOT_Y + DOT_SIZE / 2; // 313

function initScene5(): void {
  const rect = document.getElementById("s5-period-rect") as unknown as SVGRectElement;

  const updateVectorPeriod = (t: number): void => {
    // 1. Before f875 (local f44): hidden
    if (t < frameToSec(44)) {
      rect.setAttribute("width", "0");
      rect.setAttribute("height", "0");
      return;
    }

    // 2. Period square pop-in: local f44..f53 (global f875..f884)
    if (t < frameToSec(124)) {
      const popP = EASE.snappyOut(clamp01((t - frameToSec(44)) / frameToSec(9)));
      const size = lerp(10, DOT_SIZE, popP);
      const x = DOT_CX - size / 2;
      const y = DOT_CY - size / 2;
      rect.setAttribute("x", x.toFixed(2));
      rect.setAttribute("y", y.toFixed(2));
      rect.setAttribute("width", size.toFixed(2));
      rect.setAttribute("height", size.toFixed(2));
      return;
    }

    // 3. Vector morph expansion: local f124..f142 (global f955..f973, 0.300s)
    // Geometric exponential scale growth calibrated to hit f964 (l=1106), f969 (l=594), f973 (l=0)
    const u = clamp01((t - frameToSec(124)) / frameToSec(18));
    const uWarp = Math.pow(u, 1.175);
    const logP = 0.25 * uWarp + 0.75 * EASE.power2InOut(uWarp);
    const size = DOT_SIZE * Math.pow(95, logP);
    const cx = lerp(DOT_CX, 1185, clamp01(u * 1.6));
    const cy = lerp(DOT_CY, 276, clamp01(u * 1.5));
    const x = cx - size / 2;
    const y = cy - size / 2;
    rect.setAttribute("x", x.toFixed(2));
    rect.setAttribute("y", y.toFixed(2));
    rect.setAttribute("width", size.toFixed(2));
    rect.setAttribute("height", size.toFixed(2));
  };

  const tl = gsap.timeline({ paused: true });

  // Local frame 0 = global f831 (13.850s)
  // Row 1 starts lower (y=+75px -> y=110 on screen) and bright white
  tl.set("#s5-row-1", { y: 75, opacity: 1 }, 0);
  tl.set("#s5-row-2", { y: 35 }, 0);

  // "Now" slides in from right at f831 (local f0)
  tl.fromTo(
    "#s5-w-now",
    { x: 24, opacity: 1 },
    { x: 0, opacity: 1, duration: frameToSec(28), ease: EASE.sharpOut },
    0,
  );

  // "in" appears at f840 (local f9)
  tl.set("#s5-w-in", { opacity: 0 }, 0);
  tl.set("#s5-w-in", { opacity: 1 }, frameToSec(8.5));
  tl.fromTo(
    "#s5-w-in",
    { x: 22 },
    { x: 0, duration: frameToSec(24), ease: EASE.sharpOut },
    frameToSec(9),
  );

  // "the" appears at f850 (local f19)
  tl.set("#s5-w-the", { opacity: 0 }, 0);
  tl.set("#s5-w-the", { opacity: 1 }, frameToSec(18.5));
  tl.fromTo(
    "#s5-w-the",
    { x: 22 },
    { x: 0, duration: frameToSec(22), ease: EASE.sharpOut },
    frameToSec(19),
  );

  // At f861..f895 (local f30..f64): "Now in the" shifts smoothly upward (y: 75 -> 0) & dims to translucent peach-white!
  tl.fromTo(
    "#s5-row-1",
    { y: 75 },
    { y: 0, duration: frameToSec(34), ease: EASE.quintOut },
    frameToSec(30),
  );
  tl.fromTo(
    "#s5-row-1",
    { opacity: 1 },
    { opacity: 0.48, duration: frameToSec(4), ease: EASE.power2Out },
    frameToSec(32),
  );

  // Row 2 rises into place concurrently from f864..f895 (local f33..f64)
  tl.fromTo(
    "#s5-row-2",
    { y: 35 },
    { y: 0, duration: frameToSec(31), ease: EASE.quintOut },
    frameToSec(33),
  );

  // "Firecrawl" enters at f864 (local f33) sliding left from +44px -> 0
  tl.set("#s5-w-firecrawl", { opacity: 0 }, 0);
  tl.set("#s5-w-firecrawl", { opacity: 1 }, frameToSec(32.5));
  tl.fromTo(
    "#s5-w-firecrawl",
    { x: 44 },
    { x: 0, duration: frameToSec(36), ease: EASE.power3Out },
    frameToSec(33),
  );

  // "plugin" enters at f876 (local f45) sliding left from +40px -> 0
  tl.set("#s5-w-plugin", { opacity: 0 }, 0);
  tl.set("#s5-w-plugin", { opacity: 1 }, frameToSec(44.5));
  tl.fromTo(
    "#s5-w-plugin",
    { x: 38 },
    { x: 0, duration: frameToSec(22), ease: EASE.quintOut },
    frameToSec(45),
  );

  // Subtle upward camera drift of "Now in the / Firecrawl plugin" as the period expands (f955..f973)
  tl.fromTo(
    "#s5-type",
    { y: 0 },
    { y: -24, duration: frameToSec(18), ease: EASE.power2InOut },
    frameToSec(124),
  );

  const proxy = { t: 0 };
  tl.fromTo(
    proxy,
    { t: 0 },
    {
      t: 2.4,
      duration: 2.4,
      ease: "none",
      onUpdate: () => updateVectorPeriod(proxy.t),
    },
    0,
  );

  updateVectorPeriod(0);
  window.__timelines["scene-5-plugin"] = tl;
  tl.seek(0);
}

initScene5();
