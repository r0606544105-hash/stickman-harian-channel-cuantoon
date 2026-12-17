// Pulpennya dijual ke seluruh dunia: bola dunia + tutup pulpen beterbangan.
import { C, drawCap } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#1f5fd6', bottom: '#9cc8f5' }, ambient: 0.65, shadow: 0.2 }, grade: { vignette: 0.24 } };
export default function (S) {
  const { W, cam, props, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  props.ground(W, { color: '#58a83a', hills: true });
  for (const [x, z] of [[-4, -6], [4.5, -7], [-6, -2], [6, -3]]) props.tree(W, { pos: [x, 0, z] });
  props.cloud(W, { pos: [-3, 5, -9] }); props.cloud(W, { pos: [4, 6, -10] });
  const tDunia = w(4);
  W.sprite({ id: 'globe', pos: [0, 0, -1.5], size: [2.6, 2.6], anchor: 'bottom', texStatic: false, draw: (ctx, t) => {
    const R = 1.2, cy = -1.3, rot = t * 0.6;
    ctx.save(); ctx.beginPath(); ctx.arc(0, cy, R, 0, 7); ctx.fillStyle = '#2f8fe0'; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#4fbf5a';
    for (let k = 0; k < 6; k++) { const a = rot + k * 1.05; const x = Math.sin(a) * R; if (Math.cos(a) < -0.1) continue;
      ctx.beginPath(); ctx.ellipse(x, cy + Math.sin(k * 2.3) * 0.6, 0.35 * Math.cos(a) + 0.05, 0.28, 0, 0, 7); ctx.fill(); }
    ctx.restore(); ctx.lineWidth = 0.05; ctx.strokeStyle = '#16161c'; ctx.beginPath(); ctx.arc(0, cy, R, 0, 7); ctx.stroke();
    ctx.fillStyle = '#7a5a3a'; ctx.fillRect(-0.08, cy + R, 0.16, -cy - R);
  } });
  const cols = ['#2f6fe0', '#e0564f', '#2fa39a', '#f0b43c', '#8a5ad6', '#16161c'];
  for (let k = 0; k < 9; k++) {
    const ph = k / 9 * Math.PI * 2;
    W.sprite({ pos: [0, 1.3, -1.5], size: [0.3, 0.4], anchor: 'center', update: (t, o) => {
      const a = ph + t * 1.4, r = 1.6 + 0.2 * Math.sin(t * 2 + k);
      const appear = S.prog(t, k * 0.12, k * 0.12 + 0.3);
      o.pos = [Math.cos(a) * r * appear, 1.3 + Math.sin(a * 1.3) * 0.9, -1.5 + Math.sin(a) * r * appear];
    }, draw: (ctx) => drawCap(ctx, 0, 0.18, 0.34, { color: cols[k % cols.length] }) });
  }
  const des = W.character({ id: 'des', pos: [1.9, 0, 0.3], yaw: -30, style: C.designer });
  des.act([{ t: 0, pose: 'cheer', blend: 0.2 }]);
  des.face([{ t: 0, eyes: 'happy', mouth: 'grin' }]);
  cam.shot(0, { target: [0, 1.3, -1.5], yaw: -30, pitch: 4, dist: 6.5, fov: 50 });
  cam.shot(tDunia, { target: [0, 1.3, -1.5], yaw: 15, pitch: 10, dist: 4.8, fov: 48 });
  cam.hold(tDunia, 0.25);
  cam.shot(duration + 0.4, { target: [0.4, 1.4, -1.2], yaw: 30, pitch: 12, dist: 3.8, fov: 46 });
}
