// Üyelik, çerez, kurtarma, kötüye kullanım sınırları, paylaşım sayfaları, başlıklar
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { KOK, Kisi, olana, sunucu, uyeler, uyu } from './yardimci.mjs';
import { adTemizle, kabaMi, kurtarmaOku, kurtarmaYaz, rastgele } from './saf.mjs';

let s; before(async () => { s = await sunucu({ ayar: { ip: { kayit: { n: 30, sn: 3600 }, kurtar: { n: 16, sn: 900 } }, kurtarKilit: 60000, profilHak: { n: 6, sn: 600 }, odaHak: { n: 4, sn: 600 } } }); }); after(() => s?.dur());
const ipli = ip => ({ 'cf-connecting-ip': ip });

test('takma ad süzgeci', () => {
  for (const a of ['Ayşe', 'Dr. Çiğdem', 'nöbet_3', 'Işıl-İ', 'Therapist', 'Nazik', 'Amina', 'ab', 'Şükrü Göğüş']) assert.equal(adTemizle(a), a, a);
  assert.equal(adTemizle('  Can   Er '), 'Can Er');
  for (const a of ['', 'a', '..', '   ', 'on üç harfli ad', '<b>x</b>', 'a\u200bb', 'ㅤㅤㅤ', 'Аyşe', 'x@y.com', '05321234567', '\u202eabc', null, 5, {}, 'a"b', 'a\nb' + '\u0000', '😀😀']) assert.equal(adTemizle(a), null, String(a));
  for (const a of ['OROSPU', 's1ktir', 'a.m.k', 'Sik', 'siiiktir', 'p i ç', 'Göt']) assert.ok(kabaMi(a), a);
  const id = rastgele(7), g = rastgele(13); assert.deepEqual(kurtarmaOku(' ' + kurtarmaYaz(id, g).toLowerCase()), { id, gizli: g }); assert.equal(kurtarmaOku('ABC'), null);
});

test('kayıt, çerez, tekrar kayıt, çıkış', async () => {
  const a = new Kisi(s, 'Ayşe', 3); assert.equal((await a.api('me')).kod, 401);
  const r = await a.api('register', { name: ' Ayşe ', av: 3 }); assert.equal(r.kod, 200); assert.match(r.j.me.id, /^[2-9A-HJKMNP-Z]{7}$/); assert.equal(r.j.me.name, 'Ayşe'); assert.match(r.j.kurtarma, /^([2-9A-HJKMNP-Z]{5}-){3}[2-9A-HJKMNP-Z]{5}$/);
  assert.match(a.sonCerez, /HttpOnly/); assert.match(a.sonCerez, /SameSite=Lax/); assert.match(a.sonCerez, /Path=\//); assert.match(a.sonCerez, /Max-Age=34560000/);
  assert.deepEqual((await a.api('me')).j, { me: r.j.me });
  const r2 = await a.api('register', { name: 'Baska', av: 1 }); assert.deepEqual(r2.j, { me: r.j.me }, 'çerezli üye yeniden kaydolmaz');
  const depo = await s.nesne('UYE', r.j.me.id, '_depo'), sir = a.cerez.split('.')[1]; assert.ok(!JSON.stringify(depo).includes(sir)); assert.ok(!JSON.stringify(depo).includes(r.j.kurtarma.replace(/-/g, '').slice(7)), 'sır düz yazı saklanmaz');
  const eski = a.cerez; assert.equal((await a.api('logout', {})).kod, 200); assert.equal(a.cerez, null); a.cerez = eski; assert.equal((await a.api('me')).kod, 401, 'çıkan çerez geçmez');
});

test('bozuk istekler hata kodu alır, sunucu düşmez', async () => {
  const [a] = await uyeler(s, 'Deneme');
  for (const g of ['', '{', '[]', '5', 'null', '"x"', '{"name":1}', 'x'.repeat(5000)]) { const r = await a.api('profile', g, { ham: true }); assert.ok([200, 400].includes(r.kod), g.slice(0, 9) + r.kod); }
  const y = new Kisi(s); for (const g of [{}, { name: 'Ab' }, { name: 'Ab', av: 9 }, { name: 'Ab', av: '1' }, { name: { a: 1 }, av: 1 }, { name: 'amk', av: 1 }]) assert.equal((await y.api('register', g)).kod, 400);
  assert.deepEqual((await y.api('register', { name: 'Ab', av: 1 }, { origin: 'https://kotu.example' })).j, { err: 'koken' }); assert.equal((await y.api('register', { name: 'Ab', av: 1 }, { origin: null })).kod, 403);
  assert.equal((await a.api('yokboyle', {})).kod, 404); assert.equal((await a.api('constructor', {})).kod, 404); assert.equal((await a.api('register')).kod, 405); assert.equal((await a.api('rooms', { night: 7 })).kod, 400);
  for (const c of ['nb=', 'nb=x.y', 'nb=' + a.id + '.' + 'A'.repeat(32), 'nb=%00', 'nb=' + a.id]) { y.cerez = c; assert.equal((await y.api('me')).kod, 401); assert.equal((await y.api('profile', { av: 1 })).kod, 401); assert.equal((await y.api('delete', {})).kod, 401); }
  const h = y.hat('/ws/me'); await h.acildi; assert.equal((await h.bekle('err')).err, 'uye'); assert.equal((await h.kapandi).kod, 4010);
  await assert.rejects(a.hat('/ws/me', 'https://kotu.example').acildi, /403/); await assert.rejects(a.hat('/ws/me', null).acildi, /403/); assert.equal((await fetch(s.url + '/ws/me')).status, 426);
  assert.equal((await a.api('me')).kod, 200);
});

test('profil değişir ve sınırlanır', async () => {
  const [a] = await uyeler(s, 'Eski'); assert.deepEqual((await a.api('profile', { name: 'Yeni', av: 5 })).j.me, { id: a.id, name: 'Yeni', av: 5 }); assert.equal((await a.api('profile', { name: 'sik' })).j.err, 'ad'); assert.equal((await a.api('me')).j.me.name, 'Yeni');
  let son; for (let i = 0; i < 8; i++) son = await a.api('profile', { av: i % 5 }); assert.equal(son.kod, 429); assert.ok(son.j.sn > 0);
});

test('kurtarma: doğru kod, yenilenen kod, yanlışta kilit', async () => {
  const [a] = await uyeler(s, 'Kurtar'), b = new Kisi(s, 'x'); const r = await b.api('recover', { code: a.kurtarma.toLowerCase().replace(/-/g, ' ') }, ipli('10.0.0.1')); assert.equal(r.kod, 200); assert.equal(r.j.me.id, a.id); assert.equal((await b.api('me')).j.me.id, a.id); assert.equal((await a.api('me')).kod, 200, 'eski telefon da açık kalır');
  await b.sosyal(); const y = await a.api('recovery', {}); assert.notEqual(y.j.kurtarma, a.kurtarma); await b.sh.bekle(m => m.err === 'uye'); assert.equal((await b.api('me')).kod, 401, 'yeni kod öbür cihazları çıkarır'); assert.equal((await a.api('me')).kod, 200); assert.equal((await new Kisi(s).api('recover', { code: a.kurtarma })).kod, 403, 'eski kod ölür');
  const c = new Kisi(s), yanlis = a.id + 'AAAAAAAAAAAAA'; let kilit = null; for (let i = 0; i < 12 && !kilit; i++) { const q = await c.api('recover', { code: yanlis }); if (q.j.err === 'kilit') kilit = q; else assert.equal(q.j.err, 'kod'); }
  assert.equal(kilit?.kod, 429); assert.ok(kilit.j.sn > 0); const d = new Kisi(s); assert.equal((await d.api('recover', { code: y.j.kurtarma })).j.me?.id, a.id, 'yabancı kilitlese de doğru kod geçer'); assert.equal((await a.api('me')).kod, 200, 'kilit açık oturumu etkilemez');
  let son; for (let i = 0; i < 6; i++) son = await c.api('recover', { code: rastgele(20) }); assert.equal(son.j.err, 'cok', 'aynı ağdan yanlış deneme sınırı'); assert.ok(son.j.sn > 0); assert.equal((await d.api('recover', { code: y.j.kurtarma })).kod, 200, 'ağın hakkı bitse de doğru kod geçer');
});

test('cihaz sınırı: altıncı giriş en eskisini düşürür', async () => {
  const [a] = await uyeler(s, 'Cihaz'), t = []; await a.sosyal(); for (let i = 0; i < 5; i++) { await uyu(5); const b = new Kisi(s); assert.equal((await b.api('recover', { code: a.kurtarma }, ipli('10.0.0.2'))).kod, 200); t.push(b); }
  assert.equal((await s.nesne('UYE', a.id, '_depo')).v.cihaz.length, 5); assert.equal((await a.api('me')).kod, 401, 'ilk telefon düştü'); await a.sh.bekle(m => m.err === 'uye'); for (const b of t) assert.equal((await b.api('me')).kod, 200);
});

test('oda açma sınırı', async () => {
  const [a] = await uyeler(s, 'Odaci'); for (let i = 0; i < 4; i++) await a.odaAc(); const r = await a.api('rooms', { night: 0 }); assert.equal(r.kod, 429); assert.equal(r.j.err, 'cok'); assert.ok(r.h.get('retry-after'));
});

test('paylaşım linkleri', async () => {
  const [a] = await uyeler(s, 'Dr. Ş-_x'), kod = await a.odaAc(0); const r = await fetch(`${s.url}/o/${kod.toLowerCase()}`), h = await r.text();
  assert.equal(r.status, 200); assert.match(h, /<head><base href="\/">/); assert.match(h, /og:title" content="Dr. Ş-_x seni MANIGHT oynamaya çağırıyor"/); assert.match(h, new RegExp(`og:image" content="${s.url}/img/`)); assert.match(r.headers.get('content-security-policy'), /script-src 'self'/); assert.equal(r.headers.get('cache-control'), 'no-cache');
  assert.match(await (await fetch(`${s.url}/e/${a.id}`)).text(), /og:title" content="Dr. Ş-_x seni arkadaş eklemek istiyor"/); assert.equal((await fetch(`${s.url}/o/22222`)).status, 200, 'kapanmış oda linki de sayfayı açar'); assert.equal((await fetch(`${s.url}/e/2222222`)).status, 200);
  for (const y of ['/o/..%2f', '/o/%3Cscript%3E', '/e/abc', '/o/']) { const q = await fetch(s.url + y, { redirect: 'manual' }); assert.equal(q.status, 302, y); }
});

test('durağan dosyalar: başlıklar, önbellek, CSP varsayımları', async () => {
  const r = await fetch(s.url + '/'), h = await r.text(); assert.equal(r.status, 200); const csp = r.headers.get('content-security-policy'); assert.ok(csp); assert.match(r.headers.get('cache-control'), /max-age=0|no-cache/); assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.ok(readFileSync(join(KOK, 'server/index.js'), 'utf8').includes(csp), '_headers ile Worker aynı CSP'); assert.match((await fetch(s.url + '/js/sim.js?v=1')).headers.get('cache-control'), /immutable/);
  assert.equal((await fetch(s.url + '/yok-boyle')).status, 404);
  for (const [t] of h.matchAll(/<script\b[^>]*>/g)) assert.match(t, /src="[^":]+\?v=\w+"/, 'satır içi ya da sürümsüz script: ' + t); assert.doesNotMatch(h, /<[^>]+\son\w+\s*=/, 'satır içi olay işleyicisi'); assert.doesNotMatch(h, /(href|src)="javascript:/);
  const vs = new Set([...h.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)].map(m => m[1])); for (const y of vs) assert.match(y, /\?v=\w+$/); assert.equal(new Set([...vs].map(y => y.split('?')[1])).size, 1, 'bütün sürüm ekleri aynı');
  for (const y of vs) if (!existsSync(join(KOK, 'public', y.split('?')[0]))) console.log('# henüz yok:', y);
});

test('hesap silme', async () => {
  const [a, b] = await uyeler(s, 'Silinen', 'Kalan'); await a.sosyal(); await b.sosyal(); a.sh.yolla({ t: 'ekle', id: b.id }); await b.sh.bekle(m => m.istek?.length === 1); b.sh.yolla({ t: 'kabul', id: a.id }); await b.sh.bekle(m => m.list?.length === 1);
  const eski = a.cerez, r = await a.api('delete', {}); assert.equal(r.kod, 200); assert.equal(a.cerez, null); assert.equal((await a.sh.kapandi).kod, 4010); await b.sh.bekle(m => m.t === 'arkadas' && !m.list.length);
  a.cerez = eski; assert.equal((await a.api('me')).kod, 401); assert.equal((await a.api('recover', { code: a.kurtarma }, ipli('10.9.9.9'))).j.err, 'kod'); await olana(async () => { const d = await s.nesne('UYE', a.id, '_depo'); return d.v === null && d.alarm === null; });
});

test('aynı ağdan kayıt sınırı', async () => {
  let son; for (let i = 0; i < 40; i++) { son = await new Kisi(s).api('register', { name: 'Seri' + i, av: 0 }); if (son.kod !== 200) break; } assert.equal(son.kod, 429); assert.equal(son.j.err, 'cok'); assert.ok(son.j.sn > 60);
});
