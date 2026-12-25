// Üye: hesap, arkadaşlar, çevrimiçi durumu, davetler. Üye başına bir nesne; adı üyenin kimliği (= arkadaş kodu).
//
// İki üye aynı anda birbirini eklese, çıkarsa, silse bile iki taraf uyuşsun diye arkadaşlık tek bir yerde "yazılmaz":
//  - Herkes yalnız kendi kaydını yazar: "istiyorum (sürüm v)" ve "senin s sürümüne kadarki isteğini iptal ettim".
//  - İlişki iki kayıttan hesaplanır (iliski): ikisi de geçerli istek = arkadaş, biri = bekleyen istek.
//  - Her haber ve her yanıt gönderenin o anki bütün durumunu damgasıyla taşır; eski damgalı haber yok sayılır.
//  - Aynı kişiye aynı anda tek çağrı yoldadır (esitle); bu sırada olanlar tek bir sonraki çağrıda birleşir.
//  - Başka üyenin çağırdığı işlevler (esle, davetGeldi ...) kimseyi beklemez: kilitlenme olmaz.
//  - Ulaşılamayan kişiye haber "y" ile işaretli kalır, bir sonraki bağlanışta yeniden gider.
import { DurableObject } from 'cloudflare:workers';
import { AYAR, BOLGE } from './ayar.js';
import { Kova, PING, PONG, ayni, coz, devMi, hataYaz, kapat, odaMi, pencere, soketRet, uyeMi, yolla } from './ortak.js';

const SOSYAL = new Set(['ekle', 'kabul', 'ret', 'cikar', 'engelle', 'davet', 'davetret']);
const HAK = { ekle: 'ekleHak', engelle: 'engelleHak', kabul: 'sosyalHak', ret: 'sosyalHak', cikar: 'sosyalHak', davet: 'davetHak', davetret: 'davetHak' }; // ayar.js'teki sınır
const SON = Number.MAX_SAFE_INTEGER;
const kisa = h => h.slice(0, 10); // cihazın odadaki işareti
// Kişi kaydı e: {n: ad, a: avatar, b: [istiyorum, sürüm], s: iptal ettiğim sürüm, o: onun [istiyor, sürüm, iptal], y: ona henüz ulaşmamış son değişikliğin damgası}
const iliski = e => { if (!e) return 'yok'; const ben = e.b[0] && e.b[1] > e.o[2], o = e.o[0] && e.o[1] > e.s; return ben && o ? 'ark' : ben ? 'gid' : o ? 'ist' : 'yok'; };
const haberMi = m => m && uyeMi(m.id) && Array.isArray(m.r) && m.r.length === 3 && m.r.every(Number.isFinite);

export class Uye extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    // u: {id, name, av, son, cihaz:[{h,t}], kur, kilit:[sayı,zaman], hak:{}, k:{id: kişi kaydı}, eng:{id:1}, odalar:[[kod, içeride olabilir mi]]}
    this.u = ctx.storage.kv.get('u') || null;
    this.sira = new Map(); this.damga = new Map(); this.z = 0; this.kova = new Kova(AYAR.uyeKova); this.hata = new WeakMap(); this.sonMesaj = new WeakMap();
    this.davetAt = new Map(); this.odaKova = new Kova({ n: 20, sn: .5 });
    // Çevrimiçi arkadaşlar soketin ekinde durur: uykudan uyanınca kaybolmaz, veri tabanına yazılmaz.
    this.on = new Map(); this.yayinda = 0; this.bellek = false; this.duyuruAt = 0; this.alarmAt = null; this.listeZ = false; this.yaz = false; this.kirli = false; this.siliniyor = false;
    for (const ws of ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (!a) continue; this.bellek = true; this.yayinda = Math.max(this.yayinda, a.y || 0); for (const [id, v] of Object.entries(a.m || {})) this.on.set(id, v); }
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair(PING, PONG));
  }

  // ---------- yardımcılar ----------
  soketler() { return this.ctx.getWebSockets().filter(w => w.readyState === 1 && !w.deserializeAttachment()?.eski); }
  kaydet() { // aynı anda olan değişiklikler tek satır yazılır; mikro görev, haber ağa çıkmadan önce biter
    this.kirli = true; if (this.yaz) return; this.yaz = true; queueMicrotask(() => { this.yaz = false; if (this.u && this.kirli && !this.siliniyor) try { this.kirli = false; this.ctx.storage.kv.put('u', this.u); } catch (e) { hataYaz('uye.yaz', e); } });
  }
  kaydetSimdi() { this.kirli = false; try { this.ctx.storage.kv.put('u', this.u); } catch (e) { this.u = this.ctx.storage.kv.get('u') || null; throw e; } } // yazılamazsa bellek de eski haline döner, Worker "yogun" der
  async alarmKur(z) { this.alarmAt ??= (await this.ctx.storage.getAlarm()) ?? 0; if (!this.alarmAt || this.alarmAt > z) await this.alarmYaz(z); } // yalnız öne çeker
  async alarmYaz(z) { this.alarmAt = z; await this.ctx.storage.setAlarm(z); }
  kart() { return { id: this.u.id, name: this.u.name, av: this.u.av }; }
  uye(id) { return this.env.UYE.get(this.env.UYE.idFromName(id), { locationHint: BOLGE }); }
  acik() { return [...this.on.keys()].filter(id => this.on.get(id)); }
  saat() { return this.z = Math.max(Date.now(), this.z + 1); } // hep artan damga
  idler(tur) { return Object.keys(this.u.k).filter(id => iliski(this.u.k[id]) === tur); }
  cihazBul(h) { return this.u && !this.siliniyor && typeof h === 'string' ? this.u.cihaz.find(c => ayni(c.h, h)) || null : null; }
  // Karşı üyeyi çağırır, geçici hatada bir kez daha dener. Ulaşılamazsa undefined.
  cagir(id, is) { return this.cagirYer(() => this.uye(id), is); }
  async cagirYer(yer, is) {
    for (let n = 0; n < 2; n++) try { return await is(yer()); } catch (e) { if (n) hataYaz('uye.cagir', e); else await new Promise(r => setTimeout(r, 150)); }
    return undefined;
  }
  ekYaz() { // soket eklerini güncel tut
    const m = {}; for (const [id, v] of this.on) if (v) m[id] = v;
    for (const ws of this.soketler()) { const a = ws.deserializeAttachment(); if (a) ws.serializeAttachment({ ...a, y: this.yayinda, m }); }
  }
  // Arkadaş listesini yollar; aynı anda gelen değişiklikler tek mesajda birleşir
  liste() {
    if (this.listeZ) return; this.listeZ = true;
    queueMicrotask(() => { this.listeZ = false; if (!this.u) return; this.ekYaz(); const m = this.listeMesaji(); for (const ws of this.soketler()) yolla(ws, m); });
  }
  listeMesaji() {
    const k = this.u.k, kart = id => ({ id, name: k[id].n, av: k[id].a });
    return JSON.stringify({ t: 'arkadas', list: this.idler('ark').map(id => ({ ...kart(id), on: this.on.get(id) || 0 })), istek: this.idler('ist').map(kart), giden: this.idler('gid') });
  }

  // ---------- hesap (Worker çağırır) ----------
  async kur(id, name, av, h, kur) {
    if (this.u) return false;
    const t = Date.now();
    this.u = { id, name, av, son: t, cihaz: [{ h, t }], kur, kilit: [0, 0], hak: {}, k: {}, eng: {}, odalar: [] };
    this.kaydetSimdi(); await this.alarmYaz(t + AYAR.hesapOmru); return true;
  }
  kimlik(h) { return this.cihazBul(h) ? this.kart() : null; }
  tanit() { return this.u ? this.kart() : null; } // /e/ID sayfası için herkese açık kart

  // ---------- odalar: bir üye aynı anda tek odada oturur ----------
  // Oda soketi için kimlik. diger: başka odada da yeri olabilir. Çok sık deneyene 'cok'
  odaGiris(h, kod) { if (!this.cihazBul(h)) return null; if (!this.odaKova.al()) return 'cok'; this.odaNot(kod); return { kart: this.odaKarti(h), diger: this.u.odalar.some(x => x[1] && x[0] !== kod) }; }
  odaIzni(h, kod) {
    if (!this.cihazBul(h)) return { err: 'giris' };
    const sn = pencere(this.u.hak, 'oda', AYAR.odaHak); if (sn) return { err: 'cok', sn };
    this.odaNot(kod); this.kaydetSimdi(); return { kart: this.odaKarti(h) };
  }
  odaKarti(h) { return { ...this.kart(), c: kisa(h), z: this.saat() }; } // z: oda, çıkış haberinden önce kesilmiş kartı geri çevirir
  odaNot(kod) { // adım bu odada geçebilir; önce yazılır, sonra girilir
    const l = this.u.odalar ??= [], e = l.find(x => x[0] === kod); if (e?.[1]) return;
    this.u.odalar = [[kod, 1], ...l.filter(x => x !== e)]; for (const x of this.u.odalar.splice(AYAR.odaListe)) this.odadanCik(x[0], 'baska', null, true); this.kaydet();
  }
  tekOda(kod) { // kod dışındaki odalardan kalk. İki cihaz aynı anda iki odaya girdiyse ilk gelen kazanır.
    const l = this.u?.odalar; if (!l?.some(x => x[1] && x[0] === kod)) return false;
    for (const x of l) if (x[1] && x[0] !== kod) { x[1] = 0; this.odadanCik(x[0], 'baska'); this.kaydet(); } return true;
  }
  // Oda sahibi maç başlatırken oda sorar: saatlik hak ve tek oda kuralı
  macIzni(kod) {
    if (!this.u) return { err: 'uye' }; this.odaNot(kod); this.tekOda(kod);
    const sn = pencere(this.u.hak, 'basla', AYAR.baslaHak); if (sn) return { err: 'cok', sn }; this.kaydet(); return {};
  }
  odadanCik(kod, neden, c = null, sil = false, id = this.u.id, z = this.saat()) { // c: yalnız o cihaz oturuyorsa; sil: odanın kayıtlarındaki izini de temizle
    const is = this.cagirYer(() => this.env.ODA.get(this.env.ODA.idFromName(kod), { locationHint: BOLGE }), s => s.cikar(id, neden, c, sil, z)); this.ctx.waitUntil(is); return is;
  }

  // ---------- kurtarma, profil, çıkış ----------
  kurtar(kur, h) {
    const u = this.u, t = Date.now(); if (!u) return { err: 'kod' };
    if (!ayni(u.kur, kur)) { // üye kimliği herkese açık: kilit yalnız yanlış denemeyi durdurur, doğru kod her zaman geçer (gizli bölüm 64 bit)
      if (u.kilit[0] >= AYAR.kurtarHak && t < u.kilit[1]) return { err: 'kilit', sn: Math.ceil((u.kilit[1] - t) / 1000) };
      if (t >= u.kilit[1]) u.kilit = [0, t + AYAR.kurtarKilit];
      u.kilit[0]++; if (u.kilit[0] >= AYAR.kurtarHak) u.kilit[1] = t + AYAR.kurtarKilit; this.kaydet(); return { err: 'kod' }; }
    u.kilit = [0, 0]; u.cihaz.push({ h, t }); u.cihaz.sort((a, b) => b.t - a.t);
    const eski = u.cihaz.splice(AYAR.cihaz); this.kaydetSimdi(); for (const c of eski) this.oturumKapat(c.h);
    return { me: this.kart() };
  }
  profil(h, p) {
    if (!this.cihazBul(h)) return { err: 'giris' };
    const u = this.u; if ((p.name ?? u.name) === u.name && (p.av ?? u.av) === u.av) return { me: this.kart() };
    const sn = pencere(u.hak, 'profil', AYAR.profilHak); if (sn) return { err: 'cok', sn };
    if (p.name != null) u.name = p.name; if (p.av != null) u.av = p.av; this.kaydetSimdi();
    if (this.yayinda) { const a = this.acik(); if (this.butce(a.length)) this.herkese(a); } // çevrimiçi arkadaşlar yeni adı hemen görsün
    return { me: this.kart() };
  }
  yeniKod(h, kur) { // yeni kod = "hesabım başkasının elinde olabilir": bu cihaz dışındaki bütün oturumlar biter
    const c = this.cihazBul(h); if (!c) return { err: 'giris' };
    const sn = pencere(this.u.hak, 'kod', AYAR.profilHak); if (sn) return { err: 'cok', sn };
    this.u.kur = kur; this.u.kilit = [0, 0]; const eski = this.u.cihaz.filter(x => x !== c); this.u.cihaz = [c]; this.kaydetSimdi(); for (const x of eski) this.oturumKapat(x.h); return { me: this.kart() };
  }
  cikis(h) {
    const c = this.cihazBul(h); if (!c) return false;
    this.u.cihaz = this.u.cihaz.filter(x => x !== c); this.kaydetSimdi(); this.oturumKapat(h); return true;
  }
  oturumKapat(h) { // cihazın bütün bağlantıları: üye soketi ve oturduğu oda
    for (const ws of this.soketler()) if (ws.deserializeAttachment()?.h === h) this.soketBirak(ws, 4010, 'cikis');
    for (const [kod, a] of this.u.odalar || []) if (a) this.odadanCik(kod, 'uye', kisa(h), true);
  }
  async sil(h) { if (!this.cihazBul(h)) return { err: 'giris' }; return await this.yokOl() ? {} : { err: 'yogun' }; }
  async yokOl() { // önce veri tabanı, sonra bellek: silinemezse hesap olduğu gibi kalır, yarım hesap oluşmaz
    if (!this.u || this.siliniyor) return false; this.siliniyor = true; // bu sırada hiçbir şey yazılmaz
    try { await this.ctx.storage.deleteAll(); } catch (e) { hataYaz('uye.sil', e); this.siliniyor = false; this.kaydet(); return false; }
    const u = this.u; this.u = null; this.siliniyor = false; this.on.clear(); this.yayinda = 0; this.alarmAt = null;
    for (const ws of this.soketler()) this.soketBirak(ws, 4010, 'silindi');
    // Kendi verisi gitti; şimdi odalardan ve başkalarının listelerinden düş. Ulaşılamayan arkadaş bir sonraki haberinde "yok" yanıtı alır.
    const m = { id: u.id, z: this.saat(), on: 0, r: [0, 0, SON] };
    await Promise.all([this.ctx.storage.deleteAlarm().catch(e => hataYaz('uye.sil', e)), ...(u.odalar || []).map(x => this.odadanCik(x[0], 'uye', null, true, u.id)), ...Object.keys(u.k).map(async id => { const y = this.sira.get(id); if (y) await (y.sonra || y.simdi); await this.cagir(id, s => s.esle(m)); })]);
    return true;
  }

  // ---------- arkadaşlık eşitleme ----------
  haberim(id) { // karşı tarafa söylenecek her şey: kaydım, durumum, kartım
    const e = this.u.k[id]; return { id: this.u.id, z: this.saat(), on: e?.b[0] ? this.yayinda : 0, r: e ? [e.b[0], e.b[1], e.s] : [0, 0, 0], ...(e?.b[0] && { name: this.u.name, av: this.u.av }) };
  }
  // Karşı taraftan gelen haberi ya da yanıtı işler. Liste doluysa isteği iptal edip 'dolu' döndürür.
  uygula(m) {
    const u = this.u, id = m.id; if (m.z <= (this.damga.get(id) || 0)) return ''; this.damga.set(id, m.z);
    let e = u.k[id], neden = ''; const once = iliski(e), ilk = JSON.stringify(e); if (!e) { if (!m.r[0]) return ''; e = u.k[id] = { n: '', a: 0, b: [0, 0], s: 0, o: [0, 0, 0] }; }
    e.o = [m.r[0] ? 1 : 0, m.r[1], m.r[2]]; if (e.b[0] && e.b[1] <= e.o[2]) e.b = [0, e.b[1]]; // isteğimi iptal etmiş: bir daha öne sürme
    if (typeof m.name === 'string') { e.n = m.name; e.a = m.av; }
    if (u.eng[id]) e.s = Math.max(e.s, e.o[1]); // engellenenin yolda kalmış isteği görünmesin
    const il = iliski(e); if (il !== once && il === 'ark' && this.idler('ark').length > AYAR.arkadas) { e.b = [0, e.b[1]]; e.s = e.o[1]; neden = 'dolu'; }
    if (il !== once && il === 'ist') { // istek kutusu taştı: en eski istek düşer, gönderenin listesinden de kalkar. Kutu sahte hesaplarla tıkanamaz.
      const l = this.idler('ist').filter(x => x !== id); if (l.length >= AYAR.istek) { const eski = l.reduce((a, b) => u.k[b].o[1] < u.k[a].o[1] ? b : a); this.geri(eski); this.ctx.waitUntil(this.esitle(eski)); }
    }
    let gor = JSON.stringify(e) !== ilk; if (gor) this.kaydet();
    if (iliski(e) !== 'ark') this.on.delete(id); else if (this.yayinda && (this.on.get(id) || 0) !== m.on) { this.on.set(id, m.on); gor = true; }
    if (gor) this.liste(); return neden;
  }
  supur(id) { const e = this.u?.k[id]; if (e && !e.y && !this.sira.has(id) && iliski(e) === 'yok') { delete this.u.k[id]; this.kaydet(); } } // ilişki kalmadı, karşı taraf da biliyor
  // Başka üye çağırır: haberini al, benimkini döndür. Üye yoksa null.
  esle(m) {
    const u = this.u; if (!u || !haberMi(m) || m.id === u.id) return null; this.oluleriAyikla();
    if (u.eng[m.id]) { const e = u.k[m.id]; return { id: u.id, z: this.saat(), on: 0, r: [0, 0, e ? e.s : 0] }; } // engellendiğini anlamasın: isteği bekliyor sanır
    const neden = this.uygula(m), y = this.haberim(m.id); this.supur(m.id); return { ...y, neden };
  }
  // Durumumu o kişiye götürür, onunkini getirir. Yoldaki çağrı bitmeden ikincisi çıkmaz; aradakiler tek çağrıda birleşir.
  esitle(id) { const s = this.sira.get(id); return s ? s.sonra ??= s.simdi.then(() => this.kos(id)) : this.kos(id); }
  kos(id) {
    const s = { simdi: null, sonra: null }; this.sira.set(id, s);
    return s.simdi = this.gotur(id).catch(e => { hataYaz('uye.esitle', e); return 'hata'; }).then(y => { if (this.sira.get(id) === s && !s.sonra) { this.sira.delete(id); this.supur(id); } return y; });
  }
  async gotur(id) {
    if (!this.u?.k[id]) return ''; const m = this.haberim(id), son = this.u.k[id].y, y = await this.cagir(id, s => s.esle(m)), e = this.u?.k[id]; if (!e) return '';
    if (y === undefined) { if (!e.y) { e.y = this.saat(); this.kaydet(); } return 'hata'; }
    if (y === null) { delete this.u.k[id]; this.on.delete(id); this.kaydet(); this.liste(); return 'yok'; }
    if (e.y && e.y === son) { delete e.y; this.kaydet(); }
    if (this.uygula(y)) { e.y = this.saat(); this.kaydet(); this.esitle(id); return 'dolu'; } return y.neden || ''; // benim listem doldu: vazgeçtiğimi de bildir
  }
  davetGeldi(k, room) {
    if (!this.u || !uyeMi(k?.id) || iliski(this.u.k[k.id]) !== 'ark') return 'yok';
    this.oluleriAyikla(); const s = this.soketler(); if (!s.length) return 'cevrimdisi';
    for (const ws of s) yolla(ws, { t: 'davet', from: { id: k.id, name: k.name, av: k.av }, room }); return 'tamam';
  }
  davetRet(k) { if (this.u && uyeMi(k?.id) && iliski(this.u.k[k.id]) === 'ark') for (const ws of this.soketler()) yolla(ws, { t: 'davetret', id: k.id, name: k.name }); }

  // ---------- çevrimiçi durumu ----------
  hedef() { let v = 0; for (const ws of this.soketler()) v = Math.max(v, ws.deserializeAttachment()?.on || 1); return v; }
  // Durum haberi arkadaş başına bir istek tutar, bu yüzden seyrektir: maçtan çıkış gecikir (rövanş yapana hiç gitmez),
  // iki haber arası en az durumAra. Bekleyen haberi alarm verir; zamanlayıcı nesneyi uyanık tutardı.
  async duyur() {
    const h = this.u ? this.hedef() : 0; if (!h || h === this.yayinda) return; // çevrimdışı olmak alarmın işi
    const t = Date.now(), z = h < this.yayinda ? t + AYAR.macSonu : this.duyuruAt + AYAR.durumAra; if (z > t) return this.alarmKur(z); this.duyurSimdi();
  }
  duyurSimdi() {
    const h = this.hedef(); if (!h || h === this.yayinda) return;
    const kime = this.acik().filter(id => h === 1 || this.on.get(id) === 1); // maçtaki arkadaşa "ben de maçtayım" denmez: maçı bitince zaten sorar
    if (!this.butce(kime.length)) return; this.duyuruAt = Date.now(); this.yayinda = h; this.ekYaz(); this.herkese(kime);
  }
  butce(adet) { if (!adet) return true; if (pencere(this.u.hak, 'yayin', AYAR.yayinHak, adet)) return false; this.kaydet(); return true; }
  herkese(idler) { const is = Promise.all(idler.map(id => this.esitle(id))); this.ctx.waitUntil(is); return is; }
  tazele() { const l = Object.keys(this.u.k).filter(id => this.u.k[id].y || iliski(this.u.k[id]) === 'ark'); return this.butce(l.length) ? this.herkese(l) : null; } // bağlanınca: herkesin durumunu sor, ulaşmamış haberleri yolla
  cevrimdisi() { // son soket de gitti
    if (!this.u) return;
    const idler = this.bellek ? this.acik() : this.idler('ark');
    this.yayinda = 0; this.bellek = false; this.on.clear(); return this.herkese(idler);
  }
  canli(ws) { // ping atan istemciyi son pinginden, atmayanı bağlantı yaşından yokla
    const a = ws.deserializeAttachment() || {}, t = Date.now(), p = this.ctx.getWebSocketAutoResponseTimestamp(ws)?.getTime() || 0, m = this.sonMesaj.get(ws) || 0;
    return p ? t - Math.max(p, m, a.bas || 0) < AYAR.sessiz : t - Math.max(m, a.bas || 0) < AYAR.pingsiz;
  }
  oluleriAyikla() {
    const s = this.soketler(); let n = 0; for (const ws of s) if (!this.canli(ws)) { this.soketBirak(ws, 4000, 'sessiz'); n++; }
    if (n && n === s.length) this.cevrimdisi();
  }
  soketBirak(ws, kod, neden) { if (kod === 4010) yolla(ws, { t: 'err', err: 'uye' }); try { ws.serializeAttachment({ ...ws.deserializeAttachment(), eski: 1 }); } catch { /* kapanmış */ } kapat(ws, kod, neden); }
  async alarm() {
    this.alarmAt = 0;
    try {
      if (!this.u || this.siliniyor) return; this.oluleriAyikla(); const t = Date.now();
      if (this.soketler().length) { this.duyurSimdi(); await this.alarmYaz(t + AYAR.yokla); return; }
      if (t - this.u.son >= AYAR.hesapOmru) { if (!await this.yokOl()) await this.alarmYaz(t + 36e5); return; }
      let z = this.u.son + AYAR.hesapOmru + 6e4;
      if (this.yayinda || !this.bellek) { // yarıda kalırsa alarm yeniden çalışır
        const y = await this.cevrimdisi(); if (!this.u) return;
        if (y?.includes('hata') && (this.u.dene || 0) < 3) { this.u.dene = (this.u.dene || 0) + 1; this.kaydet(); z = t + 6e4; } // ulaşılamayan arkadaş beni çevrimiçi sanmasın
        else if (this.u.dene) { delete this.u.dene; this.kaydet(); }
      }
      if (this.u && !this.yayinda) await this.alarmYaz(z); // bu arada bağlandıysa alarmı o kurdu
    } catch (e) { hataYaz('uye.alarm', e); throw e; } // hata atınca çalışma ortamı alarmı yeniden dener
  }

  // ---------- soket ----------
  async fetch(req) {
    try {
      const h = req.headers.get('x-ozet'), c = this.cihazBul(h); if (!c) return soketRet('uye', 4010);
      const [ist, ws] = Object.values(new WebSocketPair()), t = Date.now(), once = this.soketler();
      while (once.length >= AYAR.soketUye) this.soketBirak(once.shift(), 4001, 'baska');
      this.ctx.acceptWebSocket(ws); ws.serializeAttachment({ h, bas: t, on: 1, y: 0, m: {} });
      if (t - this.u.son > 864e5 || t - c.t > 864e5) { this.u.son = c.t = t; this.kaydet(); }
      const taze = !this.bellek || !this.yayinda; this.bellek = true; if (taze) { this.on.clear(); this.yayinda = this.hedef() || 1; this.duyuruAt = t; }
      this.ekYaz(); yolla(ws, this.listeMesaji());
      if (taze) this.tazele(); // birkaç saniye içinde dönen kimseyi rahatsız etmez
      await this.alarmYaz(t + (this.hedef() === this.yayinda ? AYAR.yokla : AYAR.macSonu));
      return new Response(null, { status: 101, webSocket: ist });
    } catch (e) { hataYaz('uye.fetch', e); return soketRet('yogun', 1013); }
  }
  async webSocketMessage(ws, veri) {
    try {
      if (!this.u || this.siliniyor || ws.deserializeAttachment()?.eski) return; this.sonMesaj.set(ws, Date.now());
      if (devMi(veri)) { this.soketBirak(ws, 4009, 'buyuk'); return this.sonSoket(); }
      const m = coz(veri), bol = this.kova.al(); // sınır üyenin, soketin değil: sekme açmak hak kazandırmaz
      if (!m || !bol) { const n = (this.hata.get(ws) || 0) + 1; this.hata.set(ws, n); if (n > AYAR.hataHak * (m ? 10 : 1)) this.soketBirak(ws, 4008, 'cok'), this.sonSoket(); return; }
      await this.mesaj(ws, m);
    } catch (e) { hataYaz('uye.mesaj', e); yolla(ws, { t: 'err', err: 'tekrar' }); }
  }
  async mesaj(ws, m) {
    const ret = (err, id = m.id) => yolla(ws, { t: 'err', err, id });
    if (m.t === 'ping') return yolla(ws, PONG);
    if (m.t === 'durum') { if (m.on === 1 || m.on === 2) { ws.serializeAttachment({ ...ws.deserializeAttachment(), on: m.on }); await this.duyur(); } return; }
    if (!SOSYAL.has(m.t)) return;
    const id = typeof m.id === 'string' ? m.id.toUpperCase() : ''; if (!uyeMi(id)) return ret('yok', String(m.id ?? '').slice(0, 12));
    m.id = id; if (id === this.u.id) return ret('kendin'); const hak = HAK[m.t]; if (pencere(this.u.hak, hak, AYAR[hak])) return ret('cok-hizli');
    return this[m.t](id, ret, m);
  }
  async ekle(id, ret) {
    const u = this.u, il = iliski(u.k[id]); if (il === 'ark') return ret('zaten'); if (il === 'ist') return this.kabul(id, ret);
    if (this.idler('ark').length >= AYAR.arkadas) return ret('arkadas-dolu'); if (il !== 'gid' && this.idler('gid').length >= AYAR.istek) return ret('istek-dolu');
    delete u.eng[id]; const v = this.iste(id), r = await this.esitle(id), e = this.u?.k[id]; if (!this.u) return;
    if (r === 'yok') return ret('yok'); if (r === 'dolu') return ret('karsi-dolu');
    if (r === 'hata' && e && e.b[1] === v && iliski(e) === 'gid') { this.geri(id); ret('tekrar'); } // ulaşılamadı: istek askıda kalmasın
  }
  async kabul(id, ret) {
    const il = iliski(this.u.k[id]); if (il === 'ark') return; if (il !== 'ist') return ret('istek-yok');
    if (this.idler('ark').length >= AYAR.arkadas) return ret('arkadas-dolu');
    this.iste(id); const r = await this.esitle(id); if (r === 'dolu') ret('karsi-dolu'); else if (r === 'yok') ret('yok'); // ulaşılamazsa haber bir sonraki bağlanışta gider
  }
  iste(id) { const e = this.u.k[id] ??= { n: '', a: 0, b: [0, 0], s: 0, o: [0, 0, 0] }, v = this.saat(); e.b = [1, v]; e.y = v; this.kaydet(); this.liste(); return v; }
  geri(id) { const e = this.u.k[id]; e.b = [0, e.b[1]]; e.s = Math.max(e.s, e.o[1]); e.y = this.saat(); this.on.delete(id); this.kaydet(); this.liste(); } // kendi isteğimi çek, onunkini iptal et
  birak(id) { this.geri(id); return this.esitle(id); }
  ret(id) { if (iliski(this.u.k[id]) === 'ist') return this.birak(id); }
  cikar(id) { if (iliski(this.u.k[id]) !== 'yok') return this.birak(id); }
  engelle(id) { const e = this.u.eng; if (!e[id]) { const k = Object.keys(e); if (k.length >= AYAR.engel) delete e[k[0]]; e[id] = 1; this.kaydet(); } return this.cikar(id); }
  async davet(id, ret, m) {
    const t = Date.now(); if (!odaMi(m.room)) return; if (iliski(this.u.k[id]) !== 'ark') return ret('arkadas-degil');
    if (t - (this.davetAt.get(id) || 0) < AYAR.davetAra) return ret('cok-hizli'); if (this.davetAt.size > 200) this.davetAt.clear(); this.davetAt.set(id, t); this.kaydet(); // davet hakkı saklansın
    const kart = this.kart(), r = await this.cagir(id, s => s.davetGeldi(kart, m.room));
    if (r === 'tamam') return; if (r === 'cevrimdisi' && this.on.get(id)) { this.on.set(id, 0); this.liste(); } ret(r === 'cevrimdisi' ? r : r === 'yok' ? 'arkadas-degil' : 'tekrar');
  }
  async davetret(id) {
    const t = Date.now(), a = 'r' + id; if (iliski(this.u.k[id]) !== 'ark' || t - (this.davetAt.get(a) || 0) < 2000) return; this.davetAt.set(a, t); this.kaydet();
    const kart = this.kart(); await this.cagir(id, s => s.davetRet(kart));
  }
  async webSocketClose(ws, kod) { kapat(ws, kod >= 3000 && kod < 5000 ? kod : 1000); await this.sonSoket(); }
  async webSocketError() { await this.sonSoket(); }
  // Son soket kapandı: hemen değil, birkaç saniye sonra çevrimdışı olunur (sayfa yenileme)
  async sonSoket() {
    try { if (!this.u) return; if (this.soketler().length) return this.duyur(); if (this.yayinda || !this.bellek) await this.alarmYaz(Date.now() + AYAR.ayrilis); } catch (e) { hataYaz('uye.kapanis', e); }
  }
}
