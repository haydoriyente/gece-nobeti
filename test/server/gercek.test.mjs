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

test('gerçek hızda beş kişilik maç sonuna kadar, maliyet ölçümü', { timeout: 240000 }, async () => {
  const s = await sunucu({}); let r = 5; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, tel = [];
  try {
    const k = await uyeler(s, 'Bir', 'İki', 'Üç', 'Dört', 'Beş'), [a, ...d] = k; for (const x of k) await x.sosyal(); for (const x of d) await dostYap(a, x); await s.say(true);
    const kod = await a.odaAc(0); await a.odaya(kod); for (const x of d) { a.sh.yolla({ t: 'davet', id: x.id, room: kod }); await x.sh.bekle('davet'); await x.odaya(kod); } for (const x of k) { tel.push(telefon(x, rnd)); x.sh.yolla({ t: 'durum', on: 2 }); }
    a.oh.yolla({ t: 'basla' }); await a.oh.bekle('basla'); const t0 = Date.now(), son = await Promise.all(k.map(x => x.oh.bekle('son', 180000))), sure = (Date.now() - t0) / 1000; tel.forEach(t => t.dur()); await uyu(300); const m = await s.say(), T = son[0].sonuc.t;
    assert.ok(Math.abs(sure - T) < 1.5, `maç saati gerçek zamanla gider: ${sure} ~ ${T}`); assert.doesNotMatch(s.log, /"hata"/);
    const girdi = tel.reduce((n, t) => n + t.say.girdi, 0), paket = a.oh.sayi.s, hz = paket / sure, kb = a.oh.bayt / 1024 / sure, istek = (m['uye.istek'] || 0) + (m['oda.istek'] || 0) + (m['sinir.istek'] || 0), mesaj = (m['uye.mesaj'] || 0) + (m['oda.mesaj'] || 0), toplam = istek + mesaj / 20, sap = tel.flatMap(t => t.say.sapma).sort((x, y) => x - y);
    console.log(`# süre ${sure.toFixed(0)} sn; girdi ${(girdi / 5 / sure).toFixed(1)}/sn/kişi; paket ${hz.toFixed(1)}/sn, ${kb.toFixed(1)} KB/sn/kişi; tahmin sapması %95 ${sap[Math.floor(sap.length * .95)].toFixed(1)} px`);
    console.log(`# Worker isteği ${m.worker}; nesne isteği ${istek} + ${mesaj} mesaj/20 = ${toplam.toFixed(0)}; yazılan satır ${m.satir}; süre ${(sure * .125).toFixed(1)} GB-sn`);
    console.log(`# ücretsiz günlük hak: istekten ${Math.floor(1e5 / toplam)}, süreden ${Math.floor(13000 / ((sure + 15) * .125))}, satırdan ${Math.floor(1e5 / m.satir)} maç`);
    assert.ok(hz > 14 && hz < 16, 'saniyede ~15 paket: ' + hz); assert.ok(toplam < 500); assert.ok(m.satir < 60);
  } finally { tel.forEach(t => t.dur()); await s.dur(); }
});
