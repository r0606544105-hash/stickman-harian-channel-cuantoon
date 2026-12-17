// Diagram: lubang kecil bekerja — udara masih bisa lewat.
import { drawCap } from './lib/common.js';
export const meta = { mode: '2d', stage: { bg: ['#fff3d6', '#ffe0a8'], shadow: 0.15, handheld: { amp: 5 } } };
export default function (S) {
  const { duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const tLub = w(2), tUd = w(6), tLew = w(9), tTol = w(15);
  const L = S.layer({ parallax: 1 });
  L.draw((ctx, t) => {
    const cx = 540, top = 380;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // kepala profil samping
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.ellipse(cx, top + 60, 230, 210, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#16161c'; ctx.beginPath(); ctx.arc(cx + 120, top + 20, 18, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 120, top + 140); ctx.lineTo(cx + 200, top + 135); ctx.stroke();
    // leher & tenggorokan (pipa)
    ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 90, top + 250, 180, 760); ctx.strokeRect(cx - 90, top + 250, 180, 760);
    ctx.fillStyle = '#ffb3b3'; ctx.fillRect(cx - 50, top + 200, 100, 820);
    ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx - 50, top + 200); ctx.lineTo(cx - 50, top + 1020); ctx.moveTo(cx + 50, top + 200); ctx.lineTo(cx + 50, top + 1020); ctx.stroke();
    // tutup pulpen nyangkut (terbalik, lubang ke bawah = arah paru)
    const pulse = 1 + 0.06 * S.envelope(t, tLub, tLub + 1.2, 0.1, 0.4) * Math.sin(t * 18);
    ctx.save(); ctx.translate(cx, top + 520); ctx.scale(pulse, pulse);
    drawCap(ctx, 0, 0, 200, { glow: S.envelope(t, tLub, tUd + 3, 0.2, 0.5), lw: 7 });
    ctx.restore();
    // aliran udara melalui lubang
    if (t > tUd) {
      const k = S.prog(t, tUd, tUd + 0.5);
      for (let i = 0; i < 14; i++) {
        const ph = ((t - tUd) * 1.3 + i / 14) % 1;
        const y = top + 1000 - ph * 820, x = cx + Math.sin(ph * 12 + i) * 6;
        ctx.globalAlpha = k * Math.sin(ph * Math.PI);
        ctx.fillStyle = '#2f9be0'; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    // label
    const lab = (txt, x, y, a, col) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.font = '900 64px sans-serif'; ctx.textAlign = 'center';
      ctx.lineWidth = 14; ctx.strokeStyle = '#16161c'; ctx.strokeText(txt, x, y); ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore(); };
    lab('LUBANG', cx + 250, top + 360, S.pop(t, tLub, 0.35), '#ffd23f');
    if (t > tLub) { ctx.strokeStyle = '#16161c'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx + 200, top + 380); ctx.lineTo(cx + 40, top + 340); ctx.stroke(); }
    lab('UDARA ✓', cx - 250, top + 820, S.pop(t, tLew, 0.35), '#7fe08a');
    lab('+ WAKTU', cx - 250, top + 920, S.pop(t, tTol, 0.35), '#ffffff');
  });
  S.cam.shot(0, { x: 540, y: 900, zoom: 1.05 });
  S.cam.shot(tLub, { x: 560, y: 820, zoom: 1.35 });
  S.cam.hold(tLub, 0.3);
  S.cam.shot(tUd + 0.4, { x: 540, y: 1000, zoom: 1.1 });
  S.cam.shot(duration + 0.4, { x: 520, y: 950, zoom: 1.2 });
}
