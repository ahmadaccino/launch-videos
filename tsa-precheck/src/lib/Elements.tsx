import React from 'react';
import {AbsoluteFill} from 'remotion';
import {color} from './brand';
import {FIELD, HOURS, MapPill, PILL, Plate, PricePin, ZipControl} from './ui';

/**
 * The drawn controls (left) beside the captures of the real ones (right), at the
 * same size, for checking that the film's UI still matches the product.
 */
export const Elements: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: color.navy}}>
    <ZipControl cx={480} cy={200} morph={0} digits={[1, 1, 1, 1, 1]} />
    <Plate src="v2/zip/5.png" style={{left: 1440 - FIELD.w / 2, top: 200 - FIELD.h / 2, width: FIELD.w}} />
    <ZipControl cx={480} cy={480} morph={1} digits={[1, 1, 1, 1, 1]} />
    <Plate src="v2/pill-zip.png" style={{left: 1440 - PILL.w / 2, top: 480 - PILL.h / 2, width: PILL.w, height: PILL.h}} />
    <MapPill label="Hours" style={{left: 480 - HOURS.w / 2, top: 680 - HOURS.h / 2}} />
    <Plate src="v2/pill-hours.png" style={{left: 1440 - HOURS.w / 2, top: 680 - HOURS.h / 2, width: HOURS.w, height: HOURS.h}} />
    <PricePin x={480} y={900} k={2.5} price="$84.95" />
    <PricePin x={1440} y={900} k={2.5} price="$84.95" selected={1} />
  </AbsoluteFill>
);
