import React from "react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { inter } from "./fonts";

/**
 * A stretch of the original reel, used for the passages that are live footage or
 * screen recordings rather than motion graphics. Always labelled on screen.
 */
export const ReferencePlate: React.FC<{
  readonly start: number;
  readonly duration: number;
  readonly label?: boolean;
}> = ({ start, duration, label = true }) => (
  <Sequence
    from={start}
    durationInFrames={duration}
    name={`Reference ${start}-${start + duration}`}
  >
    <Video src={staticFile("reference.mp4")} trimBefore={start} muted />
    {label ? (
      <AbsoluteFill>
        <div
          style={{
            position: "absolute",
            right: 28,
            bottom: 24,
            fontFamily: inter,
            fontSize: 20,
            letterSpacing: "0.08em",
            color: "#fff",
            background: "rgba(0,0,0,0.55)",
            padding: "6px 12px",
            borderRadius: 8,
          }}
        >
          ORIGINAL FOOTAGE
        </div>
      </AbsoluteFill>
    ) : null}
  </Sequence>
);
