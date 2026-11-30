import { f, scene } from "./lib";

/** frames 525 -> 642: a string of faces sweeps through and off, leaving the wordmark */
export function s7() {
  const { $, $$ } = scene("s7");
  const tl = gsap.timeline({ paused: true });
  const T0 = 525;
  const at = (frame: number) => f(frame - T0);

  // every face runs the same course two frames behind the one in front: fast down the diagonal, slower round the bend, out to the right
  const COURSE: [number, number, number][] = [      // [frames after its own start, x, y] read off the lead face
    [0, 400, -60], [2, 540, 60], [6, 950, 355], [10, 1150, 705], [14, 1296, 800], [16, 1416, 830], [20, 1584, 816], [24, 1800, 734], [28, 2010, 640],
  ];
  $$(".face").forEach((el, i) => {
    gsap.set(el, { xPercent: -50, yPercent: -50, x: COURSE[0][1], y: COURSE[0][2] });
    const start = 524 + i * 2;
    for (let k = 1; k < COURSE.length; k++) {
      const [fa] = COURSE[k - 1], [fb, x, y] = COURSE[k];
      tl.to(el, { x, y, duration: f(fb - fa), ease: "none" }, at(start + fa));
    }
  });

  // wordmark comes up behind the faces as they cross it
  const mark = $(".mark");
  tl.fromTo(mark, { opacity: 0, color: "#5cc8f5" }, { opacity: 1, duration: f(8), ease: "power1.out" }, at(535));
  tl.to(mark, { color: "#1790ee", duration: f(10), ease: "none" }, at(538));
  return tl;
}
