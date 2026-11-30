import { EASE, clamp01, frameToSec, lerp } from "../lib/easings";

const CARD_COUNT = 6;
const CYLINDER_RADIUS = 300;
const SLOT_ANGLE_DEG = 24.8;

/**
 * Exact measured slot crossings in Scene 2 (local time t = global - 3.350s):
 *   t=0.00s (f201): -0.78
 *   t=0.25s (f216):  0.00 (Walmart)
 *   t=0.55s (f234):  1.00 (Sephora)
 *   t=0.87s (f253):  2.00 (Target)
 *   t=1.27s (f277):  3.00 (Nike)
 *   t=1.75s (f306):  4.00 (Amazon)
 *   t=3.00s (f381):  5.00 (Best Buy — settled)
 *
 * Smooth single deceleration curve: -0.78 + 5.78 * (1 - (1 - u)^2.38)
 */
function wheelSlotAt(t: number): number {
  const u = clamp01(t / 3.0);
  const eased = 1 - Math.pow(1 - u, 2.38);
  return -0.78 + 5.78 * eased;
}

function initScene2(): void {
  const copyEl = document.getElementById("s2-copy") as HTMLElement;
  const viewportEl = document.getElementById("s2-wheel-viewport") as HTMLElement;
  const cardEls = Array.from(document.querySelectorAll<HTMLElement>(".s2-wheel-card"));

  const updateWheel = (t: number): void => {
    const fadeIn = EASE.power2Out(clamp01(t / frameToSec(34)));
    viewportEl.style.opacity = String(fadeIn);

    const activeSlot = wheelSlotAt(t);

    for (let i = 0; i < cardEls.length; i++) {
      const el = cardEls[i];
      // Shortest signed cyclic distance in [-3, +3)
      let diff = ((i - activeSlot) % CARD_COUNT + CARD_COUNT) % CARD_COUNT;
      if (diff >= CARD_COUNT / 2) diff -= CARD_COUNT;

      const absD = Math.abs(diff);
      const deg = diff * SLOT_ANGLE_DEG;
      const rad = (deg * Math.PI) / 180;

      // Project onto a 3D vertical cylinder
      const y = CYLINDER_RADIUS * Math.sin(rad);
      const z = CYLINDER_RADIUS * (Math.cos(rad) - 1);
      const scale = lerp(1.0, 0.87, clamp01(absD / 2.2));

      // Focus weight: 1 when centered, drops smoothly off-center
      const focus = clamp01(1 - absD / 0.85);
      const opacity =
        absD < 0.01
          ? 1
          : absD < 1.0
            ? lerp(1.0, 0.62, absD)
            : absD < 2.0
              ? lerp(0.62, 0.36, absD - 1.0)
              : lerp(0.36, 0.14, clamp01(absD - 2.0));

      el.style.transform = `translate3d(0px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${(-deg).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(20 - absD * 5));
      el.style.background = focus > 0.5 ? "#1f1f1f" : "#151515";
      el.style.borderColor = `rgba(255, 255, 255, ${lerp(0.06, 0.22, focus).toFixed(3)})`;
    }
  };

  const tl = gsap.timeline({ paused: true });

  // Entire left copy slides smoothly from +113px -> 0 (f201..f255, expo.out)
  tl.fromTo(
    copyEl,
    { x: 113 },
    { x: 0, duration: frameToSec(54), ease: EASE.expoOut },
    0,
  );

  // "coupon" appears at f222 (local 0.350s)
  tl.fromTo(
    "#s2-w-coupon",
    { opacity: 0 },
    { opacity: 1, duration: frameToSec(3), ease: "none" },
    frameToSec(21),
  );

  // "codes tracked" appears at f237 (local 0.600s)
  tl.fromTo(
    "#s2-w-codes",
    { opacity: 0 },
    { opacity: 1, duration: frameToSec(3), ease: "none" },
    frameToSec(36),
  );

  const proxy = { t: 0 };
  tl.fromTo(
    proxy,
    { t: 0 },
    {
      t: 3.35,
      duration: 3.35,
      ease: "none",
      onUpdate: () => updateWheel(proxy.t),
    },
    0,
  );

  updateWheel(0);
  window.__timelines["scene-2-coupons"] = tl;
  tl.seek(0);
}

initScene2();
