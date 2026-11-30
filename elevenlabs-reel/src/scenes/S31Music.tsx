import React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolateColors,
  random,
  useCurrentFrame,
} from "remotion";
import { ease, fade, keys, lerp, tw } from "../lib/anim";
import { inter } from "../lib/fonts";
import { Grain } from "../lib/Grain";
import { Icon } from "../lib/icons";
import { ProductWordmark } from "../lib/ProductWordmark";

/* ============================ 1741-1789 music mark ========================= */

export const S31_START = 1741;
export const S31_DURATION = 48;

/**
 * On black, the two bars of the mark break into two stepped "notes", which then
 * part to let the music app through.
 */
const MusicMarkInner: React.FC = () => {
  const f = useCurrentFrame() + S31_START;
  const top = keys(f, [1750, 1771], [484, 496]);
  const hA = keys(
    f,
    [1750, 1753, 1756, 1759, 1762, 1765, 1768, 1771],
    [112, 108, 106, 80, 62, 52, 46, 44],
  );
  const hB = keys(
    f,
    [1750, 1753, 1756, 1759, 1762, 1765, 1768, 1771],
    [112, 108, 84, 62, 52, 48, 46, 44],
  );
  const xB = keys(f, [1750, 1753, 1756, 1774], [962, 958, 954, 954]);
  // After 1774 the two notes part: A to the left, B to the right.
  const part = keys(
    f,
    [1774, 1777, 1780, 1783, 1786, 1789, 1792],
    [0, 10, 28, 60, 108, 228, 360],
  );
  const lowA = tw(f, 1761, 1766, 0, 1, ease.linear);
  const lowB = tw(f, 1758, 1763, 0, 1, ease.linear);
  const lowY = keys(f, [1759, 1774], [548, 542]);
  const ink = interpolateColors(
    f,
    [1741, 1749, 1785, 1792],
    ["#000000", "#ffffff", "#ffffff", "#4a4a4a"],
  );
  const seg = (x: number, y: number, h: number, opacity = 1) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 20,
        height: h,
        background: ink,
        opacity,
      }}
    />
  );
  return (
    <>
      {/* the app panel that grows between the notes */}
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 540,
          width: keys(f, [1776, 1780, 1783, 1786, 1789], [2, 6, 36, 90, 200]),
          height: keys(
            f,
            [1776, 1780, 1783, 1786, 1789],
            [200, 360, 600, 660, 760],
          ),
          translate: "-50% -50%",
          borderRadius: 16,
          background: "#161616",
          opacity: tw(f, 1775, 1779, 0, 1, ease.linear),
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: `blur(${tw(f, 1741, 1749, 5, 0, ease.linear)}px)`,
        }}
      >
        {seg(919 - part, top, hA)}
        {seg(
          lerp(952, 946, tw(f, 1765, 1774, 0, 1, ease.soft)) - part,
          lowY,
          44 * lowA,
          lowA,
        )}
        {seg(xB + part, top, hB)}
        {seg(982 + part, lowY, lerp(30, 44, lowB), lowB)}
      </div>
    </>
  );
};

export const S31MusicMark = Interactive.create({
  Component: MusicMarkInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ============================ 1944-2052 voice -> tracks ==================== */

export const S35_START = 1944;
export const S35_DURATION = 108;

const Y0 = 546;
const ROWS = [
  {
    title: "Paper Satellites",
    time: "2:53",
    dy: -112,
    hue: "#e8845f",
    at: 2007,
    w: [96, 130, 584, 768],
  },
  {
    title: "Unmasked",
    time: "1:48",
    dy: 0,
    hue: "#d94a4a",
    at: 2002,
    w: [96, 552, 732, 800],
  },
  {
    title: "Atlas of Dreams",
    time: "2:32",
    dy: 112,
    hue: "#4a62d9",
    at: 2007,
    w: [96, 288, 664, 788],
  },
];

const Orb: React.FC<{
  readonly size: number;
  readonly style?: React.CSSProperties;
}> = ({ size, style }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background:
        "radial-gradient(circle at 32% 28%, #d8fff4 0%, #6fd3bf 28%, #2a8f84 62%, #10504f 100%)",
      flex: "none",
      ...style,
    }}
  />
);

/**
 * "Aurora / Ethereal pop soprano": the voice pill scrolls off left while a signal
 * dot runs down a wire, forks into three, and each fork inflates into a track row
 * that flashes cyan and cools to the dark list style.
 */
const VoiceTracksInner: React.FC = () => {
  const f = useCurrentFrame() + S35_START;
  const pillX = keys(
    f,
    [1944, 1950, 1955, 1965, 1975, 1985, 1990, 1995, 1998, 2003],
    [596, 560, 516, 432, 300, 72, -124, -442, -640, -900],
  );
  const dotX = keys(
    f,
    [1961, 1965, 1975, 1985, 1990, 1995, 1998],
    [1170, 1230, 1140, 1014, 956, 882, 848],
  );
  const wireEnd = keys(f, [1961, 1968, 1990, 1998], [1170, 1300, 1220, 868]);
  // Fork + rows (camera keeps drifting left a little).
  const jx = keys(f, [1998, 2006, 2014, 2034, 2051], [760, 588, 496, 460, 430]);
  const fork = tw(f, 1999, 2007, 0, 1, ease.out);
  const rowsIn = tw(f, 2004, 2011, 0, 1, ease.out);
  const cool = tw(f, 2024, 2042, 0, 1, ease.inOut);
  const glow = fade(f, 2006, 2014, 2026, 2040);
  return (
    <>
      {/* wire from the pill to the signal dot */}
      {f < 2000 ? (
        <div
          style={{
            position: "absolute",
            left: Math.max(0, pillX + 712),
            top: Y0 - 1,
            width: Math.max(0, wireEnd - Math.max(0, pillX + 712)),
            height: 2,
            background: "#3b3b3b",
            opacity: tw(f, 1960, 1965, 0, 1, ease.linear),
          }}
        />
      ) : null}
      {f >= 1961 && f < 2001 ? (
        <Orb
          size={lerp(10, 44, tw(f, 1961, 1968, 0, 1, ease.out))}
          style={{
            position: "absolute",
            left: dotX,
            top: Y0,
            translate: "-50% -50%",
          }}
        />
      ) : null}

      <Interactive.Div
        name="Voice pill"
        style={{
          position: "absolute",
          left: pillX,
          top: Y0 - 102,
          width: 712,
          height: 204,
          borderRadius: 62,
          border: "2px solid #3a3a3a",
          background: "#0c0c0c",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          fontFamily: inter,
        }}
      >
        <Orb size={112} style={{ marginLeft: 48 }} />
        <div style={{ marginLeft: 38 }}>
          <div
            style={{
              fontSize: 50,
              color: "#fff",
              fontWeight: 400,
              lineHeight: "60px",
            }}
          >
            Aurora
          </div>
          <div style={{ fontSize: 45, color: "#6c6c6c", lineHeight: "58px" }}>
            Ethereal pop soprano
          </div>
        </div>
      </Interactive.Div>

      {/* fork */}
      {f >= 1998 ? (
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
          fill="none"
          stroke="#3b3b3b"
          strokeWidth={2}
        >
          <path d={`M0 ${Y0}H${jx + 150}`} />
          {[-1, 1].map((d) => (
            <path
              key={d}
              d={`M${jx} ${Y0}h20a26 26 0 0 ${d < 0 ? 0 : 1} 26 ${26 * d}v${(112 - 52) * d}a26 26 0 0 ${d < 0 ? 1 : 0} 26 ${26 * d}h${40}`}
              opacity={fork}
            />
          ))}
        </svg>
      ) : null}
      {f >= 1998 && rowsIn < 1
        ? ROWS.map((r) => (
            <Orb
              key={r.title}
              size={40}
              style={{
                position: "absolute",
                left: jx + lerp(90, r.dy === 0 ? 310 : 120, fork),
                top: Y0 + r.dy * fork,
                translate: "-50% -50%",
                opacity: 1 - rowsIn,
              }}
            />
          ))
        : null}

      {/* glow */}
      <div
        style={{
          position: "absolute",
          left: jx + 60,
          top: Y0 - 330,
          width: 1100,
          height: 660,
          borderRadius: "50%",
          background:
            "radial-gradient(closest-side, rgba(70,220,235,0.34), rgba(70,220,235,0))",
          opacity: glow,
        }}
      />

      {f >= 2006
        ? ROWS.map((r) => {
            const left = jx + (r.dy === 0 ? 272 : 144);
            const full = r.w[3];
            const w = keys(f, [2006, 2014, 2022, 2034], r.w, ease.soft);
            const born = tw(f, r.at, r.at + 6, 0, 1, ease.out);
            return (
              <div
                key={r.title}
                style={{
                  position: "absolute",
                  left,
                  top: Y0 + r.dy - 38,
                  width: w,
                  height: 76,
                  borderRadius: 12,
                  overflow: "hidden",
                  opacity: born,
                  background: "#1c1c1c",
                  boxShadow: `0 0 ${50 * (1 - cool)}px rgba(120,240,250,${0.7 * (1 - cool)})`,
                  fontFamily: inter,
                }}
              >
                {/* the cyan charge retreats to the right edge as the row cools */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(90deg, rgba(190,250,252,${1 - cool}) ${lerp(0, 40, cool)}%, #8af1f6 ${lerp(60, 100, cool)}%, #6fe4ee 100%)`,
                    opacity: lerp(
                      1,
                      0.16,
                      tw(f, 2034, 2048, 0, 1, ease.linear),
                    ),
                    maskImage: `linear-gradient(90deg, rgba(0,0,0,${1 - cool}) ${lerp(0, 45, cool)}%, #000 ${lerp(50, 96, cool)}%)`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 10,
                    top: 10,
                    width: 56,
                    height: 56,
                    borderRadius: 8,
                    background: `linear-gradient(140deg, ${r.hue}, #f2d9c6 60%, #6fb7c4)`,
                    opacity: tw(f, 2012, 2020, 0, 1, ease.linear),
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 84,
                    top: 14,
                    opacity: tw(f, 2022, 2034, 0, 1, ease.linear),
                    whiteSpace: "nowrap",
                  }}
                >
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      color: "#fff",
                      lineHeight: "24px",
                    }}
                  >
                    {r.title}
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      color: "#7b7b7b",
                      lineHeight: "22px",
                    }}
                  >
                    Aurora
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: full - 150,
                    top: 27,
                    fontSize: 16,
                    color: "#8a8a8a",
                    opacity: cool,
                  }}
                >
                  {r.time}
                </div>
              </div>
            );
          })
        : null}
    </>
  );
};

export const S35VoiceTracks = Interactive.create({
  Component: VoiceTracksInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ============================ 2052-2160 tempo -> key ======================= */

export const S37_START = 2052;
export const S37_DURATION = 108;

/** Slow teal "liquid glass": blurred lobes that slide past each other. */
const Liquid: React.FC<{ readonly f: number }> = ({ f }) => {
  const lobes = [
    { c: "#4fcfd4", x: 20, y: 36, w: 30, h: 34, sx: 0.9, sy: 0.6 },
    { c: "#17a0a9", x: 60, y: 24, w: 56, h: 42, sx: -0.7, sy: 0.8 },
    { c: "#08434c", x: 82, y: 70, w: 54, h: 62, sx: 0.6, sy: -0.7 },
    { c: "#2bb3ba", x: 38, y: 80, w: 50, h: 32, sx: -0.8, sy: -0.5 },
    { c: "#0a5560", x: 8, y: 82, w: 36, h: 50, sx: 0.5, sy: 0.9 },
    { c: "#a6f2ee", x: 26, y: 50, w: 15, h: 18, sx: 1.1, sy: -0.9 },
    { c: "#08363f", x: 62, y: 6, w: 74, h: 28, sx: -0.5, sy: 0.4 },
    { c: "#0a4a54", x: 44, y: 46, w: 26, h: 34, sx: 0.7, sy: 0.6 },
  ];
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#0b6a74",
        overflow: "hidden",
        filter: "contrast(1.25) saturate(1.15) brightness(0.86)",
      }}
    >
      <div
        style={{ position: "absolute", inset: "-12%", filter: "blur(44px)" }}
      >
        {lobes.map((l, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${l.x + Math.sin(f / 26 + i * 1.7) * 9 * l.sx}%`,
              top: `${l.y + Math.cos(f / 31 + i * 2.3) * 9 * l.sy}%`,
              width: `${l.w}%`,
              height: `${l.h}%`,
              translate: "-50% -50%",
              borderRadius: "50%",
              background: l.c,
              rotate: `${i * 37 + f * 0.3 * l.sx}deg`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow:
            "inset 0 0 60px rgba(210,255,252,0.35), inset 0 2px 2px rgba(255,255,255,0.5)",
        }}
      />
    </div>
  );
};

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A"];
const MODES = ["Major", "Minor"];

/** A vertical picker wheel whose selected row sits on the card's centre line. */
const Wheel: React.FC<{
  readonly items: string[];
  readonly index: number;
  readonly x: number;
}> = ({ items, index, x }) => (
  <>
    {items.map((label, i) => {
      const d = i - index;
      const a = Math.abs(d);
      if (a > 2.6) {
        return null;
      }
      return (
        <div
          key={label}
          style={{
            position: "absolute",
            left: x,
            top: 540 + d * 64 - 30,
            lineHeight: "60px",
            color: "#fff",
            opacity: a < 0.5 ? 1 : lerp(0.8, 0, Math.min(1, (a - 0.5) / 2.1)),
          }}
        >
          {label}
        </div>
      );
    })}
  </>
);

/**
 * The BPM card (116 -> 120) pushes in until its liquid surface fills the frame,
 * turns into the key picker, then pulls back out to a "Key  E  Minor" pill.
 */
const TempoKeyInner: React.FC = () => {
  const f = useCurrentFrame() + S37_START;
  const F = [
    2052, 2056, 2064, 2070, 2075, 2082, 2088, 2118, 2125, 2132, 2135, 2145,
    2150,
  ];
  const w = keys(
    f,
    F,
    [556, 572, 628, 808, 1716, 1888, 2100, 2100, 1446, 888, 804, 690, 704],
  );
  const h = keys(
    f,
    F,
    [308, 316, 348, 452, 960, 1060, 1200, 1200, 732, 332, 270, 186, 196],
  );
  const k = w / 572;
  const bpm = Math.round(keys(f, [2056, 2064], [116, 120]));
  const bpmOut = tw(f, 2069, 2076, 1, 0, ease.linear);
  const keyIn = tw(f, 2073, 2080, 0, 1, ease.linear);
  const note = keys(f, [2072, 2082, 2095, 2108], [7, 4.8, 4.2, 4], ease.soft);
  const mode = keys(f, [2080, 2112, 2130], [0.25, 0.2, 1], ease.inOut);
  const modeX = keys(f, [2132, 2148], [1072, 1122], ease.inOut);
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 120% at 30% 0%, #1b1b1b 0%, #0b0b0b 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 954,
          top: 538,
          width: w,
          height: h,
          translate: "-50% -50%",
          borderRadius: keys(
            f,
            F,
            [40, 40, 44, 56, 96, 100, 0, 0, 70, 46, 42, 36, 36],
          ),
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        }}
      >
        <Liquid f={f} />
        {bpmOut > 0 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              fontFamily: inter,
              color: "#fff",
              opacity: bpmOut,
            }}
          >
            {[-1, 1].map((d) => (
              <div
                key={d}
                style={{
                  position: "absolute",
                  left: (286 + d * 186 - 22) * k,
                  top: 74 * k,
                  width: 44 * k,
                  height: 44 * k,
                  borderRadius: "50%",
                  border: `${2 * k}px solid rgba(255,255,255,0.7)`,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon
                  name={d < 0 ? "minus" : "plus"}
                  size={24 * k}
                  color="#fff"
                  stroke={2}
                />
              </div>
            ))}
            <div
              style={{
                position: "absolute",
                left: 0,
                width: 520 * k,
                top: 46 * k,
                textAlign: "center",
                fontSize: 84 * k,
                fontWeight: 300,
                letterSpacing: "-0.03em",
              }}
            >
              {bpm}
            </div>
            <div
              style={{
                position: "absolute",
                left: 338 * k,
                top: 86 * k,
                fontSize: 20 * k,
                fontWeight: 500,
              }}
            >
              BPM
            </div>
            <div
              style={{
                position: "absolute",
                left: 40 * k,
                top: 184 * k,
                width: 492 * k,
                height: 104 * k,
                borderRadius: 22 * k,
                background: "rgba(255,255,255,0.2)",
                border: `${1.5 * k}px solid rgba(255,255,255,0.3)`,
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 27 * k,
              }}
            >
              Tap Tempo
            </div>
          </div>
        ) : null}
      </div>
      {/* picker text keeps its size while the card grows and shrinks around it */}
      {keyIn > 0 ? (
        <div
          style={{
            position: "absolute",
            left: 954 - w / 2,
            top: 538 - h / 2,
            width: w,
            height: h,
            borderRadius: 36,
            overflow: "hidden",
            opacity: keyIn,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: w / 2 - 954,
              top: h / 2 - 538,
              width: 1920,
              height: 1080,
              fontFamily: inter,
              fontSize: 45,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 748,
                top: 510,
                lineHeight: "60px",
                color: "#fff",
              }}
            >
              Key
            </div>
            <Wheel items={NOTES} index={note} x={912} />
            <Wheel items={MODES} index={mode} x={modeX} />
          </div>
        </div>
      ) : null}
      <Grain opacity={0.14} blend="overlay" />
    </>
  );
};

export const S37TempoKey = Interactive.create({
  Component: TempoKeyInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ============================ 2160-2195 waveform =========================== */

export const S40_START = 2160;
export const S40_DURATION = 35;

const BARS = 104;

const WaveformInner: React.FC = () => {
  const f = useCurrentFrame() + S40_START;
  const zoom = keys(f, [2160, 2195], [0.98, 1.2], ease.soft);
  const cyan = tw(f, 2166, 2180, 1, 0, ease.inOut);
  const inP = tw(f, 2160, 2166, 0, 1, ease.out);
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 120% at 30% 0%, #181818 0%, #070707 75%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: String(zoom),
          opacity: inP,
        }}
      >
        {new Array(BARS).fill(0).map((_, i) => {
          const u = i / (BARS - 1);
          const env = Math.pow(Math.sin(u * Math.PI), 1.6);
          const h =
            8 +
            env *
              (26 + 118 * random(`wave-${i}`)) *
              (0.75 + 0.25 * Math.sin(f / 3 + i));
          const c =
            Math.abs(u - 0.5) < 0.17
              ? "#e9eeee"
              : interpolateColors(cyan, [0, 1], ["#8b8b8b", "#52e0ee"]);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 170 + u * 1580 - 4,
                top: 540 - h / 2,
                width: 8,
                height: h,
                borderRadius: 4,
                background: c,
                opacity: 0.35 + env * 0.65,
                boxShadow:
                  cyan > 0.05
                    ? `0 0 ${18 * cyan}px rgba(82,224,238,${0.9 * cyan})`
                    : undefined,
              }}
            />
          );
        })}
        <div
          style={{
            position: "absolute",
            left: 240,
            top: 258,
            width: 1440,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: inter,
            fontSize: 15,
            color: "#5e5e5e",
          }}
        >
          {[
            "0:36",
            "·",
            "0:48",
            "·",
            "1:00",
            "·",
            "1:12",
            "·",
            "1:24",
            "·",
            "1:36",
            "·",
            "1:48",
          ].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 300,
            top: 768,
            width: 380,
            height: 2,
            background: "#2b2b2b",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 700,
            top: 768,
            width: 640,
            height: 2,
            background: "#2b2b2b",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 1360,
            top: 768,
            width: 380,
            height: 2,
            background: "#2b2b2b",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 700,
            top: 780,
            fontFamily: inter,
            fontSize: 15,
            color: "#5e5e5e",
          }}
        >
          Chorus
        </div>
        <div
          style={{
            position: "absolute",
            left: 1360,
            top: 780,
            fontFamily: inter,
            fontSize: 15,
            color: "#5e5e5e",
          }}
        >
          Verse
        </div>
      </div>
      <Grain opacity={0.1} blend="overlay" />
    </>
  );
};

export const S40Waveform = Interactive.create({
  Component: WaveformInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ============================ 2195-2273 venn -> ElevenAgents =============== */

export const S41_START = 2195;
export const S41_DURATION = 78;

const Disc: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly bg: string;
}> = ({ cx, cy, r, bg }) => (
  <div
    style={{
      position: "absolute",
      left: cx - r,
      top: cy - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background: bg,
      boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.16)",
    }}
  />
);

/**
 * Two discs (music's olive, agents' teal) close on each other; their overlap
 * floods the frame green and the ElevenAgents lockup writes on in white.
 */
const VennAgentsInner: React.FC = () => {
  const f = useCurrentFrame() + S41_START;
  const r = keys(
    f,
    [2195, 2200, 2208, 2216, 2222],
    [470, 554, 882, 2500, 5200],
  );
  const upBottom = keys(
    f,
    [2195, 2200, 2208, 2216, 2222],
    [400, 484, 668, 784, 1100],
  );
  const lowTop = keys(
    f,
    [2195, 2200, 2208, 2216, 2222],
    [700, 632, 444, 324, -20],
  );
  const flood = tw(f, 2211, 2223, 0, 1, ease.inOut);
  const pale = tw(f, 2228, 2272, 0, 1, ease.soft);
  const blurMark = tw(f, 2212, 2222, 14, 0, ease.out);
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(90% 90% at 50% 50%, #101a12 0%, #060a07 80%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 963,
          top: upBottom,
          width: 2,
          height: Math.max(0, lowTop - upBottom),
          background: "rgba(255,255,255,0.14)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: `blur(${tw(f, 2207, 2218, 0, 12, ease.linear)}px)`,
        }}
      >
        <Disc
          cx={962}
          cy={upBottom - r}
          r={r}
          bg="radial-gradient(circle at 50% 84%, #747a44 0%, #565f34 40%, #2f3922 100%)"
        />
        <Disc
          cx={958}
          cy={lowTop + r}
          r={r}
          bg="radial-gradient(circle at 50% 16%, #2a6670 0%, #1f4d5c 40%, #143447 100%)"
        />
        {/* the overlap of the two discs reads as a bright green lens */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `circle(${r}px at 958px ${lowTop + r}px)`,
          }}
        >
          <Disc
            cx={962}
            cy={upBottom - r}
            r={r}
            bg="radial-gradient(circle at 50% 86%, #63b181 0%, #4c9a6c 50%, #3a7d58 100%)"
          />
        </div>
      </div>
      <AbsoluteFill
        style={{
          opacity: flood,
          background:
            "linear-gradient(100deg, #56a996 0%, #4d946f 44%, #416f4a 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -300,
            top: -260,
            width: 1200,
            height: 620,
            borderRadius: "50%",
            background: "#cfe9dd",
            filter: "blur(130px)",
            opacity: pale * 0.85,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -380,
            top: 780,
            width: 1100,
            height: 620,
            borderRadius: "50%",
            background: "#b6ecee",
            filter: "blur(120px)",
            opacity: pale * 0.95,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 1150,
            top: -330,
            width: 1100,
            height: 520,
            borderRadius: "50%",
            background: "#c9dccb",
            filter: "blur(130px)",
            opacity: pale * 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 900,
            top: 860,
            width: 1300,
            height: 520,
            borderRadius: "50%",
            background: "#9db3a0",
            filter: "blur(130px)",
            opacity: pale * 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -200 + Math.sin(f / 20) * 60,
            top: 300,
            width: 700,
            height: 500,
            borderRadius: "50%",
            background: "#6fcbc0",
            filter: "blur(140px)",
            opacity: 0.6,
          }}
        />
      </AbsoluteFill>
      <Grain opacity={0.2} blend="soft-light" />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: tw(f, 2211, 2220, 0, 1, ease.linear),
          filter: `blur(${blurMark}px)`,
        }}
      >
        <ProductWordmark
          id="s41"
          t={f - 2223}
          product="Agents"
          x0={737}
          y0={515}
          capH={48.5}
          gap={12}
          ink="#ffffff"
          tint="#d8f3e6"
          productInk="#ffffff"
          barScale={keys(f, [2211, 2223], [2.2, 1], ease.out)}
        />
      </div>
    </>
  );
};

export const S41VennAgents = Interactive.create({
  Component: VennAgentsInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
