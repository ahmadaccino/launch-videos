import React from "react";
import {
  AbsoluteFill,
  Img,
  Interactive,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ease, keys, lerp, tw } from "../lib/anim";
import { inter } from "../lib/fonts";
import { Grain } from "../lib/Grain";
import { Wordmark } from "../lib/Wordmark";

/* ------------------------------ streak plates ------------------------------ */

/**
 * Blurred light-ray plate: a conic gradient fanned from a focal point outside the
 * frame, softened until the wedges read as streaks.
 */
const Streaks: React.FC<{
  readonly palette: readonly string[];
  readonly focus: readonly [number, number];
  readonly seed: string;
  readonly f: number;
  readonly spin?: number;
  readonly blur?: number;
  readonly wedges?: number;
}> = ({ palette, focus, seed, f, spin = 0.1, blur = 20, wedges = 44 }) => {
  const fan = (salt: string) => {
    const stops: string[] = [];
    let a = 0;
    for (let i = 0; i < wedges; i++) {
      const c =
        palette[Math.floor(random(`${seed}${salt}-c${i}`) * palette.length)];
      a += (360 / wedges) * (0.35 + 1.3 * random(`${seed}${salt}-w${i}`));
      stops.push(`${c} ${Math.min(360, a).toFixed(1)}deg`);
    }
    stops.push(`${palette[0]} 360deg`);
    return stops.join(", ");
  };
  const layer = (
    salt: string,
    dx: number,
    opacity: number,
    k: number,
  ): React.CSSProperties => ({
    position: "absolute",
    inset: "-12%",
    background: `conic-gradient(from ${(random(seed + salt) * 360 + f * spin * k).toFixed(2)}deg at ${focus[0] + dx}% ${focus[1]}%, ${fan(salt)})`,
    filter: `blur(${blur}px)`,
    scale: String(1 + f * 0.0015),
    opacity,
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: palette[0] }}>
      <div style={layer("a", 0, 1, 1)} />
      <div style={layer("b", 6, 0.55, -0.6)} />
      <Grain opacity={0.2} blend="soft-light" />
    </AbsoluteFill>
  );
};

const PLATES = {
  ember: {
    palette: ["#ff4b4b", "#2b5fd6", "#7a4fe0", "#10184a", "#ff7a5c", "#3a6fe8"],
    focus: [8, 112],
  },
  flare: {
    palette: ["#ff7a1a", "#fff3e0", "#8a5fe0", "#2b4fd0", "#ffb347", "#ff5a1a"],
    focus: [96, 6],
  },
  forest: {
    palette: ["#58a676", "#0a1a12", "#9ad3ac", "#1f5c3a", "#06100a", "#6fbf8f"],
    focus: [52, 112],
  },
  meadow: {
    palette: ["#8fd0f5", "#ffd66b", "#ffffff", "#5fae5f", "#bfe6ff", "#f2a53a"],
    focus: [-22, 62],
  },
  pearl: {
    palette: ["#e9d3de", "#a9a9b3", "#ffffff", "#cf9fbd", "#8f8f9a", "#f4e6ee"],
    focus: [70, -8],
  },
  orchid: {
    palette: ["#c43b7c", "#170a12", "#f2b6d2", "#7a1f4d", "#0d060a", "#e06aa3"],
    focus: [78, -8],
  },
  amber: {
    palette: ["#d9722a", "#f2c08a", "#8a3f12", "#f0a35a", "#b85a1e", "#ffd9a8"],
    focus: [-6, 110],
  },
  mono: {
    palette: ["#000000", "#f2f2f2", "#1a1a1a", "#9a9a9a", "#050505", "#000000"],
    focus: [30, -10],
  },
  cobalt: {
    palette: ["#1f6fe0", "#ffffff", "#0b3f9a", "#7fb8ff", "#1553c0", "#d6e9ff"],
    focus: [-6, 96],
  },
  rose: {
    palette: ["#f2a7b8", "#f7d0d6", "#e87f94", "#fbe3e6", "#d9607a", "#f4b9c4"],
    focus: [110, 120],
  },
  citron: {
    palette: ["#b8bf1f", "#e6dfa0", "#9aa512", "#d9cf6a", "#c9c93a", "#a8a26a"],
    focus: [120, -30],
  },
  sky: {
    palette: ["#41a0f8", "#0b75e2", "#7cc0ff", "#1f86ee", "#bfe0ff", "#0a66d0"],
    focus: [-30, -20],
  },
  sage: {
    palette: ["#a8bca3", "#80af98", "#c9d6bf", "#6fa58f", "#8ab6a7", "#dfe6d6"],
    focus: [120, -20],
  },
} as const;

type PlateName = keyof typeof PLATES;

const Plate: React.FC<{
  readonly name: PlateName;
  readonly f: number;
  readonly blur?: number;
}> = ({ name, f, blur }) => (
  <Streaks
    palette={PLATES[name].palette}
    focus={PLATES[name].focus}
    seed={name}
    f={f}
    blur={blur}
  />
);

/* ====================== 3347-3398 six plates, one wordmark ================= */

export const S63_START = 3347;
export const S63_DURATION = 51;

const CUTS: [number, PlateName][] = [
  [3347, "ember"],
  [3354, "flare"],
  [3363, "forest"],
  [3370, "meadow"],
  [3379, "pearl"],
  [3386, "orchid"],
];

const StreakCutsInner: React.FC = () => {
  const f = useCurrentFrame() + S63_START;
  const cut = [...CUTS].reverse().find(([at]) => f >= at) ?? CUTS[0];
  return (
    <>
      <Plate name={cut[1]} f={f - cut[0]} />
      <Wordmark
        height={43}
        fill="#fff"
        style={{ position: "absolute", left: 100, top: 543 }}
      />
    </>
  );
};

export const S63StreakCuts = Interactive.create({
  Component: StreakCutsInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ====================== 3398-3481 sphere of brand plates =================== */

export const S64_START = 3398;
export const S64_DURATION = 83;

const TILE_BG = [
  "linear-gradient(150deg, #2f7fe6, #9fd0ff 60%, #e9f4ff)",
  "linear-gradient(200deg, #e9d76a, #b7c53a 55%, #5f9a4a)",
  "linear-gradient(120deg, #f7b4c0, #e9788e 60%, #fbe2e6)",
  "linear-gradient(170deg, #6fb7a6, #2f8f86 55%, #cfeee4)",
  "linear-gradient(140deg, #f3a55d, #f9d9a4 55%, #e8793f)",
  "linear-gradient(210deg, #9fb8d6, #e6eef6 55%, #5f86c0)",
  "linear-gradient(160deg, #4f9a6a, #bfe3c2 55%, #1f5c3a)",
];
const COUNT = 52;

const CloudInner: React.FC = () => {
  const f = useCurrentFrame() + S64_START;
  const yaw = f * 0.011;
  const pitch = 0.28;
  const tiles = new Array(COUNT).fill(0).map((_, i) => {
    const y0 = 1 - (2 * (i + 0.5)) / COUNT;
    const r = Math.sqrt(1 - y0 * y0);
    const th = i * 2.399963 + yaw;
    const x = Math.cos(th) * r;
    const z0 = Math.sin(th) * r;
    const y = y0 * Math.cos(pitch) - z0 * Math.sin(pitch);
    const z = y0 * Math.sin(pitch) + z0 * Math.cos(pitch);
    return { i, x, y, z };
  });
  tiles.sort((a, b) => a.z - b.z);
  return (
    <>
      {tiles.map(({ i, x, y, z }) => {
        const k = 0.72 + 0.38 * (z + 1) * 0.5;
        const w = (54 + random(`cw${i}`) * 34) * k;
        const h = (36 + random(`ch${i}`) * 20) * k;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 962 + x * 345 - w / 2,
              top: 560 + y * 330 - h / 2,
              width: w,
              height: h,
              borderRadius: 5,
              background: TILE_BG[i % TILE_BG.length],
              opacity: lerp(0.55, 1, (z + 1) * 0.5),
              scale: String(
                tw(f, 3398 + (i % 9), 3406 + (i % 9), 0.6, 1, ease.out),
              ),
            }}
          />
        );
      })}
    </>
  );
};

export const S64PlateCloud = Interactive.create({
  Component: CloudInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ====================== 3742-3815 "Joined ElevenLabs" cards ================ */

export const S69_START = 3742;
export const S69_DURATION = 73;

const Joined: React.FC<{
  readonly plate: PlateName;
  readonly team: string;
  readonly f: number;
}> = ({ plate, team, f }) => (
  <>
    <Plate name={plate} f={f} />
    <Wordmark
      height={69}
      fill="#fff"
      style={{ position: "absolute", left: 5, top: 508 }}
    />
    <div
      style={{
        position: "absolute",
        left: 1073,
        top: 482,
        fontFamily: inter,
        fontSize: 41,
        lineHeight: "56px",
        color: "#fff",
        letterSpacing: "-0.02em",
      }}
    >
      Joined ElevenLabs
      <br />
      <span style={{ opacity: 0.72 }}>{team}</span>
    </div>
    <div
      style={{
        position: "absolute",
        left: 1073,
        top: 1030,
        fontFamily: inter,
        fontSize: 18,
        color: "#fff",
        opacity: 0.85,
      }}
    >
      elevenlabs.io
    </div>
  </>
);

const Vertical: React.FC<{
  readonly plate: PlateName;
  readonly sector: string;
  readonly photo: string;
  readonly flip: boolean;
  readonly f: number;
}> = ({ plate, sector, photo, flip, f }) => {
  const card: React.CSSProperties = {
    position: "absolute",
    top: 32,
    height: 1018,
    borderRadius: 10,
    overflow: "hidden",
  };
  return (
    <AbsoluteFill style={{ background: "#fdfcfc" }}>
      <div style={{ ...card, left: flip ? 980 : 26, width: flip ? 914 : 914 }}>
        <Plate name={plate} f={f} blur={60} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            fontFamily: inter,
            color: "#fff",
            fontSize: 86,
            letterSpacing: "-0.03em",
          }}
        >
          <div style={{ position: "absolute", left: 54, top: 30 }}>
            Voice Agents
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 452,
              textAlign: "center",
            }}
          >
            For
          </div>
          <div style={{ position: "absolute", right: 40, bottom: 34 }}>
            {sector}
          </div>
        </div>
      </div>
      <Img
        src={staticFile(`tex/${photo}.jpg`)}
        style={{
          ...card,
          left: flip ? 26 : 962,
          width: flip ? 930 : 934,
          objectFit: "cover",
        }}
      />
    </AbsoluteFill>
  );
};

const JoinedCardsInner: React.FC = () => {
  const f = useCurrentFrame() + S69_START;
  if (f < 3752) {
    return <Joined plate="amber" team="Design" f={f - 3742} />;
  }
  if (f < 3760) {
    return <Joined plate="mono" team="Agents - Core" f={f - 3752} />;
  }
  if (f < 3766) {
    return <Joined plate="cobalt" team="GTM" f={f - 3760} />;
  }
  if (f < 3770) {
    return (
      <Vertical
        plate="sky"
        sector="Finance"
        photo="card-laptop"
        flip={false}
        f={f - 3766}
      />
    );
  }
  if (f < 3774) {
    return (
      <Vertical
        plate="sage"
        sector="Retail"
        photo="card-machine"
        flip
        f={f - 3770}
      />
    );
  }
  if (f < 3782) {
    return (
      <Vertical
        plate="rose"
        sector="Healthcare"
        photo="card-hand"
        flip
        f={f - 3774}
      />
    );
  }
  if (f < 3791) {
    const t = "Give your\ntext a voice";
    return (
      <>
        <Plate name="rose" f={f - 3782} blur={70} />
        <div
          style={{
            position: "absolute",
            left: 252,
            top: 172,
            width: 1416,
            height: 650,
            borderRadius: 40,
            background: "#fff",
            fontFamily: inter,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 58,
              top: 36,
              fontSize: 22,
              color: "#b9b9b9",
            }}
          >
            Enter your own text
          </div>
          <div
            style={{
              position: "absolute",
              left: 56,
              top: 96,
              fontSize: 132,
              lineHeight: "132px",
              letterSpacing: "-0.045em",
              color: "#111",
              whiteSpace: "pre",
            }}
          >
            {t}
            <span
              style={{
                display: "inline-block",
                width: 5,
                height: 118,
                background: "#111",
                marginLeft: 14,
                verticalAlign: "text-bottom",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: 60,
              bottom: 50,
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            {["#5a6fd6", "#e9c46a", "#d94f9a"].map((c) => (
              <div
                key={c}
                style={{
                  width: 74,
                  height: 74,
                  borderRadius: "50%",
                  background: `radial-gradient(circle at 30% 30%, #fff, ${c} 55%, #222)`,
                }}
              />
            ))}
            <div
              style={{
                height: 74,
                padding: "0 34px",
                borderRadius: 37,
                border: "2px solid #e6e6e6",
                display: "flex",
                alignItems: "center",
                fontSize: 28,
                color: "#222",
              }}
            >
              10,000+ voices
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              right: 56,
              bottom: 46,
              height: 100,
              padding: "0 48px",
              borderRadius: 34,
              background: "#111",
              color: "#fff",
              fontSize: 36,
              display: "flex",
              alignItems: "center",
            }}
          >
            Play
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 30,
            bottom: 26,
            fontFamily: inter,
            fontSize: 26,
            color: "#fff",
          }}
        >
          New York, Madison Avenue 12345
        </div>
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: 26,
            fontFamily: inter,
            fontSize: 26,
            color: "#fff",
          }}
        >
          elevenlabs.io
        </div>
      </>
    );
  }
  return (
    <>
      <Plate name="citron" f={f - 3791} blur={54} />
      <Wordmark
        height={30}
        fill="#fff"
        style={{ position: "absolute", left: 36, top: 528 }}
      />
      <Interactive.Div
        name="Voice Agents"
        style={{
          position: "absolute",
          left: keys(f, [3791, 3815], [690, 630]),
          top: 412,
          fontFamily: inter,
          fontSize: 190,
          lineHeight: "230px",
          letterSpacing: "-0.045em",
          color: "#fff",
          whiteSpace: "nowrap",
        }}
      >
        Voice Agents
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          left: 668,
          top: 26,
          fontFamily: inter,
          fontSize: 27,
          lineHeight: "30px",
          color: "#fff",
        }}
      >
        11 November
        <br />
        2026
      </div>
      <div
        style={{
          position: "absolute",
          left: 668,
          bottom: 28,
          fontFamily: inter,
          fontSize: 27,
          color: "#fff",
        }}
      >
        New York, Madison Avenue 12345
      </div>
    </>
  );
};

export const S69JoinedCards = Interactive.create({
  Component: JoinedCardsInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ====================== 4232-4311 "Listening" ============================= */

export const S77_START = 4232;
export const S77_DURATION = 79;

const RINGS = [235, 350, 475, 610, 760];
const PHRASE = "I JUST SHARED THE DOC, PLEASE REVIEW      ";

const ListeningInner: React.FC = () => {
  const f = useCurrentFrame() + S77_START;
  const w = keys(
    f,
    [4232, 4236, 4240, 4242, 4244, 4250, 4262, 4311],
    [640, 610, 558, 420, 288, 266, 274, 318],
  );
  const k = w / 288;
  const cx = keys(
    f,
    [4232, 4236, 4240, 4244, 4250],
    [1100, 1083, 1035, 966, 960],
  );
  const disc = keys(f, [4239, 4244, 4252], [0, 900, 1600], ease.soft);
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `circle(${disc}px at 960px 540px)`,
        }}
      >
        <AbsoluteFill style={{ background: "#93b07a", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              inset: "-15%",
              filter: "blur(90px)",
            }}
          >
            {[
              { c: "#6fb23c", x: 14, y: 40, w: 30, h: 110 },
              { c: "#b7d68a", x: 36, y: 55, w: 22, h: 120 },
              {
                c: "#3f8f3a",
                x: 30,
                y: 20 + Math.sin(f / 30) * 4,
                w: 18,
                h: 70,
              },
              {
                c: "#a9a6e6",
                x: 55 + Math.sin(f / 36) * 3,
                y: 50,
                w: 16,
                h: 120,
              },
              { c: "#9fb3bf", x: 74, y: 50, w: 26, h: 130 },
              { c: "#7fb85a", x: 90, y: 70, w: 22, h: 90 },
              { c: "#c9d6c9", x: 96, y: 20, w: 26, h: 60 },
            ].map((l, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${l.x}%`,
                  top: `${l.y}%`,
                  width: `${l.w}%`,
                  height: `${l.h}%`,
                  translate: "-50% -50%",
                  borderRadius: "50%",
                  background: l.c,
                  rotate: "8deg",
                }}
              />
            ))}
          </div>
          <Grain opacity={0.22} blend="soft-light" />
        </AbsoluteFill>
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
        >
          {RINGS.map((r, i) => {
            const at = 4266 + i * 6;
            const dir = i % 2 === 0 ? 1 : -1;
            const reps = Math.max(1, Math.round((2 * Math.PI * r) / 640));
            return (
              <g
                key={r}
                opacity={tw(f, at, at + 10, 0, 0.92, ease.linear)}
                transform={`rotate(${(f - 4260) * 0.32 * dir + i * 40} 960 540)`}
              >
                <path
                  id={`ring-${i}`}
                  d={`M${960 - r} 540a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`}
                  fill="none"
                />
                <text
                  fontFamily={inter}
                  fontSize={24}
                  fontWeight={500}
                  letterSpacing={3}
                  fill="#fff"
                >
                  <textPath href={`#ring-${i}`}>{PHRASE.repeat(reps)}</textPath>
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <Interactive.Div
        name="Listening pill"
        style={{
          position: "absolute",
          left: cx - w / 2,
          top: 540 - (106 * k) / 2,
          width: w,
          height: 106 * k,
          borderRadius: 53 * k,
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 18 * k,
          fontFamily: inter,
          fontSize: 37 * k,
          color: "#fff",
        }}
      >
        <svg
          width={50 * k}
          height={50 * k}
          viewBox="0 0 50 50"
          style={{ rotate: `${f * 9}deg` }}
        >
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="#fff"
            strokeWidth="3.4"
            strokeDasharray="5 6.6"
          />
          <circle cx="25" cy="25" r="5" fill="#fff" />
        </svg>
        Listening
      </Interactive.Div>
    </>
  );
};

export const S77Listening = Interactive.create({
  Component: ListeningInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ====================== 4311-4385 "Introducing v4" ========================= */

export const S78_START = 4311;
export const S78_DURATION = 82;

const V4Inner: React.FC = () => {
  const f = useCurrentFrame() + S78_START;
  const z = keys(f, [4311, 4393], [0.97, 1.06]);
  const sharp = tw(f, 4311, 4325, 0, 1, ease.out);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        scale: String(z),
        fontFamily: inter,
      }}
    >
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
        fill="none"
        stroke="#ececec"
        strokeWidth={2}
      >
        <circle cx={420} cy={1180} r={980} />
        <circle cx={1500} cy={1180} r={980} />
        <circle cx={960} cy={-520} r={980} />
        <circle cx={960} cy={1600} r={980} />
      </svg>
      <Interactive.Div
        name="V4"
        style={{
          position: "absolute",
          left: 716,
          top: 332,
          fontSize: 410,
          lineHeight: "440px",
          fontWeight: 700,
          letterSpacing: "-0.07em",
          backgroundImage:
            "linear-gradient(100deg, #d63b31 0%, #b3302a 30%, #6a2b26 47%, #1f2b26 56%, #2a3a33 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: `blur(${(1 - sharp) * 22}px)`,
          opacity: lerp(0.5, 1, sharp),
        }}
      >
        V4
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          left: 375,
          top: 494,
          fontSize: 34,
          lineHeight: "48px",
          color: "#111",
          opacity: tw(f, 4318, 4328, 0, 1, ease.linear),
        }}
      >
        Introducing v4
        <br />
        <span style={{ color: "#9a9a9a" }}>
          Our most expressive voice model
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1290,
          top: 521,
          display: "flex",
          alignItems: "center",
          gap: 14,
          opacity: tw(f, 4326, 4336, 0, 1, ease.linear),
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 8,
            background: "linear-gradient(140deg, #7a2a2a, #d98a6a)",
          }}
        />
        <span style={{ fontSize: 17, fontWeight: 500, color: "#111" }}>
          Watch film
        </span>
        <div
          style={{
            marginLeft: 16,
            height: 44,
            padding: "0 20px",
            borderRadius: 22,
            background: "#0b0b0b",
            color: "#fff",
            fontSize: 16,
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
          }}
        >
          Learn more
        </div>
      </div>
    </div>
  );
};

export const S78V4 = Interactive.create({
  Component: V4Inner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ====================== 4385-4479 spoken caption =========================== */

export const S79_START = 4393;
export const S79_DURATION = 86;

const LINES = [
  "Uh, hi there. I'm calling to check on a prior",
  "authorization for medication for my mother. It should",
];
const DOTS = 4200;

/** A cloud of points with a warm band that flares as the voice speaks. */
const CaptionInner: React.FC = () => {
  const f = useCurrentFrame() + S79_START;
  const spoken = keys(
    f,
    [4392, 4400, 4420, 4435, 4450, 4466],
    [0, 3, 6, 8, 10, 11],
  );
  const out = tw(f, 4462, 4478, 1, 0, ease.linear);
  const speak = tw(f, 4398, 4440, 0, 1, ease.soft);
  let wi = 0;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: out }}>
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        {new Array(DOTS).fill(0).map((_, i) => {
          const a = random(`da${i}`) * Math.PI * 2;
          const rr = Math.sqrt(random(`dr${i}`));
          const x = 960 + Math.cos(a) * rr * 470 + Math.sin(f / 40 + i) * 3;
          const y = 480 + Math.sin(a) * rr * 430;
          // density: brow band, cheek hollows and jaw line of a three-quarter head
          const band = Math.exp(-Math.pow((y - 250) / 95, 2));
          const jaw = Math.exp(-Math.pow((rr - 0.86) / 0.12, 2));
          const keep = random(`dk${i}`) < 0.3 + band * 0.6 + jaw * 0.4;
          if (!keep) {
            return null;
          }
          const hot = band * speak * (0.5 + 0.5 * Math.sin(f / 5 + x / 90));
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={1.7 + hot * 1.6}
              fill={hot > 0.35 ? "#c8372d" : "#9d9d9d"}
              opacity={
                hot > 0.35 ? 0.4 + hot * 0.6 : 0.3 + random(`do${i}`) * 0.4
              }
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 426,
          width: 1920,
          textAlign: "center",
          fontFamily: inter,
          fontSize: 46,
          lineHeight: "84px",
        }}
      >
        {LINES.map((line) => (
          <div key={line}>
            {line.split(" ").map((w) => {
              const idx = wi++;
              const on = tw(spoken, idx, idx + 1, 0, 1, ease.linear);
              return (
                <span
                  key={idx}
                  style={{ color: on > 0.5 ? "#b6392f" : "#a3a3a3" }}
                >
                  {w}{" "}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export const S79Caption = Interactive.create({
  Component: CaptionInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
