import { f, scene, follow } from "./lib";

/** frames 206 -> 352: the sky floods up, "skip the math" becomes "skip the hassle", two cards trade places, white-out */
export function s3() {
  const { $, $$ } = scene("s3");
  const tl = gsap.timeline({ paused: true });
  const T0 = 206;
  const at = (frame: number) => f(frame - T0);
  const track = (target: gsap.TweenTarget, prop: string, start: number, values: number[]) => {
    const local = gsap.timeline();
    follow(local, target, prop, 0, values);
    tl.add(local, at(start));
  };

  /* ---- sky: the top of the wash, measured every 2 frames from f214 ---- */
  const TOP = [1080, 960, 950, 930, 902, 864, 820, 768, 700, 620, 520, 400, 300, 200, 64, -60, -200, -340, -460, -560, -640, -700, -740, -760];
  const top: number[] = [];
  for (let i = 0; i < TOP.length - 1; i++) top.push(TOP[i], (TOP[i] + TOP[i + 1]) / 2);
  top.push(TOP[TOP.length - 1]);
  gsap.set($(".sky"), { y: 1080 });                                    // parked below the frame until f214
  track($(".sky"), "y", 214, top);

  /* ---- clouds (original, procedural): one bank sweeps up through the frame, two settle ---- */
  const low = $(".cloud-low"), high = $(".cloud-high"), pass = $(".cloud-pass");
  tl.fromTo(low, { y: 520 }, { y: 0, duration: f(58), ease: "power2.out" }, at(222));
  tl.to(low, { y: -46, x: 18, duration: f(64), ease: "none" }, at(280));
  tl.fromTo(high, { y: 1150, x: 120 }, { y: 0, x: 0, duration: f(34), ease: "power3.out" }, at(232));
  tl.to(high, { y: -30, x: -26, duration: f(80), ease: "none" }, at(266));
  tl.fromTo(pass, { y: 900, x: 260, opacity: 1 }, { y: -520, x: 420, duration: f(34), ease: "power1.inOut" }, at(232));
  tl.to(pass, { opacity: 0, duration: f(8), ease: "none" }, at(258));

  /* ---- cards lead, the headline follows (parallax); both hang, then lift away into the white ---- */
  const group = $(".group"), cards = $(".cards"), words = $(".words");
  const two = (v: number[]) => v.flatMap((x, i, arr) => (i < arr.length - 1 ? [x, (x + arr[i + 1]) / 2] : [x]));   // 2-frame samples -> per frame
  gsap.set(cards, { y: 820 }); gsap.set(words, { y: 820 });          // parked fully below the frame until their rise begins
  track(cards, "y", 234, two([760, 708, 650, 586, 408, 278, 218, 158, 106, 88, 78, 43, 28, 14, 6, 0]));            // f234 -> f264
  track(words, "y", 244, two([420, 330, 280, 241, 199, 144, 114, 90, 72, 56, 43, 33, 23, 15, 8, 3, 0]));            // f244 -> f276
  track(group, "y", 282, two([0, -2, -4, -7, -10, -12, -14, -16, -18, -20, -22, -24, -26, -28, -31, -34, -37, -41, -45, -50, -55, -61, -68, -76, -86, -98]));

  /* ---- headline: the last word is retyped ---- */
  const last = $(".headline .w3");
  const TYPE: [number, string][] = [[206, "math"], [274, "mat"], [276, "ma"], [278, "m"], [279, "ha"], [280, "has"], [282, "hass"], [284, "hassl"], [286, "hassle"]];
  const typed = { i: 0 };
  const setWord = () => {
    const fr = T0 + tl.time() * 60 + 0.001;
    let w = TYPE[0][1];
    for (const [k, v] of TYPE) if (fr >= k) w = v;
    if (last.textContent !== w) last.textContent = w;
  };
  tl.to(typed, { i: 1, duration: f(146), ease: "none", onUpdate: setWord }, 0);
  setWord();
  tl.to($(".headline"), { x: 29, duration: f(16), ease: "power2.inOut" }, at(272));

  /* ---- cards trade places: a hard swap on f277, then each eases the last few px into its new slot ---- */
  const a = $(".card-a"), b = $(".card-b");
  // A: phone card, upper-left -> upper-right.  B: counter card, lower-right -> lower-left.
  tl.set(a, { x: 868, y: 8 }, at(277)).to(a, { x: 842, duration: f(9), ease: "power2.out" }, at(277));
  tl.set(b, { x: -826, y: -38 }, at(277)).to(b, { x: -790, duration: f(9), ease: "power2.out" }, at(277));

  /* ---- tiny figures: scramble, then settle ---- */
  const GLYPHS = "+-*/0123456789%$.";
  $$(".fig").forEach((el, i) => {
    const final = el.dataset.t!;
    const state = { p: 0 };
    const start = 246 + i * 5, settle = start + 22;
    gsap.set(el, { opacity: 0 });
    tl.to(el, { opacity: 1, duration: f(4), ease: "none" }, at(start));
    tl.to(state, {
      p: 1, duration: f(settle - start), ease: "none",
      onUpdate: () => {
        const step = Math.floor(state.p * 11);           // re-roll every 2 frames
        if (state.p >= 1) { el.textContent = final; return; }
        let s = "";
        const len = 3 + ((step + i) % 4);
        for (let k = 0; k < len; k++) s += GLYPHS[(step * 7 + k * 5 + i * 3) % GLYPHS.length];
        el.textContent = s;
      },
    }, at(start));
    // second shuffle while the cards swap
    const st2 = { p: 0 };
    tl.to(st2, {
      p: 1, duration: f(10), ease: "none",
      onUpdate: () => {
        if (st2.p <= 0 || st2.p >= 1) { if (st2.p >= 1) el.textContent = final; return; }
        const step = Math.floor(st2.p * 5);
        let s = "+";
        for (let k = 0; k < 6; k++) s += GLYPHS[(step * 5 + k * 3 + i * 7) % GLYPHS.length];
        el.textContent = s;
      },
    }, at(276));
  });

  /* ---- white-out ---- */
  tl.fromTo($(".glow"), { opacity: 0, scale: 0.5, y: 0 }, { opacity: 1, duration: f(8), ease: "none" }, at(318));
  tl.to($(".glow"), { scale: 2.6, y: -260, duration: f(26), ease: "power2.in" }, at(318));
  tl.to(group, { opacity: 0, duration: f(12), ease: "power1.in" }, at(326));
  tl.fromTo($(".white"), { opacity: 0 }, { opacity: 1, duration: f(12), ease: "power1.in" }, at(334));
  return tl;
}
