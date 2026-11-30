import React from 'react';
import {AbsoluteFill, Easing, Interactive, staticFile, Img, useCurrentFrame} from 'remotion';
import phone from '../../public/v3/phone.json';
import {ease, keys, lerp, tw} from '../lib/anim';
import {color, paper} from '../lib/brand';
import {Plate} from '../lib/ui';

const DURATION = 142;

// The phone frame America's release clips use (guidance-phone-frame.png), 440 wide.
const BEZEL = {w: 440, h: (440 * 721.461) / 349.977};
const B = BEZEL.w / 349.977;
const SCREEN = {x: 15.106 * B, y: 12.747 * B, w: 320.237 * B, h: 696.236 * B, r: 49.73 * B};
// The finder was captured at 390x844 CSS pixels; this is one CSS pixel in phone units.
const CSS = SCREEN.h / phone.viewport.h;
const INSET = (SCREEN.w - phone.viewport.w * CSS) / 2;
/** A point of the captured screen, in phone units. */
const onPhone = (x: number, y: number) => ({x: SCREEN.x + INSET + x * CSS, y: SCREEN.y + y * CSS});

const BOOK = onPhone(phone.book.x + phone.book.w / 2, phone.book.y + phone.book.h / 2);
// The camera rests on the whole phone, moves in to read the sheet, then goes to the booking button.
const WHOLE = {x: BEZEL.w / 2, y: BEZEL.h / 2};
const REST_ZOOM = 1.04;
// The whole sheet in frame: name, address, hours and the button.
const SHEET_FOCUS = {x: BEZEL.w / 2, y: (onPhone(0, phone.sheet.y).y + SCREEN.y + SCREEN.h) / 2 + 4};
const SHEET_ZOOM = 2.25;
const BOOK_FOCUS = {x: BEZEL.w / 2, y: 800};
const BOOK_ZOOM = 2.7;

/** Zoom reads evenly when it is interpolated as a ratio, not a difference. */
const zoomTo = (a: number, b: number, t: number) => a * Math.pow(b / a, t);
const takeover = Easing.bezier(0.68, 0, 0.2, 1);

/**
 * 0-18     the phone fades up, already framed the way the camera will hold it
 * 8-28     the location sheet slides up with the product's drawer easing
 * 36-58    move in until the sheet fills the frame
 * 58-98    hold there, so the name, address and hours can be read
 * 98-114   on to Make appointment
 * 116-124  Make appointment is pressed and its label goes
 * 124-130  the phone falls away, leaving only the button
 * 128-140  the button opens out until its navy is the whole frame
 */
const LocationInner: React.FC = () => {
  const f = useCurrentFrame();
  const arrive = tw(f, 0, 18);
  const toSheet = tw(f, 36, 58, 0, 1, ease.inOut);
  const toBook = tw(f, 98, 114, 0, 1, ease.inOut);
  // A slow creep under every hold, so the frame is never frozen.
  const creep =
    1 +
    tw(f, 18, 36, 0, 0.015, ease.linear) * (1 - toSheet) +
    tw(f, 58, 98, 0, 0.03, ease.linear) * (1 - toBook) +
    tw(f, 114, DURATION, 0, 0.02, ease.linear);
  const zoom = zoomTo(zoomTo(REST_ZOOM, SHEET_ZOOM, toSheet), BOOK_ZOOM, toBook) * creep;
  const focus = {
    x: lerp(lerp(WHOLE.x, SHEET_FOCUS.x, toSheet), BOOK_FOCUS.x, toBook),
    y: lerp(lerp(WHOLE.y, SHEET_FOCUS.y, toSheet), BOOK_FOCUS.y, toBook),
  };

  const rise = tw(f, 8, 28, 0, 1, ease.drawer);
  const sheetTop = phone.sheet.y + (1 - rise) * phone.sheet.h;
  const press = keys(f, [116, 119, 124], [0, 1, 0], ease.inOut);
  // The label goes under the button's own colour, then the phone falls away, and only
  // then does the button open out. No text is on screen while the navy takes over.
  const fill = tw(f, 121, 124, 0, 1, ease.linear);
  const away = tw(f, 124, 130, 0, 1, ease.inOut);
  const open = tw(f, 128, DURATION - 2, 0, 1, takeover);
  // The button on screen once the camera has pushed in.
  const button = {
    x: 960 + (BOOK.x - focus.x) * zoom,
    y: 540 + (BOOK.y - focus.y) * zoom,
    w: phone.book.w * CSS * zoom,
    h: phone.book.h * CSS * zoom,
  };

  return (
    <>
      <AbsoluteFill style={{background: paper}} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: BEZEL.w,
          height: BEZEL.h,
          transformOrigin: '0 0',
          translate: `${960 - focus.x * zoom}px ${540 - focus.y * zoom + 64 * (1 - arrive)}px`,
          scale: String(zoom),
          opacity: tw(f, 0, 12, 0, 1, ease.linear) * (1 - away),
          filter: `drop-shadow(0 12px 18px rgba(23, 41, 52, 0.14))${arrive < 1 || away > 0 ? ` blur(${(1 - arrive) * 6 + away * 3}px)` : ''}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: SCREEN.x,
            top: SCREEN.y,
            width: SCREEN.w,
            height: SCREEN.h,
            borderRadius: SCREEN.r,
            overflow: 'hidden',
            background: color.white,
          }}
        >
          {/* Everything in here is laid out in the product's CSS pixels. */}
          <div
            style={{
              position: 'absolute',
              left: INSET,
              top: 0,
              width: phone.viewport.w,
              height: phone.viewport.h,
              transformOrigin: '0 0',
              scale: String(CSS),
            }}
          >
            <Plate
              src="v3/phone-selected.jpg"
              style={{
                left: 0,
                top: 0,
                width: phone.viewport.w,
                height: phone.viewport.h,
                // Eases the map toward the product's backdrop blur while the capture below fades in.
                filter: rise > 0 ? `blur(${12.5 * rise}px)` : undefined,
              }}
            />
            {/* The product's own blurred map. It shows beside the sheet's rounded corners too. */}
            <Plate
              src="v3/phone-backdrop.jpg"
              style={{
                left: 0,
                top: 0,
                width: phone.viewport.w,
                height: phone.viewport.h,
                opacity: tw(f, 8, 24, 0, 1, ease.linear),
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: sheetTop,
                width: phone.sheet.w,
                height: phone.sheet.h,
                borderRadius: '32px 32px 0 0',
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(1, 14, 36, 0.16)',
              }}
            >
              <Plate
                src="v3/phone-open.jpg"
                style={{left: 0, top: -phone.sheet.y, width: phone.viewport.w, height: phone.viewport.h}}
              />
              {/* Pressed: the button alone dips and darkens, over a patch of the sheet's white. */}
              {press > 0 ? (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: phone.book.x - 2,
                      top: phone.book.y - phone.sheet.y - 2,
                      width: phone.book.w + 4,
                      height: phone.book.h + 4,
                      background: color.white,
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: phone.book.x,
                      top: phone.book.y - phone.sheet.y,
                      width: phone.book.w,
                      height: phone.book.h,
                      borderRadius: phone.book.h / 2,
                      overflow: 'hidden',
                      scale: String(1 - 0.03 * press),
                    }}
                  >
                    <Plate
                      src="v3/phone-open.jpg"
                      style={{left: -phone.book.x, top: -phone.book.y, width: phone.viewport.w, height: phone.viewport.h}}
                    />
                    <div style={{position: 'absolute', inset: 0, background: '#00163b', opacity: 0.3 * press}} />
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
        <Img
          src={staticFile('v2/bezel.png')}
          style={{position: 'absolute', left: 0, top: 0, width: BEZEL.w, height: BEZEL.h}}
        />
      </div>
      {fill > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: lerp(button.x - button.w / 2, 0, open),
            top: lerp(button.y - button.h / 2, 0, open),
            width: lerp(button.w, 1920, open),
            height: lerp(button.h, 1080, open),
            borderRadius: lerp(button.h / 2, 0, open),
            background: color.navy,
            opacity: fill,
          }}
        />
      ) : null}
    </>
  );
};

export const S03Location = Interactive.create({
  Component: LocationInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
