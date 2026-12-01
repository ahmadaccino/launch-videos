import path from 'node:path';
import {buildFilm, defineFilm} from '@launch/kit/build';
import {FPS, HEIGHT, WIDTH, color, fonts} from './brand';
import {s01Why} from './scenes/s01-why';
import {s03Guest} from './scenes/s03-guest';
import {s04Wire} from './scenes/s04-wire';
import {s05End} from './scenes/s05-end';

/**
 * "Doom on Vercel" (1920 x 1080, 30 fps, silent).
 *
 * Claim and proof. Every player gets their own Linux machine, booted inside one function call;
 * to prove it, it runs Doom. Then the guest's own console, the game, what it runs inside, and
 * the way its frames get out. Scenes meet on plain cuts, each ending on the next one's plate.
 */
export const film = defineFilm({
  id: 'doom-on-vercel',
  title: 'Doom on Vercel',
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  background: color.black,
  sharedCss: fonts,
  scenes: [s01Why, s03Guest, s04Wire, s05End],
});

await buildFilm(film, path.resolve(import.meta.dir, '..'));
