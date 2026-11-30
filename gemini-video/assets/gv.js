/* Shared runtime for the Gemini TTS launch-film recreation.
   Everything here is a pure function of timeline time, so any frame can be seeked on its own. */
(function () {
  const FPS = 30000 / 1001;
  const NS = "http://www.w3.org/2000/svg";
  const GV = (window.GV = { FPS });

  /* ── time ─────────────────────────────────────────────────────────────── */
  // A scene host starts half a frame before its first native frame S; f(n) is the scene-local time half a
  // frame before frame n is sampled, so a state placed at f(n) is on screen in frame n and not in n-1.
  GV.hostStart = (S) => Math.max(0, (S - 0.5) / FPS);
  // f.s(n) is the instant frame n itself is sampled (measured per-frame keys go there), and f.fr(t) is the
  // native frame number being sampled at scene time t, for render(t) callbacks.
  GV.clock = function (S) {
    const h = GV.hostStart(S);
    const f = (n) => Math.max(0, (n - 0.5) / FPS - h);
    f.s = (n) => Math.max(0, n / FPS - h);
    f.fr = (t) => (t + h) * FPS;
    return f;
  };
  GV.frames = (n) => n / FPS;

  /* ── easing ───────────────────────────────────────────────────────────── */
  GV.bez = function (x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sx = (t) => ((ax * t + bx) * t + cx) * t;
    const sy = (t) => ((ay * t + by) * t + cy) * t;
    const dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 8; i++) {
        const e = sx(t) - x;
        if (Math.abs(e) < 1e-6) return sy(t);
        const d = dx(t);
        if (Math.abs(d) < 1e-6) break;
        t -= e / d;
      }
      let lo = 0, hi = 1;
      t = x;
      for (let i = 0; i < 30; i++) {
        const e = sx(t) - x;
        if (Math.abs(e) < 1e-6) break;
        if (e > 0) hi = t; else lo = t;
        t = (lo + hi) / 2;
      }
      return sy(t);
    };
  };
  // closed-form damped spring 0 → 1 (zeta < 1 overshoots); settles at ~1 by x = 1
  GV.spring = function (zeta, cycles) {
    const w = (cycles || 1.5) * Math.PI * 2;
    return function (x) {
      if (x >= 1) return 1;
      if (zeta >= 1) return 1 - Math.exp(-w * x) * (1 + w * x);
      const wd = w * Math.sqrt(1 - zeta * zeta);
      return 1 - Math.exp(-zeta * w * x) * (Math.cos(wd * x) + ((zeta * w) / wd) * Math.sin(wd * x));
    };
  };
  GV.ease = {
    // material-style curves the UI moves were closest to when measured
    emph: GV.bez(0.2, 0, 0, 1),
    emphOut: GV.bez(0.05, 0.7, 0.1, 1),
    emphIn: GV.bez(0.3, 0, 0.8, 0.15),
    std: GV.bez(0.4, 0, 0.2, 1),
    inOut: GV.bez(0.65, 0, 0.35, 1),
  };

  /* ── utilities ────────────────────────────────────────────────────────── */
  GV.rng = function (seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  GV.clamp = clamp; GV.lerp = lerp; GV.smooth = smooth;
  GV.svg = function (tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs || {}) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  };
  GV.mix = function (c1, c2, t) {
    const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
    const a = p(c1), b = p(c2);
    return "rgb(" + a.map((v, i) => Math.round(lerp(v, b[i], t))).join(",") + ")";
  };
  // drive a render(t) function from a timeline: t is scene-local seconds
  GV.drive = function (tl, from, to, render) {
    const o = { t: from };
    tl.fromTo(o, { t: from }, { t: to, duration: to - from, ease: "none", onUpdate: () => render(o.t), immediateRender: false }, from);
    return o;
  };


  /* ── keyframes straight from measured frames ──────────────────────────── */
  // keys: [[frame, value], ...] → piecewise tweens between the measured samples (linear unless ease is given)
  GV.keys = function (tl, target, prop, keys, f, ease) {
    f = f.s || f;
    const v0 = {}; v0[prop] = keys[0][1];
    tl.set(target, v0, 0);
    for (let i = 1; i < keys.length; i++) {
      const a = {}, b = { duration: Math.max(0.001, f(keys[i][0]) - f(keys[i - 1][0])), ease: keys[i][2] || ease || "none", immediateRender: false };
      a[prop] = keys[i - 1][1]; b[prop] = keys[i][1];
      tl.fromTo(target, a, b, f(keys[i - 1][0]));
    }
  };

  /* ── light band ───────────────────────────────────────────────────────── */
  // The soft band of light that sweeps up the frame between scenes: near-white core, coloured shoulders.
  // It is lens-shaped (thinner in the middle of the frame), so each half is one radial gradient whose
  // ellipse edge is the band's centre line. sigma is the distance at which it has fallen to ~60 %.
  GV.lightBand = function (el, core, edge, sigma, deep) {
    const rgb = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
    const C = rgb(core), E = rgb(edge), D = rgb(deep || edge);
    const col = (c, a) => "rgba(" + c.map(Math.round).join(",") + "," + a + ")";
    const mixc = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
    const stops = [[0, col(C, 1)], [0.55, col(mixc(C, E, 0.35), 1)], [1.15, col(E, 0.94)], [1.6, col(mixc(E, D, 0.5), 0.72)], [2.0, col(D, 0.5)], [2.5, col(D, 0.28)], [3.0, col(D, 0.12)], [3.6, col(D, 0)]];
    const Ry = Math.max(1500, sigma * 4.2), Rx = Ry * 1.45, H = Math.ceil(sigma * 3.7 + 260);
    const list = stops.slice().reverse().map((s) => s[1] + " " + ((1 - (s[0] * sigma) / Ry) * 100).toFixed(2) + "%").join(",");
    const g = (cy) => "radial-gradient(ellipse " + Rx + "px " + Ry + "px at 50% " + cy + "px," + list + ")";
    el.innerHTML =
      '<i style="transform:none;top:' + -H + "px;height:" + (H + 1) + "px;background:" + g(H - Ry) + '"></i>' +
      '<i style="transform:none;top:0;height:' + H + "px;background:" + g(Ry) + '"></i>';
  };

  /* ── soundtrack levels ────────────────────────────────────────────────── */
  const AUD = window.GV_AUDIO || { rms: [0], bands: ["000000000000"] };
  const B36 = "0123456789abcdefghijklmnopqrstuvwxyz";
  GV.level = function (absFrame) {
    const f = clamp(absFrame, 0, AUD.rms.length - 1), i = Math.floor(f), j = Math.min(AUD.rms.length - 1, i + 1);
    return lerp(AUD.rms[i], AUD.rms[j], f - i) / 99;
  };
  GV.band = function (absFrame, b) {
    const f = clamp(absFrame, 0, AUD.bands.length - 1), i = Math.floor(f), j = Math.min(AUD.bands.length - 1, i + 1);
    return lerp(B36.indexOf(AUD.bands[i][b]), B36.indexOf(AUD.bands[j][b]), f - i) / 35;
  };
  // voice-range energy, lightly smoothed
  GV.voice = function (absFrame) {
    let s = 0;
    for (let k = -1; k <= 1; k++) for (let b = 3; b <= 8; b++) s += GV.band(absFrame + k, b);
    return s / 18;
  };

  /* ── text ─────────────────────────────────────────────────────────────── */
  // words: [[text, frame], ...] → spans that go from dim to lit at their frame
  GV.karaoke = function (tl, el, words, f, opt) {
    opt = Object.assign({ dim: "rgba(255,255,255,0.28)", lit: "#ffffff", dur: 0.12 }, opt || {});
    el.textContent = "";
    words.forEach(function (w, i) {
      if (w[0] === "\n") { el.appendChild(document.createElement("br")); return; }
      const s = document.createElement("span");
      s.textContent = w[0];
      s.style.color = opt.dim;
      el.appendChild(s);
      if (i < words.length - 1 && words[i + 1][0] !== "\n") el.appendChild(document.createTextNode(" "));
      if (w[1] != null) tl.fromTo(s, { color: opt.dim }, { color: opt.lit, duration: opt.dur, ease: "none", immediateRender: false }, f(w[1]));
    });
  };
  // keyed typing: marks = [[frame, "text so far"], ...]; chars between marks are spread evenly
  GV.type = function (tl, el, marks, f, caret) {
    f = f.s || f;
    const o = { n: 0 };
    const full = marks[marks.length - 1][1];
    const show = () => { el.textContent = full.slice(0, Math.round(o.n)); };
    tl.set(o, { n: marks[0][1].length, onComplete: show }, f(marks[0][0]));
    for (let i = 1; i < marks.length; i++) {
      tl.fromTo(o, { n: marks[i - 1][1].length }, { n: marks[i][1].length, duration: f(marks[i][0]) - f(marks[i - 1][0]), ease: "none", onUpdate: show, immediateRender: false }, f(marks[i - 1][0]));
    }
    return o;
  };

  /* ── cursor ───────────────────────────────────────────────────────────── */
  // The arrow pointer, traced from the reference at its resting size. Its origin is the centroid of the
  // white fill, which is the point it scales about when it presses and the point the tracker measured.
  GV.cursor = function (fill, stroke) {
    return '<svg class="gv-cursor" width="170" height="200" viewBox="-60 -90 170 200" style="position:absolute;left:-60px;top:-90px;overflow:visible">' +
      '<path d="M-33 -62 L-21 59 L12 21 L59 16 Z" fill="' + (fill || "#fdfefe") + '" stroke="' + (stroke || "#4281f4") + '" stroke-width="40" stroke-linejoin="round" paint-order="stroke fill"/></svg>';
  };
  // keys: [[frame, x, y, scale?, rotation?], ...] measured centroid positions
  GV.cursorKeys = function (tl, el, keys, f) {
    let s = 1, r = 0;
    const full = keys.map((k) => { if (k[3] != null) s = k[3]; if (k[4] != null) r = k[4]; return [k[0], k[1], k[2], s, r]; });
    ["x", "y", "scale", "rotation"].forEach((prop, i) => GV.keys(tl, el, prop, full.map((k) => [k[0], k[i + 1]]), f));
  };
  // a ring of n dots, for the dotted-circle icons
  GV.dotRing = function (cx, cy, r, n, dot, color, phase) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const a = ((i + (phase || 0)) / n) * Math.PI * 2;
      s += '<circle cx="' + (cx + r * Math.cos(a)).toFixed(2) + '" cy="' + (cy + r * Math.sin(a)).toFixed(2) + '" r="' + dot + '" fill="' + color + '"/>';
    }
    return s;
  };


  /* ── the dragged file ─────────────────────────────────────────────────── */
  // A white tile holding an audio document, hanging from the outline pointer that drags it. 120 px tile,
  // origin at the tile's centre; .gv-file-tile swings about the pointer, the pointer stays upright.
  GV.fileIcon = function (id) {
    return '<div id="' + id + '-tile" class="gv-file-tile" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:-33px -25px">' +
      '<svg width="130" height="130" viewBox="-65 -65 130 130" style="position:absolute;left:-65px;top:-65px;overflow:visible">' +
      '<rect x="-60" y="-60" width="120" height="120" rx="31" fill="#f5f7ff"/>' +
      '<path d="M-27 -39H9L27 -21V39H-27Z" fill="#9ccbfb"/><path d="M9 -39V-21H27Z" fill="#d6e9ff"/>' +
      '<circle cx="-4" cy="17" r="9.500" fill="#2f7bf0"/><path d="M1.500 17V-9H17V-1H5.500V17Z" fill="#2f7bf0"/></svg>' +
      '<div style="position:absolute;left:-150px;width:300px;top:74px;text-align:center;font:400 27px/34px \'Google Sans\',sans-serif;color:#fff;white-space:nowrap">Recording.mp3</div></div>' +
      '<svg width="80" height="90" viewBox="-70 -70 80 90" style="position:absolute;left:-70px;top:-70px;overflow:visible">' +
      '<path d="M-36 -57L-3 3L-31 -8L-48 8Z" fill="none" stroke="#3d7ff2" stroke-width="7.500" stroke-linejoin="round"/></svg>';
  };


  /* ── a voice row ──────────────────────────────────────────────────────── */
  // 926 x 148 at scale 1, origin at its centre. --h (0-1) takes it from the dim grey row to the white
  // selected one; .acts holds the remix and delete buttons the selected row grows.
  GV.voiceRow = function (id, name, sub) {
    const ico = (x, inner) => '<svg style="position:absolute;left:' + (x - 20) + 'px;top:-20px" width="40" height="40" viewBox="-20 -20 40 40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + inner + "</svg>";
    return '<div id="' + id + '" class="gv-row" style="position:absolute;left:0;top:0;width:0;height:0;--h:0">' +
      '<div style="position:absolute;left:-463px;top:-74px;width:926px;height:148px;border-radius:27px;background:rgb(38,38,38)"></div>' +
      '<div style="position:absolute;left:-463px;top:-74px;width:926px;height:148px;border-radius:27px;background:#fff;opacity:var(--h)"></div>' +
      '<div class="gv-row-name" style="position:absolute;left:-428px;top:-42px;font:500 34.1px/40px Inter,sans-serif;white-space:nowrap">' + name + "</div>" +
      '<div class="gv-row-sub" style="position:absolute;left:-428px;top:12px;font:400 31.8px/40px Inter,sans-serif;white-space:nowrap">' + sub + "</div>" +
      '<div class="gv-row-ico" style="position:absolute;left:0;top:0">' +
      '<div class="gv-row-hl" style="position:absolute;left:226px;top:-24px;width:48px;height:48px;border-radius:50%;background:rgba(0,0,0,0.16);opacity:0"></div>' +
      '<div class="gv-row-heart" style="position:absolute;left:0;top:0;opacity:0">' + ico(176, '<path d="M0 11C-9 4 -12 -1 -12 -5.500C-12 -9.500 -9 -12 -6 -12C-3.500 -12 -1.500 -10.500 0 -8C1.500 -10.500 3.500 -12 6 -12C9 -12 12 -9.500 12 -5.500C12 -1 9 4 0 11Z"/>') + "</div>" +
      '<div class="gv-row-acts" style="position:absolute;left:0;top:0;opacity:0">' +
      ico(250, '<path d="M11 -4A11.500 11.500 0 0 0 -9.500 -7M-11 4A11.500 11.500 0 0 0 9.500 7"/><path d="M-11 -13l1 7 7 -1M11 13l-1 -7 -7 1"/>') +
      ico(322, '<path d="M-10 -8h20M-4 -8v-4h8v4M-7.500 -8v20h15v-20M-2.500 -3v10M2.500 -3v10"/>') + "</div>" +
      '<svg style="position:absolute;left:363px;top:-32px" width="64" height="64" viewBox="-32 -32 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round">' +
      '<circle r="30" opacity="0.55"/><path class="gv-row-play" d="M-7 -11L11 0L-7 11Z"/><path class="gv-row-pause" d="M-6 -11V11M6 -11V11" stroke-width="3.4" opacity="0"/></svg>' +
      "</div></div>";
  };
  // paint a row for highlight h (0-1): text and icon colours follow the fill
  GV.rowTone = function (el, h) {
    el.style.setProperty("--h", h.toFixed(3));
    el.querySelector(".gv-row-name").style.color = GV.mix("#a2a2a2", "#1c1c1c", h);
    el.querySelector(".gv-row-sub").style.color = GV.mix("#5e5e5e", "#8e8e8e", h);
    el.querySelector(".gv-row-ico").style.color = GV.mix("#8c8c8c", "#1f1f1f", h);
  };

  /* ── star field ───────────────────────────────────────────────────────── */
  GV.stars = function (el, seed, n, color) {
    const r = GV.rng(seed);
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = r() * 1920, y = r() * 1080, rad = 1 + r() * 2.2, o = 0.08 + r() * 0.3;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rad.toFixed(1) + '" fill="' + (color || "#fff") + '" opacity="' + o.toFixed(2) + '"/>';
    }
    el.innerHTML = '<svg width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;inset:0;filter:blur(1px)">' + s + "</svg>";
  };

  /* ── dot sphere ───────────────────────────────────────────────────────── */
  // A sphere of dots laid out in rings of latitude, every ring spaced at the same arc length and centred on
  // the front, so the dots stack into columns that run straight up the middle and bend with the silhouette
  // at the sides. A dark slot runs round the equator; the voice pushes its edge up in lobes, and the dots
  // beside the edge stretch into capsules. The lower half mirrors the upper one, dim and out of focus.
  GV.sphere = function (host, opt) {
    opt = Object.assign({ R: 222, arc: 7.5, step: 6.2, dot: 4.6, tilt: 20, id: "sph", blur: 5, mirror: 0.55, back: 0.2, gap: 11.5 }, opt || {});
    const R = opt.R, size = Math.ceil(R * 2.6), c = size / 2, id = opt.id;
    const svg = GV.svg("svg", { width: size, height: size, viewBox: "0 0 " + size + " " + size, style: "position:absolute;left:" + -c + "px;top:" + -c + "px;overflow:visible" }, host);
    const defs = GV.svg("defs", {}, svg);
    const grad = GV.svg("linearGradient", { id: id + "-g", gradientUnits: "userSpaceOnUse", x1: 0, y1: c - R, x2: 0, y2: c + R }, defs);
    const s0 = GV.svg("stop", { offset: 0.05, "stop-color": "#fff" }, grad);
    const s1 = GV.svg("stop", { offset: 0.5, "stop-color": "#fff" }, grad);
    const s2 = GV.svg("stop", { offset: 0.95, "stop-color": "#fff" }, grad);
    const fl = GV.svg("filter", { id: id + "-b", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
    const fb = GV.svg("feGaussianBlur", { stdDeviation: opt.blur }, fl);
    const gLow = GV.svg("g", { filter: "url(#" + id + "-b)", opacity: opt.mirror, stroke: "url(#" + id + "-g)", "stroke-linecap": "round", "stroke-width": opt.dot * 2 }, svg);
    const gTop = GV.svg("g", { stroke: "url(#" + id + "-g)", "stroke-linecap": "round", "stroke-width": opt.dot * 2 }, svg);
    const D2R = Math.PI / 180, tilt = opt.tilt * D2R, ct = Math.cos(tilt), st = Math.sin(tilt);
    // every dot exists twice: sharp for the part above the slot, soft for the part below it
    const dots = [];
    for (let j = -15; j <= 15; j++) {
      const lat = j * opt.step;
      if (Math.abs(lat) > 85) continue;
      const n = Math.max(3, Math.round((360 * Math.cos(lat * D2R)) / opt.arc));
      for (let k = 0; k < n; k++) dots.push({ lat, lon: ((k + 0.5) / n) * Math.PI * 2, hi: GV.svg("line", { opacity: 0 }, gTop), lo: GV.svg("line", { opacity: 0 }, gLow), on: 0 });
    }
    function proj(lat, lon) {
      const cl = Math.cos(lat * D2R), x = cl * Math.sin(lon), y = Math.sin(lat * D2R), z = cl * Math.cos(lon);
      const y2 = y * ct - z * st, z2 = y * st + z * ct, p = 1 + z2 * 0.07;
      return [c + R * x * p, c - R * y2 * p, z2];
    }
    let last = "";
    // S: { wave 0-1 (how hard the voice rocks the slot; it also swells the dots), phase (s),
    //      gap (resting half-height of the slot, degrees), top / mid / bottom colours }
    function render(S) {
      const key = [S.top, S.mid, S.bottom].join();
      if (key !== last) { s0.setAttribute("stop-color", S.top); s1.setAttribute("stop-color", S.mid); s2.setAttribute("stop-color", S.bottom); last = key; }
      const ph = S.phase || 0, wave = S.wave == null ? 0 : S.wave, g = (S.gap == null ? opt.gap : S.gap) * (1 + 0.5 * wave), span = 15 + wave * 14;
      const sw = opt.dot * 2 * (1 + 0.4 * wave);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i], a = d.lon;
        const w = (0.5 * Math.sin(a + ph * 1.9) + 0.6 * Math.sin(2 * a - ph * 2.7 + 1.3) + 0.2 * Math.sin(3 * a + ph * 4.1 + 0.4)) / 1.1;
        const mid = wave * 60 * w, side = d.lat > mid + g ? 1 : d.lat < mid - g ? -1 : 0;
        if (side !== d.on) {
          if (d.on === 1) d.hi.setAttribute("opacity", 0);
          if (d.on === -1) d.lo.setAttribute("opacity", 0);
          d.on = side; d.vis = -1;
        }
        if (side === 0) continue;
        // beside the slot a dot reaches half a row up and down, so its column closes into one capsule
        const dist = side > 0 ? d.lat - (mid + g) : mid - g - d.lat;
        const e = clamp(1 - dist / span, 0, 1) * opt.step * 0.5, el = side > 0 ? d.hi : d.lo;
        const p0 = proj(d.lat - e, a), p1 = e > 0.05 ? proj(d.lat + e, a) : p0;
        el.setAttribute("x1", p0[0].toFixed(1)); el.setAttribute("y1", p0[1].toFixed(1));
        el.setAttribute("x2", p1[0].toFixed(1)); el.setAttribute("y2", (p1[1] + (e > 0.05 ? 0 : 0.01)).toFixed(2));
        // dots swell toward the slot
        el.setAttribute("stroke-width", (sw * (1 + 0.55 * clamp(1 - dist / (span * 2.2), 0, 1))).toFixed(2));
        const o = p0[2] < 0 ? opt.back : 1;
        if (d.vis !== o) { el.setAttribute("opacity", o); d.vis = o; }
      }
    }
    return { render, svg, setBlur: (v) => fb.setAttribute("stdDeviation", v), gLow, gTop };
  };

  // 0 → 1 between frames a and b, for render(t) callbacks (they may only read the time they are given)
  GV.ramp = function (fr, a, b, ease) {
    const x = clamp((fr - a) / (b - a), 0, 1);
    return ease ? ease(x) : x * x * (3 - 2 * x);
  };

  /* ── waveform ─────────────────────────────────────────────────────────── */
  // A row of glossy capsules whose heights ripple outward from the centre with the voice.
  GV.wave = function (host, opt) {
    opt = Object.assign({ n: 41, id: "wav", stops: [[0, "#1fb956"], [0.5, "#9ad917"], [1, "#c29a08"]], rim: [[0, "#7dffa0"], [0.5, "#e6ff6a"], [1, "#ffe45c"]] }, opt || {});
    const id = opt.id;
    const svg = GV.svg("svg", { width: 1920, height: 1080, viewBox: "-960 -540 1920 1080", style: "position:absolute;left:-960px;top:-540px;overflow:visible" }, host);
    const defs = GV.svg("defs", {}, svg);
    const mk = (name, stops) => {
      const g = GV.svg("linearGradient", { id: id + name, gradientUnits: "userSpaceOnUse", x1: -960, y1: 0, x2: 960, y2: 0 }, defs);
      stops.forEach((s) => GV.svg("stop", { offset: s[0], "stop-color": s[1] }, g));
    };
    mk("-g", opt.stops); mk("-h", opt.rim);
    const bars = [], mid = (opt.n - 1) / 2;
    for (let i = 0; i < opt.n; i++) {
      const outer = GV.svg("line", { stroke: "url(#" + id + "-h)", "stroke-linecap": "round" }, svg);
      const inner = GV.svg("line", { stroke: "url(#" + id + "-g)", "stroke-linecap": "round" }, svg);
      bars.push([outer, inner, i - mid]);
    }
    // S: { frame (absolute, reads the soundtrack), pitch, w (bar width), max (tallest bar), amp 0-1,
    //      spread (frames of delay per bar from the centre), reach (how far from the centre bars still react, in bars),
    //      level (optional function of frame → 0-1, the measured envelope; without it the soundtrack drives the bars) }
    function render(S) {
      const spread = S.spread == null ? 0.5 : S.spread, w = S.w, reach = S.reach == null ? mid : S.reach;
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i], k = b[2], d = Math.abs(k), x = k * S.pitch;
        if (Math.abs(x) > 1010 || (S.count != null && d > S.count)) { b[0].setAttribute("stroke-width", 0); b[1].setAttribute("stroke-width", 0); continue; }
        let h;
        if (S.level) {
          // S.level(frame) is the measured height of the tallest bars, 0-1; it reaches a bar `spread` frames per
          // step from the centre, and the row tapers toward its ends
          const lv = S.level(S.frame - d * spread), tex = 1 + 0.16 * Math.sin(k * 2.3 + S.frame * 0.37) * Math.sin(k * 0.9 - S.frame * 0.23);
          const taper = (1 - smooth((d - 3) / 6.5)) * clamp((reach + 1.5 - d) / 3, 0, 1) * (k === 0 ? 0.9 : 1);
          h = Math.max(w, lerp(w, S.max, clamp(lv * tex * taper, 0, 1.1)));
        } else {
          const v = GV.voice(S.frame - d * spread) * (0.86 + 0.14 * Math.sin(k * 2.3 + S.frame * 0.37) * Math.sin(k * 0.9 - S.frame * 0.23)) * (k === 0 ? 0.8 : 1);
          const fall = Math.pow(clamp(1.06 - Math.pow(d / Math.max(1, reach), 2), 0, 1), 1.15);
          h = Math.max(w, lerp(w, S.max, clamp(Math.pow(v, 1.4) * 1.7 * (S.amp == null ? 1 : S.amp) * fall, 0, 1)));
        }
        const hh = Math.max(0.01, (h - w) / 2);
        for (let j = 0; j < 2; j++) {
          b[j].setAttribute("x1", x); b[j].setAttribute("x2", x); b[j].setAttribute("y1", -hh); b[j].setAttribute("y2", hh);
          b[j].setAttribute("stroke-width", j === 0 ? w : Math.max(0, w - Math.max(3, w * 0.2)));
        }
      }
    }
    return { render, svg };
  };

  // value at frame fr from [[frame, value], ...] (linear between keys), for render(t) callbacks
  GV.at = function (keys, fr) {
    if (fr <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (fr <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (fr - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
    return keys[keys.length - 1][1];
  };
})();
