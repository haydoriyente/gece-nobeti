// Karakter portreleri ve kahraman görseli: oyundaki modellerin ince örülmüş hâli. portre.py çalıştırır.
import * as T from 'three';
import { Karakter } from '../../src/sahne/karakter.js';
import { Efekt } from '../../src/sahne/efekt.js';
import { yuzDoku } from '../../src/sahne/yuz.js';
import { Canli } from '../../src/sahne/canlandir.js';
import { ORT } from '../../src/sahne/golge.js';
import { OLCEK } from '../../src/sahne/ayar.js';

const cv = document.querySelector('canvas'), R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setClearColor(0, 0);
const tek = (v, t) => { const d = new T.DataTexture(new Uint8Array(v), 1, 1); d.needsUpdate = true; return d; }; ORT.tIsik.value = tek([0, 0, 0, 0]); ORT.tDip.value = tek([255, 255, 255, 255]); ORT.uVin.value = 0;
// ışık: sol üstten soğuk ay, karşıdan sıcak dolgu
ORT.uGok.value.set('#a7aee0').multiplyScalar(.98); ORT.uYer.value.set('#8a6a78').multiplyScalar(.9); ORT.uAy.value.set('#dfe5ff').multiplyScalar(.95); ORT.uAyYon.value.set(-.55, .8, .30).normalize();
const yuz = yuzDoku(2), kar = {}, can = {}; const al = i => { if (!kar[i]) { kar[i] = new Karakter(i, yuz, .62); can[i] = new Canli(kar[i], i); } return kar[i]; };
const bos = () => { const o = {}; for (const k in can[Object.keys(can)[0]].p) o[k] = 0; o.sq = o.olc = 1; o.egim = 0; o.al = .8; o.kLz = .16; o.kRz = -.16; o.kul = -.05; return o; };
const TAU = Math.PI * 2;
const POZ = {
  mutlu: (i, h) => { if (i === 5) { h.kLz = .45; h.oLx = -.25; h.kRx = -.55; h.oRx = -.80; h.kRz = .15; h.bz = .07; return ['dAcik', 'gulum']; } const P = [() => { h.kRz = -1.25; h.kRx = -.75; h.ez = .06; h.bz = -.08; h.kLz = .35; }, () => { h.kLx = -1.3; h.kRx = -1.3; h.kLz = -.35; h.kRz = .35; h.bz = .12; }, () => { h.kLz = 1.25; h.kRz = -1.25; h.kLx = h.kRx = -.6; h.lLz = .16; h.lRz = -.16; h.sq = 1.03; }, () => { h.kLz = .75; h.kLx = .5; h.kRz = -.75; h.kRx = .5; h.ex = -.08; h.lLz = .10; h.lRz = -.10; }, () => { h.kLz = 1.25; h.kLx = -.75; h.bz = .14; h.ez = -.06; h.kuy = .3; h.kRz = -.4; }]; P[i](); return [['acik', 'acik', 'mutlu', 'cin', 'wink'][i], ['sirit', 'gulum', 'kahkaha', 'yan', 'sirit'][i]]; },
  saskin: (i, h) => { h.sq = 1.05; h.kLz = 1.05; h.kRz = -1.05; h.kLx = -.5; h.kRx = -.5; h.kul = .25; h.al = .9; if (i === 5) { h.kRx = -.7; h.kRz = 0; h.oRx = -.8; h.kLz = .9; h.kLx = -1.2; h.oLx = -.9; h.kul = 0; } return [i === 5 ? 'dSaskin' : 'saskin', 'o']; },
  uyku: (i, h) => { h.bz = .30; h.bx = .20; h.ex = .06; h.ez = .05; h.kul = -.55; h.kLz = .02; h.kRz = -.02; h.sq = .97; h.kuy = -.3; if (i === 5) { h.kRx = -.12; h.oRx = -.15; } return [i === 5 ? 'dKirp' : 'uyku', 'uyku']; },
  kizgin: (i, h) => { h.ex = .10; h.bx = -.02; h.kLz = .55; h.kRz = -.55; h.kLx = .35; h.kRx = .35; h.sq = .97; h.kul = -.35; h.lLz = .12; h.lRz = -.12; if (i === 5) { h.kiz = .9; h.kLx = -2.5; h.kLz = .55; h.oLx = -.3; h.kRx = -.7; h.oRx = -.75; h.kRz = .1; return ['dKizgin', 'bagir']; } return ['kizgin', i === 1 || i === 4 ? 'uzgun' : 'dis']; },
};
const sahne = new T.Scene(), ay = new T.DirectionalLight('#fff', 1); sahne.add(ay);
function dur(i, h, goz, agiz, yon, kos = 0, faz = 0, x = 0, z = 0) { al(i); const c = can[i]; c.x = x; c.z = z; c.yon = yon; c.dH = 0; c.faz = faz; c.kos = kos; c.ax = c.az = 0; c.uygula(h, 6, 100, kos, 1, i === 5); c.yuz(goz, agiz); sahne.add(kar[i].grup); return c; }
const camIsigi = (v, k, b) => { const c = new T.Mesh(new T.PlaneGeometry(b, b), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vU; void main(){ float d = length(vU - .5) * 2., a = max(0., 1. - d); gl_FragColor = vec4(1., .93, .74, min(1., a * a * 1.1 + smoothstep(.30, .22, d))); }' })); c.position.copy(v); c.quaternion.copy(k.quaternion); c.renderOrder = 6; return c; }; // fenerin yanan camı
window.portre = (i, m, boy) => {
  al(i); for (const q in kar) kar[q].grup.visible = false; const h = bos(), [g, a] = POZ[m](i, h); dur(i, h, g, a, i === 5 ? .42 : -.38); kar[i].grup.visible = true;
  R.setSize(boy, boy, false); ORT.uEkr.value.set(boy, boy); const eg = 15 * Math.PI / 180, B = 126, k = new T.OrthographicCamera(-B / 2, B / 2, B, 0, 1, 2000); // ortak ölçek: 126 sim birimi = tuval; taban y=300/320
  k.top = B * 300 / 320; k.bottom = -B * 20 / 320; k.updateProjectionMatrix(); k.position.set(0, Math.sin(eg) * 600, Math.cos(eg) * 600); k.lookAt(0, 0, 0); k.updateMatrixWorld(); kar[i].grup.updateMatrixWorld(true);
  const v = new T.Vector3().setFromMatrixPosition(kar[i].kemik[2].matrixWorld); kar[i].grup.position.x -= v.x * (i === 5 ? 1 : 1) + 0; // baş ortada
  let c = null; if (i === 5 && m !== 'uyku') { sahne.updateMatrixWorld(true); c = camIsigi(new T.Vector3(-.30, -.66, .33).applyMatrix4(kar[5].kemik[13].matrixWorld), k, m === 'kizgin' ? 30 : 32); if (m === 'kizgin') c.material.fragmentShader = c.material.fragmentShader.replace('1., .93, .74', '1., .62, .50'); sahne.add(c); }
  R.render(sahne, k); if (c) sahne.remove(c); return cv.toDataURL('image/png');
};

// Kahraman: doktor fenerle peşlerinde, çocuklar gülerek dağılıyor
const isinMalz = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vU; void main(){ float y = abs(vU.y - .5) * 2.; float a = pow(1. - vU.x, 1.25) * smoothstep(1., .25, y) * .85; gl_FragColor = vec4(1., .86, .62, a * .72); }' });
const golgeM = new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: isinMalz.vertexShader, fragmentShader: 'varying vec2 vU; void main(){ float d = length(vU - .5) * 2.; float a = max(0., 1. - d); gl_FragColor = vec4(.03, .03, .09, a * a * .75); }' });
// Açılışın kahramanı: tepesi atmış doktor, alevi ve kulak dumanıyla
window.ofke = boy => {
  al(5); for (const q in kar) kar[q].grup.visible = false; const h = bos(); POZ.kizgin(5, h); h.kiz = 1; h.ex = .06; h.kLx = -2.6; h.kLz = .62; h.kRx = -.95; h.oRx = -.7; dur(5, h, 'dKizgin', 'bagir', .22); kar[5].grup.visible = true; sahne.updateMatrixWorld(true);
  R.setSize(boy, boy, false); ORT.uEkr.value.set(boy, boy); const eg = 13 * Math.PI / 180, B = 166, k = new T.OrthographicCamera(-B / 2, B / 2, B * 300 / 320, -B * 20 / 320, 1, 2000); k.position.set(0, Math.sin(eg) * 600, Math.cos(eg) * 600); k.lookAt(0, 0, 0); k.updateMatrixWorld();
  const e = new Efekt(sahne), v = new T.Vector3().setFromMatrixPosition(kar[5].kemik[2].matrixWorld), A = [['#ff2f0e', 1, 0], ['#ff8a12', .68, 7], ['#ffe06a', .38, 13]]; for (const c of [e.top, e.yildiz, e.alev, e.golge, e.halka, e.hale]) c.bas();
  const L = [[0, 30, 1.25, 0], [-13, 27, .98, .28], [13, 27, 1.02, -.28], [-23, 19, .78, .62], [23, 19, .74, -.62], [-7, 24, .8, .1], [8, 24, .76, -.12]]; for (const [x, y, b, rz] of L) for (const [r, q, on] of A) e.alev.koy(v.x + x, v.y + y - 3 - (1 - q) * 2, v.z - 6 + on * (b > .9 ? 1.9 : 1.2), [30 * q * b, 48 * b * (q * .8 + .14), 30 * q * b], r, 0, 0, rz);
  for (const s of [-1, 1]) for (const [x, y, r] of [[25, 11, 4.6], [33, 13, 6], [43, 12, 7], [52, 17, 8.2], [59, 25, 6.6], [48, 23, 5.4], [64, 14, 4.6]]) e.top.koy(v.x + s * x, v.y + y, v.z + 2, r, '#f4f1ff');
  for (const [x, y, r] of [[-30, 70, 1.5], [26, 78, 1.8], [-12, 90, 1.3], [40, 60, 1.2], [6, 84, 1]]) e.top.koy(v.x + x, v.y + y - 8, v.z, r, '#ffb52e');
  e.top.bit(); e.alev.bit(); R.render(sahne, k); for (const c of [e.top, e.yildiz, e.alev, e.golge, e.halka, e.hale]) sahne.remove(c.ag); return cv.toDataURL('image/png');
};
window.kahraman = (w, hh) => {
  for (let i = 0; i < 6; i++) { al(i); kar[i].grup.visible = true; } const G = new T.Group(); sahne.add(G); const golge = (x, z, r) => { const m = new T.Mesh(new T.PlaneGeometry(r * 2, r * 1.6).rotateX(-Math.PI / 2), golgeM); m.position.set(x, .5, z); m.renderOrder = -1; G.add(m); };
  let h = bos(); h.ex = .16; h.kRx = -.95; h.kRz = .12; h.oRx = -.45; h.kLz = 1.45; h.kLx = -.9; h.oLx = -.4; h.bz = .05; h.by = -.15; h.al = .9; dur(5, h, 'dSaskin', 'bagir', .45, .8, .9, -8, -34); golge(-8, -34, 36);
  h = bos(); h.ex = .20; h.by = -.80; h.bz = -.10; h.kLz = .7; h.kRz = -.7; h.kul = -.5; dur(0, h, 'mutlu', 'kahkaha', 1.05, 1, 1.0, 144, 22); golge(144, 22, 30);
  h = bos(); h.ex = .10; h.by = .60; h.kLz = 1.1; h.kRz = -1.1; h.kLx = h.kRx = -.7; h.kul = -.4; dur(1, h, 'mutlu', 'kahkaha', -.90, 1, 2.2, -128, 34); golge(-128, 34, 30);
  h = bos(); h.y = .55; h.kLz = 1.35; h.kRz = -1.35; h.kLx = h.kRx = -.4; h.lLz = .85; h.lRz = -.85; h.lL = h.lR = -.5; h.sq = 1.06; h.by = .35; dur(2, h, 'mutlu', 'sirit', -.30, 0, 0, -88, -88); golge(-88, -88, 26);
  h = bos(); h.y = .22; h.kRx = -.7; h.kRz = -1.25; h.kLz = 1.1; h.ex = -.08; h.ew = .3; h.by = -.45; h.bz = .08; dur(3, h, 'cin', 'sirit', -.35, .3, .6, 92, -104); golge(92, -104, 28);
  h = bos(); h.ex = .24; h.kLz = .6; h.kRz = -.6; h.by = -.15; h.bz = -.08; h.kul = -.3; dur(4, h, 'wink', 'sirit', .28, 1, 4.0, 46, 90); golge(46, 90, 30);
  R.setSize(w, hh, false); ORT.uEkr.value.set(w, hh); const k = new T.PerspectiveCamera(24, w / hh, 10, 4000), eg = 14 * Math.PI / 180, D = 560; k.position.set(4, 46 + Math.sin(eg) * D, Math.cos(eg) * D); k.lookAt(4, 44, 0); k.updateMatrixWorld(); sahne.updateMatrixWorld(true);
  const v = new T.Vector3(-.30, -.66, .33).applyMatrix4(kar[5].kemik[13].matrixWorld), u = new T.Vector3(.80, -.09, .58).normalize(), n = new T.Vector3().crossVectors(u, k.position.clone().sub(v)).normalize(), L = 300, a = v.clone().addScaledVector(u, 1), g = new T.BufferGeometry(), P = [], U = [], I = []; for (let i = 0; i <= 12; i++) for (const e of [-1, 1]) { const q = i / 12, p = a.clone().addScaledVector(u, q * L).addScaledVector(n, e * (6 + q * 74)); P.push(p.x, p.y, p.z); U.push(q, e * .5 + .5); if (i < 12 && e < 0) { const o = i * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); const m = new T.Mesh(g, isinMalz); m.renderOrder = 5; m.frustumCulled = false; G.add(m);
  G.add(camIsigi(v.addScaledVector(u, 3), k, 46));
  R.render(sahne, k); sahne.remove(G); return cv.toDataURL('image/png');
};
window.hazir = true; window._p = { al, dur, bos, sahne, R, kar, can, T, ORT, OLCEK, cv, POZ };
