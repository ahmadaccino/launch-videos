import {createScene, drawOn, gradientDrift, morphPath, softWipe} from '@launch/kit';
import {BUBBLE, PILL} from './g02-shape';

const S = createScene('g02-shape', 30);

gradientDrift(S, S.$('#g02-plate'), {from: 0, to: 90, x: [34, 62], y: [40, 58], angle: [0, 40]});
drawOn(S, '#g02-draw', {at: 6, dur: 20});
morphPath(S, S.$<SVGPathElement>('#g02-morph'), [PILL, BUBBLE], [20, 44]);
softWipe(S, S.$('#g02-line'), {at: 40, dur: 24});

S.done(90);
