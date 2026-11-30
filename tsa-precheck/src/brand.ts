import {css} from '@launch/kit/build';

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
  white: '#ffffff',
};

/** The near-white plate behind the phone, and what the map fades out to. */
export const paper = 'linear-gradient(115deg, #ffffff 4%, #f4f5f3 100%)';

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;

/** Every scene declares the faces it uses; HyperFrames resolves fonts per file. */
export const fonts = css`
  @font-face {
    font-family: "Helvetica Now Text";
    src: url("assets/fonts/helvetica-now-text-regular.woff2") format("woff2");
    font-weight: 400;
  }
  @font-face {
    font-family: "Helvetica Now Text";
    src: url("assets/fonts/helvetica-now-text-medium.woff2") format("woff2");
    font-weight: 500;
  }
  @font-face {
    font-family: "Rhymes Display";
    src: url("assets/fonts/rhymes-display.woff2") format("woff2");
    font-weight: 400;
  }
  /* The product's map markers are set in the system's Helvetica Neue. */
  @font-face {
    font-family: "Helvetica Neue";
    src: local("Helvetica Neue Medium"), local("HelveticaNeue-Medium");
    font-weight: 500;
  }
`;

/** America's body text: -0.03em tracking and the Helvetica Now stylistic sets the site turns on. */
export const text = (size: number, weight: 400 | 500 = 400) =>
  `font-family: "Helvetica Now Text"; font-size: ${size}px; font-weight: ${weight}; letter-spacing: -0.03em; line-height: 1; font-feature-settings: "ss01" off, "ss07" on, "ss08" off; white-space: nowrap;`;

/** America's display heading (type-heading-l). */
export const display = (size: number) =>
  `font-family: "Rhymes Display"; font-size: ${size}px; font-weight: 400; letter-spacing: -0.05em; line-height: 1; font-feature-settings: "liga" 1, "clig" 1; white-space: nowrap;`;

/** Icons from @america/ui/icons; paths and viewBoxes are unmodified. */
export const icon = {
  chevronDown:
    '<path fill-rule="evenodd" clip-rule="evenodd" d="M10 12.23L4.71 6.94L3.29 8.35L10 15.06L16.71 8.35L15.29 6.94L10 12.23Z" fill="currentColor"></path>',
};
