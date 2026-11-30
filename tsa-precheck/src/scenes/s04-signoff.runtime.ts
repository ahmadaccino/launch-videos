import {createScene, drift, ease, lift, pop, rise} from '@launch/kit';

const S = createScene('s04-signoff', 30);

rise(S, '#s04-line', {at: 0, dur: 16, y: 24, blur: 14, scale: 0.96});
lift(S, '#s04-line', {at: 44, dur: 12, y: -36, blur: 10, scale: 1.03});

// The lockup arrives in the line's place and keeps drifting in through the hold.
drift(S, '#s04-group', {from: 54, to: 145, amount: 0.035});
pop(S, '#s04-mark', {at: 54, dur: 16, from: 0.9, blur: 12});
S.tw('#s04-invite', {opacity: [0, 1], scale: [0.94, 1], y: [14, 0], filter: ['blur(8px)', 'blur(0px)']}, 62, 78, ease.out);
S.at(78, '#s04-invite', {filter: 'none'});

S.done(145);
