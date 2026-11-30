import { COLORS } from "../colors";
import { clamp, lerp } from "../easings";
import { fmt, setAttrs, svgEl } from "../svg";
import { GrokBotRig } from "./grokbot";

export interface IphoneBannerState {
  /** 0 = compact Dynamic Island pill with status bar, 1 = expanded call banner */
  expand: number;
  /** 0.78 = incoming call compact pill (f199-f216), 1.0 = full width active banner (f223+) */
  bannerScale: number;
  /** 0 = incoming grey person avatar, 1 = white Grok Bot avatar */
  botLanded: number;
  /** Scale bounce on white Grok Bot avatar when landing */
  botAvatarScale: number;
  /** 0 = "mobile" / "Gonzalo Rascon", 1 = "Grok Bot" / "Forwarding Call" */
  textMorph: number;
  /** 0 = accept green button + decline red button side-by-side, 1 = waveform + red button on right */
  activeMorph: number;
  /** Current frame (for animated audio waveform bars) */
  frame: number;
  /** Bot avatar eyes look yaw/pitch */
  botYaw: number;
  botPitch: number;
  botEyeOpen: number;
}

/**
 * Pure SVG vector iPhone 16 Pro (measured directly from frame_0250.png):
 *   Outer frame: x=[244..1674] (w=1430), top_y=0 in local coords (placed at y=phoneTopY)
 *   Screen area: x=[74..1356]  (w=1282), top_y=65, corner radius 132
 *   Call banner: x=[84..1344]  (w=1260), y=[75..355] (h=280, rx=140)
 *   App grid:    4 cols x 2 rows of 236x236 squircles!
 */
export class IphoneVectorRig {
  public readonly root: SVGGElement;
  private readonly statusBar: SVGGElement;
  private readonly bannerGroup: SVGGElement;
  private readonly bannerBg: SVGRectElement;
  private readonly greyAvatar: SVGGElement;
  private readonly botAvatarGroup: SVGGElement;
  public readonly botAvatarRig: GrokBotRig;
  private readonly labelTop: SVGTextElement;
  private readonly labelMain: SVGTextElement;
  private readonly redBtnGroup: SVGGElement;
  private readonly greenBtnGroup: SVGGElement;
  private readonly waveGroup: SVGGElement;
  private readonly waveBars: SVGRectElement[] = [];

  constructor(parent: SVGElement, defs: SVGDefsElement) {
    this.root = svgEl("g", { id: "iphone-rig" });

    // ---- GRADIENTS & CLIPS ----
    // Exact measured f250: outer width = 1414 (x=252..1666), screen width = 1282 (local x=66..1348, y=65)
    const clipId = "iphone-screen-clip";
    const screenClip = svgEl("clipPath", { id: clipId }, [
      svgEl("rect", { x: 66, y: 65, width: 1282, height: 1500, rx: 168 }),
    ]);

    const bezelGrad = svgEl("linearGradient", { id: "bezel-rim", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#6C7076" }),
      svgEl("stop", { offset: "3%", "stop-color": "#383B40" }),
      svgEl("stop", { offset: "8%", "stop-color": "#1E2024" }),
      svgEl("stop", { offset: "100%", "stop-color": "#18191D" }),
    ]);

    const wallGrad = svgEl("linearGradient", { id: "ios-wall", x1: "0%", y1: "0%", x2: "10%", y2: "100%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#0A935A" }),
      svgEl("stop", { offset: "50%", "stop-color": "#0A8E58" }),
      svgEl("stop", { offset: "100%", "stop-color": "#08824F" }),
    ]);

    const ftGrad = svgEl("linearGradient", { id: "ios-ft-g", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#5BF073" }),
      svgEl("stop", { offset: "100%", "stop-color": "#20C843" }),
    ]);

    const mailGrad = svgEl("linearGradient", { id: "ios-mail-g", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#58B9FF" }),
      svgEl("stop", { offset: "100%", "stop-color": "#1972F4" }),
    ]);

    const camBgGrad = svgEl("linearGradient", { id: "ios-cam-bg", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#D7D9DD" }),
      svgEl("stop", { offset: "100%", "stop-color": "#A8ABB2" }),
    ]);

    const camLensGrad = svgEl("radialGradient", { id: "ios-cam-lens", cx: "42%", cy: "38%", r: "58%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#1A325C" }),
      svgEl("stop", { offset: "38%", "stop-color": "#0B162C" }),
      svgEl("stop", { offset: "70%", "stop-color": "#13294E" }),
      svgEl("stop", { offset: "100%", "stop-color": "#050912" }),
    ]);

    const camGlintGrad = svgEl("radialGradient", { id: "ios-cam-glint", cx: "50%", cy: "50%", r: "50%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#A7DCFF", "stop-opacity": "0.95" }),
      svgEl("stop", { offset: "50%", "stop-color": "#4588F5", "stop-opacity": "0.55" }),
      svgEl("stop", { offset: "100%", "stop-color": "#1E3A8A", "stop-opacity": "0" }),
    ]);

    const notesYellow = svgEl("linearGradient", { id: "ios-notes-y", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, [
      svgEl("stop", { offset: "0%", "stop-color": "#FDE14A" }),
      svgEl("stop", { offset: "100%", "stop-color": "#F6C922" }),
    ]);

    defs.append(screenClip, bezelGrad, wallGrad, ftGrad, mailGrad, camBgGrad, camLensGrad, camGlintGrad, notesYellow);

    // ---- HARDWARE CHASSIS & TITANIUM BEZEL ----
    const chassis = svgEl("g", { id: "iphone-chassis" });
    // Left side buttons (action + volume up)
    chassis.append(
      svgEl("rect", { x: -8, y: 690, width: 10, height: 112, rx: 4, fill: "#3A3C42" }),
      svgEl("rect", { x: -8, y: 865, width: 10, height: 210, rx: 4, fill: "#3A3C42" }),
      // Outer metallic titanium frame (exact measured width 1414, rx=236 matching frame_0250.png)
      svgEl("rect", { x: 0, y: 0, width: 1414, height: 1620, rx: 236, fill: "url(#bezel-rim)" }),
      // Subtle top rim sheen
      svgEl("rect", {
        x: 4,
        y: 4,
        width: 1406,
        height: 1612,
        rx: 232,
        fill: "none",
        stroke: "rgba(255,255,255,0.22)",
        "stroke-width": 4,
      }),
      // Inner black glass bezel
      svgEl("rect", { x: 18, y: 18, width: 1378, height: 1584, rx: 218, fill: "#050608" }),
      // Earpiece speaker slit at top center
      svgEl("rect", { x: 552, y: 18, width: 310, height: 12, rx: 6, fill: "#23252A" }),
      // Antenna band accent top-right
      svgEl("rect", { x: 1118, y: 0, width: 22, height: 16, fill: "#2E3036" }),
    );

    // ---- SCREEN CONTENT (CLIPPED) ----
    const screen = svgEl("g", { "clip-path": `url(#${clipId})` });
    screen.appendChild(svgEl("rect", { x: 66, y: 65, width: 1282, height: 1500, fill: "url(#ios-wall)" }));

    // ---- APP ICONS GRID (4 cols x 2 rows, exact measured 208x208 relative to outer x=252) ----
    // Row 1 abs x=[408, 706, 1004, 1304] -> local x=[156, 454, 752, 1052], local y=355
    // Row 2 local y=628
    const iconsGroup = svgEl("g", { id: "iphone-icons" });
    iconsGroup.append(
      this.makeFaceTimeIcon(156, 355),
      this.makeCalendarIcon(454, 355),
      this.makePhotosIcon(752, 355),
      this.makeCameraIcon(1052, 355),
      this.makeMailIcon(156, 628),
      this.makeNotesIcon(454, 628),
      this.makeRemindersIcon(752, 628),
      this.makeClockIcon(1052, 628),
    );
    screen.appendChild(iconsGroup);

    // ---- STATUS BAR (visible when Dynamic Island is compact, f190-f197) ----
    this.statusBar = svgEl("g", { id: "iphone-statusbar" });
    const timeTxt = svgEl("text", {
      x: 245,
      y: 168,
      fill: COLORS.white,
      "font-family": "Inter, sans-serif",
      "font-size": 46,
      "font-weight": 600,
      "text-anchor": "middle",
    });
    timeTxt.textContent = "9:41";
    // Signal bars (4 ascending bars)
    const sig = svgEl("g", { transform: "translate(1060 134)", fill: COLORS.white }, [
      svgEl("rect", { x: 0, y: 20, width: 9, height: 14, rx: 2.5 }),
      svgEl("rect", { x: 14, y: 14, width: 9, height: 20, rx: 2.5 }),
      svgEl("rect", { x: 28, y: 7, width: 9, height: 27, rx: 2.5 }),
      svgEl("rect", { x: 42, y: 0, width: 9, height: 34, rx: 2.5 }),
    ]);
    // Wi-Fi arcs
    const wifi = svgEl("g", { transform: "translate(1132 135)", fill: "none", stroke: COLORS.white, "stroke-linecap": "round" }, [
      svgEl("path", { d: "M 2 12 A 28 28 0 0 1 42 12", "stroke-width": 4.8 }),
      svgEl("path", { d: "M 9 20 A 18 18 0 0 1 35 20", "stroke-width": 4.8 }),
      svgEl("circle", { cx: 22, cy: 30, r: 4, fill: COLORS.white, stroke: "none" }),
    ]);
    // Battery
    const batt = svgEl("g", { transform: "translate(1194 134)" }, [
      svgEl("rect", { x: 0, y: 2, width: 64, height: 32, rx: 9, fill: "none", stroke: "rgba(255,255,255,0.5)", "stroke-width": 3.5 }),
      svgEl("rect", { x: 5, y: 7, width: 54, height: 22, rx: 5, fill: COLORS.white }),
      svgEl("path", { d: "M 69 12 L 69 24", stroke: "rgba(255,255,255,0.55)", "stroke-width": 4.5, "stroke-linecap": "round" }),
    ]);
    this.statusBar.append(timeTxt, sig, wifi, batt);
    screen.appendChild(this.statusBar);

    // ---- MORPHING DYNAMIC ISLAND / CALL BANNER ----
    // Expanded geometry: x=84..1344 (w=1260), y=75..355 (h=280, rx=140)
    // Compact geometry:  x=538..892  (w=354),  y=108..208 (h=100, rx=50)
    this.bannerBg = svgEl("rect", {
      id: "iphone-banner-bg",
      x: 538,
      y: 108,
      width: 354,
      height: 100,
      rx: 50,
      fill: COLORS.black,
    });

    // Grey person avatar circle (centered at x=250, y=224, r=72 relative to outer x=252)
    this.greyAvatar = svgEl("g", { id: "iphone-grey-avatar", transform: "translate(250 224)" }, [
      svgEl("circle", { cx: 0, cy: 0, r: 72, fill: COLORS.avatarGray }),
      svgEl("circle", { cx: 0, cy: -15, r: 24, fill: COLORS.white }),
      svgEl("path", { d: "M -48 48 C -38 18, 38 18, 48 48 A 72 72 0 0 1 -48 48 Z", fill: COLORS.white }),
    ]);

    // Inverted white Grok Bot avatar inside banner (centered at x=250, y=230)
    this.botAvatarGroup = svgEl("g", { id: "iphone-bot-avatar", opacity: 0 });
    this.botAvatarRig = new GrokBotRig(this.botAvatarGroup, "banner-bot");

    // Text labels ("mobile" / "Gonzalo Rascon" -> "Grok Bot" / "Forwarding Call")
    // Exact measured f250/f280: abs x=615 -> local x=363, top y=214, main y=274
    this.labelTop = svgEl("text", {
      x: 363,
      y: 214,
      fill: COLORS.callSubtleGray,
      "font-family": "Inter, sans-serif",
      "font-size": 38,
      "font-weight": 500,
      "letter-spacing": "-0.02em",
    });
    this.labelTop.textContent = "mobile";

    this.labelMain = svgEl("text", {
      x: 363,
      y: 274,
      fill: COLORS.white,
      "font-family": "Inter, sans-serif",
      "font-size": 50,
      "font-weight": 480,
      "letter-spacing": "-0.025em",
    });
    this.labelMain.textContent = "Gonzalo Rascon";

    // Animated lime-green waveform (13 vertical rounded bars centered at local x=948, y=230)
    this.waveGroup = svgEl("g", { id: "iphone-wave", opacity: 0 });
    const barCount = 13;
    const barW = 9;
    const barGap = 14.5;
    const waveStartX = 948 - ((barCount - 1) * barGap) / 2;
    for (let i = 0; i < barCount; i++) {
      const bx = waveStartX + i * barGap - barW / 2;
      const bar = svgEl("rect", {
        x: fmt(bx),
        y: 220,
        width: barW,
        height: 20,
        rx: barW / 2,
        fill: COLORS.waveGreen,
      });
      this.waveBars.push(bar);
      this.waveGroup.appendChild(bar);
    }

    // Red decline / hangup button (radius 73)
    this.redBtnGroup = svgEl("g", { id: "iphone-red-btn" }, [
      svgEl("circle", { cx: 0, cy: 0, r: 73, fill: COLORS.callRed }),
      // White downward phone handset icon
      svgEl("path", {
        d: "M -36 10 C -39 4, -36 -5, -27 -10 C -11 -18, 11 -18, 27 -10 C 36 -5, 39 4, 36 10 L 31 15 C 27 18, 21 17, 17 13 L 14 7 C 13 4, 11 2, 7 2 L -7 2 C -11 2, -13 4, -14 7 L -17 13 C -21 17, -27 18, -31 15 Z",
        fill: COLORS.white,
      }),
    ]);

    // Green accept button (radius 73)
    this.greenBtnGroup = svgEl("g", { id: "iphone-green-btn" }, [
      svgEl("circle", { cx: 0, cy: 0, r: 73, fill: COLORS.callAcceptGreen }),
      // White diagonal phone handset icon
      svgEl("path", {
        d: "M -21 -29 C -16 -32, -10 -30, -7 -24 L 0 -10 C 2 -6, 1 -1, -3 2 L -7 5 C -8 7, -8 10, -6 13 C -1 20, 6 25, 13 28 C 16 29, 19 28, 21 26 L 24 21 C 27 17, 32 16, 36 19 L 47 26 C 52 29, 53 35, 49 40 L 42 48 C 36 53, 27 54, 18 51 C -6 43, -29 20, -37 -4 C -40 -13, -38 -23, -32 -29 Z",
        fill: COLORS.white,
        transform: "translate(-5 -11) scale(0.86)",
      }),
    ]);

    this.bannerGroup = svgEl("g", { id: "iphone-banner-group" });
    this.bannerGroup.append(
      this.bannerBg,
      this.greyAvatar,
      this.botAvatarGroup,
      this.labelTop,
      this.labelMain,
      this.waveGroup,
      this.redBtnGroup,
      this.greenBtnGroup,
    );
    screen.appendChild(this.bannerGroup);

    this.root.append(chassis, screen);
    parent.appendChild(this.root);
  }

  private iconBase(x: number, y: number, fill: string): SVGGElement {
    // All 8 icons are authored in 236x236 internal space and scaled cleanly to exact 208x208!
    const sc = 208 / 236;
    const g = svgEl("g", { transform: `translate(${x} ${y}) scale(${fmt(sc)})` });
    g.appendChild(svgEl("rect", { x: 0, y: 0, width: 236, height: 236, rx: 56, fill }));
    return g;
  }

  private makeFaceTimeIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, "url(#ios-ft-g)");
    g.append(
      svgEl("rect", { x: 40, y: 66, width: 112, height: 104, rx: 22, fill: "rgba(255,255,255,0.92)" }),
      svgEl("path", {
        d: "M 156 101 L 194 75 C 199 72, 205 75, 205 81 L 205 155 C 205 161, 199 164, 194 161 L 156 135 Z",
        fill: "rgba(255,255,255,0.88)",
      }),
    );
    return g;
  }

  private makeCalendarIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, COLORS.white);
    const day = svgEl("text", {
      x: 118,
      y: 66,
      fill: "#E53935",
      "font-family": "Inter, sans-serif",
      "font-size": 44,
      "font-weight": 600,
      "text-anchor": "middle",
    });
    day.textContent = "Tue";
    const num = svgEl("text", {
      x: 118,
      y: 196,
      fill: "#1C1C1E",
      "font-family": "Inter, sans-serif",
      "font-size": 146,
      "font-weight": 400,
      "text-anchor": "middle",
    });
    num.textContent = "1";
    g.append(day, num);
    return g;
  }

  private makePhotosIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, COLORS.white);
    const colors = [
      "#FF8A00",
      "#FFD000",
      "#8CD91E",
      "#23C48E",
      "#2B94F8",
      "#6B5CE7",
      "#D946EF",
      "#FF3B5C",
    ];
    const flower = svgEl("g", { transform: "translate(118 118)" });
    colors.forEach((col, i) => {
      const deg = i * 45;
      flower.appendChild(
        svgEl("rect", {
          x: -23,
          y: -92,
          width: 46,
          height: 82,
          rx: 23,
          fill: col,
          opacity: "0.82",
          transform: `rotate(${deg})`,
        }),
      );
    });
    g.appendChild(flower);
    return g;
  }

  private makeCameraIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, "url(#ios-cam-bg)");
    g.append(
      svgEl("circle", { cx: 118, cy: 118, r: 94, fill: "#5B5E65" }),
      svgEl("circle", { cx: 118, cy: 118, r: 85, fill: "#181A1F" }),
      svgEl("circle", { cx: 118, cy: 118, r: 68, fill: "url(#ios-cam-lens)", stroke: "#2D3648", "stroke-width": 4 }),
      svgEl("circle", { cx: 118, cy: 118, r: 44, fill: "#070C17", stroke: "#244780", "stroke-width": 3 }),
      svgEl("circle", { cx: 102, cy: 102, r: 22, fill: "url(#ios-cam-glint)" }),
      svgEl("circle", { cx: 141, cy: 138, r: 16, fill: "url(#ios-cam-glint)", opacity: "0.7" }),
      svgEl("circle", { cx: 101, cy: 99, r: 6, fill: "#FFFFFF", opacity: "0.85" }),
    );
    return g;
  }

  private makeMailIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, "url(#ios-mail-g)");
    g.append(
      svgEl("rect", { x: 34, y: 58, width: 168, height: 120, rx: 14, fill: "rgba(255,255,255,0.92)" }),
      svgEl("path", {
        d: "M 39 65 L 118 128 L 197 65",
        fill: "none",
        stroke: "#90C7FF",
        "stroke-width": 6,
        "stroke-linejoin": "round",
      }),
      svgEl("path", {
        d: "M 42 172 L 94 118 M 194 172 L 142 118",
        fill: "none",
        stroke: "#AED8FF",
        "stroke-width": 4.5,
      }),
    );
    return g;
  }

  private makeNotesIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, "#FBFBFD");
    const clip = svgEl("clipPath", { id: "notes-clip" }, [
      svgEl("rect", { x: 0, y: 0, width: 236, height: 236, rx: 54 }),
    ]);
    const inner = svgEl("g", { "clip-path": "url(#notes-clip)" }, [
      svgEl("rect", { x: 0, y: 0, width: 236, height: 54, fill: "url(#ios-notes-y)" }),
      svgEl("line", { x1: 0, y1: 66, x2: 236, y2: 66, stroke: "#CFCFD4", "stroke-width": 5, "stroke-dasharray": "6 10" }),
      svgEl("line", { x1: 28, y1: 112, x2: 208, y2: 112, stroke: "#E5E5EA", "stroke-width": 4 }),
      svgEl("line", { x1: 28, y1: 158, x2: 208, y2: 158, stroke: "#E5E5EA", "stroke-width": 4 }),
      svgEl("line", { x1: 28, y1: 202, x2: 208, y2: 202, stroke: "#E5E5EA", "stroke-width": 4 }),
    ]);
    g.append(clip, inner);
    return g;
  }

  private makeRemindersIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, COLORS.white);
    const rows: [number, string, string][] = [
      [62, "#2F80ED", "#93C5FD"],
      [118, "#EF4444", "#FCA5A5"],
      [174, "#F59E0B", "#FCD34D"],
    ];
    for (const [ry, col, ring] of rows) {
      g.append(
        svgEl("circle", { cx: 52, cy: ry, r: 19, fill: ring, opacity: "0.55" }),
        svgEl("circle", { cx: 52, cy: ry, r: 12, fill: col }),
        svgEl("line", { x1: 86, y1: ry, x2: 200, y2: ry, stroke: "#D1D1D6", "stroke-width": 5, "stroke-linecap": "round" }),
      );
    }
    return g;
  }

  private makeClockIcon(x: number, y: number): SVGGElement {
    const g = this.iconBase(x, y, COLORS.white);
    const cx = 118;
    const cy = 118;
    // 60 dial tick marks
    for (let i = 0; i < 60; i++) {
      const ang = (i * 6 * Math.PI) / 180;
      const major = i % 5 === 0;
      const r1 = major ? 80 : 88;
      const r2 = 104;
      g.appendChild(
        svgEl("line", {
          x1: fmt(cx + Math.sin(ang) * r1),
          y1: fmt(cy - Math.cos(ang) * r1),
          x2: fmt(cx + Math.sin(ang) * r2),
          y2: fmt(cy - Math.cos(ang) * r2),
          stroke: major ? "#2C2C2E" : "#C7C7CC",
          "stroke-width": major ? 4 : 2.2,
          "stroke-linecap": "round",
        }),
      );
    }
    // 12, 3, 6, 9 numerals
    const nums: [string, number, number][] = [
      ["12", cx, 66],
      ["3", 174, 130],
      ["6", cx, 192],
      ["9", 62, 130],
    ];
    for (const [label, nx, ny] of nums) {
      const t = svgEl("text", {
        x: nx,
        y: ny,
        fill: "#1C1C1E",
        "font-family": "Inter, sans-serif",
        "font-size": 34,
        "font-weight": 500,
        "text-anchor": "middle",
      });
      t.textContent = label;
      g.appendChild(t);
    }
    // Hour hand (~10:09), minute hand (~2:00), orange second hand (6:00)
    g.append(
      svgEl("line", { x1: cx, y1: cy, x2: 78, y2: 88, stroke: "#1C1C1E", "stroke-width": 8.5, "stroke-linecap": "round" }),
      svgEl("line", { x1: cx, y1: cy, x2: 176, y2: 74, stroke: "#1C1C1E", "stroke-width": 7.5, "stroke-linecap": "round" }),
      svgEl("line", { x1: cx, y1: cy - 22, x2: cx, y2: 202, stroke: "#FF9500", "stroke-width": 4.2, "stroke-linecap": "round" }),
      svgEl("circle", { cx, cy, r: 8, fill: "#1C1C1E" }),
      svgEl("circle", { cx, cy, r: 4, fill: "#FF9500" }),
    );
    return g;
  }

  public setPosition(topY: number, scale = 1): void {
    // Exact measured f250 outer x=[252..1666] (w=1414, center=959)
    const x = 959 - 707 * scale;
    this.root.setAttribute(
      "transform",
      `translate(${fmt(x)} ${fmt(topY)}) scale(${fmt(scale)})`,
    );
  }

  public updateBanner(s: IphoneBannerState): void {
    const e = clamp(s.expand, 0, 1);
    const bs = clamp(s.bannerScale, 0.5, 1.1);

    // Status bar fades out cleanly as Dynamic Island expands
    this.statusBar.setAttribute("opacity", fmt(clamp(1 - e * 2.5, 0, 1)));

    // Compact-to-full scale around top-center of Dynamic Island (x=707, y=108)
    // During incoming call (f199-f216) pill sits at ~0.78x width/height; expands to 1.0x as bot dives in!
    this.bannerGroup.setAttribute(
      "transform",
      `translate(707 104) scale(${fmt(bs)}) translate(-707 -104)`,
    );

    // Banner pill morphs from compact Dynamic Island (354x100) to full Call Banner (1260x280)
    const bx = lerp(530, 76, e);
    const by = lerp(108, 75, e);
    const bw = lerp(354, 1260, e);
    const bh = lerp(100, 280, e);
    const br = lerp(50, 140, e);
    setAttrs(this.bannerBg, {
      x: fmt(bx),
      y: fmt(by),
      width: fmt(bw),
      height: fmt(bh),
      rx: fmt(br),
    });

    // Inner call UI fades in once pill is > 35% expanded
    const contentOp = clamp((e - 0.35) / 0.45, 0, 1);

    // Grey person avatar vs White Grok Bot avatar
    const landed = clamp(s.botLanded, 0, 1);
    this.greyAvatar.setAttribute("opacity", fmt(contentOp * (1 - landed)));
    this.botAvatarGroup.setAttribute("opacity", fmt(contentOp * landed));
    if (landed > 0.01) {
      this.botAvatarRig.update({
        x: 250,
        y: 229,
        radius: 71.5 * s.botAvatarScale,
        yaw: s.botYaw,
        pitch: s.botPitch,
        eyeOpen: s.botEyeOpen,
        eyeHeightScale: 0.96,
        inverted: true,
        headphones: {
          visible: true,
          attached: true,
          wrapProgress: 1,
        },
      });
    }

    // Text slot-replace morph: "mobile" -> "Grok Bot", "Gonzalo Rascon" -> "Forwarding Call"
    const tm = clamp(s.textMorph, 0, 1);
    const morphText = (from: string, to: string, p: number): string => {
      if (p <= 0.01) return from;
      if (p >= 0.99) return to;
      const maxLen = Math.max(from.length, to.length);
      const cut = Math.floor(p * (maxLen + 2));
      let out = "";
      for (let i = 0; i < maxLen; i++) {
        if (i < cut - 1) {
          out += to[i] ?? "";
        } else if (i === cut - 1) {
          out += to[i] ?? " ";
        } else {
          out += from[i] ?? "";
        }
      }
      return out;
    };
    this.labelTop.textContent = morphText("mobile", "Grok Bot", tm);
    this.labelMain.textContent = morphText("Gonzalo Rascon", "Forwarding Call", tm);
    this.labelTop.setAttribute("opacity", fmt(contentOp));
    this.labelMain.setAttribute("opacity", fmt(contentOp));

    // Red button slides right from local x=982 to x=1175, y=230 as green accept button collapses
    const am = clamp(s.activeMorph, 0, 1);
    const redX = lerp(982, 1175, am);
    this.redBtnGroup.setAttribute("transform", `translate(${fmt(redX)} 230)`);
    this.redBtnGroup.setAttribute("opacity", fmt(contentOp));

    const greenScale = clamp(1 - am * 1.4, 0, 1);
    this.greenBtnGroup.setAttribute(
      "transform",
      `translate(1175 230) scale(${fmt(greenScale)})`,
    );
    this.greenBtnGroup.setAttribute("opacity", fmt(contentOp * greenScale));

    // Waveform expands & animates organically when activeMorph > 0.1
    const waveReveal = clamp((am - 0.08) / 0.55, 0, 1);
    this.waveGroup.setAttribute("opacity", fmt(contentOp * waveReveal));
    if (waveReveal > 0.01) {
      // Deterministic organic speech-like envelope per bar matching f235-f290
      const t = s.frame / 30;
      const envWeights = [0.42, 0.78, 0.95, 0.88, 0.62, 0.68, 0.56, 0.44, 0.22, 0.72, 0.88, 0.68, 0.55];
      for (let i = 0; i < this.waveBars.length; i++) {
        const bar = this.waveBars[i]!;
        const w0 = envWeights[i] ?? 0.5;
        const osc =
          0.52 +
          0.28 * Math.sin(t * 14.5 + i * 1.35) +
          0.2 * Math.cos(t * 21.0 - i * 0.92);
        const h = Math.max(9, 98 * w0 * osc * waveReveal);
        setAttrs(bar, {
          y: fmt(230 - h / 2),
          height: fmt(h),
        });
      }
    }
  }
}
