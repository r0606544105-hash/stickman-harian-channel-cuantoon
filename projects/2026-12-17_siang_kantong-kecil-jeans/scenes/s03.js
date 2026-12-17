// Penjualnya cuma senyum.
import { shop, drawJeans } from './lib/common.js';
import { cast } from './s01.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.63, shadow: 0.2 }, grade: { vignette: 0.26 } };
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  shop(S);
  const { guy, sel } = cast(S);
  const tS = w(2);
  guy.act([{ t: 0, pose: 'angry' }]); guy.face([{ t: 0, eyes: 'angry', mouth: 'frown', brows: 'angry', look: [1, 0] }]);
  guy.hold = [{ hand: 'both', grip: 0.1, from: 0, to: 99, draw: (ctx) => drawJeans(ctx, 0, -0.06, 0.3) }];
  sel.act([{ t: 0, pose: 'idle' }, { t: tS, pose: 'handsHips', blend: 0.3 }]);
  sel.face([{ t: 0, eyes: 'normal', mouth: 'flat' }, { t: tS, eyes: 'happy', mouth: 'smirk', brows: 'raised' }]);
  W.particles({ origin: [0.9, 1.2, -2.3], spread: [0.6, 0.6, 0.1], count: 10, velocity: [0, 0.3, 0], gravity: 0, life: 1.4, size: 0.022, color: '#ffd23f', kind: 'dot', start: tS, loop: true });
  cam.shot(0, { target: sel, yaw: -20, pitch: 4, dist: 2.6, fov: 46 });
  cam.shot(tS, { target: sel, yaw: 0, pitch: -6, dist: 1.6, fov: 40, ease: 'outCubic' });
  cam.shot(duration + 0.4, { target: sel, yaw: 12, pitch: -8, dist: 1.5, fov: 40 });
}
