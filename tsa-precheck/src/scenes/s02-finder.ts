import {css, defineScene, html} from '@launch/kit/build';
import {color, display, icon, paper, text} from '../brand';
import {CHOSEN, HOURS, MAP, PILL, PILL_ZOOM, PIN, PIN_ZOOM, REST, FIELD_ZOOM, pins, underPills} from '../geometry';

const chevron = (id: string) =>
  `<svg id="${id}" width="${16 * PILL_ZOOM}" height="${16 * PILL_ZOOM}" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">${icon.chevronDown}</svg>`;
const digits = (prefix: string) => [...'20001'].map((d, i) => `<span id="${prefix}-${i}">${d}</span>`).join('');
const pinMarkup = pins
  .map((pin, i) =>
    underPills(pin) ? '' : `<div id="s02-pin-${i}" class="s02-pin" style="left:${pin.x}px;top:${pin.y}px${i === CHOSEN ? ';z-index:1' : ''}">${pin.price}</div>`,
  )
  .filter(Boolean)
  .join('\n        ');

/**
 * 0-18     "Start with your ZIP." and the field resolve out of a blur
 * 20-34    20001 types on
 * 48-68    the field closes in around the digits and becomes the map's location pill
 * 60-88    the map opens out from behind the pill, which rides to its corner
 * 78-110   price pins ripple out from the ZIP code; Hours and the caption follow
 * 156-190  the camera whips to one pin, which is pressed and turns blue
 * 198-214  the map blurs and fades out to white for the phone
 */
export const s02Finder = defineScene({
  id: 's02-finder',
  from: 160,
  frames: 214,
  runtime: 'src/scenes/s02-finder.runtime.ts',
  css: css`
    #s02-bg {
      position: absolute;
      inset: 0;
      background: ${color.navy};
    }
    #s02-mapclip {
      position: absolute;
      inset: 0;
      display: none;
    }
    #s02-world {
      position: absolute;
      left: 0;
      top: 0;
      width: ${MAP.w}px;
      height: ${MAP.h}px;
      transform-origin: 0 0;
    }
    #s02-map {
      position: absolute;
      display: block;
      left: 0;
      top: 0;
      width: ${MAP.w}px;
      height: ${MAP.h}px;
    }
    /* A price pin (.map-area-pill): 36px tall, 16px sides, navy; blue once selected. */
    .s02-pin {
      position: absolute;
      height: ${36 * PIN_ZOOM}px;
      padding: 0 ${16 * PIN_ZOOM}px;
      border-radius: ${18 * PIN_ZOOM}px;
      background: rgb(0, 38, 100);
      box-shadow: 0 ${4 * PIN_ZOOM}px ${12 * PIN_ZOOM}px rgba(0, 12, 31, 0.15);
      color: ${color.white};
      display: flex;
      align-items: center;
      ${text(16 * PIN_ZOOM, 500)}
      font-family: "Helvetica Neue", Arial, Helvetica, sans-serif;
      font-feature-settings: "case" 1;
    }
    #s02-ring {
      position: absolute;
      display: none;
      left: ${pins[CHOSEN].x}px;
      top: ${pins[CHOSEN].y}px;
      width: ${PIN.w * PIN_ZOOM}px;
      height: ${PIN.h * PIN_ZOOM}px;
      translate: -50% -50%;
      border-radius: 999px;
      border: 2px solid ${color.blue};
    }
    #s02-head {
      position: absolute;
      left: 0;
      top: 265px;
      width: 1920px;
      text-align: center;
      color: ${color.white};
      ${display(103)}
    }
    /* A map filter pill, drawn the way the location pill is. */
    #s02-hours {
      position: absolute;
      left: ${REST.x + PILL.w / 2 + HOURS.gap}px;
      top: ${REST.y - HOURS.h / 2}px;
      height: ${44 * PILL_ZOOM}px;
      padding: 0 ${16 * PILL_ZOOM}px 0 ${20 * PILL_ZOOM}px;
      border-radius: ${22 * PILL_ZOOM}px;
      background: ${color.white};
      box-shadow: 0 ${10 * PILL_ZOOM}px ${40 * PILL_ZOOM}px rgba(1, 14, 36, 0.08);
      color: ${color.ink};
      display: flex;
      align-items: center;
      gap: ${8 * PILL_ZOOM}px;
      ${text(16 * PILL_ZOOM, 500)}
    }
    /* One control: the ZIP field at first, the map's location pill once it has closed in. */
    #s02-zip {
      position: absolute;
      background: ${color.white};
      overflow: hidden;
    }
    #s02-zip-label {
      position: absolute;
      left: ${17 * FIELD_ZOOM}px;
      top: ${10 * FIELD_ZOOM}px;
      color: ${color.secondary};
      ${text(12 * FIELD_ZOOM, 500)}
      line-height: 1.5;
    }
    .s02-zip-value {
      position: absolute;
      color: ${color.ink};
      ${text(16, 400)}
      line-height: 1.5;
    }
    #s02-zip-medium {
      font-weight: 500;
    }
    #s02-zip-chevron {
      position: absolute;
      right: ${16 * PILL_ZOOM}px;
      color: ${color.ink};
    }
    #s02-caption-row {
      position: absolute;
      left: 0;
      top: 898px;
      width: 1920px;
      height: ${PILL.h}px;
      display: flex;
      justify-content: center;
    }
    #s02-caption {
      height: ${PILL.h}px;
      padding: 0 ${20 * PILL_ZOOM}px;
      border-radius: ${PILL.r}px;
      background: ${color.white};
      box-shadow: 0 ${10 * PILL_ZOOM}px ${40 * PILL_ZOOM}px rgba(1, 14, 36, 0.08);
      color: ${color.ink};
      display: flex;
      align-items: center;
      ${text(16 * PILL_ZOOM, 500)}
    }
    #s02-paper {
      position: absolute;
      inset: 0;
      background: ${paper};
    }
  `,
  html: html`
    <div id="s02-bg"></div>
    <div id="s02-mapclip" data-layout-allow-overflow>
      <div id="s02-world">
        <img id="s02-map" src="assets/v3/map-wide.jpg" alt="" />
        ${pinMarkup}
        <div id="s02-ring"></div>
      </div>
    </div>
    <div id="s02-head">Start with your ZIP.</div>
    <div id="s02-hours">Hours ${chevron('s02-hours-chevron')}</div>
    <div id="s02-zip">
      <div id="s02-zip-label">ZIP code</div>
      <div id="s02-zip-regular" class="s02-zip-value">${digits('s02-zr')}</div>
      <div id="s02-zip-medium" class="s02-zip-value">${digits('s02-zm')}</div>
      ${chevron('s02-zip-chevron')}
    </div>
    <div id="s02-caption-row"><div id="s02-caption">Compare enrollment fees.</div></div>
    <div id="s02-paper"></div>
  `,
});
