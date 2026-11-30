import { EASE, clamp01, frameToSec, interpolatePathNumbers } from "../lib/easings";
import flameKeyframes from "../lib/flame-keyframes.json";

const FLAME_MORPH_DURATION = 0.9333;

function sampleFlamePath(t: number): string {
  const frames = flameKeyframes.frames;
  const count = frames.length - 1;
  if (t <= 0 || t >= FLAME_MORPH_DURATION) {
    return interpolatePathNumbers(flameKeyframes.template, frames[0], frames[0], 0);
  }
  const u = clamp01(t / FLAME_MORPH_DURATION);
  const scaled = u * count;
  const idx = Math.min(count - 1, Math.floor(scaled));
  const localT = scaled - idx;
  return interpolatePathNumbers(flameKeyframes.template, frames[idx], frames[idx + 1], localT);
}

function initScene6(): void {
  const flamePath = document.getElementById("s6-flame-path") as unknown as SVGPathElement;
  const wordmarkWrap = document.getElementById("s6-wordmark-wrap") as HTMLElement;

  const updateVectorOutro = (t: number): void => {
    // 1. Deterministic vector path morph of the official Firecrawl flame (0.00s..0.933s)
    flamePath.setAttribute("d", sampleFlamePath(t));

    // 2. Soft-feathered horizontal linear-gradient mask wipe across "Firecrawl" wordmark
    // Measured: starts revealing at local f2 (f977 = 0.033s), finishes at local f24 (f999 = 0.400s)
    const wipeU = clamp01((t - frameToSec(2)) / frameToSec(22));
    const wipeP = EASE.quintOut(wipeU);
    if (wipeP <= 0) {
      wordmarkWrap.style.opacity = "0";
      wordmarkWrap.style.webkitMaskImage = "none";
      wordmarkWrap.style.maskImage = "none";
    } else if (wipeP >= 1) {
      wordmarkWrap.style.opacity = "1";
      wordmarkWrap.style.webkitMaskImage = "none";
      wordmarkWrap.style.maskImage = "none";
    } else {
      wordmarkWrap.style.opacity = "1";
      const lead = wipeP * 118;
      const solid = Math.max(0, lead - 18);
      const grad = `linear-gradient(90deg, #000 0%, #000 ${solid.toFixed(2)}%, transparent ${lead.toFixed(2)}%)`;
      wordmarkWrap.style.webkitMaskImage = grad;
      wordmarkWrap.style.maskImage = grad;
    }
  };

  const tl = gsap.timeline({ paused: true });

  // Local frame 0 = global f975 (16.250s)
  // Entire lockup (flame + wordmark) slides left together (cx: 610 -> 445, dx = +165 -> 0)
  // while the wordmark unmasks smoothly to the right of the flame — zero overlap!
  tl.fromTo(
    "#s6-lockup",
    { x: 165 },
    { x: 0, duration: frameToSec(34), ease: EASE.quintOut },
    0,
  );

  const proxy = { t: 0 };
  tl.fromTo(
    proxy,
    { t: 0 },
    {
      t: 3.0,
      duration: 3.0,
      ease: "none",
      onUpdate: () => updateVectorOutro(proxy.t),
    },
    0,
  );

  updateVectorOutro(0);
  window.__timelines["scene-6-outro"] = tl;
  tl.seek(0);
}

initScene6();
