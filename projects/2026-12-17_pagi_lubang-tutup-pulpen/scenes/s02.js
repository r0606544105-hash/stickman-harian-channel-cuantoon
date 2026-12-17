// Rekan kerja protes: "Kabolta, ini buat apa? Nanti tintanya kering!"
import { C, studio } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.62, shadow: 0.2 }, grade: { vignette: 0.22 } };
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  studio(S);
  const tProt = w(2), tKab = w(3), tApa = w(9), tKer = w(10);
  const des = W.character({ id: 'des', pos: [-0.25, 0, -1.05], yaw: 0, style: C.designer });
  des.act([{ t: 0, pose: 'idle' }, { t: tApa, pose: 'handsHips', blend: 0.3 }]);
  des.face([{ t: 0, eyes: 'half', mouth: 'smirk', look: [0.6, 0] }]);
  const co = W.character({ id: 'co', pos: [2.6, 0, 0.2], yaw: -90, style: C.cowork });
  co.act([{ t: 0, pose: 'walk' }, { t: tProt, pose: 'angry', blend: 0.2 }, { t: tKab, pose: 'point', blend: 0.2 }, { t: tKer - 0.1, pose: 'panic', speed: 1.2, blend: 0.2 }]);
  co.move([{ t: 0, v: [2.6, 0, 0.2] }, { t: tProt, v: [1.0, 0, -0.6], ease: 'outSine' }]);
  co.turn([{ t: tProt, v: -60 }]);
  co.face([{ t: 0, eyes: 'normal', mouth: 'flat' }, { t: tProt, eyes: 'angry', mouth: 'open', brows: 'angry', look: [-1, 0] }, { t: tKer, eyes: 'wide', mouth: 'scream', brows: 'worried' }]);
  co.talk([[tProt, duration]]);
  co.extra = (ctx, j, t, px) => {
    if (t < tKab || t > tApa + 0.4) return;
    const a = S.pop(t, tKab, 0.3); ctx.save(); ctx.globalAlpha = Math.min(1, a);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = px * 0.012;
    ctx.font = `900 ${px * 0.16}px sans-serif`; ctx.textAlign = 'center';
    ctx.strokeText('?!', j.head[0] + px * 0.18, j.head[1] - px * 0.2); ctx.fillText('?!', j.head[0] + px * 0.18, j.head[1] - px * 0.2); ctx.restore();
  };
  cam.shot(0, { target: co, yaw: -35, pitch: 6, dist: 3.4, fov: 46 });
  cam.shot(tKab, { target: co, yaw: -15, pitch: 4, dist: 2.0, fov: 44, ease: 'outCubic' });
  cam.hold(tKab, 0.3);
  cam.shot(tApa, { target: [0.4, 1.2, -0.8], yaw: 10, pitch: 8, dist: 3.6, fov: 46 });
  cam.shot(duration + 0.4, { target: co, yaw: -5, pitch: -6, dist: 1.6, fov: 42 });
  cam.shake(tKer, 0.4, 0.04);
}
