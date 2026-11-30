export const SVG_NS = "http://www.w3.org/2000/svg";

export function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string | number>,
  children?: readonly (SVGElement | string)[],
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) setAttrs(el, attrs);
  if (children) {
    for (const c of children) {
      if (typeof c === "string") el.appendChild(document.createTextNode(c));
      else el.appendChild(c);
    }
  }
  return el;
}

export function setAttrs(
  el: Element,
  attrs: Record<string, string | number>,
): void {
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
}

export function fmt(n: number): string {
  if (Math.abs(n) < 1e-6) return "0";
  return Number(n.toFixed(5)).toString();
}

/**
 * Rounded rectangle path with independent corner radii [tl, tr, br, bl].
 */
export function roundedRectPath(
  x: number,
  y: number,
  w: number,
  h: number,
  tl: number,
  tr: number,
  br: number,
  bl: number,
): string {
  const maxR = Math.min(w, h) / 2;
  const rTL = Math.min(tl, maxR);
  const rTR = Math.min(tr, maxR);
  const rBR = Math.min(br, maxR);
  const rBL = Math.min(bl, maxR);
  return [
    `M ${fmt(x + rTL)} ${fmt(y)}`,
    `L ${fmt(x + w - rTR)} ${fmt(y)}`,
    rTR > 0 ? `A ${fmt(rTR)} ${fmt(rTR)} 0 0 1 ${fmt(x + w)} ${fmt(y + rTR)}` : "",
    `L ${fmt(x + w)} ${fmt(y + h - rBR)}`,
    rBR > 0 ? `A ${fmt(rBR)} ${fmt(rBR)} 0 0 1 ${fmt(x + w - rBR)} ${fmt(y + h)}` : "",
    `L ${fmt(x + rBL)} ${fmt(y + h)}`,
    rBL > 0 ? `A ${fmt(rBL)} ${fmt(rBL)} 0 0 1 ${fmt(x)} ${fmt(y + h - rBL)}` : "",
    `L ${fmt(x)} ${fmt(y + rTL)}`,
    rTL > 0 ? `A ${fmt(rTL)} ${fmt(rTL)} 0 0 1 ${fmt(x + rTL)} ${fmt(y)}` : "",
    "Z",
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * Deterministic timeline binder: registers a paused GSAP timeline on window.__timelines[id]
 * and drives a pure frame-accurate `renderAt(frame)` function on every seek.
 */
export function bindSceneTimeline(
  compositionId: string,
  durationSec: number,
  fps: number,
  renderAtFrame: (localFrame: number, localTimeSec: number) => void,
): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true });
  const proxy = { t: 0 };
  tl.to(
    proxy,
    {
      t: durationSec,
      duration: durationSec,
      ease: "none",
      onUpdate: () => {
        renderAtFrame(proxy.t * fps, proxy.t);
      },
    },
    0,
  );
  const win = window as unknown as {
    __timelines?: Record<string, gsap.core.Timeline>;
  };
  win.__timelines = win.__timelines || {};
  win.__timelines[compositionId] = tl;
  renderAtFrame(0, 0);
  return tl;
}
