import React from "react";
import {
  Img,
  Interactive,
  interpolateColors,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ease, tw } from "../lib/anim";
import { inter } from "../lib/fonts";

export const S27_START = 1485;
export const S27_DURATION = 120;

type Item =
  | { readonly word: string; readonly w: number; readonly at: number }
  | {
      readonly img: string;
      readonly w: number;
      readonly h: number;
      readonly at: number;
    };

// Each row is a centred flex line; thumbnails grow from zero width, so the words
// are pushed apart exactly as in the reference.
const ROWS: Item[][] = [
  [
    { img: "mm-portrait", w: 100, h: 120, at: 1578 },
    { img: "mm-moss", w: 124, h: 154, at: 1574 },
    { img: "mm-perfume", w: 80, h: 98, at: 1565 },
    { word: "Make", w: 420, at: 1488 },
    { img: "mm-flowers", w: 126, h: 154, at: 1558 },
    { img: "mm-vase", w: 124, h: 154, at: 1562 },
  ],
  [
    { img: "mm-sunflower", w: 68, h: 132, at: 1581 },
    { word: "more", w: 392, at: 1492 },
    { img: "mm-doll", w: 122, h: 156, at: 1573 },
    { img: "mm-collage", w: 196, h: 156, at: 1567 },
    { img: "mm-figure", w: 112, h: 156, at: 1575 },
    { img: "mm-hat", w: 124, h: 88, at: 1531 },
    { img: "mm-great", w: 116, h: 156, at: 1576 },
    { word: "with", w: 304, at: 1508 },
  ],
  [
    { img: "mm-armor", w: 124, h: 156, at: 1576 },
    { img: "mm-iris", w: 126, h: 156, at: 1559 },
    { img: "mm-abstract", w: 128, h: 136, at: 1574 },
    { img: "mm-leaf", w: 126, h: 156, at: 1570 },
    { word: "less", w: 292, at: 1512 },
    { img: "mm-radial", w: 230, h: 156, at: 1577 },
    { img: "mm-purple", w: 84, h: 104, at: 1550 },
  ],
];

/** "Make more with less": words land dark and bleach out; thumbnails crowd in around them. */
const MakeMoreInner: React.FC = () => {
  const f = useCurrentFrame() + S27_START;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 279,
        width: 1920,
        fontFamily: inter,
        fontWeight: 300,
        fontSize: 163,
        letterSpacing: "-0.012em",
      }}
    >
      {ROWS.map((row, r) => (
        <div
          key={r}
          style={{
            height: 202,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            whiteSpace: "nowrap",
          }}
        >
          {row.map((it) => {
            if ("word" in it) {
              return (
                <Interactive.Span
                  key={it.word}
                  name={it.word}
                  style={{
                    color: interpolateColors(
                      f,
                      [it.at + 2, it.at + 18],
                      ["#55524f", "#d3cec9"],
                    ),
                    opacity: tw(f, it.at, it.at + 5, 0, 1, ease.linear),
                    lineHeight: "202px",
                    display: "inline-block",
                    textAlign: "center",
                    width:
                      (it.w + 40) * tw(f, it.at - 1, it.at + 5, 0, 1, ease.out),
                  }}
                >
                  {it.word}
                </Interactive.Span>
              );
            }
            const p = tw(f, it.at, it.at + 10, 0, 1, ease.out);
            return (
              <div
                key={it.img}
                style={{
                  width: (it.w + 40) * p,
                  height: it.h,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Img
                  src={staticFile(`tex/${it.img}.jpg`)}
                  style={{
                    width: it.w,
                    height: it.h,
                    flex: "none",
                    borderRadius: 16,
                    scale: String(p),
                    opacity: Math.min(1, p * 2),
                  }}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const S27MakeMore = Interactive.create({
  Component: MakeMoreInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
