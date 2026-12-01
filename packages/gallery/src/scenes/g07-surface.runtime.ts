import {createScene, grainJitter, lobeDrift, pop, spin} from '@launch/kit';

const S = createScene('g07-surface', 30);

[0, 1, 2, 3].forEach((i) => pop(S, `#g07-t${i}`, {at: i * 3, dur: 12, from: 0.94, blur: 10}));
lobeDrift(S, S.$('#g07-glow'), {from: 0, to: 100, amount: 3});
lobeDrift(S, S.$('#g07-liquid'), {from: 0, to: 100, amount: 9});
spin(S, S.$('#g07-rays'), {from: 0, to: 100});
grainJitter(S, S.$('#g07-grain'), {from: 0, to: 100});

S.done(100);
