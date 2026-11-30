import React from "react";
import {
  Img,
  Interactive,
  interpolateColors,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ease, keys, lerp, tw } from "../lib/anim";
import { inter } from "../lib/fonts";
import { Icon } from "../lib/icons";

export const S21_START = 1129;
export const S21_DURATION = 86;

/**
 * "Script + Avatar -> Create". Chip positions are in a 1x layout around the frame
 * centre; one slow pull-back (measured: 100% -> 72.5%) scales the whole board.
 */
const ScriptAvatarInner: React.FC = () => {
  const f = useCurrentFrame() + S21_START;
  const S = keys(
    f,
    [1129, 1141, 1150, 1162, 1171, 1180, 1192, 1201],
    [1, 0.972, 0.915, 0.887, 0.8, 0.758, 0.73, 0.726],
  );
  const at = (x: number, y: number) => ({
    left: 960 + x * S,
    top: 537 + y * S,
  });
  // Script chip: drifts, then steps aside for the Avatar chip; finally tucks under the portrait.
  const scriptX = keys(
    f,
    [1129, 1138, 1141, 1144, 1150, 1156, 1201, 1207, 1213],
    [-4, -24, -81, -200, -250, -258, -258, -205, -150],
  );
  const avatarX = keys(
    f,
    [1143, 1147, 1150, 1156],
    [395, 310, 288, 282],
    ease.soft,
  );
  const avatarIn = tw(f, 1142, 1146, 0, 1, ease.linear);
  // The portrait drops into the Avatar chip and takes it over.
  const drop = tw(f, 1146, 1161, 0, 1, ease.inOut);
  const fill = tw(f, 1158, 1165, 0, 1, ease.out);
  const merge = tw(f, 1201, 1215, 0, 1, ease.inOut);
  const photoW = lerp(250, 500, fill);
  const photoH = lerp(262, 288, fill);
  const photoX = lerp(lerp(700, 282, drop), 0, merge);
  const photoY = lerp(330, 0, drop);
  const create = tw(f, 1163, 1169, 0, 1, ease.out);
  const press = tw(f, 1187, 1197, 0, 1, ease.linear);
  const chip: React.CSSProperties = {
    position: "absolute",
    height: 288 * S,
    borderRadius: 52 * S,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 18 * S,
    fontFamily: inter,
    fontSize: 49 * S,
    translate: "-50% -50%",
  };
  return (
    <>
      <div
        style={{
          ...chip,
          ...at(scriptX, 0),
          width: 496 * S,
          color: "#111",
          opacity: 1 - tw(f, 1207, 1214, 0, 1, ease.linear),
        }}
      >
        <Icon name="script" size={84 * S} color="#111" stroke={1.9} />
        Script
      </div>
      {f >= 1142 && fill < 1 ? (
        <div
          style={{
            ...chip,
            ...at(avatarX, 0),
            width: 496 * S,
            color: "#7a4b47",
            opacity: avatarIn * (1 - fill),
          }}
        >
          <Icon name="avatar" size={72 * S} color="#7a4b47" stroke={1.9} />
          Avatar
        </div>
      ) : null}
      {f >= 1146 ? (
        <div
          style={{
            position: "absolute",
            ...at(photoX, photoY),
            width: photoW * S,
            height: photoH * S,
            translate: "-50% -50%",
            borderRadius: lerp(14, 52, fill) * S,
            overflow: "hidden",
            background: "#f3f1f0",
            opacity: tw(f, 1146, 1150, 0, 1, ease.linear),
            boxShadow: `0 0 ${90 * S}px rgba(255,170,170,${0.55 * fill * (1 - tw(f, 1168, 1180, 0, 1, ease.linear))})`,
          }}
        >
          <Img
            src={staticFile("tex/avatar-man.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ) : null}
      {f >= 1163 && press < 1 ? (
        <Interactive.Div
          name="Create button"
          style={{
            position: "absolute",
            ...at(0, lerp(250, 205, create)),
            width: 236 * S,
            height: 122 * S,
            translate: "-50% -50%",
            borderRadius: 30 * S,
            background: interpolateColors(
              press,
              [0, 0.5],
              ["#000000", "#f0a7a7"],
            ),
            color: "#fff",
            fontFamily: inter,
            fontSize: 41 * S,
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: create * (1 - tw(press, 0.4, 1, 0, 1, ease.linear)),
            scale: lerp(0.7, 1, create),
          }}
        >
          Create
        </Interactive.Div>
      ) : null}
    </>
  );
};

export const S21ScriptAvatar = Interactive.create({
  Component: ScriptAvatarInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
