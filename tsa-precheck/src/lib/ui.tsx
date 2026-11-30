import React from 'react';
import {Img, staticFile} from 'remotion';
import {ease, lerp, tw} from './anim';
import {color, text} from './brand';
import {ChevronDownIcon} from './icons';

/**
 * Sizes below are the product's own CSS pixels, measured from the live finder
 * (see scripts/capture-ui.mjs), times a zoom factor for the 1920x1080 frame.
 */
const FIELD_ZOOM = 4;
export const PILL_ZOOM = 2.5;

/** `TextField` on the finder card: 206x56, 16px corners, a 2px ring when focused. */
export const FIELD = {w: 206 * FIELD_ZOOM, h: 56 * FIELD_ZOOM, r: 16 * FIELD_ZOOM};
/** The map's location pill: 107x44, fully rounded. */
export const PILL = {w: 107 * PILL_ZOOM, h: 44 * PILL_ZOOM, r: 22 * PILL_ZOOM};
/** The map's Hours pill. */
export const HOURS = {w: 102.3125 * PILL_ZOOM, h: 44 * PILL_ZOOM, gap: 8 * PILL_ZOOM};

const pillShadow = (alpha: number) => `0 ${10 * PILL_ZOOM}px ${40 * PILL_ZOOM}px rgba(1, 14, 36, ${0.08 * alpha})`;

/**
 * One control that is the ZIP field at `morph` 0 and the map's location pill at
 * `morph` 1. The digits never leave the screen: the box closes in around them
 * while the floating label lifts away and the chevron arrives.
 *
 * `cx`, `cy` is the centre of the control.
 */
export const ZipControl: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly morph: number;
  /** Opacity of each of the five digits. */
  readonly digits: readonly number[];
  readonly style?: React.CSSProperties;
}> = ({cx, cy, morph, digits, style}) => {
  const w = lerp(FIELD.w, PILL.w, morph);
  const h = lerp(FIELD.h, PILL.h, morph);
  const size = lerp(16 * FIELD_ZOOM, 16 * PILL_ZOOM, morph);
  const ring = tw(morph, 0, 0.5, 1, 0, ease.linear);
  const label = tw(morph, 0, 0.4, 1, 0, ease.linear);
  // The digits go from Regular to Medium. Medium fades in over Regular, which only
  // then drops out, so the number never thins on the way.
  const medium = tw(morph, 0.3, 0.6, 0, 1, ease.linear);
  const regular = tw(morph, 0.6, 0.7, 1, 0, ease.linear);
  const chevron = tw(morph, 0.5, 1, 0, 1, ease.linear);
  const value = (weight: 400 | 500, opacity: number) => (
    <div
      style={{
        ...text(size, weight),
        position: 'absolute',
        // Field: 17px in, line box 24..48. Pill: 20.27px in, line box 10..34.
        left: lerp(17 * FIELD_ZOOM, 20.27 * PILL_ZOOM, morph),
        top: lerp(36 * FIELD_ZOOM, 22 * PILL_ZOOM, morph) - size * 0.75,
        lineHeight: 1.5,
        color: color.ink,
        opacity,
      }}
    >
      {'20001'.split('').map((digit, i) => (
        <span key={i} style={{opacity: digits[i]}}>
          {digit}
        </span>
      ))}
    </div>
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: cx - w / 2,
        top: cy - h / 2,
        width: w,
        height: h,
        borderRadius: lerp(FIELD.r, PILL.r, morph),
        background: color.white,
        boxShadow: `inset 0 0 0 ${2 * FIELD_ZOOM * ring}px ${color.ring}, ${pillShadow(morph)}`,
        overflow: 'hidden',
        ...style,
      }}
    >
      {label > 0 ? (
        <div
          style={{
            ...text(12 * FIELD_ZOOM, 500),
            position: 'absolute',
            left: 17 * FIELD_ZOOM,
            top: 10 * FIELD_ZOOM,
            lineHeight: 1.5,
            color: color.secondary,
            opacity: label,
            translate: `0 ${-28 * (1 - label)}px`,
            filter: label < 1 ? `blur(${(1 - label) * 6}px)` : undefined,
          }}
        >
          ZIP code
        </div>
      ) : null}
      {regular > 0 ? value(400, regular) : null}
      {medium > 0 ? value(500, medium) : null}
      {chevron > 0 ? (
        <ChevronDownIcon
          width={16 * PILL_ZOOM}
          height={16 * PILL_ZOOM}
          style={{
            position: 'absolute',
            right: 16 * PILL_ZOOM,
            top: (h - 16 * PILL_ZOOM) / 2,
            color: color.ink,
            opacity: chevron,
            scale: String(lerp(0.5, 1, tw(morph, 0.5, 1, 0, 1, ease.out))),
          }}
        />
      ) : null}
    </div>
  );
};

/** A map filter pill, drawn the way the location pill is. */
export const MapPill: React.FC<{readonly label: string; readonly style?: React.CSSProperties}> = ({label, style}) => (
  <div
    style={{
      ...text(16 * PILL_ZOOM, 500),
      position: 'absolute',
      height: 44 * PILL_ZOOM,
      padding: `0 ${16 * PILL_ZOOM}px 0 ${20 * PILL_ZOOM}px`,
      borderRadius: 22 * PILL_ZOOM,
      background: color.white,
      boxShadow: pillShadow(1),
      color: color.ink,
      display: 'flex',
      alignItems: 'center',
      gap: 8 * PILL_ZOOM,
      ...style,
    }}
  >
    {label}
    <ChevronDownIcon width={16 * PILL_ZOOM} height={16 * PILL_ZOOM} />
  </div>
);

/**
 * A price pin (`.map-area-pill`): 36px tall, 16px sides, navy; blue once selected.
 * `x`, `y` is its centre, `k` the zoom on the product's CSS pixels.
 */
export const PricePin: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly k: number;
  readonly price: string;
  readonly selected?: number;
  readonly style?: React.CSSProperties;
}> = ({x, y, k, price, selected = 0, style}) => (
  <div
    style={{
      ...text(16 * k, 500),
      // Map markers are set in Helvetica Neue, not the site's Helvetica Now.
      fontFamily: '"Helvetica Neue", Arial, Helvetica, sans-serif',
      position: 'absolute',
      left: x,
      top: y,
      translate: '-50% -50%',
      height: 36 * k,
      padding: `0 ${16 * k}px`,
      borderRadius: 18 * k,
      // --color-blue-700 to --color-blue-500.
      background: `rgb(0, ${Math.round(lerp(38, 102, selected))}, ${Math.round(lerp(100, 197, selected))})`,
      boxShadow: `0 ${4 * k}px ${12 * k}px rgba(0, 12, 31, 0.15)`,
      color: color.white,
      fontFeatureSettings: '"case" 1',
      display: 'flex',
      alignItems: 'center',
      ...style,
    }}
  >
    {price}
  </div>
);

/** The America.gov wordmark in a flat colour. */
export const Wordmark: React.FC<{readonly width: number; readonly fill: string; readonly style?: React.CSSProperties}> = ({
  width,
  fill,
  style,
}) => (
  <div
    style={{
      width,
      height: (width * 48) / 258.669,
      background: fill,
      maskImage: `url(${staticFile('america.svg')})`,
      maskSize: '100% 100%',
      ...style,
    }}
  />
);

/** A captured product screen, drawn at an exact size. */
export const Plate: React.FC<{readonly src: string; readonly style?: React.CSSProperties}> = ({src, style}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', display: 'block', ...style}} />
);
