import {css, defineScene, html} from '@launch/kit/build';
import {worlds} from '../world';

const world = worlds.b;

/**
 * Storyline B: its hero frame, as a still. Nothing moves until a storyline is picked.
 *
 * WORLD   what it is made of, and where in the subject that comes from
 * DEVICE  the picture that explains the idea
 * HERO    this frame, in one sentence
 * LINES   every authored word, in order
 * MOVE    the film's own transformation
 */
export const heroB = defineScene({
  id: 'hero-b',
  from: 60,
  frames: 60,
  runtime: 'src/scenes/hero-b.runtime.ts',
  css: css`
    #hero-b-ground { position: absolute; inset: 0; background: ${world.ground}; }
    #hero-b-letter { position: absolute; left: 120px; top: 120px; font-family: ${world.display}; font-size: 600px; font-weight: 800; line-height: 1; letter-spacing: -0.06em; color: ${world.ink}; }
    #hero-b-note { position: absolute; left: 150px; bottom: 120px; font-family: ${world.display}; font-size: 56px; font-weight: 500; letter-spacing: -0.02em; color: ${world.ink}; }
  `,
  html: html`
    <div id="hero-b-ground"></div>
    <div id="hero-b-letter">B</div>
    <div id="hero-b-note">Hero frame B: undecided</div>
  `,
});
