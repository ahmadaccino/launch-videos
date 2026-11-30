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
 * A film's package.json carries its settings:
 *   "launch": { "hyperframes": "0.10.2", "fps": 30, "out": "out/film.mp4", "ref": "ref/source.mp4", "build": "bun src/film.ts" }
 */
import {existsSync} from 'node:fs';
import path from 'node:path';

type Launch = {hyperframes?: string; fps?: number | string; out?: string; ref?: string; build?: string};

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
