import {createScene, dimShift, ease, landFrom, whipOut} from '@launch/kit';

const S = createScene('g06-scale', 30);

landFrom(S, '#g06-a', {at: 0});
dimShift(S, '#g06-a', {at: 32, y: -110});
S.init('#g06-b', {opacity: 0});
S.at(33, '#g06-b', {opacity: 1});
S.tw('#g06-b', {y: [35, 0]}, 33, 49, ease.quint);
whipOut(S, '#g06-group', {at: 70});

S.done(76);
