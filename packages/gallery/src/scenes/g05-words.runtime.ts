import {createScene, ease, karaoke, rise, wordReveal, wordSwap} from '@launch/kit';
import {ON, SAID, SLIDE, SWAPS} from './g05-words';

const S = createScene('g05-words', 30);
const n = (line: string) => line.split(' ').length;

wordReveal(S, 'g05-a', n(ON), {at: 4, style: 'on'});
wordReveal(S, 'g05-b', n(SLIDE), {at: 22, style: 'slide'});
S.tw('#g05-c', {opacity: [0, 1]}, 40, 46, ease.linear);
karaoke(S, 'g05-c', n(SAID), {at: 48, per: 5});
rise(S, '#g05-d', {at: 58, dur: 10, y: 20, blur: 8});
wordSwap(S, SWAPS.map((_, i) => `#g05-s${i}`), {at: [78, 98]});

S.done(130);
