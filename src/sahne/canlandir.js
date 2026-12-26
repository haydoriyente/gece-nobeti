// Canlandırma: sim durumunu poza, yüze ve ikincil harekete (kulak, kuyruk) çevirir.
import * as T from 'three';
import { KM as K } from './karakter.js';
import { GOZ, AGIZ, gozHucre, agizHucre } from './yuz.js';
import { FURN, HOMES, OLCEK, PHONE, izl, kis, kar, yum, aciFark } from './ayar.js';

const { sin, cos, abs, max, min, PI, hypot } = Math, Q = new T.Quaternion(), X = new T.Vector3();
// Yumuşatılan poz alanları
const ALAN = ['y', 'gy', 'ex', 'ez', 'ew', 'sq', 'bx', 'by', 'bz', 'kLx', 'kLz', 'kRx', 'kRz', 'oLx', 'oRx', 'oLz', 'oRz', 'lL', 'lR', 'lLz', 'lRz', 'kul', 'kuA', 'kuy', 'rX', 'rZ', 'rY', 'bakX', 'bakY', 'al', 'kiz', 'yan', 'olc', 'egim', 'dx', 'dz'];
const bos = () => { const o = {}; for (const a of ALAN) o[a] = 0; o.sq = o.olc = o.egim = 1; o.al = .8; return o; };

export class Canli {
  constructor(kar, no) {
    this.kar = kar; this.no = no; this.p = bos(); this.h = bos(); this.x = this.z = null; this.vx = this.vz = this.ax = this.az = 0; this.hiz = 0; this.faz = no * 1.3; this.yon = 0; this.kos = 0; this.kirp = 1 + no * .7; this.atis = 0; this.eskiAt = 0; this.yatak = 0; this.goz = ''; this.agiz = ''; this.yuk = 0;
    this.yL = { a: 0, v: 0, b: 0, w: 0 }; this.yR = { a: 0, v: 0, b: 0, w: 0 }; this.yK = { a: 0, v: 0, b: 0, w: 0 }; this.t0 = {};
  }
  yuz(g, a) { const u = this.kar.malz.uniforms; if (g !== this.goz) { this.goz = g; gozHucre(GOZ[g], u.uGoz.value); } if (a !== this.agiz) { this.agiz = a; agizHucre(AGIZ[a], u.uAgiz.value); } }
  // Durumun başladığı andan beri geçen süre
  sure(ad, var_, dt) { this.t0[ad] = var_ ? (this.t0[ad] ?? 0) + dt : 0; return this.t0[ad]; }
  hareket(o, dt) {
    if (this.x == null || hypot(o.x - this.x, o.y - this.z) > 90) { this.x = o.x; this.z = o.y; this.vx = this.vz = 0; }
    const d = max(dt, .004), vx = (o.x - this.x) / d, vz = (o.y - this.z) / d, ox = this.vx, oz = this.vz; this.vx = izl(this.vx, vx, 16, dt); this.vz = izl(this.vz, vz, 16, dt); this.ax = izl(this.ax, (this.vx - ox) / d, 12, dt); this.az = izl(this.az, (this.vz - oz) / d, 12, dt); this.x = o.x; this.z = o.y; this.hiz = hypot(this.vx, this.vz);
  }
  don(hedef, dt, k = 14) { const f = aciFark(this.yon, hedef); this.yon += f * (1 - Math.exp(-k * dt)); this.dH = f; }

  // --- çocuk ---
  cocuk(k, S, t, dt, derin) { // derin: doktor bakıyorsa sepetten yalnız kulaklar görünür
    const h = this.h = bos(), d = S.doc || { x: -999, y: -999, fx: 0, fy: 1 }, no = this.no, ev = HOMES[k.i], mesD = hypot(d.x - k.x, d.y - k.y), tutan = d.pick && d.pick.k === k ? 1 : d.ch && d.ch.k === k ? 2 : 0;
    const yakinEv = k.calm > 0 && !(k.zip > 0) && hypot(k.x - ev.x, k.y - ev.y) < 14; this.hareket(k, dt); let goz = 'acik', agiz = 'gulum', kos = 1, hizli = 18; const siz = this.hiz;
    // atış: bekleme süresi yukarı sıçradıysa az önce fırlatmıştır
    if ((k.throwCd || 0) > this.eskiAt + .4) this.atis = .32; this.eskiAt = k.throwCd || 0; this.atis = max(0, this.atis - dt);
    this.kirp -= dt; if (this.kirp < -.12) this.kirp = 1.6 + ((t * 37 + no * 13) % 3); const yaw = Math.atan2(k.fx || 0, k.fy ?? 1);
    this.yatak = izl(this.yatak, yakinEv ? 1 : 0, yakinEv ? 7 : 16, dt); if (this.yatak < .004) this.yatak = 0;
    const a = min(1, siz / 150); this.faz += siz * dt * (.098 - .02 * a);
    h.kul = -.10 - a * .30; h.kuy = .12 * sin(t * 2.4 + no);
    const kork = d.rage > 0 && mesD < 420 || (mesD < 130 && !tutan && !(k.calm > 0));
    // duruş: nefes, merak; doktor yakınsa ona bakar
    h.sq = 1 + .018 * sin(t * 2.6 + no * 2); h.kLz = .12 + .05 * sin(t * 2.6 + no); h.kRz = -.12 - .05 * sin(t * 2.6 + no); if (siz < 20) { h.bz = .07 * sin(t * 1.3 + no * 2.1); h.by = .22 * sin(t * .7 + no * 1.7); }
    if (mesD < 280 && !tutan) { const f = aciFark(this.yon, Math.atan2(d.x - k.x, d.y - k.y)); h.by = kis(f, -.85, .85) * .8; h.bakX = kis(f, -1, 1) * .10; }
    if (siz > 60) agiz = 'sirit'; if (kork) { goz = d.rage > 0 ? 'korku' : 'saskin'; agiz = d.rage > 0 ? 'dalga' : siz > 60 ? 'kahkaha' : 'o'; if (siz < 40) { h.kLx = -.6; h.kRx = -.6; h.ez = sin(t * 38) * .03; } }
    let don = yaw, dk = 14;
    if (k.actT > 0 && siz < 60) { const w = t * 15; h.kLx = -1.35 + sin(w) * .5; h.kRx = -1.35 - sin(w) * .5; h.kLz = -.25; h.kRz = .25; h.ex = .22 + .06 * sin(w * 2); h.y = abs(sin(w * .5)) * .05; h.bz = sin(w * .5) * .12; goz = 'cin'; agiz = 'yan'; h.kul = .15; h.kuy = .5 * sin(t * 9); kos = 0; }
    if (this.atis > 0) { const u = 1 - this.atis / .32; h.kRx = kar(-3.0, .5, yum(.05, .5, u)); h.kRz = -.3; h.ew = kar(.55, -.45, yum(.05, .5, u)); h.ex = kar(-.15, .3, u); goz = 'cin'; agiz = 'sirit'; hizli = 40; }
    if (k.dashT > 0) { h.ex = .62; h.bx = -.42; h.kLx = 1.15; h.kRx = 1.15; h.kLz = .55; h.kRz = -.55; h.kul = -.95; goz = 'kizgin'; agiz = 'sirit'; hizli = 30; }
    if (k.hizT > 0 && siz > 60 && !(k.dashT > 0)) { h.ex = .34; h.bx = -.18; h.kul = -.75; h.kLx = .6; h.kRx = .6; agiz = 'kahkaha'; }
    if (k.tired > 0 && !(k.dashT > 0)) { const w = t * 9; h.ex = .42 + .05 * sin(w); h.bx = -.10 + .08 * sin(w); h.sq = 1 + .035 * sin(w); h.kLx = -.5; h.kRx = -.5; h.kul = -.45; h.kuy = -.3; goz = 'yorgun'; agiz = 'dil'; h.al = 1.1; }
    if (k.med === 2) { h.yan = 1; goz = 'cin'; agiz = 'siskin'; h.bz = .06 * sin(t * 6); h.kRx = -2.0; h.kRz = .55; }
    const agla = k.cry > 0 && !tutan; if (agla) { const w = t * 11; h.bx = -.42 + .06 * sin(w); h.kLx = -1.9; h.kRx = -1.9; h.kLz = -.25 + .12 * sin(w); h.kRz = .25 - .12 * sin(w); h.sq = 1 + .03 * sin(w); h.kul = -.75; goz = 'aglak'; agiz = 'feryat'; h.by *= .3; h.al = 1.25; if (siz < 40) { h.y = -.10; h.lL = -1.25; h.lR = -1.25; h.lLz = .28; h.lRz = -.28; } }
    const dod = this.sure('dod', k.dodgeT > 0, dt); if (k.dodgeT > 0) { h.y = sin(min(1, dod / (dod + k.dodgeT)) * PI) * (k.ustu ? 1.15 : .75); h.kLz = 1.5; h.kRz = -1.5; h.lLz = .8; h.lRz = -.8; h.lL = -.6; h.lR = -.6; h.sq = 1.12; goz = 'mutlu'; agiz = 'kahkaha'; hizli = 40; kos = 0; }
    if (k.stun > 0 && !(k.slipT > 0) && !tutan && !(k.calm > 0)) { const w = t * 6; h.ez = sin(w) * .16; h.ex = cos(w) * .10; h.bx = cos(w + .6) * .2; h.bz = sin(w + .6) * .25; h.kLz = .5; h.kRz = -.5; h.kul = -.6; goz = 'sersem'; agiz = 'dalga'; kos = 0; }
    if (k.slipT > 0) { h.rX = -1.15; h.y = .22 + .04 * sin(t * 30); h.kLz = 1.6 + sin(t * 26) * .5; h.kRz = -1.6 + sin(t * 26) * .5; h.lL = -1.0 + sin(t * 24) * .4; h.lR = -1.0 - sin(t * 24) * .4; h.bx = .55; goz = 'saskin'; agiz = 'feryat'; hizli = 26; kos = 0; h.kul = -.7; }
    if (tutan) { // havada: ense kökünden tutulmuş yavru gibi, bize dönük debelenir
      const s = tutan === 1 ? 1 : .15, w = t * (13 + 10 * (k.wrig || 0)), g = 1 + (k.wrig || 0) * .8, fx = d.fx || 0, fz = d.fy ?? 1, m = hypot(fx, fz) || 1; h.y = .50 + .05 * sin(w * .5) * s; { let q = fx / m, w2 = fz / m; if (abs(q) < .75) { q = (q < 0 ? -1 : 1) * .75; w2 = (w2 < 0 ? -1 : 1) * .66; } h.dx = d.x + q * 41 - k.x; h.dz = d.y + w2 * 26 + 4 - k.y; } don = kis(Math.atan2(-fx, -fz) * .35, -.75, .75); dk = 9;
      h.lL = sin(w) * .9 * s * g; h.lR = -sin(w) * .9 * s * g; h.lLz = .15; h.lRz = -.15; h.kLz = .9 + sin(w + 1) * .7 * s; h.kRz = -.9 - sin(w + 2) * .7 * s; h.kLx = -.6 * s; h.kRx = -.6 * s; h.ez = sin(w * .5) * .20 * s * g; h.bz = -sin(w * .5) * .15 * s; h.kul = -.2; goz = tutan === 1 ? 'sikik' : 'acik'; agiz = tutan === 1 ? (k.wrig > .5 ? 'dis' : 'feryat') : 'o'; if (tutan === 2 && d.ch.t > d.ch.dur * .4) { goz = 'mutlu'; agiz = 'gulum'; } kos = 0; h.by = 0;
    }
    if (k.hid > 0) { h.y = (derin ? -.96 : -.72) + .03 * sin(t * 1.7) + (sin(t * .9 + no) > .93 ? .18 : 0); h.olc = .86; h.kul = .10 + .12 * max(0, sin(t * 7)) * (sin(t * 1.1) > .6 ? 1 : 0); h.by = .55 * sin(t * 1.1); h.bakX = .10 * sin(t * 1.1); goz = 'acik'; agiz = 'duz'; don = 0; kos = 0; h.kLz = h.kRz = 0; hizli = 14; h.egim = 1.5; }
    if (k.calm > 0) { // yatağa: önce koşarak, sonra zıplayıp yorgan altına
      const b = FURN[k.i], bx = b.x + b.w / 2, bz = b.y + 86, y = this.yatak, u = yum(0, 1, y); goz = y > .5 || k.zip > 0 ? 'uyku' : 'yorgun'; agiz = y > .6 ? 'uyku' : 'esne'; h.kul = -.2;
      if (y > 0) { kos = 0; hizli = 30; h.dx = (bx - k.x) * u; h.dz = (bz - k.y) * u; h.rX = -1.40 * u; h.y = .60 * u + sin(PI * u) * .9; don = 0; h.bx = .10; h.bz = .16 * (no % 2 ? 1 : -1); h.kLz = .1; h.kRz = -.1; h.sq = 1; h.egim = 0; h.by = 0; h.al = .9; if (k.kork) { goz = 'korku'; agiz = 'dalga'; h.bz += sin(t * 36) * .03; } if (u > .8 && k.calm < .9) { goz = 'yorgun'; h.bz += sin(t * 30) * .04; } }
    }
    if (goz === 'acik' && this.kirp < 0) goz = 'kirp';
    this.don(don, dt, dk); this.uygula(h, dt, hizli, a * kos, t); this.yuz(goz, agiz); this.agliyor = agla; this.yerde = !(tutan || k.hid > 0 || this.yatak > .3);
  }

  // --- doktor ---
  doktor(d, S, t, dt) {
    const h = this.h = bos(); this.hareket(d, dt); const siz = this.hiz, a = min(1, siz / 190); this.faz += siz * dt * .068; let goz = 'dAcik', agiz = 'gulum', kos = 1, hizli = 18; const w0 = t * 2.1;
    this.kirp -= dt; if (this.kirp < -.14) this.kirp = 2 + (t * 31 % 2.5);
    h.al = .7; h.sq = 1 + .012 * sin(w0); h.kRx = -.62; h.kRz = .22; h.oRx = -.72; h.kLz = .06; h.oLx = -.25; if (siz < 20) { h.bz = .05 * sin(t * .9); h.ex = .05; h.bx = .02 + .04 * sin(t * .8); }
    let don = Math.atan2(d.fx || 0, d.fy ?? 1), en = null, em = 330; const tut = d.pick ? d.pick.k : d.ch ? d.ch.k : null; if (tut) { const q = d.fx || 0; don = (q < 0 ? -1 : 1) * 1.15; } for (const k of S.kids || []) if (!(k.calm > 0) && !(k.hid > 0) && !k.gizli) { const m = hypot(k.x - d.x, k.y - d.y); if (m < em) { em = m; en = k; } }
    if (en && !d.pick && !d.ch) { const f = aciFark(this.yon, Math.atan2(en.x - d.x, en.y - d.y)); h.by = kis(f, -.75, .75) * .8; h.bakX = kis(f, -1, 1) * .08; if (em < 150 && siz > 60) agiz = 'dis'; }
    if (d.tea > 0) { goz = 'dMutlu'; agiz = 'gulum'; h.sq += .02 * sin(t * 12); }
    if (d.slow > 0 && !(d.rage > 0)) { h.bx = .30; h.ex = .16; goz = 'dKirp'; agiz = 'dalga'; h.al = 1.4; h.kLx = -.2; }
    if (d.nerve > 60 && !(d.rage > 0)) { // sinir göstergesi yüzünde: 60 gerilir, 85 patlamak üzere
      const g = kis((d.nerve - 60) / 40); h.kiz = g * .75; agiz = 'dis'; h.ez = sin(t * 26) * .025 * g; h.kul = .25 * sin(t * 24) * g; h.sq += .03 * g; if (d.nerve > 85) { goz = 'dSikik'; h.bz = sin(t * 31) * .04; h.kLx = -.45; h.kLz = .35; h.oLx = -1.0; } }
    if (d.actT > 0) { const w = t * 13; h.kLx = -1.25 + .3 * sin(w); h.oLx = -.6; h.kRx = -1.25 - .3 * sin(w); h.ex = .24; h.bx = .12; kos = 0; if (S.phone && S.phone.ring > 0 && hypot(d.x - PHONE.x, d.y - PHONE.y) < 70) { h.kLx = -2.2; h.kLz = -.5; h.oLx = -1.2; h.bz = -.22; h.ex = .02; agiz = 'konus'; } }
    { const hh = hypot(d.hx || 0, d.hy || 0), f = hh > .3 && siz > 60 ? aciFark(Math.atan2(d.hx, d.hy), Math.atan2(d.fx || 0, d.fy ?? 1)) : 0; this.savrul = abs(f); if (abs(f) > .15) { h.ez += kis(f, -1.2, 1.2) * .32; h.ex -= min(1, abs(f)) * .14; h.kLz += min(1, abs(f)) * .9; h.bz -= kis(f, -1, 1) * .18; } } // keskin dönüşte gövde geride kalır
    if (d.tray) { h.kLx = -1.20; h.kLz = .10; h.oLx = -.42; h.oLz = 0; }
    if (d.pick || d.ch) { const w = t * 9; h.kRx = -1.0; h.oRx = -.25; h.kRz = .30; h.kLx = -1.0; h.oLx = -.25; h.kLz = -.30; h.bx = .02; h.ex = -.10 + .02 * sin(w); goz = d.ch ? 'dMutlu' : 'dAcik'; agiz = d.ch && sin(t * 16) > 0 ? 'konus' : 'gulum'; kos = 0; h.bakY = .03; }
    if (d.rage > 0) { h.olc = 1.24 + .035 * sin(t * 17); h.kiz = 1; goz = 'dKizgin'; agiz = siz > 60 || sin(t * 3) > -.3 ? 'bagir' : 'dis'; h.kLx = -2.55 + .3 * sin(t * 20); h.kLz = .55; h.kRx = -1.35; h.ez = sin(t * 34) * .025; h.by = -.5 * Math.atan2(d.fx || 0, Math.max(.05, d.fy ?? 1));  h.ex = .10; h.kul = .3 * sin(t * 30); h.al = 0; }
    if (d.lungeT > 0) { h.rX = 1.12; h.y = .42; h.kLx = -2.9; h.kRx = -2.9; h.oLx = h.oRx = 0; h.kLz = .15; h.kRz = -.15; h.bx = -1.0; h.lL = .25; h.lR = -.1; agiz = 'bagir'; if (!(d.rage > 0)) goz = 'dSaskin'; hizli = 34; kos = 0; }
    if (d.stun > 0 && !(d.slipT > 0)) { const w = t * 6; h.ez = sin(w) * .12; h.ex = .08 + cos(w) * .08; h.bz = sin(w + .6) * .22; h.bx = cos(w + .6) * .16; h.kLz = .5; h.kRz = -.4; h.kRx = -.4; goz = 'dSersem'; agiz = 'dalga'; kos = 0; }
    if (d.slipT > 0) { h.rX = -1.20; h.y = .30 + .05 * sin(t * 28); h.kLx = -2.6 + sin(t * 24) * .5; h.kRx = -2.6 - sin(t * 24) * .5; h.kLz = .8; h.kRz = -.8; h.oLx = h.oRx = 0; h.lL = -.9 + sin(t * 22) * .4; h.lR = -.9 - sin(t * 22) * .4; h.bx = .5; goz = 'dSaskin'; agiz = 'feryat'; hizli = 28; kos = 0; }
    if (goz === 'dAcik' && this.kirp < 0) goz = 'dKirp';
    this.don(don, dt, 13); this.uygula(h, dt, hizli, a * kos, t, true); this.yuz(goz, agiz); this.yerde = true;
  }

  uygula(h, dt, r, kos, t, dok) {
    const p = this.p, k = this.kar, B = k.kemik, e = 1 - Math.exp(-r * dt); for (const q of ALAN) p[q] += (h[q] - p[q]) * e; this.kos = izl(this.kos, kos, 14, dt); const a = this.kos, s = sin(this.faz), c = cos(this.faz), zip = abs(s), O = dok ? .75 : 1;
    // koşu: yaylanma, öne yatma, dönüşte yana yatma
    const vir = kis((this.dH || 0) * 1.2, -.45, .45) * a, y = p.y + (zip * .17 - .03) * a * O, ex = p.ex + .24 * a * O, sq = p.sq * (1 + (zip - .55) * .13 * a);
    k.grup.position.set(this.x + p.dx, 0, this.z + p.dz); k.grup.rotation.set(0, this.yon + p.rY, 0); k.grup.scale.setScalar(OLCEK * p.olc * (dok ? .98 : 1));
    B[0].position.y = y; B[0].rotation.set(p.rX, 0, p.rZ);
    const gn = 1 / Math.sqrt(max(.5, sq)); B[1].position.y = B[1].userData.p0.y + p.gy; B[1].scale.set(gn, sq, gn); B[1].rotation.set(ex, p.ew + s * .16 * a, p.ez + c * .09 * a - vir * .5);
    // baş kameraya hafifçe kalkar: yüz yukarıdan bakınca da okunur
    const psi = aciFark(0, this.yon + p.by), on = cos(psi) * .5 + .5, al = -(dok ? .40 : .46) * (.18 + .82 * on) * p.egim, yan = -.42 * sin(psi) * p.egim * (1 - min(1, abs(p.rX)));
    B[2].rotation.set(p.bx - ex * .55 + (zip - .5) * .10 * a, p.by + yan, p.bz - c * .07 * a); Q.setFromAxisAngle(X.set(cos(this.yon), 0, sin(this.yon)), al); B[2].quaternion.premultiply(Q);
    const sw = s * 1.05 * a; if (!dok) { B[K.koL].rotation.set(p.kLx - sw * .9, 0, p.kLz + .30 * a); B[K.koR].rotation.set(p.kRx + sw * .9, 0, p.kRz - .30 * a); } else { B[K.koL].rotation.set(p.kLx - sw * .6, 0, p.kLz - .42); B[K.koR].rotation.set(p.kRx + sw * .10, 0, p.kRz + .42); B[K.onL].rotation.set(p.oLx - .35 * a, 0, p.oLz); B[K.onR].rotation.set(p.oRx, 0, p.oRz); }
    B[K.baL].rotation.set(p.lL + sw, 0, p.lLz); B[K.baR].rotation.set(p.lR - sw, 0, p.lRz); B[K.baL].position.y = B[K.baL].userData.p0.y + max(0, -c) * .07 * a; B[K.baR].position.y = B[K.baR].userData.p0.y + max(0, c) * .07 * a;
    B[K.yanak].scale.setScalar(1 + p.yan * 1.15);
    // kulak ve kuyruk: yaylı sarkaç, ivmeyi ters yöne taşır
    const co = cos(this.yon), si = sin(this.yon), av = (this.ax * si + this.az * co) / 2600, as = (this.ax * co - this.az * si) / 2600, zp = (zip - .5) * a, dv = this.dH || 0;
    const yay = (q, ha, hb, S1, D) => { const n = max(1, Math.ceil(dt / .016)), g = dt / n; for (let i = 0; i < n; i++) { q.v += ((ha - q.a) * S1 - q.v * D) * g; q.a += q.v * g; q.w += ((hb - q.b) * S1 - q.w * D) * g; q.b += q.w * g; } q.a = kis(q.a, -1.5, 1.5); q.b = kis(q.b, -1.2, 1.2); };
    const geri = p.kul - kis(av, -1, 1) * .9 - zp * .5; yay(this.yL, geri, -as * .6 - dv * .35 - p.kuA, 190, 13); yay(this.yR, geri, -as * .6 - dv * .35 + p.kuA, 160, 12); yay(this.yK, -.25 * a + kis(av, -1, 1) * .8 + zp * .6, p.kuy + dv * .7 - as * .8 + s * .35 * a, 120, 9);
    const kk = dok ? .45 : k.ch === 2 ? .12 : k.ch === 1 ? .8 : .42; B[K.kuL].rotation.set(this.yL.a * kk, 0, this.yL.b * kk); B[K.kuL2].rotation.set(this.yL.a * kk * 1.3, 0, this.yL.b * kk * 1.2); B[K.kuR].rotation.set(this.yR.a * kk, 0, this.yR.b * kk); B[K.kuR2].rotation.set(this.yR.a * kk * 1.3, 0, this.yR.b * kk * 1.2);
    const sal = .10 * sin(t * 3 + this.no * 2); B[K.ky1].rotation.set(this.yK.a * .35, this.yK.b * .45 + sal, 0); B[K.ky2].rotation.set(this.yK.a * .45, this.yK.b * .5 + sal, 0); B[K.ky3].rotation.set(this.yK.a * .55, this.yK.b * .55 + sal * 1.6, 0);
    const u = k.malz.uniforms; u.uBakis.value.set(p.bakX, p.bakY, 0, 0); u.uAl.value = p.al; u.uKizar.value = p.kiz; this.yuk = y;
  }
  kemikYer(i, v) { return v.setFromMatrixPosition(this.kar.kemik[i].matrixWorld); }
}
