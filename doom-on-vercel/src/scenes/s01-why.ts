import {css, defineScene, html, lobes} from '@launch/kit/build';
import {color, fire, mono} from '../brand';
import {line, lineCss, words, wordsCss} from '../lib/line';

/** api/play.js, line 55: the one call that boots the guest. */
export const PROOF_CALL = 'vm = await createKernel({ mounts: { "/mnt/game": {';

/**
 * The pitch, in three lines.
 *
 *   0-24     "Every player gets" is there from the first frame; "their own Linux machine" slides in
 *   24-56    read it; 56-62 thrown off
 *   60-74    the glow comes up and "booted inside one function call" melts in, with the call itself
 *            written under it
 *   74-104   read it; 104-114 it melts away
 *   112-133  "To prove it," / "it runs Doom" resolve out of a blur, the second row a beat after
 *            the first; read to 166; 166-176 they lift away
 */
export const s01Why = defineScene({
  id: 's01-why',
  from: 0,
  frames: 176,
  runtime: 'src/scenes/s01-why.runtime.ts',
  css: css`
    #s01-bg { position: absolute; inset: 0; background: ${color.black}; }
    /* The session's frames are read while the first scene plays, so they are there when the game appears. */
    #s01-preload { position: absolute; left: 0; top: 0; width: 2px; height: 2px; opacity: 0; }
    #s01-glow-wrap { position: absolute; inset: 0; opacity: 0; }
    ${lineCss()}
    ${wordsCss()}
    #s01-proof { position: absolute; left: 0; width: 1920px; top: 640px; text-align: center; font: 400 40px/56px ${mono}; color: ${color.muted}; white-space: nowrap; opacity: 0; }
  `,
  html: html`
    <div id="s01-bg"></div>
    <img id="s01-preload" src="assets/game/atlas.png" alt="" data-layout-ignore />
    <div id="s01-glow-wrap">
      ${lobes('s01-glow', [
        {color: fire.blood, x: 30, y: 108, w: 70, h: 60},
        {color: fire.red, x: 62, y: 112, w: 56, h: 44},
        {color: fire.orange, x: 50, y: 118, w: 34, h: 30},
      ], {blur: 110})}
    </div>
    <div id="s01-cant">
      ${words('s01-a', 'Every player gets', {top: 356, size: 150})}
      ${words('s01-b', 'their own Linux machine', {top: 526, size: 150, lit: [2, 3]})}
    </div>
    ${line('s01-saw', 'booted inside <b>one function call</b>', {top: 396, size: 128})}
    <div id="s01-proof">${PROOF_CALL}</div>
    ${words('s01-q1', 'To prove it,', {top: 356, size: 150})}
    ${words('s01-q2', 'it runs Doom', {top: 526, size: 150, lit: [2, 2]})}
  `,
});
