import {createScene, endCard} from '@launch/kit';

const S = createScene('s02-end', 30);
endCard(S, {mark: '#s02-mark', line: '#s02-line', at: 0, hold: 66});
S.done(90);
