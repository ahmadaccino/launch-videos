import React from 'react';
import {AbsoluteFill, Interactive, useCurrentFrame} from 'remotion';
import pins from '../../public/v3/pins.json';
import {ease, keys, lerp, pop, tw, typedChar} from '../lib/anim';
import {color, display, paper, text} from '../lib/brand';
import {HOURS, MapPill, PILL, PILL_ZOOM, Plate, PricePin, ZipControl} from '../lib/ui';

// The wide map is the finder's own map at 1680x1050 CSS pixels; pins are drawn at 1.5x on it.
const MAP = {w: 1680, h: 1050};
const PIN_ZOOM = 1.5;
// A price pin in the product's CSS pixels.
const PIN = {w: 78.0625, h: 36};
const CHOSEN = 12;
// Pins ripple outward from where the ZIP code lands.
const ORIGIN = {x: 890, y: 555};
// The far north-west pins would sit under, or crowd, the location and Hours pills in this framing.
const underPills = (pin: {x: number; y: number}) => pin.x < 340 && pin.y < 300;
const ORDER = pins
  .map((pin, i) => ({i, d: Math.hypot(pin.x - ORIGIN.x, pin.y - ORIGIN.y)}))
  .sort((a, b) => a.d - b.d)
  .map(({i}) => i);
const RANK = pins.map((_, i) => ORDER.indexOf(i));

// Where the location pill rests on the map, and where it forms.
const REST = {x: 75 + PILL.w / 2, y: 64 + PILL.h / 2};
const FORM = {x: 960, y: 540};

/**
 * 0-18     "Start with your ZIP." and the field resolve out of a blur
 * 20-34    20001 types on
 * 48-68    the field closes in around the digits and becomes the map's location pill
 * 60-88    the map opens out from behind the pill, which rides to its corner
 * 78-110   price pins ripple out from the ZIP code; Hours and the caption follow
 * 156-190  the camera whips to one pin, which is pressed and turns blue
 * 198-214  the map blurs and fades out to white for the phone
 */
const FinderInner: React.FC = () => {
  const f = useCurrentFrame();

  /* ------------------------------- ZIP entry ------------------------------ */
  const headIn = tw(f, 0, 14);
  const headOut = tw(f, 46, 58, 0, 1, ease.inOut);
  const fieldIn = tw(f, 4, 18);
  const morph = tw(f, 48, 68, 0, 1, ease.inOut);
  const travel = tw(f, 60, 88, 0, 1, ease.inOut);
  // The control drifts up to the middle of the frame as it becomes the pill.
  const formY = lerp(605, FORM.y, morph);
  // A slow push while the ZIP is typed, and a dip as it is submitted.
  // It is gone by the time the pill forms, so the pill is exactly the product's size.
  const push = (1 + tw(f, 18, 48, 0, 0.02, ease.linear) * (1 - morph)) * keys(f, [44, 47, 52], [1, 0.97, 1], ease.inOut);
  const pillsOut = tw(f, 150, 160, 0, 1, ease.inOut);

  /* --------------------------------- camera ------------------------------- */
  const whip = tw(f, 156, 190, 0, 1, ease.inOut);
  // The push never quite stops, so the map is still moving as it fades.
  const z = lerp(keys(f, [60, 156], [1.6, 1.25], ease.soft), 2.25, whip) + tw(f, 190, 214, 0, 0.14, ease.linear);
  const cx = lerp(keys(f, [60, 156], [905, 850], ease.soft), pins[CHOSEN].x, whip);
  const cy = lerp(keys(f, [60, 156], [552, 535], ease.soft), pins[CHOSEN].y, whip);
  const blur = tw(f, 198, 212, 0, 16, ease.inOut);

  return (
    <>
      <AbsoluteFill style={{backgroundColor: color.navy}} />

      {/* The map opens out of the pill's own rectangle, starting just inside its edge. */}
      {f >= 60 ? (
        <AbsoluteFill
          style={{
            clipPath: `inset(${lerp(formY - PILL.h / 2 + 6, 0, travel)}px ${lerp(FORM.x - PILL.w / 2 + 6, 0, travel)}px ${lerp(1080 - formY - PILL.h / 2 + 6, 0, travel)}px round ${lerp(PILL.r, 0, travel)}px)`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: MAP.w,
              height: MAP.h,
              transformOrigin: '0 0',
              translate: `${960 - cx * z}px ${540 - cy * z}px`,
              scale: String(z),
              // Blurred here, inside the frame's clip, so the edges of the frame stay solid.
              filter: blur > 0 ? `blur(${blur / z}px)` : undefined,
            }}
          >
            <Plate src="v3/map-wide.jpg" style={{left: 0, top: 0, width: MAP.w, height: MAP.h}} />
            {pins.map((pin, i) => {
              if (underPills(pin)) {
                return null;
              }
              const at = 78 + RANK[i] * 1.5;
              const chosen = i === CHOSEN;
              const press = chosen ? keys(f, [184, 187, 193], [1, 0.92, 1], ease.inOut) : 1;
              return (
                <PricePin
                  key={i}
                  x={pin.x}
                  y={pin.y}
                  k={PIN_ZOOM}
                  price={pin.price}
                  selected={chosen ? tw(f, 185, 191, 0, 1, ease.linear) : 0}
                  style={{
                    opacity: tw(f, at, at + 5, 0, 1, ease.linear),
                    scale: String(lerp(0.6, 1, tw(f, at, at + 9)) * press),
                    filter: f < at + 9 ? `blur(${tw(f, at, at + 9, 6, 0)}px)` : undefined,
                    zIndex: chosen ? 1 : undefined,
                  }}
                />
              );
            })}
            {/* The press rings out from the chosen pin. */}
            {f >= 188 && f < 206 ? (
              <div
                style={{
                  position: 'absolute',
                  left: pins[CHOSEN].x,
                  top: pins[CHOSEN].y,
                  width: PIN.w * PIN_ZOOM + tw(f, 188, 206, 0, 46),
                  height: PIN.h * PIN_ZOOM + tw(f, 188, 206, 0, 46),
                  translate: '-50% -50%',
                  borderRadius: 999,
                  border: `2px solid ${color.blue}`,
                  opacity: tw(f, 188, 206, 0.7, 0, ease.linear),
                }}
              />
            ) : null}
          </div>
        </AbsoluteFill>
      ) : null}

      <Interactive.Div
        name="Headline"
        style={{
          ...display(103),
          position: 'absolute',
          left: 0,
          top: 265,
          width: 1920,
          textAlign: 'center',
          color: color.white,
          opacity: headIn * (1 - headOut),
          translate: `0 ${30 * (1 - headIn) - 30 * headOut}px`,
          scale: String(push),
          filter: headIn < 1 || headOut > 0 ? `blur(${(1 - headIn) * 14 + headOut * 10}px)` : undefined,
        }}
      >
        Start with your ZIP.
      </Interactive.Div>

      {/* Hours slides out from behind the location pill once it has landed. */}
      {f >= 84 && pillsOut < 1 ? (
        <MapPill
          label="Hours"
          style={{
            left: REST.x + PILL.w / 2 + HOURS.gap,
            top: REST.y - HOURS.h / 2,
            opacity: tw(f, 84, 92, 0, 1, ease.linear) * (1 - pillsOut),
            translate: `${-HOURS.w * 0.5 * (1 - tw(f, 84, 98))}px ${-24 * pillsOut}px`,
            filter: pillsOut > 0 ? `blur(${pillsOut * 6}px)` : undefined,
          }}
        />
      ) : null}
      {pillsOut < 1 ? (
        <ZipControl
          cx={lerp(FORM.x, REST.x, travel)}
          cy={lerp(formY, REST.y, travel) - 24 * pillsOut}
          morph={morph}
          digits={[0, 1, 2, 3, 4].map((i) => typedChar(f, 20, 2.6, i))}
          style={{
            opacity: fieldIn * (1 - pillsOut),
            scale: String(lerp(0.9, 1, fieldIn) * push),
            filter: fieldIn < 1 || pillsOut > 0 ? `blur(${(1 - fieldIn) * 12 + pillsOut * 6}px)` : undefined,
          }}
        />
      ) : null}

      <AbsoluteFill style={{top: 898, height: PILL.h, alignItems: 'center'}}>
        <Interactive.Div
          name="Caption"
          style={{
            ...text(16 * PILL_ZOOM, 500),
            ...pop(Math.min(tw(f, 102, 113), tw(f, 146, 156, 1, 0, ease.inOut)), 0.86, 10),
            height: PILL.h,
            padding: `0 ${20 * PILL_ZOOM}px`,
            borderRadius: PILL.r,
            background: color.white,
            boxShadow: `0 ${10 * PILL_ZOOM}px ${40 * PILL_ZOOM}px rgba(1, 14, 36, 0.08)`,
            color: color.ink,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Compare enrollment fees.
        </Interactive.Div>
      </AbsoluteFill>

      {/* Out to the plate the phone arrives on. */}
      {f >= 200 ? <AbsoluteFill style={{background: paper, opacity: tw(f, 200, 214, 0, 1, ease.inOut)}} /> : null}
    </>
  );
};

export const S02Finder = Interactive.create({
  Component: FinderInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
