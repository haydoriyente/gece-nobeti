// Arkadaşlık eşitlemesini ağ olmadan, binlerce rastgele sıralamayla dener: gerçek Uye sınıfı, sahte çalışma ortamı
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AYAR, bekle, dunya } from './sahte.mjs';

const gorunum = (a, id) => { const m = a.ws.son, y = [m.list.some(x => x.id === id) && 'ark', m.istek.some(x => x.id === id) && 'ist', m.giden.includes(id) && 'gid'].filter(Boolean); return y.join('+') || 'yok'; };
const KARSI = { ark: 'ark', ist: 'gid', gid: 'ist', yok: 'yok' };

function denet(a, b) {
  const A = gorunum(a, b.id_), B = gorunum(b, a.id_), engel = (x, y) => !!x.u.eng[y.id_], s = [];
  if (KARSI[A] !== B && !(A === 'gid' && B === 'yok' && engel(b, a)) && !(B === 'gid' && A === 'yok' && engel(a, b))) s.push(`${A} / ${B}`);
  for (const [x, y] of [[a, b], [b, a]]) { const f = x.ws.son.list.find(q => q.id === y.id_); if (f && (f.on !== 1 || !/^Ad\d$/.test(f.name))) s.push('kart ' + JSON.stringify(f)); if (gorunum(x, y.id_) === 'yok' && x.u.k[y.id_]) s.push('artık kayıt ' + JSON.stringify(x.u.k[y.id_])); if (engel(x, y) && ['ist', 'ark'].includes(gorunum(x, y.id_))) s.push('engelli görünüyor'); }
  return s;
}
for (const [ad, kayip, tur] of [['sağlam ağ', 0, 1500], ['mesaj yitiren ağ, sonra yeniden bağlanış', .15, 600]]) test('rastgele sıralamalarda iki taraf uyuşur: ' + ad, { timeout: 120000 }, async () => {
  const hata = console.error; console.error = () => {}; const kotu = []; let grup = [];
  for (let n = 1; n <= tur; n++) {
    grup.push((async () => {
      let r = n * 7919; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) rnd();
      const w = dunya(rnd, kayip), a = w.ekle('AAAAAA2'), b = w.ekle('BBBBBB3'), op = [];
      for (let i = 0, m = 3 + Math.floor(rnd() * 9); i < m; i++) { const [x, y] = rnd() < .5 ? [a, b] : [b, a], t = ['ekle', 'ekle', 'ekle', 'kabul', 'cikar', 'cikar', 'ret', 'engelle'][Math.floor(rnd() * 8)]; op.push(x.id_[0] + '.' + t); w.iz.push(op.at(-1)); x.mesaj(x.ws, { t, id: y.id_ }); if (rnd() < .5) await bekle(rnd() * 6); }
      await w.dur(); if (kayip) { w.duzel(); a.tazele(); b.tazele(); await w.dur(); } const s = denet(a, b); if (s.length) kotu.push({ n, s, op: op.join(' '), iz: w.iz });
    })());
    if (grup.length === 100) { await Promise.all(grup); grup = []; }
  }
  await Promise.all(grup); console.error = hata; if (kotu.length) { kotu.sort((x, y) => x.op.length - y.op.length); console.log('# en kısa örnek', JSON.stringify(kotu[0], null, 1)); } assert.equal(kotu.length, 0);
});

test('rastgele anda hesap silinince diğerinde iz kalmaz', { timeout: 60000 }, async () => {
  let kotu = 0; await Promise.all(Array.from({ length: 300 }, async (_, n) => {
    let r = (n + 1) * 104729; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) rnd();
    const w = dunya(rnd), a = w.ekle('AAAAAA2'), b = w.ekle('BBBBBB3'); for (let i = 0; i < 6; i++) { const [x, y] = rnd() < .5 ? [a, 'BBBBBB3'] : [b, 'AAAAAA2']; if (x.u) x.mesaj(x.ws, { t: ['ekle', 'ekle', 'kabul', 'cikar'][Math.floor(rnd() * 4)], id: y }); if (rnd() < .5) await bekle(rnd() * 5); if (i === 3) a.yokOl(); }
    await w.dur(); const m = b.ws.son; if (Object.keys(b.u.k).length || m.list.length || m.istek.length || m.giden.length || a.u) kotu++;
  })); assert.equal(kotu, 0);
});

test('liste sınırları iki tarafta aynı uygulanır', async () => {
  const eski = [AYAR.arkadas, AYAR.istek]; AYAR.arkadas = 2; AYAR.istek = 2;
  try { for (let n = 1; n <= 150; n++) { let r = n * 6151; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) rnd(); const w = dunya(rnd), k = ['AAAAAA2', 'BBBBBB3', 'CCCCCC4', 'DDDDDD5', 'EEEEEE6'].map(id => w.ekle(id)); for (let i = 0; i < 30; i++) { const x = k[Math.floor(rnd() * 5)], y = k[Math.floor(rnd() * 5)]; if (x !== y) x.mesaj(x.ws, { t: ['ekle', 'ekle', 'kabul', 'kabul', 'cikar'][Math.floor(rnd() * 5)], id: y.id_ }); if (rnd() < .2) await bekle(rnd() * 3); } await w.dur(); for (const x of k) { assert.ok(x.ws.son.list.length <= 2, 'arkadaş sınırı'); assert.ok(x.ws.son.istek.length <= 2, 'istek sınırı'); for (const y of k) if (x.id_ < y.id_) assert.deepEqual(denet(x, y), [], 'tur ' + n); } } } finally { [AYAR.arkadas, AYAR.istek] = eski; }
});
