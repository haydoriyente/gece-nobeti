// Karakter modelleri: beş tulumlu çocuk ve doktor. Hepsi aynı iskelet düzenini kullanır.
import * as T from 'three';
import { elip, kapsul, zincir, don, ore, enk } from './yontu.js';
import { karMalz } from './golge.js';

// Kemikler. L: karakterin solu (+x), R: sağı (-x)
export const KM = { kok: 0, govde: 1, bas: 2, kuL: 3, kuL2: 4, kuR: 5, kuR2: 6, ky1: 7, ky2: 8, ky3: 9, koL: 10, koR: 11, onL: 12, onR: 13, baL: 14, baR: 15, yanak: 16 };
const ATA = [-1, 0, 1, 2, 3, 2, 5, 1, 7, 8, 1, 1, 10, 11, 0, 0, 2];

export const RENK = [
  { A: '#ff7d14', B: '#fff0d6', C: '#7a2f12', D: '#f2b48c', E: '#6e2f17' },   // Roket, tilki
  { A: '#ff86bd', B: '#fff4f8', C: '#ff5fa3', D: '#ffd3b4', E: '#f2c14e' },   // Pamuk, tavşan
  { A: '#7ddc3a', B: '#eaffc4', C: '#1d2a12', D: '#c98a5e', E: '#2a1a16' },   // Zıpır, kurbağa
  { A: '#16cbe4', B: '#e2fbff', C: '#fff3c4', D: '#f6c39c', E: '#c8461e' },   // Fırtına, ejder
  { A: '#ffcb12', B: '#fff8d6', C: '#d9810a', D: '#8f5a3c', E: '#231512' },   // Bıcır, kedi
  { A: '#ffffff', B: '#14b8a6', C: '#0e6f73', D: '#f3c2a0', E: '#5b2c1f', tuy: .4 }, // Doktor
];
const eks = f => (x, y, z) => -f(x, y, z);

// --- çocuk: ortak gövde + hayvana özgü parçalar ---
const YUZ_M = [0, 1.215, .14], YUZ_R = [.475, .415, .43];
function cocukModel(ch) {
  const P = [], K = KM, ek = (f, kemik, k = .06, o = {}) => { const p = { f, kemik, k, ...o }; P.push(p); return p; };
  const kap = elip(0, 1.27, -.03, .60, .555, .565), oyuk = elip(0, 1.22, .45, .535, .455, .50), kenar = (x, y, z) => { const a = Math.atan2((y - 1.22) / .43, x / .505), ex = Math.cos(a) * .492, ey = 1.22 + Math.sin(a) * .425, ez = .285 + .075 * Math.max(0, Math.sin(a)) - .03 * Math.max(0, -Math.sin(a)); return Math.hypot(x - ex, y - ey, z - ez) - .072; };
  ek(kap, K.bas); P.push({ f: oyuk, k: .03, oy: true }); const pK = ek(kenar, K.bas, .03);
  ek(elip(0, .43, 0, .375, .34, .345), K.govde, .10); ek(elip(0, .70, 0, .29, .28, .27), K.govde, .16);
  const el = [], TON = [];
  for (const e of [1, -1]) {
    ek(kapsul([e * .25, .70, .02], [e * .46, .50, .07], .115, .112), e > 0 ? K.koL : K.koR, .09);
    el.push(ek(elip(e * .515, .445, .085, .105, .10, .105), e > 0 ? K.koL : K.koR, .035));
    ek(kapsul([e * .165, .30, 0], [e * .175, .12, .01], .15, .135), e > 0 ? K.baL : K.baR, .10);
    ek(elip(e * .185, .085, .08, .135, .09, ch === 2 ? .235 : .185), e > 0 ? K.baL : K.baR, .06);
  }
  let B = null, C = null, w = 0;                                             // ek renk bölgeleri
  if (ch === 0) { // tilki: iri üçgen kulak, kalın kuyruk
    for (const e of [1, -1]) { const m = [e * .345, 1.60, -.03], r = [.12, e * -.25, e * -.42]; ek(don(kapsul([0, 0, 0], [0, .43, 0], .225, .07), m, r, [1, 1, .62]), { z: e > 0 ? [K.bas, K.kuL, K.kuL2] : [K.bas, K.kuR, K.kuR2], nok: [[e * .33, 1.58, 0], [e * .50, 1.98, 0]] }, .07); const ic = don(kapsul([0, .03, .09], [0, .33, .06], .125, .025), m, r, [1, 1, .62]), q = B; B = q ? (x, y, z) => Math.max(q(x, y, z), z > -.02 ? -ic(x, y, z) : -1) : (x, y, z) => z > -.02 ? -ic(x, y, z) : -1; }
    const n = [[0, .34, -.26], [0, .30, -.52], [.03, .46, -.80], [.05, .76, -.93], [.02, 1.06, -.84]]; ek(zincir(n, [.09, .165, .235, .215, .06]), { z: [K.govde, K.ky1, K.ky2, K.ky3], nok: n }, .07); const q = B; B = (x, y, z) => Math.max(q(x, y, z), z < -.55 && y < 1.2 ? (y - .70 + .05 * Math.cos(Math.atan2(x, z + .9) * 5)) : -1);
  }
  if (ch === 1) { // tavşan: iki uzun kulak, biri kırık
    const L = [[.20, 1.62, -.04], [.27, 2.02, -.06], [.30, 2.42, -.10]], R = [[-.20, 1.62, -.04], [-.29, 2.00, -.04], [-.44, 2.20, .02], [-.66, 2.06, .10], [-.74, 1.84, .14]];
    ek(zincir(L, [.115, .155, .085]), { z: [K.bas, K.kuL, K.kuL2], nok: L }, .06); ek(zincir(R, [.115, .145, .145, .14, .08]), { z: [K.bas, K.kuR, K.kuR2], nok: R }, .06);
    ek(elip(0, .42, -.40, .17, .165, .16), K.ky1, .02, { ad: 'B' });
    const a = zincir(L.map(p => [p[0], p[1] + .02, p[2] + .115]), [.045, .085, .03]), b = zincir(R.map(p => [p[0] + .01, p[1] - .02, p[2] + .115]), [.045, .08, .08, .075, .03]); C = (x, y, z) => Math.max(-a(x, y, z), -b(x, y, z)) + (y > 1.72 ? .015 : -1);
  }
  if (ch === 2) { // kurbağa: tepede iki göz topu
    for (const e of [1, -1]) ek(elip(e * .285, 1.80, .08, .205, .205, .195), e > 0 ? K.kuL : K.kuR, .07);
    const kapk = (x, y, z, r) => { const c = x > 0 ? .285 : -.285, dx = x - c, dy = y - 1.80, dz = z - .08; if (y < 1.6 || z < .05) return -1; const v = (dx * (c > 0 ? .10 : -.10) + dy * .30 + dz * .95) / Math.hypot(dx, dy, dz); return (Math.acos(Math.min(1, v)) * -.2 + r * .2); };
    B = (x, y, z) => kapk(x, y, z, .86); C = (x, y, z) => kapk(x, y, z, .46); ek(elip(0, .36, -.36, .10, .08, .08), K.ky1, .08);
  }
  if (ch === 3) { // ejder: alından kuyruğa dikenler
    const kuy = [[0, .34, -.24], [0, .22, -.52], [0, .20, -.80], [0, .34, -1.06]]; ek(zincir(kuy, [.23, .185, .125, .05]), { z: [K.govde, K.ky1, K.ky2, K.ky3], nok: kuy }, .09);
    const dik = (y, z, r, b, kemik) => ek(don(kapsul([0, -.05, 0], [0, b * .92, 0], b * .56, .06), [0, y, z], [r, 0, 0], [.58, 1, 1]), kemik, .018, { ad: 'C' });
    dik(1.76, .20, .42, .27, K.bas); dik(1.82, -.12, -.15, .36, K.bas); dik(1.66, -.42, -.80, .33, K.bas); dik(1.32, -.58, -1.42, .26, K.bas); dik(.70, -.28, -1.35, .20, K.govde); dik(.40, -.60, -.42, .20, K.ky1); dik(.33, -.88, -.45, .16, K.ky2);
  }
  if (ch === 4) { // kedi: kısa kulak, kıvrık ince kuyruk, tepede çizgi
    for (const e of [1, -1]) { const m = [e * .39, 1.60, 0], r = [.08, e * -.15, e * -.50]; ek(don(kapsul([0, 0, 0], [0, .235, 0], .185, .075), m, r, [1, 1, .66]), { z: e > 0 ? [K.bas, K.kuL, K.kuL2] : [K.bas, K.kuR, K.kuR2], nok: [[e * .36, 1.58, 0], [e * .50, 1.86, 0]] }, .06); const ic = don(kapsul([0, .03, .10], [0, .17, .07], .095, .03), m, r, [1, 1, .66]), q = B; B = (x, y, z) => Math.max(q ? q(x, y, z) : -1, z > 0 ? -ic(x, y, z) : -1); }
    const n = [[0, .32, -.28], [0, .30, -.55], [0, .52, -.76], [.02, .86, -.72], [.05, 1.10, -.80], [.05, 1.12, -1.00], [.03, .98, -1.06]]; ek(zincir(n, [.09, .092, .092, .092, .095, .095, .09]), { z: [K.govde, K.ky1, K.ky2, K.ky3], nok: n }, .06);
    C = (x, y, z) => { if (y > 1.55 && z < .42) { const s = Math.abs(((x / .19 + 100.5) % 1) - .5) * .19, u = Math.abs(x) < .30 ? .036 * (1 - Math.max(0, Math.abs(z + .02) - .17) * 6) - Math.abs(Math.abs(x) < .095 ? x : Math.abs(x) - .19) : -1; return u; } return z < -.62 ? .045 - Math.abs(((y * 1 + 10) % .22) - .11) : -1; };
  }
  const gobek = (x, y, z) => z > 0 && y < .95 ? (1 - Math.hypot(x / .245, (y - .47) / .30)) * .2 : -1, ayr = P.filter(p => !p.oy);
  const bol = (x, y, z) => { let en = 1e9, hi = null; const u = new Map(); for (const p of ayr) { const d = p.f(x, y, z); u.set(p, d); } const oth = q => { let d = 1e9; for (const [p, v] of u) if (p !== q) d = Math.min(d, v); return d; }; let b = Math.max(gobek(x, y, z), oth(pK) - u.get(pK)), c = -1, d = -1; if (B) b = Math.max(b, B(x, y, z)); if (C) c = Math.max(c, C(x, y, z)); for (const p of ayr) { if (p.ad === 'B') b = Math.max(b, oth(p) - u.get(p)); if (p.ad === 'C') c = Math.max(c, oth(p) - u.get(p)); } for (const p of el) d = Math.max(d, oth(p) - u.get(p) + .01); return [b, c, d, -1]; };
  const govde = { kutu: [-.95, -.06, -1.25, .75, ch === 1 ? 2.6 : 2.25, .72], parca: P, bol };
  if (ch === 1) govde.kutu[2] = -.72; if (ch === 0) govde.kutu[2] = -1.18;
  // yüz: ayrı ağ; küçük burun ve dolgun yanak
  const [mx, my, mz] = YUZ_M, [rx, ry, rz] = YUZ_R, yuzF = elip(mx, my, mz, rx, ry, rz), burun = elip(0, 1.165, .565, .042, .034, .04);
  const yuz = { kutu: [-.55, .75, .02, .55, 1.68, .68], parca: [{ f: yuzF, k: .01, kemik: K.bas }, { f: burun, k: .05, kemik: K.bas }, ...[1, -1].map(e => ({ f: elip(e * .27, 1.07, .36, .155, .13, .155), k: .10, kemik: e > 0 ? K.yanak : K.bas }))], bol: () => [-1, -1, 1, -1], yuz: (x, y) => [(x - mx) / rx / 2, (y - my) / ry / 2], at: (x, y, z) => z < .14 };
  return [[govde, .064, .125], [yuz, .066, .2], [sacModel(ch), .052, .12]];
}
// Kapüşondan taşan perçem: her çocukta başka
function sacModel(ch) {
  const L = [
    [[-.20, 1.545, .36, .17, .10, .13, .5], [.02, 1.555, .42, .19, .125, .13, .15], [.23, 1.53, .35, .15, .09, .12, -.55]],
    [[-.17, 1.55, .39, .22, .105, .12, .42], [.17, 1.55, .39, .22, .105, .12, -.42]],
    [[-.22, 1.56, .34, .13, .10, .12, 0], [-.07, 1.585, .40, .13, .11, .12, 0], [.09, 1.585, .40, .13, .11, .12, 0], [.23, 1.56, .34, .13, .10, .12, 0]],
    [[-.14, 1.55, .40, .25, .11, .12, .38], [.16, 1.575, .38, .18, .10, .12, -.2], [.02, 1.60, .46, .08, .13, .08, -.7]],
    [[0, 1.555, .40, .29, .115, .125, 0], [-.27, 1.50, .32, .10, .14, .10, .2], [.27, 1.50, .32, .10, .14, .10, -.2]],
  ][ch];
  return { kutu: [-.55, 1.30, .12, .55, 1.82, .66], parca: L.map(q => ({ f: don(elip(0, 0, 0, q[3], q[4], q[5]), [q[0], q[1], q[2]], [0, 0, q[6]]), k: .03, kemik: KM.bas })), bol: () => [-1, -1, -1, 1] };
}

// --- doktor: açılan önlük, topuz, terlik ---
const DYUZ = [0, 1.80, .045, .425, .41, .405];
function doktorModel() {
  const P = [], K = KM, ek = (f, kemik, k = .06, o = {}) => { const p = { f, kemik, k, ...o }; P.push(p); return p; };
  const etek = (x, y, z) => { const t = Math.max(0, Math.min(1, (1.44 - y) / 1.08)), R = .235 + .275 * Math.pow(t, 1.25), d = (Math.hypot(x, z * 1.14) - R) * .93, e = Math.max(d + .045, .36 - y + .045, y - 1.46 + .045); return Math.min(e, 0) + Math.hypot(Math.max(d + .045, 0), Math.max(Math.max(.36 - y, y - 1.46) + .045, 0)) - .045; };
  ek(etek, K.govde, .06); ek(elip(0, 1.36, 0, .335, .165, .235), K.govde, .12); P.push({ f: don(kapsul([0, 0, 0], [0, .62, 0], .16, .005), [0, .22, .52], [.10, 0, 0], [.8, 1, 1.4]), k: .03, oy: true });
  const forma = ek(elip(0, 1.40, .05, .185, .20, .17), K.govde, .03), boyun = ek(kapsul([0, 1.45, .01], [0, 1.62, .01], .115, .11), K.bas, .04), el = [], pant = [], sabo = [];
  for (const e of [1, -1]) {
    const kn = [[e * .29, 1.36, 0], [e * .475, 1.06, .04], [e * .47, .80, .19]]; ek(zincir(kn, [.115, .112, .125]), { z: e > 0 ? [K.koL, K.onL] : [K.koR, K.onR], nok: kn }, .05);
    el.push(ek(elip(e * .468, .715, .245, .092, .098, .10), e > 0 ? K.onL : K.onR, .015));
    pant.push(ek(kapsul([e * .165, .52, 0], [e * .17, .20, .01], .135, .13), e > 0 ? K.baL : K.baR, .03)); sabo.push(ek(elip(e * .175, .095, .07, .135, .10, .205), e > 0 ? K.baL : K.baR, .015));
  }
  const fener = ek(kapsul([-.468, .72, .30], [-.468, .73, .56], .058, .062), K.onR, .008), fenerB = ek(kapsul([-.468, .73, .58], [-.468, .735, .66], .092, .10), K.onR, .01);
  const ayr = P.filter(p => !p.oy);
  const bol = (x, y, z) => { const u = ayr.map(p => p.f(x, y, z)), oth = L => { let d = 1e9; ayr.forEach((p, i) => { if (!L.includes(p)) d = Math.min(d, u[i]); }); return d; }, f = L => oth(L) - Math.min(...L.map(p => u[ayr.indexOf(p)]));
    const v = z > .02 && y > .3 && y < 1.62 ? Math.min(.24, .03 + .20 * Math.max(0, (y - .98) / .5) + .05 * Math.max(0, (.75 - y) / .4)) - Math.abs(x) : -1, onda = f([...el, ...sabo, fener, fenerB]) < 0 && Math.abs(x) < .3 ? v : -1;
    return [Math.max(f([...pant, forma]), onda), Math.max(f([...sabo, fener, fenerB])), f([...el, boyun]), -1]; };
  const [fx, fy, fz, rx, ry, rz] = DYUZ, yuzF = elip(fx, fy, fz, rx, ry, rz);
  const yuz = { kutu: [-.56, 1.30, -.20, .56, 2.28, .58], parca: [{ f: yuzF, k: .01, kemik: K.bas }, { f: elip(0, 1.755, .455, .043, .036, .042), k: .05, kemik: K.bas }, ...[1, -1].map(e => ({ f: elip(e * .425, 1.77, .0, .06, .085, .06), k: .03, kemik: K.bas }))], bol: () => [-1, -1, 1, -1], yuz: (x, y, z) => z > .02 ? [(x - fx) / rx / 2, (y - fy) / ry / 2] : [-1, -1], at: (x, y, z) => z < -.06 };
  const tas = elip(0, 1.865, -.055, .465, .435, .445), kes = don(elip(0, 0, 0, .40, .44, .40), [0, 1.70, .40], [-.12, 0, 0]);
  const sac = { kutu: [-.56, 1.40, -.62, .56, 2.75, .56], parca: [{ f: tas, k: .02, kemik: K.bas }, { f: kes, k: .05, oy: true }, { f: elip(.03, 2.42, -.14, .215, .19, .21), k: .03, kemik: K.kuL }, { f: elip(-.09, 2.50, -.09, .13, .12, .13), k: .04, kemik: K.kuL }, { f: don(kapsul([0, 0, 0], [0, .17, 0], .05, .012), [.14, 2.55, -.12], [0, 0, -.7]), k: .03, kemik: K.kuL }, { f: don(elip(0, 0, 0, .25, .085, .10), [-.16, 2.10, .30], [.5, 0, .50]), k: .04, kemik: K.bas }, { f: don(elip(0, 0, 0, .20, .08, .10), [.20, 2.09, .28], [.5, 0, -.62]), k: .04, kemik: K.bas }, { f: don(kapsul([0, 0, 0], [0, -.26, .02], .045, .012), [.405, 1.92, .20], [0, 0, .12]), k: .04, kemik: K.bas }],
    bol: (x, y, z) => [-1, .045 - Math.abs(y - 2.255) - (y < 2.1 || Math.hypot(x, z + .12) > .24 ? 1 : 0), -1, 1] };
  sac.bol = (x, y, z) => { const t = .035 - Math.abs(y - 2.29 + z * .15), l = Math.hypot(x, z + .12) < .235 ? t : -1; return [-1, -1, -1, l > 0 ? -l : Math.min(1, -l)]; };
  return [[{ kutu: [-.72, -.06, -.66, .72, 1.75, .86], parca: P, bol }, .066, .13], [yuz, .066, .2], [sac, .066, .15]];
}

const YER = { // iskeletin duruş konumları (dünya, karakter birimi)
  cocuk: [[0, 0, 0], [0, .34, 0], [0, .90, 0], [.30, 1.60, -.02], [.36, 1.95, -.04], [-.30, 1.60, -.02], [-.36, 1.95, -.04], [0, .34, -.26], [0, .40, -.60], [0, .75, -.85], [.25, .70, .02], [-.25, .70, .02], [.40, .55, .05], [-.40, .55, .05], [.165, .28, 0], [-.165, .28, 0], [.27, 1.07, .30]],
  doktor: [[0, 0, 0], [0, .55, 0], [0, 1.52, 0], [.02, 2.28, -.12], [.02, 2.45, -.12], [-.3, 2.0, 0], [-.3, 2.1, 0], [0, .5, -.3], [0, .5, -.4], [0, .5, -.5], [.29, 1.36, 0], [-.29, 1.36, 0], [.475, 1.06, .04], [-.475, 1.06, .04], [.165, .50, 0], [-.165, .50, 0], [.2, 1.7, .3]],
};
const yer = ch => { const Y = (ch === 5 ? YER.doktor : YER.cocuk).map(a => a.slice()); if (ch === 1) { Y[3] = [.20, 1.62, -.04]; Y[4] = [.27, 2.02, -.06]; Y[5] = [-.20, 1.62, -.04]; Y[6] = [-.38, 2.14, 0]; Y[7] = [0, .42, -.3]; } if (ch === 2) { Y[3] = [.285, 1.70, .06]; Y[5] = [-.285, 1.70, .06]; } if (ch === 3) { Y[8] = [0, .22, -.55]; Y[9] = [0, .22, -.84]; } return Y; };

// Ağ: ince (görünen) ve kaba (yalnız gölge) dizin aynı tamponda
const DEPO = {};
export function geometri(ch, ince = 1) {
  const ad = ch + ':' + ince; if (DEPO[ad]) return DEPO[ad];
  const L = ch === 5 ? doktorModel() : cocukModel(ch), A = []; for (const [m, h] of L) A.push(ore(m, h * ince)); const n1 = A.length; for (const [m, , h] of L) A.push(ore(m, h));
  let nv = 0, ni = 0, n0 = 0; A.forEach((a, i) => { nv += a.P.length / 3; ni += a.I.length; if (i < n1) n0 = ni; });
  const P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), S = new Uint8Array(nv * 4), W = new Uint8Array(nv * 4), B = new Int8Array(nv * 4), Y = new Int16Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let o = 0, q = 0;
  for (const a of A) { const c = a.P.length / 3; P.set(a.P, o * 3); S.set(a.S, o * 4); W.set(a.W, o * 4); for (let i = 0; i < c; i++) { for (let j = 0; j < 3; j++) N[(o + i) * 4 + j] = Math.round(a.N[i * 3 + j] * 127); for (let j = 0; j < 4; j++) B[(o + i) * 4 + j] = Math.max(-127, Math.min(127, Math.round(a.C[i * 4 + j] / .25 * 127))); for (let j = 0; j < 2; j++) Y[(o + i) * 2 + j] = Math.max(-32767, Math.min(32767, Math.round(a.Y[i * 2 + j] * 32767))); } for (const i of a.I) I[q++] = i + o; o += c; }
  const g = new T.BufferGeometry(); const at = (n, a, s, z) => g.setAttribute(n, new T.BufferAttribute(a, s, z));
  at('position', P, 3); at('normal', N, 4, true); at('skinIndex', S, 4); at('skinWeight', W, 4, true); at('bolge', B, 4, true); at('yuz', Y, 2, true); g.setIndex(new T.BufferAttribute(I, 1));
  g.setDrawRange(0, n0); g.userData = { ince: n0, kaba: ni - n0 }; g.boundingSphere = new T.Sphere(new T.Vector3(0, 1.2, 0), 2.2); g.boundingBox = new T.Box3(new T.Vector3(-1.5, -.5, -1.5), new T.Vector3(1.5, 3, 1.5)); return DEPO[ad] = g;
}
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
