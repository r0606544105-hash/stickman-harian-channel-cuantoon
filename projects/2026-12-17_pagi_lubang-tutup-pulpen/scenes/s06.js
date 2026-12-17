// Kadang tutupnya ketelan dan nyangkut di tenggorokan!
import { classroom } from './lib/common.js';
import { kids } from './s05.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.62, shadow: 0.2 }, grade: { vignette: 0.32 } };
export default function (S) {
  const { cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  classroom(S);
  const tKet = w(3), tNy = w(5);
  const ks = kids(S, -1, { swallowAt: tKet });
  const k = ks[0];
  k.act([{ t: 0, pose: 'think' }, { t: tKet, pose: 'surprised', blend: 0.15 }, { t: tNy, pose: 'panic', speed: 1.6, blend: 0.2 }]);
  k.face([{ t: 0, eyes: 'half', mouth: 'flat' }, { t: tKet, eyes: 'wide', mouth: 'o', brows: 'raised' }, { t: tNy, eyes: 'dead', mouth: 'wavy', brows: 'worried' }]);
  k.extra = (ctx, j, t, px) => {
    if (t < tNy) return;
    ctx.fillStyle = 'rgba(230,60,60,0.9)'; ctx.font = `900 ${px * 0.14}px sans-serif`; ctx.textAlign = 'center';
    const s = 1 + 0.15 * Math.sin(t * 14); ctx.save(); ctx.translate(j.head[0], j.head[1] - px * 0.25); ctx.scale(s, s);
    ctx.lineWidth = px * 0.012; ctx.strokeStyle = '#16161c'; ctx.strokeText('!!', 0, 0); ctx.fillText('!!', 0, 0); ctx.restore();
  };
  ks[1].face([{ t: tNy, eyes: 'wide', mouth: 'o', brows: 'raised', look: [1, 0] }]);
  ks[2].face([{ t: tNy, eyes: 'wide', mouth: 'scream', brows: 'worried', look: [-1, 0] }]);
  cam.shot(0, { target: k, yaw: 20, pitch: 4, dist: 1.6, fov: 42 });
  cam.shot(tKet, { target: k, yaw: 0, pitch: 0, dist: 1.1, fov: 38, ease: 'outCubic' });
  cam.hold(tKet, 0.3);
  cam.shot(duration + 0.4, { target: k, yaw: -30, pitch: 10, dist: 2.4, fov: 46 });
  cam.shake(tNy, 0.8, 0.06);
}
