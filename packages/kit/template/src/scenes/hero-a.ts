import {css, defineScene, html} from '@launch/kit/build';
import {worlds} from '../world';

const world = worlds.a;

/**
 * Storyline A: its hero frame, as a still. Nothing moves until a storyline is picked.
 *
 * WORLD   what it is made of, and where in the subject that comes from
 * DEVICE  the picture that explains the idea
 * HERO    this frame, in one sentence
 * LINES   every authored word, in order
 * MOVE    the film's own transformation
 */
export const heroA = defineScene({
  id: 'hero-a',
  from: 0,
  frames: 60,
  runtime: 'src/scenes/hero-a.runtime.ts',
  css: css`
    #hero-a-ground { position: absolute; inset: 0; background: ${world.ground}; }
    #hero-a-letter { position: absolute; left: 120px; top: 120px; font-family: ${world.display}; font-size: 600px; font-weight: 800; line-height: 1; letter-spacing: -0.06em; color: ${world.ink}; }
    #hero-a-note { position: absolute; left: 150px; bottom: 120px; font-family: ${world.display}; font-size: 56px; font-weight: 500; letter-spacing: -0.02em; color: ${world.ink}; }
  `,
  html: html`
    <div id="hero-a-ground"></div>
    <div id="hero-a-letter">A</div>
    <div id="hero-a-note">Hero frame A: undecided</div>
  `,
});
