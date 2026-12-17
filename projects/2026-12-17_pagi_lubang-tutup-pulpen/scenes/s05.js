// Jutaan anak sekolah pakai pulpen, kebiasaannya: gigitin tutup pulpen pas ujian.
import { C, classroom, drawCap } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.64, shadow: 0.2 }, grade: { vignette: 0.22 } };
export function kids(S, tBite, { panicAt = null, swallowAt = null } = {}) {
  const { W } = S;
  const spots = [[0, 0.6, C.student], [-1.6, 0.6, C.student2], [1.6, 0.6, C.student3], [-1.6, -1.0, C.student3], [1.6, -1.0, C.student2], [0, -1.0, C.student2]];
  const list = [];
  spots.forEach(([x, z, st], i) => {
    const k = W.character({ id: 'kid' + i, pos: [x, 0, z - 0.42], yaw: 0, height: 1.45, style: st });
    const tb = tBite + i * 0.12;
    k.act([{ t: 0, pose: 'sit' }, { t: tb, pose: 'think', blend: 0.25 }]);
    k.face([{ t: 0, eyes: 'normal', mouth: 'flat', look: [0, 0.6] }, { t: tb, eyes: 'half', mouth: 'flat', brows: 'worried', look: [0.5, -0.4] }]);
    k.hold = [{ hand: 'R', from: tb, to: (i === 0 && swallowAt) ? swallowAt : 999, draw: (ctx) => drawCap(ctx, 0, 0.02, 0.1, { color: ['#2f6fe0', '#e0564f', '#2fa39a'][i % 3] }) }];
    list.push(k);
  });
  return list;
}
export default function (S) {
  const { cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  classroom(S);
  const tSek = w(1), tKeb = w(8), tGig = w(10), tUj = w(14);
  const ks = kids(S, tGig);
  ks[0].extra = (ctx, j, t, px) => { if (t < tUj) return; ctx.fillStyle = '#7fd0ff'; ctx.beginPath(); ctx.ellipse(j.head[0] + px * 0.13, j.head[1] - px * 0.02 + (t - tUj) * px * 0.05, px * 0.018, px * 0.03, 0, 0, 7); ctx.fill(); };
  cam.shot(0, { target: [0, 1.0, -0.2], yaw: 0, pitch: 22, dist: 6.2, fov: 50 });
  cam.shot(tSek + 0.6, { target: [0, 1.0, -0.2], yaw: 25, pitch: 16, dist: 5.0, fov: 48 });
  cam.shot(tKeb, { target: ks[1], yaw: 15, pitch: 6, dist: 2.2, fov: 44 });
  cam.hold(tGig, 0.3);
  cam.shot(tGig + 0.5, { target: ks[0], yaw: -10, pitch: 4, dist: 1.5, fov: 40, ease: 'outCubic' });
  cam.shot(duration + 0.4, { target: ks[0], yaw: -25, pitch: 2, dist: 1.3, fov: 40 });
}
