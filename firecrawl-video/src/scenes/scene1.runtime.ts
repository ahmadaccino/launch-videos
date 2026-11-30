import { EASE, clamp01, frameToSec, lerp } from "../lib/easings";

const CARD_GAP = 11;
const HERO_INDEX = 5; // AirPods Max
const HERO_BASE_WIDTH = 158;
const HERO_EXPANDED_WIDTH = 210;
const BASE_HEIGHT = 172;
const HERO_EXPANDED_HEIGHT = 306;

function initScene1(): void {
  const headline = document.getElementById("s1-headline") as HTMLElement;
  const carouselWrap = document.getElementById("s1-carousel-wrap") as HTMLElement;
  const cardEls = Array.from(document.querySelectorAll<HTMLElement>(".s1-card"));
  const baseWidths = cardEls.map((el) => Number(el.dataset.baseWidth || "150"));

  const heroEl = cardEls[HERO_INDEX];
  const heroNameEl = heroEl.querySelector(".s1-card-name") as HTMLElement;
  const heroPriceEl = heroEl.querySelector(".s1-card-price") as HTMLElement;
  const heroOrigEl = heroEl.querySelector(".s1-card-orig") as HTMLElement;
  const heroBadgeEl = heroEl.querySelector(".s1-card-badge") as HTMLElement;
  const heroMetaEl = heroEl.querySelector(".s1-card-meta") as HTMLElement;

  const updateCarousel = (t: number): void => {
    // 1. Carousel radial fade-in from f22 (0.367s) to f58 (0.967s)
    const fadeP = clamp01((t - frameToSec(22)) / frameToSec(36));
    const fadeEased = EASE.power2Out(fadeP);
    carouselWrap.style.opacity = String(fadeEased);

    // 2. Hero (AirPods Max) card expansion morph from f80 (1.333s) to f145 (2.417s), power3.out
    const heroP = EASE.power3Out(clamp01((t - frameToSec(80)) / frameToSec(65)));

    // 3. Horizontal scroll deceleration: Le Creuset moves from cx~615 -> cx~86 at f175
    const scrollP = EASE.power3Out(clamp01((t - frameToSec(14)) / frameToSec(155)));
    const heroCenterX = lerp(1240, 641.5, scrollP);

    // Compute current widths & layout lefts relative to heroCenterX
    const widths = baseWidths.map((bw, idx) =>
      idx === HERO_INDEX ? lerp(HERO_BASE_WIDTH, HERO_EXPANDED_WIDTH, heroP) : bw,
    );

    // Compute horizontal positions anchored to heroCenterX
    const xs = new Array<number>(cardEls.length).fill(0);
    xs[HERO_INDEX] = heroCenterX - widths[HERO_INDEX] / 2;
    for (let i = HERO_INDEX - 1; i >= 0; i--) {
      xs[i] = xs[i + 1] - CARD_GAP - widths[i];
    }
    for (let i = HERO_INDEX + 1; i < cardEls.length; i++) {
      xs[i] = xs[i - 1] + widths[i - 1] + CARD_GAP;
    }

    // Center reveal mask radius grows from 120px to 900px during fade-in
    const revealRadius = lerp(90, 900, fadeEased);

    for (let i = 0; i < cardEls.length; i++) {
      const el = cardEls[i];
      const w = widths[i];
      const cx = xs[i] + w / 2;
      const dist = Math.abs(cx - 640);

      // Subtle radial reveal opacity per card during entrance
      const cardReveal =
        fadeP >= 1 ? 1 : clamp01(1 - Math.max(0, dist - revealRadius * 0.55) / (revealRadius * 0.65));

      if (i === HERO_INDEX) {
        const h = lerp(BASE_HEIGHT, HERO_EXPANDED_HEIGHT, heroP);
        el.style.width = `${w.toFixed(2)}px`;
        el.style.height = `${h.toFixed(2)}px`;
        el.style.transform = `translate3d(${xs[i].toFixed(2)}px, 0px, 0)`;
        el.style.zIndex = "10";
        el.style.opacity = String(cardReveal);
        el.style.background = heroP > 0.05 ? "#1b1b1b" : "#141414";
        el.style.borderColor = heroP > 0.05 ? `rgba(255,255,255,${lerp(0.08, 0.16, heroP).toFixed(3)})` : "#222222";
        el.style.padding = `${lerp(8, 10, heroP).toFixed(2)}px`;
        heroMetaEl.style.padding = `${lerp(7, 11, heroP).toFixed(2)}px ${lerp(3, 5, heroP).toFixed(2)}px ${lerp(1, 4, heroP).toFixed(2)}px`;
        heroNameEl.style.fontSize = `${lerp(11, 15.5, heroP).toFixed(2)}px`;
        heroPriceEl.style.fontSize = `${lerp(15.5, 25, heroP).toFixed(2)}px`;
        heroOrigEl.style.fontSize = `${lerp(10, 12.5, heroP).toFixed(2)}px`;
        heroBadgeEl.style.fontSize = `${lerp(9.5, 11.5, heroP).toFixed(2)}px`;
        heroBadgeEl.style.padding = `${lerp(2, 3.5, heroP).toFixed(1)}px ${lerp(5.5, 8, heroP).toFixed(1)}px`;
      } else {
        // Non-hero cards get a gentle center spotlight bump as they pass through x=640 before hero takes over
        const passWeight = Math.exp(-(dist * dist) / (2 * 115 * 115)) * (1 - heroP * 0.95);
        const h = BASE_HEIGHT + passWeight * 28;
        const scale = 1 + passWeight * 0.05;
        el.style.width = `${w.toFixed(2)}px`;
        el.style.height = `${h.toFixed(2)}px`;
        el.style.transform = `translate3d(${xs[i].toFixed(2)}px, 0px, 0) scale(${scale.toFixed(4)})`;
        el.style.zIndex = passWeight > 0.3 ? "6" : "2";
        el.style.opacity = String(cardReveal);
        el.style.borderColor = `rgba(255,255,255,${lerp(0.07, 0.14, passWeight).toFixed(3)})`;
      }
    }
  };

  const tl = gsap.timeline({ paused: true });

  // Headline container rises smoothly from y+72 -> 0 on f9..f50 (expo.out)
  tl.fromTo(
    headline,
    { y: 72 },
    { y: 0, duration: frameToSec(41), ease: EASE.expoOut },
    frameToSec(9),
  );

  // Word-by-word crisp entrances (line 1)
  const wordStarts: Array<[string, number]> = [
    ["#s1-w-introducing", 9],
    ["#s1-w-black", 18],
    ["#s1-w-friday", 27],
    ["#s1-w-deals", 37],
    ["#s1-w-for", 47],
    ["#s1-w-agents", 70],
  ];
  for (const [sel, f] of wordStarts) {
    tl.fromTo(
      sel,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: frameToSec(8), ease: EASE.snappyOut },
      frameToSec(f),
    );
  }

  // 6 agent squircle icons staggered smooth fade & pop-in matching measured brightness at f60
  const iconStartFrames = [49, 52, 56, 59, 62, 65];
  for (let idx = 1; idx <= 6; idx++) {
    const startFrame = iconStartFrames[idx - 1];
    tl.fromTo(
      `#s1-icon-${idx}`,
      { opacity: 0, scale: 0.84, y: 6 },
      { opacity: 1, scale: 1, y: 0, duration: frameToSec(19), ease: EASE.power2Out },
      frameToSec(startFrame),
    );
  }

  // Scene 1 exit whip: headline accelerates upward f192..f200
  tl.to(
    headline,
    { y: -36, duration: frameToSec(9), ease: EASE.power4In },
    frameToSec(192),
  );

  // Continuous deterministic driver for the product carousel over the full 3.35s
  const proxy = { t: 0 };
  tl.fromTo(
    proxy,
    { t: 0 },
    {
      t: 3.35,
      duration: 3.35,
      ease: "none",
      onUpdate: () => updateCarousel(proxy.t),
    },
    0,
  );

  updateCarousel(0);
  window.__timelines["scene-1-intro"] = tl;
  tl.seek(0);
}

initScene1();
