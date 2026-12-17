// Di layar: koboi merogoh kantong kecil dan mengeluarkan jam saku.
import { C, drawWatch } from './lib/common.js';
export const meta = { mode: '2d', stage: { bg: ['#0d1b4a', '#1c2f6a'], handheld: { amp: 5 } } };
// Gambar isi layar TV (W x H px). tReach/tPull = waktu merogoh & mengeluarkan jam.
export function tvPicture(S, ctx, t, Wd, Hd, tReach = 0, tPull = 0.5) {
  const g = ctx.createLinearGradient(0, 0, 0, Hd); g.addColorStop(0, '#ff9a3c'); g.addColorStop(0.6, '#ffd08a'); g.addColorStop(0.61, '#d9a05a'); g.addColorStop(1, '#b87a3a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, Wd, Hd);
  ctx.fillStyle = '#fff1b8'; ctx.beginPath(); ctx.arc(Wd * 0.8, Hd * 0.35, Hd * 0.12, 0, 7); ctx.fill();
  ctx.fillStyle = '#3c8a4a'; for (const x of [0.12, 0.9]) { ctx.fillRect(Wd * x - 12, Hd * 0.35, 24, Hd * 0.28); ctx.fillRect(Wd * x - 50, Hd * 0.42, 40, 14); ctx.fillRect(Wd * x + 10, Hd * 0.46, 40, 14); }
  const cx = Wd * 0.45, fy = Hd * 0.98, sz = Hd * 0.8;
  const j = S.drawStickman(ctx, cx, fy, sz, { style: C.cowboy, expr: { eyes: 'half', mouth: 'smirk', brows: 'raised' }, t });
  // kantong kecil di pinggul
  const px = cx + sz * 0.08, py = fy - sz * 0.47;
  ctx.fillStyle = '#2f5ea8'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 5; ctx.fillRect(px - 22, py, 44, 34); ctx.strokeRect(px - 22, py, 44, 34);
  const k = S.prog(t, tPull, tPull + 0.7, 'outBack');
  if (t > tReach) {
    const wx = px + k * sz * 0.25, wy = py + 10 - k * sz * 0.25;
    ctx.strokeStyle = '#c9a032'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, py + 8); ctx.quadraticCurveTo((px + wx) / 2, py + 40, wx, wy); ctx.stroke();
    if (k > 0.05) { drawWatch(ctx, wx, wy, 20 + k * 20, t); }
    if (k > 0.9) { ctx.fillStyle = `rgba(255,240,150,${0.5 + 0.3 * Math.sin(t * 8)})`; ctx.beginPath(); ctx.arc(wx, wy, 70, 0, 7); ctx.fill(); drawWatch(ctx, wx, wy, 40, t); }
  }
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < Hd; y += 6) ctx.fillRect(0, y, Wd, 2);
}
export default function (S) {
  const { duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  const tReach = w(4), tKan = w(5), tPull = w(10), tJam = w(11);
  const L = S.layer({ parallax: 1 });
  L.draw((ctx, t) => {
    const x0 = 60, y0 = 560, Wd = 960, Hd = 760;
    ctx.fillStyle = '#16161c'; ctx.beginPath(); ctx.roundRect(x0 - 40, y0 - 40, Wd + 80, Hd + 80, 40); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, Wd, Hd); ctx.clip(); ctx.translate(x0, y0); tvPicture(S, ctx, t, Wd, Hd, tReach, tPull); ctx.restore();
    ctx.fillStyle = '#5a3a22'; ctx.fillRect(x0 + Wd * 0.3, y0 + Hd + 40, Wd * 0.4, 60);
  });
  S.cam.shot(0, { x: 540, y: 940, zoom: 1.0 });
  S.cam.shot(tKan, { x: 600, y: 1020, zoom: 1.7, ease: 'outCubic' });
  S.cam.hold(tKan, 0.3);
  S.cam.shot(tJam, { x: 640, y: 960, zoom: 1.9 });
  S.cam.shot(duration + 0.4, { x: 600, y: 940, zoom: 1.5 });
}
