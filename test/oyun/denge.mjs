// Denge ölçümü: node test/oyun/denge.mjs [maç sayısı] [cift|hile|tek|bot|hepsi] [gece 1-3]
// SIMF=/yol/sim.js ile eski sürüm aynı modellerle ölçülür. Sonuçlar bot ve insan MODELİ içindir, gerçek oyuncu ölçümü değildir.
import { mac, tek, COCUK, DOKTOR, dist } from './modeller.mjs';
const N = +process.argv[2] || 40, ne = process.argv[3] || 'hepsi', gece = process.argv[4] ? [+process.argv[4] - 1] : [0, 1, 2], dort = p => [p, p, p, p], ort = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);

// Bir maçın izi: saniyede bir kaos, olay sayıları, kovalamacalar
function iz() {
  const o = { c: [], E: {}, E3: [{}, {}, {}], kov: [], kac: 0, yak: 0, of: 0, n: 0, dark: 0, darkIs: 0, darkYak: 0 }; let av = {}, n = 0;
  o.her = S => {
    if (n++ % 30 === 0) o.c.push(S.chaos); const u = S.t < S.cfg.dur * .2 ? 0 : S.t < S.cfg.dur - 20 ? 1 : 2;
    for (const e of S.events) { o.E[e.type] = (o.E[e.type] || 0) + 1; o.E3[u][e.type] = (o.E3[u][e.type] || 0) + 1; if (S.dark > .5) { if (e.type === 'prank') o.darkIs++; if (e.type === 'catch') o.darkYak++; } if (e.type === 'chain' && e.n > 2) o.E['x' + e.n] = (o.E['x' + e.n] || 0) + 1; }
      if (S.doc.rage > 0) o.of++; o.n++;
    // kovalamaca: doktor 190 içine girince başlar, yakalanınca ya da 320 dışına çıkınca biter (0,6 sn'den kısası temas sayılır)
    if (!(S.doc.rage > 0)) for (const k of S.kids) { const q = dist(k, S.doc), a = av[k.id]; if (a == null) { if (q < 190 && !k.calm && !k.held && !(k.grace > 0) && S.doc.v > .4) av[k.id] = S.t; } else if (k.held) { if (S.t - a > .6) { o.kov.push(S.t - a); o.yak++; } av[k.id] = null; } else if (k.calm > 0) av[k.id] = null; else if (q > 320) { if (S.t - a > .6) { o.kov.push(S.t - a); o.kac++; } av[k.id] = null; } }
  }; return o;
}
// T-20'de sonucu tek bir kaos eşiğiyle en iyi ne kadar bilirdik? %50 = yazı tura, %100 = maç çoktan bitmiş
function esik(R, at) { const X = R.map(r => [r.c[Math.min(at(r), r.c.length - 1)], r.doc]); let iyi = 0, es = 50; for (let e = 0; e <= 100; e += 1) { const d = X.filter(([c, w]) => (c < e) === w).length; if (d > iyi) { iyi = d; es = e; } } return [iyi / X.length, es]; }
export function ozet(ad, kos, n = N) {
  const R = []; for (let i = 0; i < n; i++) { const o = iz(), S = kos(i * 77 + 5, o.her); R.push({ ...o, doc: S.over === 'doc', t: S.t, dur: S.cfg.dur, son: S.chaos }); }
  const win = ort(R.map(r => +r.doc)), diri = R.filter(r => r.t > r.dur - 20), [bil] = esik(diri.length ? diri : R, r => Math.round(r.dur - 20)), taban = Math.max(ort(diri.map(r => +r.doc)), 1 - ort(diri.map(r => +r.doc)));
  // lider: her saniyede o ana dek en iyi ayıran eşiğin hangi yanında? 3 puan ölü bölge
  const lider = ort(R.map(r => { let y = 0, say = 0; for (let t = 8; t < r.c.length; t++) { const m = es[Math.min(es.length - 1, t)] ?? 50, z = r.c[t] - m; if (z > 3 && y !== 1) { if (y) say++; y = 1; } if (z < -3 && y !== -1) { if (y) say++; y = -1; } } return say; }));
  const e = k => ort(R.map(r => r.E[k] || 0)), f = k => k + ' ' + e(k).toFixed(1), kov = R.flatMap(r => r.kov).sort((a, b) => a - b), kac = ort(R.map(r => r.kac)), yak = ort(R.map(r => r.yak)), ofke = ort(R.map(r => r.of / r.n));
  const egri = [.1, .3, .5, .7, .9].map(u => Math.round(ort(R.map(r => r.c[Math.min(r.c.length - 1, Math.round(u * r.dur))])))).join('-');
  const yog = [0, 1, 2].map(u => { const sn = [.2 * R[0].dur, .8 * R[0].dur - 20, 20][u]; return (ort(R.map(r => Object.entries(r.E3[u]).filter(([k]) => !['pts', 'land', 'say', 'talk', 'dash', 'awake', 'trap', 'throw'].includes(k)).reduce((a, [, v]) => a + v, 0))) / sn).toFixed(2); }).join('/');
  console.log(`${ad.padEnd(34)} doktor %${String(Math.round(win * 100)).padStart(3)} · ${Math.round(ort(R.map(r => r.t)))} sn · son 20'ye diri %${Math.round(diri.length / n * 100)} · T-20 bilinirlik %${Math.round(bil * 100)} (taban ${Math.round(taban * 100)}) · lider değ. ${lider.toFixed(1)} · kaos ${egri} · yoğunluk/sn ${yog} · kovalama ${(kov.length / n).toFixed(0)} kez, orta ${(kov[kov.length >> 1] || 0).toFixed(1)} uzun ${(kov[kov.length * .85 | 0] || 0).toFixed(1)} sn, kaçış %${Math.round(kac / (kac + yak || 1) * 100)} · öfkede %${Math.round(ofke * 100)} · ` + ['catch', 'calm', 'rage', 'scare', 'escape', 'cut', 'hit', 'miss', 'near', 'prank', 'fix', 'chain', 'x3', 'x4', 'unchain', 'slip', 'duck', 'sabun', 'cry', 'decoy', 'rescue'].map(f).join(' ') + (ort(R.map(r => r.darkIs)) ? ` · karanlıkta yaramazlık ${ort(R.map(r => r.darkIs)).toFixed(1)} yakalama ${ort(R.map(r => r.darkYak)).toFixed(1)}` : ''));
  return win;
}
let es = Array(160).fill(50); // lider eşiği: her gecenin orta/orta maçlarından öğrenilir
function ogren(n) { const R = []; for (let i = 0; i < Math.min(60, N); i++) { const o = iz(), S = mac({ night: n, seed: i * 31 + 3, C: dort(COCUK.orta), D: DOKTOR.orta, her: o.her }); R.push({ ...o, doc: S.over === 'doc' }); } es = Array.from({ length: 160 }, (_, t) => { const A = R.filter(r => r.doc && r.c[t] != null).map(r => r.c[t]), B = R.filter(r => !r.doc && r.c[t] != null).map(r => r.c[t]); return A.length && B.length ? (ort(A) + ort(B)) / 2 : ort(A.concat(B)) || 50; }); }

if (process.argv[1].endsWith('denge.mjs')) for (const n of gece) {
  const G = `G${n + 1} `, is = a => ne === 'hepsi' || ne === a; if (is('cift') || is('hile') || is('bot')) ogren(n);
  if (is('cift')) for (const [d, c] of [['orta', 'orta'], ['usta', 'usta'], ['acemi', 'acemi'], ['usta', 'orta'], ['orta', 'usta'], ['acemi', 'orta'], ['orta', 'acemi']]) ozet(`${G}doktor ${d} / 4 ${c} çocuk`, (seed, her) => mac({ night: n, seed, C: dort(COCUK[c]), D: DOKTOR[d], chs: [[0, 1, 2, 3], [4, 0, 1, 2], [3, 4, 0, 1], [2, 3, 4, 0], [1, 2, 3, 4]][seed % 5], her }));
  if (is('bot')) { ozet(`${G}doktor orta / 4 bot`, (seed, her) => mac({ night: n, seed, C: dort(null), D: DOKTOR.orta, her })); ozet(`${G}doktor orta / 2 orta + 2 bot`, (seed, her) => mac({ night: n, seed, C: [COCUK.orta, COCUK.orta, null, null], D: DOKTOR.orta, her })); ozet(`${G}bot doktor / 4 orta çocuk`, (seed, her) => mac({ night: n, seed, C: dort(COCUK.orta), D: null, her })); ozet(`${G}bot doktor / 1 orta + 3 bot`, (seed, her) => mac({ night: n, seed, C: [COCUK.orta, null, null, null], D: null, her })); }
  if (is('hile')) {
    const U = DOKTOR.usta, V = COCUK.orta, H = [['yatak başında bekler', { ...U, bekci: { x: 189, y: 250, r: 190 }, avci: 1 }], ['tek odada durur', { ...U, bekci: { x: 620, y: 560, r: 260 } }], ['yalnız düzeltir', { ...U, tamirci: 1 }], ['yalnız kovalar', { ...U, avci: 1 }]];
    for (const [ad, D] of H) ozet(`${G}usta doktor ${ad}`, (seed, her) => mac({ night: n, seed, C: dort(V), D, her }));
    for (const [ad, c] of [['çocuklar yalnız kaçar', { ...COCUK.usta, kac: 1, atis: 0, tuzak: 0, agla: 0 }], ['çocuklar kıpırdamaz', { ...COCUK.usta, dur: 1 }], ['çocuklar yalnız kaçar+atar+ağlar', { ...COCUK.usta, kac: 1 }]]) ozet(`${G}orta doktor / ${ad}`, (seed, her) => mac({ night: n, seed, C: dort(c), D: DOKTOR.orta, her }));
  }
  if (is('tek')) for (const rol of ['doc', 'kid']) for (const p of ['acemi', 'orta']) ozet(`${G}tek ${rol === 'doc' ? 'doktor' : 'çocuk'} ${p}`, (seed, her) => tek({ night: n, seed, rol, P: (rol === 'doc' ? DOKTOR : COCUK)[p], ch: seed % 5, her }));
}
