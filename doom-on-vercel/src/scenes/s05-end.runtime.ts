import {createScene, drift, ease, lift, lightBand, wordReveal} from '@launch/kit';
import {melt} from '../lib/fx';

const S = createScene('s05-end', 30);

// The band's core crosses the frame between frames 16 and 26; the dark follows its lower shoulder up.
lightBand(S, '#s05-band2', {at: 0, dur: 32, from: 1250, to: -1300, easing: ease.in});
lightBand(S, '#s05-band', {at: 2, dur: 30, from: 1200, to: -900, easing: ease.in});
const dark = S.$('#s05-dark');
const edge = S.state({y: 130});
S.render(() => {
  const mask = `linear-gradient(to top, #000 ${(100 - edge.y - 26).toFixed(2)}%, transparent ${(100 - edge.y).toFixed(2)}%)`;
  dark.style.maskImage = mask;
  dark.style.webkitMaskImage = mask;
});
S.tw(edge, {y: [130, -30]}, 4, 32, ease.in);

wordReveal(S, 's05-a', 3, {at: 20, style: 'blur', gap: 2, dur: 5});
wordReveal(S, 's05-b', 3, {at: 27, style: 'blur', gap: 2, dur: 5});
lift(S, '#s05-a', {at: 78, dur: 9});
lift(S, '#s05-b', {at: 79, dur: 9});
// The name arrives the way the game did.
melt(S, S.$('#s05-mark'), {seed: 35}).arrive(86, 102);
for (const [id, at] of [['#s05-credit', 100], ['#s05-url', 106]] as const) {
  S.tw(id, {opacity: [0, 1], y: [18, 0], filter: ['blur(8px)', 'blur(0px)']}, at, at + 14, ease.out);
  S.at(at + 14, id, {filter: 'none'});
}
drift(S, '#s05-group', {from: 86, to: 192, amount: 0.025});
S.done(192);
