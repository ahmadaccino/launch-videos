import { COLORS } from "../colors";
import { fmt, svgEl } from "../svg";

/**
 * Pure SVG vector blue teardrop Personal Assistant character (measured from frame_0414.png).
 */
export function createBlueTeardropSvg(size = 64): SVGSVGElement {
  const svg = svgEl("svg", {
    width: size,
    height: size,
    viewBox: "0 0 100 100",
  });
  // Organic tilted teardrop silhouette matching frame_0414.png
  const body = svgEl("path", {
    fill: COLORS.assistantBlue,
    d: "M 32 10 C 48 14, 80 30, 84 56 C 88 80, 68 94, 46 92 C 24 90, 12 72, 14 50 C 16 32, 22 14, 32 10 Z",
  });
  const eyeL = svgEl("rect", {
    x: 45,
    y: 34,
    width: 7.5,
    height: 15,
    rx: 3.75,
    fill: COLORS.white,
    transform: "rotate(-12 49 41)",
  });
  const eyeR = svgEl("rect", {
    x: 61,
    y: 30,
    width: 7.5,
    height: 15,
    rx: 3.75,
    fill: COLORS.white,
    transform: "rotate(-12 65 37)",
  });
  svg.append(body, eyeL, eyeR);
  return svg;
}

/**
 * Pure SVG vector green cloud/clover Executive Assistant character (measured from frame_0414.png).
 */
export function createGreenCloverSvg(size = 64): SVGSVGElement {
  const svg = svgEl("svg", {
    width: size,
    height: size,
    viewBox: "0 0 100 100",
  });
  // Plump rounded 3-lobe / bubbly green blob matching frame_0414.png
  const body = svgEl("path", {
    fill: COLORS.assistantGreen,
    d: "M 50 16 C 68 14, 82 22, 85 38 C 92 48, 90 66, 77 76 C 68 84, 54 88, 38 89 C 20 90, 11 77, 14 60 C 10 42, 20 22, 36 18 C 41 16, 46 16, 50 16 Z",
  });
  const eyeL = svgEl("rect", {
    x: 48,
    y: 32,
    width: 7.5,
    height: 14,
    rx: 3.75,
    fill: COLORS.white,
    transform: "rotate(-10 52 39)",
  });
  const eyeR = svgEl("rect", {
    x: 63,
    y: 29,
    width: 7.5,
    height: 14,
    rx: 3.75,
    fill: COLORS.white,
    transform: "rotate(-10 67 36)",
  });
  svg.append(body, eyeL, eyeR);
  return svg;
}

/**
 * Crisp diagonal chain link icon for Quote Card footer (measured from quote_card_f374.png).
 */
export function createChainLinkSvg(size = 56, strokeColor = "#FFFFFF"): SVGSVGElement {
  const svg = svgEl("svg", {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none",
  });
  const g = svgEl("g", {
    stroke: strokeColor,
    "stroke-width": 4.4,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    transform: "rotate(-45 32 32)",
  });
  g.append(
    svgEl("path", { d: "M 24 22 L 15 22 A 10 10 0 0 0 15 42 L 24 42" }),
    svgEl("path", { d: "M 40 22 L 49 22 A 10 10 0 0 1 49 42 L 40 42" }),
    svgEl("line", { x1: 22, y1: 32, x2: 42, y2: 32 }),
  );
  svg.appendChild(g);
  return svg;
}

/**
 * Search magnifying glass SVG icon for macOS sidebar.
 */
export function createSearchIconSvg(size = 26): SVGSVGElement {
  return svgEl(
    "svg",
    { width: size, height: size, viewBox: "0 0 28 28", fill: "none" },
    [
      svgEl("circle", { cx: 12, cy: 12, r: 7.5, stroke: "#8E8E93", "stroke-width": 2.4 }),
      svgEl("line", {
        x1: fmt(17.5),
        y1: fmt(17.5),
        x2: fmt(23.5),
        y2: fmt(23.5),
        stroke: "#8E8E93",
        "stroke-width": 2.4,
        "stroke-linecap": "round",
      }),
    ],
  );
}
