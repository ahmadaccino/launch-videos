import {createScene, ease, lift, lobeDrift, rise, softWipe, whipOut, wordReveal} from '@launch/kit';
import {melt} from '../lib/fx';

const S = createScene('s01-why', 30);

// The claim: its first row is the opening frame, the second slides to a stop under it.
wordReveal(S, 's01-b', 4, {at: 2, style: 'slide', gap: 4, dur: 12});
whipOut(S, '#s01-cant', {at: 56, dur: 6, y: -520, fade: true});

// How: the only light in the scene comes up under it.
melt(S, S.$('#s01-saw'), {seed: 6}).arrive(60, 74).leave(104, 114);
const proof = S.$('#s01-proof');
S.at(72, proof, {opacity: 1});
softWipe(S, proof, {at: 72, dur: 10, feather: 10, easing: ease.linear});
S.tw(proof, {opacity: [1, 0]}, 104, 108, ease.linear);
S.tw('#s01-glow-wrap', {opacity: [0, 1]}, 56, 76, ease.soft);
S.tw('#s01-glow-wrap', {opacity: [1, 0]}, 162, 176, ease.inOut);
lobeDrift(S, S.$('#s01-glow'), {from: 52, to: 176, amount: 4});

// The proof resolves a row at a time, in the place the claim stood.
rise(S, '#s01-q1', {at: 112, dur: 16, y: 28, scale: 0.97});
rise(S, '#s01-q2', {at: 117, dur: 16, y: 28, scale: 0.97});
lift(S, '#s01-q1', {at: 166, dur: 9});
lift(S, '#s01-q2', {at: 167, dur: 9});
S.done(176);
