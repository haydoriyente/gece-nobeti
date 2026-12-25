// Lobi: giriş, koltuk, karakter, sahiplik, atma, uyku, yeniden başlama, kötü mesaj
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { olana, sunucu, uyeler, uyu } from './yardimci.mjs';

const AYAR = { ip: { kayit: { n: 500, sn: 3600 }, kurtar: { n: 500, sn: 900 } }, odaHak: { n: 100, sn: 600 }, sahipBekle: 800, sahipLobi: 800, koltukLobi: 3000, koltukKurucu: 9000, koltukZorla: 500, odaBos: 4000, sayimMs: 150, ifadeAra: 300, baslaHak: { n: 3, sn: 3600 } };
let s; before(async () => { s = await sunucu({ ayar: AYAR }); }); after(() => s?.dur());
const kisi = (m, x) => m.slots.findIndex(k => k.p?.id === x.id), cik = (...k) => k.forEach(x => x.oh?.ws.readyState === 1 && x.oh.yolla({ t: 'ayril' }));

test('kodla katılma, dolu oda, olmayan oda, üye olmayan', async () => {
  const [a, b, c, d, e, f] = await uyeler(s, 'Ada', 'Bora', 'Cem', 'Defne', 'Efe', 'Fulya'), kod = await a.odaAc(2); await a.odaya(kod);
  assert.deepEqual({ ...a.oh.oda, slots: a.oh.oda.slots.map(x => x.ch) }, { t: 'oda', code: kod, host: a.id, st: 'lobi', night: 2, bot: true, slots: [5, 0, 1, 2, 3], you: 0 }); assert.deepEqual(a.oh.oda.slots[0].p, { id: a.id, name: 'Ada', av: 0, on: 1 });
  for (const x of [b, c, d, e]) await x.odaya(kod.toLowerCase()); await olana(() => a.oh.oda.slots.every(x => x.p)); assert.deepEqual(new Set(a.oh.oda.slots.slice(1).map(x => x.ch)).size, 4); assert.equal(a.oh.oda.slots[kisi(a.oh.oda, e)].ch, 4, 'sevdiği karakter boşsa onunla oturur'); assert.equal(e.oh.oda.you, kisi(e.oh.oda, e));
  await f.odaya(kod); assert.deepEqual(f.oh.son, { t: 'err', err: 'dolu' }); assert.equal((await f.oh.kapandi).kod, 4005); await f.odaya('22222'); assert.equal(f.oh.son.err, 'yok'); await f.odaya('a/../b'); assert.equal(f.oh.son.err, 'yok'); f.cerez = null; await f.odaya(kod); assert.equal(f.oh.son.err, 'uye');
  b.oh.yolla({ t: 'ayril' }); await olana(() => a.oh.oda.slots.filter(x => x.p).length === 4); cik(a, c, d, e); await olana(async () => (await s.nesne('ODA', kod, '_depo')).v === null); assert.equal((await s.nesne('ODA', kod, '_depo')).alarm, null, 'son oyuncu çıkınca oda silinir'); await a.odaya(kod); assert.equal(a.oh.son.err, 'yok');
});

test('koltuk ve karakter çakışması', async () => {
  const [a, b, c] = await uyeler(s, 'Ada', 'Bora', 'Cem'), kod = await a.odaAc(); for (const x of [a, b, c]) await x.odaya(kod); await olana(() => a.oh.oda.slots.filter(x => x.p).length === 3); const B = kisi(a.oh.oda, b), C = kisi(a.oh.oda, c);
  b.oh.yolla({ t: 'otur', slot: 0 }); assert.equal((await b.oh.bekle('err')).err, 'koltuk-dolu'); b.oh.yolla({ t: 'ch', ch: a.oh.oda.slots[C].ch }); assert.equal((await b.oh.bekle('err')).err, 'ch-dolu');
  const bos = [0, 1, 2, 3, 4].find(x => !a.oh.oda.slots.some((k, i) => i && k.p && k.ch === x)); b.oh.yolla({ t: 'ch', ch: bos }); await b.oh.bekle(m => m.t === 'oda' && m.slots[B].ch === bos); assert.equal(new Set(b.oh.oda.slots.slice(1).map(x => x.ch)).size, 4, 'bot karakteri değişir, çift olmaz');
  const yer = b.oh.oda.slots.findIndex(x => !x.p); b.oh.yolla({ t: 'otur', slot: yer }); await b.oh.bekle(m => m.t === 'oda' && m.you === yer && m.slots[yer].ch === bos); // karakteri yanında gelir
  a.oh.yolla({ t: 'otur', slot: B }); await a.oh.bekle(m => m.t === 'oda' && m.you === B && !m.slots[0].p); c.oh.yolla({ t: 'otur', slot: 0 }); await c.oh.bekle(m => m.t === 'oda' && m.you === 0 && m.slots[0].ch === 5); c.oh.yolla({ t: 'ch', ch: 1 });
  for (const m of [{ t: 'otur', slot: 9 }, { t: 'otur', slot: -1 }, { t: 'otur' }, { t: 'otur', slot: '1' }, { t: 'ch', ch: 5 }, { t: 'ch', ch: 1.5 }, { t: 'ch', ch: null }]) a.oh.yolla(m); a.oh.yolla({ t: 'ping', c: 7 }); assert.deepEqual(await a.oh.bekle('pong'), { t: 'pong', c: 7 }); assert.equal(a.oh.oda.you, B); assert.equal(new Set(a.oh.oda.slots.slice(1).map(x => x.ch)).size, 4); cik(a, b, c);
});

test('iki kişi aynı anda aynı koltuğa ve karaktere uzanırsa biri alır', async () => {
  const k = await uyeler(s, 'Ada', 'Bora', 'Cem'), [a, b, c] = k, kod = await a.odaAc(); for (const x of k) await x.odaya(kod); const bosCh = [0, 1, 2, 3, 4].find(x => !c.oh.oda.slots.some((q, i) => i && q.p && q.ch === x));
  b.oh.yolla({ t: 'otur', slot: 4 }); c.oh.yolla({ t: 'otur', slot: 4 }); b.oh.yolla({ t: 'ch', ch: bosCh }); c.oh.yolla({ t: 'ch', ch: bosCh }); await uyu(300); const m = a.oh.oda; assert.equal(m.slots.filter(x => x.p).length, 3); assert.ok([b.id, c.id].includes(m.slots[4].p.id)); assert.equal((b.oh.sayi.err || 0) + (c.oh.sayi.err || 0), 2); assert.equal(new Set(m.slots.slice(1).map(x => x.ch)).size, 4); cik(...k);
});

test('yetki: gece, başlat, at yalnız oda sahibinde; atılan geri giremez', async () => {
  const [a, b] = await uyeler(s, 'Ada', 'Bora'), kod = await a.odaAc(); await a.odaya(kod); await b.odaya(kod);
  for (const m of [{ t: 'gece', n: 1 }, { t: 'basla' }, { t: 'at', id: a.id }]) { b.oh.yolla(m); assert.equal((await b.oh.bekle('err')).err, 'yetki'); } b.oh.yolla({ t: 'rovans' }); assert.equal((await b.oh.bekle('err')).err, 'simdi-olmaz');
  a.oh.yolla({ t: 'gece', n: 2 }); await b.oh.bekle(m => m.t === 'oda' && m.night === 2); for (const n of [3, -1, '1', null, 1.2]) a.oh.yolla({ t: 'gece', n }); a.oh.yolla({ t: 'at', id: a.id }); a.oh.yolla({ t: 'at', id: 'x' });
  a.oh.yolla({ t: 'at', id: b.id }); await b.oh.bekle('atildin'); await a.oh.bekle(m => m.t === 'oda' && kisi(m, b) < 0); assert.equal(a.oh.oda.night, 2); await b.odaya(kod); assert.equal(b.oh.son.t, 'atildin'); assert.equal(a.oh.oda.slots.filter(x => x.p).length, 1); cik(a);
});

test('hazır ifadeler yayılır ve seyrelir', async () => {
  const [a, b] = await uyeler(s, 'Ada', 'Bora'), kod = await a.odaAc(); await a.odaya(kod); await b.odaya(kod); for (const e of [8, -1, 'x', 1.5]) a.oh.yolla({ t: 'ifade', e }); for (let i = 0; i < 5; i++) a.oh.yolla({ t: 'ifade', e: 3 }); assert.deepEqual(await b.oh.bekle('ifade'), { t: 'ifade', slot: 0, e: 3 }); await uyu(350); a.oh.yolla({ t: 'ifade', e: 0 }); assert.equal((await b.oh.bekle('ifade')).e, 0); assert.equal(b.oh.sayi.ifade, 2); cik(a, b);
});

test('link atmaya çıkan kurucu: vekil geçer, dönünce sahipliği ve koltuğu geri alır', async () => {
  const [a, b] = await uyeler(s, 'Ada', 'Bora'), kod = await a.odaAc(); for (const x of [a, b]) await x.odaya(kod); a.oh.kes(); await b.oh.bekle(m => m.t === 'oda' && m.slots[0].p.on === 0 && m.host === a.id); await b.oh.bekle(m => m.t === 'oda' && m.host === b.id, 4000);
  await uyu(3600); assert.equal(b.oh.oda.slots[0].p?.id, a.id, 'kurucunun koltuğu ötekilerden uzun saklanır'); await a.odaya(kod); assert.equal(a.oh.oda.you, 0); assert.equal(a.oh.oda.host, a.id); assert.equal(a.oh.oda.slots[0].p.on, 1); cik(a, b);
});

test('kurucu kendi isteğiyle çıkarsa sahiplik kalıcı geçer; uzun kopan koltuğunu yitirir', async () => {
  const [a, b, c] = await uyeler(s, 'Ada', 'Bora', 'Cem'), kod = await a.odaAc(); for (const x of [a, b, c]) await x.odaya(kod); a.oh.yolla({ t: 'ayril' }); await b.oh.bekle(m => m.t === 'oda' && m.host === b.id); await a.odaya(kod); assert.equal(a.oh.oda.host, b.id);
  c.oh.kes(); await b.oh.bekle(m => m.t === 'oda' && kisi(m, c) < 0, 6000); assert.equal(b.oh.oda.host, b.id); cik(a, b);
});

test('dolu lobide kopuk oyuncunun yeri yeni gelene verilir', async () => {
  const k = await uyeler(s, 'A1', 'A2', 'A3', 'A4', 'A5', 'A6'), kod = await k[0].odaAc(); for (const x of k.slice(0, 5)) await x.odaya(kod); k[2].oh.kes(); await k[1].oh.bekle(m => m.t === 'oda' && m.slots.some(x => x.p?.on === 0)); await k[5].odaya(kod); assert.equal(k[5].oh.son.err, 'dolu'); await uyu(600); await k[5].odaya(kod); assert.ok(k[5].oh.oda); assert.ok(kisi(k[5].oh.oda, k[2]) < 0); cik(...k);
});

test('aynı üye ikinci sekmeden girerse eskisi bırakılır', async () => {
  const [a] = await uyeler(s, 'Ada'), kod = await a.odaAc(); await a.odaya(kod); const ilk = a.oh; await a.odaya(kod); assert.equal((await ilk.bekle('err')).err, 'baska'); assert.equal(a.oh.oda.slots.filter(x => x.p).length, 1); assert.equal(a.oh.oda.slots[0].p.on, 1); a.oh.yolla({ t: 'ping', c: 1 }); await a.oh.bekle('pong'); await uyu(300); assert.equal(a.oh.oda.slots[0].p.on, 1); cik(a);
});

test('koltuğu tam boşalırken dönen oyuncu yine girer', async () => {
  const [a, b] = await uyeler(s, 'Ada', 'Bora'), kod = await a.odaAc(); await a.odaya(kod); await b.odaya(kod); b.oh.kes(); await uyu(2950); for (let n = 0; n < 6; n++) { await b.odaya(kod); assert.ok(b.oh.oda, JSON.stringify(b.oh.son)); assert.equal(b.oh.oda.slots.filter(x => x.p).length, 2); await uyu(60); } cik(a, b);
});

test('lobi işleri seyrekleştirilir', async () => {
  const [a] = await uyeler(s, 'Ada'), kod = await a.odaAc(); await a.odaya(kod); await s.say(true); for (let n = 0; n < 60; n++) a.oh.yolla({ t: 'gece', n: n % 3 }); await a.oh.bekle(m => m.err === 'cok-hizli'); await uyu(300); assert.ok((await s.say()).satir < 30); assert.equal(a.oh.kapali, null); cik(a);
});

test('kimse kalmayınca oda bir süre durur, sonra silinir', async () => {
  const [a, b] = await uyeler(s, 'Ada', 'Bora'), kod = await a.odaAc(); await a.odaya(kod); a.oh.kes(); await uyu(2500); await b.odaya(kod); assert.ok(b.oh.oda, 'sahibi yokken linkle girilebilir'); b.oh.kes(); await olana(async () => (await s.nesne('ODA', kod, '_depo')).v === null, 9000); await b.odaya(kod); assert.equal(b.oh.son.err, 'yok'); const kod2 = await a.odaAc(); await olana(async () => (await s.nesne('ODA', kod2, '_depo')).v === null, 9000, 'hiç girilmeyen oda silinir');
});

test('lobi uyur, uyanınca eksiksiz döner; sunucu yeniden başlasa da oda durur', { timeout: 90000 }, async () => {
  const [a, b, c] = await uyeler(s, 'Ada', 'Bora', 'Cem'), kod = await a.odaAc(1); await a.odaya(kod); await b.odaya(kod); b.oh.yolla({ t: 'otur', slot: 3 }); await a.oh.bekle(m => m.t === 'oda' && m.slots[3].p?.id === b.id); const once = a.oh.oda, dogum = (await s.say())['dogum:' + kod]; assert.equal(dogum, 1);
  a.oh.yolla('{"t":"ping"}'); await a.oh.bekle('pong'); await uyu(16000); assert.equal(a.oh.kapali, null, 'uyurken soket açık'); a.oh.yolla({ t: 'gece', n: 2 }); await b.oh.bekle(m => m.t === 'oda' && m.night === 2); assert.equal((await s.say())['dogum:' + kod], 2, 'nesne gerçekten uyudu ve yeniden doğdu'); assert.deepEqual({ ...a.oh.oda, night: 1 }, once);
  await c.odaya(kod); assert.equal(c.oh.oda.slots.filter(x => x.p?.on).length, 3); await s.nesne('ODA', kod, '_oldur'); await a.oh.kapandi; await b.oh.kapandi; await a.odaya(kod); assert.equal(a.oh.oda.you, 0); assert.equal(a.oh.oda.host, a.id); assert.equal(a.oh.oda.slots[3].p.id, b.id); await b.odaya(kod); assert.equal(b.oh.oda.you, 3); cik(a, b);
});

test('bozuk, büyük ve sel gibi mesajlar yalnız göndereni düşürür', async () => {
  const [a, b] = await uyeler(s, 'Ada', 'Bora'), kod = await a.odaAc(); await a.odaya(kod); await b.odaya(kod);
  for (const m of ['', '{{', '"x"', JSON.stringify({ t: {} })]) b.oh.yolla(m); for (const t of ['constructor', '__proto__', 'toString', 'odaSil', 'i', 'son']) b.oh.yolla({ t, k: 1, d: 1, f: 1 }); b.oh.yolla({ t: 'ping', c: { x: 1 } }); assert.deepEqual(await b.oh.bekle('pong'), { t: 'pong' }); b.oh.yolla('x'.repeat(4096)); b.oh.yolla('y'.repeat(600)); assert.equal((await b.oh.kapandi).kod, 4008); await olana(() => a.oh.oda.slots.some(x => x.p?.id === b.id && !x.p.on));
  await b.odaya(kod); b.oh.yolla('x'.repeat(1e5)); assert.equal((await b.oh.kapandi).kod, 4009, 'dev mesaj ilk seferde kapatır');
  await b.odaya(kod); for (let i = 0; i < 600 && !b.oh.kapali; i++) b.oh.yolla({ t: 'ping', c: i }); assert.equal((await b.oh.kapandi).kod, 4008); assert.equal(a.oh.kapali, null); a.oh.yolla({ t: 'ping', c: 2 }); await a.oh.bekle(m => m.c === 2); cik(a);
});

test('oturum kapanınca ve hesap silinince oda bağlantısı da biter, ad oda kaydında kalmaz', async () => {
  const [a, b, c] = await uyeler(s, 'Adalet', 'Boranım', 'Cemre'), kod = await a.odaAc(); for (const x of [a, b, c]) await x.odaya(kod); const iz = async x => { const t = JSON.stringify((await s.nesne('ODA', kod, '_depo')).v); return t.includes(x.id) || t.includes(x.ad); };
  const bs = b.oh; assert.equal((await b.api('logout', {})).kod, 200); assert.equal((await bs.bekle('err')).err, 'uye'); await a.oh.bekle(m => m.t === 'oda' && kisi(m, b) < 0); assert.equal(await iz(b), false);
  const as = a.oh; assert.equal((await a.api('delete', {})).kod, 200); assert.equal((await as.bekle('err')).err, 'uye'); await c.oh.bekle(m => m.t === 'oda' && kisi(m, a) < 0 && m.host === c.id); assert.equal(await iz(a), false); await c.api('delete', {}); await olana(async () => (await s.nesne('ODA', kod, '_depo')).v === null);
});

test('üye aynı anda tek odada oturur; başlatma hakkı saatliktir', async () => {
  const [a, b] = await uyeler(s, 'Ada', 'Bora'), k1 = await a.odaAc(); await a.odaya(k1); await b.odaya(k1); const ilk = a.oh, k2 = await a.odaAc(); await uyu(150); assert.equal(ilk.kapali, null, 'yeni oda açmak tek başına eskisinden çıkarmaz'); await a.odaya('22222'); await uyu(150); assert.equal(ilk.kapali, null, 'yanlış kod da çıkarmaz');
  await a.odaya(k2); assert.equal((await ilk.bekle('err')).err, 'baska'); await b.oh.bekle(m => m.t === 'oda' && kisi(m, a) < 0 && m.host === b.id); assert.equal(a.oh.oda.you, 0); cik(b);
  for (let n = 0; n < 3; n++) { a.oh.yolla({ t: 'basla' }); await a.oh.bekle(m => m.t === 'oda' && m.st === 'sayim'); await s.nesne('ODA', k2, '_oldur'); await a.oh.kapandi; await a.odaya(k2); } a.oh.yolla({ t: 'basla' }); const e = await a.oh.bekle(m => m.t === 'err' && m.err !== 'mac-koptu'); assert.equal(e.err, 'cok'); assert.ok(e.sn > 0); assert.equal(a.oh.oda.st, 'lobi'); cik(a);
});
