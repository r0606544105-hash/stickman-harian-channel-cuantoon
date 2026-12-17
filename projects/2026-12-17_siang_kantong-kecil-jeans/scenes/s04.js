// Coba kunci motor — nyangkut. Coba dompet — mustahil.
import { drawJeans } from './lib/common.js';
export const meta = { mode: '2d', stage: { bg: ['#d8f0ff', '#9cc8f5'], handheld: { amp: 6 } } };
function key(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(0.2); ctx.fillStyle = '#c9ced8'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = s * 0.06;
  ctx.beginPath(); ctx.roundRect(-s * 0.35, -s * 1.1, s * 0.7, s * 0.55, s * 0.15); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#16161c'; ctx.beginPath(); ctx.arc(0, -s * 0.85, s * 0.1, 0, 7); ctx.fill();
  ctx.fillStyle = '#c9ced8'; ctx.fillRect(-s * 0.08, -s * 0.55, s * 0.16, s * 0.6); ctx.strokeRect(-s * 0.08, -s * 0.55, s * 0.16, s * 0.6); ctx.restore(); }
function wallet(ctx, x, y, s) { ctx.save(); ctx.fillStyle = '#6b4423'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = s * 0.04;
  ctx.beginPath(); ctx.roundRect(x - s * 0.6, y - s * 0.45, s * 1.2, s * 0.9, s * 0.1); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x - s * 0.6, y - s * 0.1, s * 1.2, s * 0.25); ctx.strokeRect(x - s * 0.6, y - s * 0.1, s * 1.2, s * 0.25); ctx.restore(); }
export default function (S) {
  const { duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const tKunci = w(4), tNy = w(6), tDom = w(9), tMus = w(10);
  const L = S.layer({ parallax: 1 });
  L.draw((ctx, t) => {
    drawJeans(ctx, 540, 520, 1100, {
      item: (c, px, py) => {
        if (t < tDom - 0.2) { const k = S.prog(t, tKunci, tNy, 'outCubic'); const sh = S.shake(t, tNy, 0.6, 14, 25); key(c, px + sh, py - 200 + k * 230, 200); }
      } });
    if (t > tDom - 0.2) { const k = S.prog(t, tDom - 0.2, tMus, 'outBack'); wallet(ctx, 700 + S.shake(t, tMus, 0.5, 10, 20), 300 + k * 120, 380); }
    const stamp = (txt, x, y, a, col, rot) => { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(a, a); ctx.font = '900 120px sans-serif'; ctx.textAlign = 'center';
      ctx.lineWidth = 18; ctx.strokeStyle = '#16161c'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = col; ctx.fillText(txt, 0, 0); ctx.restore(); };
    if (t < tDom - 0.2) stamp('NYANGKUT', 540, 330, S.pop(t, tNy, 0.3), '#ffd23f', -0.1);
    stamp('MUSTAHIL', 540, 330, S.pop(t, tMus, 0.3), '#ff4d4d', 0.08);
  });
  S.cam.shot(0, { x: 700, y: 560, zoom: 1.6 });
  S.cam.shot(tNy, { x: 720, y: 620, zoom: 2.0, ease: 'outCubic' });
  S.cam.hold(tNy, 0.3);
  S.cam.shot(tDom, { x: 640, y: 640, zoom: 1.25 });
  S.cam.shot(duration + 0.4, { x: 600, y: 700, zoom: 1.15 });
  S.cam.shake(tNy, 0.4, 12); S.cam.shake(tMus, 0.4, 14);
}
