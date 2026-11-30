import React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { ease, fade, keys, lerp, tw, typed } from "../lib/anim";
import { inter } from "../lib/fonts";
import { Grain } from "../lib/Grain";
import { Icon } from "../lib/icons";

export const S02_START = 60;
export const S02_DURATION = 132;

/* ----------------------------- gradient blob ----------------------------- */

const Lobe: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly color: string;
  readonly blur: number;
  readonly opacity?: number;
}> = ({ x, y, w, h, color, blur, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - h / 2,
      width: w,
      height: h,
      borderRadius: "50%",
      background: color,
      filter: `blur(${blur}px)`,
      opacity,
    }}
  />
);

/**
 * The orange "campaign" blob: a stack of blurred lobes that warms up (62-104),
 * swells (104-140), then squashes into a lens with violet tips behind the tool
 * chips (150-176) before fading under the collage.
 */
const Blob: React.FC = () => {
  const f = useCurrentFrame() + S02_START;
  const heat = keys(f, [62, 80, 104], [0, 0.32, 1]);
  const sx = keys(
    f,
    [62, 104, 140, 156, 168, 180],
    [0.84, 0.97, 1.08, 1.04, 0.9, 0.88],
    ease.soft,
  );
  const sy = keys(
    f,
    [62, 104, 140, 160, 170, 180],
    [0.78, 0.96, 1.16, 1.12, 0.62, 0.58],
    ease.soft,
  );
  const rot = keys(f, [62, 140, 166], [-11, -6, 0]) + Math.sin(f / 21) * 2;
  const lens = tw(f, 144, 162, 0, 1, ease.inOut);
  return (
    <div
      style={{
        position: "absolute",
        left: keys(f, [62, 140, 166], [985, 965, 930]),
        top: keys(f, [62, 140, 166], [565, 560, 560]),
        width: 0,
        height: 0,
        transform: `rotate(${rot}deg) scale(${sx}, ${sy})`,
        opacity: fade(f, 62, 78, 176, 187),
      }}
    >
      <Lobe
        x={0}
        y={20}
        w={1560}
        h={600}
        color="#fbd3b8"
        blur={120}
        opacity={0.95}
      />
      <Lobe
        x={-30 + Math.sin(f / 17) * 30}
        y={-20}
        w={1180}
        h={440}
        color="#f3713f"
        blur={85}
        opacity={lerp(0.45, 1, heat)}
      />
      <Lobe
        x={-200 + Math.cos(f / 19) * 40}
        y={-90}
        w={640}
        h={270}
        color="#ee5631"
        blur={75}
        opacity={heat}
      />
      <Lobe
        x={-250}
        y={175 + Math.sin(f / 13) * 14}
        w={800}
        h={230}
        color="#fcb65c"
        blur={85}
        opacity={lerp(0.5, 1, heat)}
      />
      <Lobe
        x={440 + Math.sin(f / 23) * 30}
        y={70}
        w={540}
        h={320}
        color="#935062"
        blur={85}
        opacity={lerp(0.25, 0.85, heat) * (1 - lens * 0.6)}
      />
      <Lobe
        x={-640}
        y={10}
        w={420}
        h={200}
        color="#9d8fe6"
        blur={60}
        opacity={lens * 0.9}
      />
      <Lobe
        x={650}
        y={30}
        w={380}
        h={210}
        color="#b59ae0"
        blur={70}
        opacity={lens * 0.7}
      />
    </div>
  );
};

/* ------------------------------ prompt cards ----------------------------- */

type Card = {
  readonly lines: readonly [string, string];
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly k: number;
  readonly drift: readonly [number, number];
  readonly appear: number;
  readonly exit: number;
};

// Centre positions are the card's resting place at frame 124 of the reference.
const CARDS: Card[] = [
  {
    lines: ["Build a full ad campaign for our", "new flavor drop"],
    cx: 1672,
    cy: 400,
    w: 388,
    k: 0.45,
    drift: [2, -22],
    appear: 82,
    exit: 123,
  },
  {
    lines: ["Find an iconic voice for our", "sparkling water rebrand"],
    cx: 1266,
    cy: 158,
    w: 544,
    k: 0.625,
    drift: [-40, -44],
    appear: 85,
    exit: 126,
  },
  {
    lines: [
      "Create a lo-fi background track",
      "for our sparkling water podcast",
    ],
    cx: 471,
    cy: 250,
    w: 614,
    k: 0.65,
    drift: [-63, 38],
    appear: 88,
    exit: 130,
  },
  {
    lines: [
      "Create a behind-the-scenes style",
      "video for our sparkling water brand",
    ],
    cx: 122,
    cy: 686,
    w: 665,
    k: 0.8,
    drift: [-12, 26],
    appear: 92,
    exit: 134,
  },
  {
    lines: [
      "Turn our annual sustainability",
      "report into a narrated audio series",
    ],
    cx: 1220,
    cy: 880,
    w: 900,
    k: 1,
    drift: [62, 30],
    appear: 96,
    exit: 138,
  },
];

const PromptCard: React.FC<{ readonly card: Card }> = ({ card }) => {
  const f = useCurrentFrame() + S02_START;
  const { lines, cx, cy, w, k, drift, appear, exit } = card;
  if (f < appear || f > exit + 7) {
    return null;
  }
  const settle = tw(f, appear, 132, 0, 1, ease.soft);
  const x = cx + drift[0] * 2 * (settle - 1);
  const y = cy + drift[1] * 2 * (settle - 1);
  const pop = tw(f, appear, appear + 7, 0, 1, ease.out);
  const out = tw(f, exit, exit + 6, 0, 1, ease.inOut);
  const total = lines[0].length + lines[1].length;
  const n = typed(f, appear + 1, 4.4, total);
  const l1 = lines[0].slice(0, n);
  const l2 = lines[1].slice(0, Math.max(0, n - lines[0].length));
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - (160 * k) / 2,
        width: w,
        height: 160 * k,
        opacity: pop * (1 - out),
        filter: `blur(${(1 - pop) * 14 + out * 8}px)`,
        transform: `scale(${lerp(0.86, 1, pop) * lerp(1, 0.55, out) * lerp(0.95, 1.03, settle)})`,
      }}
    >
      <div
        style={{
          width: w / k,
          height: 160,
          transform: `scale(${k})`,
          transformOrigin: "0 0",
          borderRadius: 32,
          background: "rgba(255,255,255,0.93)",
          boxShadow: "0 6px 30px rgba(160,70,30,0.10)",
          display: "flex",
          alignItems: "center",
          padding: "0 28px 0 54px",
          boxSizing: "border-box",
          fontFamily: inter,
          fontSize: 39,
          lineHeight: "46px",
          color: "#2c2c2e",
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ flex: 1, height: 92 }}>
          <div>{l1}</div>
          <div>{l2}</div>
        </div>
        <Icon
          name="clip"
          size={34}
          color="#6f747b"
          stroke={1.9}
          style={{ marginRight: 30 }}
        />
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: 38,
            background: "#8d939b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="up" size={36} color="#fff" stroke={2.2} />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------- tool chips ----------------------------- */

type Chip = {
  readonly icon: string;
  readonly label: string;
  readonly x: number;
  readonly w: number;
  readonly row: 0 | 1;
  /** Where the bare icon tile sits after its prompt card collapses into it. */
  readonly from?: {
    readonly x: number;
    readonly y: number;
    readonly size: number;
    readonly at: number;
  };
  readonly order: number;
};

const ROW_Y = [438, 550];
const CHIP_H = 92;

const CHIPS: Chip[] = [
  {
    icon: "sound",
    label: "Sound Effects",
    x: 374,
    w: 378,
    row: 0,
    from: { x: 1156, y: 182, size: 96, at: 129 },
    order: 0,
  },
  { icon: "image", label: "Image & Video", x: 770, w: 384, row: 0, order: 2 },
  {
    icon: "tts",
    label: "Text to Speech",
    x: 1172,
    w: 386,
    row: 0,
    from: { x: 310, y: 746, size: 118, at: 137 },
    order: 5,
  },
  {
    icon: "isolator",
    label: "Voice Isolator",
    x: 298,
    w: 358,
    row: 1,
    order: 1,
  },
  {
    icon: "template",
    label: "Templates",
    x: 674,
    w: 302,
    row: 1,
    from: { x: 1664, y: 302, size: 96, at: 126 },
    order: 3,
  },
  {
    icon: "users",
    label: "Voice Changer",
    x: 994,
    w: 394,
    row: 1,
    from: { x: 490, y: 310, size: 98, at: 133 },
    order: 4,
  },
  {
    icon: "music",
    label: "Music",
    x: 1406,
    w: 224,
    row: 1,
    from: { x: 1340, y: 820, size: 100, at: 141 },
    order: 6,
  },
];

const ToolChip: React.FC<{ readonly chip: Chip }> = ({ chip }) => {
  const f = useCurrentFrame() + S02_START;
  const { icon, label, x, w, row, from, order } = chip;
  const born = from ? from.at : 156;
  if (f < born) {
    return null;
  }
  const move = keys(f, [148, 154, 159], [0, 0.1, 1], ease.inOut);
  const open = tw(f, 156 + order * 0.7, 165 + order * 0.7, 0, 1, ease.out);
  const targetY = ROW_Y[row];
  const size = from ? lerp(from.size, CHIP_H, move) : CHIP_H;
  const width = lerp(size, w, open);
  const left = from ? lerp(from.x - from.size / 2, x, move) : x;
  const top = from ? lerp(from.y - from.size / 2, targetY, move) : targetY;
  const pop = tw(f, born, born + 7, 0, 1, ease.out);
  // Chips dissolve left to right as the collage sweeps in over them.
  const out = tw(
    f,
    176 + (x / 1920) * 8,
    186 + (x / 1920) * 8,
    0,
    1,
    ease.linear,
  );
  // Slow push-in on the settled layout.
  const push = tw(f, 164, 186, 1, 1.035, ease.linear);
  return (
    <div
      style={{
        position: "absolute",
        left: 960 + (left - 960) * push,
        top: 540 + (top - 540) * push,
        width: width * push,
        height: size * push,
        borderRadius: 24 * (size / CHIP_H),
        background: `rgba(${Math.round(lerp(255, 250, out))},${Math.round(lerp(255, 208, out))},${Math.round(lerp(255, 160, out))},${lerp(0.95, 0.5, out)})`,
        boxShadow: "0 4px 18px rgba(150,60,30,0.08)",
        opacity: pop * (1 - out),
        transform: `scale(${lerp(0.6, 1, pop)})`,
        filter: `blur(${(1 - pop) * 8}px)`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        fontFamily: inter,
        fontSize: 37 * push,
        fontWeight: 500,
        color: "#2a2a2c",
        whiteSpace: "nowrap",
      }}
    >
      <Icon
        name={icon}
        size={42 * (size / CHIP_H) * push}
        color="#2a2a2c"
        stroke={1.6}
        style={{
          marginLeft:
            ((size - 42 * (size / CHIP_H)) / 2) * lerp(1, 0.96, open) * push,
        }}
      />
      <span
        style={{
          marginLeft: 18 * push,
          opacity: tw(f, 157 + order, 165 + order, 0, 1, ease.linear),
        }}
      >
        {label}
      </span>
    </div>
  );
};

/* --------------------------------- scene --------------------------------- */

const MINI = ["image", "sound", "music", "tts"];

const PromptBlobInner: React.FC = () => {
  const f = useCurrentFrame() + S02_START;
  return (
    <>
      <AbsoluteFill
        style={{
          backgroundColor: "#f7f9fd",
          opacity: tw(f, 60, 72, 0, 1, ease.linear),
        }}
      />
      <Blob />
      <Grain opacity={0.22} blend="soft-light" />

      <Interactive.Div
        name="Prompt"
        style={{
          position: "absolute",
          left: 0,
          top: 470,
          width: 2006,
          textAlign: "center",
          fontFamily: inter,
          fontSize: 51,
          lineHeight: "72px",
          color: "white",
          transformOrigin: "1003px 72px",
          opacity: interpolate(f, [64, 73, 148, 158], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(
            f,
            [66, 104, 124, 140, 158],
            [0.98, 1.025, 1.08, 1.09, 1.1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      >
        <div>I want to build a campaign for</div>
        <div>
          my sparkling water ad brand{" "}
          <span
            style={{
              display: "inline-block",
              background: "rgba(255,255,255,0.9)",
              color: "#4a3b36",
              borderRadius: 13,
              padding: "0 12px",
              lineHeight: "56px",
              fontSize: 45,
            }}
          >
            @Core
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 1256,
            top: 152,
            display: "flex",
            gap: 8,
            opacity: fade(f, 66, 74, 96, 108),
            filter: `blur(${tw(f, 96, 108, 0, 5, ease.linear)}px)`,
          }}
        >
          {MINI.map((name) => (
            <div
              key={name}
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: "rgba(255,255,255,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name={name} size={20} color="#fff" stroke={2} />
            </div>
          ))}
        </div>
      </Interactive.Div>

      {CARDS.map((card) => (
        <PromptCard key={card.lines[0]} card={card} />
      ))}
      {CHIPS.map((chip) => (
        <ToolChip key={chip.label} chip={chip} />
      ))}
    </>
  );
};

export const S02PromptBlob = Interactive.create({
  Component: PromptBlobInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
