import {count, createScene, inlineSwap, typeOn, wordReveal} from '@launch/kit';
import {LINE, TYPED} from './g01-type';

const S = createScene('g01-type', 30);
const words = LINE.split(' ').length;

wordReveal(S, 'g01-a', words, {at: 2, style: 'blur'});
wordReveal(S, 'g01-b', words, {at: 8, style: 'rise'});
wordReveal(S, 'g01-c', words, {at: 14, style: 'ink'});
typeOn(S, [...TYPED].map((_, i) => `#g01-d-${i}`), {at: 36, per: 19 / TYPED.length});
inlineSwap(S, S.$('#g01-slot'), {at: 60, width: 330});
count(S, S.$('#g01-n'), {at: 70, dur: 30, from: 0, to: 30000, format: (n) => `${Math.round(n).toLocaleString('en-US')}+`});

S.done(110);
