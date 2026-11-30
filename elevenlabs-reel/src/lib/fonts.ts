import { loadFont } from "@remotion/google-fonts/Inter";

// Inter is the typeface ElevenLabs uses across product UI and the reel's type.
// Loaded here (a shared module) so every scene also works standalone in Studio.
export const { fontFamily: inter } = loadFont("normal", {
  weights: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});
