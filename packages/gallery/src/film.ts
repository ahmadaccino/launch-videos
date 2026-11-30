import path from 'node:path';
import {buildFilm, defineFilm} from '@launch/kit/build';
import {g01Type} from './scenes/g01-type';
import {g02Shape} from './scenes/g02-shape';
import {g03Stage} from './scenes/g03-stage';
import {g04End} from './scenes/g04-end';

/** One short scene per family of pieces. Deliberately plain: it shows moves, not a look. */
export const film = defineFilm({
  id: 'kit-gallery',
  title: 'Launch kit gallery',
  width: 1920,
  height: 1080,
  fps: 30,
  background: '#f4f3f0',
  scenes: [g01Type, g02Shape, g03Stage, g04End],
});

await buildFilm(film, path.resolve(import.meta.dir, '..'));
