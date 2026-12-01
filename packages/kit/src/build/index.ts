import {mkdir, readdir, unlink} from 'node:fs/promises';
import path from 'node:path';
import * as self from './index';

/** One scene: a sub-composition with its own timeline. Times are in frames. */
export type SceneSpec = {
  /** Also the file name, the host id and the timeline key. Prefix element ids with it. */
  readonly id: string;
  readonly from: number;
  readonly frames: number;
  readonly css: string;
  readonly html: string;
  /** Path of the browser script that builds the timeline, relative to the film folder. */
  readonly runtime: string;
};

export type FilmSpec = {
  readonly id: string;
  readonly title: string;
  readonly width: number;
  readonly height: number;
  readonly fps: number;
  readonly background: string;
  /** `@font-face` rules and anything else every scene needs. */
  readonly sharedCss?: string;
  readonly scenes: readonly SceneSpec[];
  /** HyperFrames variables for the Studio panel. */
  readonly variables?: readonly object[];
  /** Extra markup inside the root: audio, video plates. */
  readonly media?: string;
};

export {bandCss, gradientTextCss, grainCss, lobes, shimmerCss, shimmerTextCss, streaks, streaksCss} from './surfaces';

export const defineScene = (scene: SceneSpec) => scene;
export const defineFilm = (film: FilmSpec) => film;

/** Dedent a template literal so generated files stay readable. */
export const html = (strings: TemplateStringsArray, ...values: unknown[]) => {
  const raw = strings.reduce((out, part, i) => out + part + (i < values.length ? String(values[i]) : ''), '');
  const lines = raw.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length));
  return lines.map((l) => l.slice(indent)).join('\n');
};
export const css = html;

/** Inline style string from an object, for markup generated from data. */
export const style = (props: Record<string, string | number | undefined>) =>
  Object.entries(props)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}:${typeof v === 'number' ? `${v}px` : v}`)
    .join(';');

/** Split text into one element per character, written into the markup so nothing is created at render time. */
export const splitChars = (text: string, idPrefix: string, className = 'ch') =>
  [...text].map((ch, i) => `<span id="${idPrefix}-${i}" class="${className}">${ch === ' ' ? '&nbsp;' : escapeHtml(ch)}</span>`).join('');

/** Split text into one element per word. */
export const splitWords = (text: string, idPrefix: string, className = 'word') =>
  text
    .split(' ')
    .map((word, i) => `<span id="${idPrefix}-${i}" class="${className}">${escapeHtml(word)}</span>`)
    .join(' ');

export const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const indent = (text: string, spaces: number) =>
  text
    .split('\n')
    .map((line) => (line ? ' '.repeat(spaces) + line : line))
    .join('\n');

/**
 * Scenes share one copy of the kit (assets/vendor/launch-kit.js). A scene script
 * may also import constants from its own markup file; the build-only helpers it
 * pulls in with them are replaced by inert stand-ins. The stand-ins are listed
 * from this module's own exports, so a new helper can never be missing from them.
 */
const inertBuild = () => {
  const identity = new Set(['defineScene', 'defineFilm', 'escapeHtml']);
  const entries = Object.keys(self)
    .sort()
    .map((name) => `${name}: ${name === 'buildFilm' ? 'async () => {}' : identity.has(name) ? 'same' : 'text'}`);
  return `const text = () => ""; const same = (value) => value; module.exports = {${entries.join(', ')}};`;
};
const kitFromGlobal: import('bun').BunPlugin = {
  name: 'launch-kit-global',
  setup(build) {
    build.onResolve({filter: /^@launch\/kit(\/build)?$/}, (args) => ({path: args.path, namespace: 'launch-kit'}));
    build.onLoad({filter: /.*/, namespace: 'launch-kit'}, (args) => ({
      loader: 'js',
      contents: args.path.endsWith('/build') ? inertBuild() : 'module.exports = window.LaunchKit;',
    }));
  },
};

/**
 * Ids that would break the film at run time, caught when it is built: one used twice, or an
 * element sharing a scene's own id (a scene script that looks it up gets the scene's host).
 */
const checkIds = (film: FilmSpec) => {
  const scenes = new Set(film.scenes.map((scene) => scene.id));
  const owner = new Map<string, string>();
  const parts = [...film.scenes.map((scene) => ({where: scene.id, markup: scene.html})), {where: 'the film\'s media', markup: film.media ?? ''}];
  for (const {where, markup} of parts) {
    for (const [, id] of markup.matchAll(/(?<![\w-])id="([^"]+)"/g)) {
      if (id === 'root' || id === 'main' || scenes.has(id)) {
        throw new Error(`${where}: an element has the id "${id}", which ${scenes.has(id) ? 'is also the id of a scene' : 'the film reserves'}. Rename the element.`);
      }
      const first = owner.get(id);
      if (first) {
        throw new Error(`${where}: the id "${id}" is already used in ${first === where ? 'this scene' : first}. Ids are unique across the film: prefix each with its scene's id.`);
      }
      owner.set(id, where);
    }
  }
};

const bundle = async (entry: string, plugins: import('bun').BunPlugin[] = []) => {
  const result = await Bun.build({entrypoints: [entry], target: 'browser', format: 'iife', minify: false, sourcemap: 'none', plugins});
  if (!result.success) {
    throw new Error(`build failed for ${entry}:\n${result.logs.map((l) => l.message).join('\n')}`);
  }
  return result.outputs[0].text();
};

/**
 * Write a film as a HyperFrames project: `index.html` mounts one host per scene,
 * `compositions/<id>.html` holds each scene's styles, markup and timeline.
 * These files are build output; edit `src/`.
 */
export const buildFilm = async (film: FilmSpec, dir: string) => {
  const s = (frames: number) => +(frames / film.fps).toFixed(6);
  const total = Math.max(...film.scenes.map((scene) => scene.from + scene.frames));
  checkIds(film);
  await mkdir(path.join(dir, 'compositions'), {recursive: true});
  // A scene that has left the film takes its built composition with it.
  for (const name of await readdir(path.join(dir, 'compositions'))) {
    const file = path.join(dir, 'compositions', name);
    if (name.endsWith('.html') && !film.scenes.some((scene) => `${scene.id}.html` === name) && (await Bun.file(file).text()).startsWith('<!-- Built from ')) {
      await unlink(file);
    }
  }
  await mkdir(path.join(dir, 'assets', 'vendor'), {recursive: true});
  const gsap = Bun.file(path.join(path.dirname(Bun.resolveSync('gsap/package.json', import.meta.dir)), 'dist', 'gsap.min.js'));
  await Bun.write(path.join(dir, 'assets', 'vendor', 'gsap.min.js'), gsap);
  await Bun.write(path.join(dir, 'assets', 'vendor', 'launch-kit.js'), await bundle(path.join(import.meta.dir, '..', 'runtime', 'global.ts')));

  for (const scene of film.scenes) {
    const script = await bundle(path.resolve(dir, scene.runtime), [kitFromGlobal]);
    const file = `<!-- Built from ${scene.runtime.replace(/\.runtime\.ts$/, '.ts')}; edit the source, not this file. -->
<template>
  <style>
${indent(film.sharedCss ?? '', 4)}
    #root {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
${indent(scene.css, 4)}
  </style>
  <div id="root" data-composition-id="${scene.id}" data-width="${film.width}" data-height="${film.height}">
${indent(scene.html, 4)}
  </div>
  <script>
${script}
  </script>
</template>
`;
    await Bun.write(path.join(dir, 'compositions', `${scene.id}.html`), file);
  }

  const hosts = film.scenes
    .map(
      (scene, i) => `      <div
        id="${scene.id}"
        class="clip"
        data-composition-id="${scene.id}"
        data-composition-src="compositions/${scene.id}.html"
        data-start="${s(scene.from)}"
        data-duration="${s(scene.frames)}"
        data-track-index="0"
        data-track-kind="graphics"
        data-width="${film.width}"
        data-height="${film.height}"
        style="z-index: ${i + 1}"
      ></div>`,
    )
    .join('\n');
  const variables = film.variables?.length ? `\n  data-composition-variables='${JSON.stringify(film.variables).replace(/'/g, '&#39;')}'` : '';
  const index = `<!doctype html>
<!-- Built from src/film.ts; edit the source, not this file. -->
<html lang="en"${variables}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${film.width}, height=${film.height}" />
    <title>${escapeHtml(film.title)}</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <script src="assets/vendor/launch-kit.js"></script>
    <style>
${indent(film.sharedCss ?? '', 6)}
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      html,
      body {
        width: ${film.width}px;
        height: ${film.height}px;
        overflow: hidden;
        background: ${film.background};
      }
      #root {
        position: relative;
        width: ${film.width}px;
        height: ${film.height}px;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${s(total)}"
      data-fps="${film.fps}"
      data-width="${film.width}"
      data-height="${film.height}"
    >
${hosts}${film.media ? `\n${indent(film.media, 6)}` : ''}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
  await Bun.write(path.join(dir, 'index.html'), index);
  console.log(`built ${film.id}: ${film.scenes.length} scenes, ${total} frames (${s(total)} s) at ${film.fps} fps`);
};
