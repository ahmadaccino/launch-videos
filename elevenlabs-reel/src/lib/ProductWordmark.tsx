import React from "react";
import { interpolateColors } from "remotion";
import { keys } from "./anim";
import { inter } from "./fonts";
import { ELEVEN, GLYPHS, WORDMARK_H } from "./Wordmark";

// Measured travel of the bars in the reference (ElevenCreative, frames 284-312),
// normalised: a slow wind-up, one whip across the word, a long settle.
const TRAVEL_T = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 24,
  26,
];
const TRAVEL_P = [
  0, 0.004, 0.009, 0.013, 0.026, 0.039, 0.057, 0.079, 0.114, 0.166, 0.262,
  0.507, 0.69, 0.777, 0.83, 0.869, 0.9, 0.921, 0.939, 0.965, 0.983, 0.996, 1,
];

/**
 * "II" + "Eleven" + a product name.
 * The two bars start centred, whip left and uncover "Eleven" behind them, while
 * the product name wipes on in a pale tint and then snaps to ink.
 *
 * `t` is frames since the bars sit centred at full size.
 */
export const ProductWordmark: React.FC<{
  readonly t: number;
  readonly product: string;
  /** Left edge of the final lockup. */
  readonly x0: number;
  /** Top of the bars. */
  readonly y0: number;
  /** Bar height. */
  readonly capH: number;
  /** Centre the bars start from. */
  readonly startCx?: number;
  readonly ink?: string;
  readonly tint?: string;
  readonly productInk?: string;
  readonly fontSize?: number;
  readonly letterSpacing?: string;
  readonly gap?: number;
  readonly id: string;
  /** Second, lighter word after the product (e.g. "Architect"). */
  readonly suffix?: string;
  readonly suffixInk?: string;
  /** Override for the bars while they hand over from the previous scene. */
  readonly barFill?: string;
  readonly barOpacity?: number;
  /** Scale of the bars (defaults to 1 once `t` >= 0). */
  readonly barScale?: number;
  /** Extra space between the two bars, for hand-overs that bring them together. */
  readonly barSpread?: number;
}> = ({
  t,
  product,
  x0,
  y0,
  capH,
  startCx = 960,
  ink = "#000",
  tint = "#f5d89e",
  productInk = "#0d090b",
  fontSize,
  letterSpacing = "-0.035em",
  gap,
  id,
  suffix,
  suffixInk = "#8b8fa8",
  barFill,
  barOpacity = 1,
  barScale = 1,
  barSpread = 0,
}) => {
  const k = capH / WORDMARK_H;
  const barW = GLYPHS.bar1.w * k;
  const barGap = GLYPHS.bar2.x * k;
  const p = keys(t, TRAVEL_T, TRAVEL_P);
  const startX = startCx - (barGap + barW) / 2;
  const bar1 = startX + (x0 - startX) * p;
  const elevenRight = x0 + (GLYPHS.n.x + GLYPHS.n.w) * k;
  const size = fontSize ?? capH * 1.347;
  const textX = elevenRight + (gap ?? capH * 0.2);
  const edge = keys(
    t,
    [6, 18],
    [
      textX - 10,
      textX +
        size * (product.length + (suffix ? suffix.length + 1 : 0)) * 0.75 +
        160,
    ],
  );
  const color = interpolateColors(t, [19, 26], [tint, productInk]);
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={bar1 + barGap + barW} y={0} width={1920} height={1080} />
        </clipPath>
        <linearGradient
          id={`${id}-wipe`}
          gradientUnits="userSpaceOnUse"
          x1={edge - 150}
          x2={edge}
          y1={0}
          y2={0}
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask
          id={`${id}-mask`}
          maskUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={1920}
          height={1080}
        >
          <rect
            x={0}
            y={0}
            width={1920}
            height={1080}
            fill={`url(#${id}-wipe)`}
          />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        {ELEVEN.slice(2).map((g) => (
          <path
            key={g}
            d={GLYPHS[g].d}
            fill={ink}
            fillRule="evenodd"
            transform={`translate(${x0} ${y0}) scale(${k})`}
          />
        ))}
      </g>
      {[-1, 1].map((side) => (
        <rect
          key={side}
          x={
            bar1 +
            (barGap + barW) / 2 +
            side * (barGap / 2 + barSpread / 2) -
            (barW * barScale) / 2
          }
          y={y0 + capH / 2 - (capH * barScale) / 2}
          width={barW * barScale}
          height={capH * barScale}
          fill={barFill ?? ink}
          opacity={barOpacity}
        />
      ))}
      <text
        x={textX}
        y={y0 + capH - 0.5}
        fontFamily={inter}
        fontSize={size}
        fontWeight={400}
        letterSpacing={letterSpacing}
        mask={`url(#${id}-mask)`}
      >
        <tspan fill={color}>{product}</tspan>
        {suffix ? (
          <tspan fill={suffixInk} dx={size * 0.2}>
            {suffix}
          </tspan>
        ) : null}
      </text>
    </svg>
  );
};
