// Kilas balik: >100 tahun lalu pekerja & koboi menyimpan jam saku di kantong kecil.
import { C, drawWatch } from './lib/common.js';
export const meta = { mode: '2d', stage: { bg: ['#e8d2a6', '#c9a46a'], handheld: { amp: 6 } }, grade: { vignette: 0.35 } };
export default function (S) {
  const { duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const tTahun = w(3), tPara = w(6), tSimpan = w(10), tAman = w(16);
  const far = S.layer({ parallax: 0.4 });
  far.draw((ctx) => { ctx.fillStyle = '#b08a55'; ctx.beginPath(); ctx.moveTo(-400, 1300); for (let x = -400; x <= 1500; x += 100) ctx.lineTo(x, 1180 - 60 * Math.sin(x * 0.01)); ctx.lineTo(1500, 1900); ctx.lineTo(-400, 1900); ctx.fill(); });
  const L = S.layer({ parallax: 1 });
  L.draw((ctx, t) => {
    ctx.fillStyle = '#8a6a3f'; ctx.fillRect(-200, 1500, 1500, 500);
    const figs = [[260, C.worker, 0], [540, C.cowboy, 0.2], [820, C.worker, 0.4]];
    figs.forEach(([x, st, d]) => {
      const p = S.pop(t, tPara + d, 0.35); if (p <= 0) return;
      ctx.save(); ctx.translate(x, 1500); ctx.scale(p, p);
      S.drawStickman(ctx, 0, 0, 640, { style: st, expr: { eyes: 'normal', mouth: 'smile' }, t: t + d });
      const px = 640 * 0.08, py = -640 * 0.47;
      ctx.fillStyle = '#5a4a3a'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 5; ctx.fillRect(px - 20, py, 40, 30); ctx.strokeRect(px - 20, py, 40, 30);
      const k = S.prog(t, tSimpan + d, tSimpan + d + 0.6, 'inOutCubic');
      if (k < 1) drawWatch(ctx, px + 70 * (1 - k), py - 60 * (1 - k) + 12, 22, t);
      else { ctx.strokeStyle = '#c9a032'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, py + 6); ctx.quadraticCurveTo(px - 40, py + 50, px - 70, py + 10); ctx.stroke(); }
      ctx.restore();
    });
    // label tahun
    const a = S.pop(t, tTahun, 0.35);
    if (a > 0) { ctx.save(); ctx.translate(540, 420); ctx.scale(a, a); ctx.fillStyle = '#5a3a22'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.roundRect(-300, -90, 600, 170, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffe9b8'; ctx.font = '900 100px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('± 1890', 0, 0); ctx.restore(); }
    if (t > tAman) { ctx.save(); const s = S.pop(t, tAman, 0.3); ctx.translate(540, 650); ctx.scale(s, s); ctx.font = '900 110px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 16; ctx.strokeStyle = '#16161c'; ctx.strokeText('AMAN ✓', 0, 0); ctx.fillStyle = '#7fe08a'; ctx.fillText('AMAN ✓', 0, 0); ctx.restore(); }
    // efek film lama
    ctx.fillStyle = 'rgba(60,40,20,0.08)'; for (let i = 0; i < 6; i++) { const x = (S.M.noise1(t * 3 + i * 7) * 0.5 + 0.5) * 1080; ctx.fillRect(x, 0, 3, 1920); }
  });
  S.cam.shot(0, { x: 540, y: 900, zoom: 1.25 });
  S.cam.shot(tPara, { x: 540, y: 1000, zoom: 1.0 });
  S.cam.hold(tPara + 0.4, 0.3);
  S.cam.shot(tSimpan, { x: 600, y: 1150, zoom: 1.6, ease: 'outCubic' });
  S.cam.shot(duration + 0.4, { x: 560, y: 1050, zoom: 1.3 });
}
