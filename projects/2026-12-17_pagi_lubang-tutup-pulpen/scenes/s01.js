// HOOK: desainer bikin tutup pulpen lalu sengaja melubanginya.
import { C, studio, drawCap } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.62, sunDir: [-0.5, 0.85, 0.35], shadow: 0.2 },
  grade: { vignette: 0.22, light: { at: [0.9, 0.05], color: 'rgba(255,214,150,0.28)' } } };
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const st = studio(S);
  const tCap = w(3), tHole = w(7);
  st.capSpr.update = (t, o) => { o.glow = S.envelope(t, tHole, tHole + 1.6, 0.15, 0.5); o.scale = [1 + 0.25 * S.pop(t, tHole, 0.4) * (t < tHole + 1.2 ? 1 : 0), 1, 1]; };
  W.updaters.push(st.capSpr);
  const des = W.character({ id: 'des', pos: [-0.25, 0, -1.05], yaw: 0, style: C.designer });
  des.act([{ t: 0, pose: 'idle' }, { t: tHole, pose: 'surprised', blend: 0.2 }, { t: tHole + 0.6, pose: 'idle', blend: 0.3 }]);
  des.reach([{ hand: 'R', target: (t) => [-0.2 + 0.07 * Math.sin(t * 6), 0.8, -1.5], from: 0, to: tHole - 0.1 },
             { hand: 'L', target: [0.42, 0.98, -1.5], from: tHole - 0.1, to: duration + 0.5 }]);
  des.face([{ t: 0, eyes: 'half', mouth: 'flat', brows: 'flat', look: [0.2, 0.6] }, { t: tHole, eyes: 'happy', mouth: 'smirk', look: [0.6, 0.2] }]);
  cam.shot(0, { target: [0, 1.2, -1.6], yaw: 25, pitch: 12, dist: 5.2, fov: 48 });
  cam.shot(tCap - 0.1, { target: des, yaw: 12, pitch: 8, dist: 2.6, fov: 46 });
  cam.hold(tCap - 0.1, 0.25);
  cam.shot(tHole, { target: { obj: 'capModel', offset: [0, 0.22, 0] }, yaw: -10, pitch: 18, dist: 1.1, fov: 40, ease: 'outCubic' });
  cam.shot(duration + 0.4, { target: { obj: 'capModel', offset: [0, 0.3, 0] }, yaw: -25, pitch: 24, dist: 0.8, fov: 38 });
}
