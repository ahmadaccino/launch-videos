import React from "react";
import { Img, staticFile } from "remotion";
import { ease, lerp, tw } from "./anim";

export type TrackFile = {
  start: number;
  cards: Record<
    string,
    { w: number; h: number; from: number; keys: number[][] }
  >;
};

/** Position of a motion-tracked card at absolute frame `f`: [x, y, scale]. */
export const trackAt = (
  data: TrackFile,
  name: string,
  f: number,
): [number, number, number] => {
  const card = data.cards[name];
  const i = Math.max(0, Math.min(card.keys.length - 1, f - card.from));
  const lo = Math.floor(i);
  const hi = Math.min(card.keys.length - 1, lo + 1);
  const u = i - lo;
  const a = card.keys[lo];
  const b = card.keys[hi];
  return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
};

export const GRADIENTS = {
  warm: "linear-gradient(168deg, #f7c36f 0%, #f39a55 30%, #ec8f7c 55%, #c8bfe9 82%, #e9e6f4 100%)",
  sunset:
    "linear-gradient(200deg, #f9d27c 0%, #f2915a 38%, #d99aa9 62%, #b9b6e6 100%)",
  cream: "linear-gradient(180deg, #fdf3dc 0%, #f9dba3 45%, #fbe8c4 100%)",
} as const;

/**
 * A photo card whose position comes from motion-tracking the reference.
 *
 * `appear`  frames over which it fades/scales in
 * `resolve` frames over which its gradient placeholder clears into the photo
 * `exit`    frames over which it shrinks away
 */
export const TrackedCard: React.FC<{
  readonly data: TrackFile;
  readonly name: string;
  readonly f: number;
  readonly radius?: number;
  readonly appear?: readonly [number, number];
  readonly resolve?: readonly [number, number];
  readonly exit?: readonly [number, number];
  readonly gradient?: keyof typeof GRADIENTS;
  readonly shadow?: string;
  readonly children?: React.ReactNode;
}> = ({
  data,
  name,
  f,
  radius = 24,
  appear,
  resolve,
  exit,
  gradient = "warm",
  shadow,
  children,
}) => {
  const card = data.cards[name];
  const last = card.from + card.keys.length - 1;
  if (f < (appear ? appear[0] : card.from) || f > (exit ? exit[1] : last)) {
    return null;
  }
  const [x, y, s] = trackAt(data, name, f);
  const inP = appear ? tw(f, appear[0], appear[1], 0, 1, ease.out) : 1;
  const outP = exit ? tw(f, exit[0], exit[1], 0, 1, ease.inOut) : 0;
  const res = resolve ? tw(f, resolve[0], resolve[1], 0, 1, ease.soft) : 1;
  const w = card.w * s;
  const h = card.h * s;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: radius * s,
        overflow: "hidden",
        opacity: inP * (1 - outP),
        transform: `scale(${lerp(0.82, 1, inP) * lerp(1, 0.35, outP)})`,
        boxShadow: shadow,
      }}
    >
      <Img
        src={staticFile(`tex/${name}.jpg`)}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          filter: res < 1 ? `blur(${(1 - res) * 26}px)` : undefined,
          transform: res < 1 ? `scale(${lerp(1.12, 1, res)})` : undefined,
        }}
      />
      {res < 1 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: GRADIENTS[gradient],
            opacity: 1 - res,
          }}
        />
      ) : null}
      {children}
    </div>
  );
};
