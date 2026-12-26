// Yaramazlıklar ve olaylar: her birinin kapalı/açık hâli ve kendi sıcak ışığı vardır.
import * as T from 'three';
import { Yigin } from './geo.js';
import { FURN, SPOTS, PHONE, TEA, CAB, PUDDLE, KUZEY, izl, kis, yum } from './ayar.js';
import { servisMalz, ORT } from './golge.js';
import { R, yatak, YORGAN } from './servis.js';

export const SICAK = { zil: '#ff3b30', duvar: '#c05cff', oyuncak: '#ffb81a', sebil: '#2f9dff', yatak: '#ff4f3a', tv: '#ff3f7e', kasik: '#ff7a1c', kale: '#e06bff', telefon: '#ff5a4a', cay: '#ffa04a', dolap: '#38e0c0' };
const f = i => FURN[i], orta = q => [q.x + q.w / 2, q.y + q.h / 2];
const ag = (kur, malz, golge = true) => /* golge: yalnız iri parçalar */ { const y = new Yigin(); kur(y); const m = new T.Mesh(y.bitir(), malz || servisMalz()); m.castShadow = golge; m.receiveShadow = true; return m; };
const esne = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + Math.pow(2, -9 * t) * Math.sin((t * 9 - .75) * 2.1) * .55 * (t < .06 ? t / .06 : 1) - (t < .12 ? (1 - t / .12) : 0); // yaylı açılış
const SCR = /* glsl */`varying vec2 vU; uniform float uZaman, uAc; float kare(vec2 p, vec2 b){ vec2 d = abs(p) - b; return step(max(d.x, d.y), 0.); }
void main(){ vec2 p = vU * 2. - 1.; p.x *= 1.55; float t = uZaman; vec3 c = mix(vec3(.95, .10, .32), vec3(1., .42, .20), step(.0, sin(atan(p.y, p.x) * 8. + t * 3.)));
  vec2 q = p - vec2(sin(t * 5.) * .10, abs(sin(t * 7.)) * .16 - .06); float r = length(q); c = mix(c, vec3(1., .93, .55), step(r, .62)); c = mix(c, vec3(.16, .03, .12), step(length((q - vec2(-.22, .16)) * vec2(1., .7)), .09) + step(length((q - vec2(.22, .16)) * vec2(1., .7)), .09)); c = mix(c, vec3(.16, .03, .12), step(length((q - vec2(0., -.10)) * vec2(.8, 1.)), .30) * step(q.y, -.08));
  c = mix(c, vec3(1., .35, .45), step(length((q - vec2(0., -.36)) * vec2(.9, 1.2)), .15) * step(length((q - vec2(0., -.10)) * vec2(.8, 1.)), .30));
  c *= .92 + .08 * sin(vU.y * 90. + t * 20.); vec3 k = vec3(.02, .025, .06) + vec3(.05, .07, .13) * smoothstep(.9, .0, length(p - vec2(-.6, .5))); gl_FragColor = vec4(mix(k, c * 1.05, uAc), 1.);
  #include <colorspace_fragment>
}`;

export function yaramazlikKur(sahne, isik) {
  const L = {}, ekle = (id, o) => { L[id] = { ac: 0, ivme: 0, once: false, ...o }; for (const m of o.ag || []) sahne.add(m); return L[id]; };
  const isikli = (id, x, y, r, guc) => ({ l: isik.ekle(id, x, y, r, SICAK[id]), guc });
  const S = id => SPOTS.find(s => s.id === id) || { x: 640, y: 400 };

  // zil: duvarda alarm zili
  { const s = S('zil'), taban = ag(y => { y.kutu(s.x, 46, 109, 34, 34, 5, { c: '#8c93b6', b: 3 }); y.donel(0, 0, 0, [[0, 0], [5, 0], [5, 3], [0, 3]], { c: R.koyu }); }), can = ag(y => { y.donel(0, 0, 0, [[0, 11], [4, 10.6], [9, 8.4], [12, 4.6], [13.4, .6], [14.4, 0], [13, -.6], [0, -.6]].reverse(), { c: '#b9553f', g: .8, seg: 20 }); y.kure(0, 11, 0, 2.6, { c: '#d9dcec', g: .8, u: 8, v: 6 }); }, null, false);
    can.rotation.x = Math.PI / 2; can.position.set(s.x, 63, 112); taban.updateMatrix();
    ekle('zil', { ag: [taban, can], ...isikli('zil', s.x, 128, 250, 1.15), kare(o, t, dt) { can.rotation.z = Math.sin(t * 60) * .10 * o.ac; can.position.x = s.x + Math.sin(t * 73) * 1.5 * o.ac; can.scale.setScalar(1 + .10 * o.ac + Math.sin(t * 31) * .05 * o.ac); can.material.uniforms.uVurgu.value.setRGB(.9, .10, .05).multiplyScalar(o.ac * (.55 + .45 * Math.sin(t * 14))); o.l.guc *= .72 + .28 * Math.sin(t * 14); } }); }

  // duvar: ay ışıklı boş duvara boya
  { const s = S('duvar'), X = s.x, kova = ag(y => { for (const [dx, c, r] of [[-30, '#8a7fb0', 0], [-17, '#7f86ab', 0]]) { y.donel(X + dx, 0, 121, [[0, 0], [5.6, 0], [6.4, 11], [5.4, 11], [5.2, 9], [0, 9]], { c, seg: 12 }); } y.boru([[X - 28, 10, 121], [X - 34, 20, 119]], 1.4, { c: '#a59fbd', seg: 1, yan: 6 }); }),
      p = ag(y => { const c1 = '#ff5fd2', c2 = '#a06bff', c3 = '#ff9be6', z = 109.6, e = 1, ci = (x, h, r, c, w = 2.6, n = 14) => y.boru(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * r, h + Math.sin(a) * r * .95, z]; }), w, { c, e, seg: 18, yan: 4, kapali: true }), hat = (n, c, w = 2.6) => y.boru(n.map(q => [X + q[0], q[1], z]), w, { c, e, seg: 8, yan: 4 });
        ci(X + 4, 60, 21, c1, 3.2, 18); hat([[-5, 65], [-4, 68]], c1, 3.4); hat([[12, 65], [13, 68]], c1, 3.4); hat([[-6, 55], [4, 48], [14, 55]], c1, 3); hat([[-10, 79], [-16, 90], [-3, 82]], c1, 3); hat([[11, 82], [22, 90], [18, 78]], c1, 3); // kulaklı surat
        hat([[-72, 20], [-60, 34], [-50, 18], [-38, 34], [-28, 20]], c2, 3.2); ci(X - 56, 66, 11, c3, 3, 12); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; hat([[-56 + Math.cos(a) * 16, 66 + Math.sin(a) * 16], [-56 + Math.cos(a) * 23, 66 + Math.sin(a) * 23]], c3, 2.2); }
        hat([[44, 24], [44, 48], [60, 64], [76, 48], [76, 24], [44, 24]], c2, 3); hat([[56, 24], [56, 38], [65, 38], [65, 24]], c2, 2.6); }, servisMalz(), false);
    for (let i = 0; i < p.geometry.attributes.position.count; i++) { const a = p.geometry.attributes.position; a.setZ(i, 109.2 + Math.max(0, a.getZ(i) - 109.2) * .35); }
    p.geometry.translate(-X, -10, -109); p.position.set(X + 18, 10, 109);
    kova.castShadow = false; ekle('duvar', { ag: [kova, p], ...isikli('duvar', X, 134, 270, 1.15), kare(o, t) { p.visible = o.y > .01; p.scale.set(o.y, o.y, 1); p.material.uniforms.uIsima.value = .8 + .2 * Math.sin(t * 3); } }); }

  // oyuncak: sandık açılır, oyuncaklar saçılır
  { const q = f(9), [x, z] = orta(q), s = S('oyuncak'), san = ag(y => { y.kutu(x, 0, z, q.w, 25, q.h, { c: R.ahsap, alt: R.ahsapK, b: 4 }); y.kutu(x, 5, z + q.h / 2, q.w - 16, 14, 2, { c: '#857e9b', b: 1 }); for (const e of [-1, 1]) y.kutu(x + e * (q.w / 2 - 1), 12, z, 4, 4, 15, { c: R.koyu, b: 1.4 }); y.kutu(x, 24.2, z, q.w - 9, 1.2, q.h - 9, { c: '#2a2744', b: .4 }); }), kap = ag(y => { y.kutu(0, 0, q.h / 2, q.w + 3, 7, q.h + 3, { c: '#8f88a6', b: 3.4, g: .2 }); y.kutu(0, -2, q.h + 1, 12, 6, 3, { c: '#b7bcd4', b: 1.2 }); }); kap.position.set(x, 25, z - q.h / 2);
    const oy = ag(y => { const A = '#ffc21a', B = '#ff8f3d', C = '#ffe38a', D = '#ff6f5a'; y.kure(-34, 13, 26, 13, { c: D, g: .6, u: 14, v: 9 }); y.boru(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283; return [-34 + Math.cos(a) * 12.7, 13 + Math.sin(a) * 5, 26 + Math.sin(a) * 11.7]; }), 1.7, { c: C, seg: 18, yan: 4, kapali: true });
      for (const [a, h, b, r, c] of [[6, 0, 18, .3, A], [24, 0, 24, -.4, B], [15, 14, 20, .7, C], [48, 0, 6, .5, D], [-8, 0, 44, .9, A], [36, 0, 48, .2, C]]) y.kutu(a, h, b, 14, 14, 14, { c, b: 3, ry: r, g: .3 });
      const h = [[9, 3.8], [7.6, 3.6], [6, 3.4]]; h.forEach(([r, k], i) => y.boru(Array.from({ length: 10 }, (_, j) => { const a = j / 10 * 6.283; return [-56 + Math.cos(a) * r, 4 + i * 7, 2 + Math.sin(a) * r]; }), k, { c: [A, D, B][i], seg: 14, yan: 5, kapali: true })); y.kure(-56, 26, 2, 4.6, { c: C, u: 10, v: 7 }); });
    oy.position.set(s.x - 6, 0, s.y - 22);
    ekle('oyuncak', { ag: [san, kap, oy], ...isikli('oyuncak', s.x - 8, s.y + 4, 280, 1.15), kare(o, t) { kap.rotation.x = -o.y * 1.25; oy.visible = o.y > .01; oy.scale.set(.4 + .6 * o.y, o.y, .4 + .6 * o.y); } }); }

  // sebil ve su birikintisi
  { const q = f(11), [x, z] = orta(q), g = ag(y => { y.kutu(x, 0, z, q.w, 40, q.h, { c: '#8088ac', alt: '#666e94', b: 5, g: .3 }); y.kutu(x, 38, z, q.w - 4, 5, q.h - 4, { c: '#a2a9cb', b: 2 }); y.donel(x, 42, z, [[6, 0], [6, 3], [12.5, 8], [13, 20], [12.5, 22], [13, 24], [13, 31], [10, 35], [0, 36]], { c: '#7d9fd0', alt: '#5d7db4', g: 1, e: .15, seg: 16 }); y.kutu(x + q.w / 2 - 1, 22, z, 3, 13, 20, { c: '#4f567c', b: 1.2 }); y.kutu(x + q.w / 2 + 3, 28, z + 3, 7, 3.4, 4, { c: '#c3c8de', b: 1 }); y.kutu(x + q.w / 2 + 3, 14, z, 10, 2.5, 20, { c: '#a2a9cb', b: 1 }); });
    const su = new T.Mesh(new T.PlaneGeometry(PUDDLE.r * 2.5, PUDDLE.r * 2.1).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uZaman: ORT.uZaman, uAc: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU = position.xz / 62.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 vU; uniform float uZaman, uAc; void main(){ float a = atan(vU.y, vU.x), r = length(vU * vec2(1., 1.18)) / (.86 + .07 * sin(a * 3. + 1.) + .05 * sin(a * 5. - uZaman * .7)) / max(uAc, .01); float k = 1. - smoothstep(.96, 1., r); if (k <= 0.) discard; float d = sin(length(vU - vec2(-.75, -.05)) * 26. - uZaman * 7.) * .5 + .5; vec3 c = mix(vec3(.05, .28, .72), vec3(.10, .48, .95), d * .5); c += vec3(.55, .80, 1.) * smoothstep(.90, .955, r) * .55; c += vec3(.8, .95, 1.) * smoothstep(.93, .98, sin(vU.x * 9. + vU.y * 5. + uZaman * 1.6) * sin(vU.y * 13. - uZaman * 1.1)) * .8; gl_FragColor = vec4(c, k * .86);\n#include <colorspace_fragment>\n}` }));
    su.position.set(PUDDLE.x, 1.2, PUDDLE.y); su.renderOrder = 1; const ak = ag(y => { y.boru([[x + 21, 28, z + 3], [x + 26, 24, z + 3], [x + 30, 12, z + 3], [x + 32, 1, z + 3]], 2.6, { c: '#8fd4ff', e: .5, g: 1, seg: 8, yan: 6 }); }, null, false);
    ekle('sebil', { ag: [g, su, ak], ...isikli('sebil', PUDDLE.x - 20, PUDDLE.y, 250, .95), kare(o, t) { su.visible = o.ac > .01; su.material.uniforms.uAc.value = o.ac; ak.visible = o.ac > .1; ak.scale.x = 1; ak.position.x = Math.sin(t * 30) * .3; } }); }

  // yatak: trambolin
  { const q = f(5), x = q.x + q.w / 2, z = q.y + q.h / 2, kar = ag(y => yatak(y, q, YORGAN[5], false)), dos = ag(y => { y.kutu(0, 0, 0, q.w - 8, 10, q.h - 9, { c: R.carsaf, b: 4 }); y.sis(0, 10, 13, q.w - 3, 13, q.h - 32, { c: YORGAN[5], e1: .35, e2: .22, u: 20 }); }), yas = ag(y => y.sis(0, 0, 0, 42, 13, 21, { c: R.yastik, e1: .75, e2: .55 })), yay = ag(y => { for (const a of [-20, 20]) for (const b of [-28, 4, 34]) y.boru(Array.from({ length: 19 }, (_, i) => [a + Math.cos(i * 1.4) * 5.4, i / 18 * 20, b + Math.sin(i * 1.4) * 5.4]), 1.0, { c: '#eef1ff', e: .25, g: .9, seg: 34, yan: 4 }); }, null, false);
    dos.position.set(x, 15, z); yas.position.set(x, 28, q.y + 18); yay.position.set(x, 14, z);
    ekle('yatak', { ag: [kar, dos, yas, yay], ...isikli('yatak', x, z - 34, 270, 1.1), kare(o, t) { const b = Math.abs(Math.sin(t * 5.2)), h = o.ac * (7 + 13 * b); dos.position.y = 15 + h; dos.scale.set(1, 1 - o.ac * .16 * (1 - b), 1); dos.rotation.z = Math.sin(t * 5.2) * .05 * o.ac; yay.visible = o.ac > .03; yay.scale.y = Math.max(.05, (h + 2) / 20); yas.position.y = 28 + h + o.ac * Math.max(0, Math.sin(t * 5.2 - .5)) ** 2 * 26; yas.rotation.set(Math.sin(t * 2.6) * .7 * o.ac, .2 * o.ac, Math.sin(t * 5.2) * .5 * o.ac); dos.material.uniforms.uVurgu.value.setRGB(.22, .05, .03).multiplyScalar(o.ac); } }); }

  // televizyon
  { const q = f(12), [x, z] = orta(q), g = ag(y => { y.kutu(0, 0, 0, 74, 44, 13, { c: '#39406a', alt: '#2b3157', b: 5, g: .4 }); y.kutu(0, 5, 6, 64, 35, 2, { c: '#1a1f3d', b: 1 }); for (const e of [-1, 1]) y.boru([[e * 4, 43, 0], [e * 17, 60, -2]], 1.1, { c: '#8f97bb', seg: 1, yan: 5 }); y.kure(-17, 60, -2, 2.4, { c: '#b9bfd8', u: 8, v: 6 }); y.kure(17, 60, -2, 2.4, { c: '#b9bfd8', u: 8, v: 6 }); }), ek = new T.Mesh(new T.PlaneGeometry(60, 31), new T.ShaderMaterial({ uniforms: { uZaman: ORT.uZaman, uAc: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: SCR })); ek.position.set(0, 22.5, 7.4); g.add(ek); g.position.set(x, 17, z - 2);
    ekle('tv', { ag: [g], ...isikli('tv', x, z + 34, 330, 1.3), kare(o, t) { ek.material.uniforms.uAc.value = o.ac; const j = o.ac * Math.max(0, Math.sin(t * 14)); g.scale.set(1 + j * .05, 1 - j * .05, 1); g.rotation.z = Math.sin(t * 7) * .035 * o.ac; o.l.guc *= .82 + .18 * Math.sin(t * 9) * Math.sin(t * 4.3); } }); }

  // kaşık orkestrası: tencereler zıplar, kaşıklar vurur
  { const q = f(14), [x, z] = orta(q), ten = [], T0 = [[-44, 13, '#ff8a24'], [2, 17, '#ffb347'], [48, 12, '#ff6b2c']].map(([dx, r, c]) => { const m = ag(y => { y.donel(0, 0, 0, [[0, 0], [r - 1, 0], [r, 1.5], [r, r * .95], [r + 1.4, r], [r - .4, r + 1], [r - 1.5, r * .9], [0, 3]], { c, g: .8, seg: 18 }); for (const e of [-1, 1]) y.boru([[e * (r - 1), r * .7, -4], [e * (r + 4.5), r * .75, 0], [e * (r - 1), r * .7, 4]], 1.4, { c: '#5a4a5f', seg: 8, yan: 5 }); }); m.position.set(x + dx, 30, z + 1); ten.push(m); return m; });
    const kas = [-23, 25].map((dx, i) => { const m = ag(y => { y.boru([[0, 0, 0], [0, 20, 0]], 1.5, { c: '#ffe2b0', g: .9, seg: 1, yan: 6 }); y.sis(0, 25, 0, 9, 13, 4, { c: '#ffe2b0', g: .9, e1: .9, e2: .9, u: 10, v: 7 }); }); m.position.set(x + dx, 34, z + 4); return m; });
    const dur = ag(y => { y.donel(x - 2, 30, z, [[0, 0], [10, 0], [11, 9], [9.8, 9], [0, 3]], { c: '#8f97ba', g: .6 }); for (const [a, r] of [[-4, -.35], [1, .1], [5, .5]]) { y.boru([[x + a * .6 - 2, 33, z], [x + a * 2 - 2, 48, z - 2]], 1.1, { c: '#b4bad2', seg: 1, yan: 5, g: .8 }); y.sis(x + a * 2.35 - 2, 51, z - 2, 5.5, 8, 3, { c: '#b4bad2', u: 8, v: 6, g: .8 }); } });
    [...T0, ...kas, dur].forEach(m => { m.castShadow = false; }); ekle('kasik', { ag: [dur, ...T0, ...kas], ...isikli('kasik', x + 10, z - 6, 320, 1.2), kare(o, t) { dur.visible = o.y < .5; ten.forEach((m, i) => { m.visible = o.y > .02; const v = Math.abs(Math.sin(t * 9 + i * 1.9)); m.scale.set(o.y * (1 + .07 * (1 - v)), o.y * (1 - .10 * (1 - v)), o.y * (1 + .07 * (1 - v))); m.position.y = 30 + v * 7 * o.ac; m.rotation.z = Math.sin(t * 9 + i) * .08; }); kas.forEach((m, i) => { m.visible = o.y > .02; m.scale.setScalar(Math.max(.01, o.y)); const v = Math.sin(t * 18 + i * Math.PI); m.position.y = 40 + v * 4; m.rotation.set(.2, 0, (i ? -1 : 1) * (.75 + v * .55)); }); } }); }

  // yastık kalesi: iki kişilik, büyük
  { const s = S('kale'), g = ag(y => { const P = ['#ff9ad8', '#c48bff', '#ffc4ea', '#a578ff', '#ff7fc4'], ys = (a, h, b, w, k, d, c, ry = 0, rz = 0) => y.sis(a, h, b, w, k, d, { c: P[c], e1: .7, e2: .5, ry, rz, u: 12, v: 6 });
      for (const e of [-1, 1]) { ys(e * 72, 11, 2, 40, 23, 40, e > 0 ? 3 : 0, e * -.1); ys(e * 68, 30, 0, 38, 20, 36, e > 0 ? 0 : 1, e * .15); ys(e * 88, 9, 22, 32, 18, 28, 2, e * .3); ys(e * 62, 46, -4, 32, 17, 30, e > 0 ? 2 : 4, e * -.2, e * -.12); }
      const yan = (e, q0, q1, z0, z1, c, h0 = 90) => { const V = { P: [], N: [], I: [] }, n = 3, m = 5; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const u = q0 + (q1 - q0) * i / n, v = j / m, z = z0 + (z1 - z0) * v, F = (U, Vv) => { const r = 1 - U; return [e * (2 + 64 * Math.pow(U, 1.12)), h0 * r + 6 * U - 13 * Math.sin(U * Math.PI) + (Math.abs(Vv - .5) * 2) ** 2 * 5 * r + Math.sin(Vv * 9 + U * 3) * 1.6 * U]; }, [x, h] = F(u, v), [x2, h2] = F(u + .02, v), [, h3] = F(u, v + .02); V.P.push(x, h, z); const ax = x2 - x, ay = h2 - h, bz = .02 * (z1 - z0), by = h3 - h; let nx = ay * bz * -1, ny = ax * bz, nz = -ax * by; const s2 = ny < 0 ? -1 : 1, l = Math.hypot(nx, ny, nz) || 1; V.N.push(nx * s2 / l, ny * s2 / l, nz * s2 / l); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const o = j * (n + 1) + i; e > 0 ? V.I.push(o, o + n + 1, o + 1, o + 1, o + n + 1, o + n + 2) : V.I.push(o, o + 1, o + n + 1, o + 1, o + n + 2, o + n + 1); } y.veri(V, 0, 0, 0, { c, g: .1 }); }; // çizgili battaniye çadır
      for (const e of [-1, 1]) for (let i = 0; i < 5; i++) yan(e, i / 5, (i + 1) / 5, -38, 26, i % 2 ? '#ffd6f2' : '#8d55ee');
      y.veri({ P: [-60, 6, -30, 60, 6, -30, 0, 86, -30], N: [0, 0, 1, 0, 0, 1, 0, 0, 1], I: [0, 1, 2] }, 0, 0, 0, { c: '#ff8fd6', alt: '#ff5fc0', e: .7 }); y.dort(0, 19, -4, 96, 50, { c: '#ff7fcf', e: .4 }); y.boru([[0, 89, -39], [0, 89, 27]], 2.2, { c: '#7a48d8', seg: 1, yan: 6 });
      y.boru([[0, 86, 25], [0, 112, 25]], 1.6, { c: '#ffe0f4', seg: 1, yan: 6 }); y.veri({ P: [0, 0, 0, 25, -8, 3, 0, -16, 0], N: [0, 0, 1, 0, 0, 1, 0, 0, 1], I: [0, 2, 1, 0, 1, 2] }, 1, 111, 25, { c: '#ff5fb4', e: .6 });
      for (let i = 0; i < 7; i++) { const u = i / 6 * 2 - 1, a = Math.abs(u); y.kure(u * 56, 90 * (1 - Math.pow(a, 1.05)) + 8 * a - 11 * Math.sin(a * Math.PI) + 1, 28, 2.6, { c: '#ffe9a8', e: 3, u: 7, v: 5 }); } });
    g.position.set(s.x, 0, s.y + 36); g.material.side = T.DoubleSide;
    ekle('kale', { ag: [g], ...isikli('kale', s.x, s.y - 4, 400, 1.15), kare(o, t) { g.visible = o.y > .01; g.scale.set(.5 + .5 * o.y, o.y, .5 + .5 * o.y); g.rotation.z = Math.sin(t * 2) * .008; } }); }

  // telefon, çay, ilaç dolabı: olay ışıkları
  { const q = f(7), g = ag(y => { y.kutu(0, 0, 0, 22, 7, 17, { c: '#b7bcd6', b: 2.4, g: .4 }); y.kutu(0, 6, 3, 13, 2, 8, { c: '#7f87ac', b: .8 }); }), ah = ag(y => { y.kutu(0, 0, 0, 27, 4, 6, { c: '#d5d9ea', b: 2, g: .4 }); for (const e of [-1, 1]) y.kutu(e * 10.5, -2.5, 0, 7, 5, 7.5, { c: '#d5d9ea', b: 2, g: .4 }); }); g.position.set(PHONE.x - 8, 33, q.y + q.h - 14); g.add(ah); ah.position.set(0, 9, -3.5);
    g.castShadow = ah.castShadow = false; ekle('telefon', { ag: [g], ...isikli('telefon', PHONE.x - 8, q.y + q.h + 6, 210, .95), oku: S => S.phone && S.phone.ring > 0, kare(o, t) { const v = o.ac * (Math.sin(t * 5) > -.2 ? 1 : 0); g.rotation.z = Math.sin(t * 70) * .07 * v; ah.position.y = 9 + v * (2.5 + Math.sin(t * 60) * 1.6); g.material.uniforms.uVurgu.value.setRGB(.75, .10, .05).multiplyScalar(v * .8); ah.material.uniforms.uVurgu.value.setRGB(.75, .10, .05).multiplyScalar(v * .8); o.l.guc *= .35 + .65 * v; } }); }
  { const q = f(8), g = ag(y => { y.donel(0, 0, 0, [[0, 0], [8, 0], [9, 1.4], [8, 1.8], [0, 1]], { c: '#d5d9ea', g: .6, seg: 14 }); y.donel(0, 1.4, 0, [[0, 0], [3.4, 0], [4, 3], [3.2, 7], [4.4, 12], [3.8, 12], [2.6, 7], [0, 6.8]], { c: '#ffd9b0', g: 1, seg: 12 }); y.donel(0, 2, 0, [[0, 0], [3.2, 0], [3.7, 3], [2.9, 6.6], [3.7, 9.4], [0, 9.4]], { c: '#c8390f', alt: '#e8702a', e: .7, g: 1, seg: 12 }); }); g.position.set(q.x + q.w - 13, 30, q.y + q.h - 14); g.scale.setScalar(1.25);
    g.castShadow = false; ekle('cay', { ag: [g], ...isikli('cay', q.x + q.w - 16, q.y + q.h + 8, 170, .85), oku: S => S.tea && S.tea.ready, buhar: [q.x + q.w - 13, 52, q.y + q.h - 14], kare(o) { g.visible = o.y > .02; g.scale.setScalar(1.35 * Math.max(.01, o.y)); } }); }
  { const q = f(6), x = q.x + q.w / 2, z = q.y + q.h, g = ag(y => { y.donel(0, 0, 0, [[0, -1], [9.5, -1], [10, 0], [9.5, 1], [0, 1]].map(([r, h]) => [r, h]), { c: '#59708c', seg: 18, g: .4 }); }); g.geometry.rotateX(Math.PI / 2); g.geometry.translate(x, 46, z + 2.4); const ha = ag(y => { for (const [a, b] of [[13, 4.6], [4.6, 13]]) y.kutu(x, 46 - b / 2, z + 4, a, b, 1.6, { c: '#d6dde8', e: .2, b: .8 }); }, g.material, false); g.add(ha); // ilaç dolabının camı
    g.castShadow = false; ekle('dolap', { ag: [g], ...isikli('dolap', CAB.x, z + 14, 200, .9), oku: S => S.med && S.med.on && !(S.doc && S.doc.tray), kare(o, t) { g.material.uniforms.uVurgu.value.setRGB(.04, .55, .45).multiplyScalar(o.ac * (.75 + .25 * Math.sin(t * 5))); } }); }

  return {
    L,
    kare(S, t, dt, kar) {
      for (const id in L) {
        const o = L[id], s = o.oku ? null : (S.spots || []).find(q => q.id === id), on = !!(o.oku ? o.oku(S) : s && s.on), prog = s && !on ? s.prog || 0 : 0;
        if (on !== o.once) { o.once = on; o.sure = 0; } o.sure = (o.sure || 0) + dt; o.ac = izl(o.ac, on ? 1 : prog * .28, on ? 9 : 6, dt); if (o.ac < .004) o.ac = 0;
        o.hiz = ((o.hiz || 0) + ((on ? 1 : 0) - (o.y || 0)) * 260 * dt) * Math.exp(-13 * dt); o.y = kis((o.y || 0) + o.hiz * dt, 0, 1.35); if (!on && o.y < .02 && Math.abs(o.hiz) < .3) o.y = 0; // yaylı açılış
        o.l.guc = o.guc * o.ac * (1 - .25 * kar) * (S.zincir && S.zincir.n > 1 && S.zincir.son && S.zincir.son.id === id ? 1.15 + .3 * Math.sin(t * 7) : 1); // zincirin son halkası nabız atar
        o.kare(o, t, dt);
      }
    },
  };
}
