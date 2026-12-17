// HOOK: pria beli jeans baru lalu protes ke penjual.
import { C, shop, drawJeans } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.63, shadow: 0.2 }, grade: { vignette: 0.22, light: { at: [0.9, 0.05], color: 'rgba(255,214,150,0.25)' } } };
export function cast(S) {
  const { W } = S;
  const guy = W.character({ id: 'guy', pos: [-0.6, 0, -0.6], yaw: 30, style: C.guy });
  const sel = W.character({ id: 'sel', pos: [0.9, 0, -2.2], yaw: -20, style: C.seller });
  return { guy, sel };
}
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  shop(S);
  const { guy, sel } = cast(S);
  const tJ = w(4), tP = w(7);
  guy.act([{ t: 0, pose: 'walk' }, { t: tJ, pose: 'idle', blend: 0.2 }, { t: tP, pose: 'angry', blend: 0.2 }]);
  guy.move([{ t: 0, v: [-2.6, 0, 0.4] }, { t: tJ, v: [-0.6, 0, -0.6], ease: 'outSine' }]);
  guy.hold = [{ hand: 'both', grip: 0.1, from: 0, to: duration + 1, draw: (ctx) => drawJeans(ctx, 0, -0.06, 0.3) }];
  guy.face([{ t: 0, eyes: 'happy', mouth: 'smile' }, { t: tP, eyes: 'angry', mouth: 'open', brows: 'angry', look: [1, 0] }]);
  guy.talk([[tP, duration]]);
  sel.act([{ t: 0, pose: 'idle' }]); sel.face([{ t: 0, eyes: 'normal', mouth: 'smile', look: [-1, 0] }]);
  cam.shot(0, { target: [0, 1.2, -1.2], yaw: 25, pitch: 12, dist: 5.6, fov: 50 });
  cam.shot(tJ, { target: guy, yaw: 10, pitch: 4, dist: 2.4, fov: 46 });
  cam.hold(tJ, 0.3);
  cam.shot(duration + 0.4, { target: guy, yaw: -15, pitch: 0, dist: 1.8, fov: 42, ease: 'outCubic' });
}
