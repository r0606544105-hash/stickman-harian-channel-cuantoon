// Bahan bersama video "Lubang di Tutup Pulpen".
export const C = {
  designer: { shirt: '#2fa39a', hair: 'side', hairColor: '#2b1d14', glasses: true },
  cowork:   { shirt: '#e0564f', hair: 'curly', hairColor: '#5a3420' },
  student:  { shirt: '#f4f6fb', hair: 'messy', hairColor: '#1f1a17', badge: true },
  student2: { shirt: '#f4f6fb', hair: 'bob', hairColor: '#4a2c1a' },
  student3: { shirt: '#f4f6fb', hair: 'buzz', hairColor: '#2a2a2a' },
};

// Tutup pulpen tegak, (x,y) = dasar tengah, tinggi h. y ke bawah positif (canvas).
export function drawCap(ctx, x, y, h, { color = '#2f6fe0', hole = true, glow = 0, lw } = {}) {
  const w = h * 0.36, r = w / 2;
  ctx.save();
  ctx.lineWidth = lw || Math.max(h * 0.035, 0.004);
  ctx.strokeStyle = '#16161c';
  // badan
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x - r * 0.86, y - h * 0.82);
  ctx.quadraticCurveTo(x, y - h * 1.02, x + r * 0.86, y - h * 0.82);
  ctx.lineTo(x + r, y);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // kilap
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(x - r * 0.6, y - h * 0.75, r * 0.25, h * 0.6);
  // klip
  ctx.fillStyle = '#c9ced8';
  ctx.beginPath();
  ctx.roundRect(x + r * 0.55, y - h * 0.9, r * 0.38, h * 0.7, r * 0.15);
  ctx.fill(); ctx.stroke();
  // lubang di ujung
  if (hole) {
    if (glow > 0) {
      ctx.fillStyle = `rgba(255,230,90,${0.55 * glow})`;
      ctx.beginPath(); ctx.arc(x, y - h * 0.9, r * (0.7 + 0.5 * glow), 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#0b0b10';
    ctx.beginPath(); ctx.ellipse(x, y - h * 0.9, r * 0.22, r * 0.14, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// Pulpen utuh (horizontal), (x,y) tengah, panjang L
export function drawPen(ctx, x, y, L, color = '#2f6fe0') {
  const t = L * 0.09;
  ctx.save(); ctx.lineWidth = Math.max(L * 0.012, 0.003); ctx.strokeStyle = '#16161c';
  ctx.fillStyle = '#f2f2f2'; ctx.fillRect(x - L / 2, y - t / 2, L * 0.75, t); ctx.strokeRect(x - L / 2, y - t / 2, L * 0.75, t);
  ctx.fillStyle = color; ctx.fillRect(x + L * 0.2, y - t * 0.6, L * 0.3, t * 1.2); ctx.strokeRect(x + L * 0.2, y - t * 0.6, L * 0.3, t * 1.2);
  ctx.beginPath(); ctx.moveTo(x - L / 2, y - t / 2); ctx.lineTo(x - L / 2 - L * 0.08, y); ctx.lineTo(x - L / 2, y + t / 2); ctx.closePath();
  ctx.fillStyle = '#d9c49a'; ctx.fill(); ctx.stroke();
  ctx.restore();
}

// Studio desain: meja gambar + papan sketsa + rak.
export function studio(S) {
  const { W, props } = S;
  const r = props.room(W, { w: 8, d: 7, h: 3.2, wall: '#dfe9f3', floor: '#c9a77a', floorStyle: 'wood' });
  props.windowOn(W, r.back, { x: 2.0, y: 1.0, size: [1.6, 1.4], curtain: '#f0b43c', sky: ['#5fb2ff', '#d8f0ff'] });
  props.frameOn(W, r.back, { x: -1.9, y: 1.7, size: [0.7, 0.5], bg: '#fff3c4', accent: '#2f6fe0' });
  // papan sketsa besar di dinding: blueprint tutup pulpen
  props.wallDecal(W, r.back, { x: -0.3, y: 1.55, size: [1.5, 1.05], draw: (ctx, t) => { const w = 1.5, h = 1.05; ctx.save(); ctx.translate(-w / 2, -h);
    ctx.fillStyle = '#1f4fa8'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = w * 0.004;
    for (let i = 1; i < 10; i++) { ctx.beginPath(); ctx.moveTo(i * w / 10, 0); ctx.lineTo(i * w / 10, h); ctx.stroke(); }
    for (let i = 1; i < 7; i++) { ctx.beginPath(); ctx.moveTo(0, i * h / 7); ctx.lineTo(w, i * h / 7); ctx.stroke(); }
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = w * 0.01;
    const cx = w * 0.4, by = h * 0.85, ch = h * 0.7, cw = ch * 0.36;
    ctx.strokeRect(cx - cw / 2, by - ch * 0.85, cw, ch * 0.85);
    ctx.beginPath(); ctx.arc(cx, by - ch * 0.85, cw / 2, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, by - ch * 1.02, cw * 0.12, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + cw * 0.3, by - ch * 1.02); ctx.lineTo(w * 0.75, h * 0.2); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = `bold ${h * 0.1}px sans-serif`; ctx.fillText('LUBANG?', w * 0.6, h * 0.17); ctx.restore();
  } });
  props.doorOn(W, r.left, { x: 1.5, color: '#3b6fb6' });
  const desk = props.table(W, { pos: [0, 0, -1.6], size: [1.8, 0.78, 0.8] });
  W.box({ id: 'paper', pos: [-0.2, 0.79, -1.55], size: [0.42, 0.01, 0.3], color: '#ffffff' });
  // tutup pulpen raksasa (maket) di atas meja
  const capSpr = W.sprite({ id: 'capModel', pos: [0.45, 0.8, -1.55], size: [0.3, 0.42], anchor: 'bottom',
    draw: (ctx, t, o) => drawCap(ctx, 0, 0, 0.4, { glow: o.glow || 0 }) });
  props.lamp(W, { pos: [-2.6, 0, -3.0], on: true });
  props.chair(W, { pos: [2.4, 0, -2.6] });
  W.cylinder({ pos: [3.2, 0, -3.0], r: 0.22, rTop: 0.16, h: 0.4, color: '#c76a3a' });
  W.sphere({ pos: [3.2, 0.75, -3.0], r: 0.38, color: '#4f9e46', wSeg: 9, hSeg: 6 });
  return { r, desk, capSpr };
}

// Ruang kelas ujian.
export function classroom(S) {
  const { W, props } = S;
  const r = props.room(W, { w: 9, d: 8, h: 3.2, wall: '#f3e6c8', floor: '#b9c4cf', checker: ['#c7d1db', '#aeb9c4'] });
  props.wallDecal(W, r.back, { x: 0, y: 1.6, size: [3.2, 1.2], draw: (ctx, t) => { const w = 3.2, h = 1.2; ctx.save(); ctx.translate(-w / 2, -h);
    ctx.fillStyle = '#2f5e45'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = h * 0.05; ctx.strokeRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff'; ctx.font = `bold ${h * 0.28}px sans-serif`; ctx.textAlign = 'center';
    ctx.fillText('UJIAN AKHIR', w / 2, h * 0.45);
    ctx.font = `${h * 0.14}px sans-serif`; ctx.fillText('dilarang nyontek!', w / 2, h * 0.75); ctx.restore();
  } });
  props.windowOn(W, r.left, { x: 0.5, y: 1.0, size: [1.5, 1.3], sky: ['#5fb2ff', '#d8f0ff'] });
  props.frameOn(W, r.right, { x: -1.0, y: 2.0, size: [0.5, 0.35], bg: '#ffffff', accent: '#d44' });
  const desks = [];
  for (const [x, z] of [[-1.6, -1.0], [0, -1.0], [1.6, -1.0], [-1.6, 0.6], [0, 0.6], [1.6, 0.6]]) {
    desks.push(props.table(W, { pos: [x, 0, z], size: [1.0, 0.72, 0.6] }));
    W.box({ pos: [x - 0.1, 0.73, z + 0.02], size: [0.3, 0.01, 0.22], color: '#ffffff' });
  }
  return { r, desks };
}
