export const COLORS = {
  bgDark: "#0a0a0a",
  bgOrange: "#ec501c",
  bgWhite: "#ffffff",
  orangeText: "#ea5221",
  orangeFlame: "#e6541c",
  white: "#ffffff",
  offWhite: "#f5f5f5",
  orangeDimText: "rgba(255, 255, 255, 0.52)",
  gridDark: "#1d1d1d",
  gridLight: "#efefef",
  cardDarkBg: "#171717",
  cardDarkElevated: "#1f1f1f",
  cardDarkBorder: "#2a2a2a",
  cardDarkBorderSubtle: "#222222",
  greenPillBg: "rgba(34, 197, 94, 0.14)",
  greenPillText: "#3fa965",
  bubbleBg: "#0d273c",
  bubbleText: "#dbeafe",
  chatCardBg: "#1a1a1a",
  chatCardBorder: "#2a2a2a",
  chatMuted: "#8e8e8e",
  chatText: "#e5e5e5",
  chatBright: "#ffffff",
  chatDivider: "#262626",
  wordmarkDark: "#242424",
} as const;

export const FONT_FACE_CSS = `
@font-face {
  font-family: "SuisseIntl";
  src: url("assets/fonts/suisse-400.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "SuisseIntl";
  src: url("assets/fonts/suisse-450.woff2") format("woff2");
  font-weight: 450;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "SuisseIntl";
  src: url("assets/fonts/suisse-500.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "SuisseIntl";
  src: url("assets/fonts/suisse-600.woff2") format("woff2");
  font-weight: 600;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "SuisseIntl";
  src: url("assets/fonts/suisse-700.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: "GeistMono";
  src: url("assets/fonts/GeistMono.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
`;

export const SCENE_BASE_CSS = `
${FONT_FACE_CSS}
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
#root {
  position: absolute;
  inset: 0;
  overflow: hidden;
  font-family: "SuisseIntl", "Inter", sans-serif;
}
`;
