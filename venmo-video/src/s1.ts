import { f, scene, sample, follow } from "./lib";

const BLUE = "#0b97f6";
const NAVY = "#03294a";

/* ---- shard geometry, digitised off the reference (px, one row per key frame) ------------------ */

// bowtie: [frame, waist half-width, upper edge slope dx/dy, lower edge slope, waist y]
const BOW = [
  [0, 606, 0.393, 0.3914, 538], [1, 449.5, 0.294, 0.2881, 538], [2, 362.5, 0.2396, 0.2297, 538],
  [3, 306.5, 0.206, 0.1898, 538], [4, 267, 0.1854, 0.161, 538], [5, 237.5, 0.172, 0.138, 538],
  [6, 216.5, 0.166, 0.12, 538], [7, 199.5, 0.166, 0.099, 538], [8, 185.5, 0.18, 0.085, 538],
];
// bowtie fade: [frame, y(alpha 0) top, y(alpha 1) top, y(alpha 1) bottom, y(alpha 0) bottom]
const BOW_FADE = [
  [0, -3000, -600, 1700, 4000], [1, -1320, 180, 900, 2400], [2, -809, 255, 850, 2050], [3, -604, 305, 790, 1735],
  [4, -421, 360, 745, 1573], [5, -292, 375, 725, 1470], [6, -178, 410, 712, 1419], [7, -80, 420, 705, 1352],
  [8, -5, 450, 700, 1325],
];
// quads as [frame, x0,y0, x1,y1, x2,y2, x3,y3]
const UPPER = [
  [8, 775, -140, 1146, -140, 1146, -15, 775, -15],
  [9, 777, 0, 1142, 0, 1139, 120, 779, 120],
  [10, 783, 0, 1135, 0, 1130, 249, 789, 249],
  [11, 786, 0, 1130, 0, 1121, 384, 798, 384],
  [12, 786, 0, 1124, 0, 1112, 520, 807, 520],
  [13, 780, 0, 1117, 0, 1106, 540, 813, 538],
  [14, 766, 0, 1107, 0, 1102, 540, 818, 538],
  [15, 734, 0, 1113, 0, 1098, 543, 823, 537],
];
const FLAP = [
  [8, 676, -5, 1242, -5, 1145, 538, 774, 538],
  [9, 701, 135, 1216, 135, 1136, 540, 785, 540],
  [10, 715, 255, 1200, 255, 1125, 540, 794, 540],
  [11, 722, 387, 1181, 387, 1118, 539, 801, 539],
  [12, 739, 529.5, 1149, 529.5, 1112, 540, 807, 540],
  [13, 731, 638, 1128, 642, 1106, 540, 813, 539],
  [14, 721, 755, 1097, 793, 1099, 540, 818, 539],
  [15, 704, 873, 1060, 905, 1098, 543, 822, 536],
];
const LOWER = [
  [8, 774, 538, 1145, 538, 1191, 1080, 728, 1080],
  [9, 785, 540, 1136, 540, 1172, 1080, 747, 1080],
  [10, 794, 541, 1125, 541, 1155, 1080, 762, 1080],
  [11, 801, 539, 1118, 539, 1139, 1080, 774, 1080],
  [12, 807, 541, 1112, 541, 1124, 1080, 784, 1080],
  [13, 809, 656, 1107, 656, 1110, 1080, 791, 1080],
  [14, 808, 791, 1096, 794, 1097, 1080, 796, 1080],
  [15, 808, 928, 1052, 937, 1083, 1080, 801, 1080],
  [16, 808, 1065, 1040, 1075, 1040, 1090, 805, 1090],
  [17, 808, 1200, 1040, 1210, 1040, 1220, 805, 1220],
];

// f16-f23: the piece above the hinge swings round to become the lower-left half of the bar
const SWING = [
  [15, 734, 0, 1113, 0, 1098, 543, 823, 537],
  [16, 700, 150, 1042, 146, 1093, 547, 827, 532],
  [17, 672, 367, 984, 378, 1061, 508, 832, 523],
  [18, 700, 560, 918, 636, 1039, 586, 820, 530],
  [19, 605, 703, 857, 847, 1019, 650, 746, 583],
  [20, 578, 811, 810, 986, 1001, 696, 784, 568],
  [21, 578, 855, 790, 1010, 1005, 690, 800, 556],
  [22, 557, 906, 770, 1040, 1010, 684, 779, 591],
  [23, 592, 864, 769, 1060, 1044, 622, 886, 517],
];
// the column itself turns into the bar: [frame, angle (deg, y down), half-width]
const BAR = [
  [12, -90, 152.5], [13, -88.9, 147], [14, -88, 142], [15, -83.6, 137], [16, -79.9, 133], [17, -76.6, 128], [18, -73.4, 126],
  [19, -70, 123], [20, -66.6, 120], [21, -62.9, 119], [22, -59, 118], [23, -56.5, 115.5],
];
/* the star: every blade turns clockwise about a hub that drifts down-right as the camera pushes in */
// [frame, hub x, hub y, zoom]
const HUB = [
  [23, 960, 540, 1], [27, 990, 565, 1], [31, 1010, 585, 1], [35, 1022, 594, 1], [47, 1020, 597, 1], [51, 1021, 604, 1.2],
  [55, 1024, 628, 1.55], [57, 1033, 652, 1.8], [59, 1047, 683, 2.04], [61, 1059, 710, 2.4], [63, 1070, 734, 2.75],
  [65, 1078, 756, 3.0], [67, 1086, 775, 3.25], [69, 1093, 791, 3.46], [73, 1103, 817, 3.72], [80, 1115, 841, 4.0], [136, 1116, 847, 4.2],
];
// edge angles in degrees, y down, increasing clockwise
const ANG_A = [ // wide band: starts as the bar
  [23, -55], [25, -54.3], [27, -52.6], [29, -49.9], [31, -47.2], [33, -44.3], [35, -41.3], [37, -38.2], [39, -35.2], [41, -32.2],
  [43, -29.2], [45, -26.3], [47, -23.6], [49, -20.75], [51, -17.9], [53, -14.7], [55, -8], [57, -4.7], [59, -1.75], [61, 1],
  [63, 3.6], [65, 6.2], [67, 8.8], [69, 11.5], [73, 17], [80, 28], [90, 47.8], [136, 60],
];
// top edge of A once the push-in starts: [frame, angle, x, y of the corner it runs through]
const TOP_A = [
  [57, -4.7, 880, 400], [59, -7.5, 860, 388], [61, -6.2, 850, 355], [63, -5, 839, 327], [65, -3.7, 828, 302], [67, -2.4, 818, 280],
  [69, -1, 811, 259], [73, 2.3, 796, 227], [80, 6, 782, 196], [90, 12, 780, 190], [136, 16, 780, 190],
];
const ANG_B = [ // steep band: snaps away from the bar, then follows it round
  [23, -57.8], [25, -66], [27, -71.6], [29, -71.6], [31, -70.9], [33, -69.7], [35, -68.3], [37, -66.8], [39, -65.2], [41, -63.5],
  [43, -61.7], [45, -59.7], [47, -57.6], [49, -55.1], [51, -52.1], [53, -47.9], [55, -43], [57, -39.2], [59, -36.5], [61, -34.4],
  [63, -32.7], [65, -31.3], [67, -30], [69, -28.9], [80, -24], [136, -20],
];
const ANG_C = [ // thin blade, hub-side edge
  [31, -6], [33, 5.9], [35, 17.8], [37, 28], [39, 37.5], [41, 43.4], [43, 49.9], [45, 55.9], [47, 60.2], [49, 64.8], [51, 69.6],
  [53, 75], [55, 81.2], [57, 86.3], [59, 90.35], [61, 93.9], [63, 97.2], [65, 100.3], [67, 103.2], [69, 105.9], [73, 111],
  [80, 119], [90, 129.4], [136, 150],
];
const ANG_D = [ // thin blade, far edge: opens into a wedge
  [31, -6], [43, 50.6], [47, 61.8], [49, 66.7], [51, 71.9], [53, 77.8], [55, 84.7], [57, 91.2], [59, 97.1], [61, 102.45],
  [63, 107.3], [65, 111.7], [67, 115.7], [69, 119.2], [73, 125.2], [80, 132.7], [90, 139.6], [98, 144.1], [136, 160],
];

// once the camera is inside the star the blades read as one field with two notches cut into it:
// [frame, left-end y of the upper edge, Kx, Ky, x where the notch meets the top, hub x, hub y, bottom-left x, bottom-right x, bottom-right y]
const FIELD = [
  [72, 204, 800, 235, 957, 1101, 812, 1003, 1920, 1066],
  [80, 150, 782, 196, 963, 1115, 841, 983, 1562, 1080],
  [90, 518, 780, 190, 1003, 1116, 847, 925, 1328, 1080],
  [98, 446, 790, 185, 1042, 1118, 846, 890, 1260, 1080],
  [136, 446, 790, 185, 1042, 1118, 846, 890, 1260, 1080],
];

const pts = (v: number[]) => `${v[0]},${v[1]} ${v[2]},${v[3]} ${v[4]},${v[5]} ${v[6]},${v[7]}`;
const rad = (d: number) => (d * Math.PI) / 180;
/** A band: all points p with  off0 <= (p - pivot).n <= off1  and  -back <= (p - pivot).d <= fwd, d at `deg`. */
function band(px: number, py: number, deg: number, off0: number, off1: number, back: number, fwd: number) {
  const dx = Math.cos(rad(deg)), dy = Math.sin(rad(deg)), nx = -dy, ny = dx;
  const c = (a: number, o: number) => `${px + dx * a + nx * o},${py + dy * a + ny * o}`;
  return `${c(-back, off0)} ${c(fwd, off0)} ${c(fwd, off1)} ${c(-back, off1)}`;
}
/** Point a userSpaceOnUse gradient along a band's axis: from `a0` to `a1` px along `deg` from the pivot. */
function aim(g: SVGLinearGradientElement, px: number, py: number, deg: number, a0: number, a1: number) {
  const dx = Math.cos(rad(deg)), dy = Math.sin(rad(deg));
  g.setAttribute("x1", String(px + dx * a0)); g.setAttribute("y1", String(py + dy * a0));
  g.setAttribute("x2", String(px + dx * a1)); g.setAttribute("y2", String(py + dy * a1));
}

export function s1() {
  const { $, $$ } = scene("s1");
  const tl = gsap.timeline({ paused: true });

  /* ---- shards: one clock drives every polygon through its digitised states ---- */
  const bow = $<SVGPolygonElement>(".bow"), upper = $<SVGPolygonElement>(".upper");
  const flap = $<SVGPolygonElement>(".flap"), lower = $<SVGPolygonElement>(".lower");
  const bar = $<SVGPolygonElement>(".bar"), bladeA = $<SVGPolygonElement>(".blade-a"), bladeB = $<SVGPolygonElement>(".blade-b");
  const bladeC = $<SVGPolygonElement>(".blade-c"), base = $<SVGPolygonElement>(".base");
  const gBar = $<SVGLinearGradientElement>("#s1-g-bar"), gA = $<SVGLinearGradientElement>("#s1-g-a");
  const gB = $<SVGLinearGradientElement>("#s1-g-b"), gC = $<SVGLinearGradientElement>("#s1-g-c");
  const gBow = $<SVGLinearGradientElement>("#s1-g-bow"), gFlap = $<SVGLinearGradientElement>("#s1-g-flap");
  const bowStops = Array.from(gBow.querySelectorAll("stop"));
  const clock = { frame: 0 };
  const draw = () => {
    const fr = clock.frame;
    // bowtie (f0-8)
    const [w, ku, kd, wy] = sample(BOW, fr);
    const tw = w + ku * wy, bw = w + kd * (1080 - wy);
    bow.setAttribute("points", `${960 - tw},0 ${960 + tw},0 ${960 + w},${wy} ${960 + bw},1080 ${960 - bw},1080 ${960 - w},${wy}`);
    const [t0, t1, b1, b0] = sample(BOW_FADE, fr);
    gBow.setAttribute("y1", String(t0)); gBow.setAttribute("y2", String(b0));
    const span = b0 - t0;
    bowStops[1].setAttribute("offset", String((t1 - t0) / span));
    bowStops[2].setAttribute("offset", String((b1 - t0) / span));
    bow.style.display = fr < 8 ? "" : "none";
    // the column after it splits (f8+): a cut travels down it while the old upper half folds over the waist
    upper.style.display = fr >= 8 && fr < 13 ? "" : "none";
    lower.style.display = fr >= 8 && fr < 17 ? "" : "none";
    flap.style.display = fr >= 8 && fr < 23.5 ? "" : "none";
    upper.setAttribute("points", pts(sample(UPPER, fr)));
    lower.setAttribute("points", pts(sample(LOWER, fr)));
    const fl = fr <= 15 ? sample(FLAP, fr) : sample(SWING, fr);
    // f13-15 the flap hangs below the waist while the piece above it leans; show both by swapping at 15
    flap.setAttribute("points", pts(fl));
    // the column turns into the bar (f12.5 - f23), then the bar is blade A
    bar.style.display = fr >= 12.5 && fr < 23 ? "" : "none";
    const [ba, bh] = sample(BAR, fr);
    bar.setAttribute("points", band(960, 540, ba, -bh, bh, 900, 900));
    aim(gBar, 960, 540, ba, -560, 560);
    // the field (f64+)
    base.style.display = fr >= 64 ? "" : "none";
    if (fr >= 64) {
      const [ly, kx, ky, tx, hx, hy, blx, brx, bry] = sample(FIELD, fr);
      const br = bry >= 1080 ? `${brx},1080` : `1920,${bry} 1920,1080`;
      base.setAttribute("points", `-100,${ly} ${kx},${ky} ${tx},0 1920,0 ${bry >= 1080 ? "1920,1080 " : ""}${br} ${hx},${hy} ${blx},1080 -100,1080`);
      base.style.opacity = String(Math.min(1, (fr - 64) / 8));
    }
    // the star
    const star = fr >= 23;
    bladeA.style.display = bladeB.style.display = star ? "" : "none";
    bladeC.style.display = fr >= 31 ? "" : "none";
    if (star) {
      const [hx, hy, z] = sample(HUB, fr);
      const a = sample(ANG_A, fr)[0], b = sample(ANG_B, fr)[0], c = sample(ANG_C, fr)[0], d = sample(ANG_D, fr)[0];
      const open = Math.min(1, Math.max(0, (fr - 23) / 10));              // blades spread off the bar's centre line
      const reach = 560 * z;                                               // blade length grows with the push-in
      // A: mostly above its hub-side edge
      if (fr < 57) {
        bladeA.setAttribute("points", band(hx, hy, a, (-115 - 40 * open) * z, (115 - 103 * open) * z, reach, reach));
      } else {
        const [ta, kx, ky] = sample(TOP_A, fr);
        const ux = Math.cos(rad(ta)), uy = Math.sin(rad(ta)), vx = Math.cos(rad(a)), vy = Math.sin(rad(a));
        const lo = 12 * z;                                                   // lower edge sits just below the hub
        bladeA.setAttribute("points",
          `${kx - ux * reach},${ky - uy * reach} ${kx + ux * reach},${ky + uy * reach} ` +
          `${hx + vx * reach - vy * lo},${hy + vy * reach + vx * lo} ${hx - vx * reach - vy * lo},${hy - vy * reach + vx * lo}`);
      }
      aim(gA, hx, hy, a, -reach, reach);
      // B: hub on its right-hand edge
      bladeB.setAttribute("points", band(hx, hy, b, (-115 - 44 * open) * z, (115 - 115 * open) * z, reach, reach));
      aim(gB, hx, hy, b, -reach, reach);
      // C: between its two edges, both leaving the hub's neighbourhood
      const far = reach * 0.8, w = 54 * z;
      const cx = Math.cos(rad(c)), cy = Math.sin(rad(c)), ex = Math.cos(rad(d)), ey = Math.sin(rad(d));
      const qx = hx - w / Math.max(0.35, Math.abs(Math.sin(rad(c)))), qy = hy;   // where the far edge crosses the hub's row
      bladeC.setAttribute("points",
        `${hx - cx * far},${hy - cy * far} ${hx + cx * far},${hy + cy * far} ${qx + ex * far},${qy + ey * far} ${qx - ex * far},${qy - ey * far}`);
      aim(gC, hx, hy, c, -reach * 0.8, reach * 0.8);
    }
    // flap fades from its far edge (transparent) to the hinge (solid)
    gFlap.setAttribute("x1", String((fl[0] + fl[2]) / 2)); gFlap.setAttribute("y1", String((fl[1] + fl[3]) / 2));
    gFlap.setAttribute("x2", String((fl[4] + fl[6]) / 2)); gFlap.setAttribute("y2", String((fl[5] + fl[7]) / 2));
  };
  tl.fromTo(clock, { frame: 0 }, { frame: 136, duration: f(136), ease: "none", onUpdate: draw }, 0);
  draw();

  /* ---- "split" + "ting" ---- */
  const word = $(".word"), split = $(".w-split"), ting = $(".w-ting");
  // the pair is zoomed out from very large to its resting size: (s-1) falls off quadratically -> power2.out
  // resting size at f32, then the push-in (per-frame widths of the word / 546)
  const W = [546, 546, 547, 550, 552, 558, 562, 570, 578, 586, 596, 608, 620, 634, 652, 670, 692, 716, 744, 777, 816, 862, 917, 985,
    1069, 1167, 1268, 1356, 1425, 1478, 1519, 1551, 1577, 1599, 1619, 1639, 1660, 1683];
  const zoomIn = [2.07, 1.94, 1.8, 1.714, 1.624, 1.549, 1.489, 1.43, 1.378, 1.335, 1.29, 1.251, 1.218, 1.189, 1.167, 1.145, 1.12, 1.098,
    1.084, 1.065, 1.047, 1.033, 1.022, 1.011, 1.004, 1.001, 1];
  gsap.set(word, { transformOrigin: "960px 538px" });
  tl.fromTo(word, { scale: 2.9 }, { scale: 2.07, duration: f(6), ease: "none" }, 0);
  follow(tl, word, "scale", 6, zoomIn);                                  // f6 -> f32
  follow(tl, word, "scale", 33, W.map((w) => w / 546));                  // f33 -> f70
  tl.to(word, { scale: 3.5, duration: f(12), ease: "none" }, f(70));     // keeps drifting while the halves leave
  // gap between the halves (px at resting size), measured per frame f4 -> f32
  const gap = [385, 378, 371.5, 366, 366, 359, 354, 347, 336.5, 325, 308, 281, 221, 134, 97, 75, 59, 47, 38, 30.5, 23.5, 18.4, 13.9,
    10.1, 6.3, 3.4, 1.6, 0.5, 0];
  gsap.set(split, { x: -400 }); gsap.set(ting, { x: 400 });           // off-frame until the zoom-out brings them in
  tl.fromTo(split, { x: -400 }, { x: -385, duration: f(4), ease: "none" }, 0);
  tl.fromTo(ting, { x: 400 }, { x: 385, duration: f(4), ease: "none" }, 0);
  follow(tl, split, "x", 4, gap.map((g) => -g));
  follow(tl, ting, "x", 4, gap);
  // ... and apart again (f69 -> f82), accelerating
  const apart = [0, 2, 5, 8.7, 14, 22, 30, 44, 62, 88, 124, 176, 250, 360];
  follow(tl, split, "x", 69, apart.map((g) => -g));
  follow(tl, ting, "x", 69, apart);
  // bright blue -> navy while it lands
  tl.fromTo([split, ting], { color: BLUE }, { color: NAVY, duration: f(38), ease: "sine.out" }, f(4));

  /* ---- "was never this easy": one word every couple of frames ---- */
  $$(".line span").forEach((w, i) => {
    tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: f(4), ease: "none" }, f([68, 70, 74, 78][i]));
  });

  /* ---- the two read-outs: glyphs reshuffle every other frame and settle on the amount ---- */
  const tall = $(".tall"), wide = $(".wide");
  const tallRows = $$(".tall i"), wideText = $(".wide i");
  const TALL = ["(81", "@25", ">58", "147", ",25", "*03", "(81", ":70", "&69", "%58", "$47"];   // f80, 82, ... settles at f100
  const WIDE = ["6776 .. 6776", "4554 ,, 4554", "2332 ** 2332", "0110 )( 0110", "9009 '' 9009", "&8998&&8998", "%7887%%7887", "$6776$$6776"];
  const shuffle = { i: 0 };
  const setGlyphs = () => {
    const k = Math.floor(shuffle.i);
    const t = TALL[Math.max(0, Math.min(TALL.length - 1, k))];
    tallRows.forEach((r) => { if (r.textContent !== t) r.textContent = t; });
    const w = WIDE[Math.max(0, Math.min(WIDE.length - 1, k))];
    if (wideText.textContent !== w) wideText.textContent = w;
  };
  tl.fromTo(shuffle, { i: 0 }, { i: 28, duration: f(56), ease: "none", onUpdate: setGlyphs }, f(80));
  setGlyphs();
  // tall read-out drops in from the top edge; wide one slides in from the right
  gsap.set(tall, { y: -437 }); gsap.set(wide, { x: 771 });           // parked off-frame until their moves begin
  follow(tl, tall, "y", 74, [-437, -390, -341, -250, -159, -125, -101, -85, -77, -60, -37, -25, -17, -12, -8, -5, -3, -1, 0]);
  tl.to(tall, { height: 472, duration: f(34), ease: "none" }, f(90));
  follow(tl, wide, "x", 68, [771, 640, 540, 430, 340, 270, 212, 170, 137, 115, 99, 88, 75, 62, 51, 42, 34, 27, 21, 15, 10, 6, 3, 1, 0, -4, -8, -12, -16, -19, -23]);

  /* ---- stray pixels ---- */
  const BLIPS: [number, number, number, number][] = [   // [x, y, on frame, off frame]
    [455, 430, 81, 85], [880, 440, 83, 87], [1040, 655, 84, 88], [1280, 300, 85, 89], [1430, 650, 86, 88], [1540, 660, 86, 90],
    [1710, 690, 88, 90], [1935, 690, 88, 90], [630, 677, 89, 94], [1089, 770, 89, 96], [1633, 647, 89, 92], [870, 315, 93, 97],
  ];
  $$(".blip").forEach((b, i) => {
    const [x, y, on, off] = BLIPS[i % BLIPS.length];
    gsap.set(b, { x, y, autoAlpha: 0 });
    tl.set(b, { autoAlpha: 1 }, f(on)).set(b, { autoAlpha: 0 }, f(off));
  });

  /* ---- the whole field is wiped down to nothing: left edge pushes in, then both edges run off to the left ---- */
  const field = $(".field");
  const L = [1, 4, 8, 16, 25, 37, 52, 69, 88, 111, 136, 164, 194, 226, 261, 296, 332, 368, 402, 434, 463, 488, 507, 484, 462, 442, 421,
    400, 380, 359, 338, 318, 298, 277, 257, 237, 217, 198, 179, 160, 142, 124, 108, 92, 77, 63, 50, 38, 28, 20, 13, 8, 4, 0];   // f84 ->
  const R = [1920, 1849, 1736, 1625, 1517, 1413, 1351, 1285, 1221, 1154, 1090, 1021, 955, 890, 825, 763, 701, 641, 583, 526, 471, 419,
    369, 323, 277, 237, 197, 162, 129, 101, 75, 54, 35, 21, 11, 5, 0];                                                        // f101 ->
  const wipe = { l: 0, r: 1920 };
  const clip = () => { field.style.clipPath = `inset(0px ${1920 - wipe.r}px 0px ${wipe.l}px)`; };
  follow(tl, wipe, "l", 84, L);
  follow(tl, wipe, "r", 101, R);
  tl.eventCallback("onUpdate", clip);
  clip();
  return tl;
}
