// 1) Depodaki wrangler.jsonc aynen çalışıyor mu? 2) Gerçek hızda, gerçek istemci koduyla beş kişilik maç ve maliyeti
import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../../public/js/sim.js'; import '../../public/js/netcode.js';
import { dostYap, olana, sunucu, uyeler, uyu } from './yardimci.mjs';
const { Client, TICK } = globalThis.NobetNet;

test('yayındaki ayarla: kayıt, oda, maç, link', { timeout: 60000 }, async () => {
  const s = await sunucu({ gercek: true });
  try {
    assert.equal((await fetch(s.url + '/api/_test')).status, 404, 'test ucu yayında yok'); const [a, b] = await uyeler(s, 'Ayşe', 'Barış'); await a.sosyal(); await b.sosyal(); await dostYap(a, b); const kod = await a.odaAc(1); await a.odaya(kod); a.sh.yolla({ t: 'davet', id: b.id, room: kod }); assert.equal((await b.sh.bekle('davet')).room, kod); await b.odaya(kod);
    a.oh.yolla({ t: 'basla' }); await b.oh.bekle('basla'); await olana(() => b.oh.sayi.s > 40); assert.match(await (await fetch(`${s.url}/o/${kod}`)).text(), /Ayşe seni/); assert.doesNotMatch(s.log, /"hata"/);
  } finally { await s.dur(); }
});

// Rastgele yön ve tuşlarla oynayan gerçek istemci
function telefon(x, rnd) {
  let c = null, dt = 0, yon = {}, sn = 0; const say = { girdi: 0, sapma: [] };
  x.oh.her = m => { if (m.t === 'basla') c = new Client(m, g => { say.girdi++; x.oh.yolla(g); }); if (m.t === 's' && c) { c.recv(m, performance.now() / 1000); say.sapma.push(Math.hypot(c.err.x, c.err.y)); } };
  const bas = performance.now(); let n = 0, son = bas;
  const z = setInterval(() => { const t = performance.now(); if (!c) { n = Math.floor((t - bas) / 1000 / TICK); return; } while (n < (t - bas) / 1000 / TICK) { n++; dt -= TICK; if (dt <= 0) { dt = .15 + rnd() * .5; const a = rnd() * 6.283; yon = rnd() < .15 ? {} : { mx: Math.cos(a), my: Math.sin(a), act: rnd() < .2 }; } const g = { ...yon, dash: rnd() < .02, throw: rnd() < .03, trap: rnd() < .02, tap: rnd() < .2 }; if (c.own.pick && rnd() < .05) g.pick = Math.floor(rnd() * 3); c.input(g); } c.frame(t / 1000, (t - son) / 1000, .5); son = t; }, 16);
  const p = setInterval(() => { x.oh.yolla({ t: 'ping', c: ++sn }); }, 2000); return { say, dur() { clearInterval(z); clearInterval(p); } };
}

const topla = m => { const istek = (m['uye.istek'] || 0) + (m['oda.istek'] || 0) + (m['sinir.istek'] || 0), mesaj = (m['uye.mesaj'] || 0) + (m['oda.mesaj'] || 0); return { worker: m.worker || 0, istek, mesaj, toplam: istek + mesaj / 20, satir: m.satir || 0, esle: m['uye.esle'] || 0 }; };
const yaz = (ad, t) => console.log(`# ${ad}: Worker ${t.worker}, nesne ${t.istek} + ${t.mesaj} mesaj/20 = ${t.toplam.toFixed(1)} (arkadaş haberi ${t.esle}), satır ${t.satir}`);

test('gerçek hızda beş kişilik maç sonuna kadar; herkesin 12 çevrimiçi arkadaşıyla maliyet ölçümü', { timeout: 290000 }, async () => {
  const s = await sunucu({}); let r = 5; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, tel = [], pg = [];
  try {
    const hepsi = await uyeler(s, 'Bir', 'İki', 'Üç', 'Dört', 'Beş', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'), k = hepsi.slice(0, 5), [a, ...d] = k; for (const x of hepsi) { await x.sosyal(); pg.push(setInterval(() => x.sh.ws.readyState === 1 && x.sh.yolla('{"t":"ping"}'), 25000)); }
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 13; j++) await dostYap(hepsi[i], hepsi[j]); assert.ok(k.every(x => x.sh.ark.list.length === 12)); await uyu(500);
    const sayfa = async x => { await x.api('health'); await x.api('me'); await x.sosyal(); };
    await s.say(true); a.sh.kes(); await uyu(1200); await sayfa(a); assert.equal(a.sh.ark.list.filter(x => x.on === 1).length, 12, 'yenileyen arkadaşlarını hemen görür'); await uyu(9500); const yenile = topla(await s.say(true)); yaz('sayfa yenileme, 12 çevrimiçi arkadaş', yenile); assert.equal(yenile.esle, 0); assert.ok(yenile.toplam <= 3 && yenile.worker === 3);
    a.sh.kes(); await uyu(9500); const kapa = topla(await s.say(true)); yaz('sayfayı kapatma', kapa); assert.equal(kapa.esle, 12); await sayfa(a); await uyu(700); const ac = topla(await s.say(true)); yaz('sayfayı açma', ac); assert.equal(ac.esle, 12);
    const kod = await a.odaAc(0); await a.odaya(kod); for (const x of d) { a.sh.yolla({ t: 'davet', id: x.id, room: kod }); await x.sh.bekle('davet'); await x.odaya(kod); } const oda = topla(await s.say(true)); yaz('oda açma, 4 davet, 5 giriş', oda); for (const x of k) tel.push(telefon(x, rnd));
    a.oh.yolla({ t: 'basla' }); await a.oh.bekle('basla'); for (const x of k) x.sh.yolla({ t: 'durum', on: 2 }); const t0 = Date.now(), son = await Promise.all(k.map(x => x.oh.bekle('son', 180000))), sure = (Date.now() - t0) / 1000; tel.forEach(t => t.dur()); await uyu(300); const ham = await s.say(true), mac = topla(ham), T = son[0].sonuc.t;
    assert.ok(Math.abs(sure - T) < 1.5, `maç saati gerçek zamanla gider: ${sure} ~ ${T}`); for (const x of k) x.sh.yolla({ t: 'durum', on: 1 }); await uyu(27500); const bitis = topla(await s.say(true)); assert.doesNotMatch(s.log, /"hata"/); for (const x of k) assert.ok(x.sh.ark.list.every(y => y.on === 1), 'maçtan sonra herkes çevrimiçi görünür');
    const girdi = tel.reduce((n, t) => n + t.say.girdi, 0), hz = a.oh.sayi.s / sure, kb = a.oh.bayt / 1024 / sure, sap = tel.flatMap(t => t.say.sapma).sort((x, y) => x - y);
    console.log(`# süre ${sure.toFixed(0)} sn; girdi ${(girdi / 5 / sure).toFixed(1)}/sn/kişi; paket ${hz.toFixed(1)}/sn, ${kb.toFixed(1)} KB/sn/kişi; tahmin sapması %95 ${sap[Math.floor(sap.length * .95)].toFixed(1)} px; ${(sure * .125).toFixed(1)} GB-sn`); yaz('maç (başındaki "maçta" haberi dahil)', mac); yaz('maçtan çıkış haberi', bitis);
    // Bir akşam: beş kişi sayfayı açar, oda kurar, üç maç oynar, kapatır. "Maçta" haberi üç maçta bir kez gider.
    const top = 5 * (ac.toplam + kapa.toplam) + oda.toplam + 3 * mac.toplam - 2 * mac.esle + bitis.toplam;
    console.log(`# üç maçlık akşam: ${top.toFixed(0)} nesne isteği, maç başına ${(top / 3).toFixed(0)}. Ücretsiz günlük hak: yalnız maç sayılırsa ${Math.floor(1e5 / mac.toplam)}, akşamın tamamı sayılırsa ${Math.floor(3e5 / top)} maç; süreden ${Math.floor(13000 / ((sure + 15) * .125))}`);
    assert.ok(hz > 14 && hz < 16, 'saniyede ~15 paket: ' + hz); assert.ok(mac.toplam < 500); assert.ok(mac.satir < 40);
  } finally { tel.forEach(t => t.dur()); pg.forEach(clearInterval); await s.dur(); }
});
