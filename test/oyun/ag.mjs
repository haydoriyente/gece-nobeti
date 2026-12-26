// Gecikmeli ağda tahmin ne kadar şaşıyor? node test/oyun/ag.mjs
import '../../public/js/sim.js'; import '../../public/js/netcode.js';
const { Sim } = globalThis.NobetSim, { InputQueue, Client, TICK, SNAP } = globalThis.NobetNet;
export function run({ you, rtt, jit, loss = 0, secs = 90, seed = 3 }) {
  let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const human = { doc: { human: you === 'doc', name: 'Test' }, kids: [0, 1, 2, 3].map(ch => ({ ch, human: you === 'k' + ch, name: null })) };
  const sim = Sim.online({ night: 0, seed, ...human }); sim.cfg = { ...sim.cfg, heat: .12, dur: secs };
  const q = new InputQueue(), up = [], down = []; let now = 0, msgs = 0, lastUp = 0, lastDn = 0;
  const lat = () => rtt / 2 + rnd() * jit + (rnd() < loss ? .25 : 0);
  const c = new Client({ init: sim.initPack(), you, tick: 0 }, m => { msgs++; lastUp = Math.max(lastUp, now + lat()); up.push([lastUp, JSON.stringify(m)]); });
  let st = 0, ct = rtt / 2, dir = 0, dt = 0, inp = {}, tick = 0; const errs = [], steps = []; let px = null, evs = 0;
  while (!sim.over && now < secs + 2) {
    now += 1 / 120;
    while (up.length && up[0][0] <= now) q.push(JSON.parse(up.shift()[1]));
    while (st + TICK <= now) { st += TICK; sim.step(TICK, { [you]: q.next() }); if (++tick % SNAP === 0 || sim.over) { lastDn = Math.max(lastDn, now + lat()); down.push([lastDn, JSON.stringify({ t: 's', ...sim.pack(you), ack: q.ack })]); sim.clearEvents(); } }
    while (down.length && down[0][0] <= now) { c.recv(JSON.parse(down.shift()[1]), now); errs.push(Math.hypot(c.err.x, c.err.y)); }
    while (ct + TICK <= now) { ct += TICK; dt -= TICK; if (dt <= 0) { dt = .15 + rnd() * .5; dir = rnd() * 6.28; inp = { mx: Math.cos(dir), my: Math.sin(dir), act: rnd() < .2 }; if (rnd() < .15) inp = {}; }
      const one = { ...inp, dash: rnd() < .02, throw: rnd() < .03, trap: rnd() < .02, tap: rnd() < .2 }; if (c.own.pick && rnd() < .05) one.pick = Math.floor(rnd() * 3); c.input(one); }
    evs += c.frame(now, 1 / 120, (now - ct) / TICK).length; const o = c.S.who(you); if (px && !(o.calm > 0)) steps.push(Math.hypot(o.x - px.x, o.y - px.y) * 120); px = { x: o.x, y: o.y };
  }
  errs.sort((a, b) => a - b); steps.sort((a, b) => a - b); const P = (a, p) => a[Math.floor(a.length * p)] || 0;
  return { you, rtt, jit, loss, msgPerSec: +(msgs / now).toFixed(1), err50: +P(errs, .5).toFixed(1), err95: +P(errs, .95).toFixed(1), err99: +P(errs, .99).toFixed(1), hiz99: Math.round(P(steps, .99)), sicrama: steps.filter(v => v > 1500).length, olay: evs, gecikme: +(c.delay || 0).toFixed(3) };
}
if (process.argv[1].endsWith('ag.mjs')) for (const you of ['doc', 'k0', 'k2']) for (const [rtt, jit, loss] of [[.04, .01, 0], [.08, .03, 0], [.16, .06, .01], [.3, .1, .03]]) console.log(JSON.stringify(run({ you, rtt, jit, loss })));
