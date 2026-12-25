// Servis: duran her şey tek ağ. Tek renk ailesi (mavi-mor gri); oda başına bir kahraman eşya.
import * as T from 'three';
import { Yigin } from './geo.js';
import { WALLS, FURN, IC, DUVAR, KUZEY, HOMES } from './ayar.js';

export const R = { // servis renkleri
  z1: '#4a4f6e', z2: '#50557a', z3: '#5b6084', serit: '#676c92', duvar: '#737a9e', ust: '#a2a9cb', supur: '#565c80', kuzey: '#666d92', kuzeyA: '#535980',
  ahsap: '#77708c', ahsapK: '#5e5a78', masa: '#8a7480', kumas: '#626b94', yatak: '#8d94b4', carsaf: '#aab0c9', yastik: '#c3c8dc', metal: '#7f88a8', koyu: '#2b3157', kaide: '#262b4c',
};
export const DOLAP = { x: 469, z: 152 }, LAMBA = { x: 572, z: 206, y: 62 };

export function sepet(Y, x, y, z, s = 1) { // çamaşır sepeti
  Y.it(x, y, z, .3, s); Y.donel(0, 0, 0, [[0, 1], [17, 0], [18.5, 2], [21, 27], [22.5, 28.5], [22.5, 31.5], [20.5, 32.5], [19, 31], [17.5, 12], [0, 11]], { c: '#8b86a4', alt: '#6c6a8b', seg: 16 });
  for (const h of [9, 17]) Y.boru(Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2, r = 18.6 + h * .1; return [Math.cos(a) * r, h, Math.sin(a) * r]; }), 1.3, { c: '#9a95b2', seg: 20, yan: 5, kapali: true }); Y.cek();
}
export function yatak(Y, f, renk, dolu = true) { // karyola + döşek + yastık + serili yorgan
  const x = f.x + f.w / 2, z0 = f.y, z = f.y + f.h / 2;
  Y.kutu(x, 5, z + 1, f.w, 11, f.h, { c: R.ahsap, alt: R.ahsapK, b: 4 }); for (const e of [-1, 1]) Y.kutu(x + e * (f.w / 2 - 5), 0, z0 + f.h - 6, 6, 7, 6, { c: R.ahsapK, b: 1.5 });
  Y.kutu(x, 0, z0 + 1, f.w, 40, 7, { c: R.ahsap, alt: R.ahsapK, b: 5 }); Y.kutu(x, 0, z0 + f.h, f.w, 21, 6, { c: R.ahsap, alt: R.ahsapK, b: 4.5 });
  if (!dolu) return; Y.kutu(x, 15, z, f.w - 8, 9, f.h - 9, { c: R.carsaf, b: 4 }); Y.sis(x, 27.5, z0 + 18, 42, 12, 21, { c: R.yastik, e1: .75, e2: .55, g: .1 });
  Y.sis(x, 24, z + 14, f.w - 3, 13, f.h - 32, { c: renk, e1: .35, e2: .22, v: 8, u: 20 }); Y.kutu(x, 27.5, z0 + 38, f.w - 4, 4, 11, { c: R.carsaf, b: 2 });
}
export const YORGAN = ['#7b6f86', '#807090', '#6f8086', '#6a7c98', '#86806f', '#747a9c'];

export function servisKur() {
  const Y = new Yigin();
  // kaide ve zemin
  Y.kutu(640, -26, 396, 1266, 25, 632, { c: R.kaide, b: 7 }); Y.kutu(640, -60, 396, 1238, 40, 604, { c: '#191d38', alt: '#11142a', b: 7 });
  const oda = (x, y, w, h, c, ic) => { Y.levha(x + w / 2, 0, y + h / 2, w, h, { c }); if (ic) { const t = 3, m = 15, cc = ic; Y.levha(x + w / 2, .4, y + m, w - 2 * m, t, { c: cc }); Y.levha(x + w / 2, .4, y + h - m, w - 2 * m, t, { c: cc }); Y.levha(x + m, .4, y + h / 2, t, h - 2 * m, { c: cc }); Y.levha(x + w - m, .4, y + h / 2, t, h - 2 * m, { c: cc }); } };
  oda(32, 108, 368, 242, R.z1, '#50567a'); oda(400, 108, 440, 242, R.z2, '#595f84'); oda(840, 108, 408, 242, R.z1, '#50567a'); oda(32, 350, 1216, 130, R.z3);
  oda(32, 480, 368, 212, R.z1, '#50567a'); oda(400, 480, 440, 212, R.z2, '#595f84'); oda(840, 480, 408, 212, R.z1, '#50567a');
  Y.levha(640, .4, 369, 1216, 4, { c: R.serit }); Y.levha(640, .4, 461, 1216, 4, { c: R.serit });
  for (const x of [240, 620, 1040]) for (const z of [350, 480]) Y.levha(x, .5, z, x === 620 ? 160 : 120, 16, { c: R.serit });
  for (const x of [400, 840]) for (const [a, b] of [[200, 300], [540, 640]]) Y.levha(x, .5, (a + b) / 2, 16, b - a, { c: '#565c82' });
  // iç duvarlar: gövde + açık renk başlık + süpürgelik
  for (const w of WALLS) { const x = w.x + w.w / 2, z = w.y + w.h / 2; Y.kutu(x, 0, z, w.w, DUVAR - 3, w.h, { c: R.duvar, alt: '#5f668b', b: 3 }); Y.kutu(x, DUVAR - 5, z, w.w + 2.5, 5.5, w.h + 2.5, { c: R.ust, b: 2.4, g: .15 }); Y.kutu(x, 0, z, w.w + 2, 6, w.h + 2, { c: R.supur, b: 1.2 }); }
  // koridor tutamağı: hastane koridorunun imzası
  for (const w of WALLS) if (w.w > w.h && w.y < 400) { const a = w.x + 14, b = w.x + w.w - 14, z = w.y + w.h + 5.5; Y.boru([[a - 4, 21, z - 5], [a, 21, z], [(a + b) / 2, 21, z], [b, 21, z], [b + 4, 21, z - 5]], 2.6, { c: '#98896f', seg: 12, yan: 6, g: .3 }); }
  // kuzey duvarı ve dış duvarlar
  Y.kutu(640, 0, 100, 1240, KUZEY, 15, { c: R.kuzey, b: 3 }); Y.kutu(640, 0, 107, 1216, 36, 3, { c: R.kuzeyA, b: 1 }); Y.kutu(640, 35, 107, 1216, 3.5, 5, { c: '#7b82a6', b: 1.4 }); Y.kutu(640, KUZEY - 2, 100, 1246, 6, 19, { c: R.ust, b: 2.4, g: .15 });
  for (const x of [25, 1255]) { Y.kutu(x, 0, 400, 13, DUVAR - 3, 600, { c: R.duvar, alt: '#5f668b', b: 3 }); Y.kutu(x, DUVAR - 5, 400, 15.5, 5.5, 602, { c: R.ust, b: 2.4, g: .15 }); }
  Y.kutu(640, 0, 699, 1243, 17, 13, { c: R.duvar, alt: '#5f668b', b: 3 }); Y.kutu(640, 14.5, 699, 1245.5, 5, 15.5, { c: R.ust, b: 2.4, g: .15 });
  // pencereler: soğuk ay camı
  for (const [x, w] of PENCERE) { Y.kutu(x, 42, 108, w + 10, 48, 4, { c: '#8f97bb', b: 2 }); Y.kutu(x, 46, 109.5, w, 40, 3, { c: '#7f9fe6', alt: '#4c66b8', e: 1.1, b: 1 }); Y.kutu(x, 46, 111, 2.6, 40, 3, { c: '#9aa2c6', b: .8 }); Y.kutu(x, 66, 111, w, 2.6, 3, { c: '#9aa2c6', b: .8 }); Y.kutu(x, 40, 111, w + 16, 4, 9, { c: '#9aa2c6', b: 1.5 }); }
  // yataklar (sonuncusu trambolin: yaramazlik.js çizer)
  for (let i = 0; i < 5; i++) yatak(Y, FURN[i], YORGAN[i]);
  // hemşire masası
  { const f = FURN[7], x = f.x + f.w / 2, z = f.y + f.h / 2; Y.kutu(x, 0, z, f.w - 8, 28, f.h - 8, { c: '#6f5f70', alt: '#574c62', b: 4 }); Y.kutu(x, 27, z, f.w + 2, 6, f.h + 2, { c: R.masa, b: 2.6, g: .35 });
    for (const q of [-46, 46]) Y.kutu(x + q, 5, z + f.h / 2 - 3.5, 56, 18, 2.5, { c: '#7d6c7a', b: 1.2 });
    Y.donel(LAMBA.x, 33, LAMBA.z, [[0, 0], [10, 0], [10, 2], [2.2, 4], [1.8, 22], [0, 22]], { c: R.koyu, g: .5 }); Y.donel(LAMBA.x, 51, LAMBA.z, [[15.5, 0], [16, 1], [9, 17], [8, 17.5], [0, 17.5]], { c: '#ffc978', alt: '#ffdf9e', e: 1.6, seg: 18 });
    Y.it(x + 6, 33, z - 8, -.06); Y.kutu(0, 0, 0, 20, 2.5, 12, { c: R.koyu, b: 1 }); Y.kutu(0, 2, -2, 4, 8, 3, { c: R.koyu, b: 1 }); Y.kutu(0, 8, 0, 42, 27, 4, { c: '#39406a', b: 2 }); Y.kutu(0, 10.5, 2, 36.5, 21.5, 1, { c: '#4f86c9', alt: '#3a64a8', e: .8, b: .4 }); for (const [a, b, w] of [[-7, 25, 16], [-4, 20.5, 22], [-9, 16, 12]]) Y.kutu(a, b, 2.8, w, 1.8, .6, { c: '#bfe0ff', e: .7, b: .2 }); Y.cek();
    Y.kutu(x + 9, 33, z + 13, 36, 2, 11, { c: '#9aa1c0', b: 1 }); Y.kutu(x + 62, 33, z + 2, 24, 5, 32, { c: '#b9bdd4', b: .8, ry: .10 }); Y.kutu(x + 61, 38, z + 1, 23, 1.2, 30, { c: '#d5d8e8', b: .4, ry: -.08 }); }
  // çay köşesi: çift katlı çaydanlık
  { const f = FURN[8], x = f.x + f.w / 2, z = f.y + f.h / 2; Y.kutu(x, 0, z, f.w - 4, 26, f.h - 4, { c: R.ahsap, alt: R.ahsapK, b: 4 }); Y.kutu(x, 25, z, f.w + 1, 5, f.h + 1, { c: '#8d86a4', b: 2.2, g: .25 }); Y.kutu(x, 7, z + f.h / 2 - 2, f.w - 16, 13, 2, { c: '#827a98', b: 1 });
    const c = '#a7aec9'; Y.donel(x - 12, 30, z - 3, [[0, 0], [10, 0], [12.5, 4], [12.5, 11], [8.5, 15], [8.5, 15.5], [7.5, 15.5], [9.5, 19], [9.5, 24], [5.5, 28], [2.4, 28.5], [2.4, 31], [0, 32]], { c, g: .9, seg: 16 }); Y.boru([[x - 1, 35, z - 3], [x + 5, 38, z - 3], [x + 8, 45, z - 3]], 1.8, { c, g: .9, seg: 6, yan: 6 }); Y.boru([[x - 21, 42, z - 3], [x - 29, 40, z - 3], [x - 28, 33, z - 3], [x - 23, 33, z - 3]], 1.6, { c: R.koyu, seg: 8, yan: 6 }); }
  // ilaç dolabı
  { const f = FURN[6], x = f.x + f.w / 2, z = f.y + f.h / 2; Y.kutu(x, 0, z, f.w, 62, f.h, { c: '#7d86aa', alt: '#626a91', b: 4, g: .2 }); Y.kutu(x, 60, z, f.w + 3, 4.5, f.h + 3, { c: R.ust, b: 2, g: .2 }); Y.kutu(x, 4, z + f.h / 2, f.w - 8, 24, 2, { c: '#8990b2', b: 1 }); Y.kutu(x, 4, z + f.h / 2 + .6, 1.6, 24, 2, { c: '#5d648a', b: .4 }); for (const e of [-6, 6]) Y.kutu(x + e, 14, z + f.h / 2 + 2, 2, 7, 2, { c: '#c0c5da', b: .8 }); }
  // oyun odası: alçak masa
  { const f = FURN[10], x = f.x + f.w / 2, z = f.y + f.h / 2; for (const a of [-1, 1]) for (const b of [-1, 1]) Y.donel(x + a * (f.w / 2 - 12), 0, z + b * (f.h / 2 - 11), [[0, 0], [4, 0], [5, 15], [0, 15]], { c: R.ahsapK, seg: 8 }); Y.kutu(x, 14, z, f.w, 8, f.h, { c: R.ahsap, b: 3.8, g: .2 }); Y.kutu(x - 14, 22, z + 2, 34, 1, 25, { c: '#c9cde0', b: .3, ry: .22 }); Y.kutu(x + 26, 22, z - 6, 26, 1, 19, { c: '#b4b9d2', b: .3, ry: -.35 });
    [['#9a7f8f', 8, 14, .7], ['#7f8fa6', 16, 11, .4], ['#a39a86', 40, 12, -.5]].forEach(([c, a, b, r]) => Y.boru([[x + a, 24, z + b], [x + a + 12 * Math.cos(r), 24, z + b - 12 * Math.sin(r)]], 1.7, { c, seg: 1, yan: 6 })); }
  // televizyon altlığı
  { const f = FURN[12], x = f.x + f.w / 2, z = f.y + f.h / 2; Y.kutu(x, 0, z, f.w, 17, f.h, { c: R.ahsap, alt: R.ahsapK, b: 4 }); Y.kutu(x, 4, z + f.h / 2 - 1, f.w - 14, 8, 2, { c: '#675f7d', b: 1 }); }
  // kanepe: sırtı bize dönük
  { const f = FURN[13], x = f.x + f.w / 2, z = f.y + f.h / 2, c = R.kumas, d = '#50587f'; Y.kutu(x, 3, z - 3, f.w - 22, 14, f.h - 10, { c, alt: d, b: 5 }); for (const e of [-1, 1]) { Y.sis(x + e * 44, 21, z - 5, 86, 12, f.h - 12, { c: '#6c759e', e1: .5, e2: .3 }); Y.kutu(x + e * (f.w / 2 - 9), 2, z, 19, 27, f.h, { c, alt: d, b: 8 }); } Y.kutu(x, 2, z + f.h / 2 - 7, f.w - 10, 36, 15, { c, alt: d, b: 7 }); }
  // halı: yalnız ton farkı
  Y.levha(770, .6, 588, 130, 74, { c: '#5a6088', r: 37 });
  // yemek masası
  { const f = FURN[14], x = f.x + f.w / 2, z = f.y + f.h / 2; for (const a of [-1, 1]) Y.kutu(x + a * (f.w / 2 - 24), 0, z, 10, 24, f.h - 18, { c: R.ahsapK, b: 3 }); Y.kutu(x, 23, z, f.w, 7, f.h, { c: R.ahsap, b: 3.4, g: .25 }); Y.kutu(x, 29.4, z, 46, 1, f.h + 1, { c: '#8189ab', b: .4 }); for (const a of [-58, 58]) for (const b of [-13, 13]) Y.donel(x + a, 30, z + b, [[0, .5], [5, .5], [9.5, 2], [9.2, 2.6], [5, 1.4], [0, 1.4]], { c: '#b9bed5', seg: 14, g: .5 }); }
  // koridor gece lambaları
  for (const [x, z] of GECE) { Y.kutu(x, 27, z, 15, 9, 5, { c: '#cfe0ff', e: 1.5, b: 2.4 }); }
  // ana kapı (doğu)
  Y.kutu(1250, 0, 415, 8, 34, 74, { c: '#7f789a', b: 2 }); Y.kutu(1246, 0, 415, 2, 32, 1.5, { c: '#4b5078', b: .3 }); for (const e of [-6, 6]) Y.kutu(1245, 15, 415 + e, 2.5, 3, 8, { c: '#b7bcd4', b: 1 });
  return Y.bitir();
}
export const PENCERE = [[142, 62], [236, 62], [1046, 84]], GECE = [[110, 360.5], [420, 360.5], [840, 360.5], [1174, 360.5]];
// Dip karartması için dikdörtgenler
export const DIKLER = [...WALLS.map(w => ({ ...w, g: 34, k: .42 })), { x: 0, y: 60, w: 1280, h: 48, g: 46, k: .5 }, { x: 0, y: 60, w: 32, h: 700, g: 34, k: .42 }, { x: 1248, y: 60, w: 40, h: 700, g: 34, k: .42 }, { x: 0, y: 692, w: 1280, h: 60, g: 20, k: .3 }, ...FURN.map(f => ({ ...f, g: 30, k: .55 }))];
