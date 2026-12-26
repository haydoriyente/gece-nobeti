// Oda: lobi ve maç. Oda kodu başına bir nesne.
// Lobide zamanlayıcı yoktur, nesne uyur; soketler açık kalır, durum veri tabanından geri gelir.
// Maçta setInterval döner; maç bellekte yaşar, sunucu yeniden başlarsa oda lobiye düşer.
import { DurableObject } from 'cloudflare:workers';
import '../public/js/sim.js';
import '../public/js/netcode.js';
import { AYAR, BOLGE } from './ayar.js';
import { Kova, PING, PONG, coz, devMi, hataYaz, kapat, kayit, soketRet, uyeMi, yolla } from './ortak.js';

const { Sim, NAMES } = globalThis.NobetSim, { InputQueue, TICK, SNAP } = globalThis.NobetNet;
const KIM = ['doc', 'k0', 'k1', 'k2', 'k3'], GECE = globalThis.NobetSim.ONLINE.length, KOLTUK = 5;
const kucuk = c => typeof c === 'number' || typeof c === 'string' && c.length <= 32;

export class Oda extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    // o: {code, host, kurucu, night, st, son, mac, doktor:{id:sıra}, atilan:[id], slots:[{ch, p:{id,name,av,kop,c}|null}], sonuc}; kop: koptuğu an, 0 = bağlı; c: girdiği cihazın işareti
    this.o = ctx.storage.kv.get('o') || null; this.kirli = false; this.alarmAt = null; this.siliniyor = false;
    this.sok = new Map(); this.kova = new Map(); this.isKova = new Map(); this.izin = false; this.cikan = new Map(); this.hata = new WeakMap(); this.sonMesaj = new Map(); this.ifadeAt = new Map();
    this.sim = null; this.q = {}; this.dongu = null; this.sayac = null;
    if (this.o) {
      for (const ws of ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (a && !a.eski && ws.readyState === 1) this.sok.set(a.id, ws); }
      if (this.o.st === 'sayim' || this.o.st === 'oyun') { this.o.st = 'lobi'; this.kirli = true; this.yarim = true; } // maç bellekteydi, kayboldu
      const t = Date.now(); for (const { p } of this.o.slots) if (p && !p.kop && !this.sok.has(p.id)) { p.kop = t; this.kirli = true; }
    }
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair(PING, PONG));
  }

  // Her olay bundan geçer: hata dışarı kaçmaz, durum bir kez yazılır, alarm kurulu kalır
  async olay(ad, is) {
    let y; try { y = is(); } catch (e) { hataYaz('oda.' + ad, e); }
    try {
      if (this.yarim) { this.yarim = false; this.herkese({ t: 'err', err: 'mac-koptu' }); this.yay(); }
      if (this.kirli && this.o) { this.kirli = false; this.ctx.storage.kv.put('o', this.o); }
      await this.planla();
    } catch (e) { hataYaz('oda.yaz', e); }
    return y;
  }

  // ---------- Worker çağırır ----------
  async kur(code, kart, night) {
    if (this.o || this.siliniyor) return false;
    return this.olay('kur', () => {
      const t = Date.now(); this.alarmAt = null;
      this.o = { code, host: kart.id, kurucu: kart.id, night, st: 'lobi', son: t, mac: 0, doktor: {}, atilan: [], sonuc: null, slots: Array.from({ length: KOLTUK }, (_, i) => ({ ch: i ? i - 1 : 5, p: null })) };
      this.o.slots[0].p = { id: kart.id, name: kart.name, av: kart.av, c: kart.c, kop: t }; this.kirli = true; kayit('oda', { night }); return true;
    });
  }
  bilgi() { const o = this.o; if (!o) return null; const h = o.slots.find(s => s.p?.id === o.host); return { host: h ? h.p.name : null, night: o.night, st: o.st, bos: o.slots.filter(s => !s.p).length }; } // /o/KOD paylaşım başlığı
  async fetch(req) {
    let k; try { k = JSON.parse(decodeURIComponent(req.headers.get('x-uye'))); } catch { return soketRet('uye', 4010); }
    if (!this.o) return soketRet('yok');
    const x = this.cikan.get(k.id); if (x && k.z < x.z && (!x.c || x.c === k.c)) return x.neden === 'uye' ? soketRet('uye', 4010) : soketRet('baska', 4001);
    if (this.o.atilan.includes(k.id)) return soketRet('atildin', 4003);
    return (await this.olay('giris', () => this.gir(k))) || soketRet('yogun', 1013);
  }

  // ---------- giriş ve çıkış ----------
  yer(id) { return this.o ? this.o.slots.findIndex(s => s.p && s.p.id === id) : -1; }
  gir(k) {
    const o = this.o, t = Date.now(); this.bekci(t); if (!this.o) return soketRet('yok'); let i = this.yer(k.id); // bekçi süresi dolan koltuğu az önce boşaltmış olabilir
    if (i < 0) {
      i = this.bosYer(t); if (i < 0) return soketRet('dolu', 4005);
      o.slots[i].p = { id: k.id, name: k.name, av: k.av, kop: 0, c: k.c }; if (o.st !== 'oyun') this.sevdigi(i);
    } else Object.assign(o.slots[i].p, { name: k.name, av: k.av, kop: 0, c: k.c });
    o.son = t; this.kirli = true;
    const [ist, ws] = Object.values(new WebSocketPair()), eski = this.sok.get(k.id);
    if (eski) { yolla(eski, { t: 'err', err: 'baska' }); this.soketBirak(eski, 4001, 'baska'); }
    this.ctx.acceptWebSocket(ws); ws.serializeAttachment({ id: k.id, bas: t }); this.sok.set(k.id, ws); this.sonMesaj.set(k.id, t);
    if (k.id === o.kurucu && o.st === 'lobi') o.host = k.id; // link atmaya çıkan kurucu döndü
    if (!this.sok.has(o.host) && this.yer(o.host) < 0) o.host = k.id;
    this.yay(); if (o.st === 'oyun') this.oyunaKat(i); else if (o.st === 'son' && o.sonuc?.slots.some(s => s.p?.id === k.id)) yolla(ws, this.sonMesaji(k.id));
    return new Response(null, { status: 101, webSocket: ist, headers: { 'x-girdi': '1' } });
  }
  // Önce çocuk koltukları, sonra doktor; dolu lobide uzun süredir kopuk olanın yeri verilir
  bosYer(t) {
    const S = this.o.slots; for (const i of [1, 2, 3, 4, 0]) if (!S[i].p) return i;
    if (this.o.st === 'oyun' || this.o.st === 'sayim') return -1;
    let en = -1; for (let i = 0; i < KOLTUK; i++) if (S[i].p.kop && S[i].p.id !== this.o.kurucu && t - S[i].p.kop > AYAR.koltukZorla && (en < 0 || S[i].p.kop < S[en].p.kop)) en = i;
    if (en >= 0) this.kaldir(en); return en;
  }
  sevdigi(i) { const p = this.o.slots[i].p; if (i && p && p.av < 5) this.karakter(i, p.av); } // boştaysa sevdiği karakterle otur
  karakter(i, ch) { // bir gerçek oyuncuda değilse al, bottaysa değiş tokuş
    const S = this.o.slots, j = S.findIndex((s, n) => n && s.ch === ch); if (j === i) return true;
    if (j > 0) { if (S[j].p) return false; S[j].ch = S[i].ch; } S[i].ch = ch; this.kirli = true; return true;
  }
  kaldir(i) { // koltuğu boşalt; maçtaysa bot sürer
    const o = this.o, p = o.slots[i].p; if (!p) return; o.slots[i].p = null; this.kirli = true; delete o.doktor[p.id];
    const ws = this.sok.get(p.id); if (ws) { this.sok.delete(p.id); this.soketBirak(ws, 1000, 'ayril'); }
    this.sonMesaj.delete(p.id); this.ifadeAt.delete(p.id); this.kova.delete(p.id); this.isKova.delete(p.id); if (o.st === 'oyun' && this.sim) { this.bota(i); const k = this.sim.who(KIM[i]); k.name = i ? NAMES[k.i] : 'Doktor'; }
    if (o.host === p.id) this.sahipSec(i); if (o.kurucu === p.id) o.kurucu = o.host;
  }
  // Üye çağırır: oturumu kapandı, hesabı silindi (neden 'uye') ya da başka odaya oturdu ('baska').
  // c varsa yalnız o cihaz oturuyorsa kaldırır; sil: adı ve kimliği oda kayıtlarından da siler.
  // z: çıkış anı. Girişi yolda olan üye çıkarma haberinden sonra varırsa içeri alınmaz (fetch).
  async cikar(id, neden, c, sil, z = 0) {
    if (!this.o) return; if (this.cikan.size > 100) this.cikan.clear(); this.cikan.set(id, { z, c, neden }); await this.olay('cikar', () => {
      const i = this.yer(id), o = this.o; if (i >= 0 && c && o.slots[i].p.c !== c) return;
      if (sil) { if (!c) o.atilan = o.atilan.filter(x => x !== id); const s = o.sonuc?.slots.find(x => x.p?.id === id); if (s) { s.p = null; const y = o.sonuc.players.find(x => x.kim === s.kim); if (y) y.name = s.ch < 5 ? NAMES[s.ch] : 'Doktor'; } this.kirli = true; }
      if (i < 0) return; const ws = this.sok.get(id); if (ws) { yolla(ws, { t: 'err', err: neden }); this.sok.delete(id); this.soketBirak(ws, neden === 'uye' ? 4010 : 4001, neden); }
      ISLER.ayril.call(this, i);
    });
  }
  sahipSec(i) { // koltuk sırasına göre bir sonraki bağlı oyuncu, yoksa kopuk da olur
    const o = this.o, sira = Array.from({ length: KOLTUK }, (_, n) => o.slots[(i + 1 + n) % KOLTUK].p).filter(p => p && p.id !== o.host), y = sira.find(p => !p.kop) || sira[0];
    if (y) { o.host = y.id; this.kirli = true; } return !!y;
  }
  koptu(id) {
    const i = this.yer(id); this.sok.delete(id); if (i < 0 || this.o.slots[i].p.kop) return;
    this.o.slots[i].p.kop = Date.now(); this.kirli = true; if (this.o.st === 'oyun') this.bota(i);
    this.yay();
  }
  sahipSure() { return this.o.st === 'lobi' ? AYAR.sahipLobi : AYAR.sahipBekle; }
  koltukSure(p) { return this.o.st === 'oyun' ? AYAR.koltukMac : p.id === this.o.kurucu && this.o.st === 'lobi' ? AYAR.koltukKurucu : AYAR.koltukLobi; }
  bagli() { return this.o.slots.filter(s => s.p && !s.p.kop).length; }
  bosAn() { return Math.max(0, ...this.o.slots.map(s => s.p?.kop || 0)) || this.o.son; } // son kişinin koptuğu an
  soketBirak(ws, kod, neden) { try { ws.serializeAttachment({ ...ws.deserializeAttachment(), eski: 1 }); } catch { /* kapanmış */ } kapat(ws, kod, neden); }
  odaSil(neden) {
    this.durdur(); clearTimeout(this.sayac); this.sayac = null; const s = [...this.sok.values()]; this.sok.clear(); this.o = null; this.kirli = false; this.alarmAt = null;
    for (const ws of s) { yolla(ws, { t: 'err', err: 'kapandi' }); this.soketBirak(ws, 4006, neden); }
    this.siliniyor = true;
    this.ctx.waitUntil((async () => { try { await this.ctx.storage.deleteAll(); await this.ctx.storage.deleteAlarm(); } catch (e) { hataYaz('oda.sil', e); } this.siliniyor = false; })());
  }

  // ---------- durum yayını ----------
  odaMesaji() {
    const o = this.o; return JSON.stringify({ t: 'oda', code: o.code, host: o.host, st: o.st, night: o.night, bot: true, slots: o.slots.map(({ ch, p }) => ({ ch, p: p && { id: p.id, name: p.name, av: p.av, on: p.kop ? 0 : 1 } })) }).slice(0, -1) + ',"you":';
  }
  yay() { if (!this.o) return; const m = this.odaMesaji(); for (const [id, ws] of this.sok) yolla(ws, m + this.yer(id) + '}'); }
  herkese(m) { const s = JSON.stringify(m); for (const ws of this.sok.values()) yolla(ws, s); }

  // ---------- süreler: olaylarda ve alarmda bakılır ----------
  bekci(t) {
    const o = this.o; if (!o) return; const macta = o.st === 'oyun'; let degisti = false;
    if (t - o.son > AYAR.odaOmru && !macta) return this.odaSil('sure');
    if (!this.bagli()) { if (t - this.bosAn() > AYAR.odaBos) return this.odaSil('bos'); if (!macta) return; } // herkes gittiyse koltuklar bekler
    if (!macta && this.sok.size > 1) for (const [id, ws] of [...this.sok]) { // lobide ses vermeyen telefon: kopmuş say, soketi açık bırak
      const son = Math.max(this.sonMesaj.get(id) || 0, ws.deserializeAttachment()?.bas || 0, this.ctx.getWebSocketAutoResponseTimestamp(ws)?.getTime() || 0), p = o.slots[this.yer(id)]?.p;
      if (p && !p.kop && t - son > AYAR.lobiSessiz) { p.kop = t; degisti = true; }
    }
    for (let i = 0; i < KOLTUK; i++) { const p = o.slots[i].p; if (p?.kop && this.bagli()) {
      if (p.id === o.host && t - p.kop > this.sahipSure() && this.sahipSec(i)) degisti = true;
      if (t - p.kop > this.koltukSure(p)) { this.kaldir(i); degisti = true; }
    } }
    if (degisti) { this.kirli = true; this.yay(); }
  }
  async planla() {
    const o = this.o; if (!o) return; const t = Date.now(), macta = o.st === 'oyun', bagli = this.bagli(); let z = o.son + AYAR.odaOmru;
    if (!bagli) z = Math.min(z, this.bosAn() + AYAR.odaBos);
    else if (!macta && this.sok.size > 1) z = Math.min(z, t + AYAR.lobiYokla);
    if (bagli) for (const { p } of o.slots) if (p?.kop) { if (p.id === o.host) z = Math.min(z, p.kop + this.sahipSure()); z = Math.min(z, p.kop + this.koltukSure(p)); }
    z = Math.max(z, t) + 200; this.alarmAt ??= (await this.ctx.storage.getAlarm()) ?? 0;
    if (this.o === o && (!this.alarmAt || this.alarmAt > z + 1000)) { this.alarmAt = z; await this.ctx.storage.setAlarm(z); } // erken çalan alarm sorun değil: yeniden kurar
  }
  async alarm() { this.alarmAt = 0; await this.olay('alarm', () => { if (this.o) this.bekci(Date.now()); }); }

  // ---------- soket ----------
  async webSocketMessage(ws, veri) {
    const id = ws.deserializeAttachment()?.id; if (!this.o || this.sok.get(id) !== ws) return;
    if (devMi(veri)) return this.olay('dev', () => { this.soketBirak(ws, 4009, 'buyuk'); this.koptu(id); });
    let k = this.kova.get(id); if (!k) this.kova.set(id, k = new Kova(AYAR.odaKova)); // sınır üyenin, soketin değil
    const m = coz(veri), bol = k.al();
    if (!m || !bol) { const n = (this.hata.get(ws) || 0) + (m ? 1 : 20); this.hata.set(ws, n); if (n > AYAR.hataHak * 20) await this.olay('sel', () => { this.soketBirak(ws, 4008, 'cok'); this.koptu(id); }); return; }
    const t = Date.now(), i = this.yer(id); if (i < 0) return; this.sonMesaj.set(id, t);
    if (!this.sim) { const a = ws.deserializeAttachment(); if (t - a.bas > 5000) ws.serializeAttachment({ ...a, bas: t }); } // lobide son ses soketin ekinde: uykuda kaybolmaz
    if (m.t === 'i' && this.q[KIM[i]]) { try { this.q[KIM[i]].push(m); } catch (e) { hataYaz('oda.girdi', e); } if (!this.o.slots[i].p.kop) return; }
    if (m.t === 'ping' && !this.o.slots[i].p.kop) return yolla(ws, kucuk(m.c) ? { t: 'pong', c: m.c } : PONG); // sık gelen iki mesaj kısa yoldan
    if (m.t !== 'i' && m.t !== 'ping' && m.t !== 'ayril') { // lobi işleri veri tabanına yazar: ayrı ve dar sınır
      let q = this.isKova.get(id); if (!q) this.isKova.set(id, q = new Kova(AYAR.isKova)); if (!q.al()) return yolla(ws, { t: 'err', err: 'cok-hizli' });
    }
    await this.olay('mesaj', () => {
      if (this.o.slots[i].p.kop) { this.o.slots[i].p.kop = 0; if (id === this.o.kurucu && this.o.st === 'lobi') this.o.host = id; this.kirli = true; this.yay(); if (this.o.st === 'oyun') this.oyunaKat(i); } // telefon uyandı
      if (ISLER[m.t]) ISLER[m.t].call(this, i, m, (err, sn) => yolla(ws, { t: 'err', err, sn }), ws);
    });
  }
  async webSocketClose(ws, kod) { kapat(ws, kod >= 3000 && kod < 5000 ? kod : 1000); await this.gitti(ws); }
  async webSocketError(ws) { await this.gitti(ws); }
  async gitti(ws) { const id = ws.deserializeAttachment()?.id; if (this.o && this.sok.get(id) === ws) await this.olay('kopma', () => this.koptu(id)); }

  // ---------- maç ----------
  // Sahibin üye nesnesine sorar: saatlik başlatma hakkı var mı, başka odada maçı sürüyor mu?
  async basIzin(id, ret) {
    let y; try { y = await this.env.UYE.get(this.env.UYE.idFromName(id), { locationHint: BOLGE }).macIzni(this.o.code); } catch (e) { hataYaz('oda.izin', e); y = { err: 'yogun' }; }
    this.izin = false; await this.olay('basla', () => { if (!this.o || this.o.st !== 'lobi' || this.o.host !== id || this.yer(id) < 0) return; if (y.err) return ret(y.err, y.sn); this.sayimBasla(); });
  }
  sayimBasla() {
    const o = this.o; o.st = 'sayim'; o.son = Date.now(); this.kirli = true; this.yay(); let n = 3;
    const adim = () => this.olay('sayim', () => {
      if (!this.o || this.o.st !== 'sayim') return; if (!this.bagli()) { this.o.st = 'lobi'; this.kirli = true; return; }
      if (n > 0) { this.herkese({ t: 'say', n: n-- }); this.sayac = setTimeout(adim, AYAR.sayimMs); } else this.macBasla();
    });
    adim();
  }
  macBasla() {
    const o = this.o, S = o.slots, insan = i => !!S[i].p && !S[i].p.kop; this.sayac = null;
    const sim = Sim.online({ night: o.night, seed: crypto.getRandomValues(new Uint32Array(1))[0] >>> 1 || 1, doc: { human: insan(0), name: S[0].p?.name || null }, kids: [1, 2, 3, 4].map(i => ({ ch: S[i].ch, human: insan(i), name: S[i].p?.name || null })) });
    this.sim = sim; this.tik = 0; this.q = {}; o.st = 'oyun'; o.mac++; o.sonuc = null; o.dih = !!S[0].p; if (S[0].p) o.doktor[S[0].p.id] = o.mac; this.kirli = true;
    for (let i = 0; i < KOLTUK; i++) if (insan(i)) { this.q[KIM[i]] = new InputQueue(); this.sonMesaj.set(S[i].p.id, Date.now()); }
    this.yay(); const init = JSON.stringify(sim.initPack());
    for (let i = 0; i < KOLTUK; i++) if (insan(i)) yolla(this.sok.get(S[i].p.id), `{"t":"basla","init":${init},"you":"${KIM[i]}","tick":0}`);
    kayit('mac', { night: o.night, insan: Object.keys(this.q).length });
    this.t0 = Date.now(); this.sonBekci = this.t0; clearInterval(this.dongu); this.dongu = setInterval(() => this.adim(), 1000 * TICK / 2);
  }
  oyunaKat(i) { // kopan döndü ya da yeni gelen botun yerine geçti
    const p = this.o.slots[i].p, kim = KIM[i]; if (!this.sim) return;
    const kisi = this.sim.who(kim); kisi.name = p.name; if (!this.q[kim]) { this.sim.setHuman(kim, true); this.q[kim] = new InputQueue(); } else this.q[kim].reset();
    yolla(this.sok.get(p.id), { t: 'basla', init: this.sim.initPack(), you: kim, tick: this.tik });
  }
  bota(i) { const kim = KIM[i]; if (this.sim && this.q[kim]) { delete this.q[kim]; this.sim.setHuman(kim, false); } }
  adim() { // yarım tikte bir çalışır, gerektiği kadar tik ilerletir
    if (!this.sim || !this.o) return this.durdur(); const t = Date.now(), hiz = AYAR.hiz;
    try {
      if (!this.bagli()) { this.t0 = t - this.tik * TICK * 1000 / hiz; if (t - this.bosAn() > AYAR.koltukMac) this.olay('bosmac', () => { this.durdur(); this.o.st = 'lobi'; this.kirli = true; }); return; } // kimse yok: maç dondu
      if (t - this.sonBekci > 1000) { this.sonBekci = t; this.macBekci(t); if (!this.sim) return; }
      let n = Math.floor((t - this.t0) / 1000 * hiz / TICK) - this.tik;
      if (n > 5 * hiz) { n = 5 * hiz; this.t0 = t - (this.tik + n) * TICK * 1000 / hiz; } // geç kaldı: en çok 5 tik telafi
      const sim = this.sim;
      while (n-- > 0 && !sim.over) {
        const g = {}; for (const kim in this.q) g[kim] = this.q[kim].next(); sim.step(TICK, g);
        if (++this.tik % SNAP === 0 || sim.over) this.paket();
      }
      if (sim.over) this.olay('son', () => this.bitir());
    } catch (e) { hataYaz('oda.tik', e); this.olay('macHata', () => this.macBoz()); }
  }
  macBoz() { this.durdur(); if (!this.o) return; this.o.st = 'lobi'; this.kirli = true; this.herkese({ t: 'err', err: 'mac-koptu' }); this.yay(); } // maç sürdürülemiyor: oda dağılmasın, lobiye dönsün
  paket() { // bir kez yazıya çevrilir, yalnız ack değişir; karanlıkta doktora ayrı paket gider (gizli çocuğun yeri sızmasın)
    const yaz = p => JSON.stringify({ t: 's', ...p }).slice(0, -1) + ',"ack":', s = yaz(this.sim.pack()), d = this.q.doc && this.sim.dark > .5 ? yaz(this.sim.pack('doc')) : s;
    for (let i = 0; i < KOLTUK; i++) { const q = this.q[KIM[i]], p = this.o.slots[i].p; if (q && p) { const ws = this.sok.get(p.id); if (ws) yolla(ws, (i ? s : d) + q.ack + '}'); } }
    this.sim.clearEvents();
  }
  macBekci(t) { // saniyede bir: susan oyuncuyu bota ver, süresi dolan koltuğu boşalt
    this.olay('macBekci', () => {
      for (const { p } of this.o.slots) if (p && !p.kop && t - (this.sonMesaj.get(p.id) || 0) > AYAR.macSessiz) { p.kop = t; this.kirli = true; this.bota(this.yer(p.id)); this.yay(); }
      if (this.o.slots.some(s => s.p?.kop)) this.bekci(t);
    });
  }
  durdur() { clearInterval(this.dongu); this.dongu = null; this.sim = null; this.q = {}; }
  bitir() {
    const o = this.o; let s; try { s = this.sim.result(); } catch (e) { hataYaz('oda.sonuc', e); return this.macBoz(); }
    o.sonuc = { ...s, online: true, slots: o.slots.map(({ ch, p }, i) => ({ kim: KIM[i], ch, p: p && { id: p.id, name: p.name, av: p.av } })) };
    this.durdur(); o.st = 'son'; o.son = Date.now(); this.kirli = true; kayit('macson', { night: o.night, win: o.sonuc.win, chaos: o.sonuc.chaos });
    for (const [id, ws] of this.sok) yolla(ws, this.sonMesaji(id)); this.yay();
  }
  sonMesaji(id) { const s = this.o.sonuc; return { t: 'son', sonuc: { ...s, me: s.slots.find(x => x.p?.id === id)?.kim || null } }; }
}

// İstemci mesajları. this = Oda, i = gönderenin koltuğu
const ISLER = {
  __proto__: null,
  ping(i, m, ret, ws) { yolla(ws, kucuk(m.c) ? { t: 'pong', c: m.c } : PONG); },
  ayril(i) { const o = this.o; this.kaldir(i); if (!o.slots.some(s => s.p)) return this.odaSil('bitti'); this.yay(); },
  ifade(i, m) { const id = this.o.slots[i].p.id, t = Date.now(); if (!Number.isInteger(m.e) || m.e < 0 || m.e > 7 || t - (this.ifadeAt.get(id) || 0) < AYAR.ifadeAra) return; this.ifadeAt.set(id, t); this.herkese({ t: 'ifade', slot: i, e: m.e }); },
  otur(i, m, ret) {
    const S = this.o.slots, j = m.slot; if (this.o.st !== 'lobi') return ret('simdi-olmaz'); if (!Number.isInteger(j) || j < 0 || j >= KOLTUK || j === i) return; if (S[j].p) return ret('koltuk-dolu');
    S[j].p = S[i].p; S[i].p = null; if (i && j) [S[i].ch, S[j].ch] = [S[j].ch, S[i].ch]; else this.sevdigi(j); this.kirli = true; this.yay(); // çocuk koltukları arasında karakteri yanında gelir
  },
  ch(i, m, ret) { if (this.o.st !== 'lobi') return ret('simdi-olmaz'); if (!i || !Number.isInteger(m.ch) || m.ch < 0 || m.ch > 4) return; if (!this.karakter(i, m.ch)) return ret('ch-dolu'); this.yay(); },
  gece(i, m, ret) { const o = this.o; if (o.slots[i].p.id !== o.host) return ret('yetki'); if (o.st !== 'lobi') return ret('simdi-olmaz'); if (!Number.isInteger(m.n) || m.n < 0 || m.n >= GECE || m.n === o.night) return; o.night = m.n; this.kirli = true; this.yay(); },
  basla(i, m, ret) { const o = this.o; if (o.slots[i].p.id !== o.host) return ret('yetki'); if (o.st !== 'lobi') return ret('simdi-olmaz'); if (this.izin) return; this.izin = true; this.ctx.waitUntil(this.basIzin(o.host, ret)); },
  at(i, m, ret) {
    const o = this.o; if (o.slots[i].p.id !== o.host) return ret('yetki'); if (!uyeMi(m.id) || m.id === o.host) return; const j = this.yer(m.id); if (j < 0) return;
    const ws = this.sok.get(m.id); if (ws) { yolla(ws, { t: 'atildin' }); this.sok.delete(m.id); this.soketBirak(ws, 4003, 'atildin'); }
    this.kaldir(j); o.atilan = [...o.atilan, m.id].slice(-30); this.yay();
  },
  rovans(i, m, ret) { // doktorluk, en uzun süredir doktor olmamış bağlı oyuncuya geçer; yerler değişir
    const o = this.o, S = o.slots; if (o.st !== 'son') return ret('simdi-olmaz'); o.st = 'lobi'; o.son = Date.now(); this.kirli = true;
    const kur = S.find(s => s.p?.id === o.kurucu)?.p; if (kur && !kur.kop) o.host = kur.id;
    if (S[0].p || o.dih) { // doktoru bilerek bota bırakan takıma karışma
      let y = 0; for (let j = 1; j < KOLTUK; j++) { const p = S[j].p; if (p && !p.kop && (!y || (o.doktor[p.id] || 0) < (o.doktor[S[y].p.id] || 0))) y = j; }
      if (y) { [S[0].p, S[y].p] = [S[y].p, S[0].p]; this.sevdigi(y); }
    }
    this.yay();
  },
};
