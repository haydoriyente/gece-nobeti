// Gerçek sınıflar sahte ortamda: durum haberinin tutarlılığı ve maliyeti, depolama hatası, haklar, oda temizliği, https çerezi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AYAR, Oda, Sinir, Uye, bekle, dunya, durumlu, soket, worker } from './sahte.mjs';

const uret = n => { let r = n * 7919; const f = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) f(); return f; };
const ID = ['AAAAAA2', 'BBBBBB3', 'CCCCCC4'];

test('durum haberi: seyrek gider ama menüdeki kişi arkadaşını hep doğru görür', { timeout: 60000 }, async () => {
  const eski = { ...AYAR }; Object.assign(AYAR, { durumAra: 25, macSonu: 40, ayrilis: 30, yokla: 1e6 }); const kotu = [];
  try {
    await Promise.all(Array.from({ length: 250 }, async (_, n) => {
      const rnd = uret(n + 1), w = dunya(rnd), k = ID.map(id => w.ekle(id)); for (const a of k) for (const b of k) if (a !== b) a.mesaj(a.ws, { t: 'ekle', id: b.id_ }); await w.dur();
      for (let i = 0; i < 14; i++) { const a = k[Math.floor(rnd() * 3)]; a.webSocketMessage(a.ws, JSON.stringify({ t: 'durum', on: rnd() < .5 ? 1 : 2 })); if (rnd() < .6) await bekle(rnd() * 45); }
      await bekle(130); await w.dur(); for (const a of k) if (a.hedef() === 1) for (const b of k) if (a !== b) { const g = a.ws.son.list.find(x => x.id === b.id_)?.on; if (g !== b.hedef()) kotu.push(`${n} ${a.id_} → ${b.id_}: ${g}, gerçek ${b.hedef()}`); }
    }));
    assert.deepEqual(kotu, []);
  } finally { Object.assign(AYAR, eski); }
});

test('durum değiştirip duran üye hak bitince arkadaşlarına ulaşamaz; rövanşta haber gitmez', async () => {
  const eski = { ...AYAR }; Object.assign(AYAR, { durumAra: 0, macSonu: 20, yokla: 1e6, yayinHak: { n: 12, sn: 600 } });
  try {
    const w = dunya(() => .1), [a, b] = ID.map(id => w.ekle(id)); a.mesaj(a.ws, { t: 'ekle', id: b.id_ }); b.mesaj(b.ws, { t: 'ekle', id: a.id_ }); await w.dur(); const say = () => w.iz.filter(x => x[1] === 'esle').length; let t = say();
    await a.webSocketMessage(a.ws, '{"t":"durum","on":2}'); await w.dur(); assert.equal(say(), ++t); await a.webSocketMessage(a.ws, '{"t":"durum","on":1}'); await a.webSocketMessage(a.ws, '{"t":"durum","on":2}'); await bekle(40); await w.dur(); assert.equal(say(), t, 'maç bitip hemen yeni maç: haber yok');
    for (let i = 0; i < 40; i++) { await a.webSocketMessage(a.ws, `{"t":"durum","on":${i % 2 + 1}}`); await bekle(22); } await w.dur(); assert.ok(say() <= 14, 'hak: ' + say());
  } finally { Object.assign(AYAR, eski); }
});

test('haklar üyenindir: sekme açmak ya da yeniden bağlanmak yenilemez', async () => {
  const eski = { ...AYAR }; Object.assign(AYAR, { engelleHak: { n: 3, sn: 600 }, ekleHak: { n: 2, sn: 600 }, sosyalHak: { n: 2, sn: 600 } });
  try {
    const w = dunya(() => .1), a = w.ekle(ID[0]); w.ekle(ID[1]); const cok = () => a.n_.sok.flatMap(s => s.gelen).filter(m => m.err === 'cok-hizli').length;
    for (let i = 0; i < 6; i++) { const ws = soket({ h: 'h', bas: Date.now(), on: 1, y: 1, m: {} }); a.n_.sok.push(ws); await a.mesaj(ws, { t: 'engelle', id: 'ZZZZZZ' + (i + 2) }); } assert.equal(cok(), 3); assert.equal(Object.keys(a.u.eng).length, 3);
    for (let i = 0; i < 5; i++) await a.mesaj(a.ws, { t: 'cikar', id: ID[1] }); assert.equal(cok(), 6); const y = a.n_.yazma; for (let i = 0; i < 50; i++) await a.mesaj(a.ws, { t: 'engelle', id: 'YYYYYY' + (i % 8 + 2) }); await bekle(2); assert.equal(a.n_.yazma, y, 'hak bitince veri tabanına yazılmaz');
    const b = durumlu(Uye, {}, ID[0]); b.kv.set('u', structuredClone(a.n_.kv.get('u'))); const c = new Uye(b.o.ctx, {}); assert.ok(c.u.hak.engelleHak[1] >= 3, 'hak uykudan sonra da durur');
  } finally { Object.assign(AYAR, eski); }
});

test('istek kutusu: yeni gelen en eskiyi düşürür, düşenin giden listesi de temizlenir', async () => {
  const eski = AYAR.istek; AYAR.istek = 3;
  try {
    const w = dunya(() => .1), h = w.ekle('HHHHHH2'), k = [2, 3, 4, 5, 6].map(n => w.ekle('KKKKKK' + n)); for (const x of k) { x.mesaj(x.ws, { t: 'ekle', id: h.id_ }); await w.dur(); }
    assert.deepEqual(h.ws.son.istek.map(x => x.id).sort(), ['KKKKKK4', 'KKKKKK5', 'KKKKKK6']); assert.deepEqual(k.map(x => x.ws.son.giden.length), [0, 0, 1, 1, 1]); assert.ok(k.every(x => !x.ws.gelen.some(m => m.err)));
    h.mesaj(h.ws, { t: 'kabul', id: 'KKKKKK6' }); await w.dur(); assert.equal(k[4].ws.son.list[0].id, h.id_);
  } finally { AYAR.istek = eski; }
});

test('depolama hatasında hesap yarım silinmez, kayıt ve yeni kod başarılı görünmez', async () => {
  const hata = console.error; console.error = () => {};
  try {
    const w = dunya(() => .1), [a, b] = ID.map(id => w.ekle(id)); a.mesaj(a.ws, { t: 'ekle', id: b.id_ }); b.mesaj(b.ws, { t: 'ekle', id: a.id_ }); await w.dur(); a.odaNot('ABCDE'); await bekle(1);
    a.n_.bozuk = true; assert.deepEqual(await a.sil('h'), { err: 'yogun' }); assert.equal(a.kimlik('h').id, a.id_); assert.equal(a.ws.readyState, 1); assert.equal(b.ws.son.list.length, 1); assert.throws(() => a.yeniKod('h', 'yeni')); assert.equal(a.u.kur, 'k', 'yazılamayan kod bellekte de geçmez'); assert.throws(() => a.profil('h', { name: 'Yeni' })); assert.equal(a.u.name, 'Ad2');
    a.n_.bozuk = false; assert.deepEqual(await a.sil('h'), {}); await w.dur(); assert.equal(a.u, null); assert.equal(a.n_.kv.size, 0); assert.equal(a.ws.readyState, 3); assert.deepEqual(a.ws.gelen.at(-1), { t: 'err', err: 'uye' }); assert.deepEqual(b.ws.son.list, []); assert.deepEqual(w.iz.filter(x => x[0] === 'oda').map(x => x.slice(0, 6)), [['oda', 'ABCDE', a.id_, 'uye', null, true]]); assert.deepEqual(await a.sil('h'), { err: 'giris' });
    const y = durumlu(Uye, {}, 'YYYYYY2'); y.bozuk = true; await assert.rejects(y.o.kur('YYYYYY2', 'Yok', 1, 'h', 'k')); assert.equal(y.o.u, null);
    const s = w.ekle('SSSSSS2'), p = s.sil('h'); s.mesaj(s.ws, { t: 'engelle', id: ID[1] }); await p; await bekle(3); assert.equal(s.n_.kv.size, 0, 'silinirken gelen iş hesabı geri yazmaz');
  } finally { console.error = hata; }
});

test('kurtarma: kilitliyken doğru kod geçer, yanlış denemeler kilide takılır', () => {
  const n = durumlu(Uye, {}, ID[0]), u = n.o; u.kur(ID[0], 'Ad', 1, 'h', 'DOGRU'); for (let i = 0; i < AYAR.kurtarHak; i++) assert.equal(u.kurtar('yanlis', 'x').err, 'kod'); const y = n.yazma; assert.equal(u.kurtar('yanlis', 'x').err, 'kilit'); assert.ok(u.kurtar('yanlis', 'x').sn > 0); assert.equal(n.yazma, y, 'kilitliyken yazılmaz');
  assert.equal(u.kurtar('DOGRU', 'h2').me.id, ID[0]); assert.equal(u.u.cihaz.length, 2);
});

test('oda kaydından ad ve kimlik silinir: koltuk, sonuç, atılanlar', async () => {
  const n = durumlu(Oda, {}, 'ABCDE'), o = n.o, k = (id, name, c) => ({ id, name, av: 1, c }); await o.kur('ABCDE', k(ID[0], 'Sahip', 'c0'), 0);
  o.o.slots[2].p = { ...k(ID[1], 'Silinen', 'c1'), kop: 0 }; o.o.slots[3].p = { ...k(ID[2], 'Kalan', 'c2'), kop: 0 }; o.o.host = ID[1]; o.o.doktor = { [ID[1]]: 1 }; o.o.atilan = ['ZZZZZZ2']; o.o.st = 'son';
  o.o.sonuc = { players: [{ kim: 'doc', name: 'Sahip' }, { kim: 'k1', name: 'Silinen' }], slots: o.o.slots.map((s, i) => ({ kim: ['doc', 'k0', 'k1', 'k2', 'k3'][i], ch: s.ch, p: s.p && { id: s.p.id, name: s.p.name } })) };
  await o.cikar(ID[1], 'uye', 'baska-cihaz', true); assert.equal(o.o.slots[2].p?.id, ID[1], 'başka cihazın çıkışı oturanı kaldırmaz'); await o.cikar(ID[1], 'uye', 'c1', true); const yazi = JSON.stringify(n.kv.get('o')); assert.ok(!yazi.includes('Silinen') && !yazi.includes(ID[1]), yazi); assert.notEqual(o.o.host, ID[1]); assert.ok(yazi.includes('Kalan'));
  await o.cikar('ZZZZZZ2', 'uye', null, true); assert.ok(!JSON.stringify(n.kv.get('o')).includes('ZZZZZZ2')); await o.cikar(ID[2], 'baska', null, false); await o.cikar(ID[0], 'uye', null, true); await bekle(4); assert.equal(o.o, null, 'kimse kalmayınca oda silinir'); assert.equal(n.kv.size, 0);
});

test('bir üye tek odada: ikinci odaya giren birinciden kalkar, aynı anda iki istek ikisini birden düşürmez', async () => {
  const w = dunya(() => .1), a = w.ekle(ID[0]), cik = () => w.iz.filter(x => x[0] === 'oda').map(x => x[1] + ' ' + x[3]);
  const kart = a.odaGiris('h', 'AAAAA').kart, o = durumlu(Oda, {}, 'AAAAA').o; await o.kur('AAAAA', { ...kart, id: ID[1] }, 0); await o.cikar(a.id_, 'uye', null, true, a.saat()); globalThis.WebSocketPair ??= class { constructor() { this[0] = {}; this[1] = { accept() {}, readyState: 1, send(m) { son = m; }, close() {} }; } }; let son = null; const R = globalThis.Response; globalThis.Response = class { constructor(b, i) { Object.assign(this, i); } }; await o.fetch({ headers: { get: () => encodeURIComponent(JSON.stringify(kart)) } }); globalThis.Response = R; assert.equal(son, '{"t":"err","err":"uye"}', 'hesabı silinirken yolda olan giriş içeri alınmaz'); assert.equal(o.yer(a.id_), -1);
  assert.equal(a.odaGiris('h', 'AAAAA').diger, false); assert.equal(a.odaGiris('h', 'AAAAA').diger, false); assert.equal(a.odaGiris('h', 'BBBBB').diger, true); await bekle(2); assert.deepEqual(cik(), [], 'giriş kesinleşmeden eski odadan kaldırılmaz'); assert.equal(a.tekOda('BBBBB'), true); assert.equal(a.tekOda('AAAAA'), false); await bekle(2); assert.deepEqual(cik(), ['AAAAA baska']);
  a.odaGiris('h', 'CCCCC'); assert.deepEqual(a.macIzni('CCCCC'), {}); await bekle(2); assert.deepEqual(cik(), ['AAAAA baska', 'BBBBB baska'], 'maç başlatmak da öbür odadan kaldırır'); for (let i = 1; i < AYAR.baslaHak.n; i++) assert.deepEqual(a.macIzni('CCCCC'), {}); assert.equal(a.macIzni('CCCCC').err, 'cok');
});

// Worker'ı doğrudan çağır: https yalnız burada denenebilir
function kapi() {
  const N = {}, ns = (ad, S) => N[ad] = { ad: [], idFromName: x => x, get(x) { this[x] ??= (this.ad.push(x), durumlu(S, env, x).o); return this[x]; } }, env = {}; ns('UYE', Uye); ns('ODA', Oda); ns('SINIR', Sinir); Object.assign(env, N);
  return { env, istek: (yol, g, h = {}, taban = 'https://nobet.example') => worker.fetch(new Request(taban + yol, { method: g ? 'POST' : 'GET', headers: { origin: taban, ...h }, body: g && JSON.stringify(g) }), env, { waitUntil() {} }) };
}
const { env, istek } = kapi(); // HMAC anahtarı Worker belleğinde kaldığı için iki test aynı ortamı kullanır
test('https üzerinde __Host- çerezi, düz ad kabul edilmez', async () => {
  const r = await istek('/api/register', { name: 'Ayşe', av: 1 }), c = r.headers.get('set-cookie'); assert.match(c, /^__Host-nb=[2-9A-Z]{7}\.\w{32}; Path=\/; Max-Age=\d+; HttpOnly; SameSite=Lax; Secure$/); assert.doesNotMatch(c, /domain/i); const deger = c.split(';')[0];
  assert.equal((await istek('/api/me', null, { cookie: 'x=1; ' + deger })).status, 200); assert.equal((await istek('/api/me', null, { cookie: deger.replace('__Host-', '') })).status, 401); assert.equal((await istek('/api/me', null, { cookie: `${deger.replace('__Host-', '')}; ${deger}` })).status, 200);
  const y = await istek('/api/logout', {}, { cookie: deger }); assert.match(y.headers.get('set-cookie'), /^__Host-nb=; Path=\/; Max-Age=0;.*Secure$/); assert.equal((await istek('/api/me', null, { cookie: deger })).status, 401);
});

test('ağ sayacı: IPv4 başına 300, IPv6 /48 başına; özet rastgele anahtarlı', async () => {
  const kayit = ip => istek('/api/register', { name: 'Ali', av: 1 }, { 'cf-connecting-ip': ip }); await kayit('1.2.3.4'); await kayit('::ffff:1.2.3.4'); await kayit('2a02:e0:1:2::9'); await kayit('2a02:00e0:0001:ffff:1:2:3:4'); await kayit('2a02:e0:2::1');
  const ad = env.SINIR.ad.filter(x => x !== 'anahtar').slice(1); assert.equal(ad.length, 3, 'aynı IPv4 bir, aynı /48 bir, başka /48 ayrı'); for (const x of ad) assert.match(x, /^[\w-]{43}$/); assert.equal(env.SINIR.anahtar.ctx.storage.kv.get('a').length, 32);
  for (let i = 2; i < 300; i++) assert.equal((await kayit('1.2.3.4')).status, 200); const son = await kayit('1.2.3.4'); assert.equal(son.status, 429); assert.equal((await son.json()).err, 'cok'); assert.equal((await kayit('1.2.3.5')).status, 200);
});
