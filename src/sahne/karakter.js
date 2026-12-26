// Karakter modelleri: gündelik kıyafetli beş çocuk ve doktor. Hepsi aynı iskelet düzenini kullanır.
import * as T from 'three';
import { elip, kapsul, zincir, don, ore, enk } from './yontu.js';
import { karMalz } from './golge.js';

// Kemikler. L: karakterin solu (+x), R: sağı (-x)
export const KM = { kok: 0, govde: 1, bas: 2, kuL: 3, kuL2: 4, kuR: 5, kuR2: 6, ky1: 7, ky2: 8, ky3: 9, koL: 10, koR: 11, onL: 12, onR: 13, baL: 14, baR: 15, yanak: 16 };
const ATA = [-1, 0, 1, 2, 3, 2, 5, 1, 7, 8, 1, 1, 10, 11, 0, 0, 2];

export const RENK = [
  { A: '#ff8f1f', B: '#fff6e6', C: '#3f5b9c', D: '#ffd6b0', E: '#d07f35', tuy: .7, parla: 1.22 },   // Roket: turuncu tişört, kot şort, dikenli kestane saç
  { A: '#ff86b4', B: '#fff6f8', C: '#ff5f93', D: '#ffd9bf', E: '#ffd04a', tuy: .5 },   // Pamuk: pembe elbise, iki sarı örgü
  { A: '#7ddc3a', B: '#f6ffe6', C: '#39507f', D: '#d89b6c', E: '#a4633a', tuy: .8, parla: 1.45 },   // Zıpır: yeşil eşofman üstü, saç bandı, kıvırcık saç
  { A: '#22d6ec', B: '#f0fdff', C: '#4a4f78', D: '#ffd6ba', E: '#ff5a2c', tuy: .6, parla: 1.08 },   // Fırtına: turkuaz çizgili tişört, kızıl ibik
  { A: '#ffd92a', B: '#fffbe6', C: '#4668b8', D: '#eab488', E: '#a85c38', tuy: .7, parla: 1.15 },   // Bıcır: sarı tişört, kot salopet, iki topuz
  { A: '#ffffff', B: '#14b8a6', C: '#0e6f73', D: '#f3c2a0', E: '#7d4128', tuy: .4, parla: 1.5, taban: 2.2 }, // Doktor
];
const eks = f => (x, y, z) => -f(x, y, z);

// --- çocuk: gövde (kıyafet), baş ve saç ayrı örülür ---
const YUZ_M = [0, 1.215, .03], YUZ_R = [.50, .455, .47];
function cocukModel(ch) {
  const P = [], K = KM, ek = (f, kemik, k = .05, ad = 'A', o = {}) => { const p = { f, kemik, k, ad, ...o }; P.push(p); return p; };
  const elbise = ch === 1;
  ek(elip(0, .62, 0, .300, .27, .245), K.govde, .10); ek(elip(0, .47, 0, .320, .21, .265), K.govde, .12);                 // tişört
  if (elbise) ek((x, y, z) => { const t = Math.max(0, Math.min(1, (.70 - y) / .46)), R = .20 + .30 * Math.pow(t, 1.15), d = Math.hypot(x, z * 1.12) - R; return Math.max(d * .86, .245 - y, y - .74); }, K.govde, .07); // kloş etek
  else ek(elip(0, .335, 0, .300, .125, .255), K.govde, .03, 'C');
  for (const e of [1, -1]) {
    const kol = e > 0 ? K.koL : K.koR, bac = e > 0 ? K.baL : K.baR;
    ek(kapsul([e * .24, .74, .01], [e * .385, .625, .04], .118, .128), kol, .07);                                        // kısa kol
    ek(kapsul([e * .37, .635, .04], [e * .485, .50, .08], .082, .076), kol, .02, 'D'); ek(elip(e * .515, .455, .095, .100, .098, .100), kol, .03, 'D');
    if (!elbise) ek(kapsul([e * .150, .345, 0], [e * .165, .235, .005], .150, .148), bac, .03, 'C');                     // şort paçası
    ek(kapsul([e * .160, .30, 0], [e * .170, .12, .01], .092, .088), bac, .012, 'D');
    ek(elip(e * .178, .080, .065, .122, .085, .182), bac, .02, 'B');                                                    // spor ayakkabı
  }
  const DESEN = [
    (x, y, z) => y > .3 && Math.abs(x) < .36 ? .034 - Math.abs(y - .56) : -1,                                            // göğüste tek şerit
    (x, y, z) => Math.max(.300 - y, y > .70 ? .05 - Math.abs(y - .78) : -1),                            // etek ucu, yaka
    (x, y, z) => .026 - Math.abs(x) * (z > 0 ? 1 : 9),                                                                  // fermuar
    (x, y, z) => .022 - Math.abs(((y + .02) % .125) - .0625),                                                            // yatay çizgiler
    () => -1,
  ][ch];
  const bol = (x, y, z) => {
    const g = { A: 1e9, B: 1e9, C: 1e9, D: 1e9 }; for (const p of P) g[p.ad] = Math.min(g[p.ad], p.f(x, y, z)); const f = q => Math.min(...Object.keys(g).filter(k => k !== q).map(k => g[k])) - g[q];
    let b = f('B'), c = f('C'); if (f('A') > 0) b = Math.max(b, Math.min(DESEN(x, y, z), f('A')));
    if (ch === 4) { const as = .038 - Math.abs(Math.abs(x) - .165), on = Math.min(.175 - Math.abs(x), .70 - y); if (f('A') > 0 && y > .3) c = Math.max(c, Math.min(z > 0 ? Math.max(on, as) : y < .5 ? .50 - y : as, f('A'))); } // salopet: önlük ve askılar
    if (elbise) c = -1; return [b, c, f('D'), -1]; };
  const [mx, my, mz] = YUZ_M, [rx, ry, rz] = YUZ_R;
  const yuz = { kutu: [-.64, .70, -.24, .64, 1.74, .60], parca: [{ f: elip(mx, my, mz, rx, ry, rz), k: .01, kemik: K.bas }, { f: elip(0, 1.155, .497, .044, .036, .042), k: .05, kemik: K.bas }, ...[1, -1].map(e => ({ f: elip(e * .27, 1.06, .285, .155, .13, .155), k: .10, kemik: e > 0 ? K.yanak : K.bas })), ...[1, -1].map(e => ({ f: elip(e * .505, 1.17, .01, .070, .098, .066), k: .03, kemik: K.bas }))], bol: () => [-1, -1, 1, -1], yuz: (x, y, z) => z > .05 ? [(x - mx) / .475 / 2, (y - my) / .415 / 2] : [-1, -1], at: (x, y, z) => z < -.10 };
  return [[{ kutu: [-.72, -.06, -.56, .72, 1.02, .56], parca: P, bol }, .066, .15], [yuz, .085, .24], [sacModel(ch), .072, .16]];
}
// Saç: ortak kafa kabuğu, alın açıklığı ve her çocuğun kendi silueti. Lastik ve bant kimlik renginde (taban A).
function sacModel(ch) {
  const K = KM, L = [], ek = (f, k = .05, kemik = K.bas, ad = 'E') => L.push({ f, k, kemik, ad });
  ek(elip(0, 1.285, -.045, .545, ch === 1 ? .525 : .485, .515), .02); L.push({ f: don(elip(0, 0, 0, .435, .47, .42), [0, 1.085, .43], [-.06, 0, 0]), k: .05, oy: true });
  const dik = (x, y, z, dx, dy, dz, r = .16, k = .05) => ek(kapsul([x, y, z], [x + dx, y + dy, z + dz], r, .018), k);
  const kak = (x, y, z, a, b, c, w) => ek(don(elip(0, 0, 0, a, b, c), [x, y, z], [.35, 0, w]), .035);
  if (ch === 0) { // dikenli saç: tepeden dışa fırlayan iri uçlar
    dik(0, 1.62, .12, .02, .36, .16, .19); dik(.24, 1.58, .08, .20, .33, .08, .18); dik(-.24, 1.58, .08, -.22, .31, .10, .18); dik(.12, 1.62, -.18, .10, .36, -.12, .18); dik(-.14, 1.62, -.18, -.12, .34, -.14, .18);
    dik(.42, 1.40, -.05, .28, .14, -.02, .15); dik(-.42, 1.40, -.05, -.28, .14, -.02, .15); dik(.20, 1.38, -.42, .14, .14, -.24, .16); dik(-.20, 1.38, -.42, -.14, .14, -.24, .16); dik(.14, 1.58, .34, .10, -.02, .20, .12); dik(-.16, 1.58, .34, -.10, -.03, .19, .12);
  }
  if (ch === 1) { // düz kâkül, iki örgü, pembe lastik
    kak(-.20, 1.52, .34, .25, .10, .12, .30); kak(.18, 1.53, .34, .27, .10, .12, -.26);
    for (const e of [1, -1]) { const n = [[e * .56, 1.34, -.10], [e * .80, 1.22, -.12], [e * .88, .98, -.08], [e * .80, .74, -.02]]; ek(zincir(n, [.09, .185, .165, .04]), .02, { z: e > 0 ? [K.bas, K.kuL, K.kuL2] : [K.bas, K.kuR, K.kuR2], nok: n }); ek(elip(e * .605, 1.335, -.10, .080, .135, .135), .008, e > 0 ? K.kuL : K.kuR, 'A'); }
  }
  if (ch === 2) for (const [x, y, z, r] of [[0, 1.72, .02, .24], [.27, 1.66, .06, .22], [-.27, 1.66, .06, .22], [.14, 1.62, .29, .19], [-.15, 1.62, .29, .19], [.46, 1.46, 0, .20], [-.46, 1.46, 0, .20], [.16, 1.70, -.25, .23], [-.16, 1.70, -.25, .23], [.40, 1.48, -.28, .21], [-.40, 1.48, -.28, .21], [0, 1.45, -.48, .23], [.30, 1.22, -.40, .20], [-.30, 1.22, -.40, .20], [.50, 1.22, -.16, .15], [-.50, 1.22, -.16, .15]]) ek(elip(x, y, z, r, r * .95, r), .035); // bulut gibi kıvırcık
  if (ch === 3) { // alından enseye kızıl ibik
    dik(0, 1.60, .28, 0, .32, .26, .17, .06); dik(0, 1.66, .04, .01, .50, .10, .19, .06); dik(0, 1.62, -.22, 0, .44, -.14, .19, .06); dik(0, 1.44, -.44, 0, .24, -.32, .17, .06); dik(0, 1.20, -.50, 0, .02, -.28, .14, .06);
    dik(.36, 1.46, .20, .20, .14, .12, .12); dik(-.36, 1.46, .20, -.20, .14, .12, .12); dik(.45, 1.30, -.10, .22, .04, -.08, .13); dik(-.45, 1.30, -.10, -.22, .04, -.08, .13);
  }
  if (ch === 4) { // iki topuz, sarı lastik, yana ayrık kâkül
    kak(-.12, 1.55, .36, .30, .10, .12, .34); kak(.27, 1.51, .32, .17, .09, .11, -.55);
    for (const e of [1, -1]) { ek(elip(e * .40, 1.86, -.06, .225, .215, .22), .012, e > 0 ? K.kuL : K.kuR); ek(don(elip(0, 0, 0, .185, .075, .185), [e * .325, 1.69, -.05], [0, 0, e * -.42]), .010, e > 0 ? K.kuL : K.kuR, 'A'); }
  }
  const ayr = L.filter(p => !p.oy), bant = ch === 2 ? (x, y, z) => 0.088 - Math.abs(y - 1.45 - (z + .05) * -.12) : null;
  const bol = (x, y, z) => { let a = 1e9, e = 1e9; for (const p of ayr) { const d = p.f(x, y, z); if (p.ad === 'A') a = Math.min(a, d); else e = Math.min(e, d); } let q = a > 1e8 ? 1 : a - e; if (bant) q = Math.min(q, -bant(x, y, z)); return [-1, -1, -1, q]; };
  return { kutu: ch === 1 ? [-1.12, .60, -.66, 1.12, 1.90, .60] : [-.88, .78, -.96, .88, 2.30, .72], parca: L, bol };
}

// --- doktor: açılan önlük, topuz, terlik ---
const DYUZ = [0, 1.80, .045, .425, .41, .405];
function doktorModel() {
  const P = [], K = KM, ek = (f, kemik, k = .06, o = {}) => { const p = { f, kemik, k, ...o }; P.push(p); return p; };
  const etek = (x, y, z) => { const t = Math.max(0, Math.min(1, (1.44 - y) / 1.08)), R = .235 + .275 * Math.pow(t, 1.25), d = (Math.hypot(x, z * 1.14) - R) * .93, e = Math.max(d + .045, .36 - y + .045, y - 1.46 + .045); return Math.min(e, 0) + Math.hypot(Math.max(d + .045, 0), Math.max(Math.max(.36 - y, y - 1.46) + .045, 0)) - .045; };
  ek(etek, K.govde, .06); ek(elip(0, 1.36, 0, .335, .165, .235), K.govde, .12); P.push({ f: don(kapsul([0, 0, 0], [0, .62, 0], .16, .005), [0, .22, .52], [.10, 0, 0], [.8, 1, 1.4]), k: .03, oy: true });
  const forma = ek(elip(0, 1.40, .05, .185, .20, .17), K.govde, .03), boyun = ek(kapsul([0, 1.45, .01], [0, 1.62, .01], .115, .11), K.bas, .04), el = [], pant = [], sabo = [];
  for (const e of [1, -1]) {
    const kn = [[e * .27, 1.37, 0], [e * .555, 1.13, .03], [e * .67, .885, .15]]; ek(zincir(kn, [.115, .112, .128]), { z: e > 0 ? [K.koL, K.onL] : [K.koR, K.onR], nok: kn }, .035, { gec: .018 });
    el.push(ek(elip(e * .705, .80, .20, .098, .10, .102), e > 0 ? K.onL : K.onR, .015));
    pant.push(ek(kapsul([e * .165, .52, 0], [e * .17, .20, .01], .135, .13), e > 0 ? K.baL : K.baR, .03)); sabo.push(ek(elip(e * .175, .095, .07, .135, .10, .205), e > 0 ? K.baL : K.baR, .015));
  }
  const fener = ek(kapsul([-.74, .725, .24], [-.80, .60, .30], .056, .062), K.onR, .008), fenerB = ek(kapsul([-.812, .57, .315], [-.84, .51, .345], .092, .108), K.onR, .01);
  const ayr = P.filter(p => !p.oy);
  const bol = (x, y, z) => { const u = ayr.map(p => p.f(x, y, z)), oth = L => { let d = 1e9; ayr.forEach((p, i) => { if (!L.includes(p)) d = Math.min(d, u[i]); }); return d; }, f = L => oth(L) - Math.min(...L.map(p => u[ayr.indexOf(p)]));
    const v = z > .02 && y > .3 && y < 1.62 ? Math.min(.24, .03 + .20 * Math.max(0, (y - .98) / .5) + .05 * Math.max(0, (.75 - y) / .4)) - Math.abs(x) : -1, onda = f([...el, ...sabo, fener, fenerB]) < 0 && Math.abs(x) < .3 ? v : -1;
    return [Math.max(f([...pant, forma]), onda), Math.max(f([...sabo, fener, fenerB])), f([...el, boyun]), -1]; };
  const [fx, fy, fz, rx, ry, rz] = DYUZ, yuzF = elip(fx, fy, fz, rx, ry, rz);
  const yuz = { kutu: [-.56, 1.30, -.20, .56, 2.28, .58], parca: [{ f: yuzF, k: .01, kemik: K.bas }, { f: elip(0, 1.755, .455, .043, .036, .042), k: .05, kemik: K.bas }, ...[1, -1].map(e => ({ f: elip(e * .425, 1.77, .0, .06, .085, .06), k: .03, kemik: K.bas }))], bol: () => [-1, -1, 1, -1], yuz: (x, y, z) => z > .02 ? [(x - fx) / rx / 2, (y - fy) / ry / 2] : [-1, -1], at: (x, y, z) => z < -.06 };
  const tas = elip(0, 1.865, -.055, .465, .435, .445), kes = don(elip(0, 0, 0, .40, .44, .40), [0, 1.70, .40], [-.12, 0, 0]);
  const sac = { kutu: [-.56, 1.40, -.62, .56, 2.75, .56], parca: [{ f: tas, k: .02, kemik: K.bas }, { f: kes, k: .05, oy: true }, { f: elip(.03, 2.42, -.14, .215, .19, .21), k: .03, kemik: K.kuL }, { f: elip(-.09, 2.50, -.09, .13, .12, .13), k: .04, kemik: K.kuL }, { f: don(kapsul([0, 0, 0], [0, .17, 0], .05, .012), [.14, 2.55, -.12], [0, 0, -.7]), k: .03, kemik: K.kuL }, { f: don(elip(0, 0, 0, .25, .085, .10), [-.16, 2.10, .30], [.5, 0, .50]), k: .04, kemik: K.bas }, { f: don(elip(0, 0, 0, .20, .08, .10), [.20, 2.09, .28], [.5, 0, -.62]), k: .04, kemik: K.bas }, { f: don(kapsul([0, 0, 0], [0, -.26, .02], .045, .012), [.405, 1.92, .20], [0, 0, .12]), k: .04, kemik: K.bas }],
    bol: null };
  sac.bol = (x, y, z) => [-1, Math.hypot(x, z + .12) < .26 ? .04 - Math.abs(y - 2.30 - (z + .12) * .25) : -1, -1, 1];
  return [[{ kutu: [-1.02, -.15, -.62, .86, 1.75, .56], parca: P, bol }, .072, .15], [yuz, .085, .24], [sac, .073, .17]];
}

const YER = { // iskeletin duruş konumları (dünya, karakter birimi)
  cocuk: [[0, 0, 0], [0, .34, 0], [0, .90, 0], [.30, 1.60, -.02], [.36, 1.95, -.04], [-.30, 1.60, -.02], [-.36, 1.95, -.04], [0, .34, -.26], [0, .40, -.60], [0, .75, -.85], [.25, .70, .02], [-.25, .70, .02], [.40, .55, .05], [-.40, .55, .05], [.165, .28, 0], [-.165, .28, 0], [.27, 1.07, .30]],
  doktor: [[0, 0, 0], [0, .55, 0], [0, 1.52, 0], [.02, 2.28, -.12], [.02, 2.45, -.12], [-.3, 2.0, 0], [-.3, 2.1, 0], [0, .5, -.3], [0, .5, -.4], [0, .5, -.5], [.27, 1.37, 0], [-.27, 1.37, 0], [.555, 1.13, .03], [-.555, 1.13, .03], [.165, .50, 0], [-.165, .50, 0], [.2, 1.7, .3]],
};
const yer = ch => { const Y = (ch === 5 ? YER.doktor : YER.cocuk).map(a => a.slice()); if (ch === 1) { Y[3] = [.60, 1.34, -.10]; Y[4] = [.86, 1.05, -.10]; Y[5] = [-.60, 1.34, -.10]; Y[6] = [-.86, 1.05, -.10]; } if (ch === 4) { Y[3] = [.32, 1.66, -.05]; Y[5] = [-.32, 1.66, -.05]; } return Y; };

// Ağ: ince (görünen) ve kaba (yalnız gölge) dizin aynı tamponda
const DEPO = {};
// Ağlar derlemede örülür (kar.bin): telefon yontmaz, yalnız okur. Dosya inmezse burada örülür.
const DIZI = [['position', Float32Array, 3, 0], ['normal', Int8Array, 4, 1], ['skinIndex', Uint8Array, 4, 0], ['skinWeight', Uint8Array, 4, 1], ['bolge', Int8Array, 4, 1], ['yuz', Int16Array, 2, 1]];
const kurGeo = (O, I, n0, ni) => { const g = new T.BufferGeometry(); DIZI.forEach(([n, , s, z], i) => g.setAttribute(n, new T.BufferAttribute(O[i], s, !!z))); g.setIndex(new T.BufferAttribute(I, 1)); g.setDrawRange(0, n0); g.userData = { ince: n0, kaba: ni - n0 }; g.boundingSphere = new T.Sphere(new T.Vector3(0, 1.2, 0), 2.2); g.boundingBox = new T.Box3(new T.Vector3(-1.5, -.5, -1.5), new T.Vector3(1.5, 3, 1.5)); return g; };
export function paketle() { // -> ArrayBuffer; konumlar 1/8000 birim tam sayı
  const P = []; for (let ch = 0; ch < 6; ch++) { const g = geometri(ch), nv = g.attributes.position.count, ni = g.index.count; P.push(new Uint8Array(new Uint32Array([nv, ni, g.userData.ince]).buffer)); const ek = a => { P.push(new Uint8Array(a.buffer, a.byteOffset, a.byteLength)); const k = -a.byteLength & 3; if (k) P.push(new Uint8Array(k)); }; for (const [n] of DIZI) { const a = g.attributes[n].array; ek(n === 'position' ? Int16Array.from(a, v => Math.round(v * 8000)) : a); } ek(Uint16Array.from(g.index.array)); }
  const u = new Uint8Array(P.reduce((a, b) => a + b.length, 0)); let o = 0; for (const p of P) { u.set(p, o); o += p.length; } return u.buffer;
}
export function ac(buf) {
  let o = 0; for (let ch = 0; ch < 6; ch++) { const [nv, ni, n0] = new Uint32Array(buf, o, 3); o += 12; const al = (S, n) => { const a = new S(buf, o, n); o += a.byteLength + (-a.byteLength & 3); return a; }; const O = DIZI.map(([n, S, s]) => n === 'position' ? Float32Array.from(al(Int16Array, nv * 3), v => v / 8000) : al(S, nv * s)); DEPO[ch + ':1'] = kurGeo(O, al(Uint16Array, ni), n0, ni); }
}
export function geometri(ch, ince = 1) {
  const ad = ch + ':' + ince; if (DEPO[ad]) return DEPO[ad];
  const L = ch === 5 ? doktorModel() : cocukModel(ch), A = []; const yap = (m, h) => m.hazir ? m : ore(m, h); for (const [m, h] of L) A.push(yap(m, h * ince)); const n1 = A.length; for (const [m, , h] of L) A.push(yap(m, h));
  let nv = 0, ni = 0, n0 = 0; A.forEach((a, i) => { nv += a.P.length / 3; ni += a.I.length; if (i < n1) n0 = ni; });
  const P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), S = new Uint8Array(nv * 4), W = new Uint8Array(nv * 4), B = new Int8Array(nv * 4), Y = new Int16Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, q = 0;
  for (const a of A) { const c = a.P.length / 3; P.set(a.P, o * 3); S.set(a.S, o * 4); W.set(a.W, o * 4); for (let i = 0; i < c; i++) { for (let j = 0; j < 3; j++) N[(o + i) * 4 + j] = Math.round(a.N[i * 3 + j] * 127); for (let j = 0; j < 4; j++) B[(o + i) * 4 + j] = Math.max(-127, Math.min(127, Math.round(a.C[i * 4 + j] / .25 * 127))); for (let j = 0; j < 2; j++) Y[(o + i) * 2 + j] = Math.max(-32767, Math.min(32767, Math.round(a.Y[i * 2 + j] * 32767))); } for (const i of a.I) I[q++] = i + o; o += c; }
return DEPO[ad] = kurGeo([P, N, S, W, B, Y], I, n0, ni);
}
export const FENER_UC = [-.30, -.66, .33]; // sağ dirseğe göre fenerin camı
const V = new T.Vector3();
export class Karakter {
  constructor(ch, tYuz, ince = 1) {
    this.ch = ch; const g = geometri(ch, ince), Y = yer(ch); this.grup = new T.Group(); this.kemik = Y.map(() => new T.Bone()); this.yer = Y;
    this.kemik.forEach((b, i) => { const a = ATA[i]; b.position.set(...Y[i]); if (a >= 0) { b.position.sub(V.set(...Y[a])); this.kemik[a].add(b); } b.userData.p0 = b.position.clone(); });
    this.malz = karMalz(RENK[ch], tYuz); this.ag = new T.SkinnedMesh(g, this.malz); this.ag.frustumCulled = false; this.ag.castShadow = this.ag.receiveShadow = true; this.grup.add(this.kemik[0], this.ag); this.grup.updateMatrixWorld(true);
    this.ag.bind(new T.Skeleton(this.kemik), new T.Matrix4());
    this.ag.onBeforeShadow = () => g.setDrawRange(g.userData.ince, g.userData.kaba); this.ag.onAfterShadow = () => g.setDrawRange(0, g.userData.ince);
  }
}
