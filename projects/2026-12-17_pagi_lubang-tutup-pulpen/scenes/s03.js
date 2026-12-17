// Jawaban santai: "Jabata. Jangan banyak tanya. Lihat aja nanti." (aura farming)
import { C, studio } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.6, shadow: 0.2 },
  grade: { vignette: 0.28, light: { at: [0.5, 0.2], color: 'rgba(255,220,120,0.25)' } } };
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  studio(S);
  const tJab = w(4), tJangan = w(5), tLihat = w(8);
  const des = W.character({ id: 'des', pos: [-0.25, 0, -1.05], yaw: 0, style: C.designer });
  des.act([{ t: 0, pose: 'idle' }, { t: tJab, pose: 'handsHips', blend: 0.25 }, { t: tJangan, pose: 'wave', speed: 0.8, blend: 0.25 }, { t: tLihat, pose: 'pointUp', blend: 0.25 }]);
  des.face([{ t: 0, eyes: 'half', mouth: 'flat' }, { t: tJab, eyes: 'half', mouth: 'smirk', brows: 'raised' }, { t: tLihat, eyes: 'happy', mouth: 'grin' }]);
  des.talk([[tJab - 0.6, duration - 0.2]]);
  W.particles({ origin: [-0.25, 0.7, -1.2], spread: [0.9, 0.6, 0.1], count: 14, velocity: [0, 0.35, 0], gravity: 0, life: 1.6, size: 0.022, color: '#ffd23f', kind: 'dot', start: tJab, loop: true });
  const co = W.character({ id: 'co', pos: [1.0, 0, -0.6], yaw: -60, style: C.cowork });
  co.act([{ t: 0, pose: 'idle' }, { t: tLihat, pose: 'shrug', blend: 0.3 }]);
  co.face([{ t: 0, eyes: 'half', mouth: 'frown', brows: 'angry', look: [-1, 0] }, { t: tJab, eyes: 'wide', mouth: 'o', brows: 'raised', look: [-1, 0] }]);
  cam.shot(0, { target: des, yaw: 30, pitch: -4, dist: 2.6, fov: 46 });
  cam.shot(tJab, { target: des, yaw: 8, pitch: -10, dist: 2.3, fov: 42, ease: 'outCubic' });
  cam.hold(tJab, 0.35);
  cam.shot(tLihat, { target: [0.4, 1.2, -0.8], yaw: -20, pitch: 4, dist: 3.0, fov: 46 });
  cam.shot(duration + 0.4, { target: des, yaw: -30, pitch: -8, dist: 2.0, fov: 44 });
}
