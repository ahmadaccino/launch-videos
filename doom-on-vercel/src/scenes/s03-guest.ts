import {css, defineScene, escapeHtml, html} from '@launch/kit/build';
import {color, fireText, mono} from '../brand';
import {AT, BANNER, DMESG, EXEC} from '../data/console';
import {words, wordsCss} from '../lib/line';

export const ROW = 58;
export const EXEC_CHARS = EXEC.length;

/** The words in a log line that carry the claim beside it. */
const lit: Record<number, string> = {
  [AT.linux]: 'Linux version 7.3.4+',
  [AT.wasm]: 'wasm_clock',
  [AT.cpu]: 'kwemu: features fp asimd aes pmull sha1 sha2 crc32 atomics',
};
const logRow = (text: string, i: number) => {
  const mark = lit[i];
  const body = mark ? escapeHtml(text).replace(escapeHtml(mark), `<b>${escapeHtml(mark)}</b>`) : escapeHtml(text);
  return `<div id="s03-log-${i}" class="s03-row${mark ? ' key' : ''}">${body}</div>`;
};
const dots = BANNER.findIndex((l) => l.startsWith('R_Init'));
const banner = BANNER.map((text, i) => {
  if (i !== dots) {
    return `<div class="s03-brow s03-ban-${i}">${escapeHtml(text) || '&nbsp;'}</div>`;
  }
  const [head, tail] = [text.replace(/\.+$/, ''), text.match(/\.+$/)![0]];
  return `<div class="s03-brow s03-ban-${i}">${escapeHtml(head)}<span class="s03-dots">${tail}</span></div>`;
}).join('');
export const BANNER_ROWS = BANNER.length;
export const DOTS = BANNER[dots].match(/\.+$/)![0].length;

/**
 * Inside the function: the guest's own console, line for line, in four seconds.
 *
 *   0-11     the kernel log prints
 *   4-12     "It is real Linux" switches on, word by word
 *   16-24    the log runs on to the clock source; 20-26 "compiled to WebAssembly"
 *   32-40    on to the CPU; 36-46 "with an ARM64 CPU inside"; read to 60
 *   60-70    the three lines lift away, the log goes
 *   70-80    the command api/play.js runs is typed
 *   81-93    Doom starts up, in its own words; the refresh daemon's dots tick
 *   93-120   the console melts, as the game does it, and the level is behind it
 */
export const s03Guest = defineScene({
  id: 's03-guest',
  from: 176,
  frames: 120,
  runtime: 'src/scenes/s03-guest.runtime.ts',
  css: css`
    #s03-bg { position: absolute; inset: 0; background: ${color.black}; }
    .gf { position: absolute; left: 0; top: 0; width: 320px; height: 200px; background-image: url("assets/game/atlas.png"); background-repeat: no-repeat; image-rendering: pixelated; transform-origin: 0 0; }
    #s03-game { scale: 6 7.2; top: -360px; }
    #s03-term { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; background: ${color.black}; }
    #s03-window { position: absolute; left: 0; top: 60px; width: 1920px; height: ${ROW * 5}px; overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 22%, #000 78%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 22%, #000 78%, transparent 100%); }
    #s03-log { position: absolute; left: 140px; top: ${ROW * 2}px; width: 3000px; }
    .s03-row { height: ${ROW}px; font: 400 36px/${ROW}px ${mono}; color: ${color.muted}; white-space: pre; opacity: 0; }
    .s03-row b { font-weight: 400; }
    .s03-row.key b { background: ${fireText}; -webkit-background-clip: text; background-clip: text; color: transparent; }
    ${wordsCss()}
    #s03-run { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; background: ${color.black}; opacity: 0; }
    #s03-exec { position: absolute; left: 60px; top: 90px; width: 1840px; font: 400 40px/60px ${mono}; color: ${color.ink}; white-space: pre; }
    .s03-cmd, .s03-dots { display: inline-block; overflow: hidden; vertical-align: top; height: 60px; width: 0; }
    .s03-prompt { color: ${color.muted}; }
    .s03-brow { color: ${color.muted}; opacity: 0; height: 60px; }
  `,
  html: html`
    <div id="s03-bg"></div>
    <div id="s03-game" class="gf" data-layout-allow-overflow></div>
    <div id="s03-term" data-layout-allow-overflow>
      <div id="s03-window"><div id="s03-log">${DMESG.map(logRow).join('\n')}</div></div>
      ${words('s03-a', 'It is real Linux', {top: 360, size: 124, align: 'left', left: 134, lit: [3, 3]})}
      ${words('s03-b', 'compiled to WebAssembly', {top: 530, size: 124, align: 'left', left: 134, lit: [2, 2]})}
      ${words('s03-c', 'with an ARM64 CPU inside', {top: 700, size: 124, align: 'left', left: 134, lit: [2, 3]})}
    </div>
    <div id="s03-run" data-layout-allow-overflow>
      <div id="s03-exec"><div><span class="s03-prompt"># </span><span class="s03-cmd">${escapeHtml(EXEC)}</span></div>${banner}</div>
    </div>
  `,
});
