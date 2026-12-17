// Bahan bersama video "Kantong Kecil di Celana Jeans".
export const C = {
  guy:    { shirt: '#f0b43c', hair: 'short', hairColor: '#2b1d14' },
  seller: { shirt: '#3b6fb6', hair: 'pompadour', hairColor: '#1a1a1a', beard: 'mustache', beardColor: '#1a1a1a' },
  cowboy: { shirt: '#b5652e', hat: 'tophat', hatColor: '#6b4423', hair: 'short', hairColor: '#3a2a1a', beard: 'stubble' },
  worker: { shirt: '#7a8fa6', hat: 'cap', hatColor: '#5a4a3a', hair: 'short', hairColor: '#3a2a1a', beard: 'mustache' },
};

// Celana jeans tampak depan. (x,y) = tengah pinggang (atas), tinggi h. y ke bawah positif.
export function drawJeans(ctx, x, y, h, { glow = 0, item = null } = {}) {
  const w = h * 0.62, lw = Math.max(h * 0.02, 0.003);
  ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round';
  ctx.fillStyle = '#2f5ea8'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2 + w * 0.05, h); ctx.lineTo(w * 0.06, h); ctx.lineTo(0, h * 0.33);
  ctx.lineTo(-w * 0.06, h); ctx.lineTo(-w / 2 - w * 0.05, h); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#244b8a'; ctx.fillRect(-w / 2, 0, w, h * 0.08); ctx.strokeRect(-w / 2, 0, w, h * 0.08);
  ctx.fillStyle = '#d9b43a'; ctx.beginPath(); ctx.arc(0, h * 0.04, h * 0.022, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#f0b43c'; ctx.lineWidth = lw * 0.6; ctx.setLineDash([h * 0.015, h * 0.012]);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * w * 0.45, h * 0.09); ctx.quadraticCurveTo(s * w * 0.3, h * 0.2, s * w * 0.15, h * 0.1); ctx.stroke(); }
  ctx.setLineDash([]);
  // kantong kecil (koin) di kanan
  const px = w * 0.29, py = h * 0.1, pw = w * 0.14, ph = h * 0.09;
  if (glow > 0) { ctx.fillStyle = `rgba(255,220,80,${0.6 * glow})`; ctx.beginPath(); ctx.arc(px, py + ph / 2, pw * (0.9 + 0.6 * glow), 0, 7); ctx.fill(); }
  if (item) item(ctx, px, py, pw, ph);
  ctx.fillStyle = '#3a6cbc'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = lw * 0.8;
  ctx.fillRect(px - pw / 2, py, pw, ph); ctx.strokeRect(px - pw / 2, py, pw, ph);
  ctx.strokeStyle = '#f0b43c'; ctx.lineWidth = lw * 0.5; ctx.setLineDash([h * 0.01, h * 0.008]);
  ctx.strokeRect(px - pw / 2 + lw, py + lw, pw - 2 * lw, ph - 2 * lw); ctx.setLineDash([]);
  ctx.restore();
}

export function drawPhone(ctx, x, y, h) {
  ctx.save(); ctx.fillStyle = '#222'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = h * 0.05;
  ctx.beginPath(); ctx.roundRect(x - h * 0.25, y - h, h * 0.5, h, h * 0.07); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5fb2ff'; ctx.fillRect(x - h * 0.2, y - h * 0.93, h * 0.4, h * 0.82); ctx.restore();
}
export function drawWatch(ctx, x, y, r, t = 0) {
  ctx.save(); ctx.lineWidth = r * 0.14; ctx.strokeStyle = '#16161c';
  ctx.fillStyle = '#e0b43a'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff8e6'; ctx.beginPath(); ctx.arc(x, y, r * 0.75, 0, 7); ctx.fill();
  ctx.lineWidth = r * 0.09; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(t * 2) * r * 0.6, y - Math.cos(t * 2) * r * 0.6); ctx.moveTo(x, y); ctx.lineTo(x, y - r * 0.4); ctx.stroke();
  ctx.fillStyle = '#e0b43a'; ctx.beginPath(); ctx.arc(x, y - r * 1.15, r * 0.2, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#c9a032'; ctx.lineWidth = r * 0.08; ctx.beginPath(); ctx.moveTo(x, y - r * 1.3); ctx.quadraticCurveTo(x + r * 1.5, y - r * 2.4, x + r * 2.4, y - r * 1.2); ctx.stroke();
  ctx.restore();
}
export function drawCoin(ctx, x, y, r) {
  ctx.save(); ctx.fillStyle = '#c9ced8'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = r * 0.12;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#16161c'; ctx.font = `900 ${r * 0.6}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('2rb', x, y + r * 0.05); ctx.restore();
}

// Toko pakaian
export function shop(S) {
  const { W, props } = S;
  const r = props.room(W, { w: 8, d: 7, h: 3.2, wall: '#f6d9e0', floor: '#d8c3a5', floorStyle: 'wood' });
  props.wallDecal(W, r.back, { x: 0, y: 2.25, size: [2.4, 0.6], draw: (ctx) => { const w = 2.4, h = 0.6; ctx.fillStyle = '#16161c'; ctx.fillRect(-w / 2, -h, w, h);
    ctx.fillStyle = '#ffd23f'; ctx.font = '900 0.32px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('JEANS MURAH', 0, -h * 0.3); } });
  // rak gantungan dengan jeans
  for (const x of [-2.6, 2.6]) {
    W.box({ pos: [x, 0, -2.6], size: [1.6, 1.9, 0.08], color: '#8a5a2b' });
    for (let i = 0; i < 4; i++) W.sprite({ mode: 'fixed', pos: [x - 0.6 + i * 0.4, 0.75, -2.5], size: [0.38, 0.75], anchor: 'bottom', draw: (ctx) => drawJeans(ctx, 0, -0.72, 0.7) });
  }
  props.table(W, { pos: [0.9, 0, -1.6], size: [1.4, 0.95, 0.6], color: '#c97a3a' });
  W.box({ pos: [1.3, 0.96, -1.6], size: [0.35, 0.25, 0.25], color: '#555' });
  props.windowOn(W, r.left, { x: 0.3, y: 1.0, size: [1.5, 1.3] });
  props.lamp(W, { pos: [-3.3, 0, -3.0], on: true });
  return { r };
}
