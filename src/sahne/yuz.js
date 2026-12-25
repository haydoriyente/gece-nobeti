// Yüz dokusu: gözler (24 hücre, 256×128) ve ağızlar (16 hücre, 128×128) tek tuvalde.
import * as T from 'three';
export const GOZ = { acik: 0, kirp: 1, mutlu: 2, saskin: 3, kizgin: 4, sersem: 5, sikik: 6, yorgun: 7, cin: 8, korku: 9, uyku: 10, aglak: 11, dAcik: 12, dKizgin: 13, dSaskin: 14, dMutlu: 15, dKirp: 16, wink: 17, dSersem: 18, dSikik: 19 };
export const AGIZ = { gulum: 0, sirit: 1, o: 2, duz: 3, feryat: 4, dis: 5, yan: 6, uyku: 7, siskin: 8, dil: 9, dalga: 10, bagir: 11, uzgun: 12, esne: 13, konus: 14, kahkaha: 15 };
const K = '#1b1130', KASI = '#3a2230', P2 = Math.PI * 2;
export const gozHucre = (i, v) => v.set((i % 4) / 4, 1 - ((i >> 2) + 1) / 8, 1 / 4, 1 / 8);
export const agizHucre = (i, v) => v.set((i % 8) / 8, 1 - .75 - ((i >> 3) + 1) / 8, 1 / 8, 1 / 8);

export function yuzDoku(k = 1) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024 * k; const g = cv.getContext('2d'); g.lineCap = g.lineJoin = 'round';
  const el = (x, y, a, b, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, P2); g.fill(); };
  const ciz = (w, c, ...q) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(q[0], q[1]); q.length === 6 ? g.quadraticCurveTo(q[2], q[3], q[4], q[5]) : g.lineTo(q[2], q[3]); g.stroke(); };
  const huc = (i, fn) => { g.save(); g.setTransform(k, 0, 0, k, (i % 4) * 256 * k, (i >> 2) * 128 * k); g.beginPath(); g.rect(2, 2, 252, 124); g.clip(); g.translate(128, 66); fn(); g.restore(); };
  const ahuc = (i, fn) => { g.save(); g.setTransform(k, 0, 0, k, (i % 8) * 128 * k, (768 + (i >> 3) * 128) * k); g.beginPath(); g.rect(2, 2, 124, 124); g.clip(); g.translate(64, 60); fn(); g.restore(); };
  const X = 57, iki = fn => { for (const e of [-1, 1]) { g.save(); g.translate(e * X, 0); fn(e); g.restore(); } };
  // canlı oyuncak göz: koyu oval, altta ılık yansıma, üstte iri parıltı
  const goz = (a = 21, b = 30, e = 1) => { el(0, 0, a, b, K); const d = g.createRadialGradient(0, b * .55, 1, 0, b * .55, a * 1.1); d.addColorStop(0, '#8a5a78'); d.addColorStop(1, '#8a5a7800'); g.save(); g.beginPath(); g.ellipse(0, 0, a - 2, b - 2, 0, 0, P2); g.clip(); g.fillStyle = d; g.fillRect(-a, 0, 2 * a, b); g.restore(); el(-a * .26, -b * .38, a * .40, b * .32, '#fff', -.3); el(a * .34, b * .36, a * .17, b * .13, '#ffffffcc'); };
  const ak = (a, b, p, q = 0) => { el(0, 0, a, b, K); el(0, 0, a - 4, b - 4, '#fff'); el(0, q, p, p * 1.15, K); el(-p * .3, q - p * .4, p * .34, p * .34, '#fff'); };
  const kas = (e, x0, y0, x1, y1, w = 8, c = KASI) => ciz(w, c, e * x0, y0, e * (x0 + x1) / 2, (y0 + y1) / 2 - 3, e * x1, y1); // iç uç x0
  const kapak = (e, y0, y1, c = '#0000') => { g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(-40, -60); g.lineTo(40, -60); g.lineTo(40, e > 0 ? y1 : y0); g.lineTo(-40, e > 0 ? y0 : y1); g.fill(); g.globalCompositeOperation = 'source-over'; };
  const cizgiKapak = (e, y0, y1, w = 7) => ciz(w, K, -24, e > 0 ? y0 : y1, 24, e > 0 ? y1 : y0);
  const torba = (e, y = 34) => ciz(5, '#8b5b7a88', -17, y, 0, y + 11, 18, y - 1);

  huc(GOZ.acik, () => iki(e => { goz(); kas(e, -8, -44, 16, -42, 7, '#3a223099'); }));
  huc(GOZ.kirp, () => iki(() => ciz(9, K, -21, 2, 0, 15, 21, 2)));
  huc(GOZ.mutlu, () => iki(e => { ciz(10, K, -22, 11, 0, -26, 22, 11); }));
  huc(GOZ.saskin, () => iki(e => { ak(28, 35, 13); kas(e, -10, -50, 18, -46, 7); }));
  huc(GOZ.kizgin, () => iki(e => { goz(23, 29); kapak(-e, -4, -22); ciz(11, K, -e * 26, -2, e * 26, -24); }));
  huc(GOZ.sersem, () => iki(() => { g.strokeStyle = K; g.lineWidth = 6.5; g.beginPath(); for (let t = 0; t < 15; t += .2) { const r = 2 + t * 1.75; g.lineTo(Math.cos(t) * r, Math.sin(t) * r * 1.05); } g.stroke(); }));
  huc(GOZ.sikik, () => iki(e => { ciz(10, K, -e * 20, -15, e * 17, 0); ciz(10, K, e * 17, 0, -e * 20, 15); }));
  huc(GOZ.yorgun, () => iki(e => { goz(22, 28); kapak(e, -3, 1); cizgiKapak(e, -3, 1, 9); torba(e, 33); }));
  huc(GOZ.cin, () => iki(e => { goz(23, 28); if (e > 0) { kapak(e, -8, -15); cizgiKapak(e, -8, -15, 9); kas(1, -18, -34, 24, -46, 9); } else { kapak(e, -3, -13); cizgiKapak(e, -3, -13, 9); kas(1, -24, -24, 20, -17, 9); } }));
  huc(GOZ.korku, () => iki(e => { ak(29, 36, 8.5, 2); kas(e, -20, -58, 20, -42, 8); }));
  huc(GOZ.uyku, () => iki(() => { ciz(10, K, -22, 4, 0, 21, 22, 4); ciz(6, K, 20, 6, 27, 11); }));
  huc(GOZ.aglak, () => iki(e => { ciz(10, K, -23, -2, 0, 16, 23, -2); kas(e, -20, -40, 18, -26, 9); el(-e * 2, 20, 8, 9, '#bfeaff'); }));
  huc(GOZ.wink, () => iki(e => { if (e < 0) goz(); else ciz(10, K, -22, 10, 0, -22, 22, 10); }));
  huc(GOZ.dAcik, () => iki(e => { goz(22, 30); kapak(e, -23, -13); cizgiKapak(e, -23, -13, 7); torba(e, 35); kas(e, -17, -51, 19, -43, 8, '#4a2a22'); }));
  huc(GOZ.dKirp, () => iki(e => { ciz(9, K, -21, 2, 0, 13, 21, 2); torba(e, 28); kas(e, -17, -45, 19, -38, 8, '#4a2a22'); }));
  huc(GOZ.dKizgin, () => iki(e => { el(0, 0, 27, 27, '#fff'); g.lineWidth = 6; g.strokeStyle = K; g.stroke(); el(-e * 3, 3, 9, 10, '#a3101c'); kapak(-e, 1, -20); ciz(15, '#3a1512', -e * 30, 3, e * 28, -30); }));
  huc(GOZ.dSaskin, () => iki(e => { ak(27, 33, 11); torba(e, 40); kas(e, -14, -52, 18, -48, 8, '#4a2a22'); }));
  huc(GOZ.dMutlu, () => iki(e => { ciz(10, K, -21, 9, 0, -21, 21, 9); torba(e, 25); kas(e, -18, -36, 18, -34, 8, '#4a2a22'); }));
  huc(GOZ.dSersem, () => iki(e => { ciz(9, K, -16, -16, 16, 16); ciz(9, K, 16, -16, -16, 16); torba(e, 32); }));
  huc(GOZ.dSikik, () => iki(e => { ciz(10, K, -e * 20, -13, e * 17, 0); ciz(10, K, e * 17, 0, -e * 20, 13); torba(e, 30); kas(e, -20, -26, 18, -36, 9, '#4a2a22'); }));

  const DIL = '#ff7f8e', IC = '#5a1230', dis = (x, y, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 3) : g.rect(x, y, w, h); g.fill(); };
  const oyuk = (yol, dl) => { g.save(); g.fillStyle = IC; g.beginPath(); yol(); g.closePath(); g.fill(); g.clip(); dl && dl(); g.restore(); };
  const D = (w, h, u = 0) => () => { g.moveTo(-w, -u); g.quadraticCurveTo(0, -u - 5, w, -u); g.bezierCurveTo(w * .95, h, -w * .95, h, -w, -u); };
  ahuc(AGIZ.gulum, () => ciz(7, K, -17, -6, 0, 12, 17, -6));
  ahuc(AGIZ.sirit, () => oyuk(D(27, 36, 8), () => { dis(-24, -16, 48, 14); el(0, 26, 17, 12, DIL); }));
  ahuc(AGIZ.o, () => oyuk(() => g.ellipse(0, 0, 11, 14, 0, 0, P2), () => el(0, 12, 8, 6, DIL)));
  ahuc(AGIZ.duz, () => ciz(7, K, -13, 0, 13, 1));
  ahuc(AGIZ.feryat, () => oyuk(() => { g.moveTo(-34, 24); g.bezierCurveTo(-40, -34, 40, -34, 34, 24); g.quadraticCurveTo(0, 38, -34, 24); }, () => { el(0, 27, 24, 15, DIL); dis(-17, -26, 34, 11); }));
  ahuc(AGIZ.dis, () => { g.fillStyle = '#fff'; g.strokeStyle = K; g.lineWidth = 6; g.beginPath(); g.moveTo(-26, -8); g.quadraticCurveTo(0, -16, 26, -8); g.quadraticCurveTo(30, 12, 22, 13); g.quadraticCurveTo(0, 6, -22, 13); g.quadraticCurveTo(-30, 12, -26, -8); g.fill(); g.stroke(); ciz(4, K, -24, 1, 0, -4, 24, 1); for (const x of [-11, 1, 13]) ciz(3.5, K, x, -11, x, 9); });
  ahuc(AGIZ.yan, () => { ciz(8, K, -16, 4, 6, 11, 20, -9); ciz(6, K, 16, -13, 25, -7); });
  ahuc(AGIZ.uyku, () => { oyuk(() => g.ellipse(2, 0, 8, 9, 0, 0, P2)); });
  ahuc(AGIZ.siskin, () => { ciz(7, K, -7, 2, 0, -5, 7, 2); ciz(5, '#c2574f', -15, -7, -19, 1, -15, 9); ciz(5, '#c2574f', 15, -7, 19, 1, 15, 9); });
  ahuc(AGIZ.dil, () => { oyuk(D(19, 24, 6), () => 0); el(3, 17, 11, 15, DIL); ciz(3.5, '#d9566a', 3, 8, 3, 20); });
  ahuc(AGIZ.dalga, () => { g.strokeStyle = K; g.lineWidth = 7; g.beginPath(); for (let x = -22; x <= 22; x += 2) g.lineTo(x, Math.sin(x * .42) * 5); g.stroke(); });
  ahuc(AGIZ.bagir, () => oyuk(() => { g.moveTo(-36, -18); g.quadraticCurveTo(0, -36, 36, -18); g.bezierCurveTo(44, 44, -44, 44, -36, -18); }, () => { dis(-31, -28, 62, 15); el(0, 30, 23, 15, DIL); }));
  ahuc(AGIZ.uzgun, () => ciz(7, K, -15, 7, 0, -9, 15, 7));
  ahuc(AGIZ.esne, () => oyuk(() => g.ellipse(0, 3, 18, 24, 0, 0, P2), () => el(0, 22, 14, 11, DIL)));
  ahuc(AGIZ.konus, () => oyuk(D(17, 21, 3), () => el(0, 15, 11, 8, DIL)));
  ahuc(AGIZ.kahkaha, () => oyuk(D(33, 46, 13), () => { dis(-29, -20, 58, 15); el(0, 31, 21, 15, DIL); }));

  const t = new T.CanvasTexture(cv); t.premultiplyAlpha = true; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}
