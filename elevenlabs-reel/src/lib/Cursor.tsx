import React from "react";

/** macOS arrow pointer. `x`,`y` is the tip. */
export const Cursor: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly fill?: string;
  readonly stroke?: string;
  readonly opacity?: number;
}> = ({ x, y, size = 28, fill = "#111", stroke = "#fff", opacity = 1 }) => (
  <svg
    width={size}
    height={size * 1.45}
    viewBox="0 0 20 29"
    style={{
      position: "absolute",
      left: x - size * 0.1,
      top: y - size * 0.06,
      opacity,
      overflow: "visible",
    }}
  >
    <path
      d="M2 1.5v21.2l5.2-4.9 3.5 8.3 3.4-1.5-3.5-8.1h7.3z"
      fill={fill}
      stroke={stroke}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  </svg>
);

/** Text caret. */
export const Caret: React.FC<{
  readonly frame: number;
  readonly height: number;
  readonly color?: string;
}> = ({ frame, height, color = "#111" }) => (
  <span
    style={{
      display: "inline-block",
      width: Math.max(1.5, height * 0.06),
      height,
      background: color,
      marginLeft: height * 0.08,
      verticalAlign: "text-bottom",
      opacity: Math.floor(frame / 15) % 2 === 0 ? 1 : 0.15,
    }}
  />
);
