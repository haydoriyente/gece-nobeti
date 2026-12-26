// İnsan benzeri oyuncu modelleri: gecikmeli görür, dalar, yanlış seçer, geç basar. Gerçek insan DEĞİLDİR, yalnız kıyas içindir.
// SIMF=/yol/sim.js verilirse o dosya ölçülür (eski sürümle karşılaştırma).
await import(process.env.SIMF || '../../public/js/sim.js');
export const { Sim, SPOTS, HOMES, dist, ONLINE, NIGHTS } = globalThis.NobetSim;
let s = 7; export const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; export const tohum = v => { s = v % 2147483646 + 1; for (let i = 0; i < 5; i++) rnd(); };
const PHONE = { x: 625, y: 262 }, TEA = { x: 787, y: 180 }, CAB = { x: 469, y: 180 };
const GEZ = [[200, 290], [620, 300], [1060, 300], [200, 530], [620, 550], [900, 660], [1180, 540], [480, 416], [900, 416], [1190, 416], [330, 416]].map(a => ({ x: a[0], y: a[1] }));
const oda = p => p.y > 350 && p.y < 480 ? 6 : (p.x < 400 ? 0 : p.x < 840 ? 1 : 2) + (p.y > 480 ? 3 : 0);

// gec: gördüğü dünyanın yaşı (sn). atis/tuzak/agla/kos: uygun anda saniyedeki basma sıklığı. dal: iki iş arası oyalanma (sn)
export const COCUK = {
  acemi: { gec: .45, kacis: 125, atis: .3, tuzak: .08, agla: .04, kos: .8, tap: 4, dal: 1.6, kurtar: .25, zincir: 0, sasir: .3 },
  orta: { gec: .28, kacis: 160, atis: .8, tuzak: .25, agla: .1, kos: 2.5, tap: 5.5, dal: .6, kurtar: .6, zincir: .4, sasir: .1 },
  usta: { gec: .15, kacis: 185, atis: 3, tuzak: .9, agla: .3, kos: 9, tap: 7.5, dal: .15, kurtar: 1, zincir: 1, sasir: 0 },
};
export const DOKTOR = {
  acemi: { dogru: .55, secim: 2.4, gec: .4, atil: .8, menzil: 130, dal: 1.3, onle: 0, is: .8, cay: .3 },
  orta: { dogru: .8, secim: 1.5, gec: .25, atil: 2, menzil: 120, dal: .45, onle: .5, is: 1, cay: .7 },
  usta: { dogru: .95, secim: .9, gec: .12, atil: 5, menzil: 150, dal: .1, onle: 1, is: 1, cay: 1 },
};
class Gecik { // eski görüntü: insanın tepki süresi
  constructor(sn) { this.sn = sn; this.q = []; } gor(o, dt) { this.q.push(o); return this.q.length > Math.round(this.sn / dt) ? this.q.shift() : this.q[0]; }
}

export class Cocuk {
  constructor(kim, p) { this.kim = kim; this.p = p; this.g = new Gecik(p.gec); this.t = 0; this.tap = 0; this.dal = 0; }
  adim(S, dt) {
    const k = S.who(this.kim), p = this.p, D = S.doc, d = this.g.gor({ x: D.x, y: D.y, rage: D.rage, hurt: D.hurt, el: D.pick || D.ch, lunge: D.lungeT > 0 }, dt), i = { mx: 0, my: 0, pick: null }; this.t -= dt; this.dal -= dt;
    if (k.calm > 0) { this.mod = null; this.dal = p.gec; return i; }
    if (k.held) { this.tap += dt * p.tap; if (this.tap >= 1) { this.tap -= 1; i.tap = true; } return i; }
    const dd = dist(k, d), ola = h => rnd() < dt * h, git = h => { const m = S.steer(k, h); i.mx = m.mx; i.my = m.my; };
    if (p.dur) return i; // hiçbir şey yapmayan
    if (k.throwCd <= 0 && dd < 290 && !(d.hurt > 0) && !(d.rage > 0) && ola(p.atis * (d.el ? 3 : 1))) i.throw = true;
    if (k.cryCd <= 0 && !k.cry && dd > 240 && ola(p.agla)) i.cry = true;
    if (dd < 260 && dd > 70 && S.canTrap(k) && ola(p.tuzak)) i.trap = true;
    if (!d.el && dd < (d.rage > 0 ? p.kacis * 1.9 : p.kacis) && !(k.grace > .5)) { // kaç
      if (this.mod !== 'kac' || this.t <= 0 || dist(k, this.h) < 30) {
        const skor = q => { const x = q.x - k.x, y = q.y - k.y, m = Math.hypot(x, y) || 1; return dist(q, d) - m * .4 - (x * (d.x - k.x) + y * (d.y - k.y)) / m / (dd || 1) * 260 + rnd() * p.sasir * 500; };
        this.h = GEZ.map(q => [skor(q), q]).sort((a, b) => b[0] - a[0])[0][1]; this.mod = 'kac'; this.t = .8;
      }
      git(this.h); if (k.dashCd <= 0 && dd < 105 && ola(p.kos)) i.dash = true; return i;
    }
    if (this.dal > 0) { if (this.mod === 'gez') git(this.h); return i; }
    if (D.pick && D.pick.k !== k && k.throwCd <= .3 && dd < 650 && rnd() < p.kurtar) { if (dd > 200) git(d); return i; }
    if (p.kac) return i; // yalnız kaçan
    if (this.mod !== 'is' || this.t <= 0 || !this.s || this.s.on) {
      if (this.mod === 'is' && this.s && this.s.on) { this.mod = 'gez'; this.h = GEZ[rnd() * GEZ.length | 0]; this.dal = p.dal * (.5 + rnd()); return i; }
      const z = S.zincir, birlik = z && z.t > 1 && !z.l.includes(k.id) && rnd() < p.zincir ? z : null, wait = S.spots.find(q => q.two && !q.on && q.cd <= 0 && q.who === 1 && dist(q, k) < 420);
      const L = S.spots.filter(q => !q.on && q.cd <= 0 && !q.two && dist(q, d) > 190 && (!birlik || !birlik.l.includes(oda(q)))).sort((a, b) => dist(a, k) - dist(b, k));
      this.mod = 'is'; this.t = 6; this.s = wait && rnd() < p.kurtar ? wait : L[Math.floor(rnd() * Math.min(p.sasir > .2 ? 4 : 2, L.length))]; if (!this.s) { this.mod = 'gez'; this.h = GEZ[rnd() * GEZ.length | 0]; this.dal = .5; return i; }
    }
    if (dist(this.s, k) < 45) i.act = true; else git(this.s); return i;
  }
}

export class Doktor {
  constructor(p) { this.p = p; this.pt = 0; this.dal = 0; this.re = 0; this.g = new Gecik(p.gec); this.son = {}; }
  adim(S, dt) {
    const d = S.doc, p = this.p; this.dal -= dt; this.re -= dt;
    const K = this.g.gor(S.kids.map(k => ({ k, id: k.id, x: k.gizli ? null : k.x, y: k.y, fx: k.fx * k.v, fy: k.fy * k.v, calm: k.calm, grace: k.grace, hid: k.hid, ces: k.cesaret || 0, cry: k.cry, med: k.med })), dt);
    if (d.pick) { this.dal = p.dal; this.j = null; this.pt += dt; if (this.pt < p.secim) return {}; this.pt = 0; const o = d.pick.opts.filter(x => !d.pick.bad.includes(x)), c = rnd() < p.dogru ? d.pick.k.need : o[rnd() * o.length | 0]; return { pick: d.pick.opts.indexOf(c) }; }
    this.pt = 0; if (d.ch) return {}; if (this.dal > 0 && !(d.rage > 0)) return {};
    for (const q of K) if (q.x != null) this.son[q.id] = { x: q.x, y: q.y, t: S.t };
    const mad = d.rage > 0, uz = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    if (this.re <= 0 || !this.j) {
      this.re = .35 + p.gec; const J = [];
      for (const q of K) {
        const gor = q.x != null, yer = gor ? q : this.son[q.id]; if (q.calm > 0 || q.grace > .8 || !yer || !gor && S.t - yer.t > 2.5) continue;
        if (q.med === 2 && !mad) J.push({ p: yer, id: q.id, w: 400, act: 76, av: 1 }); else if (q.med === 1 && d.tray && !mad) J.push({ p: yer, id: q.id, w: 330, act: 76, av: 1 });
        else if (!(q.hid > 0 && uz(yer, d) > 200) && !p.tamirci) J.push({ p: yer, id: q.id, w: 250 + (q.cry > 0 ? 40 : 0) + q.ces * 45 * p.onle, av: 1 });
      }
      if (!mad) {
        if (!p.avci) for (const q of S.spots) if (q.on) J.push({ p: q, id: q.id, w: 320 * p.is + (S.zincir && S.zincir.n > 1 && S.zincir.son === q ? 80 * p.onle : 0), act: 40 });
        if (S.phone.ring > 0) J.push({ p: PHONE, id: 'ph', w: 200, act: 40 }); if (S.tea.ready && rnd() < p.cay) J.push({ p: TEA, id: 'tea', w: 300, act: 40 }); if (S.med.on && !d.tray) J.push({ p: CAB, id: 'cab', w: 330, act: 40 });
        for (const q of S.traps) if (uz(q, d) < 120) J.push({ p: q, id: 't' + q.id, w: 190, act: 55 });
      }
      const B = p.bekci; for (const j of J) j.s = j.w - uz(j.p, d) + (this.j && this.j.id === j.id ? 60 : 0) - (B && uz(j.p, B) > B.r ? 1e4 : 0); J.sort((a, b) => b.s - a.s); this.j = J[0] && J[0].s > -5e3 ? J[0] : null;
      if (B && !this.j) return uz(d, B) > 16 ? S.steer(d, B) : {};
    }
    const j = this.j; if (!j) return {}; let h = j.p; const q0 = j.av && K.find(q => q.id === j.id); if (q0 && q0.x != null) h = q0; const q = uz(h, d);
    if (j.act && q < j.act) { if (!S.docContext()) this.j = null; return { act: true }; }
    const ileri = Math.min(60, q * .3) * p.onle, m = S.steer(d, j.av && h.fx != null ? { x: h.x + h.fx * ileri, y: h.y + h.fy * ileri } : h);
    if (j.av && h.x != null && q < p.menzil && q > 40 && d.lungeCd <= 0 && rnd() < dt * p.atil) m.dash = true; return m;
  }
}
// Bir maç. C: 4 çocuk modeli (null = bot), D: doktor modeli (null = bot, skill/idle ile)
export function mac({ night = 0, seed = 1, C, D, chs = [0, 1, 2, 3], her, cfg }) {
  const S = Sim.online({ night, seed, doc: { human: !!D, name: 'Doktor' }, kids: chs.map((ch, n) => ({ ch, human: !!C[n], name: 'K' + n })) }); if (cfg) S.cfg = { ...S.cfg, ...cfg }; tohum(seed * 13 + 1);
  const I = C.map((p, n) => p && new Cocuk('k' + n, p)), dr = D && new Doktor(D);
  return oyna(S, () => { const inp = {}; if (dr) inp.doc = dr.adim(S, 1 / 30); I.forEach((x, n) => { if (x) inp['k' + n] = x.adim(S, 1 / 30); }); return inp; }, her);
}
// Tek kişilik gece: rol 'doc' | 'kid'
export function tek({ night = 0, seed = 1, rol = 'doc', P, ch = 0, her }) { const S = new Sim(night, rol, seed, { ch }); tohum(seed * 13 + 1); const x = rol === 'doc' ? new Doktor(P) : new Cocuk('k0', P); return oyna(S, () => x.adim(S, 1 / 30), her); }
function oyna(S, girdi, her) { let g = 0; while (!S.over && g++ < 30 * 900) { const G = girdi(); if (G.doc && S.online && S.doc.human) { const t = S.docTarget(); if (t) G.doc = { ...G.doc, tut: S.kids.indexOf(t) }; } S.step(1 / 30, G); if (her) her(S); S.clearEvents(); } return S; }
