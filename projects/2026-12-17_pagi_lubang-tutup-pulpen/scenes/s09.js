// Penutup: kalau kamu gigit tutup pulpen pas mikir, desainernya sudah overthinking duluan. + CTA Follow.
import { C, classroom, drawCap } from './lib/common.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.64, shadow: 0.2 }, grade: { vignette: 0.22 } };
export default function (S) {
  const { W, cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  classroom(S);
  const tGig = w(3), tIng = w(8), tOver = w(11), tFol = w(15);
  const kid = W.character({ id: 'kid', pos: [0, 0, 0.18], yaw: 0, height: 1.45, style: C.student });
  kid.act([{ t: 0, pose: 'sit' }, { t: tGig, pose: 'think', blend: 0.25 }, { t: tFol, pose: 'wave', speed: 1, blend: 0.25 }]);
  kid.face([{ t: 0, eyes: 'normal', mouth: 'flat' }, { t: tGig, eyes: 'half', mouth: 'flat', look: [0.5, -0.5] }, { t: tIng, eyes: 'wide', mouth: 'o', brows: 'raised' }, { t: tFol, eyes: 'happy', mouth: 'grin' }]);
  kid.hold = [{ hand: 'R', from: tGig, to: tFol, draw: (ctx) => drawCap(ctx, 0, 0.02, 0.1) }];
  cam.shot(0, { target: kid, yaw: 25, pitch: 8, dist: 2.4, fov: 46 });
  cam.shot(tGig, { target: kid, yaw: 5, pitch: 2, dist: 1.9, fov: 44 });
  cam.hold(tIng, 0.3);
  cam.shot(tFol, { target: kid, yaw: -15, pitch: 4, dist: 1.9, fov: 44 });
  cam.shot(duration + 0.4, { target: kid, yaw: -25, pitch: 6, dist: 2.1, fov: 44 });
  return {
    overlay(ctx, t, Wd, Hd) {
      const u = Wd / 1080;
      // gelembung pikiran: desainer yang overthinking
      const a = S.envelope(t, tIng, tFol - 0.1, 0.3, 0.3);
      if (a > 0) {
        ctx.save(); ctx.globalAlpha = a; const bx = Wd * 0.7, by = Hd * 0.13, s = (0.85 + 0.15 * S.pop(t, tIng, 0.4)) * u;
        ctx.translate(bx, by); ctx.scale(s, s);
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.ellipse(0, 0, 260, 190, 0, 0, 7); ctx.fill(); ctx.stroke();
        for (const [x, y, r] of [[-170, 230, 34], [-230, 300, 22]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); }
        S.drawStickman(ctx, -30, 150, 290, { style: C.designer, expr: { eyes: 'half', mouth: 'wavy', brows: 'worried' }, t });
        if (t > tOver) { ctx.font = '900 70px sans-serif'; ctx.fillStyle = '#e0564f'; ctx.textAlign = 'center';
          [['?', 90, -60], ['?', 150, 10], ['!', 60, 60], ['?', 190, -100]].forEach(([c, x, y], i) => { const p = S.pop(t, tOver + i * 0.1, 0.3); if (p > 0) ctx.fillText(c, x, y - 10 * Math.sin(t * 6 + i)); }); }
        ctx.restore();
      }
      // CTA FOLLOW
      const p = S.pop(t, tFol - 0.05, 0.45);
      if (p > 0) {
        ctx.save(); ctx.translate(Wd / 2, Hd * 0.42); const s = p * (1 + 0.04 * Math.sin(t * 8)) * u; ctx.scale(s, s);
        ctx.fillStyle = '#ff2d55'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 12;
        ctx.beginPath(); ctx.roundRect(-300, -95, 600, 190, 95); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 110px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('+ FOLLOW', 0, 6);
        const tap = S.envelope(t, tFol + 0.5, tFol + 1.1, 0.15, 0.2); const hy = 140 - 40 * tap;
        ctx.font = '120px sans-serif'; ctx.fillText('👆', 180, hy + 40);
        ctx.restore();
      }
    },
  };
}
