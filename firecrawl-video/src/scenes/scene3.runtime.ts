import { EASE, frameToSec } from "../lib/easings";

function initScene3(): void {
  const tl = gsap.timeline({ paused: true });

  // Word-by-word snappy slide-in from right (cubic-bezier(0.19, 1, 0.22, 1))
  // Local frame 0 = global f402 (6.700s). Words appear ON at their exact onset frame.
  tl.fromTo(
    "#s3-w-check",
    { x: 27, opacity: 1 },
    { x: 0, opacity: 1, duration: frameToSec(35), ease: EASE.sharpOut },
    0,
  );

  const wordEntrances: Array<[string, number, number, number]> = [
    ["#s3-w-30k", 15, 26, 28],
    ["#s3-w-stores", 24, 24, 24],
    ["#s3-w-in", 36, 20, 20],
    ["#s3-w-one", 45, 20, 20],
    ["#s3-w-call", 54, 20, 20],
  ];

  for (const [sel, fStart, xOffset, durFrames] of wordEntrances) {
    tl.set(sel, { opacity: 0 }, 0);
    tl.set(sel, { opacity: 1 }, frameToSec(fStart - 0.5));
    tl.fromTo(
      sel,
      { x: xOffset },
      { x: 0, duration: frameToSec(durFrames), ease: EASE.sharpOut },
      frameToSec(fStart),
    );
  }

  // Upward exit acceleration (f515..f545 = local 113..143, power4.in)
  tl.fromTo(
    "#s3-type",
    { y: 0 },
    { y: -36, duration: frameToSec(30), ease: EASE.power4In },
    frameToSec(113),
  );

  // Clean black cut at f546 (local 144 = 2.400s)
  tl.set("#s3-type", { opacity: 0 }, frameToSec(143.5));

  window.__timelines["scene-3-stores"] = tl;
  tl.seek(0);
}

initScene3();
