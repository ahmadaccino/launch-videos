import { COLORS } from "../colors";
import { clamp, lerp } from "../easings";
import { fmt, setAttrs, svgEl } from "../svg";
import type { GrokBotState } from "../types";

function pillPath(cx: number, cy: number, w: number, h: number, r: number): string {
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw, hh);
  const x0 = cx - hw;
  const y0 = cy - hh;
  return [
    `M ${fmt(x0 + cr)} ${fmt(y0)}`,
    `L ${fmt(x0 + w - cr)} ${fmt(y0)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x0 + w)} ${fmt(y0 + cr)}`,
    `L ${fmt(x0 + w)} ${fmt(y0 + h - cr)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x0 + w - cr)} ${fmt(y0 + h)}`,
    `L ${fmt(x0 + cr)} ${fmt(y0 + h)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x0)} ${fmt(y0 + h - cr)}`,
    `L ${fmt(x0)} ${fmt(y0 + cr)}`,
    `A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x0 + cr)} ${fmt(y0)}`,
    "Z",
  ].join(" ");
}

/**
 * Parametric 2.5D SVG vector Grok Bot + Headphones + Mic rig.
 * Normalized to unit radius R = 100 in local space, transformed smoothly for every frame.
 */
export class GrokBotRig {
  public readonly root: SVGGElement;
  private readonly headTransform: SVGGElement;
  private readonly backPhones: SVGGElement;
  private readonly headbandBack: SVGPathElement;
  private readonly farCup: SVGEllipseElement;
  private readonly headCircle: SVGCircleElement;
  private readonly eyesGroup: SVGGElement;
  private readonly eyeLeft: SVGPathElement;
  private readonly eyeRight: SVGPathElement;
  private readonly frontPhones: SVGGElement;
  private readonly headbandFront: SVGPathElement;
  private readonly nearCup: SVGPathElement;
  private readonly micStem: SVGPathElement;
  private readonly micCapsule: SVGEllipseElement;

  // Detached floating headset group (used during f046-f067 headphone arrival)
  private readonly detachedPhones: SVGGElement;
  private readonly detBand: SVGPathElement;
  private readonly detLeftCup: SVGPathElement;
  private readonly detRightCup: SVGEllipseElement;
  private readonly detMicStem: SVGPathElement;
  private readonly detMicCapsule: SVGEllipseElement;

  constructor(parent: SVGElement, idPrefix = "bot") {
    this.root = svgEl("g", { id: `${idPrefix}-root` });
    this.headTransform = svgEl("g", { id: `${idPrefix}-head-xform` });

    // Layer 1: Headphones behind head (far earcup + upper band arch)
    this.backPhones = svgEl("g", { id: `${idPrefix}-hp-back` });
    this.headbandBack = svgEl("path", {
      fill: "none",
      stroke: COLORS.green,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    });
    this.farCup = svgEl("ellipse", { fill: COLORS.green });
    this.backPhones.append(this.farCup, this.headbandBack);

    // Layer 2: Head circle + Eyes
    this.headCircle = svgEl("circle", { cx: 0, cy: 0, r: 100, fill: COLORS.black });
    this.eyesGroup = svgEl("g", { id: `${idPrefix}-eyes` });
    this.eyeLeft = svgEl("path", { fill: COLORS.botEyeWhite });
    this.eyeRight = svgEl("path", { fill: COLORS.botEyeWhite });
    this.eyesGroup.append(this.eyeLeft, this.eyeRight);

    // Layer 3: Foreground headphone earcup + mic boom + mic capsule
    this.frontPhones = svgEl("g", { id: `${idPrefix}-hp-front` });
    this.headbandFront = svgEl("path", {
      fill: "none",
      stroke: COLORS.green,
      "stroke-linecap": "round",
    });
    this.nearCup = svgEl("path", { fill: COLORS.green });
    this.micStem = svgEl("path", {
      fill: "none",
      stroke: COLORS.green,
      "stroke-linecap": "round",
    });
    this.micCapsule = svgEl("ellipse", { fill: COLORS.green });
    this.frontPhones.append(this.headbandFront, this.micStem, this.nearCup, this.micCapsule);

    this.headTransform.append(
      this.backPhones,
      this.headCircle,
      this.eyesGroup,
      this.frontPhones,
    );

    // Detached headphones (unit radius 100 matching attached geometry)
    this.detachedPhones = svgEl("g", { id: `${idPrefix}-hp-detached`, opacity: 0 });
    this.detBand = svgEl("path", {
      fill: "none",
      stroke: COLORS.green,
      "stroke-width": 17,
      "stroke-linecap": "round",
    });
    this.detRightCup = svgEl("ellipse", {
      fill: COLORS.green,
      cx: 101,
      cy: 6,
      rx: 25,
      ry: 42,
      transform: "rotate(-6 101 6)",
    });
    this.detLeftCup = svgEl("path", { fill: COLORS.green });
    this.detMicStem = svgEl("path", {
      fill: "none",
      stroke: COLORS.green,
      "stroke-width": 8.5,
      "stroke-linecap": "round",
    });
    this.detMicCapsule = svgEl("ellipse", { fill: COLORS.green });
    this.detachedPhones.append(
      this.detRightCup,
      this.detBand,
      this.detMicStem,
      this.detLeftCup,
      this.detMicCapsule,
    );
    this.buildDetachedGeometry();

    this.root.append(this.headTransform, this.detachedPhones);
    parent.appendChild(this.root);
  }

  private buildDetachedGeometry(): void {
    // Clean compact front-3/4 headphone silhouette matching f054-f066
    this.detBand.setAttribute("d", "M -88 12 C -90 -106, 90 -106, 88 12");
    this.detBand.setAttribute("stroke-width", "19");
    this.detLeftCup.setAttribute("d", this.earcupPath(-88, 22, 24, 42, -8));
    setAttrs(this.detRightCup, {
      cx: 87,
      cy: 16,
      rx: 22,
      ry: 38,
      transform: "rotate(6 87 16)",
    });
    this.detMicStem.setAttribute("d", "M -72 32 Q -54 58 -24 54");
    setAttrs(this.detMicCapsule, {
      cx: -16,
      cy: 52,
      rx: 18,
      ry: 11.5,
      transform: "rotate(6 -16 52)",
    });
  }

  private earcupPath(cx: number, cy: number, rx: number, ry: number, tiltDeg: number): string {
    // Smooth organic rounded bean/pill pad (slightly wider on outer side, flatter against head)
    const rad = (tiltDeg * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    const pt = (lx: number, ly: number): string =>
      `${fmt(cx + lx * c - ly * s)} ${fmt(cy + lx * s + ly * c)}`;

    const k = 0.58;
    const kInner = 0.52;
    return [
      `M ${pt(0, -ry)}`,
      `C ${pt(rx * kInner, -ry)}, ${pt(rx, -ry * kInner)}, ${pt(rx, 0)}`,
      `C ${pt(rx, ry * kInner)}, ${pt(rx * kInner, ry)}, ${pt(0, ry)}`,
      `C ${pt(-rx * k, ry)}, ${pt(-rx * 1.06, ry * k)}, ${pt(-rx * 1.06, 0)}`,
      `C ${pt(-rx * 1.06, -ry * k)}, ${pt(-rx * k, -ry)}, ${pt(0, -ry)}`,
      "Z",
    ].join(" ");
  }

  public update(state: GrokBotState): void {
    const opacity = state.opacity ?? 1;
    this.root.setAttribute("opacity", fmt(opacity));
    if (opacity <= 0.001) return;

    const s = state.radius / 100;
    const sx = s * (state.scaleX ?? 1);
    const sy = s * (state.scaleY ?? 1);
    const rot = state.rotation ?? 0;

    this.headTransform.setAttribute(
      "transform",
      `translate(${fmt(state.x)} ${fmt(state.y)}) rotate(${fmt(rot)}) scale(${fmt(sx)} ${fmt(sy)})`,
    );

    const headFill = state.inverted ? COLORS.white : COLORS.black;
    const eyeFill = state.inverted ? COLORS.black : COLORS.botEyeWhite;
    this.headCircle.setAttribute("fill", headFill);
    this.eyeLeft.setAttribute("fill", eyeFill);
    this.eyeRight.setAttribute("fill", eyeFill);

    // ---- 2.5D EYES PROJECTION ON SPHERE (R = 100) ----
    const eyesVis = state.eyesVisible ?? true;
    const eyeOpen = clamp(state.eyeOpen ?? 1, 0.06, 1.3);
    const eyeHScale = state.eyeHeightScale ?? 1;
    const eyeRoll = state.eyeRollDeg ?? 0;
    const yaw = state.yaw;
    const pitch = state.pitch;

    if (!eyesVis) {
      this.eyesGroup.setAttribute("opacity", "0");
    } else {
      this.eyesGroup.setAttribute("opacity", "1");
      this.eyesGroup.setAttribute("transform", eyeRoll ? `rotate(${fmt(eyeRoll)})` : "");

      const halfSep = 0.285; // radians between eye centers (~0.57 * R)
      const baseW = 26;
      const baseH = 44 * eyeHScale * eyeOpen;
      const baseCornerR = Math.min(12.2, baseW * 0.46, baseH * 0.46);

      const renderEye = (el: SVGPathElement, offsetAngle: number) => {
        const theta = yaw + offsetAngle;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);

        // Hide eye when turned past edge of sphere
        if (cosT < 0.08) {
          el.setAttribute("opacity", "0");
          return;
        }
        const edgeFade = clamp((cosT - 0.08) / 0.18, 0, 1);
        el.setAttribute("opacity", fmt(edgeFade));

        // Spherical projection onto circle face (radius 86 so eyes stay cleanly inside silhouette)
        const faceR = 86;
        const ex = faceR * sinT * cosP;
        const ey = faceR * sinP - 4;
        const foreshortenX = Math.max(0.28, Math.pow(cosT, 0.55));
        const foreshortenY = Math.max(0.55, Math.pow(cosP, 0.4));
        const w = baseW * foreshortenX;
        const h = Math.max(4.5, baseH * foreshortenY);
        const cr = Math.min(baseCornerR * foreshortenX, w * 0.48, h * 0.48);

        // Subtle spherical tilt matching ref (tilts slightly counter-clockwise when looking right)
        const tilt = -yaw * 17 + sinT * sinP * 14;
        el.setAttribute("d", pillPath(0, 0, w, h, cr));
        el.setAttribute("transform", `translate(${fmt(ex)} ${fmt(ey)}) rotate(${fmt(tilt)})`);
      };

      renderEye(this.eyeLeft, -halfSep);
      renderEye(this.eyeRight, halfSep);
    }

    // ---- HEADPHONES (ATTACHED vs DETACHED) ----
    const hp = state.headphones;
    if (!hp.visible) {
      this.backPhones.setAttribute("opacity", "0");
      this.frontPhones.setAttribute("opacity", "0");
      this.detachedPhones.setAttribute("opacity", "0");
      return;
    }

    const hpOp = hp.opacity ?? 1;
    if (!hp.attached) {
      this.backPhones.setAttribute("opacity", "0");
      this.frontPhones.setAttribute("opacity", "0");
      this.detachedPhones.setAttribute("opacity", fmt(hpOp));
      const wx = hp.worldX ?? state.x;
      const wy = hp.worldY ?? state.y - 200;
      const ws = hp.worldScale ?? s;
      const wr = hp.worldRot ?? 0;
      this.detachedPhones.setAttribute(
        "transform",
        `translate(${fmt(wx)} ${fmt(wy)}) rotate(${fmt(wr)}) scale(${fmt(ws)})`,
      );
      return;
    }

    this.detachedPhones.setAttribute("opacity", "0");
    this.backPhones.setAttribute("opacity", fmt(hpOp));
    this.frontPhones.setAttribute("opacity", fmt(hpOp));

    const wrap = clamp(hp.wrapProgress ?? 1, 0, 1);
    const dropY = hp.dropOffsetY ?? 0;
    const hpTilt = hp.tiltDeg ?? 0;

    // 2.5D spherical projection of the left ear (-PI/2) and right ear (+PI/2) rotated by yaw!
    // At yaw = 0 (front): left ear at x = -104, right ear at x = +104
    // At yaw = +0.42 (3/4 looking right, hero pose f074):
    //   left ear (near): angle = -PI/2 + 0.42 = -1.15 -> x = -97, forward (z > 0)
    //   right ear (far): angle = +PI/2 + 0.42 = +1.99 -> x = +96, behind (z < 0)
    // At yaw = -1.45 (left profile f293):
    //   left ear (near): angle = -PI/2 - (-1.45)? Wait: turning head to face RIGHT means
    //   front moves from left (-X) toward +X, so left ear moves from center (z=+1, x=0) to left (-X)!
    //   Using standard yaw where yaw = 0 is front, yaw = +0.4 is looking right, yaw = -1.57 is looking left:
    //   Left ear azimuth = -PI/2 + yaw -> wait: if looking RIGHT (+yaw), left ear comes FORWARD toward camera!
    //   sin(-PI/2 + yaw) = -cos(yaw), cos(-PI/2 + yaw) = sin(yaw)!
    //   Wait: at yaw = +PI/2 (looking full right), left ear is dead center facing camera (x=0, z=+1)!
    //   Look at f293 (trans_text_quote.jpg): bot turns from right-side profile (head facing LEFT, earcup center) to facing right!
    //   So left ear is at azimuth phiL = yaw - PI/2, right ear at phiR = yaw + PI/2.
    //   Wait: at yaw = +0.35 (looking right, hero pose):
    //     phiL = -1.22 -> xL = 104 * sin(-1.22) = -98, zL = cos(-1.22) = +0.34 (in FRONT of head!)
    //     phiR = +1.92 -> xR = 104 * sin(+1.92) = +98, zR = cos(+1.92) = -0.34 (BEHIND head!)
    //   At yaw = +1.57 (looking full RIGHT, side profile f293):
    //     phiL = 0 -> xL = 0, zL = +1 (left earcup dead center in FRONT of head, band vertical straight up!)
    //     phiR = PI -> xR = 0, zR = -1 (hidden behind head!)
    //   OMG THAT MATCHES BOTH f074 AND f293 PERFECTLY WITH ONE UNIFIED 3D FORMULA!!

    const phiL = yaw - Math.PI / 2;
    const phiR = yaw + Math.PI / 2;
    const earR = 97;
    const pitchShiftY = -pitch * 20;

    const xL = earR * Math.sin(phiL);
    const zL = Math.cos(phiL);
    const xR = earR * Math.sin(phiR);
    const zR = Math.cos(phiR);

    // Earcup vertical position shifts slightly with yaw & pitch (in hero pose f074, near cup is slightly lower)
    const yL = 16 + zL * 16 + pitchShiftY + dropY;
    const yR = 6 + zR * 14 + pitchShiftY + dropY;

    // Band crown hugs head cleanly with subtle ~12px gap matching bot_hero_f074.png
    const crownX = lerp(xL, xR, 0.5) * 0.3;
    const crownY = -112 - Math.abs(Math.sin(yaw)) * 4 + pitchShiftY * 0.4 + dropY;
    const bandWidth = lerp(16, 21.5, wrap);

    // Control points for smooth arch from left earcup over crown to right earcup
    const archSpan = Math.max(6, Math.abs(xR - xL));
    const ctrlSpread = Math.max(0.08, archSpan / 196);
    const bandD =
      `M ${fmt(xL)} ${fmt(yL - 10)} ` +
      `C ${fmt(xL - 7 * ctrlSpread)} ${fmt(crownY + 12)}, ${fmt(crownX - 64 * ctrlSpread)} ${fmt(crownY)}, ${fmt(crownX)} ${fmt(crownY)} ` +
      `C ${fmt(crownX + 64 * ctrlSpread)} ${fmt(crownY)}, ${fmt(xR + 7 * ctrlSpread)} ${fmt(crownY + 12)}, ${fmt(xR)} ${fmt(yR - 10)}`;

    const hpXform = hpTilt ? `rotate(${fmt(hpTilt)})` : "";
    this.backPhones.setAttribute("transform", hpXform);
    this.frontPhones.setAttribute("transform", hpXform);

    // Put headband in back layer normally, and render near earcup + mic in front layer
    // When wrap < 1 (Scene 4 endcard reveal), scale headband & cups smoothly
    const cupScale = wrap < 1 ? lerp(0.15, 1, wrap) : 1;

    setAttrs(this.headbandBack, {
      d: bandD,
      "stroke-width": fmt(bandWidth * cupScale),
      opacity: wrap > 0.05 ? "1" : "0",
    });

    // When in near-profile (zL > 0.68, like f293), draw clean narrow band down into centered earcup
    if (zL > 0.68) {
      const frontBandD = `M ${fmt(xL)} ${fmt(yL - 14)} C ${fmt(xL)} ${fmt(crownY + 26)}, ${fmt(crownX)} ${fmt(crownY + 4)}, ${fmt(crownX)} ${fmt(crownY)}`;
      setAttrs(this.headbandFront, {
        d: frontBandD,
        "stroke-width": fmt(bandWidth * 0.65 * cupScale),
        opacity: fmt(clamp((zL - 0.68) / 0.22, 0, 1)),
      });
    } else {
      this.headbandFront.setAttribute("opacity", "0");
    }

    // Far earcup (right ear) behind head
    const farVis = zR < 0.15 && Math.abs(xR) > 36;
    if (farVis) {
      const rxFar = lerp(18, 29, clamp(Math.abs(xR) / 97, 0, 1)) * cupScale;
      const ryFar = 45 * cupScale;
      setAttrs(this.farCup, {
        cx: fmt(xR * 0.99),
        cy: fmt(yR),
        rx: fmt(rxFar),
        ry: fmt(ryFar),
        transform: `rotate(${fmt(-6 - yaw * 8)} ${fmt(xR * 0.99)} ${fmt(yR)})`,
        opacity: fmt(clamp((Math.abs(xR) - 36) / 24, 0, 1)),
      });
    } else {
      this.farCup.setAttribute("opacity", "0");
    }

    // Near earcup (left ear) in front of head (narrower oval in full side-profile f293)
    const profileFactor = clamp((Math.abs(yaw) - 1.0) / 0.55, 0, 1);
    const nearRx = lerp(lerp(29, 34, clamp(Math.max(0, zL), 0, 1)), 22, profileFactor) * cupScale;
    const nearRy = lerp(lerp(48, 52, clamp(Math.max(0, zL), 0, 1)), 40, profileFactor) * cupScale;
    const nearTilt = -6 + zL * 5;
    this.nearCup.setAttribute("d", this.earcupPath(xL, yL, nearRx, nearRy, nearTilt));
    this.nearCup.setAttribute("opacity", wrap > 0.05 ? "1" : "0");

    // Microphone boom + capsule (hides cleanly when turned into full side profile |yaw| > 1.1)
    const micVis = wrap > 0.35 && zL > -0.35 && Math.abs(yaw) < 1.15;
    if (micVis) {
      const profileFade = clamp((1.15 - Math.abs(yaw)) / 0.3, 0, 1);
      const micFade = clamp((wrap - 0.35) / 0.45, 0, 1) * clamp((zL + 0.35) / 0.3, 0, 1) * profileFade;
      // Mouth target on sphere surface: stays cleanly below eyes even when pitching downward (e.g. f200-215!)
      const mouthAngle = yaw - 0.16;
      const micX = 82 * Math.sin(mouthAngle);
      const micY = 48 + Math.max(0, pitch * 26) + Math.min(0, pitchShiftY * 0.45) + dropY;
      // Start point on inner lower edge of left earcup
      const startX = xL + nearRx * 0.48;
      const startY = yL + nearRy * 0.36;
      // Midpoint curves gently downward
      const ctrlX = lerp(startX, micX, 0.45);
      const ctrlY = Math.max(startY, micY) + 12;

      setAttrs(this.micStem, {
        d: `M ${fmt(startX)} ${fmt(startY)} Q ${fmt(ctrlX)} ${fmt(ctrlY)} ${fmt(micX)} ${fmt(micY)}`,
        "stroke-width": fmt(8.5 * cupScale),
        opacity: fmt(micFade),
      });

      const capRx = lerp(18, 23, clamp(Math.cos(mouthAngle), 0.3, 1)) * cupScale;
      const capRy = 14 * cupScale;
      const capAngle = 4 - yaw * 10;
      setAttrs(this.micCapsule, {
        cx: fmt(micX),
        cy: fmt(micY),
        rx: fmt(capRx),
        ry: fmt(capRy),
        transform: `rotate(${fmt(capAngle)} ${fmt(micX)} ${fmt(micY)})`,
        opacity: fmt(micFade),
      });
    } else {
      this.micStem.setAttribute("opacity", "0");
      this.micCapsule.setAttribute("opacity", "0");
    }
  }
}
