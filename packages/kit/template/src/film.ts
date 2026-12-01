import path from 'node:path';
import {buildFilm, defineFilm} from '@launch/kit/build';
import {heroA} from './scenes/hero-a';
import {heroB} from './scenes/hero-b';
import {heroC} from './scenes/hero-c';
import {FPS, HEIGHT, WIDTH, worlds} from './world';

/**
 * To begin with, the film is three stills: the hero frame of each storyline in STORYLINES.md.
 * `bun run snapshot -- --at 1,3,5` writes them. When one is picked, these are replaced by its
 * scenes, in order; a scene hands over on the plate, or the object, that the next one starts with.
 */
export const film = defineFilm({
  id: '__NAME__',
  title: '__NAME__',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  background: worlds.a.ground,
  scenes: [heroA, heroB, heroC],
});

await buildFilm(film, path.resolve(import.meta.dir, '..'));
