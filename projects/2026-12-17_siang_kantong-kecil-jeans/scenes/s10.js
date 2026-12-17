// Jam sakunya hilang dari zaman, kantongnya masih nempel sampai sekarang.
import { drawJeans, drawWatch } from './lib/common.js';
export const meta = { mode: '2d', stage: { bg: ['#d8f0ff', '#9cc8f5'], handheld: { amp: 6 } } };
export default function (S) {
  const { duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const tHil = w(3), tKan = w(6), tNem = w(8);
  const L = S.layer({ parallax: 1 });
  L.draw((ctx, t) => {
    const sep = 1 - S.prog(t, tKan - 0.3, tKan + 0.3);
    ctx.save(); ctx.filter = sep > 0.01 ? `sepia(${sep})` : 'none';
    drawJeans(ctx, 540, 520, 1100, { glow: S.envelope(t, tNem, duration + 1, 0.3, 0.1),
      item: (c, px, py) => { const f = 1 - S.prog(t, tHil, tHil + 0.9); if (f <= 0) return; c.globalAlpha = f; drawWatch(c, px + 30, py - 40 - (1 - f) * 120, 55, t); c.globalAlpha = 1; } });
    ctx.restore();
    if (t > tHil) for (let i = 0; i < 16; i++) { const k = S.prog(t, tHil + i * 0.03, tHil + 1.2 + i * 0.03); if (k <= 0 || k >= 1) continue;
      ctx.fillStyle = `rgba(224,180,58,${1 - k})`; ctx.fillRect(540 + 210 + Math.cos(i) * 200 * k, 520 + 40 - 260 * k + Math.sin(i * 3) * 60, 16, 16); }
    if (t > tNem) { ctx.save(); const s = S.pop(t, tNem, 0.3); ctx.translate(540, 300); ctx.scale(s, s); ctx.font = '900 100px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 16; ctx.strokeStyle = '#16161c';
      ctx.strokeText('MASIH ADA!', 0, 0); ctx.fillStyle = '#ffd23f'; ctx.fillText('MASIH ADA!', 0, 0); ctx.restore(); }
  });
  S.cam.shot(0, { x: 720, y: 600, zoom: 1.8 });
  S.cam.shot(tHil + 0.8, { x: 700, y: 580, zoom: 1.6 });
  S.cam.hold(tKan, 0.3);
  S.cam.shot(duration + 0.4, { x: 580, y: 760, zoom: 1.0, ease: 'outCubic' });
}
