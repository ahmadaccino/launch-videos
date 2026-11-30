// Writes index.html: one host per scene, timed from the native frame numbers of the reference cut.
// Run: bun tools/build-index.ts
const FPS = 30000 / 1001;
const TOTAL = 2763;
// [id, first native frame, last frame + 1 (optional)]; a scene runs until the next one starts unless it
// names its own end, in which case it overlaps the next and paints above it
const scenes: [string, number, number?][] = [
  ["s01", 0], // "Wait!"
  ["s02", 40], // dot sphere + "Did you hear the audio news from Google?"
  ["s03", 134], // "We launched two new text-to-speech models."
  ["s04", 222], // waveform, "Let's hear them in action."
  ["s05", 281], // blob -> plus button -> "Create new voice" -> Create voice modal
  ["s06", 474], // "Describe it" / "Hear it" -> prompt form -> Generate voice
  ["s07", 660], // Option 1-3 carousel
  ["s08", 895], // Save voice modal
  ["s09", 994, 1131], // AI Studio UI pan, voice picker; leaves over the start of s10
  ["s10", 1112], // waveform + tagged caption
  ["s11", 1298], // "you can also create a voice from your own"
  ["s12", 1425], // voice replication
  ["s13", 1684], // "or pick from thousands of voices" + voice list
  ["s14", 1924], // "Remix to give it your own flair" + describe + generate
  ["s15", 2203], // generated voice card
  ["s16", 2326], // "Use voice"
  ["s17", 2358], // green sphere + paragraph
  ["s18", 2598], // end card
];
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
const hostStart = (S: number) => Math.max(0, (S - 0.5) / FPS);
const r = (v: number) => v.toFixed(6);
const hosts = scenes
  .map(([id, S, E], i) => {
    if (only && !only.includes(id)) return "";
    if (!(await_exists(id))) return "";
    const end = E ? hostStart(E) : i + 1 < scenes.length ? hostStart(scenes[i + 1][1]) : TOTAL / FPS;
    return `      <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${r(hostStart(S))}" data-duration="${r(end - hostStart(S))}" data-track-index="${1 + (i % 2)}" data-track-kind="graphics" data-width="1920" data-height="1080" style="z-index:${40 - i}"></div>`;
  })
  .filter(Boolean)
  .join("\n");
function await_exists(id: string) {
  return require("fs").existsSync(`${import.meta.dir}/../compositions/${id}.html`);
}
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script src="assets/audio-data.js"></script>
    <script src="assets/gv.js"></script>
    <style>
      @font-face {
        font-family: "Google Sans";
        font-weight: 400 700;
        src: url("assets/fonts/GoogleSans-latin.woff2") format("woff2");
      }
      @font-face {
        font-family: "Google Sans Flex";
        font-weight: 100 1000;
        src: url("assets/fonts/GoogleSansFlex-latin.woff2") format("woff2");
      }
      @font-face {
        font-family: "Inter";
        font-weight: 100 900;
        src: url("assets/fonts/Inter-latin.woff2") format("woff2");
      }
      @font-face {
        font-family: "Google Sans Code";
        font-weight: 400 600;
        src: url("assets/fonts/GoogleSansCode-latin.woff2") format("woff2");
      }
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      html,
      body {
        margin: 0;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: #000;
      }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: #000;
        color: #fff;
        font-family: "Google Sans", sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      /* shared pieces the scenes draw with */
      .gv-fill {
        position: absolute;
        inset: 0;
      }
      .gv-band {
        position: absolute;
        left: -200px;
        width: 2320px;
        top: 0;
        height: 0;
        pointer-events: none;
      }
      .gv-band > i {
        position: absolute;
        left: 0;
        width: 100%;
        transform: translateY(-50%);
        display: block;
      }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${r(TOTAL / FPS)}" data-fps="30000/1001" data-width="1920" data-height="1080">
${hosts}
      <div id="fx" data-composition-id="fx" data-composition-src="compositions/fx.html" data-start="0" data-duration="${r(TOTAL / FPS)}" data-track-index="3" data-track-kind="graphics" data-width="1920" data-height="1080" style="z-index:60"></div>
      <audio id="soundtrack" class="clip" src="assets/soundtrack.m4a" data-start="0" data-duration="${r(TOTAL / FPS)}" data-track-index="4" data-volume="1"></audio>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
await Bun.write(`${import.meta.dir}/../index.html`, html);
console.log("index.html written:", html.split("data-composition-src").length - 1, "hosts");
