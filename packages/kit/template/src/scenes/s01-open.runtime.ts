import {createScene, wordReveal} from '@launch/kit';
import {LINE} from './s01-open';

const S = createScene('s01-open', 30);
wordReveal(S, 's01-line', LINE.split(' ').length, {at: 4, style: 'blur'});
S.done(90);
