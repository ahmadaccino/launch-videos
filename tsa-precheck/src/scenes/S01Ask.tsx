import React from 'react';
import {Easing, Interactive, staticFile, useCurrentFrame} from 'remotion';
import composer from '../../public/v2/composer/geometry.json';
import {ease, keys, lerp, tw, typedChar} from '../lib/anim';
import {color, display} from '../lib/brand';
import {Plate} from '../lib/ui';

/** The move that carries "America" up into the wordmark and the send button into the flood. */
const travel = Easing.bezier(0.68, 0, 0.2, 1);

// The composer is the real one from america.gov at 390px wide, drawn at 4x.
const ZOOM = 4;
const {clip, geo, q} = composer;
const BOX = {x: (1920 - clip.width * ZOOM) / 2, y: 326, w: clip.width * ZOOM, h: clip.height * ZOOM};
const SEND = {
  x: BOX.x + (geo.outer.x - clip.x + geo.button.x + geo.button.w / 2) * ZOOM,
  y: BOX.y + (geo.outer.y - clip.y + geo.button.y + geo.button.h / 2) * ZOOM,
};
// Left edge of each character of the question in the captured composer, in 4x pixels.
const ADVANCES = [
  0, 45, 82, 128, 143, 180, 216, 232, 246, 262, 296, 333, 369, 384, 416, 432, 453, 488, 510, 525, 564, 604, 648, 663, 703,
  724, 759, 804, 840, 876, 909, 943, 981,
];
// Where "America" ends and ".gov" begins, as a fraction of the wordmark's width.
const SPLIT = 180 / 258.669;

/**
 * 0-24     "Hello, America" fades up in red
 * 40-100   "Hello," leaves; "America" rises, inks to black and gains ".gov"
 * 81-99    the composer arrives once the wordmark has cleared its space
 * 102-121  the question types on
 * 131-160  send: the button floods the frame navy for the finder
 */
const AskInner: React.FC = () => {
  const f = useCurrentFrame();
  const appear = tw(f, 5, 24, 0, 1, ease.quint);
  const rise = 32 * (1 - appear);
  const lift = tw(f, 44, 100, 0, 1, travel);
  const suffix = tw(f, 71, 91, 0, 1, Easing.out(Easing.quad));
  const send = tw(f, 131, 147, 0, 1, travel);
  const flood = tw(f, 141, 160, 0, 1, travel);

  const markW = lerp(1550, 290, lift);
  const markH = (markW * 48) / 258.669;
  const markY = lerp(508, 228, lift) + rise - 30 * send;
  const shown = lerp(SPLIT, 1, suffix);
  const ink = `rgb(${Math.round(177 * (1 - lift))}, ${Math.round(4 * (1 - lift))}, ${Math.round(16 * (1 - lift))})`;
  // The hard split stays in the gap before the period; only a soft gradient crosses ".gov".
  const feather = 23;
  const edge = lerp(SPLIT * 100 - feather, 100, suffix);
  const reveal = `linear-gradient(to right, black ${SPLIT * 100}%, transparent ${SPLIT * 100}%), linear-gradient(to right, black ${edge}%, transparent ${edge + feather}%)`;
  // Gate the composer on the wordmark's real bottom edge, so the two never share space.
  const enter = markY + markH < BOX.y ? tw(f, 81, 99, 0, 1, ease.quint) : 0;
  // Nothing sits still: a slow push while the question is read, and a dip as it is sent.
  const push = tw(f, 99, 147, 1, 1.03, ease.linear) * keys(f, [131, 135, 141], [1, 0.985, 1], ease.inOut);

  return (
    <>
      <Interactive.Div
        name="Hello,"
        style={{
          ...display(270),
          position: 'absolute',
          left: 0,
          top: 293,
          width: 1920,
          textAlign: 'center',
          color: ink,
          opacity: appear * tw(f, 40, 54, 1, 0, ease.quint),
          translate: `0 ${rise - 20 * tw(f, 40, 54, 0, 1, ease.quint)}px`,
        }}
      >
        Hello,
      </Interactive.Div>
      <div style={{position: 'absolute', inset: 0, scale: String(push), transformOrigin: '960px 430px'}}>
        <div
          style={{
            position: 'absolute',
            left: 960 - (markW * shown) / 2,
            top: markY,
            width: markW,
            height: markH,
            maskImage: reveal,
            opacity: appear * (1 - send),
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: ink,
              maskImage: `url(${staticFile('v2/greeting-wordmark.svg')})`,
              maskSize: '100% 100%',
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            left: BOX.x,
            top: BOX.y,
            width: BOX.w,
            height: BOX.h,
            opacity: enter,
            translate: `0 ${16 * (1 - enter)}px`,
            scale: String(0.98 + 0.02 * enter),
          }}
        >
          <Plate src={`v2/composer/${q.length}.png`} style={{left: 0, top: 0, width: BOX.w, height: BOX.h}} />
          {/* The capture holds the finished question; each character is uncovered in turn. */}
          {ADVANCES.slice(0, -1).map((start, i) => (
            <div
              key={start}
              style={{
                position: 'absolute',
                left: (geo.outer.x - clip.x + geo.text.x) * ZOOM + start,
                top: (geo.outer.y - clip.y + geo.text.y + 6) * ZOOM,
                width: ADVANCES[i + 1] - start,
                height: 27 * ZOOM,
                background: color.white,
                opacity: 1 - typedChar(f, 102, 16 / (q.length - 1), i),
              }}
            />
          ))}
        </div>
        {flood > 0 ? (
          <div
            style={{
              position: 'absolute',
              left: SEND.x,
              top: SEND.y,
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: color.navy,
              translate: '-50% -50%',
              scale: String(flood * 1100),
            }}
          />
        ) : null}
      </div>
    </>
  );
};

export const S01Ask = Interactive.create({
  Component: AskInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
