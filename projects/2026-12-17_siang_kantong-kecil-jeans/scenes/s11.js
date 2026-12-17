// Sekarang kantong kecil buat naruh uang kembalian dua ribu. + CTA Follow.
import { C, shop, drawJeans, drawCoin } from './lib/common.js';
import { cast } from './s01.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.63, shadow: 0.2 }, grade: { vignette: 0.22 } };
export default function (S) {
  const { cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  shop(S);
  const { guy, sel } = cast(S);
  const tKan = w(4), tUang = w(8), tRibu = w(11), tFol = w(12);
  guy.act([{ t: 0, pose: 'idle' }, { t: tUang, pose: 'point', blend: 0.25 }, { t: tRibu, pose: 'handsHips', blend: 0.25 }, { t: tFol, pose: 'wave', speed: 1, blend: 0.25 }]);
  guy.face([{ t: 0, eyes: 'normal', mouth: 'smile' }, { t: tRibu, eyes: 'happy', mouth: 'grin', brows: 'raised' }]);
  guy.hold = [{ hand: 'R', from: tUang - 0.2, to: tRibu, draw: (ctx) => drawCoin(ctx, 0, -0.02, 0.035) }];
  sel.act([{ t: 0, pose: 'idle' }, { t: tRibu, pose: 'laugh', blend: 0.25 }]);
  sel.face([{ t: 0, eyes: 'normal', mouth: 'smile', look: [-1, 0] }, { t: tRibu, eyes: 'happy', mouth: 'grin' }]);
  cam.shot(0, { target: [0.1, 1.2, -1.4], yaw: 20, pitch: 10, dist: 4.2, fov: 48 });
  cam.shot(tUang, { target: guy, yaw: 10, pitch: 6, dist: 2.0, fov: 44 });
  cam.hold(tRibu, 0.3);
  cam.shot(tFol, { target: guy, yaw: -10, pitch: 4, dist: 2.4, fov: 46 });
  cam.shot(duration + 0.4, { target: guy, yaw: -20, pitch: 6, dist: 2.6, fov: 46 });
  return { overlay(ctx, t, Wd, Hd) {
    const u = Wd / 1080;
    const c = S.envelope(t, tRibu - 0.1, tFol - 0.1, 0.25, 0.25);
    if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.translate(Wd * 0.5, Hd * 0.2); ctx.scale(u, u);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 190, 0, 7); ctx.fill(); ctx.stroke();
      drawJeans(ctx, 0, -150, 320, { item: (cc, px, py, pw) => drawCoin(cc, px, py + 4 - 30 * (1 - S.prog(t, tRibu, tRibu + 0.5)), pw * 0.45) }); ctx.restore(); }
    const p = S.pop(t, tFol - 0.05, 0.45);
    if (p > 0) {
      ctx.save(); ctx.translate(Wd / 2, Hd * 0.17); const s = p * (1 + 0.04 * Math.sin(t * 8)) * u; ctx.scale(s, s);
      ctx.fillStyle = '#ff2d55'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 12;
      ctx.beginPath(); ctx.roundRect(-300, -95, 600, 190, 95); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.font = '900 110px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('+ FOLLOW', 0, 6);
      const tap = S.envelope(t, tFol + 0.5, tFol + 1.1, 0.15, 0.2); ctx.font = '120px sans-serif'; ctx.fillText('👆', 180, 180 - 40 * tap);
      ctx.restore();
    }
  } };
}
