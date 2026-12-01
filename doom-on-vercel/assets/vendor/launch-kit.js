(() => {
  var __defProp = Object.defineProperty;
  var __returnValue = (v) => v;
  function __exportSetter(name, newValue) {
    this[name] = __returnValue.bind(null, newValue);
  }
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: __exportSetter.bind(all, name)
      });
  };

  // ../packages/kit/src/runtime/index.ts
  var exports_runtime = {};
  __export(exports_runtime, {
    bezier: () => bezier,
    camera: () => camera,
    clamp: () => clamp,
    count: () => count,
    createScene: () => createScene,
    crossfade: () => crossfade,
    dimShift: () => dimShift,
    drawOn: () => drawOn,
    drift: () => drift,
    ease: () => ease,
    endCard: () => endCard,
    flood: () => flood,
    gradientDrift: () => gradientDrift,
    grainJitter: () => grainJitter,
    inlineSwap: () => inlineSwap,
    iris: () => iris,
    karaoke: () => karaoke,
    landFrom: () => landFrom,
    lerp: () => lerp,
    lift: () => lift,
    lightBand: () => lightBand,
    lobeDrift: () => lobeDrift,
    mixRgb: () => mixRgb,
    morphPath: () => morphPath,
    pop: () => pop,
    popOut: () => popOut,
    press: () => press,
    rippleRank: () => rippleRank,
    rise: () => rise,
    seeded: () => seeded,
    shimmer: () => shimmer,
    softWipe: () => softWipe,
    span: () => span,
    spin: () => spin,
    steps: () => steps,
    takeover: () => takeover,
    typeOn: () => typeOn,
    whipOut: () => whipOut,
    wordReveal: () => wordReveal,
    wordSwap: () => wordSwap,
    zoomLerp: () => zoomLerp
  });

  // ../packages/kit/src/runtime/ease.ts
  var bezier = (x1, y1, x2, y2) => {
    if (x1 === y1 && x2 === y2) {
      return (t) => t;
    }
    const SAMPLES = 11;
    const STEP = 1 / (SAMPLES - 1);
    const a = (p1, p2) => 1 - 3 * p2 + 3 * p1;
    const b = (p1, p2) => 3 * p2 - 6 * p1;
    const c = (p1) => 3 * p1;
    const at = (t, p1, p2) => ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t;
    const slope = (t, p1, p2) => 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1);
    const table = new Float32Array(SAMPLES);
    for (let i = 0;i < SAMPLES; i++) {
      table[i] = at(i * STEP, x1, x2);
    }
    const solve = (x) => {
      let start = 0;
      let i = 1;
      for (;i !== SAMPLES - 1 && table[i] <= x; i++) {
        start += STEP;
      }
      i--;
      const guess = start + (x - table[i]) / (table[i + 1] - table[i]) * STEP;
      const s = slope(guess, x1, x2);
      if (s >= 0.001) {
        let t = guess;
        for (let n = 0;n < 4; n++) {
          const d = slope(t, x1, x2);
          if (d === 0) {
            return t;
          }
          t -= (at(t, x1, x2) - x) / d;
        }
        return t;
      }
      if (s === 0) {
        return guess;
      }
      let lo = start;
      let hi = start + STEP;
      let t = 0;
      for (let n = 0;n < 10; n++) {
        t = lo + (hi - lo) / 2;
        const dx = at(t, x1, x2) - x;
        if (Math.abs(dx) <= 0.0000001) {
          break;
        }
        if (dx > 0) {
          hi = t;
        } else {
          lo = t;
        }
      }
      return t;
    };
    return (x) => x <= 0 ? 0 : x >= 1 ? 1 : at(solve(x), y1, y2);
  };
  var steps = (n) => (t) => Math.floor(t * n + 0.000001) / n;
  var ease = {
    out: bezier(0.16, 1, 0.3, 1),
    soft: bezier(0.33, 1, 0.68, 1),
    inOut: bezier(0.65, 0, 0.35, 1),
    whip: bezier(0.83, 0, 0.17, 1),
    in: bezier(0.5, 0, 0.9, 0.4),
    travel: bezier(0.68, 0, 0.2, 1),
    sharp: bezier(0.19, 1, 0.22, 1),
    inHard: (t) => t * t * t * t,
    back: bezier(0.34, 1.38, 0.64, 1),
    linear: (t) => t,
    quadOut: (t) => 1 - (1 - t) * (1 - t),
    quint: bezier(0.22, 1, 0.36, 1),
    drawer: bezier(0.32, 0.72, 0, 1)
  };
  // ../packages/kit/src/runtime/math.ts
  var lerp = (a, b, t) => a + (b - a) * t;
  var clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  var span = (v, a, b) => clamp((v - a) / (b - a));
  var zoomLerp = (a, b, t) => a * Math.pow(b / a, t);
  var mixRgb = (a, b, t) => `rgb(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))})`;
  var seeded = (seed) => {
    let h = 2166136261;
    for (let i = 0;i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 13;
    h = Math.imul(h, 1540483477);
    h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  };
  // ../packages/kit/src/runtime/scene.ts
  var createScene = (id, fps = 30) => {
    const tl = gsap.timeline({ paused: true });
    const s = (frames) => frames / fps;
    const seeded = new Set;
    const states = new WeakSet;
    const renders = [];
    let building = true;
    const flush = () => {
      if (!building) {
        for (const render of renders) {
          render();
        }
      }
    };
    const key = (target, prop) => `${typeof target === "string" ? target : objectId(target)}|${prop}`;
    const seed = (target, from) => {
      const fresh = {};
      for (const prop of Object.keys(from)) {
        if (!seeded.has(key(target, prop))) {
          seeded.add(key(target, prop));
          fresh[prop] = from[prop];
        }
      }
      if (Object.keys(fresh).length) {
        gsap.set(target, fresh);
      }
    };
    const scene = {
      id,
      fps,
      tl,
      s,
      $: (selector) => {
        const el = document.querySelector(selector);
        if (!el) {
          throw new Error(`${id}: no element matches ${selector}`);
        }
        return el;
      },
      tw(target, props, from, to, easing = ease.out) {
        if (typeof target === "object" && states.has(target)) {
          for (const prop of Object.keys(props)) {
            if (!(prop in target)) {
              throw new Error(`${id}: this state has no "${prop}". Declare it in S.state({...}) before tweening it.`);
            }
          }
        }
        const a = {};
        const b = {};
        for (const prop of Object.keys(props)) {
          a[prop] = props[prop][0];
          b[prop] = props[prop][1];
        }
        seed(target, a);
        tl.fromTo(target, a, { ...b, duration: s(to - from), ease: easing, immediateRender: false }, s(from));
        return scene;
      },
      keys(target, prop, frames, values, easing = ease.linear) {
        for (let i = 0;i < frames.length - 1; i++) {
          const e = typeof easing === "function" ? easing : easing[i];
          scene.tw(target, { [prop]: [values[i], values[i + 1]] }, frames[i], frames[i + 1], e);
        }
        return scene;
      },
      init(target, vars) {
        for (const prop of Object.keys(vars)) {
          seeded.add(key(target, prop));
        }
        gsap.set(target, vars);
        return scene;
      },
      at(frame, target, vars) {
        tl.set(target, vars, s(frame));
        return scene;
      },
      state(initial) {
        const store = { ...initial };
        const proxy = {};
        for (const name of Object.keys(initial)) {
          Object.defineProperty(proxy, name, {
            enumerable: true,
            get: () => store[name],
            set: (value) => {
              if (store[name] !== value) {
                store[name] = value;
                flush();
              }
            }
          });
        }
        states.add(proxy);
        return proxy;
      },
      render(fn) {
        renders.push(fn);
        return scene;
      },
      done(frames) {
        if (tl.duration() < s(frames)) {
          tl.set({}, {}, s(frames));
        }
        building = false;
        flush();
        window.__timelines = window.__timelines || {};
        window.__timelines[id] = tl;
      }
    };
    return scene;
  };
  var ids = new WeakMap;
  var nextId = 0;
  var objectId = (target) => {
    let n = ids.get(target);
    if (n === undefined) {
      n = ++nextId;
      ids.set(target, n);
    }
    return `#${n}`;
  };
  // ../packages/kit/src/runtime/motion.ts
  var pop = (S, el, o) => {
    const { at, dur = 9, from = 0.86, blur = 14, easing = ease.out } = o;
    S.tw(el, { opacity: [0, 1], scale: [from, 1], filter: [`blur(${blur}px)`, "blur(0px)"] }, at, at + dur, easing);
    S.at(at + dur, el, { filter: "none" });
  };
  var popOut = (S, el, o) => {
    const { at, dur = 6, to = 0.86, blur = 10, easing = ease.inOut } = o;
    S.tw(el, { opacity: [1, 0], scale: [1, to], filter: ["blur(0px)", `blur(${blur}px)`] }, at, at + dur, easing);
  };
  var rise = (S, el, o) => {
    const { at, dur = 14, y = 30, blur = 14, scale = 1, easing = ease.out } = o;
    S.tw(el, { opacity: [0, 1], y: [y, 0], scale: [scale, 1], filter: [`blur(${blur}px)`, "blur(0px)"] }, at, at + dur, easing);
    S.at(at + dur, el, { filter: "none" });
  };
  var lift = (S, el, o) => {
    const { at, dur = 12, y = -30, blur = 10, scale = 1, easing = ease.inOut } = o;
    S.tw(el, { opacity: [1, 0], y: [0, y], scale: [1, scale], filter: ["blur(0px)", `blur(${blur}px)`] }, at, at + dur, easing);
  };
  var typeOn = (S, els, o) => {
    const { at, per, fade = 3, cover = false, easing = ease.quadOut } = o;
    els.forEach((el, i) => S.tw(el, { opacity: cover ? [1, 0] : [0, 1] }, at + i * per, at + i * per + fade, easing));
  };
  var landFrom = (S, el, o) => {
    const { at, dur = 16, from = 2.9, easing = ease.quadOut } = o;
    S.tw(el, { scale: [from, 1] }, at, at + dur, easing);
    S.init(el, { opacity: 0 });
    S.at(at, el, { opacity: 1 });
  };
  var whipOut = (S, el, o) => {
    const { at, dur = 5, x = 0, y = -36, blur = 0, fade = false } = o;
    S.tw(el, { x: [0, x], y: [0, y] }, at, at + dur, ease.inHard);
    if (fade) {
      S.tw(el, { opacity: [1, 0] }, at + dur * 0.4, at + dur, ease.linear);
    }
    if (blur) {
      S.tw(el, { filter: ["blur(0px)", `blur(${blur}px)`] }, at, at + dur, ease.inHard);
    }
  };
  var dimShift = (S, el, o) => {
    const { at, dur = 17, y = -75, to = 0.48 } = o;
    S.tw(el, { y: [0, y] }, at, at + dur, ease.quint);
    S.tw(el, { opacity: [1, to] }, at + 1, at + 3, ease.quadOut);
  };
  var press = (S, el, o) => {
    const { at, depth = 0.92, down = 3, up = 6 } = o;
    S.keys(el, "scale", [at, at + down, at + down + up], [1, depth, 1], ease.inOut);
  };
  var drift = (S, el, o) => {
    S.tw(el, { scale: [1, 1 + (o.amount ?? 0.03)] }, o.from, o.to, ease.linear);
  };
  var crossfade = (S, from, to, o) => {
    const { at, dur = 8, easing = ease.inOut } = o;
    S.tw(from, { opacity: [1, 0] }, at, at + dur, easing);
    S.tw(to, { opacity: [0, 1] }, at, at + dur, easing);
  };
  var drawOn = (S, path, o) => {
    const { at, dur = 18, easing = ease.inOut } = o;
    S.tw(path, { strokeDasharray: [1, 1], strokeDashoffset: [1, 0] }, at, at + dur, easing);
  };
  var rippleRank = (points, origin) => {
    const order = points.map((p, i) => ({ i, d: Math.hypot(p.x - origin.x, p.y - origin.y) })).sort((a, b) => a.d - b.d).map(({ i }) => i);
    return points.map((_, i) => order.indexOf(i));
  };
  var camera = (S, world, o) => {
    const cam = S.state({ x: o.x, y: o.y, lz: Math.log(o.zoom), creep: 0 });
    world.style.transformOrigin = "0 0";
    S.render(() => {
      const zoom = Math.exp(cam.lz) * (1 + cam.creep);
      world.style.translate = `${o.frame[0] / 2 - cam.x * zoom}px ${o.frame[1] / 2 - cam.y * zoom}px`;
      world.style.scale = String(zoom);
    });
    let last = { x: o.x, y: o.y, zoom: o.zoom };
    let crept = 0;
    return {
      to(from, to, next, easing = ease.inOut) {
        const target = { ...last, ...next };
        S.tw(cam, { x: [last.x, target.x], y: [last.y, target.y], lz: [Math.log(last.zoom), Math.log(target.zoom)] }, from, to, easing);
        last = target;
        return this;
      },
      creep(from, to, amount) {
        S.tw(cam, { creep: [crept, crept + amount] }, from, to, ease.linear);
        crept += amount;
        return this;
      },
      project(x, y) {
        const zoom = Math.exp(cam.lz) * (1 + cam.creep);
        return { x: o.frame[0] / 2 + (x - cam.x) * zoom, y: o.frame[1] / 2 + (y - cam.y) * zoom, zoom };
      }
    };
  };
  var softWipe = (S, el, o) => {
    const { at, dur = 20, feather = 23, from = 0, angle = "to right", easing = ease.quadOut } = o;
    const st = S.state({ edge: from - feather });
    S.render(() => {
      const mask = `linear-gradient(${angle}, black ${st.edge}%, transparent ${st.edge + feather}%)`;
      el.style.maskImage = mask;
      el.style.webkitMaskImage = mask;
    });
    S.tw(st, { edge: [from - feather, 100] }, at, at + dur, easing);
  };
  var takeover = (S, el, o) => {
    const { at, dur = 12, frame, box, easing = ease.travel } = o;
    const st = S.state({ open: 0 });
    S.render(() => {
      const b = box();
      const t = st.open;
      el.style.left = `${b.x * (1 - t)}px`;
      el.style.top = `${b.y * (1 - t)}px`;
      el.style.width = `${b.w + (frame[0] - b.w) * t}px`;
      el.style.height = `${b.h + (frame[1] - b.h) * t}px`;
      el.style.borderRadius = `${b.r * (1 - t)}px`;
    });
    S.tw(st, { open: [0, 1] }, at, at + dur, easing);
    return st;
  };
  var count = (S, el, o) => {
    const { at, dur, from, to, format = (n) => String(Math.round(n)), easing = ease.out } = o;
    const st = S.state({ n: from });
    S.render(() => {
      el.textContent = format(st.n);
    });
    S.tw(st, { n: [from, to] }, at, at + dur, easing);
  };
  var morphPath = (S, path, shapes, frames, easing = ease.inOut) => {
    const parsed = shapes.map((d) => d.match(/-?\d*\.?\d+(?:e-?\d+)?/g)?.map(Number) ?? []);
    const skeleton = shapes[0].split(/-?\d*\.?\d+(?:e-?\d+)?/g);
    if (parsed.some((p) => p.length !== parsed[0].length)) {
      throw new Error(`${S.id}: morphPath shapes must share one command structure`);
    }
    const st = S.state({ t: 0 });
    S.render(() => {
      const i = Math.min(shapes.length - 2, Math.floor(st.t));
      const u = st.t - i;
      const nums = parsed[i].map((n, k) => n + (parsed[i + 1][k] - n) * u);
      path.setAttribute("d", skeleton.map((part, k) => part + (k < nums.length ? +nums[k].toFixed(3) : "")).join(""));
    });
    S.keys(st, "t", frames, shapes.map((_, i) => i), easing);
  };
  var gradientDrift = (S, el, o) => {
    const { from, to, x = [40, 60], y = [45, 55], angle = [0, 24] } = o;
    const st = S.state({ t: 0 });
    S.render(() => {
      el.style.setProperty("--gx", `${x[0] + (x[1] - x[0]) * st.t}%`);
      el.style.setProperty("--gy", `${y[0] + (y[1] - y[0]) * st.t}%`);
      el.style.setProperty("--ga", `${angle[0] + (angle[1] - angle[0]) * st.t}deg`);
    });
    S.tw(st, { t: [0, 1] }, from, to, ease.linear);
  };
  var lobeDrift = (S, plate, o) => {
    const { from, to, amount = 9, period = 165, turn = 0.3 } = o;
    const lobes = Array.from(plate.children).map((el, i) => ({
      el,
      x: Number(el.dataset.x),
      y: Number(el.dataset.y),
      rotate: Number(el.dataset.rotate ?? 0),
      sx: (i % 2 ? -1 : 1) * (0.5 + 0.6 * seeded(`lobe-x-${i}`)),
      sy: (i % 3 ? 1 : -1) * (0.5 + 0.6 * seeded(`lobe-y-${i}`))
    }));
    const st = S.state({ f: from });
    S.render(() => {
      lobes.forEach((l, i) => {
        const a = st.f * Math.PI * 2 / period;
        l.el.style.left = `${l.x + Math.sin(a + i * 1.7) * amount * l.sx}%`;
        l.el.style.top = `${l.y + Math.cos(a / 1.2 + i * 2.3) * amount * l.sy}%`;
        l.el.style.rotate = `${l.rotate + st.f * turn * l.sx}deg`;
      });
    });
    S.tw(st, { f: [from, to] }, from, to, ease.linear);
  };
  var spin = (S, plate, o) => {
    const { from, to, rate = 0.1, grow = 0.0015 } = o;
    const st = S.state({ f: 0 });
    S.render(() => {
      plate.style.setProperty("--spin", `${(st.f * rate).toFixed(3)}deg`);
      plate.style.setProperty("--grow", (1 + st.f * grow).toFixed(4));
    });
    S.tw(st, { f: [0, to - from] }, from, to, ease.linear);
  };
  var flood = (S, el, o) => {
    const { at, dur = 19, size, easing = ease.travel } = o;
    S.init(el, { xPercent: -50, yPercent: -50 });
    S.tw(el, { scale: [0, size] }, at, at + dur, easing);
  };
  var iris = (S, el, o) => {
    const { at, dur = 16, x, y, radius, feather = 70, easing = ease.soft } = o;
    const st = S.state({ r: 0 });
    S.render(() => {
      const mask = `radial-gradient(circle at ${x}px ${y}px, #000 ${Math.max(0, st.r - feather).toFixed(1)}px, transparent ${st.r.toFixed(1)}px)`;
      el.style.maskImage = mask;
      el.style.webkitMaskImage = mask;
    });
    S.tw(st, { r: [0, radius + feather] }, at, at + dur, easing);
  };
  var lightBand = (S, el, o) => {
    const { at, dur = 36, from, to, easing = ease.inHard } = o;
    S.tw(el, { y: [from, to] }, at, at + dur, easing);
  };
  var shimmer = (S, el, o) => {
    const { at, dur = 14 } = o;
    const st = S.state({ x: -20 });
    S.render(() => el.style.setProperty("--shimmer", `${st.x.toFixed(2)}%`));
    S.tw(st, { x: [-20, 120] }, at, at + dur, ease.linear);
  };
  var grainJitter = (S, el, o) => {
    const { from, to, every = 1 } = o;
    const st = S.state({ f: from });
    S.render(() => {
      const step = Math.floor(st.f / every);
      el.style.backgroundPosition = `${step * 73 % 211}px ${step * 131 % 197}px`;
    });
    S.tw(st, { f: [from, to] }, from, to, ease.linear);
  };
  // ../packages/kit/src/runtime/blocks.ts
  var wordReveal = (S, prefix, count, o) => {
    const { at, style = "blur", offset = 24, fade = 0 } = o;
    const gap = o.gap ?? { blur: 2, rise: 2, ink: 2.5, on: 3, slide: 5 }[style];
    const dur = o.dur ?? { blur: 4, rise: 10, ink: 4, on: 0, slide: 12 }[style];
    for (let i = 0;i < count; i++) {
      const el = `#${prefix}-${i}`;
      const from = at + i * gap;
      if (style === "blur") {
        S.tw(el, { opacity: [0, 1], filter: ["blur(6px)", "blur(0px)"] }, from, from + dur, o.easing ?? ease.out);
        S.at(from + dur, el, { filter: "none" });
      } else if (style === "rise") {
        S.tw(el, { opacity: [0, 1], yPercent: [38, 0] }, from, from + dur, o.easing ?? ease.out);
      } else if (style === "ink") {
        S.tw(el, { opacity: [0.22, 1] }, from, from + dur, ease.linear);
      } else {
        if (fade > 0) {
          S.tw(el, { opacity: [0, 1] }, from, from + fade, ease.linear);
        } else {
          S.init(el, { opacity: 0 });
          S.at(from, el, { opacity: 1 });
        }
        if (style === "slide") {
          S.tw(el, { x: [offset, 0] }, from, from + dur, o.easing ?? ease.sharp);
        }
      }
    }
    return at + (count - 1) * gap + dur;
  };
  var karaoke = (S, prefix, count, o) => {
    const { at, per = 5, times, dim = 0.28, dur = 4 } = o;
    for (let i = 0;i < count; i++) {
      const from = times ? times[i] : at + i * per;
      S.tw(`#${prefix}-${i}`, { opacity: [dim, 1] }, from, from + dur, ease.linear);
    }
  };
  var wordSwap = (S, options, o) => {
    const { at, dur = 4, travel = 30 } = o;
    options.forEach((el, i) => {
      if (i > 0) {
        S.tw(el, { opacity: [0, 1], yPercent: [travel, 0] }, at[i - 1], at[i - 1] + dur, ease.out);
      }
      if (i < options.length - 1) {
        S.tw(el, { opacity: [1, 0], yPercent: [0, -travel] }, at[i] - dur * 0.4, at[i] + dur * 0.25, ease.in);
      }
    });
  };
  var inlineSwap = (S, slot, o) => {
    const { at, width, dur = 12, gapEm = 0.18 } = o;
    const object = slot.firstElementChild;
    const st = S.state({ open: 0 });
    slot.style.display = "inline-block";
    slot.style.verticalAlign = "middle";
    S.render(() => {
      slot.style.width = `${width * st.open}px`;
      slot.style.margin = `0 ${gapEm * st.open}em`;
    });
    S.tw(st, { open: [0, 1] }, at, at + dur, ease.inOut);
    pop(S, object, { at: at + dur * 0.35, dur: dur * 0.75, from: 0.6, blur: 8 });
  };
  var endCard = (S, o) => {
    const { mark, line, group, at, hold, creep } = o;
    pop(S, mark, { at, dur: 16, from: 0.9, blur: 12 });
    if (line) {
      S.tw(line, { opacity: [0, 1], y: [14, 0], filter: ["blur(8px)", "blur(0px)"] }, at + 8, at + 24, ease.out);
      S.at(at + 24, line, { filter: "none" });
    }
    if (group && creep) {
      drift(S, group, { from: at, to: at + 24 + hold, amount: creep });
    }
    return at + 24 + hold;
  };
  // ../packages/kit/src/runtime/global.ts
  window.LaunchKit = exports_runtime;
})();
