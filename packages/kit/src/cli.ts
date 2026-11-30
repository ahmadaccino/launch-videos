#!/usr/bin/env bun
/**
 * lv: the same commands in every film.
 *
 *   lv build              build index.html and compositions/ from src/ (when the film has a build)
 *   lv dev                build, then the HyperFrames preview
 *   lv lint | lv check    build, then HyperFrames lint / the full check gate
 *   lv snapshot [args]    build, then stills of the film (see `hyperframes snapshot --help`)
 *   lv render [args]      build, then render to the film's output file
 *   lv diff [args]        score the film against its reference video, frame by frame
 *
 *   lv new <name>         (at the repository root) a new film folder from the starter, added to the workspace
 *
 * A film's package.json carries its settings:
 *   "launch": { "hyperframes": "0.10.2", "fps": 30, "out": "out/film.mp4", "ref": "ref/source.mp4", "build": "bun src/film.ts" }
 */
import {existsSync} from 'node:fs';
import path from 'node:path';

type Launch = {hyperframes?: string; fps?: number | string; out?: string; ref?: string; build?: string};

import {cp, readdir} from 'node:fs/promises';

if (process.argv[2] === 'new') {
  const name = process.argv[3];
  const repo = path.resolve(import.meta.dir, '..', '..', '..');
  if (!name || !/^[a-z0-9][a-z0-9-]*$/.test(name)) {
    console.error('usage: lv new <name>   (lowercase letters, digits and hyphens)');
    process.exit(1);
  }
  const dest = path.join(repo, name);
  if (existsSync(dest)) {
    console.error(`lv new: ${name} already exists`);
    process.exit(1);
  }
  await cp(path.join(import.meta.dir, '..', 'template'), dest, {recursive: true});
  const walk = async (dir: string): Promise<string[]> =>
    (await Promise.all((await readdir(dir, {withFileTypes: true})).map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])))).flat();
  for (const file of await walk(dest)) {
    await Bun.write(file, (await Bun.file(file).text()).replaceAll('__NAME__', name));
  }
  const rootPkg = path.join(repo, 'package.json');
  const pkg = await Bun.file(rootPkg).json();
  pkg.workspaces.push(name);
  await Bun.write(rootPkg, `${JSON.stringify(pkg, null, 2)}\n`);
  console.log(`created ${name}/ and added it to the workspace. Next: bun install && cd ${name} && bun run dev`);
  process.exit(0);
}

const film = process.cwd();
const pkgPath = path.join(film, 'package.json');
if (!existsSync(pkgPath)) {
  console.error('lv: run this inside a film folder');
  process.exit(1);
}
const launch: Launch = (await Bun.file(pkgPath).json()).launch ?? {};
const root = path.resolve(import.meta.dir, '..', '..', '..');
const launcher = path.join(root, '.agents', 'skills', 'hyperframes', 'scripts', 'plugin-cli.mjs');

const run = async (cmd: string[]) => {
  const proc = Bun.spawn(cmd, {cwd: film, stdio: ['inherit', 'inherit', 'inherit']});
  const code = await proc.exited;
  if (code !== 0) {
    process.exit(code);
  }
};
const hyperframes = (args: string[]) =>
  run(['node', launcher, ...(launch.hyperframes ? ['--cli-version', launch.hyperframes] : []), ...args]);
const build = async () => {
  if (launch.build) {
    await run(['sh', '-c', launch.build]);
  }
};
const has = (args: string[], ...flags: string[]) => args.some((a) => flags.some((f) => a === f || a.startsWith(`${f}=`)));

const [command, ...args] = process.argv.slice(2);
switch (command) {
  case 'build':
    if (!launch.build) {
      console.log('nothing to build: this film is authored directly in index.html and compositions/');
    }
    await build();
    break;
  case 'dev':
    await build();
    await hyperframes(['preview', ...args]);
    break;
  case 'lint':
  case 'check':
  case 'snapshot':
    await build();
    await hyperframes([command, ...args]);
    break;
  case 'render': {
    await build();
    const extra = [...args];
    if (launch.fps && !has(extra, '--fps')) {
      extra.push('--fps', String(launch.fps));
    }
    if (launch.out && !has(extra, '-o', '--output')) {
      extra.push('-o', launch.out);
    }
    await hyperframes(['render', ...extra]);
    break;
  }
  case 'diff': {
    if (!launch.ref && !args.length) {
      console.error('lv diff: set "launch.ref" in package.json, or pass the reference video');
      process.exit(1);
    }
    // An argument that is a file or folder is the caller's own reference or render.
    const positional = args.filter((a) => !a.startsWith('-') && existsSync(path.resolve(film, a)));
    await build();
    await hyperframes(['diff', ...(positional.length ? [] : [launch.ref!, '.']), ...args]);
    break;
  }
  default:
    console.log('usage: lv <build|dev|lint|check|snapshot|render|diff> [hyperframes options]');
    process.exit(command ? 1 : 0);
}
