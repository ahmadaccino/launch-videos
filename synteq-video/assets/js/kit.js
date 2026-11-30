/* Shared helpers for every scene. Loaded once by index.html before any composition mounts. */
window.Kit = (() => {
  gsap.registerPlugin(CustomEase);
  let easeId = 0;
  const FPS = 60;
  /** frame number of the 60fps reference -> seconds */
  const F = (n) => n / FPS;
  /** cubic-bezier ease fitted to a tracked curve */
  const bez = (x1, y1, x2, y2) => CustomEase.create("kit" + easeId++, `${x1},${y1},${x2},${y2}`);

  /** mulberry32: seeded PRNG so every render is identical */
  const rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  /** split an element's text into inline-block character spans */
  const chars = (el) => {
    const text = el.textContent;
    el.textContent = "";
    return [...text].map((c) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = c;
      el.appendChild(s);
      return s;
    });
  };

  /** layout position of el relative to an ancestor, ignoring transforms */
  const pos = (el, root) => {
    let x = 0, y = 0;
    for (let n = el; n && n !== root; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y };
  };

  const ctx = document.createElement("canvas").getContext("2d");
  /** ink box of a single-glyph span, relative to the span's own box */
  const ink = (span) => {
    const cs = getComputedStyle(span);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = ctx.measureText(span.textContent);
    const base = (span.offsetHeight - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
    return {
      dx: -m.actualBoundingBoxLeft,
      dy: base - m.actualBoundingBoxAscent,
      w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight,
      h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
    };
  };

  /** a jump cut on the timeline; frame 0 is applied directly because a zero-length tween at t=0 reads as "not started" */
  const setAt = (tl, target, vars, frame) => (frame <= 0 ? gsap.set(target, vars) : tl.set(target, vars, F(frame)));

  /**
   * Replay a tracked curve: [[frame, value], ...] becomes linear segments between
   * consecutive samples, so every sampled frame lands on the measured value.
   * `f0` is the scene's first frame in the reference.
   */
  const track = (tl, target, prop, samples, f0 = 0) => {
    setAt(tl, target, { [prop]: samples[0][1] }, samples[0][0] - f0);
    for (let i = 1; i < samples.length; i++) {
      const [fa] = samples[i - 1], [fb, vb] = samples[i];
      tl.to(target, { [prop]: vb, duration: F(fb - fa), ease: "none" }, F(fa - f0));
    }
  };

  /**
   * The paper texture: faint pink squares on a 12px grid that twinkle in and out.
   * Drawn from the timeline's own clock so any seek paints the same frame.
   */
  const speckle = (tl, canvas, { duration, seed = 7, color = "255,40,90", peak = 0.05, count = 260 }) => {
    const g = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height, CELL = 12;
    const cols = Math.floor(W / CELL), rows = Math.floor(H / CELL);
    const r = rng(seed);
    const specks = Array.from({ length: count }, () => ({
      period: 0.5 + r() * 1.6, phase: r() * 10, salt: Math.floor(r() * 1e6), amp: 0.35 + r() * 0.65, small: r() < 0.3,
    }));
    const hash = (a, b) => { let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15, 0xc2b2ae35); h ^= h >>> 13; h = Math.imul(h, 0x27d4eb2f); return (h ^ (h >>> 15)) >>> 0; };
    const draw = (t) => {
      g.clearRect(0, 0, W, H);
      for (const s of specks) {
        const u = (t + s.phase) / s.period, cyc = Math.floor(u), k = Math.sin(Math.PI * (u - cyc));
        const h = hash(s.salt, cyc);
        const cx = h % cols, cy = (h >>> 12) % rows, size = s.small ? 7 : CELL;
        g.fillStyle = `rgba(${color},${(peak * s.amp * k * k).toFixed(4)})`;
        g.fillRect(cx * CELL + (CELL - size) / 2, cy * CELL + (CELL - size) / 2, size, size);
      }
    };
    const clock = { t: 0 };
    tl.fromTo(clock, { t: 0 }, { t: duration, duration, ease: "none", onUpdate: () => draw(clock.t) }, 0);
    draw(0);
  };

  /** value of a tracked table [[frame, value], ...] at any frame, linear between samples and clamped at the ends */
  const sample = (table, f) => {
    if (f <= table[0][0]) return table[0][1];
    for (let i = 1; i < table.length; i++) {
      if (f <= table[i][0]) { const [fa, a] = table[i - 1], [fb, b] = table[i]; return a + ((b - a) * (f - fa)) / (fb - fa); }
    }
    return table[table.length - 1][1];
  };

  /** run `draw(frame)` on every tick between two reference frames, for geometry that is a function of time rather than a tween */
  const perFrame = (tl, f0, f1, draw) => {
    const clock = { f: f0 };
    tl.fromTo(clock, { f: f0 }, { f: f1, duration: F(f1 - f0), ease: "none", onUpdate: () => draw(clock.f) }, 0);
    draw(f0);
  };

  /** the red pointer: tip up, 63x76 */
  const cursorSvg = (fill = "#d65639") =>
    `<svg class="cursor-svg" xmlns="http://www.w3.org/2000/svg" width="63" height="76" viewBox="0 0 63 76" overflow="visible"><path d="M31.5 7.5 L55 66.5 Q31.5 49 8 66.5 Z" fill="${fill}" stroke="${fill}" stroke-width="13" stroke-linejoin="round"/></svg>`;

  return { F, bez, rng, chars, pos, ink, setAt, track, sample, perFrame, speckle, cursorSvg };
})();

/** place a single-line absolutely-positioned text element so its first glyph's ink starts at `inkLeft` and its baseline sits on `baseline` */
Kit.at = (el, inkLeft, baseline) => {
  const cs = getComputedStyle(el);
  const c = document.createElement("canvas").getContext("2d");
  c.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const m = c.measureText(el.textContent.trim()[0]);
  const base = (el.offsetHeight - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
  el.style.left = inkLeft + m.actualBoundingBoxLeft + "px";
  el.style.top = baseline - base + "px";
};

/** the app-stack icon (photo card, editor window, code file, pointer); viewBox units are 1/0.2864 px */
Kit.stackSvg = () => `
<svg class="stack-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 1000" overflow="visible">
  <defs>
    <linearGradient id="stk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b86dc"/><stop offset="1" stop-color="#a9d0f5"/></linearGradient>
    <linearGradient id="stk-win" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e3036"/><stop offset=".55" stop-color="#2a2f3d"/><stop offset="1" stop-color="#2a3454"/></linearGradient>
    <linearGradient id="stk-doc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1f1f3"/></linearGradient>
    <linearGradient id="stk-fold" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#f4f4f6"/><stop offset="1" stop-color="#d9d9df"/></linearGradient>
    <filter id="stk-sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#1b2440" flood-opacity=".22"/></filter>
    <filter id="stk-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
    <clipPath id="stk-photo-clip"><rect x="26" y="26" width="588" height="410" rx="14"/></clipPath>
  </defs>
  <g class="stk-photo-w"><g class="stk-photo" transform="translate(282 832) rotate(-22.3) translate(0 -462)">
    <rect width="640" height="462" rx="32" fill="#fff" stroke="#dfe3ec" stroke-width="3" filter="url(#stk-sh)"/>
    <g clip-path="url(#stk-photo-clip)">
      <rect x="26" y="26" width="588" height="410" fill="url(#stk-sky)"/>
      <g fill="#fff" filter="url(#stk-soft)">
        <ellipse cx="110" cy="120" rx="80" ry="42"/><ellipse cx="170" cy="150" rx="70" ry="34"/>
        <ellipse cx="90" cy="300" rx="100" ry="46"/><ellipse cx="200" cy="350" rx="130" ry="50"/><ellipse cx="60" cy="390" rx="90" ry="50"/>
        <ellipse cx="330" cy="410" rx="120" ry="40"/><ellipse cx="480" cy="330" rx="90" ry="30"/>
      </g>
    </g>
  </g></g>
  <g class="stk-win-w"><g class="stk-win" transform="translate(226 262) rotate(-8.3)">
    <rect width="710" height="442" rx="32" fill="url(#stk-win)" stroke="#3b4258" stroke-width="2.5" filter="url(#stk-sh)"/>
    <rect x="0" y="92" width="710" height="2" fill="#000" opacity=".25"/>
    <circle cx="60" cy="50" r="18" fill="#f5544e"/><circle cx="118" cy="50" r="18" fill="#f6d42e"/><circle cx="176" cy="50" r="18" fill="#3edc58"/>
    <g fill="#5a5f69">
      <rect x="52" y="132" width="12" height="20" rx="4"/><rect x="52" y="186" width="12" height="16" rx="4"/><rect x="52" y="236" width="12" height="16" rx="4"/>
      <rect x="52" y="286" width="12" height="16" rx="4"/><rect x="52" y="336" width="12" height="16" rx="4"/><rect x="52" y="388" width="12" height="16" rx="4"/>
    </g>
    <path d="M86 126 h18 l6 6 h22 a4 4 0 0 1 4 4 v20 a4 4 0 0 1 -4 4 h-46 a4 4 0 0 1 -4 -4 v-26 a4 4 0 0 1 4 -4z" fill="#2f9df2"/>
    <g fill="#6c717b"><rect x="88" y="188" width="44" height="11" rx="5.5"/><rect x="88" y="238" width="44" height="11" rx="5.5"/><rect x="88" y="288" width="44" height="11" rx="5.5"/><rect x="88" y="338" width="44" height="11" rx="5.5"/></g>
    <g fill="#a3a8b2" font-family="Inter, sans-serif" font-size="24" font-weight="500">
      <text x="190" y="140">1</text><text x="190" y="182">2</text><text x="190" y="224">3</text><text x="190" y="266">3</text><text x="190" y="308">4</text><text x="190" y="356">5</text><text x="190" y="402">6</text>
    </g>
    <rect x="232" y="344" width="60" height="12" rx="6" fill="#3a8ef0"/><rect x="250" y="388" width="84" height="12" rx="6" fill="#b765f2"/>
    <rect x="540" y="330" width="70" height="10" rx="5" fill="#6c717b"/>
  </g></g>
  <g class="stk-doc-w"><g class="stk-doc" transform="translate(490 66) rotate(4.4)">
    <path d="M26 0 H233 L361 128 V469 a26 26 0 0 1 -26 26 H26 a26 26 0 0 1 -26 -26 V26 a26 26 0 0 1 26 -26z" fill="url(#stk-doc)" filter="url(#stk-sh)"/>
    <path d="M233 0 L361 128 H259 a26 26 0 0 1 -26 -26z" fill="url(#stk-fold)"/>
    <g fill="none" stroke="#46484e" stroke-width="25" stroke-linecap="round" stroke-linejoin="round">
      <path d="M125 229 L66 282 L125 335"/><path d="M203 216 L142 350"/><path d="M218 229 L277 282 L218 335"/>
    </g>
  </g></g>
  <g class="stk-cursor-w"><g class="stk-cursor" transform="translate(610 374) rotate(-21.3) scale(3.32) translate(-31.5 -1)">
    <path d="M31.5 7.5 L55 66.5 Q31.5 49 8 66.5 Z" fill="#dc5633" stroke="#dc5633" stroke-width="13" stroke-linejoin="round"/>
  </g></g>
</svg>`;

/** the synteq wordmark, traced from the reference end card; viewBox 0 0 2740 856 */
Kit.logo = { w: 2740, h: 856, d: "M1387 383 L1387 494 L1391 517 L1397 536 L1407 558 L1421 579 L1439 599 L1462 618 L1483 630 L1502 638 L1525 644 L1550 647 L1652 647 L1655 645 L1656 567 L1653 563 L1560 562 L1541 559 L1519 549 L1511 543 L1495 525 L1485 501 L1482 483 L1482 385 L1480 381 L1390 380Z M897 170 L798 169 L794 173 L700 396 L678 444 L666 476 L653 501 L648 496 L500 171 L498 169 L396 170 L395 173 L435 257 L439 269 L601 615 L589 645 L568 685 L555 703 L537 720 L522 728 L503 733 L484 735 L436 735 L432 738 L431 815 L434 823 L505 823 L552 813 L570 805 L593 790 L613 771 L631 749 L651 718 L672 677 L852 274 L898 175Z M1274 189 L1258 179 L1240 171 L1206 161 L1188 159 L1152 159 L1133 161 L1100 169 L1062 186 L1032 208 L1006 236 L1001 231 L972 170 L922 169 L919 171 L919 645 L921 647 L1010 648 L1013 646 L1014 376 L1021 341 L1037 306 L1049 290 L1067 272 L1095 255 L1114 248 L1130 245 L1161 245 L1175 247 L1202 257 L1217 268 L1234 287 L1250 322 L1256 362 L1257 645 L1261 647 L1347 647 L1351 644 L1352 360 L1347 307 L1338 275 L1322 241 L1298 209Z M142 169 L118 178 L103 186 L82 201 L68 215 L51 242 L41 273 L39 287 L39 314 L44 340 L53 360 L68 380 L85 395 L118 414 L162 430 L248 448 L289 465 L304 476 L319 494 L323 504 L322 526 L313 545 L297 560 L284 567 L246 576 L209 576 L182 570 L167 564 L152 555 L133 534 L125 516 L121 499 L37 498 L32 502 L32 510 L36 532 L42 550 L59 581 L75 600 L89 613 L124 635 L150 646 L179 654 L194 656 L250 657 L288 652 L330 639 L361 622 L388 597 L402 576 L410 558 L417 526 L417 495 L412 470 L402 447 L393 433 L368 409 L326 385 L280 369 L190 352 L167 344 L152 336 L140 325 L133 312 L131 303 L132 284 L141 264 L159 249 L182 241 L198 239 L237 239 L256 242 L272 247 L295 262 L306 274 L311 284 L318 309 L401 310 L406 306 L405 291 L401 268 L394 248 L380 224 L359 201 L337 185 L301 169 L282 164 L248 159 L187 160Z M2217 288 L2207 307 L2204 320 L2204 492 L2211 512 L2219 525 L2253 559 L2332 632 L2353 646 L2375 652 L2534 652 L2536 651 L2534 645 L2466 559 L2461 557 L2334 553 L2319 546 L2307 534 L2301 519 L2300 505 L2301 283 L2309 265 L2318 256 L2337 248 L2554 248 L2573 257 L2586 273 L2589 284 L2589 486 L2586 489 L2581 485 L2554 449 L2546 442 L2438 442 L2436 446 L2598 650 L2605 652 L2706 652 L2711 649 L2640 561 L2641 556 L2674 524 L2683 508 L2688 490 L2689 332 L2687 314 L2683 302 L2671 282 L2547 166 L2528 156 L2514 152 L2378 152 L2362 156 L2340 168 L2238 265Z M1790 194 L1772 208 L1752 228 L1735 249 L1717 279 L1701 321 L1694 353 L1691 382 L1691 483 L1693 496 L1703 517 L1726 541 L1823 629 L1838 639 L1850 644 L1866 647 L2103 646 L2105 643 L2105 557 L2101 553 L1827 550 L1807 542 L1796 530 L1789 512 L1789 435 L1793 432 L2169 431 L2171 423 L2172 393 L2170 363 L2163 329 L2147 285 L2122 243 L2097 215 L2081 201 L2059 186 L2025 169 L2002 161 L1970 154 L1953 152 L1912 152 L1863 160 L1818 177Z M1793 345 L1802 320 L1814 299 L1827 283 L1847 265 L1873 251 L1902 242 L1917 240 L1948 240 L1963 242 L1991 250 L2017 264 L2032 276 L2045 290 L2057 307 L2067 327 L2074 351 L2071 354 L1806 355 L1795 354 L1793 352Z M1384 36 L1382 38 L1381 183 L1383 198 L1388 213 L1402 234 L1511 333 L1535 350 L1558 357 L1658 357 L1661 353 L1661 262 L1658 258 L1522 257 L1509 253 L1500 247 L1491 237 L1485 221 L1485 38 L1481 35Z" };
Kit.logoSvg = (fill = "#d6513a") => `<svg class="logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Kit.logo.w} ${Kit.logo.h}"><path fill="${fill}" fill-rule="evenodd" d="${Kit.logo.d}"/></svg>`;
