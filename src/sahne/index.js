// MANIGHT 3B sahne. Dış arayüz docs/MIMARI.md bölüm 8'deki `Sahne`dir: S'yi okur, değiştirmez; yazı çizmez.
import * as T from 'three';
import { FURN, HAR, FENER, izl, kis, kar, yum } from './ayar.js';
import { ORT, servisMalz } from './golge.js';
import { IsikAlani, Huzme, dipDoku } from './isik.js';
import { servisKur, DIKLER, LAMBA, SAAT, GECE, PENCERE, YORGAN } from './servis.js';
import { Yigin } from './geo.js';
import { yaramazlikKur, SICAK } from './yaramazlik.js';
import { Karakter, KM, FENER_UC, ac as karAc } from './karakter.js';
const KAR = (document.currentScript ? document.currentScript.src : 'js/sahne.js').replace('sahne.js', 'kar.bin');
import { yuzDoku } from './yuz.js';
import { Canli } from './canlandir.js';
import { Efekt } from './efekt.js';
import { Esya } from './esya.js';
import { olay } from './olay.js';

const V = new T.Vector3(), V2 = new T.Vector3(), KIZIL = new T.Color('#ff3a26'), KARA = new T.Color('#8e90a2'), SAFAK = new T.Color('#c99a86'), { sin, cos, hypot, max, min, PI } = Math;
let BOS = { ust: 48, alt: 0, sol: 0, sag: 0 }, R = null, cv = null, D = null, W = 1, H = 1, DPR = 1, kalite = 3, kayip = false, sonMs = 0; const olc = { t: 0, n: 0, isin: 2, ilk: 0, ilkKalite: 3, bitti: false };
const KAL = [{ dpr: 1, golge: 512 }, { dpr: 1.35, golge: 768 }, { dpr: 1.75, golge: 1024 }, { dpr: 2, golge: 1024 }];
const KIM = [37, 71, 103, 139, 173, 211]; // ölçüm kimlikleri: kenar yumuşatması birbirine karışmaz
const EGIM = 53 * PI / 180, FOV = 24, TEST = {};

function kur() {
  R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', stencil: false }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.info.autoReset = false;
  const s = new T.Scene(), kam = new T.PerspectiveCamera(FOV, 2, 150, 4200); D = { s, kam, bx: 640, bz: 400, gen: 990, hazir: false, kar: [], can: [], sars: 0, karan: 0, simsek: 0, kiz: 0, t: 0, dok: null };
  // tek gölge ışığı: ay. Harita bütün servisi kaplar, titremez.
  const ay = D.ay = new T.DirectionalLight('#fff', 1), y = ORT.uAyYon.value; ay.position.set(640 + y.x * 900, y.y * 900, 400 + y.z * 900); ay.target.position.set(640, 0, 400); ay.castShadow = true; { // gölge kamerası servisi tam sarsın
    const m = new T.Matrix4().lookAt(ay.position, ay.target.position, V.set(0, 1, 0)).setPosition(ay.position).invert(), b = new T.Box3(); for (const a of [14, 1266]) for (const c of [-20, 104]) for (const e of [88, 710]) b.expandByPoint(V.set(a, c, e).applyMatrix4(m)); Object.assign(ay.shadow.camera, { left: b.min.x, right: b.max.x, bottom: b.min.y, top: b.max.y, near: -b.max.z - 10, far: -b.min.z + 10 });
  } ay.shadow.bias = -.0012; ay.shadow.normalBias = 1.6; ay.shadow.mapSize.set(1024, 1024); s.add(ay, ay.target);
  const isik = D.isik = new IsikAlani(R); D.lamba = isik.ekle('lamba', LAMBA.x + 4, LAMBA.z + 26, 330, '#ffb566', .8); D.gece = GECE.map(([x, z], i) => isik.ekle('gece' + i, x, z + 22, 190, '#86aefc', .30));
  D.kapi = isik.ekle('kapi', 1240, 415, 170, '#ffc078', .55); D.servis = new T.Mesh(servisKur(), servisMalz()); D.servis.castShadow = D.servis.receiveShadow = true; D.servis.frustumCulled = false; s.add(D.servis); D.servis.material.uniforms.uEsya.value = 0; { const g = D.servis.geometry, u = g.userData; D.servis.onBeforeShadow = () => g.setDrawRange(u.ince, u.kaba); D.servis.onAfterShadow = () => g.setDrawRange(0, u.ince); }
  D.saat = [[11.5, 1.5], [7.5, 2.4]].map(([b, w]) => { const y = new Yigin(); y.kutu(0, -1.5, 0, w, b, 1, { c: '#3a3148', b: .3 }); const m = new T.Mesh(y.bitir(), D.servis.material); m.position.set(SAAT.x, SAAT.y, 112); s.add(m); return m; }); // yelkovan, akrep: nöbetin saatini gösterir
  D.yar = yaramazlikKur(s, isik); isik.kur(); ORT.tIsik.value = isik.hedef.texture; ORT.tDip.value = dipDoku(DIKLER, PENCERE);
  D.huz = new Huzme(s); D.ef = new Efekt(s); D.es = new Esya(s); D.yuz = yuzDoku(1); kaliteAyar(kalite);
}
function karakter(i) {
  if (!D.kar[i]) { const k = D.kar[i] = new Karakter(i, D.yuz); D.can[i] = new Canli(k, i); k.grup.visible = false; D.s.add(k.grup); if (i === 5) { D.es.tepsi.visible = false; D.es.tepsi.scale.setScalar(37); D.s.add(D.es.tepsi); } }
  return D.kar[i];
}
function kaliteAyar(n) { kalite = kis(n, 0, 3); if (!R) return; const g = D.ay.shadow, b = KAL[kalite].golge; if (g.mapSize.x !== b) { g.mapSize.set(b, b); if (g.map) { g.map.dispose(); g.map = null; } } boyutla(); }
function boyutla() { if (!R) return; R.setPixelRatio(min(DPR, KAL[kalite].dpr)); R.setSize(W, H, false); D.kam.aspect = W / H; D.kam.updateProjectionMatrix(); ORT.uEkr.value.set(R.domElement.width, R.domElement.height); }
// Kare süresi uzarsa kalite düşer. En alta inmek hiç hızlandırmadıysa sınır ekranındır (düşük güç modu 30 kare): ilk kaliteye dönülür.
function otomatik(dt) {
  if (TEST.kilit || olc.bitti || !(dt > 0) || dt > .5) return; olc.t += dt; olc.n++; if (olc.t < 2 || olc.n < 8) return;
  const ort = olc.t / olc.n; olc.t = olc.n = 0; if (olc.isin > 0) { olc.isin--; return; } // ilk saniyeler ısınma sayılır
  if (olc.ilk && kalite === 0 && ort > olc.ilk * .9 && ort < .036) { olc.bitti = true; kaliteAyar(olc.ilkKalite); return; }
  if (ort > .0225 && kalite > 0) { if (!olc.ilk) { olc.ilk = ort; olc.ilkKalite = kalite; } kaliteAyar(kalite - 1); }
}

// Kamera: dönüş yok. Oyuncuyu yumuşak izler, servisin kenarında durur.
function kamera(S, o, dt) {
  const vit = o.mod === 'vitrin', en = W / H, eg = vit ? EGIM - .10 : EGIM, gen = vit ? kis(560 * en * sin(eg), 340, 1040) : min(1060, 760 * sin(EGIM) * en); // görünen genişlik (sim birimi)
  let hx = 640, hz = 400; const iz = o.izle || (vit ? (S.doc && !S.doc.gizli ? S.doc : null) : S.doc);
  if (vit) { const t = D.t * .07; hx = 640 + sin(t) * 250; hz = 400 + sin(t * 1.7) * 60; if (o.izle) { hx = iz.x; hz = iz.y; } else if (iz) { hx = kar(hx, iz.x, .5); hz = kar(hz, iz.y, .4); } } else if (iz) { hx = iz.x; hz = iz.y; }
  D.gen = D.mod === o.mod ? izl(D.gen, o.gen || gen, 3, dt) : o.gen || gen; const g2 = D.gen / 2;
  const m = D.gen / (2 * Math.tan(FOV * PI / 360) * en), odak = H / (2 * Math.tan(FOV * PI / 360)), zem = y => { const u = (y - H / 2) / odak; return u * m / (sin(eg) + u * cos(eg)); }; // ekran satırı -> hedefe göre zemin z'si
  if (!vit) { const x0 = 24 + g2, x1 = 1256 - g2, a = 52 - zem(BOS.ust), b = 708 - zem(H - BOS.alt); hz += zem(H / 2 - (BOS.ust - BOS.alt) / 2); hx = 640 + (hx - 640) * .95; hx = x0 < x1 ? kis(hx, x0, x1) : 640; hz = a < b ? kis(hz, a, b) : a + (b - a) * .35;
    if (iz) { const olc = (m - (iz.y - hz) * cos(eg)) / odak, X = W / 2 + (iz.x - hx) / olc, k = kis((iz.y - 390) / 110); hx += (max(0, X - (W - BOS.sag - 34)) * (BOS.sag > 0) - max(0, BOS.sol + 34 - X) * (BOS.sol > 0)) * olc * k; } // köşedeki oyuncu tuşların altına girecekse yalnız gerektiği kadar kay
  } else if (!o.izle) { const q = min(g2, 600) * .8; hx = kis(hx, 30 + q, 1250 - q); hz = kis(hz, 260, 560); }
  if (D.mod !== o.mod) { D.bx = hx; D.bz = hz; D.mod = o.mod; } else { const k = o.sade ? 9 : 4.6; D.bx = izl(D.bx, hx, k, dt); D.bz = izl(D.bz, hz, k, dt); }
  const s = o.sade ? 0 : max(o.sars || 0, D.sars), sx = s ? sin(D.t * 71) * s * 9 : 0, sz = s ? sin(D.t * 57 + 1) * s * 7 : 0; D.sars = max(0, D.sars - dt * 1.8);
  D.kam.position.set(D.bx + sx, m * sin(eg), D.bz + sz + m * cos(eg)); D.kam.lookAt(D.bx + sx, 0, D.bz + sz); D.kam.updateMatrixWorld();
}
function ortam(S, dt) { // S.dark: elektrik kesik (0-1)
  D.karan = izl(D.karan, kis(+S.dark || 0), 14, dt); D.safak = izl(D.safak || 0, S.perde === 3 ? 1 : 0, .45, dt); ORT.uSafak.value = D.safak; const k = D.karan, a = 1 - k; D.simsek = max(0, D.simsek - dt * 2.4); const f = max(D.simsek, S.flash > 0 ? S.flash * .8 : 0) ** 2; D.kiz = izl(D.kiz, S.doc && S.doc.rage > 0 ? 1 : 0, 5, dt);
  ORT.uGok.value.set('#8b95c4').lerp(KARA, k * .55).lerp(SAFAK, D.safak * .35).multiplyScalar(kar(.84, .14, k) + f * 1.6); ORT.uYer.value.set('#554e62').multiplyScalar(kar(.95, .16, k) + f * .8); ORT.uAy.value.set('#cfd8f6').multiplyScalar(kar(.86, .10, k) + f * 1.5); ORT.uKar.value = k; ORT.uVin.value = kar(.34, .66, k);
  ORT.uFener.value.set('#ffe3b0').lerp(KIZIL, D.kiz * .85); D.lamba.guc = .85 * a; D.kapi.guc = .55 + 1.3 * kis(((S.chaos || 0) - 55) / 40) * (.8 + .2 * sin(D.t * 5)); D.servis.material.uniforms.uIsima.value = 1 - k * .96; for (const g of D.gece) g.guc = .20 * (1 - k * .85);
}
const yildizlar = (c, t) => { c.kemikYer(KM.bas, V); for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.094; D.ef.yildiz.koy(V.x + cos(a) * 25, V.y + 49 + sin(a * 2) * 3, V.z + sin(a) * 15, 6.5, '#ffe07a', -.6, 0, a); } };
const toz = (c, n, dt, x, z) => { if (!n || !(dt > 0)) return; c.toz = (c.toz || 0) + dt * n; while (c.toz > 1) { c.toz--; D.ef.at({ x: x + (Math.random() - .5) * 18, y: 4, z: z + (Math.random() - .5) * 12, vx: -c.vx * .15, vz: -c.vz * .15, vy: 18, g: -10, s: 5.4, om: .42, c: '#7d84a6', buyu: 1 }); } };

function kisiler(S, o, dt) {
  const t = D.t, ef = D.ef, gor = new Set(), fen = [];
  for (const k of S.kids || []) {
    const i = k.i; karakter(i); if (k.gizli && o.role === 'doc') { D.can[i].x = null; D.can[i].sol = 0; continue; } gor.add(i); const c = D.can[i], g = D.kar[i].grup, u = c.kar.malz.uniforms; c.cocuk(k, S, t, dt, o.role === 'doc'); g.visible = true; g.updateMatrixWorld(true); const x = g.position.x, z = g.position.z; c.sol = min(1, (c.sol ?? 1) + dt * 7); u.uSol.value = c.sol; u.uKimlikR.value.set(KIM[i] / 255, 0, 0);
    if (c.yatak > .35) { // yorgan altı ve uyku balonu
      const b = FURN[i], q = yum(.35, .95, c.yatak), n = sin(t * 1.9 + i) * .5 + .5; D.es.yorgan.koy(b.x + b.w / 2, 29 + n * 1.6, b.y + 63, [q, q * (1 + n * .10), q], YORGAN[i]);
      if (c.yatak > .9 && k.calm > .8) { V.set(.03, .20, .60).applyMatrix4(c.kar.kemik[KM.bas].matrixWorld); const s = (t * .42 + i * .3) % 1, r = s < .9 ? 1 + 4.6 * yum(0, .9, s) : 5.6 * (1 - (s - .9) * 10); if (r > .4) ef.top.koy(V.x + r * .7, V.y + r * .7, V.z + r * .2, r, '#cfeaff'); // burundan şişen uyku balonu
      }
    }
    const sp = c.sure('sep', k.hid > 0, dt); if (k.hid > 0) { const s = yum(0, .22, sp), b = 1 + .25 * sin(min(1, sp * 3) * PI); D.es.sepet.koy(k.x, 0, k.y, [1.28 * s * b, 1.22 * s / b, 1.28 * s * b], null, 0, i, sin(t * 7) * .02 * (sin(t * 1.1) > .6 ? 1 : 0)); ef.golge.koy(k.x, 1.5, k.y + 3, 74, 58, 0, '#0a0c20', .7); }
    else if (c.yerde) { const s = 1 - min(.5, max(0, c.yuk) * .55); ef.golge.koy(x, 1.5, z + 2, 62 * s, 48 * s, 0, '#080a1c', .78 * s); fen.push({ x, y: z, r: 13 }); } else if (c.yatak < .3) ef.golge.koy(x, 1.5, z + 2, 48, 36, 0, '#080a1c', .5);
    if (c.agliyor && dt > 0) { c.kemikYer(KM.bas, V); c.dam = (c.dam || 0) + dt * (o.sade ? 10 : 26); const co = cos(c.yon), si = sin(c.yon); while (c.dam > 1) { c.dam--; for (const e of [-1, 1]) { const q = 70 + Math.random() * 26; ef.at({ x: V.x + co * e * 13 + si * 16, y: V.y + 22, z: V.z - si * e * 13 + co * 16, vx: co * e * q + si * 22, vy: 92 + Math.random() * 20, vz: -si * e * q + co * 22, g: 330, k: .2, om: .62, s: 3.6 + Math.random() * 1.6, c: '#7fd0ff' }); } } }
    if ((k.stun > 0 && !k.held && !(k.calm > 0)) || k.slipT > 0) yildizlar(c, t);
    if (k.tired > 0 && !(k.dashT > 0) && dt > 0 && Math.random() < dt * 7) { c.kemikYer(KM.bas, V); ef.at({ x: V.x + (Math.random() - .5) * 30, y: V.y + 34, z: V.z, vx: (Math.random() - .5) * 60, vy: 40, g: 200, om: .5, s: 3, c: '#a9dcff', k: 1 }); }
    if (!(k.hid > 0) && !(k.calm > 0)) toz(c, k.dashT > 0 || k.dodgeT > 0 ? 34 : k.hizT > 0 ? 20 : c.hiz > 170 ? 7 : 0, dt, x, z);
  }
  const d = S.doc && !S.doc.gizli ? S.doc : null; D.dok = d;
  if (d) {
    karakter(5); gor.add(5); const c = D.can[5], g = D.kar[5].grup, co = cos(c.yon), si = sin(c.yon); c.doktor(d, S, t, dt); g.visible = true; g.updateMatrixWorld(true); const x = g.position.x, z = g.position.z; ef.golge.koy(x, 1.5, z + 2, 74, 56, 0, '#080a1c', .8); D.es.tepsi.visible = !!d.tray; if (d.tray) { V.set(.13, -.36, .20).applyMatrix4(D.kar[5].kemik[KM.onL].matrixWorld); D.es.tepsi.position.copy(V); D.es.tepsi.rotation.set(0, c.yon, sin(t * 9) * .04); } c.kar.malz.uniforms.uKimlikR.value.set(KIM[5] / 255, 0, 0);
    // fener: ışık alanındaki koni + ucunda hale
    const duz = !(d.slipT > 0 || d.stun > 0); D.fyon = D.fyon ?? c.yon; let f = (c.yon - D.fyon) % (2 * PI); if (f > PI) f -= 2 * PI; if (f < -PI) f += 2 * PI; D.fyon += f * (1 - Math.exp(-(duz ? 22 : 4) * dt)); const yon = PI / 2 - D.fyon - (duz ? 0 : sin(t * 9) * .5), tit = (1 - .05 * sin(t * 23) * sin(t * 7)) * (D.karan > .3 && sin(t * 3.1) > .985 ? .5 : 1);
    D.isik.fenerKur(x, z, yon, FENER.r, FENER.aci, FENER.yakin, (kar(.85, 2.3, D.karan) + D.kiz * .45) * tit, kar(.10, .24, D.karan), fen); V.set(...FENER_UC).applyMatrix4(D.kar[5].kemik[KM.onR].matrixWorld); const el = d.pick || d.ch; if (!el) ef.hale.koy(V.x, V.y, V.z, 30 + 14 * D.karan, 30 + 14 * D.karan, 0, D.kiz > .5 ? '#ff5a3a' : '#ffe9bd', .85);
    D.huz.kur(V, x, z, yon, FENER.aci, FENER.r * .92, el ? 0 : (kar(.16, .40, D.karan) + D.kiz * .10) * tit, ORT.uFener.value);
    const gergin = d.rage > 0 ? 1 : kis(((d.nerve || 0) - 60) / 40) * .75; if (gergin > 0 && dt > 0) { c.buh = (c.buh || 0) + dt * (d.rage > 0 ? 34 : 1.5 + 5 * gergin); while (c.buh > 1) { c.buh--; c.kemikYer(KM.bas, V); const e = Math.random() < .5 ? -1 : 1; ef.at(d.rage > 0 ? { x: V.x + e * 25, y: V.y + 12, z: V.z + 6, vx: e * (230 + Math.random() * 90), vy: 50 + Math.random() * 45, vz: 10, g: -30, k: 3, s: 4.5 + Math.random() * 3.5, om: .5, c: '#f7f4ff', buyu: 1 } : { x: V.x + co * e * 18, y: V.y + 16, z: V.z - si * e * 18, vx: co * e * 105 * gergin, vz: -si * e * 105 * gergin, vy: 34, g: -30, k: 3, s: 2.6 + 2 * gergin, om: .42, c: '#f4f0ff', buyu: 1 }); } }
    ofkeAlev(c, d, x, z, t, dt);
    if (d.stun > 0 || d.slipT > 0) yildizlar(c, t); toz(c, d.lungeT > 0 ? 40 : c.savrul > .5 ? 22 : d.rage > 0 ? 16 : d.tea > 0 ? 10 : 0, dt, x, z);
  } else { D.isik.renk[0].set(0, 0, 0, 0); D.huz.ag.visible = false; D.es.tepsi.visible = false; }
  for (let i = 0; i < 6; i++) if (D.kar[i] && !gor.has(i)) { D.kar[i].grup.visible = false; D.can[i].x = null; }
}
// Öfke: başından alev çıkar, bastığı yer kısa süre yanar
const ALEV = [['#ff2f0e', 1, 0], ['#ff8a12', .68, 5], ['#ffe06a', .38, 9]];
function ofkeAlev(c, d, x, z, t, dt) {
  const ef = D.ef, a = c.alev = izl(c.alev || 0, d.rage > 0 ? 1 : 0, d.rage > 0 ? 9 : 5, dt); c.iz = (c.iz || []).filter(q => (q.t += dt) < .75);
  if (d.rage > 0 && dt > 0 && Math.hypot(x - (c.izx ?? 1e9), z - (c.izz ?? 1e9)) > 26) { c.izx = x; c.izz = z; c.iz.push({ x, z, t: 0, n: Math.random() * 9 }); }
  for (const q of c.iz) { const g = Math.min(1, q.t * 9) * (1 - q.t / .75), b = 1 + .25 * sin(t * 23 + q.n); for (const [r, k, on] of ALEV) ef.alev.koy(q.x, 1, q.z + on * .35, [19 * k * g, 34 * k * g * b, 19 * k * g], r, 0, 0, .12 * sin(t * 17 + q.n)); }
  if (a < .03) return; c.kemikYer(KM.bas, V); const bx = V.x, by = V.y, bz = V.z, n = 9, z0 = d.lungeT > 0 ? .75 : 1;
  // diller tepede ve arkada durur: kızgın yüz hep açıkta. İç katmanlar kameraya doğru öne alınır ki sarı çekirdek görünsün
  for (let i = 0; i < n; i++) { const u = i ? PI + (i - 1) / (n - 2) * PI : 0, r = i ? 20 : 0, f = .80 + .20 * sin(t * (15 + i * 1.7) + i * 2.4) + .13 * sin(t * 31 + i), boy = (i ? 40 : 66) * f * a * z0, en = (i ? 23 : 31) * a; for (const [renk, k, on] of ALEV) ef.alev.koy(bx + Math.cos(u) * r, by + (i ? 22 : 34) + on * .55 - (1 - k) * 2, bz + Math.sin(u) * r * .7 - 3 + on * 1.5, [en * k, boy * (k * .8 + .12), en * k], renk, 0, 0, -Math.cos(u) * (i ? .55 : 0) + .12 * sin(t * 13 + i)); }
  ef.hale.koy(bx, by + 34, bz, 170 * a, 170 * a, 0, '#ff4a12', .34 + .12 * sin(t * 19)); ef.hale.koy(x, 6, z, 230 * a, 170 * a, 0, '#ff3a10', .34);
  if (Math.random() < dt * 26) ef.at({ x: bx + (Math.random() - .5) * 36, y: by + 50, z: bz, vx: (Math.random() - .5) * 60, vy: 90 + Math.random() * 60, g: 20, k: 1, s: 1.8, om: .6, c: Math.random() < .5 ? '#ffb52e' : '#ff5a1a' }); // kıvılcım
}
// Basılacak yerler: rolüne göre ince yer halkası
function yerler(S, o) {
  if (o.mod === 'vitrin' || !o.role) return; const ben = o.role === 'doc' ? S.doc : (S.kids || [])[S.mi || 0], t = D.t; if (!ben) return; const mesgul = ben.calm > 0 || ben.held || ben.pick || ben.rage > 0;
  const koy = (s, r, c, gc) => { const yk = 1 - yum(60, 260, hypot(ben.x - s.x, ben.y - s.y)); D.ef.halka.koy(s.x, 1.7, s.y, r * 2, r * 1.7, 0, c, (mesgul ? .12 : .30 + .55 * yk) * gc * (.88 + .12 * sin(t * 4)), [.86, 0, 12, t * .12]); };
  for (const s of S.spots || []) if (o.role === 'doc') { if (s.on) { const son = S.zincir && S.zincir.n > 1 && S.zincir.son === s; koy(s, son ? 33 + 3 * sin(t * 7) : 29, son ? '#fff3cf' : '#ffd9a0', son ? 1.6 : 1); } } else if (!s.on && !(s.cd > 0)) koy(s, 26, SICAK[s.id] || '#ffc56b', .9);
}
function haleler(S) {
  const sa = 8 * kis(S.t / (S.cfg && S.cfg.dur || 100)) || 0; D.saat[0].rotation.z = -(sa % 1) * 2 * PI; D.saat[1].rotation.z = -sa / 12 * 2 * PI;
  const ef = D.ef, a = 1 - D.karan, L = D.yar.L; if (a > .1) { ef.hale.koy(LAMBA.x, LAMBA.y - 2, LAMBA.z, 96, 96, 0, '#ffb45a', .55 * a); for (const [x, z] of GECE) ef.hale.koy(x, 27, z + 4, 46, 46, 0, '#7fa8ff', .5 * a); }
  for (const [x] of PENCERE) ef.hale.koy(x, 66, 114, 120, 90, 0, D.safak > .5 ? '#ff9a58' : '#5f83e8', (.20 + .16 * D.safak) * (1 - D.karan * .4) * Math.abs(D.safak * 2 - 1) ** .5);
  for (const [id, x, y, z, r] of [['zil', 354, 64, 122, 90], ['tv', 770, 42, 540, 150], ['kale', 630, 40, 660, 190], ['duvar', 902, 60, 116, 180], ['telefon', 617, 42, 226, 80], ['kasik', 1050, 50, 604, 170]]) if (L[id] && L[id].ac > .02) ef.hale.koy(x, y, z, r, r, 0, SICAK[id], .34 * L[id].ac * (id === 'telefon' ? L[id].l.guc : 1));
}

window.Sahne = {
  baslat(canvas) {
    if (R && cv === canvas) return true; if (R) { R.dispose(); R = null; D = null; }
    try { cv = canvas; if (!cv._mn) { cv._mn = 1; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); kayip = true; }); cv.addEventListener('webglcontextrestored', () => { kayip = false; }); } kur(); return true; } catch (e) { console.warn('Sahne açılamadı:', e && e.message); R = null; D = null; return false; }
  },
  boyut(w, h, dpr, bos) { W = max(1, w); H = max(1, h); DPR = dpr || 1; if (bos) BOS = { ust: 48, alt: 0, sol: 0, sag: 0, ...bos }; boyutla(); }, // bos: göstergelerin kapladığı kenar (css px)
  kare(S, o = {}) {
    if (!R || kayip || !S) return; const t0 = performance.now(), dt = kis(o.dt || 0, 0, .1); D.t = o.clock != null ? o.clock : D.t + dt; ORT.uZaman.value = D.t % 1000;
    ortam(S, dt); D.ef.sade = !!o.sade; D.ef.kare(dt); D.es.bas(); D.es.kare(S, D.t, dt, D.ef); D.yar.kare(S, D.t, dt, D.karan); D.rol = o.role; haleler(S); kisiler(S, o, dt); yerler(S, o); D.ef.bit(); D.es.bit(); kamera(S, o, dt);
    if (TEST.kimlik) for (const m of [D.ef.hale.ag, D.ef.golge.ag, D.huz.ag]) m.visible = false; // ölçüm: ışık ve gölge kimlik rengini bozmasın (tuzak halkası eşya sayılır, kalır)
    R.info.reset(); D.isik.ciz(R); R.setClearColor(TEST.kimlik ? '#000000' : '#0d1024', 1); R.render(D.s, D.kam); sonMs = kar(sonMs, performance.now() - t0, .1); otomatik(dt);
  },
  ekran(x, y, yukseklik = 0) { if (!D) return { x: 0, y: 0, icinde: false }; V.set(x, yukseklik, y).project(D.kam); const a = (V.x * .5 + .5) * W, b = (-V.y * .5 + .5) * H; return { x: a, y: b, icinde: V.z < 1 && a >= 0 && a <= W && b >= 0 && b <= H }; },
  olay(e) { if (D && e) olay(D, e); },
  isitma() { // karakterler sırayla örülür: menü takılmaz
    if (!R || D.hazir || D.isiniyor) return; D.isiniyor = true; const L = [0, 5, 1, 2, 3, 4]; const ad = () => { if (!R) return; if (L.length) { karakter(L.shift()); setTimeout(ad, 16); return; } const G = []; D.s.traverse(o => { if (o === D.s) return; G.push([o, o.visible, o.count, o.frustumCulled]); o.visible = true; o.frustumCulled = false; if (o.isInstancedMesh) o.count = 1; }); // her şeyi bir kez tek piksele çiz: gölgelendirici ve tamponlar hazır olur
      try { D.isik.ciz(R); R.setScissorTest(true); R.setScissor(0, 0, 1, 1); R.render(D.s, D.kam); R.setScissorTest(false); } catch {} for (const [o, v, n, f] of G) { o.visible = v; o.frustumCulled = f; if (n != null) o.count = n; } D.hazir = true; }; const c = new AbortController(), z = setTimeout(() => c.abort(), 6000); fetch(KAR, { signal: c.signal }).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(karAc).catch(() => {}).finally(() => { clearTimeout(z); setTimeout(ad, 0); });
  },
  bilgi() { return { cagri: R ? R.info.render.calls : 0, ucgen: R ? R.info.render.triangles : 0, ms: sonMs, kalite, hazir: !!(D && D.hazir) }; },
  _ic: { get D() { return D; }, get R() { return R; }, TEST, kaliteAyar, ORT, kimlik(v) { TEST.kimlik = v; ORT.uKimlik.value = v ? 1 : 0; } }, // yalnız test/gorsel
};
