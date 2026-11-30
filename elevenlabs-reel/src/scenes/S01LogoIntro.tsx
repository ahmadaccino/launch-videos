import React from "react";
import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { keys, tw, ease } from "../lib/anim";
import { GLYPHS, type GlyphId } from "../lib/Wordmark";

export const S01_START = 0;
export const S01_DURATION = 68;

// Final wordmark box in the reference: x 760-1159, y 513-564.
const K = 400 / 694;
const X0 = 760;
const Y0 = 513;
const CY = 538.5;
const BAR_W = 18.413 * K;
const BAR_H = 88.5124 * K;

const LEFT: GlyphId[] = ["E", "l", "e1", "v", "e2"];
const RIGHT: { id: GlyphId; at: number }[] = [
  { id: "n", at: 28 },
  { id: "a", at: 29 },
  { id: "b", at: 29 },
  { id: "s", at: 31 },
];

/**
 * 0-22   the mark settles from 152% to 100% while the bars start to part
 * 22-27  bars fly apart: the left one to the start of the word, the right one
 *        becomes the stem of the "L"
 * 26-32  letters appear behind the travelling bars, a second bar splits off
 * 57-66  blur out into the prompt scene
 */
const LogoIntroInner: React.FC<{ readonly hold?: boolean }> = ({
  hold = false,
}) => {
  const f = useCurrentFrame() + S01_START;

  // Measured per frame from the reference.
  const s = keys(
    f,
    [0, 4, 8, 12, 16, 18, 20, 22, 24],
    [1.53, 1.31, 1.19, 1.12, 1.06, 1.04, 1.02, 1, 1],
  );
  const b1 = keys(
    f,
    [
      0, 4, 8, 12, 16, 18, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34,
      40,
    ],
    [
      943, 945, 946.5, 947, 943, 938.5, 931.5, 918.5, 909.5, 892.5, 881, 830.5,
      790, 779.5, 773.5, 770.5, 768.5, 767.5, 766, 765.3,
    ],
  );
  const b2 = keys(
    f,
    [0, 4, 8, 12, 16, 18, 20, 22, 23, 24, 25, 26, 28, 30, 32, 34],
    [
      975.5, 973, 972.5, 971, 973.5, 976, 980.5, 987.5, 992.5, 1002.5, 1008.5,
      1012.5, 1015.3, 1016.3, 1017.3, 1018,
    ],
  );
  const split = keys(f, [27, 28, 32], [0, 18, 36.5788 * K]);
  // Letters left of centre ride the same stretch as the left bar.
  const q = (960 - (b1 - BAR_W / 2)) / 200;
  const footW = keys(
    f,
    [26, 27, 28, 29, 30, 31, 34, 40],
    [10.6, 17, 21, 24, 25, 27, 29, 30.6],
  );

  const bar = (cx: number, key: string) => (
    <rect
      key={key}
      x={cx - (BAR_W * s) / 2}
      y={CY - (BAR_H * s) / 2}
      width={BAR_W * s}
      height={BAR_H * s}
      fill="#000"
    />
  );

  return (
    <Interactive.Div
      name="Wordmark"
      style={{
        position: "absolute",
        inset: 0,
        opacity: hold
          ? 1
          : interpolate(f, [57, 66], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
        filter: hold
          ? undefined
          : `blur(${tw(f, 57, 66, 0, 7, ease.linear)}px)`,
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <clipPath id="s01-foot">
            <rect x={GLYPHS.L.x} y={0} width={footW / K} height={90} />
          </clipPath>
        </defs>
        {LEFT.map((id, i) => {
          const g = GLYPHS[id];
          const xFinal = X0 + g.x * K;
          const x = 960 - (960 - xFinal) * q;
          return (
            <path
              key={id}
              d={g.d}
              fill="#000"
              fillRule="evenodd"
              opacity={tw(
                f,
                25.4 + (i > 2 ? 0.5 : 0),
                26.4 + (i > 2 ? 0.5 : 0),
                0,
                1,
                ease.linear,
              )}
              transform={`translate(${x - g.x * K} ${Y0}) scale(${K})`}
            />
          );
        })}
        {RIGHT.map(({ id, at }) => (
          <path
            key={id}
            d={GLYPHS[id].d}
            fill="#000"
            fillRule="evenodd"
            opacity={tw(f, at, at + 1, 0, 1, ease.linear)}
            transform={`translate(${X0 + tw(f, at, at + 4, 6, 0)} ${Y0}) scale(${K})`}
          />
        ))}
        {f >= 26 ? (
          <path
            d={GLYPHS.L.d}
            fill="#000"
            clipPath="url(#s01-foot)"
            transform={`translate(${X0 + (b2 - 1018)} ${Y0}) scale(${K})`}
          />
        ) : null}
        {bar(b1, "b1")}
        {f < 26 ? bar(b2, "b2") : null}
        {f >= 27.5 ? bar(b1 + split, "b2n") : null}
      </svg>
    </Interactive.Div>
  );
};

export const S01LogoIntro = Interactive.create({
  Component: LogoIntroInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    hold: {
      type: "boolean",
      default: false,
      description: "Hold the wordmark (outro) instead of blurring out",
    },
  },
});
