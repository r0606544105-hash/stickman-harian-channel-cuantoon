// "Mas, kantongnya kecil banget! Naruh HP aja nggak muat!" — close-up kantong + HP.
import { C, drawJeans, drawPhone } from './lib/common.js';
export const meta = { mode: '2d', stage: { bg: ['#ffe9a8', '#ffc46b'], handheld: { amp: 6 } } };
export default function (S) {
  const { duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const tK = w(2), tHP = w(5), tMuat = w(9);
  const L = S.layer({ parallax: 1 });
  L.draw((ctx, t) => {
    const ph = S.prog(t, tHP, tHP + 0.6, 'outCubic'), bump = S.shake(t, tMuat, 0.5, 18, 22);
    drawJeans(ctx, 540, 520, 1100, { glow: S.envelope(t, tK, tHP, 0.2, 0.3),
      item: (c, px, py, pw, phh) => { const yy = py - 260 + (1 - ph) * -500; c.save(); c.translate(bump, 0); drawPhone(c, px, yy + 300, 300); c.restore(); } });
    if (t > tMuat) { ctx.save(); ctx.font = '900 120px sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 18; ctx.strokeStyle = '#16161c';
      ctx.fillStyle = '#ff4d4d'; const s = S.pop(t, tMuat, 0.3); ctx.translate(780, 360); ctx.scale(s, s); ctx.strokeText('GA MUAT!', 0, 0); ctx.fillText('GA MUAT!', 0, 0); ctx.restore(); }
  });
  S.cam.shot(0, { x: 540, y: 900, zoom: 1.0 });
  S.cam.shot(tK, { x: 720, y: 620, zoom: 1.9, ease: 'outCubic' });
  S.cam.hold(tK, 0.3);
  S.cam.shot(tHP + 0.6, { x: 720, y: 520, zoom: 1.6 });
  S.cam.shot(duration + 0.4, { x: 700, y: 560, zoom: 1.75 });
  S.cam.shake(tMuat, 0.4, 14);
}
