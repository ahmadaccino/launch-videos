import React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import collage from "../data/collage.json";
import { ease, tw } from "../lib/anim";
import { inter } from "../lib/fonts";
import { Grain } from "../lib/Grain";
import { TrackedCard, trackAt, type TrackFile } from "../lib/Tracked";

export const S04_START = 180;
export const S04_DURATION = 96;

const data = collage as TrackFile;

/** The grey "CORE" label swatch that rides along with the black-and-white bottle. */
const Label: React.FC<{ readonly f: number }> = ({ f }) => {
  const [x, y, s] = trackAt(data, "bottle-bw", f);
  const p = tw(f, 194, 200, 0, 1, ease.out);
  if (f < 194 || f > 226) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x + 106 * s,
        top: y + 214 * s,
        width: 266 * s,
        height: 336 * s,
        borderRadius: 14 * s,
        background: "#b9b9b8",
        opacity: p,
        transform: `scale(${0.85 + 0.15 * p})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 92 * s,
          height: 266 * s,
          borderRadius: 18 * s,
          background: "#a3a3a2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 52 * s,
            color: "#f4f4f4",
            rotate: "-90deg",
            whiteSpace: "nowrap",
            letterSpacing: "-0.02em",
          }}
        >
          CORE®
        </div>
      </div>
    </div>
  );
};

/**
 * Brand-asset collage. Every card rides a motion track taken from the reference:
 * 184-228 lateral drift, 228-247 a diagonal whip, 247-272 a pull-back that
 * collapses the board into the two bars of the mark.
 */
const CollageInner: React.FC = () => {
  const f = useCurrentFrame() + S04_START;
  const card = (
    name: string,
    props: Omit<
      React.ComponentProps<typeof TrackedCard>,
      "data" | "name" | "f"
    >,
  ) => <TrackedCard data={data} name={name} f={f} {...props} />;
  return (
    <>
      <AbsoluteFill
        style={{
          backgroundColor: interpolateColors(
            f,
            [212, 232],
            ["#f7f9fd", "#f1f3f5"],
          ),
          opacity: tw(f, 180, 188, 0, 1, ease.linear),
        }}
      />
      {card("core-bubbles", {
        appear: [182, 189],
        resolve: [196, 206],
        gradient: "warm",
        exit: [228, 232],
      })}
      {card("bottle-bw", {
        appear: [186, 192],
        resolve: [189, 197],
        gradient: "cream",
      })}
      <Label f={f} />
      {card("teal-bottle", {
        appear: [193, 199],
        resolve: [202, 211],
        gradient: "sunset",
        exit: [229, 233],
      })}
      {card("hand-bottle", {
        appear: [203, 209],
        resolve: [217, 224],
        gradient: "cream",
        exit: [229, 233],
      })}
      {card("phone-hand", { appear: [229, 232], exit: [236, 240] })}
      {card("shelf-bottle", {
        appear: [229, 232],
        radius: 6,
        exit: [240, 245],
      })}
      {card("bubbles-sq", {
        appear: [230, 234],
        resolve: [230, 236],
        gradient: "cream",
        exit: [245, 250],
      })}
      {card("billboard", {
        appear: [232, 237],
        resolve: [233, 239],
        exit: [253, 258],
      })}
      {card("pool-bottle", {
        appear: [230, 234],
        resolve: [231, 237],
        gradient: "sunset",
        exit: [247, 252],
      })}
      {/* The last tiles fall into the centre, where the two bars of the mark take over. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "955px 565px",
          transform: `scale(${tw(f, 258, 273, 1, 0.1, ease.in)})`,
        }}
      >
        {card("poster", { appear: [238, 243], radius: 8, exit: [257, 262] })}
        {card("tablet", { appear: [246, 250], radius: 10, exit: [266, 272] })}
        {card("ice", {
          appear: [241, 245],
          resolve: [240, 244],
          gradient: "cream",
          exit: [260, 265],
        })}
        {card("fashion", { appear: [246, 250], radius: 10, exit: [267, 273] })}
        {card("clearly", { appear: [247, 251], radius: 10, exit: [269, 275] })}
      </div>
      <Grain opacity={0.1} blend="soft-light" />
    </>
  );
};

export const S04Collage = Interactive.create({
  Component: CollageInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
