import {createScene, ease, wordReveal} from '@launch/kit';
import {AT, DMESG} from '../data/console';
import {TAKE} from '../geometry';
import {frameAt, melt, showFrame} from '../lib/fx';
import {BANNER_ROWS, DOTS, EXEC_CHARS, ROW} from './s03-guest';

const S = createScene('s03-guest', 30);
const FRAMES = 120;
const MELT = 93;
const log = S.$('#s03-log');
const blur = S.state({v: 0});

/* ------------------------------- the kernel log ------------------------------ */
// It prints faster than it can be read, as it does: three lines a frame.
DMESG.forEach((_, i) => S.at(Math.floor(i / 3), `#s03-log-${i}`, {opacity: i === AT.linux ? 1 : 0.32}));
const stop = (row: number, from: number, to: number, prev: number) => {
  S.tw(log, {y: [-prev * ROW, -row * ROW]}, from, to, ease.whip);
  S.keys(blur, 'v', [from, (from + to) / 2, to], [0, 9, 0], ease.inOut);
  S.at(Math.round((from + to) / 2), `#s03-log-${prev}`, {opacity: 0.32});
  S.at(Math.round((from + to) / 2), `#s03-log-${row}`, {opacity: 1});
};
stop(AT.wasm, 16, 24, AT.linux);
stop(AT.cpu, 32, 40, AT.wasm);
S.render(() => {
  log.style.filter = blur.v > 0.05 ? `blur(0px ${blur.v.toFixed(1)}px)` : 'none';
});

/* --------------------------------- the claims -------------------------------- */
// Switched on a word at a time, like the console above them; the earlier ones dim.
wordReveal(S, 's03-a', 4, {at: 4, style: 'on', gap: 2, fade: 2});
wordReveal(S, 's03-b', 3, {at: 20, style: 'on', gap: 2, fade: 2});
wordReveal(S, 's03-c', 5, {at: 36, style: 'on', gap: 2, fade: 2});
S.tw('#s03-a', {opacity: [1, 0.42]}, 20, 25, ease.quadOut);
S.tw('#s03-b', {opacity: [1, 0.42]}, 36, 41, ease.quadOut);
['#s03-a', '#s03-b', '#s03-c'].forEach((id, i) => {
  S.tw(id, {y: [0, -36], filter: ['blur(0px)', 'blur(10px)']}, 60 + i, 68 + i, ease.inOut);
  S.tw(id, {opacity: [i < 2 ? 0.42 : 1, 0]}, 60 + i, 68 + i, ease.inOut);
});
S.tw('#s03-window', {opacity: [1, 0]}, 60, 68, ease.inOut);

/* ------------------------------ the game is run ------------------------------ */
// The console that runs the game is cut into the game's own 160 columns before anything in it is
// timed, so each tween below reaches every column's copy.
const run = melt(S, S.$('#s03-run'), {lines: 200, seed: 21});
const steps = (n: number) => (t: number) => Math.floor(t * n + 1e-6) / n;
S.at(70, '#s03-run', {opacity: 1});
S.at(70, '#s03-term', {opacity: 0});
S.tw('.s03-cmd', {width: ['0ch', `${EXEC_CHARS}ch`]}, 70, 80, steps(EXEC_CHARS));
// Two lines a frame, then the dots, then the two lines that wait for them.
const dotsRow = BANNER_ROWS - 3;
for (let i = 0; i < BANNER_ROWS; i++) {
  S.at(i <= dotsRow ? 81 + Math.floor(i / 2) : 93, `.s03-ban-${i}`, {opacity: 1});
}
S.tw('.s03-dots', {width: ['0ch', `${DOTS}ch`]}, 86, 92, steps(DOTS));

/* ---------------------------------- the melt --------------------------------- */
run.leave(MELT, MELT + 27);
const game = S.$('#s03-game');
const clock = S.state({f: 0});
S.tw(clock, {f: [0, FRAMES]}, 0, FRAMES, ease.linear);
// The level stands still behind the wipe, as it does in the game, and starts as the last column clears.
S.render(() => showFrame(game, frameAt(TAKE.start + (Math.max(0, clock.f - 112) * 1000) / 30)));
S.done(FRAMES);
