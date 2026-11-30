import { mkdir } from "node:fs/promises";
import path from "node:path";
import { HEIGHT, TOTAL_DURATION, WIDTH } from "./lib/easings";
import { renderSceneTemplate, type SceneCompositionSpec } from "./lib/template";
import { scene1Spec } from "./scenes/scene1";
import { scene2Spec } from "./scenes/scene2";
import { scene3Spec } from "./scenes/scene3";
import { scene4Spec } from "./scenes/scene4";
import { scene5Spec } from "./scenes/scene5";
import { scene6Spec } from "./scenes/scene6";

const ROOT_DIR = path.resolve(import.meta.dir, "..");
const COMP_DIR = path.join(ROOT_DIR, "compositions");

const SCENES: SceneCompositionSpec[] = [
  scene1Spec,
  scene2Spec,
  scene3Spec,
  scene4Spec,
  scene5Spec,
  scene6Spec,
];

const VARIABLES = [
  { id: "s1Word1", type: "string", label: "Intro First Word", default: "Introducing" },
  { id: "s2Stat", type: "string", label: "Coupons Stat", default: "3M+" },
  { id: "s3Stat", type: "string", label: "Stores Stat", default: "30,000+" },
  {
    id: "s4Prompt",
    type: "string",
    label: "Agent Prompt",
    default: "What's the best Black Friday code for Nike running shoes this weekend?",
  },
  { id: "brandName", type: "string", label: "Brand Name", default: "Firecrawl" },
];

function buildIndexHtml(): string {
  const varsAttr = JSON.stringify(VARIABLES).replace(/'/g, "&#39;");
  const hosts = SCENES.map(
    (s, idx) => `      <div
        id="${s.id}"
        class="clip"
        data-composition-id="${s.id}"
        data-composition-src="compositions/${s.filename}"
        data-start="${s.startSec}"
        data-duration="${s.durationSec}"
        data-track-index="0"
        data-track-kind="graphics"
        data-width="${WIDTH}"
        data-height="${HEIGHT}"
        style="z-index: ${idx + 1};"
      ></div>`,
  ).join("\n");

  return `<!doctype html>
<html
  lang="en"
  data-composition-variables='${varsAttr}'
>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${WIDTH}, height=${HEIGHT}" />
    <title>Firecrawl Black Friday Launch</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      html,
      body {
        margin: 0;
        width: ${WIDTH}px;
        height: ${HEIGHT}px;
        overflow: hidden;
        background: #0a0a0a;
      }
      #root {
        position: relative;
        width: ${WIDTH}px;
        height: ${HEIGHT}px;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${TOTAL_DURATION}"
      data-fps="60"
      data-width="${WIDTH}"
      data-height="${HEIGHT}"
    >
${hosts}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
}

async function main(): Promise<void> {
  await mkdir(COMP_DIR, { recursive: true });

  for (const scene of SCENES) {
    const html = await renderSceneTemplate(scene);
    const outPath = path.join(COMP_DIR, scene.filename);
    await Bun.write(outPath, html);
    console.log(`Built compositions/${scene.filename} (${scene.startSec}s + ${scene.durationSec}s)`);
  }

  await Bun.write(path.join(ROOT_DIR, "index.html"), buildIndexHtml());
  console.log(`Built index.html (${WIDTH}x${HEIGHT}, ${TOTAL_DURATION}s, ${SCENES.length} scenes)`);
}

await main();
