import React from "react";
import { Interactive, interpolateColors, useCurrentFrame } from "remotion";
import { ease, keys, tw } from "../lib/anim";
import { ProductWordmark } from "../lib/ProductWordmark";

export const S05_START = 274;
export const S05_DURATION = 51;

/** "IIElevenCreative" lockup. Reference box: x 717-1202, y 515-564. */
const CreativeWordmarkInner: React.FC = () => {
  const f = useCurrentFrame() + S05_START;
  return (
    <ProductWordmark
      id="s05"
      t={f - 284}
      product="Creative"
      x0={717}
      y0={515}
      capH={48.5}
      gap={10}
      // The last collage tiles collapse into two amber ticks that close up, ink in and stand up.
      barFill={interpolateColors(f, [277, 281], ["#f3a55d", "#000000"])}
      barOpacity={tw(f, 269, 273, 0, 1, ease.linear)}
      barSpread={keys(f, [270, 276, 279, 281], [130, 40, 14, 0])}
      barScale={keys(f, [270, 276, 279, 281, 284], [0.35, 0.8, 0.9, 0.97, 1])}
    />
  );
};

export const S05CreativeWordmark = Interactive.create({
  Component: CreativeWordmarkInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
