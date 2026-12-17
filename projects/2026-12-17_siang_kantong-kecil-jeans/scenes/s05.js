// Dia nyerah: "Desainernya pasti NPC."
import { shop, drawJeans } from './lib/common.js';
import { cast } from './s01.js';
export const meta = { mode: '3d', world: { sky: { top: '#9fd0ff', bottom: '#eaf6ff' }, ambient: 0.6, shadow: 0.2 }, grade: { vignette: 0.3 } };
export default function (S) {
  const { cam, duration } = S;
  const w = (i) => (S.words[i] ? S.words[i].start : duration);
  shop(S);
  const { guy, sel } = cast(S);
  const tNy = w(1), tNPC = w(4);
  guy.act([{ t: 0, pose: 'sad' }, { t: tNy, pose: 'facepalm', blend: 0.25 }, { t: tNPC - 0.4, pose: 'shrug', blend: 0.25 }]);
  guy.face([{ t: 0, eyes: 'half', mouth: 'frown', brows: 'sad' }, { t: tNPC - 0.4, eyes: 'half', mouth: 'smirk', brows: 'flat' }]);
  guy.hold = [{ hand: 'R', from: 0, to: 99, draw: (ctx) => drawJeans(ctx, 0, 0.02, 0.3) }];
  guy.talk([[w(2), duration]]);
  sel.face([{ t: 0, eyes: 'normal', mouth: 'smile', look: [-1, 0] }]);
  cam.shot(0, { target: guy, yaw: 30, pitch: 10, dist: 2.6, fov: 46 });
  cam.shot(tNy, { target: guy, yaw: 10, pitch: 14, dist: 2.0, fov: 44 });
  cam.hold(tNy, 0.3);
  cam.shot(duration + 0.4, { target: guy, yaw: -10, pitch: 2, dist: 2.3, fov: 42, ease: 'outCubic' });
  return { overlay(ctx, t, Wd, Hd) {
    const p = S.pop(t, tNPC, 0.35); if (p <= 0) return; const u = Wd / 1080;
    ctx.save(); ctx.translate(Wd * 0.5, Hd * 0.1); ctx.scale(p * u, p * u); ctx.rotate(-0.05);
    ctx.fillStyle = '#9aa3ad'; ctx.strokeStyle = '#16161c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-230, -90, 460, 180, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = '900 130px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NPC', 0, 6);
    ctx.font = '900 40px monospace'; ctx.fillStyle = '#16161c'; ctx.fillText('lv. 1', 170, -110); ctx.restore();
  } };
}
