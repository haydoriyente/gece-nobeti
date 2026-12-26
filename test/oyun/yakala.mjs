// Doktor oynayan telefon: ekranda gördüğü çocuğu kovalar, atılır, tedavi seçer. Işınlanma ve kartın açılma süresi ölçülür.
// node test/oyun/yakala.mjs [js klasörü]
import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const K = pathToFileURL(resolve(process.argv[2] || 'public/js') + '/').href; await import(K + 'sim.js'); await import(K + 'netcode.js');
const { Sim, dist } = globalThis.NobetSim, { InputQueue, Client, TICK, SNAP } = globalThis.NobetNet;
function run({ rtt, jit, seed }) {
  let r = seed; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  const sim = Sim.online({ night: 0, seed, doc: { human: true, name: 'T' }, kids: [0, 1, 2, 3].map(ch => ({ ch, human: false })) }); sim.cfg = { ...sim.cfg, heat: .1 };
  const q = new InputQueue(), up = [], down = []; let now = 0, lu = 0, ld = 0; const lat = () => rtt / 2 + rnd() * jit;
  const c = new Client({ init: sim.initPack(), you: 'doc', tick: 0 }, m => { lu = Math.max(lu, now + lat()); up.push([lu, JSON.stringify(m)]); });
  let st = 0, ct = rtt / 2, tick = 0, px = null, deg = null, sic = 0, geri = 0, kart = [], onay = [], say = 0, ret = 0, vardi = false, t0 = 0, onayli = false, secT = 0;
  while (!sim.over && now < 100) {
    now += 1 / 60;
    while (up.length && up[0][0] <= now) q.push(JSON.parse(up.shift()[1]));
    while (st + TICK <= now) { st += TICK; sim.step(TICK, { doc: q.next() }); if (++tick % SNAP === 0 || sim.over) { ld = Math.max(ld, now + lat()); down.push([ld, JSON.stringify({ t: 's', ...sim.pack('doc'), ack: q.ack })]); sim.clearEvents(); } }
    while (down.length && down[0][0] <= now) c.recv(JSON.parse(down.shift()[1]), now);
    const S = c.S, d = S.doc;
    while (ct + TICK <= now) {
      ct += TICK; const A = S.kids.filter(k => !(k.calm > 0) && !k.gizli && !(k.hid > 0)).sort((a, b) => dist(a, d) - dist(b, d)), k = A[0]; let o = {};
      if (c.own.pick) { secT += TICK; if (secT > .7) { o.pick = c.own.pick.opts.indexOf(c.own.pick.k.need); secT = 0; } } else if (k && !d.ch) { const p = sim.constructor.yol ? k : k, g = dist(k, d) || 1; o = { mx: (p.x - d.x) / g, my: (p.y - d.y) / g, dash: g < 135 && rnd() < .25 }; }
      c.input(o);
    }
    c.frame(now, 1 / 60, (now - ct) / TICK);
    if (px) { const h = Math.hypot(d.x - px.x, d.y - px.y) * 60; if (h > 900) sic++; const b = (d.x - px.x) * d.fx + (d.y - px.y) * d.fy; if (b < -4 && !(d.slipT > 0)) geri++; } px = { x: d.x, y: d.y };
    const deyen = !d.pick && !d.ch && !(d.rage > 0) && !(d.stun > 0) && !(d.slipT > 0) && S.docTarget && S.docTarget(); if (deyen && deg == null) deg = now; if (!deyen && !d.pick) deg = null;
    if (d.pick && !vardi) { vardi = true; t0 = now; onayli = false; if (deg != null) { kart.push(now - deg); deg = null; } say++; } if (vardi && d.pick && !d.pick.bekle && !onayli) { onayli = true; onay.push(now - t0); } if (!d.pick && vardi) { vardi = false; if (!onayli) ret++; }
  }
  return { sic, geri, say, ret, kart, onay };
}
for (const [rtt, jit] of [[.05, .02], [.1, .04], [.18, .07], [.3, .1]]) {
  let R = { sic: 0, geri: 0, say: 0, ret: 0, kart: [], onay: [] }; for (let s = 1; s <= 12; s++) { const q = run({ rtt, jit, seed: s * 97 }); for (const k in R) R[k] = Array.isArray(R[k]) ? R[k].concat(q[k]) : R[k] + q[k]; }
  const P = (a, p) => Math.round(1000 * ([...a].sort((x, y) => x - y)[Math.floor(a.length * p)] || 0));
  console.log(`gecikme ${rtt * 1000 | 0} ms: sıçrama ${R.sic}, geri kayma karesi ${R.geri}, yakalama ${R.say}, kart temastan sonra orta ${P(R.kart, .5)} / en geç %5 ${P(R.kart, .95)} ms, sorular ${P(R.onay, .5)} / ${P(R.onay, .95)} ms sonra, geri alınan ${R.ret}`);
}
