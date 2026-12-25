// Arkadaşlık, çevrimiçi durumu, davet, engel; iki tarafın hep uyuşması
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { dostYap, olana, sunucu, uyeler, uyu } from './yardimci.mjs';

const AYAR = { ip: { kayit: { n: 500, sn: 3600 }, kurtar: { n: 500, sn: 900 } }, ayrilis: 700, durumAra: 100, macSonu: 300, yayinHak: { n: 1e5, sn: 600 }, engelleHak: { n: 1e5, sn: 600 }, sosyalHak: { n: 1e5, sn: 600 }, davetHak: { n: 1e5, sn: 600 }, davetAra: 600, istek: 4, arkadas: 5, ekleHak: { n: 400, sn: 600 }, yokla: 1500, sessiz: 2500, pingsiz: 60000, uyeKova: { n: 40, sn: 40 } };
let s; before(async () => { s = await sunucu({ ayar: AYAR }); }); after(() => s?.dur());
const depo = async a => (await s.nesne('UYE', a.id, '_depo')).v;
const durum = (a, b, on) => olana(() => a.sh.ark.list.find(x => x.id === b.id)?.on === on, 6000, `${a.ad} → ${b.ad} = ${on}`);
const kapat = (...k) => Promise.all(k.map(x => x.sh.ws.readyState === 1 && x.sh.kapat()));

test('istek, kabul, ret, geri çekme, çıkarma', async () => {
  const [a, b, c] = await uyeler(s, 'Ali', 'Banu', 'Can'); await a.sosyal(); await b.sosyal(); await c.sosyal();
  a.sh.yolla({ t: 'ekle', id: b.id.toLowerCase() }); await a.sh.bekle(m => m.giden?.[0] === b.id); const i = await b.sh.bekle(m => m.istek?.length); assert.deepEqual(i.istek, [{ id: a.id, name: 'Ali', av: 0 }]);
  b.sh.yolla({ t: 'kabul', id: a.id }); const l = await a.sh.bekle(m => m.list?.length && m.list[0].on === 1); assert.deepEqual(l, { t: 'arkadas', list: [{ id: b.id, name: 'Banu', av: 1, on: 1 }], istek: [], giden: [] }); await durum(b, a, 1);
  a.sh.yolla({ t: 'ekle', id: b.id }); assert.deepEqual(await a.sh.bekle('err'), { t: 'err', err: 'zaten', id: b.id });
  for (const [id, err] of [[a.id, 'kendin'], ['2222222', 'yok'], ['x', 'yok'], [null, 'yok']]) { a.sh.yolla({ t: 'ekle', id }); assert.equal((await a.sh.bekle('err')).err, err); }
  c.sh.yolla({ t: 'ekle', id: a.id }); await a.sh.bekle(m => m.istek?.length); a.sh.yolla({ t: 'ret', id: c.id }); await c.sh.bekle(m => m.giden && !m.giden.length); a.sh.yolla({ t: 'kabul', id: c.id }); assert.equal((await a.sh.bekle('err')).err, 'istek-yok');
  c.sh.yolla({ t: 'ekle', id: a.id }); await a.sh.bekle(m => m.istek?.length); c.sh.yolla({ t: 'cikar', id: a.id }); await a.sh.bekle(m => m.istek && !m.istek.length);
  b.sh.yolla({ t: 'cikar', id: a.id }); await a.sh.bekle(m => m.list && !m.list.length); assert.deepEqual((await depo(b)).k, {}, 'ilişki bitince kayıt kalmaz'); await olana(async () => !Object.keys((await depo(a)).k).length); await kapat(a, b, c);
});

test('karşılıklı ekleme beklemeden arkadaş yapar, aynı anda bile', async () => {
  for (let n = 0; n < 4; n++) { const [a, b] = await uyeler(s, 'Bir', 'İki'); await a.sosyal(); await b.sosyal(); a.sh.yolla({ t: 'ekle', id: b.id }); b.sh.yolla({ t: 'ekle', id: a.id }); await durum(a, b, 1); await durum(b, a, 1); await olana(() => !a.sh.ark.giden.length && !a.sh.ark.istek.length && !b.sh.ark.giden.length && !b.sh.ark.istek.length); await kapat(a, b); }
});

test('çevrimiçi, maçta, çevrimdışı; yenileme yanıp sönmez; çevrimdışıyken gelen istek durur', async () => {
  const [a, b, c] = await uyeler(s, 'Ece', 'Fatih', 'Gül'); await a.sosyal(); await b.sosyal(); await dostYap(a, b);
  b.sh.yolla({ t: 'durum', on: 2 }); await durum(a, b, 2); b.sh.yolla({ t: 'durum', on: 1 }); await durum(a, b, 1); b.sh.yolla({ t: 'durum', on: 9 });
  const once = a.sh.hepsi; b.sh.kes(); await uyu(200); await b.sosyal(); assert.equal(b.sh.ark.list[0].on, 1, 'yenileyince listesi hazır'); await uyu(1000); assert.equal(a.sh.hepsi, once, 'arkadaş yenilemeyi görmez');
  b.sh.kes(); await durum(a, b, 0); a.sh.yolla({ t: 'davet', id: b.id, room: 'ABCDE' }); assert.equal((await a.sh.bekle('err')).err, 'cevrimdisi');
  await c.sosyal(); c.sh.yolla({ t: 'ekle', id: b.id }); await uyu(200); await b.sosyal(); assert.equal(b.sh.ark.istek[0].id, c.id); await durum(a, b, 1);
  await a.api('profile', { name: 'Eceİki', av: 4 }); await b.sh.bekle(m => m.list?.[0]?.name === 'Eceİki' && m.list[0].av === 4); await kapat(a, b, c);
});

test('iki sekme: biri kapanınca çevrimiçi kalır', async () => {
  const [a, b] = await uyeler(s, 'Hale', 'İrem'); await a.sosyal(); await b.sosyal(); await dostYap(a, b); const ilk = b.sh; await b.sosyal(); ilk.yolla({ t: 'durum', on: 2 }); await durum(a, b, 2); await ilk.kapat(); await durum(a, b, 1); await uyu(1000); await durum(a, b, 1); await b.sh.kapat(); await durum(a, b, 0); await kapat(a);
});

test('ölü soket sonsuza dek çevrimiçi göstermez', async () => {
  const [a, b] = await uyeler(s, 'Jale', 'Kaan'); await a.sosyal(); await b.sosyal(); await dostYap(a, b); const p = setInterval(() => a.sh.yolla('{"t":"ping"}'), 400);
  try { b.sh.yolla('{"t":"ping"}'); await b.sh.bekle('pong'); /* b susar ama soketi açık kalır */ await durum(a, b, 0); assert.equal((await b.sh.kapandi).kod, 4000); assert.equal(a.sh.kapali, null, 'ping atan düşmez'); assert.ok((await s.say())['uye.mesaj'] < 400, 'ping nesneyi uyandırmaz'); await b.sosyal(); await durum(a, b, 1); } finally { clearInterval(p); } await kapat(a, b);
});

test('davet, ret, sıklık, yabancıya davet yok', async () => {
  const [a, b, c] = await uyeler(s, 'Lale', 'Murat', 'Naz'); for (const x of [a, b, c]) await x.sosyal(); await dostYap(a, b);
  a.sh.yolla({ t: 'davet', id: b.id, room: 'ABCDE' }); assert.deepEqual(await b.sh.bekle('davet'), { t: 'davet', from: { id: a.id, name: 'Lale', av: 0 }, room: 'ABCDE' });
  a.sh.yolla({ t: 'davet', id: b.id, room: 'ABCDE' }); assert.equal((await a.sh.bekle('err')).err, 'cok-hizli'); b.sh.yolla({ t: 'davetret', id: a.id }); assert.deepEqual(await a.sh.bekle('davetret'), { t: 'davetret', id: b.id, name: 'Murat' });
  c.sh.yolla({ t: 'davet', id: b.id, room: 'ABCDE' }); assert.equal((await c.sh.bekle('err')).err, 'arkadas-degil'); a.sh.yolla({ t: 'davet', id: b.id, room: '<b>' }); await uyu(150); assert.equal(b.sh.sayi.davet, 1); await kapat(a, b, c);
});

test('engellenen istek ve davet gönderemez, engellendiğini anlamaz', async () => {
  const [a, b] = await uyeler(s, 'Oya', 'Pelin'); await a.sosyal(); await b.sosyal(); await dostYap(a, b); a.sh.yolla({ t: 'engelle', id: b.id }); await b.sh.bekle(m => m.list && !m.list.length);
  b.sh.yolla({ t: 'davet', id: a.id, room: 'ABCDE' }); assert.equal((await b.sh.bekle('err')).err, 'arkadas-degil'); b.sh.yolla({ t: 'ekle', id: a.id }); await b.sh.bekle(m => m.giden?.length === 1); await uyu(200); assert.deepEqual((await depo(a)).k, {}); assert.equal(a.sh.ark.istek.length, 0);
  a.sh.yolla({ t: 'ekle', id: b.id }); await durum(a, b, 1); await durum(b, a, 1); await kapat(a, b); // engelleyen ekleyince engel kalkar
});

test('sınırlar: bekleyen istek ve arkadaş sayısı', async () => {
  const k = await uyeler(s, 'Hedef', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6'), [h, ...d] = k; for (const x of k) await x.sosyal();
  for (const x of d.slice(0, 4)) { x.sh.yolla({ t: 'ekle', id: h.id }); await x.sh.bekle(m => m.giden?.length); } await olana(() => h.sh.ark.istek.length === 4); d[4].sh.yolla({ t: 'ekle', id: h.id }); await olana(() => h.sh.ark.istek.length === 4 && h.sh.ark.istek.some(x => x.id === d[4].id) && !h.sh.ark.istek.some(x => x.id === d[0].id), 5000, 'en eski istek düşer'); await olana(() => !d[0].sh.ark.giden.length); assert.equal(d[4].sh.sayi.err, undefined);
  for (const x of d.slice(1, 5)) h.sh.yolla({ t: 'kabul', id: x.id }); await olana(() => h.sh.ark.list.length === 4); h.sh.gelen.length = 0; await dostYap(d[0], h); d[5].sh.yolla({ t: 'ekle', id: h.id }); await h.sh.bekle(m => m.istek?.length === 1); h.sh.yolla({ t: 'kabul', id: d[5].id }); assert.equal((await h.sh.bekle('err')).err, 'arkadas-dolu'); await kapat(...k);
});

test('nesne yeniden başlasa da liste ve durum toparlanır', async () => {
  const [a, b] = await uyeler(s, 'Rana', 'Sema'); await a.sosyal(); await b.sosyal(); await dostYap(a, b); await s.nesne('UYE', b.id, '_oldur'); await b.sh.kapandi; await durum(a, b, 0); await b.sosyal(); assert.equal(b.sh.ark.list[0].name, 'Rana'); await durum(b, a, 1); await durum(a, b, 1); await kapat(a, b);
});

test('bozuk, büyük ve sel gibi mesajlar', async () => {
  const [a, b] = await uyeler(s, 'Tuna', 'Umut'); await a.sosyal(); for (const m of ['', '{', '[]', 'null', JSON.stringify({ t: 5 })]) a.sh.yolla(m); for (const t of ['constructor', '__proto__', 'toString', 'kur', 'sil', 'yokOl', 'hasOwnProperty']) a.sh.yolla({ t, id: b.id }); a.sh.yolla({ t: 'ping', x: 1 }); await a.sh.bekle('pong'); a.sh.yolla('x'.repeat(2000)); assert.equal((await a.sh.kapandi).kod, 4008); await a.sosyal(); a.sh.yolla('x'.repeat(4097)); assert.equal((await a.sh.kapandi).kod, 4009, 'dev mesaj ilk seferde kapatır');
  await a.sosyal(); a.sh.ws.send(Buffer.from([1, 2, 3])); a.sh.yolla({ t: 'ping', x: 1 }); await a.sh.bekle('pong'); for (let i = 0; i < 400 && !a.sh.kapali; i++) a.sh.yolla({ t: 'davetret', id: b.id }); assert.equal((await a.sh.kapandi).kod, 4008); assert.equal((await a.api('me')).kod, 200);
});

test('hesap silinince iki yönde de iz kalmaz', async () => {
  const [a, b, c, d] = await uyeler(s, 'Vural', 'Yeşim', 'Zeki', 'Ada'); for (const x of [a, b, c, d]) await x.sosyal(); await dostYap(a, b); a.sh.yolla({ t: 'ekle', id: c.id }); await c.sh.bekle(m => m.istek?.length); d.sh.yolla({ t: 'ekle', id: a.id }); await a.sh.bekle(m => m.istek?.length); await b.sh.kapat(); await a.api('delete', {});
  for (const x of [b, c, d]) await olana(async () => { return !(await depo(x)).k[a.id]; }); await kapat(c, d);
});

test('rastgele eşzamanlı işlemlerden sonra iki taraf hep uyuşur (yavaş ve sırasız ağ)', { timeout: 120000 }, async () => {
  const y = await sunucu({ ayar: { ...AYAR, gecikme: 60, arkadas: 60, istek: 30, yokla: 6e5, uyeKova: { n: 400, sn: 100 } } });
  try {
    const k = await uyeler(y, 'R1', 'R2', 'R3'); for (const x of k) await x.sosyal(); let r = 7; const rnd = n => (r = r * 16807 % 2147483647) % n, sapma = [], gorulen = new Set();
    for (let tur = 0; tur < 25; tur++) {
      for (let i = 0; i < 14; i++) { const a = k[rnd(3)], b = k[rnd(3)]; if (a !== b) a.sh.yolla({ t: ['ekle', 'ekle', 'ekle', 'kabul', 'cikar', 'cikar', 'ret', 'engelle'][rnd(tur % 2 ? 7 : 8)], id: b.id }); if (rnd(4) === 0) await uyu(rnd(50)); }
      await uyu(1200); const eng = Object.fromEntries(await Promise.all(k.map(async x => [x.id, (await y.nesne('UYE', x.id, '_depo')).v.eng])));
      const il = (a, b) => { const m = a.sh.ark, y = [m.list.some(x => x.id === b.id) && 'ark', m.istek.some(x => x.id === b.id) && 'ist', m.giden.includes(b.id) && 'gid'].filter(Boolean); gorulen.add(y[0] || 'yok'); return y.join('+') || 'yok'; }, KARSI = { ark: 'ark', ist: 'gid', gid: 'ist', yok: 'yok' };
      for (const a of k) for (const b of k) if (a.id < b.id) { const A = il(a, b), B = il(b, a); if (KARSI[A] !== B && !(A === 'gid' && B === 'yok' && eng[b.id][a.id]) && !(B === 'gid' && A === 'yok' && eng[a.id][b.id])) sapma.push(`tur ${tur} ${a.ad}:${A} ${b.ad}:${B}`); }
      for (const a of k) for (const f of a.sh.ark.list) { if (f.on !== 1) sapma.push(`tur ${tur} durum ${a.ad}`); if (!/^R\d$/.test(f.name)) sapma.push(`tur ${tur} adsız`); }
    }
    assert.deepEqual(sapma, []); assert.equal(gorulen.size, 4, 'her ilişki türü denendi');
  } finally { await y.dur(); }
});
