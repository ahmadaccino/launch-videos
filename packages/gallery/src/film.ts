import path from 'node:path';
import {buildFilm, defineFilm} from '@launch/kit/build';
import {g01Type} from './scenes/g01-type';
import {g02Shape} from './scenes/g02-shape';
import {g03Stage} from './scenes/g03-stage';
import {g04End} from './scenes/g04-end';
import {g05Words} from './scenes/g05-words';
import {g06Scale} from './scenes/g06-scale';
import {g07Surface} from './scenes/g07-surface';
import {g08Light} from './scenes/g08-light';

/**
 * One short scene per family of pieces. Deliberately plain: it shows moves, not a look.
 * The end card stays last; scenes are numbered in the order they were added.
 */
export const film = defineFilm({
  id: 'kit-gallery',
  title: 'Launch kit gallery',
  width: 1920,
  height: 1080,
  fps: 30,
  background: '#f4f3f0',
  scenes: [g01Type, g02Shape, g03Stage, g05Words, g06Scale, g07Surface, g08Light, g04End],
});

await buildFilm(film, path.resolve(import.meta.dir, '..'));
