import {createScene, endCard} from '@launch/kit';

const S = createScene('g04-end', 30);
endCard(S, {mark: '#g04-mark', line: '#g04-line', group: '#g04-group', at: 0, hold: 66, creep: 0.03});
S.done(90);
