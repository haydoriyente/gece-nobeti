// Bot maçlarıyla denge ölçümü: node test/oyun/denge.mjs [maç sayısı]
import '../../public/js/sim.js';
const { Sim } = globalThis.NobetSim, N = +process.argv[2] || 14, only = process.argv[3];
function many(make, hz = 60) {
  let w = 0, c = 0, t = 0; const E = {};
  for (let i = 0; i < N; i++) { const s = make(i * 77 + 5); s.doc.bot = true; s.kids.forEach(k => k.bot = true); let g = 0; while (!s.over && g++ < hz * 900) { s.step(1 / hz, {}); for (const e of s.events) E[e.type] = (E[e.type] || 0) + 1 / N; s.clearEvents(); } w += s.over === 'doc'; c += s.chaos; t += s.t; }
  const f = k => k + (E[k] || 0).toFixed(1); return `doktor %${w / N * 100 | 0} · ${t / N | 0} sn · kaos ${c / N | 0} · ${['calm', 'rage', 'scare', 'decoy', 'escape', 'cut', 'hit', 'prank', 'slip', 'duck', 'sabun', 'clean', 'cry', 'rescue'].map(f).join(' ')}`;
}
const solo = (n, sk, idle) => many(seed => { const s = new Sim(n, 'doc', seed); s.skill = sk; s.idle = idle; return s; });
for (let n = 0; n < 3; n++) {
  if (!only || only === 'solo') { console.log(`GECE ${n + 1} tek/acemi    `, solo(n, .4, 2.5)); console.log(`GECE ${n + 1} tek/çok acemi`, solo(n, .25, 5)); console.log(`GECE ${n + 1} çocuk modu   `, many(seed => new Sim(n, 'kid', seed))); }
  if (!only || only === 'cok' || only === 'n' + (n + 1)) for (const [ad, sk, idle] of [['iyi doktor', 1.2, .3], ['orta doktor', .7, .9], ['acemi doktor', .4, 1.8]]) for (const ins of [4, 1]) console.log(`GECE ${n + 1} çevrimiçi ${ad}, ${ins} gerçek çocuk`, many(seed => { const s = Sim.online({ night: n, seed, doc: {}, kids: [0, 1, 2, 3].map(ch => ({ ch, human: ch < ins })) }); if (process.env.H) s.cfg = { ...s.cfg, heat: +process.env.H }; s.skill = sk; s.idle = idle; return s; }, 30));
}
