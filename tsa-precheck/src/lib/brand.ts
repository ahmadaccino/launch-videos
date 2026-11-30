import type React from 'react';
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

/** America's tokens, read from packages/ui/styles.css. */
export const color = {
  /** --color-blue-700: the brand navy, also the fill of a price pin. */
  navy: '#002664',
  /** --color-blue-500: a selected pin. */
  blue: '#0066c5',
  /** --color-blue-900: primary text. */
  ink: '#000c1f',
  /** --color-blue-900 at 65%: secondary text. */
  secondary: 'rgba(0, 12, 31, 0.65)',
  /** --color-ring: the focused field outline. */
  ring: '#0c0c0c',
  /** The "Hello, America" red. */
  red: '#b10410',
  white: '#ffffff',
};

/** The near-white plate behind the phone, and what the map fades out to. */
export const paper = 'linear-gradient(115deg, #ffffff 4%, #f4f5f3 100%)';

export const sans = 'Helvetica Now Text';
export const serif = 'Rhymes Display';

// Loaded in a shared module so every scene also renders on its own in Studio.
loadFont({family: sans, url: staticFile('v2/text-regular.woff2'), weight: '400'});
loadFont({family: sans, url: staticFile('text.woff2'), weight: '500'});
loadFont({family: serif, url: staticFile('display.woff2'), weight: '400'});

/** America's body text: -0.03em tracking and the Helvetica Now stylistic sets the site turns on. */
export const text = (size: number, weight: 400 | 500 = 400): React.CSSProperties => ({
  fontFamily: sans,
  fontSize: size,
  fontWeight: weight,
  letterSpacing: '-0.03em',
  lineHeight: 1,
  fontFeatureSettings: '"ss01" off, "ss07" on, "ss08" off',
  whiteSpace: 'nowrap',
});

/** America's display heading (`type-heading-l`). */
export const display = (size: number): React.CSSProperties => ({
  fontFamily: serif,
  fontSize: size,
  fontWeight: 400,
  letterSpacing: '-0.05em',
  lineHeight: 1,
  fontFeatureSettings: '"liga" 1, "clig" 1',
  whiteSpace: 'nowrap',
});
