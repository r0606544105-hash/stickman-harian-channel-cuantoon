// Pria itu langsung duduk tegak.
import { C } from './lib/common.js';
import { tvSet } from './s06.js';
export const meta = { mode: '3d', world: { sky: { top: '#0d1b4a', bottom: '#2b4a9a' }, ambient: 0.45, shadow: 0.2 }, grade: { vignette: 0.32, tint: { color: '#2b3f8a', amount: 0.18 } } };
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  tvSet(S);
  const tD = w(3);
  const guy = W.character({ id: 'guy', pos: [0.4, 0, -2.35], yaw: 0, style: C.guy });
  guy.act([{ t: 0, pose: 'sit' }, { t: tD, pose: 'surprised', blend: 0.12 }]);
  guy.face([{ t: 0, eyes: 'half', mouth: 'flat' }, { t: tD, eyes: 'wide', mouth: 'o', brows: 'raised' }]);
  cam.shot(0, { target: guy, yaw: 15, pitch: 4, dist: 2.2, fov: 44 });
  cam.shot(tD, { target: guy, yaw: 0, pitch: 0, dist: 1.3, fov: 38, ease: 'whip' });
  cam.shot(duration + 0.4, { target: guy, yaw: -8, pitch: 0, dist: 1.2, fov: 38 });
  cam.shake(tD, 0.35, 0.04);
}
