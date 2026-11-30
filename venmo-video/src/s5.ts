import { f, scene, follow } from "./lib";

/** frames 371 -> 452: rows of pills slide in opposite directions; four picture strips wipe over them; the badge flips in */
export function s5() {
  const { root, $, $$ } = scene("s5");
  const tl = gsap.timeline({ paused: true });
  const T0 = 371;
  const at = (frame: number) => f(frame - T0);
  const track = (target: gsap.TweenTarget, prop: string, start: number, values: number[]) => {
    const local = gsap.timeline();
    follow(local, target, prop, 0, values);
    tl.add(local, at(start));
  };

  /* ---- build the rows: [wide pill 579] 40 [circle 200] 40, repeating every 859px ---- */
  const PERIOD = 859, WIDE = 579, DOT = 200, GAP = 40;
  const ROW_Y = [15, 226, 441, 653, 868];
  // x of a wide pill's left edge at f396, and which wide pill (counted from that one) carries the word
  const ANCHOR = [800, 443, 875, 618, 497];
  const WORD = ["", "fast", "simple", "secure", ""];
  const ARROWS = [[135, 0], [-45, -45], [0, 180], [-90, 90], [-90, 0]];       // resting headings of the two visible circles (deg, 0 = right)
  const rows = $$(".row");
  rows.forEach((row, r) => {
    gsap.set(row, { y: ROW_Y[r] });
    for (let k = -2; k <= 3; k++) {
      const x = ANCHOR[r] + k * PERIOD;
      const wide = document.createElement("div");
      wide.className = "pill";
      wide.style.left = x + "px";
      if (k === 0 && WORD[r]) { wide.classList.add("word"); wide.textContent = WORD[r]; }
      else { wide.classList.add("sym"); wide.textContent = "$ € £ ₹ ₽"; }
      row.appendChild(wide);
      const dot = document.createElement("div");
      dot.className = "dot";
      dot.style.left = x + WIDE + GAP + "px";
      dot.innerHTML = '<svg viewBox="0 0 100 100"><path d="M24 50h52M56 30l20 20-20 20" /></svg>';
      dot.dataset.rest = String(ARROWS[r][Math.abs(k) % 2]);
      row.appendChild(dot);
    }
  });

  /* ---- each row's slide: measured left edge of one pill, per frame from f372, relative to its f396 position ---- */
  const SLIDE: number[][] = [
    [486, 573, 628, 666, 694, 716, 734, 748, 760, 772, 780, 786, 792, 797, 802, 808, 812, 814, 817, 820, 822, 826, 828, 829, 831, 834, 834, 836, 838, 840, 840, 842, 844, 846, 846, 848, 850, 850, 852, 854, 855, 856, 858, 860, 861, 862, 864, 866, 867],
    [736, 670, 628, 598, 576, 560, 546, 536, 528, 520, 514, 508, 504, 500, 496, 492, 490, 486, 484, 482, 480, 478, 478, 476, 474, 472, 472, 470, 470, 468, 466, 466, 464, 464, 462, 462, 460, 460, 458, 456, 456, 454, 454, 452, 452, 450, 449, 448, 446],
    [195, 158, 134, 118, 106, 96, 90, 83, 78, 74, 70, 67, 64, 62, 60, 58, 56, 56, 54, 52, 51, 50, 49, 48, 48, 48, 46, 46, 45, 44, 44, 43, 42, 42, 41, 40, 40, 40, 39, 38, 38, 38, 36, 36, 35, 34, 34, 34, 32],
    [512, 546, 568, 584, 596, 604, 612, 616, 622, 625, 628, 631, 634, 636, 638, 639, 642, 642, 644, 646, 646, 648, 648, 648, 649, 650, 651, 651, 652, 652, 653, 654, 654, 655, 656, 656, 656, 657, 658, 658, 659, 659, 660, 660, 661, 662, 662, 663, 664],
    [1000, 914, 832, 774, 732, 699, 672, 651, 633, 618, 606, 595, 586, 578, 570, 564, 558, 552, 548, 544, 540, 536, 533, 530, 528, 524, 522, 520, 517, 515, 513, 510, 508, 506, 504, 502, 500, 498, 496, 493, 491, 489, 487, 484, 482, 480, 478, 476, 474],
  ];
  rows.forEach((row, r) => {
    const s = SLIDE[r], ref = s[24];                       // f396 is index 24
    const rel = s.map((v) => v - ref);
    gsap.set(row, { x: rel[0] + (rel[0] - rel[1]) });
    track(row, "x", 371, [rel[0] + (rel[0] - rel[1]), ...rel]);
    tl.to(row, { x: rel[rel.length - 1] + (rel[rel.length - 1] - rel[rel.length - 2]) * 30, duration: f(30), ease: "none" }, at(420));
  });

  /* ---- currency pills shuffle before they settle ---- */
  const SYMS = ["$", "€", "£", "₹", "₽", "%", "&", "₺", "₿", "₸", "₾", "₭", "*", "(", ")", ","];
  const syms = $$(".sym");
  const roll = { i: 0 };
  const paint = () => {
    const step = Math.floor(roll.i);
    syms.forEach((el, n) => {
      let s = "$ € £ ₹ ₽";
      if (step < 11) {                                        // re-roll every 2 frames until f394
        const out: string[] = [];
        const len = step < 4 ? 3 : 5;
        for (let k = 0; k < len; k++) out.push(SYMS[(step * 5 + k * 7 + (step < 9 ? 0 : n)) % SYMS.length]);
        if (step >= 8) { out[0] = "$"; out[1] = "€"; }       // resolves left to right
        if (step >= 9) { out[2] = "$"; }
        if (step >= 10) { out[3] = "₹"; out[4] = "₽"; }
        s = out.join(" ");
      } else if (step < 13) s = "$ € $ ₹ ₽";
      if (el.textContent !== s) el.textContent = s;
    });
  };
  tl.fromTo(roll, { i: 0 }, { i: 14, duration: f(28), ease: "none", onUpdate: paint }, at(371));
  paint();

  /* ---- arrows: spin in, rest, then turn again together ---- */
  $$(".dot").forEach((dot, n) => {
    const rest = Number(dot.dataset.rest), svg = dot.querySelector("svg")!;
    gsap.set(svg, { rotation: rest - 135 - (n % 3) * 45, transformOrigin: "50% 50%" });
    tl.to(svg, { rotation: rest, duration: f(20), ease: "power3.out" }, at(371));
    tl.to(svg, { rotation: rest + (n % 2 ? -90 : 90), duration: f(12), ease: "power2.inOut" }, at(397));
  });

  /* ---- picture strips: slide up over the pills, each strip drifting sideways; then the frame around them ---- */
  const strips = $(".strips"), frame = $(".frame");
  gsap.set(strips, { y: 1080 });                                       // parked below the frame until f417
  track(strips, "y", 417, [1080, 960, 800, 640, 520, 410, 320, 250, 180, 125, 80, 46, 22, 8, 0]);          // top edge of the stack, f417 -> f431
  tl.fromTo(frame, { opacity: 0 }, { opacity: 1, duration: f(5), ease: "none" }, at(422));
  tl.fromTo(strips, { scale: 1.16 }, { scale: 1, duration: f(14), ease: "power2.out" }, at(418));
  tl.set(rows, { autoAlpha: 0 }, at(428));
  $$(".strip").forEach((s, i) => {
    tl.fromTo(s.querySelector("svg")!, { x: i % 2 ? -260 : 260 }, { x: 0, duration: f(22), ease: "power3.out" }, at(418 + i));
    tl.to(s.querySelector("svg")!, { x: i % 2 ? 46 : -46, duration: f(12), ease: "none" }, at(440));
  });
  // push into the last strip until it fills the frame, then it rides up and away as the next scene arrives
  tl.to(strips, { scale: 5.4, y: -1980, x: -260, duration: f(8), ease: "power2.in" }, at(441));
  tl.to(root.querySelector(".stage"), { y: -1080, duration: f(9), ease: "power2.inOut" }, at(448));

  /* ---- badge: a dot at f424, grows while it flips once edge-on (f430 -> f438) ---- */
  const badge = $(".badge"), face = $(".badge .face");
  gsap.set(badge, { xPercent: -50, yPercent: -50, x: 960, y: 540, scale: 0 });
  track(badge, "scale", 423, [0, 0.06, 0.1, 0.16, 0.24, 0.34, 0.45, 0.56, 0.68, 0.8, 0.9, 0.97, 1.02, 1.05, 1.06, 1.05, 1.03, 1.01, 1]);
  tl.fromTo(face, { rotationY: -180 }, { rotationY: 0, duration: f(14), ease: "power2.inOut" }, at(427));
  tl.fromTo($(".badge .rim"), { opacity: 0 }, { opacity: 1, duration: f(3), ease: "none" }, at(430))
    .to($(".badge .rim"), { opacity: 0, duration: f(4), ease: "none" }, at(438));
  tl.to(badge, { scale: 0.8, opacity: 0, duration: f(5), ease: "power1.in" }, at(449));
  return tl;
}
