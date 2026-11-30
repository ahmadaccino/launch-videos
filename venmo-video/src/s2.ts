import { f, scene, follow } from "./lib";
import { AMOUNT } from "./data/s2";

/** frames 107 -> 246: the amount slams in, is tiled over in yellow, spreads into four shares, a cursor picks one */
export function s2() {
  const { $, $$ } = scene("s2");
  const tl = gsap.timeline({ paused: true });
  const T0 = 107;                                   // this composition's first reference frame
  const at = (frame: number) => f(frame - T0);
  const track = (target: gsap.TweenTarget, prop: string, start: number, values: readonly number[]) => {
    const local = gsap.timeline();
    follow(local, target, prop, 0, values as number[]);
    tl.add(local, at(start));
  };

  /* ---- the amount: each glyph follows its measured centre, all four share one scale ---- */
  const glyphs = $$(".amt b");
  glyphs.forEach((g, i) => {
    gsap.set(g, { xPercent: -50, yPercent: -50, x: AMOUNT.x[i][0], y: AMOUNT.cy[0], scale: 1 });
    track(g, "x", AMOUNT.start, AMOUNT.x[i]);
    track(g, "scale", AMOUNT.start, AMOUNT.scale);
    track(g, "y", AMOUNT.start, AMOUNT.cy);
  });

  /* ---- yellow tiles: four columns, alternately dropping from the top and rising from the bottom, 2 frames apart ---- */
  const GROW = [0, 272, 485, 621, 717, 787, 843, 887, 923, 953, 979, 1000, 1019, 1035, 1049, 1063, 1073, 1080];
  $$(".tile").forEach((t, i) => track(t, "height", 137 + i * 2, GROW));
  // ... then the whole sheet of yellow drains to white
  const DRAIN = [1, 0.985, 0.963, 0.914, 0.84, 0.73, 0.607, 0.504, 0.41, 0.348, 0.295, 0.25, 0.213, 0.18, 0.156, 0.131, 0.11, 0.094,
    0.074, 0.061, 0.053, 0.041, 0.033, 0.025, 0.012, 0.004, 0];
  track($(".tiles"), "opacity", 150, DRAIN);

  /* ---- four shares, each riding its glyph ---- */
  const chips = $$(".chip");
  const OFF = [[87, -155], [18, 121], [-54, -131], [-35.5, 103]];     // chip centre relative to its glyph's centre
  const riders = chips.map((c, i) => {
    gsap.set(c, { xPercent: -50, yPercent: -50 });
    return { el: c, i };
  });
  const ride = () => riders.forEach(({ el, i }) => {
    const gx = Number(gsap.getProperty(glyphs[i], "x")), gy = Number(gsap.getProperty(glyphs[i], "y"));
    gsap.set(el, { x: gx + OFF[i][0], y: gy + OFF[i][1] });
  });
  tl.eventCallback("onUpdate", ride);
  chips.forEach((c, i) => {
    const body = c.querySelector(".pill")!;
    tl.fromTo(body, { opacity: 0, scale: 1.3, filter: "blur(18px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: f(11), ease: "power2.out" }, at([161, 164, 166, 168][i]));
  });

  /* ---- cursor: in from the top-left corner, settles on the fourth share, clicks ---- */
  const cursor = $(".cursor");
  const PATH: [number, number, number][] = [        // [frame, x, y] of the arrow's tip
    [168, 10, -40], [170, 150, 40], [172, 370, 192], [174, 586, 432], [176, 860, 640], [178, 1000, 700], [180, 1090, 722],
    [182, 1160, 734], [184, 1229, 734], [186, 1286, 732], [188, 1344, 726], [190, 1400, 712], [192, 1438, 694], [194, 1456, 676],
    [196, 1465, 664], [200, 1468, 658], [220, 1464, 657],
  ];
  gsap.set(cursor, { x: PATH[0][1], y: PATH[0][2], autoAlpha: 0 });
  tl.set(cursor, { autoAlpha: 1 }, at(168));
  for (let i = 1; i < PATH.length; i++) {
    const [fa] = PATH[i - 1], [fb, x, y] = PATH[i];
    tl.to(cursor, { x, y, duration: f(fb - fa), ease: "none" }, at(fa));
  }
  // hover: the share under the cursor swells
  const hot = chips[3].querySelector(".pill")!;
  tl.to(hot, { scale: 1.12, duration: f(10), ease: "power2.out" }, at(186));
  // click: quick dip, and a soft ring washes out from the share
  tl.to(cursor, { scale: 0.86, duration: f(3), ease: "power1.in", transformOrigin: "0 0" }, at(217))
    .to(cursor, { scale: 1, duration: f(5), ease: "power2.out" }, at(220));
  const ring = chips[3].querySelector(".ring")!;
  tl.fromTo(ring, { opacity: 0, scale: 1 }, { opacity: 0.7, scale: 1.22, duration: f(5), ease: "power1.out" }, at(219))
    .to(ring, { opacity: 0, scale: 1.6, duration: f(12), ease: "power1.out" }, at(224));
  // from f221 the sky carries everything up; the cursor goes with its share
  track(cursor, "y", 220, [657, 657, 656, 655, 653, 651, 650, 648, 646, 644, 641, 638, 635, 631, 627, 621, 615, 607, 597, 583, 565, 540, 510, 470, 420, 360]);

  /* ---- everything thins out into the cloud ---- */
  tl.to($(".stage"), { opacity: 0, duration: f(11), ease: "none" }, at(240));
  ride();
  return tl;
}
