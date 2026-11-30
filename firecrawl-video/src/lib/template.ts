import path from "node:path";

export interface SceneCompositionSpec {
  id: string;
  filename: string;
  startSec: number;
  durationSec: number;
  css: string;
  html: string;
  runtimeEntry: string;
}

export async function bundleRuntime(entryPath: string): Promise<string> {
  const result = await Bun.build({
    entrypoints: [entryPath],
    target: "browser",
    format: "iife",
    minify: false,
    sourcemap: "none",
  });
  if (!result.success) {
    const msgs = result.logs.map((l) => l.message).join("\n");
    throw new Error(`Bun.build failed for ${entryPath}:\n${msgs}`);
  }
  const output = result.outputs[0];
  if (!output) {
    throw new Error(`No build output for ${entryPath}`);
  }
  return await output.text();
}

export async function renderSceneTemplate(spec: SceneCompositionSpec): Promise<string> {
  const js = await bundleRuntime(path.resolve(spec.runtimeEntry));
  return `<template>
  <style>
${spec.css}
  </style>
  <div id="root" data-composition-id="${spec.id}" data-width="1280" data-height="720">
${spec.html}
  </div>
  <script>
${js}
  </script>
</template>
`;
}
