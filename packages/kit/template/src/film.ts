import path from 'node:path';
import {buildFilm, defineFilm} from '@launch/kit/build';
import {FPS, HEIGHT, WIDTH, color} from './brand';
import {s01Open} from './scenes/s01-open';
import {s02End} from './scenes/s02-end';

/** Scenes in order. Each ends on the plate the next one starts on, so they meet on plain cuts. */
export const film = defineFilm({
  id: '__NAME__',
  title: '__NAME__',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  background: color.ground,
  scenes: [s01Open, s02End],
});

await buildFilm(film, path.resolve(import.meta.dir, '..'));
