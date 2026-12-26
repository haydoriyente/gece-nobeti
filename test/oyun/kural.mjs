// Kural denetimi: rastgele girdiyle 200 maç. node test/oyun/kural.mjs
// 1) Durum bozulmuyor (NaN, duvar içi, sınır dışı). 2) Karanlıkta doktorun paketi gizli çocuğun yerini sızdırmıyor.
// 3) Her gece bir kez karanlık, bir kez final. 4) Sonuçta herkese ayrı unvan var. 5) Kapı pervazına takılan oyuncu geçiyor.
import assert from 'node:assert/strict';
import '../../public/js/sim.js';
const { Sim, WALLS, dist, GIZLI } = globalThis.NobetSim; let r = 99; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
let gizliTik = 0, karanlik = 0, mac = 0, sizinti = 0, buyuk = 0;
for (let m = 0; m < 200; m++) {
  const S = Sim.online({ night: m % 3, seed: m + 1, doc: { human: true, name: 'D' }, kids: [0, 1, 2, 3, 4].sort(() => rnd() - .5).slice(0, 4).map((ch, n) => ({ ch, human: rnd() < .5, name: 'K' + n })) }); const kim = ['doc', 'k0', 'k1', 'k2', 'k3'], I = {}, gor = {}, E = {}; let g = 0;
  while (!S.over && g++ < 30 * 200) {
    for (const k of kim) if (!I[k] || rnd() < .06) { const a = rnd() * 6.28; I[k] = { mx: Math.cos(a), my: Math.sin(a), act: rnd() < .5 }; }
    const inp = {}; for (const k of kim) inp[k] = { ...I[k], throw: rnd() < .05, dash: rnd() < .04, cry: rnd() < .01, trap: rnd() < .04, tap: rnd() < .2, pick: rnd() < .05 ? rnd() * 3 | 0 : null }; if (inp.doc) { const t = S.docTarget(); if (t) inp.doc.tut = S.kids.indexOf(t); } S.step(1 / 30, inp);
    for (const o of [S.doc, ...S.kids]) { assert.ok([o.x, o.y, o.fx, o.fy, o.v].every(Number.isFinite), 'NaN ' + o.id); assert.ok(o.x > 49.9 && o.x < 1230.1 && o.y > 125.9 && o.y < 674.1, 'sınır dışı'); if (!(o.calm > 0)) assert.ok(!WALLS.some(s => o.x > s.x && o.x < s.x + s.w && o.y > s.y && o.y < s.y + s.h), 'duvar içi'); }
    for (const e of S.events) E[e.type] = (E[e.type] || 0) + (e.type !== 'perde' || e.n === 3);
    const p = S.pack('doc'), tam = S.pack(); buyuk = Math.max(buyuk, JSON.stringify(tam).length);
    S.kids.forEach((k, n) => { if (!k.gizli) { gor[n] = [Math.round(k.x * 10), Math.round(k.y * 10)]; return; } gizliTik++; assert.equal(p.k[n][GIZLI], 1); assert.deepEqual(p.k[n].slice(0, 2), gor[n], 'gizli çocuğun yeri pakette'); if ((p.e || []).some(e => ['slip', 'duck', 'sabun'].includes(e.type) ? e.who === k.id : e.k === n && !['cut', 'escape', 'thunder', 'swallow', 'cheek', 'spit', 'decoy'].includes(e.type))) sizinti++; for (const e of S.events) if (['slip', 'duck'].includes(e.type) && e.who === 'doc') assert.ok(p.e.some(q => q.type === e.type && q.who === 'doc'), 'doktor neden kaydığını duymuyor'); });
    if (S.dark <= .5) assert.equal(p, tam); // ışık varken herkese aynı paket: sunucu bir kez yazıya çevirir
    S.clearEvents();
  }
  assert.ok(S.over, 'maç bitmedi'); mac++; karanlik += E.dark || 0; if (S.t > S.cfg.dur * .62) assert.equal(E.dark, 1, 'karanlık bir kez'); if (S.t > S.cfg.dur - 19) assert.equal(E.perde, 1, 'final bir kez');
  const R = S.result(); assert.equal(R.unvanlar.length, 5); assert.equal(new Set(R.unvanlar.filter(u => u.unvan !== 'Uslu çocuk').map(u => u.unvan)).size, R.unvanlar.filter(u => u.unvan !== 'Uslu çocuk').length); assert.ok(R.unvanlar.every(u => u.neden)); if (R.win === 'kids') assert.ok(!/sabahı gördü|kahraman/.test(R.unvanlar[0].unvan + R.unvanlar[0].neden)); assert.ok(!/undefined|NaN|\bnull\b/.test(JSON.stringify([R.unvanlar, R.an ? R.an.metin : '', R.kilpayi])));
}
assert.equal(sizinti, 0);
// Kapı: 4 kapının pervazına 1-26 birim taşarak yürüyen herkes öbür yana geçer
let gecen = 0, deneme = 0; for (const [a, b] of [[180, 300], [540, 700], [980, 1100]]) for (const y0 of [320, 400]) for (let s = 1; s <= 26; s += 5) for (const yan of [-1, 1]) {
  const S = Sim.online({ night: 0, seed: 5, doc: {}, kids: [0, 1, 2, 3].map(ch => ({ ch, human: true })) }), k = S.kids[0]; k.x = yan < 0 ? a + 18 - s : b - 18 + s; k.y = y0; const yon = y0 < 358 ? 1 : -1; for (let i = 0; i < 30; i++) S.move(k, 0, yon, 212, 1 / 30); deneme++; if ((k.y - 358) * yon > 20) gecen++; }
assert.equal(gecen, deneme, `kapı ${gecen}/${deneme}`);
// Kurbağa yatağın üstünden aşar, eşyanın içinde kalmaz
{ const S = Sim.online({ night: 0, seed: 5, doc: {}, kids: [2, 0, 1, 3].map(ch => ({ ch, human: true })) }), k = S.kids[0]; k.x = 600; k.y = 262; S.body(k, { mx: 0, my: -1, dash: true }, 1 / 30); assert.ok(k.ustu, 'masa üstünden sıçrayış'); for (let i = 0; i < 30; i++) S.body(k, {}, 1 / 30); assert.ok(k.y < 170 && !globalThis.NobetSim.inside(k.x, k.y, 17), 'iniş'); }
console.log(`tamam: ${mac} maç, ${karanlik} karanlık, ${gizliTik} gizli çocuk-tiki sızıntısız, kapı ${gecen}/${deneme}, en büyük paket ${buyuk} bayt`);
