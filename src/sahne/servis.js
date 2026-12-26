// Servis: duran her şey tek ağ. Tek renk ailesi (mavi-mor gri); oda başına bir kahraman eşya.
import * as T from 'three';
import { Yigin } from './geo.js';
import { WALLS, FURN, IC, DUVAR, KUZEY, HOMES } from './ayar.js';

export const R = { // servis renkleri: gri taban, odadan odaya ılık-soğuk salınır
  duvar: '#6a7090', ust: '#80869f', supur: '#4c5272', kuzey: '#636882', kuzeyA: '#524f68',
  ahsap: '#80717c', ahsapK: '#5d5164', masa: '#96776c', kumas: '#5d6a86', yatak: '#8d94b4', carsaf: '#a9adc0', yastik: '#bfc3d2', metal: '#7f88a8', koyu: '#2b2f4c', kaide: '#23263f',
};
export const DOLAP = { x: 469, z: 152 }, LAMBA = { x: 572, z: 206, y: 62 }, SAAT = { x: 625, y: 66 };

export function sepet(Y, x, y, z, s = 1) { // çamaşır sepeti
  Y.it(x, y, z, .3, s); Y.donel(0, 0, 0, [[0, 2], [17, 0], [18, 1], [21.4, 27], [18.6, 28], [17, 8], [0, 7]], { c: '#b98f62', alt: '#8a6748', seg: 18 });
  for (let i = 0; i < 5; i++) { const h = 4 + i * 5.2; Y.boru(Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2, r = 18.4 + h * .125; return [Math.cos(a) * r, h, Math.sin(a) * r]; }), i === 4 ? 2.7 : 2.1, { c: i % 2 ? '#d3a873' : '#e9c998', seg: 18, yan: 5, kapali: true }); } // örme sepet
  Y.cek();
}
export function yatak(Y, f, renk, dolu = true, no = 0) { // karyola: çıtalı başlık, kırışık yorgan, ayak ucunda hasta kartı yerine isim levhası
  const x = f.x + f.w / 2, z0 = f.y, z = f.y + f.h / 2, w = f.w;
  Y.kutu(x, 5, z + 1, w, 11, f.h, { c: R.ahsap, alt: R.ahsapK, b: 4 }); for (const e of [-1, 1]) Y.kutu(x + e * (w / 2 - 5), 0, z0 + f.h - 6, 6, 7, 6, { c: R.ahsapK, b: 1.5 });
  for (const e of [-1, 1]) { Y.kutu(x + e * (w / 2 - 3), 0, z0 + 1, 7, 43, 7, { c: '#8f7f88', alt: R.ahsapK, b: 2.6 }); Y.kure(x + e * (w / 2 - 3), 44, z0 + 1, 4.2, { c: '#9b8b92', u: 8, v: 6 }); } Y.kutu(x, 33, z0 + 1, w - 6, 7.5, 5, { c: '#8f7f88', b: 2.4 }); for (const q of [-18, -6, 6, 18]) Y.kutu(x + q, 8, z0 + 1, 6.5, 27, 3, { c: R.ahsap, b: 1.4 });
  Y.kutu(x, 0, z0 + f.h, w, 20, 5.5, { c: '#8f7f88', alt: R.ahsapK, b: 3.4 }); Y.kutu(x, 6, z0 + f.h + 2.6, w - 14, 9, 1.4, { c: R.ahsapK, b: .6 });
  if (!dolu) return; Y.kutu(x, 15, z, w - 8, 9, f.h - 9, { c: R.carsaf, b: 4 }); Y.sis(x, 27, z0 + 17, 43, 12, 20, { c: R.yastik, e1: .8, e2: .5, g: .1, rx: .10 });
  Y.yorgan(x, 17, z + 14, w - 1, 17, f.h - 30, { c: renk, t: no * 1.7 + .4 }); Y.sis(x, 31, z0 + 33, w - 4, 6, 11, { c: R.carsaf, e1: .8, e2: .3, v: 6, u: 12 });
}
export const YORGAN = ['#8b7678', '#857488', '#728079', '#697b8d', '#8c8271', '#777a92'];

export function servisKur() {
  const Y = new Yigin();
  // kaide ve zemin: her odanın malzemesi başka, tonu aynı
  Y.kutu(640, -26, 396, 1266, 25, 632, { c: R.kaide, b: 7 }); Y.kutu(640, -60, 396, 1238, 40, 604, { c: '#191b33', alt: '#11142a', b: 7 });
  let to = 7; const ras = () => (to = (to * 16807) % 2147483647) / 2147483647, ton = (c, q) => '#' + new T.Color(c).multiplyScalar(1 + q).getHexString();
  const ahsapZ = (x, y, w, h) => { Y.dort(x + w / 2, 0, y + h / 2, w, h, { c: '#4c4656' }); const e = 22; for (let j = 0; j * e < h; j++) { let a = -ras() * 90; const eh = Math.min(e, h - j * e); while (a < w) { const L = 90 + ras() * 70, p = Math.max(0, a), q = Math.min(w, a + L); if (q - p > 3) Y.dort(x + (p + q) / 2, .25, y + j * e + eh / 2, q - p - 1.1, eh - 1.1, { c: ton('#5b5263', (ras() - .5) * .13), g: .12 }); a += L; } } };
  const karoZ = (x, y, w, h, e, c, fark, g) => { Y.dort(x + w / 2, 0, y + h / 2, w, h, { c, g }); const nx = Math.round(w / e), ny = Math.round(h / e); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if ((i + j) % 2) Y.dort(x + (i + .5) * w / nx, .25, y + (j + .5) * h / ny, w / nx, h / ny, { c: ton(c, fark), g }); };
  ahsapZ(32, 108, 368, 242); ahsapZ(32, 480, 368, 212);                         // yatak odaları: ılık ahşap
  karoZ(400, 108, 440, 242, 48, '#4b566a', .07, .35);                           // istasyon: mat karo
  Y.dort(1044, 0, 229, 408, 242, { c: '#4d4860' }); Y.levha(1054, .4, 246, 356, 176, { c: '#544d65', r: 26 }); Y.levha(1054, .7, 246, 340, 160, { c: '#575068', r: 20 }); // oyun odası: yumuşak minder
  Y.dort(640, 0, 415, 1216, 130, { c: '#465068', g: .6 }); for (let i = 1; i < 10; i++) Y.dort(32 + i * 121.6, .25, 415, 1.2, 130, { c: '#404a60', g: .5 }); for (const z of [366, 464]) Y.dort(640, .4, z, 1216, 5, { c: '#5a6580', g: .6 }); // koridor: cilalı muşamba, yön çizgisi
  Y.dort(620, 0, 586, 440, 212, { c: '#51475a' }); karoZ(840, 480, 408, 212, 42, '#48546c', .08, .45); // salon halı döşeme, yemekhane karo
  for (const x of [240, 620, 1040]) for (const z of [350, 480]) Y.dort(x, .6, z, x === 620 ? 160 : 120, 17, { c: '#6b6472', g: .3 });
  for (const x of [400, 840]) for (const [a, b] of [[200, 300], [540, 640]]) Y.dort(x, .6, (a + b) / 2, 17, b - a, { c: '#6b6472', g: .3 });
  // iç duvarlar: gövde + açık renk başlık + süpürgelik
  for (const w of WALLS) { const x = w.x + w.w / 2, z = w.y + w.h / 2; Y.kutu(x, 0, z, w.w, DUVAR - 3, w.h, { c: R.duvar, alt: '#4f5474', b: 3 }); Y.kutu(x, DUVAR - 5, z, w.w + 2.5, 5.5, w.h + 2.5, { c: R.ust, b: 2.4, g: .15 }); Y.kutu(x, 0, z, w.w + 2, 6, w.h + 2, { c: R.supur, b: 1.2 }); }
  // koridor tutamağı: hastane koridorunun imzası
  for (const w of WALLS) if (w.w > w.h && w.y < 400) { const a = w.x + 14, b = w.x + w.w - 14, z = w.y + w.h + 5.5; Y.boru([[a - 4, 18, z - 5], [a, 18, z], [(a + b) / 2, 18, z], [b, 18, z], [b + 4, 18, z - 5]], 2.6, { c: '#8d7a68', seg: 12, yan: 6, g: .4 }); }
  // kuzey duvarı ve dış duvarlar
  Y.kutu(640, 0, 100, 1240, KUZEY, 15, { c: R.kuzey, b: 3 }); Y.kutu(640, 0, 107, 1216, 36, 3, { c: R.kuzeyA, b: 1 }); Y.kutu(640, 35, 107, 1216, 3.5, 5, { c: '#77758c', b: 1.4 }); for (const x of [400, 840]) Y.kutu(x, 0, 107, 17, KUZEY - 4, 8, { c: '#6d728e', alt: '#565b78', b: 2.5 }); Y.kutu(640, KUZEY - 2, 100, 1246, 6, 19, { c: R.ust, b: 2.4, g: .15 });
  for (const x of [25, 1255]) { Y.kutu(x, 0, 400, 13, DUVAR - 3, 600, { c: R.duvar, alt: '#4f5474', b: 3 }); Y.kutu(x, DUVAR - 5, 400, 15.5, 5.5, 602, { c: R.ust, b: 2.4, g: .15 }); }
  Y.kutu(640, 0, 699, 1243, 17, 13, { c: R.duvar, alt: '#4f5474', b: 3 }); Y.kutu(640, 14.5, 699, 1245.5, 5, 15.5, { c: R.ust, b: 2.4, g: .15 });
  // pencereler: soğuk ay camı
  for (const [x, w] of PENCERE) { Y.kutu(x, 42, 108, w + 10, 48, 4, { c: '#858799', b: 2 }); Y.kutu(x, 46, 109.5, w, 40, 3, { c: '#9fbcee', alt: '#5f7dc0', e: 1.2, b: 1 }); Y.kutu(x, 46, 111, 2.6, 40, 3, { c: '#8f91a3', b: .8 }); Y.kutu(x, 66, 111, w, 2.6, 3, { c: '#8f91a3', b: .8 }); Y.kutu(x, 40, 111, w + 16, 4, 9, { c: '#8f91a3', b: 1.5 }); }
  { Y.it(SAAT.x, SAAT.y, 107, 0, 1, Math.PI / 2); Y.donel(0, 0, 0, [[0, 0], [17, 0], [17.5, 3], [15.5, 4.6], [14.8, 3.4], [0, 3.4]], { c: '#7c8096', seg: 24, g: .4 }); Y.donel(0, 3.3, 0, [[0, .2], [14.6, .2]].reverse(), { c: '#cfd2de', seg: 24, e: .12 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; Y.kutu(Math.sin(a) * 12, 3.2, -Math.cos(a) * 12, i % 3 ? 1.2 : 2, .7, i % 3 ? 2 : 3.4, { c: '#4a4d66', b: .2, ry: -a }); } Y.cek(); }
  // yataklar (sonuncusu trambolin: yaramazlik.js çizer)
  for (let i = 0; i < 5; i++) yatak(Y, FURN[i], YORGAN[i], true, i);
  // hemşire masası: çekmeceli, kenar pervazlı; servisin sıcak kalbi
  { const f = FURN[7], x = f.x + f.w / 2, z = f.y + f.h / 2, on = z + f.h / 2; for (const e of [-1, 1]) { Y.kutu(x + e * (f.w / 2 - 25), 0, z, 46, 28, f.h - 6, { c: '#7c6466', alt: '#5c4c58', b: 3 }); for (const h of [4, 12, 20]) { Y.kutu(x + e * (f.w / 2 - 25), h, on - 3, 39, 6.6, 2.4, { c: '#8c7270', b: 1 }); Y.kutu(x + e * (f.w / 2 - 25), h + 2.4, on - 1.4, 11, 1.8, 2, { c: '#c0a98f', b: .7, g: .7 }); } } Y.kutu(x, 4, z - 8, f.w - 60, 24, 24, { c: '#54455a', b: 2 });
    Y.kutu(x, 27, z, f.w + 3, 6, f.h + 3, { c: R.masa, alt: '#7c6260', b: 2.6, g: .45 });
    Y.donel(LAMBA.x, 33, LAMBA.z, [[0, 0], [10, 0], [10, 2], [2.2, 4], [1.8, 22], [0, 22]], { c: '#4a4058', g: .6 }); Y.donel(LAMBA.x, 51, LAMBA.z, [[15.5, 0], [16, 1], [9, 17], [8, 17.5], [0, 17.5]], { c: '#ffc978', alt: '#ffdf9e', e: 1.6, seg: 18 });
    Y.it(x + 6, 33, z - 8, -.06); Y.kutu(0, 0, 0, 20, 2.5, 12, { c: R.koyu, b: 1 }); Y.kutu(0, 2, -2, 4, 8, 3, { c: R.koyu, b: 1 }); Y.kutu(0, 8, 0, 42, 27, 4, { c: '#3b3f5e', b: 2 }); Y.kutu(0, 10.5, 2, 36.5, 21.5, 1, { c: '#5f8fbe', alt: '#476f9e', e: .7, b: .4 }); for (const [a, b, w] of [[-7, 25, 16], [-4, 20.5, 22], [-9, 16, 12]]) Y.kutu(a, b, 2.8, w, 1.8, .6, { c: '#c9e2f5', e: .6, b: .2 }); Y.cek();
    Y.kutu(x + 9, 33, z + 13, 36, 2, 11, { c: '#9a9cb0', b: 1 }); for (let i = 0; i < 3; i++) Y.kutu(x + 9, 34.6, z + 10 + i * 3, 32, 1, 2, { c: '#b9bac8', b: .3 }); for (let i = 0; i < 4; i++) Y.kutu(x + 62 + (i % 2) * 1.5, 33 + i * 2.6, z + 1, 24, 2.4, 31, { c: ['#8a7f88', '#a59a96', '#7f8698', '#cfd0da'][i], b: .7, ry: [.10, -.05, .13, .04][i] }); }
  // çay köşesi: çift katlı çaydanlık
  { const f = FURN[8], x = f.x + f.w / 2, z = f.y + f.h / 2; Y.kutu(x, 0, z, f.w - 4, 26, f.h - 4, { c: R.ahsap, alt: R.ahsapK, b: 4 }); Y.kutu(x, 25, z, f.w + 1, 5, f.h + 1, { c: '#8d86a4', b: 2.2, g: .25 }); Y.kutu(x, 7, z + f.h / 2 - 2, f.w - 16, 13, 2, { c: '#827a98', b: 1 });
    const c = '#a7aec9'; Y.donel(x - 12, 30, z - 3, [[0, 0], [10, 0], [12.5, 4], [12.5, 11], [8.5, 15], [8.5, 15.5], [7.5, 15.5], [9.5, 19], [9.5, 24], [5.5, 28], [2.4, 28.5], [2.4, 31], [0, 32]], { c, g: .9, seg: 16 }); Y.boru([[x - 1, 35, z - 3], [x + 5, 38, z - 3], [x + 8, 45, z - 3]], 1.8, { c, g: .9, seg: 6, yan: 6 }); Y.boru([[x - 21, 42, z - 3], [x - 29, 40, z - 3], [x - 28, 33, z - 3], [x - 23, 33, z - 3]], 1.6, { c: R.koyu, seg: 8, yan: 6 }); }
  // ilaç dolabı: camlı üst göz, içinde sıralı şişeler
  { const f = FURN[6], x = f.x + f.w / 2, z = f.y + f.h / 2, on = z + f.h / 2; Y.kutu(x, 0, z - 2, f.w, 64, f.h - 4, { c: '#76809a', alt: '#5b647e', b: 3.5, g: .25 }); Y.kutu(x, 62, z, f.w + 4, 4.5, f.h + 4, { c: '#8a93aa', b: 2, g: .25 });
    for (const e of [-1, 1]) { Y.kutu(x + e * 21, 4, on - 1.5, 39, 23, 2.6, { c: '#828ca6', b: 1.2 }); Y.kutu(x + e * 4.5, 12, on + .4, 2, 8, 2.4, { c: '#c3c8d6', b: .8, g: .8 }); }
    Y.kutu(x, 30, on - 2.6, f.w - 8, 31, 1.4, { c: '#39425e', b: .5 }); for (const h of [30, 45]) Y.kutu(x, h, on - 1, f.w - 9, 1.6, 4.5, { c: '#8a93aa', b: .5 });
    for (let i = 0; i < 13; i++) { const u = i > 6 ? 46.4 : 31.4, k = i > 6 ? i - 7 : i, r = 3 + (i * 7 % 3) * .5, h = 6 + (i * 5 % 4); Y.donel(x - 34 + k * (i > 6 ? 13.4 : 11.2), u, on - .6, [[0, 0], [r, 0], [r, h], [r * .55, h + 1], [r * .55, h + 3], [0, h + 3]], { c: ['#a9b4c4', '#9aa38f', '#b39f97', '#8fa3b0'][i % 4], seg: 8, g: .7 }); }
    for (const q of [-41, 0, 41]) Y.kutu(x + q, 30, on + 1.4, 3, 31, 2, { c: '#8a93aa', b: .8 }); Y.kutu(x, 59.5, on + 1.4, f.w - 6, 3, 2, { c: '#8a93aa', b: .8 }); }
  // oyun odası: alçak masa
  { const f = FURN[10], x = f.x + f.w / 2, z = f.y + f.h / 2; for (const a of [-1, 1]) for (const b of [-1, 1]) Y.donel(x + a * (f.w / 2 - 12), 0, z + b * (f.h / 2 - 11), [[0, 0], [4, 0], [5, 15], [0, 15]], { c: R.ahsapK, seg: 8 }); Y.kutu(x, 14, z, f.w, 8, f.h, { c: R.ahsap, b: 3.8, g: .2 }); Y.kutu(x - 14, 22, z + 2, 34, 1, 25, { c: '#c9cde0', b: .3, ry: .22 }); Y.kutu(x + 26, 22, z - 6, 26, 1, 19, { c: '#b4b9d2', b: .3, ry: -.35 });
    [['#9a7f8f', 8, 14, .7], ['#7f8fa6', 16, 11, .4], ['#a39a86', 40, 12, -.5]].forEach(([c, a, b, r]) => Y.boru([[x + a, 24, z + b], [x + a + 12 * Math.cos(r), 24, z + b - 12 * Math.sin(r)]], 1.7, { c, seg: 1, yan: 6 })); }
  // televizyon altlığı
  { const f = FURN[12], x = f.x + f.w / 2, z = f.y + f.h / 2; Y.kutu(x, 0, z, f.w, 17, f.h, { c: R.ahsap, alt: R.ahsapK, b: 4 }); Y.kutu(x, 4, z + f.h / 2 - 1, f.w - 14, 8, 2, { c: '#675f7d', b: 1 }); }
  // kanepe: sırtı bize dönük
  { const f = FURN[13], x = f.x + f.w / 2, z = f.y + f.h / 2, c = R.kumas, d = '#474f6a'; Y.kutu(x, 3, z - 3, f.w - 22, 14, f.h - 10, { c, alt: d, b: 5 }); for (const e of [-1, 1]) { Y.sis(x + e * 44, 21, z - 5, 86, 12, f.h - 12, { c: '#6c7894', e1: .5, e2: .3 }); Y.kutu(x + e * (f.w / 2 - 9), 2, z, 19, 27, f.h, { c, alt: d, b: 8 }); } for (const q of [-61, 0, 61]) Y.kutu(x + q, 2, z + f.h / 2 - 7, 60, 36, 15, { c, alt: d, b: 6 }); for (const q of [-80, 80]) Y.kutu(x + q, 0, z + f.h / 2 - 5, 7, 6, 7, { c: R.ahsapK, b: 1 }); Y.boru([[x - 91, 38, z + f.h / 2 - 7], [x, 38.8, z + f.h / 2 - 7], [x + 91, 38, z + f.h / 2 - 7]], 1.6, { c: '#7d88a2', seg: 8, yan: 6 }); }
  // halı: yalnız ton farkı
  Y.levha(640, .4, 586, 330, 128, { c: '#5b5067', r: 60 }); Y.levha(640, .7, 586, 306, 106, { c: '#64586f', r: 50 });
  // yemek masası
  { const f = FURN[14], x = f.x + f.w / 2, z = f.y + f.h / 2; for (const a of [-1, 1]) Y.kutu(x + a * (f.w / 2 - 24), 0, z, 10, 24, f.h - 18, { c: R.ahsapK, b: 3 }); Y.kutu(x, 23, z, f.w, 7, f.h, { c: R.ahsap, b: 3.4, g: .25 }); Y.kutu(x, 29.6, z, f.w - 44, .8, f.h + 1.4, { c: '#7f8799', b: .3 }); Y.kutu(x, 22, z + f.h / 2 + .8, f.w - 44, 8, 1, { c: '#727a8e', b: .4 }); for (const q of [-46, -23, 23, 46]) Y.kutu(x + q, 29.8, z, 5, 1, f.h + 1.6, { c: '#8d95a6', b: .3 }); for (const a of [-58, 58]) for (const b of [-13, 13]) Y.donel(x + a, 30, z + b, [[0, .5], [5, .5], [9.5, 2], [9.2, 2.6], [5, 1.4], [0, 1.4]], { c: '#b9bed5', seg: 14, g: .5 }); }
  // koridor gece lambaları
  for (const [x, z] of GECE) { Y.kutu(x, 22, z, 15, 8, 5, { c: '#cfe0ff', e: 1.5, b: 2.4 }); }
  // ana kapı (doğu): altından dışarının ışığı sızar
  Y.kutu(1243, .2, 415, 7, 1.6, 66, { c: '#ffd9a0', e: 2, b: .4 });
  Y.kutu(1250, 0, 415, 8, 34, 74, { c: '#7f789a', b: 2 }); Y.kutu(1246, 0, 415, 2, 32, 1.5, { c: '#4b5078', b: .3 }); for (const e of [-6, 6]) Y.kutu(1245, 15, 415 + e, 2.5, 3, 8, { c: '#b7bcd4', b: 1 });
  // gölge için sade kutular aynı tamponun sonunda durur
  const n0 = Y.i.length; for (const w of WALLS) Y.dik(w.x + .8, 0, w.y + .8, w.w - 1.6, DUVAR - .8, w.h - 1.6, { b: 1 }); Y.kutu(640, 0, 100, 1246, KUZEY + 3, 17, { b: 2 }); for (const x of [25, 1255]) Y.kutu(x, 0, 400, 14, DUVAR, 602, { b: 2 });
  const q = (i, h, a = 0, o = {}) => { const f = FURN[i]; Y.kutu(f.x + f.w / 2, a, f.y + f.h / 2 + (o.z || 0), (o.w || f.w) - 3, h - 1.5, (o.d || f.h) - 3, { b: 3 }); }; for (let i = 0; i < 5; i++) { q(i, 28); const f = FURN[i]; Y.kutu(f.x + f.w / 2, 0, f.y + 1, f.w, 41, 6, { b: 2 }); }
  q(6, 65); q(7, 33); q(8, 30); q(10, 22); q(12, 17); q(13, 20); q(13, 37, 0, { z: 16, d: 14 }); q(14, 30); Y.kutu(LAMBA.x, 50, LAMBA.z, 24, 18, 24, { b: 8 }); Y.kutu(LAMBA.x, 30, LAMBA.z, 5, 22, 5, { b: 1 }); Y.kutu(631, 41, 203, 42, 27, 5, { b: 2 }); Y.kutu(775, 30, 129, 24, 30, 22, { b: 8 });
  const g = Y.bitir(); g.userData = { ince: n0, kaba: Y.i.length - n0 }; g.setDrawRange(0, n0); return g;
}
export const PENCERE = [[142, 62], [236, 62], [1046, 84]], GECE = [[110, 360.5], [420, 360.5], [840, 360.5], [1174, 360.5]];
// Dip karartması için dikdörtgenler
export const DIKLER = [...WALLS.map(w => ({ ...w, g: 34, k: .42 })), { x: 0, y: 60, w: 1280, h: 48, g: 46, k: .5 }, { x: 0, y: 60, w: 32, h: 700, g: 34, k: .42 }, { x: 1248, y: 60, w: 40, h: 700, g: 34, k: .42 }, { x: 0, y: 692, w: 1280, h: 60, g: 20, k: .3 }, ...FURN.map(f => ({ ...f, g: 30, k: .55 }))];
