// Malamnya dia nonton film koboi.
import { livingRoom } from './lib/livingroom.js';
import { C } from './lib/common.js';
import { tvPicture } from './s07.js';
export const meta = { mode: '3d', world: { sky: { top: '#0d1b4a', bottom: '#2b4a9a' }, ambient: 0.45, shadow: 0.2 }, grade: { vignette: 0.32, tint: { color: '#2b3f8a', amount: 0.18 } } };
export function tvSet(S) {
  const { W } = S;
  const L = livingRoom(S, { night: true });
  W.box({ pos: [0.4, 0, 0.9], size: [1.6, 0.5, 0.45], color: '#5a3a22' });
  W.box({ pos: [0.4, 0.5, 0.95], size: [1.4, 0.8, 0.08], color: '#16161c' });
  W.sprite({ mode: 'fixed', pos: [0.4, 0.55, 0.9], rot: [0, 180, 0], size: [1.28, 0.7], anchor: 'bottom', texStatic: false, texRes: 320,
    draw: (ctx, t) => { ctx.save(); ctx.translate(-0.64, -0.7); ctx.scale(1.28 / 1080, 0.7 / 600); tvPicture(S, ctx, t + 100, 1080, 600); ctx.restore(); } });
  W.light({ pos: [0.4, 0.9, 0.6], color: '#9fd0ff', radius: 2.4, intensity: 0.8 });
  return L;
}
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  tvSet(S);
  const guy = W.character({ id: 'guy', pos: [0.4, 0, -2.35], yaw: 0, style: C.guy });
  guy.act([{ t: 0, pose: 'sit' }]);
  guy.face([{ t: 0, eyes: 'half', mouth: 'flat', look: [0, 0] }, { t: w(3), eyes: 'normal', mouth: 'smile' }]);
  cam.shot(0, { target: [0.4, 0.8, -0.8], yaw: 75, pitch: 14, dist: 4.2, fov: 50 });
  cam.shot(w(3), { target: guy, yaw: 45, pitch: 8, dist: 2.6, fov: 46 });
  cam.hold(w(3), 0.25);
  cam.shot(duration + 0.4, { target: guy, yaw: 20, pitch: 4, dist: 1.6, fov: 42, ease: 'outCubic' });
}
