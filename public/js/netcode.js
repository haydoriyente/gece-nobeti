// Ağ katmanının oyuna dokunan kısmı. Sunucu InputQueue'yu, telefon Client'ı kullanır.
// Telefon kendi hareketini beklemeden çizer (tahmin), sunucudan gelen gerçek konuma göre düzeltir.
(function (root) {
const { Sim, GIZLI } = root.NobetSim;
const TICK = 1 / 30, SNAP = 2, DIRS = 32;
// f bitleri: tek seferlik eylemler o tike aittir, ACT basılı tutulduğu sürece durur
const F = { act: 1, throw: 2, dash: 4, cry: 8, trap: 16, tap: 32, pick: 64 }; // pick: 64, 128, 192 = 1., 2., 3. seçenek
const EMOTES = ['Kıkır kıkır!', 'Kaçııın!', 'Buraya gel!', 'Yakalayamazsın!', 'İmdaaat!', 'Hadi bakalım!', 'Aferin!', 'Bana bir çay…'];

// Yön ve şiddet tek sayıya iner: 0 = dur, 1-32 yavaş, 33-64 tam hız
function packDir(mx, my) { const m = Math.hypot(mx || 0, my || 0); if (m < .18) return 0; const a = Math.round((Math.atan2(my, mx) / (2 * Math.PI) + 1) * DIRS) % DIRS; return 1 + a + (m > .55 ? DIRS : 0); }
function unpackDir(d) { if (!d) return { mx: 0, my: 0 }; const full = d > DIRS, a = ((d - 1) % DIRS) / DIRS * 2 * Math.PI, m = full ? 1 : .5; return { mx: Math.cos(a) * m, my: Math.sin(a) * m }; }
function toInput(d, f) { const i = unpackDir(d); i.act = !!(f & F.act); i.throw = !!(f & F.throw); i.dash = !!(f & F.dash); i.cry = !!(f & F.cry); i.trap = !!(f & F.trap); i.tap = !!(f & F.tap); const p = f >> 6 & 3; i.pick = p ? p - 1 : null; return i; }
const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

// Sunucuda oyuncu başına bir kuyruk. Mesaj yalnız değişimde gelir: {t:'i', k: tik, d: yön, f: eylem}
class InputQueue {
  constructor() { this.reset(); }
  reset() { this.buf = []; this.d = 0; this.act = 0; this.ack = 0; this.on = false; this.lead = 99; this.n = 0; this.sus = 0; }
  push(m) {
    if (!m || !int(m.k, 0, 1e7) || !int(m.d, 0, DIRS * 2) || !int(m.f, 0, 255) || (m.y !== undefined && !int(m.y, 0, 3))) return false; // y: doktorun telefonunda dokunduğu çocuk
    if (!this.on) { this.on = true; this.ack = Math.max(0, m.k - 3); }
    if (this.buf.length > 40) return false;
    const last = this.buf[this.buf.length - 1]; if (last && m.k < last.k) return false;
    if (m.k <= this.ack) this.ack = Math.max(0, m.k - 1);            // geç kaldı: saati geri al, istemci düzeltir
    else if (m.k > this.ack + 45) { this.ack = m.k - 3; }            // çok ileride: yakala
    this.lead = Math.min(this.lead, m.k - this.ack); this.buf.push({ k: m.k, d: m.d, f: m.f, y: m.y }); this.sus = 0; return true;
  }
  next() { // her sunucu tikinde bir kez
    if (!this.on) return toInput(0, 0);
    this.ack++; if (++this.n >= 60) { if (this.lead < 99 && this.lead > 4) this.ack++; this.n = 0; this.lead = 99; } // birikme olursa yavaşça erit
    if (++this.sus > 45) { this.d = 0; this.act = 0; } // 1,5 sn ses yoksa dur: kopan oyuncu duvara koşmasın (telefon en geç saniyede bir yazar)
    let f = 0, y; while (this.buf.length && this.buf[0].k <= this.ack) { const m = this.buf.shift(); this.d = m.d; this.act = m.f & F.act; f |= m.f & 62; if (m.y !== undefined) y = m.y; if (m.f >> 6) f = f & 63 | m.f & 192; }
    const i = toInput(this.d, f | this.act); if (y !== undefined) i.tut = y; return i;
  }
}

const lerp = (a, b, t) => a + (b - a) * t;
class Client {
  constructor(msg, send) {
    this.you = msg.you; this.send = send; this.S = Sim.view(msg.init, msg.you); this.A = Sim.view(msg.init, msg.you); // S: çizilen, A: tahmin edilen şimdi
    this.tick = msg.tick || 0; this.hist = []; this.snaps = []; this.off = null; this.jit = .02; this.ev = []; this.sent = { d: 0, a: 0, k: -99 };
    this.err = { x: 0, y: 0 }; const o = this.A.who(this.you); this.p0 = { x: o.x, y: o.y }; this.p1 = { x: o.x, y: o.y }; this.thr = 0; this.cur = null; this.fix = 0; this.tut = null; this.evs = []; this.simdi = 0; this.tutYok = 0; this.tutSon = null;
  }
  get own() { return this.A.who(this.you); }
  // Her yerel tikte (1/30 sn) çağrılır
  input(raw) {
    let d = packDir(raw.mx, raw.my); let f = raw.act ? F.act : 0; for (const n of ['throw', 'dash', 'cry', 'trap', 'tap']) if (raw[n]) f |= F[n]; if (raw.pick != null) f |= raw.pick + 1 << 6;
    if (this.you === 'doc' && (raw.dash || this.own.dashTam > 0) && this.own.lungeCd <= TICK) d = this.nisan(d); // atılmanın yönünü ekranda görülen çocuğa göre telefon seçer
    this.tick++; const inp = toInput(d, f), o = this.own, out = o.calm > 0 ? null : this.adim(o, inp, true); this.p0 = this.p1; this.p1 = { x: o.x, y: o.y };
    const s = this.sent, a = f & 1, y = this.tut && this.tut.k === this.tick ? this.tut.n : undefined; // değdiği tikte bildirir: sunucu aynı tikte, aynı yerde yakalar
    if (d !== s.d || a !== s.a || f & ~1 || y !== undefined || this.tick - s.k >= 30) { this.send(y === undefined ? { t: 'i', k: this.tick, d, f } : { t: 'i', k: this.tick, d, f, y }); s.d = d; s.a = a; s.k = this.tick; }
    this.hist.push({ k: this.tick, inp }); if (this.hist.length > 90) this.hist.shift();
    if (f & F.throw) this.thr = o.throwCd > .1 ? 0 : 2; this.thr = Math.max(0, this.thr - TICK);
    return out; // 'dash' | 'lunge' | 'dodge' → sesi hemen çalınır
  }
  // Bir tik tahmin. Doktorda sonucu belli olanlar da işlenir: ıskalayan sersemler, öfkenin süresi azalır.
  adim(o, inp, canli) {
    const A = this.A, out = A.body(o, inp, TICK); if (this.you !== 'doc') return out;
    if (canli) this.dokun(o);
    if (out === 'miss' && !(canli && this.tut)) { o.stun = .55; o.hx = o.hy = 0; } if (o.rage > 0) { o.rage -= TICK; if (o.rage <= 0) { o.rage = 0; o.nerve = 12; o.slow = 2; } } return out;
  }
  nisan(d) {
    const o = this.own, q0 = unpackDir(d), m = Math.hypot(q0.mx, q0.my), lx = m ? q0.mx / m : o.fx, ly = m ? q0.my / m : o.fy, me = this.S.doc; let en = .82, r = d;
    for (const k of this.S.kids) { const x = k.x - me.x, y = k.y - me.y, q = Math.hypot(x, y); if (k.calm > 0 || k.hid > 0 || k.gizli || q > 165 || q < 1) continue; const c = (x * lx + y * ly) / q; if (c > en) { en = c; r = packDir(x / q, y / q); } }
    return r;
  }
  // Doktor ekranda bir çocuğa değdiği an yakalamış sayılır, sunucu onaylar. Kart beklemeden açılır.
  dokun(o) {
    const S = this.S, d = S.doc, now = this.simdi; if (this.tut || now < this.tutYok || o.pick || o.ch || S.doc.ch || o.busy || o.stun > 0 || o.slipT > 0 || o.rage > 0) return;
    const e = [d.x, d.y, d.lungeT, d.rage]; d.x = o.x; d.y = o.y; d.lungeT = o.lungeT; d.rage = 0; const k = S.docTarget(); [d.x, d.y, d.lungeT, d.rage] = e;
    const n = S.kids.indexOf(k), t = n >= 0 && this.A.kids[n]; if (!t || k.gizli || t.calm > 0 || t.held > 0 || t.grace > 0 || t.med === 2 || (t.med === 1 && o.tray)) return;
    this.tut = { n, t: now, k: this.tick, x: k.x, y: k.y }; this.tutSon = { n, t: now }; o.lungeT = 0; o.tut = 1; this.evs.push({ type: 'catch', k });
  }
  birak(now) { this.tut = null; this.own.tut = 0; this.tutYok = now + .35; this.tutSon = null; }
  recv(p, now) { // now: saniye
    const o = now - p.T; this.off = this.off == null || o < this.off ? o : this.off + (o - this.off) * .02; this.jit += (Math.abs(o - this.off) - this.jit) * .06;
    this.snaps.push(p); if (this.snaps.length > 40) this.snaps.shift();
    // düzeltme: gerçek duruma dön, henüz işlenmemiş girdileri yeniden oynat
    const A = this.A, was = this.p1, calm0 = this.own.calm > 0; A.apply({ ...p, e: null }); const own = this.own;
    while (this.hist.length && this.hist[0].k <= p.ack) this.hist.shift();
    own.tut = 0; if (this.tut) { if (own.pick || own.ch) this.tut = null; else if (p.ack >= this.tut.k || now - this.tut.t > .9) this.birak(now); }
    let prev = { x: own.x, y: own.y }; if (!(own.calm > 0)) for (const h of this.hist) { if (this.you === 'doc') own.tut = this.tut && h.k > this.tut.k ? 1 : 0; if (own.tut) own.lungeT = 0; prev = { x: own.x, y: own.y }; this.adim(own, h.inp); } if (this.you === 'doc') own.tut = this.tut ? 1 : 0;
    const ex = was.x - own.x, ey = was.y - own.y, e = Math.hypot(ex, ey); this.fix = Math.max(this.fix * .97, e);
    if (e > (this.you === 'doc' ? 420 : 130) || calm0 || own.calm > 0) { this.err.x = this.err.y = 0; this.p0 = { x: own.x, y: own.y }; } else { this.err.x += ex; this.err.y += ey; this.p0 = { x: this.p0.x - ex, y: this.p0.y - ey }; }
    this.p1 = { x: own.x, y: own.y };
  }
  // Her karede: S'yi çizime hazırlar, zamanı gelen olayları döndürür. alpha: son yerel tikten beri geçen oran
  frame(now, dt, alpha) {
    this.simdi = now; const S = this.S, Q = this.snaps; if (!Q.length) return [];
    const delay = Math.max(.085, Math.min(.24, .075 + this.jit * 2.2)); this.delay = this.delay == null ? delay : this.delay + (delay - this.delay) * .05;
    const T = now - this.off - this.delay, out = [];
    while (Q.length > 1 && Q[1].T <= T) { Q.shift(); if (this.cur !== Q[0]) { this.cur = Q[0]; out.push(...S.apply(Q[0])); this.snapPos(); } }
    if (this.cur !== Q[0]) { this.cur = Q[0]; out.push(...S.apply(Q[0])); this.snapPos(); }
    const a = Q[0], b = Q[1], u = b ? Math.max(0, Math.min(1, (T - a.T) / (b.T - a.T || 1))) : 0;
    const mix = (o, A, B) => { let x = A[0] / 10, y = A[1] / 10; if (B) { const bx = B[0] / 10, by = B[1] / 10; if (Math.hypot(bx - x, by - y) < 130) { x = lerp(x, bx, u); y = lerp(y, by, u); } else if (u > .5) { x = bx; y = by; } } o.x = x; o.y = y; };
    mix(S.doc, a.d, b && b.d); S.kids.forEach((k, n) => { const A = a.k[n], B = b && b.k[n]; mix(k, A, B && !A[GIZLI] === !B[GIZLI] ? B : null); }); // karanlıkta kaybolan ve beliren çocuk kaymaz, yerinde değişir
    if (b) for (const q of S.shots) { const m = b.sh.find(z => z[0] === q.id), z = a.sh.find(z => z[0] === q.id); if (m && z) { q.x = lerp(z[1], m[1], u); q.y = lerp(z[2], m[2], u); q.r = lerp(z[3], m[3], u); } }
    if (b) S.t = lerp(a.T, b.T, u);
    // kendi karakteri: tahmin edilen şimdi
    const own = this.own, mine = S.who(this.you), m = Math.hypot(this.err.x, this.err.y), D = m > .01 ? 1 - Math.min(1 - Math.exp(-dt * 11), Math.max(300, m * 2.5) * dt / m) : 0; this.err.x *= D; this.err.y *= D; this.fix *= .995;
    for (const f of ['fx', 'fy', 'v', 'stun', 'slow', 'tea', 'lungeT', 'lungeCd', 'slipT', 'dashT', 'dashCd', 'dodgeT', 'tired', 'hizT', 'ustu', 'busy']) if (own[f] !== undefined) mine[f] = own[f];
    if (!(own.calm > 0) && !(mine.calm > 0)) { mine.x = lerp(this.p0.x, this.p1.x, alpha) + this.err.x; mine.y = lerp(this.p0.y, this.p1.y, alpha) + this.err.y; }
    if (this.you !== 'doc') { mine.throwCd = Math.max(own.throwCd, this.thr); mine.held = own.held; mine.wrig = own.wrig; mine.calm = own.calm; }
    else { const k = q => S.kids[this.A.kids.indexOf(q.k)], A = this.A.doc; S.doc.pick = A.pick && { ...A.pick, k: k(A.pick) }; S.doc.ch = A.ch && { ...A.ch, k: k(A.ch) }; S.doc.nerve = A.nerve;
      // elindeki çocuk gecikmeli kareden değil en taze durumdan çizilir: yakalandıktan sonra koşmaya devam etmesin
      out.push(...this.evs.splice(0)); const t = this.tut, h = S.doc.pick || S.doc.ch, z = t ? S.kids[t.n] : h && h.k; if (z) { const a = t || this.A.kids[S.kids.indexOf(z)]; if (this.elde !== z) { this.elde = z; this.ex = z.x; this.ey = z.y; } const g = 1 - Math.exp(-dt * 14); z.x = this.ex += (a.x - this.ex) * g; z.y = this.ey += (a.y - this.ey) * g; z.held = 1; z.gizli = false; } else this.elde = null;
      if (t && !S.doc.pick) S.doc.pick = { k: S.kids[t.n], opts: [], bad: [], t: 0, bekle: true };
      const s = this.tutSon; if (s) { const i = out.findIndex(e => e.type === 'catch' && S.kids.indexOf(e.k) === s.n && now - s.t > .001); if (i >= 0) { out.splice(i, 1); this.tutSon = null; } else if (now - s.t > 2) this.tutSon = null; } // sunucudan gelen aynı olay ikinci kez çalınmasın
    }
    return out;
  }
  snapPos() {}
  // "Yap" tuşunun etiketi en taze duruma göre
  context() { return this.you === 'doc' ? this.A.docContext() : this.own.calm > 0 || this.own.held ? null : this.A.kidContext(this.own); }
}
root.NobetNet = { TICK, SNAP, F, EMOTES, InputQueue, Client, packDir, unpackDir, toInput };
})(typeof window !== 'undefined' ? window : globalThis);
