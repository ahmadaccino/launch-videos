import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * Film grain. The reference has visible, animated grain on every gradient plate;
 * a new turbulence seed per frame reproduces the shimmer.
 */
export const Grain: React.FC<{
  readonly opacity?: number;
  readonly blend?: React.CSSProperties["mixBlendMode"];
  readonly frequency?: number;
  readonly hold?: number;
}> = ({ opacity = 0.18, blend = "overlay", frequency = 0.8, hold = 1 }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / hold) % 97;
  const id = `grain-${seed}-${Math.round(frequency * 100)}`;
  return (
    <AbsoluteFill
      style={{ mixBlendMode: blend, opacity, pointerEvents: "none" }}
    >
      <svg width="100%" height="100%">
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={frequency}
            numOctaves={2}
            seed={seed}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};
