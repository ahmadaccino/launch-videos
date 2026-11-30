import { f, scene, follow } from "./lib";

/** frames 332 -> 371: out of the white, the badge swells from a dot, leans right, snaps back */
export function s4() {
  const { $ } = scene("s4");
  const tl = gsap.timeline({ paused: true });
  const badge = $(".badge");
  // measured diameter (px) and centre x, one sample per frame from f332
  const D = [14, 16, 19, 24, 28, 33, 40, 49, 65, 89, 120, 137, 149, 157, 164, 168, 173, 176, 180, 182, 184, 186, 188, 190, 192, 192, 193,
    194, 196, 197, 196, 197, 197, 198, 198, 199, 200, 199, 200];
  const X = [960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 960, 961.5, 963, 964.5, 967.5, 970.5, 973.5,
    976.5, 979.5, 983.5, 986, 988.5, 991, 992, 993.5, 994, 994, 993, 992.5, 990.5, 987.5, 980.5, 965];
  gsap.set(badge, { xPercent: -50, yPercent: -50, x: 960, y: 539.5, scale: D[0] / 200 });
  follow(tl, badge, "scale", 0, D.map((d) => d / 200));
  follow(tl, badge, "x", 0, X);
  return tl;
}
