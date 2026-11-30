import { f, scene, follow, lerp } from "./lib";

/** frames 448 -> 525: a board of product cards rises over blue, pulls back to make room for a headline, faces drift across */
export function s6() {
  const { $, $$ } = scene("s6");
  const tl = gsap.timeline({ paused: true });
  const T0 = 448;
  const at = (frame: number) => f(frame - T0);
  const track = (target: gsap.TweenTarget, prop: string, start: number, values: number[]) => {
    const local = gsap.timeline();
    follow(local, target, prop, 0, values);
    tl.add(local, at(start));
  };
  const two = (v: number[]) => v.flatMap((x, i, a) => (i < a.length - 1 ? [x, (x + a[i + 1]) / 2] : [x]));   // 2-frame samples -> per frame

  /* ---- blue floods up from the bottom ---- */
  track($(".bg"), "y", 448, two([1080, 1000, 620, 360, 190, 110, 60, 25, 0]));          // top edge of the blue, f448 -> f464

  /* ---- cards rise with a little overshoot (top edge measured every 2 frames), right column 2 frames behind ---- */
  const RISE = two([1100, 728, 306, 54, -25, -62, -68, -57, -18, -6, 0]);            // offset from rest, f448 -> f468
  const board = $(".board");
  const cards = $$(".card");
  cards.forEach((c, i) => {
    const lift = c.querySelector(".lift")!;
    gsap.set(lift, { y: RISE[0] });                                    // parked below until its turn
    track(lift, "y", 448 + (i % 2) * 2 + (i > 1 ? 4 : 0), RISE);
  });

  /* ---- pull back: every card shrinks to 0.646 and slides to its own slot, on one measured curve ---- */
  const A = [[68, 70], [1048, 119], [70, 682], [994, 682]];          // close-up positions (top-left)
  const B = [[116, 54], [1216, 82], [234, 650], [1181, 648]];        // pulled-back positions
  const P = [0, 0.004, 0.012, 0.03, 0.049, 0.08, 0.113, 0.18, 0.248, 0.48, 0.709, 0.79, 0.856, 0.885, 0.908, 0.925, 0.939, 0.943, 0.945,
    0.951, 0.957, 0.965, 0.972, 0.976, 0.979, 0.982, 0.985, 0.99, 0.994, 0.997, 1, 1.003, 1.006, 1.009, 1.012, 1.015, 1.018, 1.023, 1.028,
    1.034, 1.04, 1.045, 1.05, 1.06, 1.07, 1.082, 1.095, 1.108, 1.12, 1.135, 1.15, 1.2, 1.25, 1.32, 1.4];                         // f470 -> f524
  const pull = { p: 0 };
  const place = () => cards.forEach((c, i) => {
    const s = lerp(1, 0.646, pull.p);
    gsap.set(c, { x: lerp(A[i][0], B[i][0], pull.p), y: lerp(A[i][1], B[i][1], pull.p), scale: s });
  });
  track(pull, "p", 470, P);
  place();

  /* ---- counters ---- */
  const budget = $(".n-budget"), inst = $(".n-inst"), knob = $(".knob"), fill = $(".fill");
  const BUD = two([16, 26, 36, 44, 51, 58, 64, 69, 74, 79, 84, 88, 92, 96, 100, 103, 107, 110, 114, 117, 120, 123, 127, 131, 135, 139, 143, 148, 153,
    158, 164, 170, 177, 185, 195, 206, 218, 227, 240]);
  const INS = two([30, 47, 64, 78, 90, 100, 110, 119, 127, 134, 141, 148, 154, 160, 166, 171, 176, 181, 186, 190, 195, 200, 205, 210, 216, 222, 228,
    235, 242, 249, 257, 266, 276, 286, 298, 312, 329, 352, 380]);
  const count = { b: BUD[0], i: INS[0] };
  const show = () => {
    const b = String(Math.round(count.b)), i = String(Math.round(count.i));
    if (budget.textContent !== b) budget.textContent = b;
    if (inst.textContent !== i) inst.textContent = i;
    const t = Math.min(1, (count.i - 30) / 520);
    gsap.set(knob, { x: 150 + t * 420 });
    gsap.set(fill, { width: 170 + t * 420 });
  };
  track(count, "b", 450, BUD);
  track(count, "i", 450, INS);
  // painted from the timeline's own update so every tween has rendered first, whatever time was seeked to
  tl.eventCallback("onUpdate", () => { place(); show(); });
  show();

  /* ---- headline types on between the rows ---- */
  const chars = $$(".headline i");
  chars.forEach((ch, n) => {
    const t = 479.5 + n * 0.36;                                   // ~3 letters a frame
    tl.fromTo(ch, { opacity: 0 }, { opacity: 0.45, duration: f(1), ease: "none" }, at(t));
    tl.to(ch, { opacity: 1, duration: f(3), ease: "none" }, at(t + 1));
  });
  tl.to($(".headline"), { scale: 0.93, duration: f(40), ease: "none" }, at(484));

  /* ---- faces: in from the left edge, up over the board, on toward the right as they grow ---- */
  const faces = $$(".face");
  const START = [[-200, 560], [-330, 600], [-470, 640]];
  const MID = [[560, 300], [430, 300], [330, 330]];                 // f512
  const END = [[1330, 470], [950, 300], [1130, 520]];              // f524
  faces.forEach((el, i) => {
    gsap.set(el, { xPercent: -50, yPercent: -50, x: START[i][0], y: START[i][1], scale: 1 });
    tl.to(el, { x: MID[i][0], y: MID[i][1], duration: f(9 - i), ease: "power2.out" }, at(503 + i));
    tl.to(el, { x: END[i][0], y: END[i][1], scale: 1.6, duration: f(12), ease: "power1.in" }, at(512));
  });
  tl.to(board, { scale: 0.96, duration: f(6), ease: "power1.in", transformOrigin: "960px 540px" }, at(519));
  return tl;
}
