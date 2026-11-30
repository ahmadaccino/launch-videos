import path from 'node:path';
import {buildFilm, defineFilm} from '@launch/kit/build';
import {FPS, HEIGHT, WIDTH, fonts} from './brand';
import {s01Ask} from './scenes/s01-ask';
import {s02Finder} from './scenes/s02-finder';
import {s03Location} from './scenes/s03-location';
import {s04Signoff} from './scenes/s04-signoff';

/**
 * "TSA PreCheck starts near you" (1920x1080, 30 fps, silent).
 *
 * Each scene ends on the plate the next one starts on (navy, then near-white,
 * then navy again), so the scenes meet on plain cuts.
 */
export const film = defineFilm({
  id: 'tsa-precheck',
  title: 'TSA PreCheck starts near you',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  background: '#ffffff',
  sharedCss: fonts,
  scenes: [s01Ask, s02Finder, s03Location, s04Signoff],
});

await buildFilm(film, path.resolve(import.meta.dir, '..'));
