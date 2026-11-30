/**
 * Bun TypeScript build pipeline for the Grok Bot & Allo HyperFrames project.
 *
 * Compiles each strict TypeScript scene entry point with `Bun.build` and writes:
 *  - compositions/scene1-hero.html
 *  - compositions/scene2-texting.html
 *  - compositions/scene3-callback.html
 *  - compositions/scene4-endcard.html
 *  - index.html (root composition mounting all 4 scenes + synced soundtrack)
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

interface SceneDef {
  id: string;
  entry: string;
  svgId: string;
  startSec: number;
  durationSec: number;
  bgColor: string;
}

const TOTAL_DURATION_SEC = 607 / 30; // 20.233333s (exact 607 frames @ 30fps)

const SCENES: readonly SceneDef[] = [
  {
    id: "scene1-hero",
    entry: "src/scenes/scene1-hero.ts",
    svgId: "scene1-svg",
    startSec: 0,
    durationSec: 291 / 30, // 9.700s (f000-f290 = iPhone, cut at f290->f291!)
    bgColor: "#F7F9FD",
  },
  {
    id: "scene2-texting",
    entry: "src/scenes/scene2-texting.ts",
    svgId: "scene2-svg",
    startSec: 291 / 30, // 9.700s
    durationSec: 94 / 30, // 3.133333s (f291-f385)
    bgColor: "#F7F9FD",
  },
  {
    id: "scene3-callback",
    entry: "src/scenes/scene3-callback.ts",
    svgId: "scene3-svg",
    startSec: 385 / 30, // 12.833333s
    durationSec: 90 / 30, // 3.000s (f385-f475)
    bgColor: "#F7F9FD",
  },
  {
    id: "scene4-endcard",
    entry: "src/scenes/scene4-endcard.ts",
    svgId: "scene4-svg",
    startSec: 475 / 30, // 15.833333s
    durationSec: 132 / 30, // 4.400s (f475-f607)
    bgColor: "#03120B",
  },
];

const FONT_FACE_CSS = `@font-face {
  font-family: "Inter";
  src: url("assets/fonts/InterVariable.ttf") format("truetype");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}`;

function fmtSec(sec: number): string {
  return Number(sec.toFixed(6)).toString();
}

async function bundleScene(entryPath: string): Promise<string> {
  const result = await Bun.build({
    entrypoints: [resolve(entryPath)],
    target: "browser",
    format: "iife",
    minify: false,
    sourcemap: "none",
  });

  if (!result.success) {
    const msgs = result.logs.map((l) => l.message).join("\n");
    throw new Error(`Bun.build failed for ${entryPath}:\n${msgs}`);
  }

  const out = result.outputs[0];
  if (!out) {
    throw new Error(`No bundle output produced for ${entryPath}`);
  }
  const code = await out.text();
  // Escape </script> if any string literal ever contained it
  return code.replaceAll("</script>", "<\\/script>");
}

function buildSceneHtml(scene: SceneDef, jsCode: string): string {
  return `<template>
  <style>
    ${FONT_FACE_CSS}
    #root {
      position: absolute;
      inset: 0;
      overflow: hidden;
      background: ${scene.bgColor};
      font-family: "Inter", sans-serif;
    }
    #${scene.svgId} {
      position: absolute;
      inset: 0;
      width: 1920px;
      height: 1080px;
      display: block;
    }
  </style>
  <div
    id="root"
    data-composition-id="${scene.id}"
    data-width="1920"
    data-height="1080"
    data-layout-allow-overflow
  >
    <div
      id="${scene.id}-stage"
      class="clip"
      data-start="0"
      data-duration="${fmtSec(scene.durationSec)}"
      data-track-index="0"
      data-layout-allow-overflow
    >
      <svg
        id="${scene.svgId}"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        width="1920"
        height="1080"
      ></svg>
    </div>
  </div>
  <script>
${jsCode}
  </script>
</template>
`;
}

function buildRootHtml(): string {
  const sceneHosts = SCENES.map(
    (s, i) => `      <div
        id="${s.id}"
        class="clip"
        data-composition-id="${s.id}"
        data-composition-src="compositions/${s.id}.html"
        data-start="${fmtSec(s.startSec)}"
        data-duration="${fmtSec(s.durationSec)}"
        data-track-index="0"
        data-track-kind="graphics"
        data-width="1920"
        data-height="1080"
        style="z-index: ${i + 1};"
      ></div>`,
  ).join("\n");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>Grok Bot &amp; Allo — Launch Video</title>
    <script src="assets/lib/gsap.min.js"></script>
    <style>
      ${FONT_FACE_CSS}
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
        background: #F7F9FD;
        font-family: "Inter", sans-serif;
      }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${fmtSec(TOTAL_DURATION_SEC)}"
      data-width="1920"
      data-height="1080"
    >
${sceneHosts}
      <audio
        id="soundtrack"
        class="clip"
        src="assets/audio.m4a"
        data-start="0"
        data-duration="${fmtSec(TOTAL_DURATION_SEC)}"
        data-track-index="1"
        data-volume="1"
      ></audio>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
}

async function main(): Promise<void> {
  mkdirSync(resolve("compositions"), { recursive: true });

  for (const scene of SCENES) {
    const jsCode = await bundleScene(scene.entry);
    const html = buildSceneHtml(scene, jsCode);
    const outPath = resolve("compositions", `${scene.id}.html`);
    writeFileSync(outPath, html, "utf8");
    console.log(`Built compositions/${scene.id}.html (${(html.length / 1024).toFixed(1)} KB)`);
  }

  writeFileSync(resolve("index.html"), buildRootHtml(), "utf8");
  console.log("Built index.html");
}

await main();
