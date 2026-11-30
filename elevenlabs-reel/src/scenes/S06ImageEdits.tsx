import React from "react";
import {
  AbsoluteFill,
  Img,
  Interactive,
  interpolateColors,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ease, keys, tw, typed } from "../lib/anim";
import { Caret, Cursor } from "../lib/Cursor";
import { inter } from "../lib/fonts";
import { Icon } from "../lib/icons";

export const S06_START = 325;
export const S06_DURATION = 47;
export const S07_START = 372;
export const S07_DURATION = 39;

/** The image-editor prompt field (drawn at the size it has in a 1700px-wide image). */
const PromptBox: React.FC<{
  readonly text: string;
  readonly frame: number;
  readonly style: React.CSSProperties;
  readonly k?: number;
}> = ({ text, frame, style, k = 1 }) => (
  <div
    style={{
      position: "absolute",
      background: "#fff",
      borderRadius: 24 * k,
      boxShadow: `0 ${6 * k}px ${30 * k}px rgba(40,20,10,0.16)`,
      fontFamily: inter,
      color: "#1a1a1a",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 30 * k,
        top: 24 * k,
        fontSize: 22.3 * k,
        whiteSpace: "nowrap",
      }}
    >
      {text}
      <Caret frame={frame} height={24 * k} />
    </div>
    <div
      style={{
        position: "absolute",
        left: 32 * k,
        bottom: 22 * k,
        display: "flex",
        alignItems: "center",
        gap: 8 * k,
        fontSize: 20.6 * k,
        color: "#6d6d6d",
      }}
    >
      <Icon name="clip" size={20 * k} color="#6d6d6d" stroke={1.9} />
      Attach Image
    </div>
    <div
      style={{
        position: "absolute",
        right: 13 * k,
        bottom: 11 * k,
        width: 47 * k,
        height: 47 * k,
        borderRadius: "50%",
        background: "#0b0b0b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon name="up" size={24 * k} color="#fff" stroke={2.2} />
    </div>
  </div>
);

/* ------------------------- "Place a cream parasol" ------------------------ */

// Camera on the editor, tracked from the reference: a push-in from 98% to 136%.
const CAM_F = [
  325, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 339,
  340, 341, 342, 343, 344, 345, 346, 347,
];
const CAM_X = [
  130, 124, 115, 103, 88, 68, 39, 11, -20, -52, -82, -106, -125, -142, -154,
  -164, -172, -178, -182, -187, -189, -191, -192,
];
const CAM_Y = [
  166, 162, 155, 146, 135, 121, 99, 79, 55, 32, 10, -8, -21, -34, -43, -50, -56,
  -60, -64, -67, -69, -70, -71,
];
const CAM_S = [
  0.984, 0.99, 1.001, 1.015, 1.033, 1.056, 1.09, 1.124, 1.161, 1.199, 1.234,
  1.263, 1.285, 1.305, 1.32, 1.331, 1.341, 1.348, 1.353, 1.358, 1.361, 1.363,
  1.364,
];

const NEW_PROMPT = "Place a cream parasol in woman's hands";

const ParasolEditInner: React.FC = () => {
  const f = useCurrentFrame() + S06_START;
  const x = keys(f, CAM_F, CAM_X);
  const y = keys(f, CAM_F, CAM_Y);
  const s = keys(f, CAM_F, CAM_S);
  const text =
    f < 330
      ? "Change woman's dress to a vibrant yellow"
      : NEW_PROMPT.slice(0, typed(f, 331, 1.55, NEW_PROMPT.length));
  const swap = tw(f, 362, 367, 0, 1, ease.inOut);
  const cam: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    width: 1700,
    height: 754,
    transformOrigin: "0 0",
    transform: `translate(${x - 110}px, ${y - 62}px) scale(${s})`,
  };
  return (
    <>
      <AbsoluteFill
        style={{
          backgroundColor: interpolateColors(
            f,
            [361, 366],
            ["#f0f4f5", "#ffffff"],
          ),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 62,
          width: 1700,
          height: 962,
          background: "#fdfcfd",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 62,
          width: 1698,
          height: 888,
          overflow: "hidden",
        }}
      >
        <div style={cam}>
          <Img
            src={staticFile("tex/woman-wide.jpg")}
            style={{
              width: 1700,
              height: 754,
              borderRadius: tw(f, 326, 334, 30, 0, ease.linear),
            }}
          />
        </div>
        <Img
          src={staticFile("tex/woman-parasol.jpg")}
          style={{
            position: "absolute",
            left: 6,
            top: 0,
            width: 1700,
            height: 886,
            opacity: swap,
            filter: `blur(${(1 - swap) * 10}px)`,
          }}
        />
        <div style={cam}>
          <PromptBox
            text={text}
            frame={f}
            style={{ left: 487, top: 547, width: 732, height: 180 }}
          />
        </div>
      </div>
    </>
  );
};

export const S06ParasolEdit = Interactive.create({
  Component: ParasolEditInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ----------------------- "Lift the car into a sky" ----------------------- */

const CAR_PROMPT = "Lift the car into a sky full of clouds";
// Radius of the cloud reveal, measured from the reference.
const WIPE_F = [
  390, 391, 393, 394, 395, 396, 397, 398, 399, 400, 401, 402, 403, 404, 405,
  406, 407,
];
const WIPE_R = [
  0, 390, 496, 549, 597, 650, 709, 732, 745, 757, 788, 825, 880, 960, 1030,
  1090, 1160,
];

const CarEditInner: React.FC = () => {
  const f = useCurrentFrame() + S07_START;
  const r = keys(f, WIPE_F, WIPE_R);
  const n = Math.min(CAR_PROMPT.length, Math.floor(15.4 + (f - 372) * 1.2));
  const mask = `radial-gradient(circle at 882px 667px, #000 ${Math.max(0, r - 70)}px, transparent ${r}px)`;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 82,
          top: 148,
          width: 1760,
          height: 778,
          borderRadius: 30,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("tex/car-flowers.jpg")}
          style={{ position: "absolute", width: 1760, height: 778 }}
        />
        {r > 0 ? (
          <Img
            src={staticFile("tex/car-clouds.jpg")}
            style={{
              position: "absolute",
              width: 1760,
              height: 778,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        ) : null}
      </div>
      <PromptBox
        text={CAR_PROMPT.slice(0, n)}
        frame={f}
        k={1.035}
        style={{ left: 585, top: 715, width: 756, height: 184 }}
      />
      <Cursor x={918} y={816} size={22} />
    </>
  );
};

export const S07CarEdit = Interactive.create({
  Component: CarEditInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
