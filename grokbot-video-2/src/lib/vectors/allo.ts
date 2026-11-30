import { COLORS } from "../colors";
import { fmt, svgEl } from "../svg";

/**
 * Four-point sparkle diamond star path centered at (cx, cy) with outer radius r and inner pinch.
 */
function sparklePath(cx: number, cy: number, r: number, innerRatio = 0.24): string {
  const ir = r * innerRatio;
  return [
    `M ${fmt(cx)} ${fmt(cy - r)}`,
    `Q ${fmt(cx + ir * 0.4)} ${fmt(cy - ir * 0.4)}, ${fmt(cx + r)} ${fmt(cy)}`,
    `Q ${fmt(cx + ir * 0.4)} ${fmt(cy + ir * 0.4)}, ${fmt(cx)} ${fmt(cy + r)}`,
    `Q ${fmt(cx - ir * 0.4)} ${fmt(cy + ir * 0.4)}, ${fmt(cx - r)} ${fmt(cy)}`,
    `Q ${fmt(cx - ir * 0.4)} ${fmt(cy - ir * 0.4)}, ${fmt(cx)} ${fmt(cy - r)}`,
    "Z",
  ].join(" ");
}

/**
 * Exact Allo curved handset + 3 four-point sparkles in a normalized 200x200 box.
 * Used both inside the yellow Allo squircle (dark emerald #0B3B2B) and inside the
 * green phone pill (pure white #FFFFFF) in Scene 1.
 */
export function createAlloGlyphGroup(fillColor: string): SVGGElement {
  const g = svgEl("g", { fill: fillColor });

  // Smooth chunky curved phone handset matching endcard_allo_f514.png
  // Tilted diagonally top-left to bottom-right with rounded earpiece & mouthpiece pads
  const handset = svgEl("path", {
    d: [
      "M 55 46",
      "C 61 42, 68 44, 72 51",
      "L 83 71",
      "C 86 77, 85 84, 79 88",
      "L 73 92",
      "C 71 94, 70 98, 72 102",
      "C 78 113, 88 123, 99 129",
      "C 103 131, 107 130, 109 127",
      "L 113 121",
      "C 117 116, 124 115, 130 118",
      "L 150 129",
      "C 157 133, 159 140, 154 146",
      "L 145 157",
      "C 138 164, 127 166, 116 163",
      "C 85 154, 52 121, 41 88",
      "C 37 76, 40 62, 47 54",
      "Z",
    ].join(" "),
  });

  // Main 4-point sparkle + two smaller accent sparkles (top-right and lower-right)
  const spMain = svgEl("path", { d: sparklePath(122, 72, 22, 0.25) });
  const spTopRight = svgEl("path", { d: sparklePath(149, 53, 8.5, 0.28) });
  const spLowRight = svgEl("path", { d: sparklePath(149, 91, 9.5, 0.28) });

  g.append(handset, spMain, spTopRight, spLowRight);
  return g;
}

/**
 * Full Allo yellow app icon squircle (200x200 coordinate space centered at 0,0 -> -100..100).
 * Matches endcard_allo_f514.png: glossy creamy-yellow squircle + inner light rim + forest green glyph.
 */
export function createAlloAppIcon(defs: SVGDefsElement, idPrefix = "allo"): SVGGElement {
  const gradId = `${idPrefix}-bg-grad`;
  const hiId = `${idPrefix}-hi-grad`;
  const shadowId = `${idPrefix}-glyph-shadow`;

  const grad = svgEl("linearGradient", { id: gradId, x1: "12%", y1: "6%", x2: "88%", y2: "94%" }, [
    svgEl("stop", { offset: "0%", "stop-color": COLORS.alloYellowTop }),
    svgEl("stop", { offset: "42%", "stop-color": COLORS.alloYellowMid }),
    svgEl("stop", { offset: "100%", "stop-color": COLORS.alloYellowBot }),
  ]);

  const hi = svgEl("radialGradient", { id: hiId, cx: "28%", cy: "22%", r: "65%" }, [
    svgEl("stop", { offset: "0%", "stop-color": "#FFFFFF", "stop-opacity": "0.52" }),
    svgEl("stop", { offset: "55%", "stop-color": "#FFF68F", "stop-opacity": "0.08" }),
    svgEl("stop", { offset: "100%", "stop-color": "#E6B800", "stop-opacity": "0.18" }),
  ]);

  const filt = svgEl("filter", { id: shadowId, x: "-15%", y: "-15%", width: "130%", height: "130%" }, [
    svgEl("feDropShadow", {
      dx: "0",
      dy: "2.5",
      stdDeviation: "2",
      "flood-color": "#6B5600",
      "flood-opacity": "0.22",
    }),
  ]);

  defs.append(grad, hi, filt);

  // iOS-style superellipse squircle path in -100..100
  const squircleD = [
    "M -54 -100",
    "L 54 -100",
    "C 84 -100, 100 -84, 100 -54",
    "L 100 54",
    "C 100 84, 84 100, 54 100",
    "L -54 100",
    "C -84 100, -100 84, -100 54",
    "L -100 -54",
    "C -100 -84, -84 -100, -54 -100",
    "Z",
  ].join(" ");

  const g = svgEl("g", { id: `${idPrefix}-icon` });
  const base = svgEl("path", { d: squircleD, fill: `url(#${gradId})` });
  const sheen = svgEl("path", {
    d: squircleD,
    fill: `url(#${hiId})`,
    stroke: "#FFF8B0",
    "stroke-width": "2",
    "stroke-opacity": "0.5",
  });

  const glyphWrap = svgEl("g", {
    transform: "translate(-100 -100)",
    filter: `url(#${shadowId})`,
  });
  glyphWrap.appendChild(createAlloGlyphGroup(COLORS.greenDark));

  g.append(base, sheen, glyphWrap);
  return g;
}

export interface AlloWordmarkLetters {
  group: SVGGElement;
  a: SVGGElement;
  l1: SVGGElement;
  l2: SVGGElement;
  o: SVGGElement;
}

/**
 * Exact geometric vector wordmark "allo" measured directly from frame_0514.png:
 * Reference bounding boxes (baseline y=627, cap top y=454, x-height top y=499):
 *   a:  x=[885..999]  (w=115, h=129) -> rel x=0..115,   y=45..174
 *   l1: x=[1021..1055](w=35,  h=174) -> rel x=136..171, y=0..174
 *   l2: x=[1078..1113](w=36,  h=174) -> rel x=193..229, y=0..174
 *   o:  x=[1130..1257](w=128, h=129) -> rel x=245..373, y=45..174
 * Total box: 373 x 174 (y=0 is top of 'l', y=174 is baseline).
 */
export function createAlloWordmark(): AlloWordmarkLetters {
  const group = svgEl("g", { id: "allo-wordmark", fill: COLORS.white });

  // 'a' (x: 0..115, y: 45..174): chunky geometric double-storey 'a' matching endcard_allo_f514.png
  const aGroup = svgEl("g", { id: "allo-letter-a" });
  const aPath = svgEl("path", {
    "fill-rule": "evenodd",
    d: [
      // Outer silhouette of 'a'
      "M 6 82",
      "C 9 56, 31 44, 62 44",
      "C 96 44, 114 60, 114 91",
      "L 114 172",
      "L 81 172",
      "L 81 155",
      "C 73 167, 58 175, 39 175",
      "C 14 175, 0 160, 0 137",
      "C 0 112, 18 100, 50 97",
      "L 80 94",
      "L 80 88",
      "C 80 75, 72 68, 58 68",
      "C 45 68, 38 74, 36 82",
      "Z",
      // Inner counter bowl of 'a'
      "M 80 116",
      "L 56 118",
      "C 39 120, 33 126, 33 135",
      "C 33 144, 40 150, 52 150",
      "C 69 150, 80 139, 80 123",
      "Z",
    ].join(" "),
  });
  aGroup.appendChild(aPath);

  // 'l' #1 (x: 136..171, y: 0..172)
  const l1Group = svgEl("g", { id: "allo-letter-l1" });
  l1Group.appendChild(svgEl("rect", { x: 136, y: 0, width: 35, height: 172, rx: 1 }));

  // 'l' #2 (x: 193..228, y: 0..172)
  const l2Group = svgEl("g", { id: "allo-letter-l2" });
  l2Group.appendChild(svgEl("rect", { x: 193, y: 0, width: 35, height: 172, rx: 1 }));

  // 'o' (x: 245..373, y: 44..175, center 309, 109.5)
  const oGroup = svgEl("g", { id: "allo-letter-o" });
  const oPath = svgEl("path", {
    "fill-rule": "evenodd",
    d: [
      // Outer ellipse (rx=64, ry=65.5)
      "M 309 44",
      "A 64 65.5 0 1 1 308.99 44 Z",
      // Inner counter hole (rx=29.5, ry=37.5)
      "M 309 72",
      "A 29.5 37.5 0 1 0 309.01 72 Z",
    ].join(" "),
  });
  oGroup.appendChild(oPath);

  group.append(aGroup, l1Group, l2Group, oGroup);
  return { group, a: aGroup, l1: l1Group, l2: l2Group, o: oGroup };
}
