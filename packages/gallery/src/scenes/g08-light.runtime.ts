import {createScene, ease, flood, iris, lightBand, shimmer} from '@launch/kit';

const S = createScene('g08-light', 30);

shimmer(S, S.$('#g08-status'), {at: 4});
shimmer(S, S.$('#g08-row-light'), {at: 12});
S.tw('#g08-word', {backgroundPosition: ['0% 50%', '100% 50%']}, 10, 60, ease.inOut);
iris(S, S.$('#g08-panel'), {at: 30, x: 360, y: 220, radius: 430});
lightBand(S, '#g08-band', {at: 50, from: 1200, to: -760});
flood(S, '#g08-dot', {at: 84, size: 1100});

S.done(110);
