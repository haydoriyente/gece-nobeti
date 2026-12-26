// Maç: beş gerçek oyuncu, kopma ve dönüş, geç katılma, rövanş, çökme. Maç 12 kat hızlı döner.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { olana, sunucu, uyeler, uyu } from './yardimci.mjs';

const AYAR = { hiz: 12, ip: { kayit: { n: 500, sn: 3600 }, kurtar: { n: 500, sn: 900 } }, odaHak: { n: 100, sn: 600 }, baslaHak: { n: 500, sn: 3600 }, sahipBekle: 800, koltukLobi: 5000, koltukMac: 2500, macSessiz: 1500, sayimMs: 120 };
let s; before(async () => { s = await sunucu({ ayar: AYAR }); }); const surenler = new Set(); after(() => { surenler.forEach(clearInterval); return s?.dur(); });
const KIM = ['doc', 'k0', 'k1', 'k2', 'k3'], cik = (...k) => k.forEach(x => { clearInterval(x.surer); if (x.oh?.ws.readyState === 1) x.oh.yolla({ t: 'ayril' }); });
// Elindeki telefonla oynar gibi: yön değiştirir, tuşa basar, ping atar
function oyna(x) { let k = 0; clearInterval(x.surer); x.surer = setInterval(() => { if (x.oh.ws.readyState !== 1) return; k += 6; x.oh.yolla({ t: 'i', k, d: Math.floor(Math.random() * 65), f: Math.random() < .3 ? [1, 2, 4, 8, 16, 32, 64][Math.floor(Math.random() * 7)] : 0 }); x.oh.yolla({ t: 'ping', c: k }); }, 100); surenler.add(x.surer); }
async function kur(...adlar) { const k = await uyeler(s, ...adlar), kod = await k[0].odaAc(0); for (const x of k) await x.odaya(kod); return [kod, ...k]; }
const basla = async (a, ...k) => { a.oh.yolla({ t: 'basla' }); return Promise.all([a, ...k].map(async x => { const m = await x.oh.bekle('basla'); oyna(x); return m; })); };
const yer = (m, x) => m.slots.findIndex(q => q.p?.id === x.id);

test('beş kişi: sayım, maç, sonuç; rövanşta doktorluk sırayla herkese geçer', { timeout: 120000 }, async () => {
  const [kod, ...k] = await kur('D1', 'D2', 'D3', 'D4', 'D5'), [a, ...d] = k; a.oh.yolla({ t: 'basla' }); for (const n of [3, 2, 1]) assert.equal((await d[0].oh.bekle('say')).n, n); a.oh.yolla({ t: 'basla' }); assert.equal((await a.oh.bekle('err')).err, 'simdi-olmaz'); const doktorlar = [];
  for (let tur = 0; tur < 5; tur++) {
    const ilk = await (tur ? basla(a, ...d) : Promise.all(k.map(async x => { const m = await x.oh.bekle('basla'); oyna(x); return m; })));
    assert.deepEqual(new Set(ilk.map(m => m.you)), new Set(KIM)); const doktor = k[ilk.findIndex(m => m.you === 'doc')]; doktorlar.push(doktor.ad); assert.equal(ilk[0].init.doc.name, doktor.ad); assert.equal(ilk[0].init.doc.human, true); assert.ok(ilk[0].init.kids.every(q => q.human)); assert.equal(new Set(ilk[0].init.kids.map(q => q.ch)).size, 4); k.forEach((x, i) => assert.equal(ilk[i].you, KIM[yer(x.oh.oda, x)]));
    if (!tur) { d[0].oh.yolla({ t: 'otur', slot: 0 }); assert.equal((await d[0].oh.bekle('err')).err, 'simdi-olmaz'); d[1].oh.yolla({ t: 'gece', n: 1 }); assert.equal((await d[1].oh.bekle('err')).err, 'yetki'); }
    const son = await Promise.all(k.map(x => x.oh.bekle('son', 30000))); son.forEach((m, i) => { assert.equal(m.sonuc.me, ilk[i].you); assert.equal(m.sonuc.online, true); assert.ok(['doc', 'kids'].includes(m.sonuc.win)); assert.equal(m.sonuc.players.length, 5); assert.ok(m.sonuc.yildiz.unvan); assert.deepEqual(m.sonuc.slots.map(q => q.kim), KIM); assert.equal(m.sonuc.slots.find(q => q.p.id === k[i].id).kim, m.sonuc.me); });
    for (const x of k) { clearInterval(x.surer); assert.ok(x.oh.sayi.s > 50); } await a.oh.bekle(m => m.t === 'oda' && m.st === 'son'); if (tur === 4) break; d[2].oh.yolla({ t: 'rovans' }); for (const x of k) await x.oh.bekle(m => m.t === 'oda' && m.st === 'lobi'); assert.equal(a.oh.oda.slots.filter(q => q.p).length, 5, 'takım dağılmaz'); assert.notEqual(a.oh.oda.slots[0].p.id, doktor.id);
  }
  assert.equal(new Set(doktorlar).size, 5, 'beş turda beş ayrı doktor: ' + doktorlar); cik(...k); void kod;
});

test('anlık durum paketi: biçim, ack ilerler, saat akar', async () => {
  const [, a, b] = await kur('P1', 'P2'); const p = []; b.oh.her = m => m.t === 's' && p.push(m); await basla(a, b); await olana(() => p.length > 60); const [x, y] = [p[10], p.at(-1)]; for (const f of ['T', 'c', 'sc', 'd', 'k', 'sp', 'sh', 'tr', 'm', 'ack']) assert.ok(f in x, f); assert.ok(y.T > x.T); assert.ok(y.ack > x.ack); assert.equal(x.k.length, 4); for (let i = 1; i < p.length; i++) assert.ok(p[i].T >= p[i - 1].T); cik(a, b);
});

test('karanlıkta gizli çocuğun yeri doktora gitmez, çocuklara gider', { timeout: 60000 }, async () => {
  const [kod, a, b] = await kur('F1', 'F2'), D = new Map(), C = new Map(); a.oh.her = m => m.t === 's' && D.set(m.T, m); b.oh.her = m => m.t === 's' && C.set(m.T, m); await basla(a, b); await s.nesne('ODA', kod, '_karanlik'); await Promise.all([a.oh.bekle('son', 40000), b.oh.bekle('son', 40000)]);
  let gizli = 0, fark = 0, acik = 0; const son = m => m.at(-1); // paketin son alanı: gizli
  for (const [T, d] of D) { const c = C.get(T); if (!c) continue; if (!(d.dk > .5)) { assert.deepEqual(d.k, c.k); acik++; continue; } d.k.forEach((k, n) => { if (!son(c.k[n])) return; gizli++; assert.equal(k[4], 0, 'hız gizli'); if (k[0] !== c.k[n][0] || k[1] !== c.k[n][1]) fark++; }); }
  assert.ok(acik > 50); assert.ok(gizli > 5, 'karanlık yaşandı: ' + gizli); assert.ok(fark > 0, 'gerçek yer gönderilmedi'); cik(a, b);
});

test('kopan oyuncuyu bot sürer, dönünce geri alır; süre geçince yeri boşalır', async () => {
  const [kod, a, b, c] = await kur('K1', 'K2', 'K3'); const p = []; a.oh.her = m => m.t === 's' && p.push(m); await basla(a, b, c); const i = yer(a.oh.oda, b), insan = () => p.at(-1).k[i - 1][28]; await olana(() => p.length > 5); assert.equal(insan(), 1);
  b.oh.kes(); await a.oh.bekle(m => m.t === 'oda' && m.slots[i].p?.on === 0); await olana(() => insan() === 0); await b.odaya(kod); const m = await b.oh.bekle('basla'); assert.equal(m.you, KIM[i]); assert.ok(m.tick > 0); assert.equal(m.init.kids[i - 1].name, 'K2'); await olana(() => insan() === 1); assert.equal(a.oh.oda.slots[i].p.on, 1);
  await b.oh.bekle(m => m.t === 'oda' && m.st !== 'lobi').catch(() => {}); oyna(b); clearInterval(c.surer); const j = yer(a.oh.oda, c); c.oh.kes(); await a.oh.bekle(m => m.t === 'oda' && m.slots[j].p === null, 5000).catch(e => { if (a.oh.oda.st === 'oyun') throw e; }); cik(a, b);
});

test('ses vermeyen telefon bota geçer, uyanınca aynı soketten geri alır', async () => {
  const [, a, b] = await kur('S1', 'S2'); await basla(a, b); const i = yer(a.oh.oda, b); clearInterval(b.surer); await a.oh.bekle(m => m.t === 'oda' && m.slots[i].p?.on === 0, 4000); assert.equal(b.oh.kapali, null); b.oh.yolla({ t: 'ping', c: 1 }); const m = await b.oh.bekle('basla'); assert.equal(m.you, KIM[i]); await b.oh.bekle(m => m.c === 1); await olana(() => a.oh.oda.slots[i].p.on === 1); cik(a, b);
});

test('maça geç gelen botun yerine geçer; sahip çıkınca maç sürer', async () => {
  const [kod, a, b] = await kur('G1', 'G2'), [c, d, e, f] = await uyeler(s, 'G3', 'G4', 'G5', 'G6'); await basla(a, b); await uyu(200); await c.odaya(kod); const m = await c.oh.bekle('basla'); assert.ok(/^k[0-3]$/.test(m.you)); assert.ok(m.tick > 0); assert.equal(m.init.kids[+m.you[1]].name, 'G3'); assert.equal(m.init.kids[+m.you[1]].human, true); oyna(c); await olana(() => c.oh.sayi.s > 3);
  await d.odaya(kod); await e.odaya(kod); await f.odaya(kod); assert.equal(f.oh.son.err, 'dolu'); oyna(d); oyna(e); clearInterval(a.surer); a.oh.yolla({ t: 'ayril' }); await b.oh.bekle(m => m.t === 'oda' && m.host === b.id && !m.slots[0].p); const n = b.oh.sayi.s; await olana(() => b.oh.sayi.s > n + 5); await f.odaya(kod); assert.equal((await f.oh.bekle('basla')).you, 'doc'); oyna(f); cik(b, c, d, e, f); await olana(async () => (await s.nesne('ODA', kod, '_depo')).v === null);
});

test('tek kişi botlarla oynar; herkes koparsa maç bekler, dönülmezse lobiye düşer', { timeout: 60000 }, async () => {
  const [kod, a] = await kur('T1'); await basla(a); clearInterval(a.surer); a.oh.kes(); await uyu(1000); await a.odaya(kod); let m = await a.oh.bekle('basla'); const t1 = m.tick; assert.ok(t1 < 1200, 'kimse yokken maç ilerlemez: ' + t1); assert.equal(m.you, 'doc'); oyna(a); await a.oh.bekle('son', 30000); clearInterval(a.surer);
  const oda = a.oh.oda; void oda; a.oh.kes(); await uyu(300); await a.odaya(kod); m = await a.oh.bekle('son'); assert.equal(m.sonuc.me, 'doc', 'sonuç ekranında dönene sonuç yeniden gelir'); a.oh.yolla({ t: 'rovans' }); await a.oh.bekle(m => m.t === 'oda' && m.st === 'lobi'); assert.equal(a.oh.oda.you, 0, 'tek kişi doktor kalır'); await basla(a); clearInterval(a.surer); a.oh.kes(); await uyu(3500); await a.odaya(kod); assert.equal(a.oh.oda.st, 'lobi'); cik(a);
});

test('maçta sunucu çökerse oda lobiye döner', async () => {
  const [kod, a, b] = await kur('C1', 'C2'); await basla(a, b); clearInterval(a.surer); clearInterval(b.surer); await s.nesne('ODA', kod, '_oldur'); await a.oh.kapandi; await a.odaya(kod); assert.equal(a.oh.oda.st, 'lobi'); await b.odaya(kod); await olana(() => a.oh.oda.slots.filter(x => x.p?.on).length === 2); await basla(a, b); cik(a, b);
});

test('sayımda kopan bot olarak başlar, herkes koparsa sayım durur', async () => {
  const [kod, a, b] = await kur('Y1', 'Y2'); a.oh.yolla({ t: 'basla' }); await a.oh.bekle('say'); const i = yer(a.oh.oda, b); b.oh.kes(); const m = await a.oh.bekle('basla'); assert.equal(m.init.kids[i - 1].human, false); assert.equal(m.init.kids[i - 1].name, 'Y2'); oyna(a); await b.odaya(kod); assert.equal((await b.oh.bekle('basla')).you, KIM[i]); cik(a, b);
  const [kod2, c] = await kur('Y3'); c.oh.yolla({ t: 'basla' }); await c.oh.bekle('say'); c.oh.kes(); await uyu(700); await c.odaya(kod2); assert.equal(c.oh.oda.st, 'lobi'); cik(c);
});

test('maç mesajlarında çöp: motor bozulmaz', async () => {
  const [, a, b] = await kur('B1', 'B2'); await basla(a, b); for (const m of [{ t: 'i' }, { t: 'i', k: 1e9, d: 1, f: 1 }, { t: 'i', k: -5, d: 99, f: 1 }, { t: 'i', k: 'x', d: null, f: {} }, { t: 'i', k: 1.5, d: 1, f: 1 }, { t: 'i', k: 9e6, d: 3, f: 255 }, { t: 'i', k: 9e6, d: 3, f: 192 }]) b.oh.yolla(m); const n = b.oh.sayi.s || 0; await olana(() => b.oh.sayi.s > n + 20); assert.equal(b.oh.kapali, null); assert.equal(a.oh.oda.st, 'oyun'); assert.doesNotMatch(s.log, /"hata"/, 'sunucu kaydında hata yok'); cik(a, b);
});
