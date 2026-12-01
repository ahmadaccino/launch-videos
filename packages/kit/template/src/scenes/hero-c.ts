import {css, defineScene, html} from '@launch/kit/build';
import {worlds} from '../world';

const world = worlds.c;

/**
 * Storyline C: its hero frame, as a still. Nothing moves until a storyline is picked.
 *
 * WORLD   what it is made of, and where in the subject that comes from
 * DEVICE  the picture that explains the idea
 * HERO    this frame, in one sentence
 * LINES   every authored word, in order
 * MOVE    the film's own transformation
 */
export const heroC = defineScene({
  id: 'hero-c',
  from: 120,
  frames: 60,
  runtime: 'src/scenes/hero-c.runtime.ts',
  css: css`
    #hero-c-ground { position: absolute; inset: 0; background: ${world.ground}; }
    #hero-c-letter { position: absolute; left: 120px; top: 120px; font-family: ${world.display}; font-size: 600px; font-weight: 800; line-height: 1; letter-spacing: -0.06em; color: ${world.ink}; }
    #hero-c-note { position: absolute; left: 150px; bottom: 120px; font-family: ${world.display}; font-size: 56px; font-weight: 500; letter-spacing: -0.02em; color: ${world.ink}; }
  `,
  html: html`
    <div id="hero-c-ground"></div>
    <div id="hero-c-letter">C</div>
    <div id="hero-c-note">Hero frame C: undecided</div>
  `,
});
