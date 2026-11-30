import React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { ease, fade, keys, lerp, tw } from "../lib/anim";
import { inter } from "../lib/fonts";
import { Grain } from "../lib/Grain";

export const S47_START = 2502;
export const S47_DURATION = 292;

type Rect = readonly [number, number, number, number];
const mix = (a: Rect, b: Rect, t: number): Rect => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
  lerp(a[3], b[3], t),
];

const Sphere: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r: number;
}> = ({ x, y, r }) =>
  r > 0.5 ? (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        background:
          "radial-gradient(circle at 34% 24%, #f4f4f4 0%, #bdbdbd 18%, #7d7d7d 42%, #3d3d3d 68%, #171717 100%)",
        boxShadow: `0 ${r * 0.18}px ${r * 0.5}px rgba(0,0,0,0.45)`,
      }}
    />
  ) : null;

const AgentOrb: React.FC<{ readonly size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      flex: "none",
      borderRadius: "50%",
      background:
        "conic-gradient(from 200deg at 45% 55%, #2f7df6, #35c3b1, #f3d44b, #37b46d, #2f7df6)",
    }}
  />
);

// The five capabilities: [pill rect at 2562, bento rect at 2596].
const PARTS: { label: string; pill: Rect; box: Rect; at: number }[] = [
  {
    label: "Speech to Text",
    pill: [792, 228, 306, 96],
    box: [654, 180, 606, 240],
    at: 2528,
  },
  {
    label: "Turn Taking",
    pill: [822, 366, 246, 96],
    box: [924, 438, 336, 336],
    at: 2534,
  },
  {
    label: "Voice Activity Detection",
    pill: [738, 504, 420, 96],
    box: [660, 444, 252, 168],
    at: 2538,
  },
  {
    label: "Text to Speech",
    pill: [798, 642, 300, 96],
    box: [660, 624, 252, 150],
    at: 2542,
  },
  {
    label: "Interruption Detection",
    pill: [750, 786, 396, 96],
    box: [654, 804, 612, 96],
    at: 2546,
  },
];

const STACK: { label: string; rects: [number, Rect][]; at: number }[] = [
  {
    label: "Workflows and Routing",
    at: 2750,
    rects: [
      [2756, [594, 468, 726, 72]],
      [2766, [534, 534, 840, 84]],
      [2776, [534, 642, 840, 162]],
      [2788, [534, 666, 834, 162]],
    ],
  },
  {
    label: "LLM",
    at: 2759,
    rects: [
      [2762, [650, 450, 610, 66]],
      [2766, [612, 450, 684, 72]],
      [2776, [534, 534, 834, 78]],
      [2788, [534, 564, 834, 78]],
    ],
  },
  {
    label: "System prompt",
    at: 2769,
    rects: [
      [2772, [560, 450, 200, 60]],
      [2776, [534, 450, 282, 66]],
      [2788, [534, 450, 270, 84]],
    ],
  },
  {
    label: "Knowledge base",
    at: 2779,
    rects: [
      [2781, [830, 458, 220, 66]],
      [2788, [822, 450, 258, 84]],
    ],
  },
  {
    label: "RAG",
    at: 2783,
    rects: [
      [2785, [1110, 458, 230, 66]],
      [2788, [1098, 450, 270, 84]],
    ],
  },
];

const rectKeys = (f: number, rects: [number, Rect][]): Rect => {
  const fs = rects.map((r) => r[0]);
  return [0, 1, 2, 3].map((i) =>
    keys(
      f,
      fs,
      rects.map((r) => r[1][i]),
      ease.soft,
    ),
  ) as unknown as Rect;
};

/**
 * The voice-agent stack, told with one grey sphere:
 * 2502 the voice orb answers  ->  2528 it melts into five capability pills
 * 2562 the pills pack into a block  ->  2620 the block swallows the orb and
 * becomes the "Speech Engine" tile  ->  2672 it is wired to "Your agent"
 * 2744 the camera lands on the agent card, which unfolds its layers on white.
 */
const SpeechEngineInner: React.FC = () => {
  const f = useCurrentFrame() + S47_START;

  /* background: charcoal -> soft grey field -> paper */
  const field = fade(f, 2612, 2634, 2738, 2750);
  const paper = tw(f, 2733, 2747, 0, 1, ease.inOut);

  /* sphere */
  const sx = keys(
    f,
    [
      2502, 2516, 2528, 2538, 2600, 2608, 2620, 2632, 2650, 2672, 2684, 2716,
      2732,
    ],
    [978, 960, 948, 940, 1700, 1470, 1170, 948, 948, 780, 705, 696, 600],
    ease.soft,
  );
  const sy = keys(
    f,
    [2502, 2516, 2528, 2538, 2600, 2608, 2620, 2632, 2650, 2716],
    [528, 468, 264, 150, 900, 642, 276, 528, 534, 540],
    ease.soft,
  );
  const sr = keys(
    f,
    [2502, 2516, 2528, 2538, 2544, 2600, 2608, 2620, 2632, 2650, 2716, 2740],
    [222, 200, 115, 40, 0, 0, 130, 150, 100, 78, 70, 60],
    ease.soft,
  );

  /* the spoken reply under the orb */
  const reply = keys(f, [2502, 2516, 2528], [0, 1, 2]);
  const replyRect =
    reply < 1
      ? mix([630, 864, 702, 120], [636, 750, 648, 126], reply)
      : mix([636, 750, 648, 126], [780, 372, 348, 108], reply - 1);

  /* pills -> bento -> tile */
  const travel = tw(f, 2564, 2588, 0, 1, ease.inOut);
  const square = tw(f, 2582, 2597, 0, 1, ease.inOut);
  const fuse = tw(f, 2610, 2632, 0, 1, ease.inOut);
  const tile = rectKeys(f, [
    [2632, [690, 354, 510, 372]],
    [2650, [768, 354, 360, 360]],
    [2672, [606, 366, 348, 348]],
    [2684, [534, 366, 342, 348]],
    [2716, [540, 378, 312, 324]],
    [2732, [440, 384, 300, 310]],
    [2742, [300, 390, 280, 290]],
  ]);

  /* agent card */
  const card = rectKeys(f, [
    [2668, [1400, 510, 56, 60]],
    [2672, [1374, 480, 108, 114]],
    [2684, [1188, 462, 186, 144]],
    [2700, [1044, 414, 366, 240]],
    [2716, [1020, 408, 384, 246]],
    [2732, [810, 360, 552, 342]],
    [2744, [618, 366, 690, 192]],
    [2756, [546, 342, 822, 90]],
    [2766, [534, 336, 840, 84]],
  ]);
  const cardK = card[2] / 384;
  const cardOpen = tw(f, 2684, 2698, 0, 1, ease.out);
  const header = tw(f, 2738, 2756, 0, 1, ease.inOut);

  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(70% 70% at 50% 45%, #2b2b2b 0%, #1f1f1f 70%)",
        }}
      />
      {field > 0 ? (
        <AbsoluteFill
          style={{ opacity: field, background: "#5a5a5a", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: "-20%",
              filter: "blur(90px)",
            }}
          >
            {[
              {
                c: "#9a9a9a",
                x: 30 + Math.sin(f / 40) * 6,
                y: 22,
                w: 70,
                h: 30,
                r: -24,
              },
              {
                c: "#2c2c2c",
                x: 62,
                y: 46 + Math.cos(f / 36) * 5,
                w: 80,
                h: 26,
                r: -24,
              },
              { c: "#858585", x: 22, y: 78, w: 60, h: 34, r: -18 },
              {
                c: "#1e1e1e",
                x: 86 + Math.sin(f / 30) * 5,
                y: 86,
                w: 50,
                h: 40,
                r: -30,
              },
              { c: "#343434", x: 8, y: 40, w: 36, h: 30, r: -20 },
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
                  rotate: `${l.r}deg`,
                  borderRadius: "50%",
                  background: l.c,
                }}
              />
            ))}
          </div>
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill
        style={{
          opacity: paper,
          backgroundColor: interpolateColors(
            f,
            [2744, 2754],
            ["#c9c9c9", "#f5f3f0"],
          ),
        }}
      />
      <Grain opacity={lerp(0.16, 0.05, paper)} blend="overlay" />

      <div style={{ position: "absolute", inset: 0, fontFamily: inter }}>
        {/* reply caption that becomes the first pill */}
        {f < 2534 ? (
          <div
            style={{
              position: "absolute",
              left: replyRect[0],
              top: replyRect[1],
              width: replyRect[2],
              height: replyRect[3],
              borderRadius: lerp(18, 54, tw(f, 2516, 2528, 0, 1, ease.linear)),
              background: interpolateColors(
                f,
                [2504, 2514, 2520, 2530],
                ["#181818", "#131313", "#3a3a3a", "#8a8a8a"],
              ),
              color: "#8f8f8f",
              fontSize: 25,
              lineHeight: "36px",
              padding: "24px 34px",
              boxSizing: "border-box",
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            <div style={{ opacity: tw(f, 2504, 2512, 1, 0, ease.linear) }}>
              Done - I've moved it to Thursday between 2 and 4pm.
              <br />
              You'll get a confirmation text shortly.
            </div>
          </div>
        ) : null}

        {/* capability pills / bento */}
        {f >= 2528 && fuse < 1
          ? PARTS.map((p, i) => {
              const born = tw(f, p.at, p.at + 8, 0, 1, ease.out);
              const drip: Rect = [
                960 - 90 + i * 22,
                300 + i * 92,
                180 - i * 28,
                96 - i * 8,
              ];
              const settle = tw(f, p.at + 4, 2560, 0, 1, ease.out);
              const a = mix(drip, p.pill, settle);
              const mid: Rect = [
                lerp(p.pill[0], p.box[0] + (p.box[2] - p.pill[2]) / 2, travel),
                lerp(p.pill[1], p.box[1] + (p.box[3] - 96) / 2, travel),
                p.pill[2],
                96,
              ];
              const r =
                square > 0 ? mix(mid, p.box, square) : travel > 0 ? mid : a;
              const outline = tw(f, 2540 + i, 2550 + i, 0, 1, ease.linear);
              return (
                <div
                  key={p.label}
                  style={{
                    position: "absolute",
                    left: r[0],
                    top: r[1],
                    width: r[2],
                    height: r[3],
                    borderRadius: lerp(48, 16, square),
                    background: interpolateColors(
                      outline,
                      [0, 1],
                      ["#7c7c7c", "#252525"],
                    ),
                    border: `2px solid rgba(86,86,86,${outline})`,
                    boxSizing: "border-box",
                    opacity: born * (1 - fuse),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    fontSize: 31,
                    lineHeight: "40px",
                    color: "#8f8f8f",
                    padding: "0 18px",
                    overflow: "hidden",
                  }}
                >
                  <span style={{ opacity: outline }}>{p.label}</span>
                </div>
              );
            })
          : null}

        {/* Speech Engine tile */}
        {f >= 2610 && f < 2744 ? (
          <>
            <div
              style={{
                position: "absolute",
                left: tile[0],
                top: tile[1],
                width: tile[2],
                height: tile[3],
                borderRadius: lerp(
                  26,
                  62,
                  tw(f, 2632, 2650, 0, 1, ease.linear),
                ),
                background: "linear-gradient(160deg, #2e2e2e 0%, #1c1c1c 100%)",
                border: "2px solid rgba(255,255,255,0.08)",
                boxSizing: "border-box",
                boxShadow: "0 30px 70px rgba(0,0,0,0.45)",
                opacity: fuse,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: tile[0] + tile[2] / 2 - 200,
                top: tile[1] + tile[3] + 30,
                width: 400,
                textAlign: "center",
                fontSize: 22,
                fontWeight: 500,
                color: "#f1f1f1",
                opacity: fade(f, 2640, 2650, 2722, 2734),
              }}
            >
              Speech Engine
            </div>
          </>
        ) : null}
        <Sphere
          x={sx}
          y={sy}
          r={sr * (f > 2738 ? tw(f, 2738, 2744, 1, 0, ease.linear) : 1)}
        />

        {/* wire + "Your agent" */}
        {f >= 2660 && f < 2740 ? (
          <div
            style={{
              position: "absolute",
              left: tile[0] + tile[2],
              top: 540,
              width: Math.max(
                0,
                (card[0] - tile[0] - tile[2]) *
                  tw(f, 2660, 2672, 0, 1, ease.out),
              ),
              height: 2,
              background: "rgba(255,255,255,0.22)",
            }}
          />
        ) : null}
        {f >= 2666 ? (
          <div
            style={{
              position: "absolute",
              left: card[0],
              top: card[1],
              width: card[2],
              height: card[3],
              borderRadius: lerp(lerp(26, 30 * cardK, cardOpen), 16, header),
              background: interpolateColors(
                f,
                [2666, 2736, 2748, 2760],
                ["#2a2a2a", "#2e2e2e", "#5c5c5c", "#ffffff"],
              ),
              border: `2px solid rgba(255,255,255,${lerp(0.09, 0, header)})`,
              boxSizing: "border-box",
              boxShadow: `0 30px 70px rgba(0,0,0,${lerp(0.4, 0.04, header)})`,
              opacity: tw(f, 2666, 2672, 0, 1, ease.linear),
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: lerp(
                  lerp(card[2] / 2 - 22, 26 * cardK, cardOpen),
                  28,
                  header,
                ),
                top: lerp(
                  lerp(card[3] / 2 - 22, 24 * cardK, cardOpen),
                  card[3] / 2 - 18,
                  header,
                ),
                display: "flex",
                alignItems: "center",
                gap: lerp(16 * cardK, 16, header),
                whiteSpace: "nowrap",
              }}
            >
              <AgentOrb
                size={lerp(lerp(44, 38 * cardK, cardOpen), 36, header)}
              />
              <span
                style={{
                  fontSize: lerp(22 * cardK, 23, header),
                  fontWeight: 500,
                  color: interpolateColors(
                    f,
                    [2748, 2760],
                    ["#f0f0f0", "#1b1b1b"],
                  ),
                  opacity: cardOpen,
                }}
              >
                Your agent
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: 22 * cardK,
                right: 22 * cardK,
                bottom: 22 * cardK,
                height: 62 * cardK,
                borderRadius: 16 * cardK,
                background: "#1d1d1d",
                border: "1.5px solid rgba(255,255,255,0.06)",
                boxSizing: "border-box",
                paddingLeft: 20 * cardK,
                display: "flex",
                alignItems: "center",
                fontSize: 17 * cardK,
                color: "#6a6a6a",
                opacity: cardOpen * (1 - tw(f, 2730, 2742, 0, 1, ease.linear)),
              }}
            >
              Type a message…
            </div>
          </div>
        ) : null}

        {/* the agent's layers stack up under its header */}
        {STACK.map((b) => {
          if (f < b.at) {
            return null;
          }
          const r = rectKeys(f, b.rects);
          return (
            <Interactive.Div
              key={b.label}
              name={b.label}
              style={{
                position: "absolute",
                left: r[0],
                top: r[1],
                width: r[2],
                height: r[3],
                borderRadius: 14,
                background: "#e9e7e2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 500,
                color: "#2b2b2b",
                opacity: tw(f, b.at, b.at + 7, 0, 1, ease.linear),
              }}
            >
              {b.label}
            </Interactive.Div>
          );
        })}
      </div>
    </>
  );
};

export const S47SpeechEngine = Interactive.create({
  Component: SpeechEngineInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
