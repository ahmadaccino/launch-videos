import {camera, createScene, pop, press, takeover} from '@launch/kit';
import {BUTTON, WORLD} from './g03-stage';

const S = createScene('g03-stage', 30);
const fill = S.$('#g03-fill');

const cam = camera(S, S.$('#g03-world'), {frame: [1920, 1080], x: WORLD.w / 2, y: WORLD.h / 2, zoom: 1.05});
pop(S, '#g03-card', {at: 0, dur: 14, from: 0.94, blur: 12});
pop(S, '#g03-button', {at: 6, dur: 14, from: 0.9, blur: 10});
cam.to(24, 46, {x: 660, y: 340, zoom: 1.9}).creep(46, 64, 0.025);
cam.to(64, 80, {x: BUTTON.x + BUTTON.w / 2, y: BUTTON.y + BUTTON.h / 2, zoom: 2.3});
press(S, '#g03-button', {at: 82, depth: 0.94});
S.at(90, fill, {display: 'block'});
takeover(S, fill, {
  at: 90,
  dur: 18,
  frame: [1920, 1080],
  box: () => {
    const p = cam.project(BUTTON.x, BUTTON.y);
    return {x: p.x, y: p.y, w: BUTTON.w * p.zoom, h: BUTTON.h * p.zoom, r: (BUTTON.h / 2) * p.zoom};
  },
});

S.done(110);
