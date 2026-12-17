// Twist: lubang yang dikira bikin rusak ternyata menjaga napas.
import { C, studio } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.6, shadow: 0.2 },
  grade: { vignette: 0.28, light: { at: [0.45, 0.25], color: 'rgba(255,220,120,0.3)' } } };
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const st = studio(S);
  const tRus = w(4), tTer = w(5), tNap = w(9);
  st.capSpr.update = (t, o) => { o.glow = S.prog(t, tTer, tTer + 0.4); };
  W.updaters.push(st.capSpr);
  const des = W.character({ id: 'des', pos: [-0.25, 0, -1.05], yaw: 0, style: C.designer });
  des.act([{ t: 0, pose: 'idle' }, { t: tTer, pose: 'handsHips', blend: 0.25 }]);
  des.face([{ t: 0, eyes: 'half', mouth: 'flat' }, { t: tTer, eyes: 'half', mouth: 'smirk', brows: 'raised' }]);
  W.particles({ origin: [-0.25, 0.7, -1.2], spread: [0.9, 0.6, 0.1], count: 14, velocity: [0, 0.35, 0], gravity: 0, life: 1.5, size: 0.022, color: '#ffd23f', kind: 'dot', start: tTer, loop: true });
  const co = W.character({ id: 'co', pos: [1.0, 0, -0.6], yaw: -60, style: C.cowork });
  co.act([{ t: 0, pose: 'angry' }, { t: tTer, pose: 'surprised', blend: 0.15 }, { t: tNap, pose: 'facepalm', blend: 0.3 }]);
  co.face([{ t: 0, eyes: 'angry', mouth: 'frown', brows: 'angry', look: [-1, 0] }, { t: tTer, eyes: 'wide', mouth: 'o', brows: 'raised' }, { t: tNap, eyes: 'closed', mouth: 'wavy', brows: 'sad' }]);
  cam.shot(0, { target: co, yaw: -30, pitch: 4, dist: 2.4, fov: 46 });
  cam.shot(tTer, { target: co, yaw: -10, pitch: 2, dist: 1.4, fov: 40, ease: 'whip' });
  cam.hold(tTer, 0.3);
  cam.shot(tNap, { target: { obj: 'capModel', offset: [0, 0.25, 0] }, yaw: 0, pitch: 20, dist: 1.0, fov: 40 });
  cam.shot(duration + 0.4, { target: des, yaw: 15, pitch: -10, dist: 1.8, fov: 42 });
}
