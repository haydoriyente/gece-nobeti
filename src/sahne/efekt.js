// Efektler: parça toplar (toz, damla, köpük), yıldızlar, yer halkaları, ışık haleleri, temas gölgeleri.
// Her tür tek InstancedMesh: ekranda ne kadar olursa olsun birer çizim.
import * as T from 'three';
import { Yigin } from './geo.js';
import { servisMalz } from './golge.js';

const M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), O = new T.Vector3(), E = new T.Euler(), C = new T.Color();
export class Coklu { // renkli örnekler
  constructor(kur, n, golge = false) { const y = new Yigin(); kur(y); const g = y.bitir(); this.renk = new T.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); this.renk.setUsage(T.DynamicDrawUsage); g.setAttribute('kipRenk', this.renk); this.ag = new T.InstancedMesh(g, servisMalz({ defines: { KIP_RENK: 1 } }), n); this.ag.instanceMatrix.setUsage(T.DynamicDrawUsage); this.ag.frustumCulled = false; this.ag.castShadow = golge; this.ag.receiveShadow = true; this.n = 0; this.en = n; this.ag.count = 0; this.ag.visible = false; }
  bas() { this.n = 0; }
  koy(x, y, z, s, c, rx = 0, ry = 0, rz = 0) { if (this.n >= this.en) return; Array.isArray(s) ? O.set(...s) : O.setScalar(s); M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), O); this.ag.setMatrixAt(this.n, M); if (c) { C.set(c); this.renk.setXYZ(this.n, C.r, C.g, C.b); } else this.renk.setXYZ(this.n, 1, 1, 1); this.n++; }
  bit() { this.ag.count = this.n; this.ag.visible = this.n > 0; if (this.n) { this.ag.instanceMatrix.needsUpdate = true; this.renk.needsUpdate = true; } }
}
const LV = `attribute vec4 a1; attribute vec4 a2; varying vec2 vU; varying vec4 vA, vB; uniform float uHale; void main(){ vU = position.xz * 2.; vA = a1; vB = a2; vec4 p = instanceMatrix * vec4(position, 1.); vec4 q = modelViewMatrix * p; if (uHale > .5) { vec4 o = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); q = o + vec4(position.x * length(instanceMatrix[0].xyz), -position.z * length(instanceMatrix[2].xyz), 0., 0.); } gl_Position = projectionMatrix * q; if (uHale > .5) { vec4 y = projectionMatrix * (q + vec4(0., 0., 70., 0.)); gl_Position.z = y.z / y.w * gl_Position.w; } }`;
class Levhalar {
  constructor(n, frag, o = {}, hale = 0) { const g = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); this.a1 = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.a2 = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('a1', this.a1); g.setAttribute('a2', this.a2); this.ag = new T.InstancedMesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uHale: { value: hale } }, vertexShader: LV, fragmentShader: frag, ...o }), n); this.ag.frustumCulled = false; this.en = n; this.n = 0; this.ag.visible = false; }
  bas() { this.n = 0; }
  koy(x, y, z, w, d, ry, c, a, p = [0, 0, 0, 0]) { if (this.n >= this.en || a <= .004) return; M.compose(P.set(x, y, z), Q.setFromEuler(E.set(0, ry || 0, 0)), O.set(w, 1, d)); this.ag.setMatrixAt(this.n, M); C.set(c); this.a1.setXYZW(this.n, C.r, C.g, C.b, a); this.a2.setXYZW(this.n, ...p); this.n++; }
  bit() { this.ag.count = this.n; this.ag.visible = this.n > 0; if (this.n) { this.ag.instanceMatrix.needsUpdate = this.a1.needsUpdate = this.a2.needsUpdate = true; } }
}
const SON = '\n#include <colorspace_fragment>\n}';
export class Efekt {
  constructor(sahne, renk) {
    this.p = []; this.halkaL = []; this.sade = false; this.renk = renk;
    this.top = new Coklu(y => y.kure(0, 0, 0, 1, { u: 8, v: 6, e: .45, g: .5 }), 90); this.yildiz = new Coklu(y => { const V = { P: [], N: [], I: [] }; for (const s of [1, -1]) { const o = V.P.length / 3; V.P.push(0, 0, s * .35); V.N.push(0, 0, s); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .48 : 1; V.P.push(Math.cos(a) * r, Math.sin(a) * r, 0); V.N.push(Math.cos(a) * .5, Math.sin(a) * .5, s * .86); } for (let i = 0; i < 10; i++) s > 0 ? V.I.push(o, o + 1 + i, o + 1 + (i + 1) % 10) : V.I.push(o, o + 1 + (i + 1) % 10, o + 1 + i); } y.veri(V, 0, 0, 0, { e: 1.1 }); }, 36);
    this.alev = new Coklu(y => { const V = { P: [], N: [], I: [] }, sut = 7, dl = 9; for (let j = 0; j <= sut; j++) for (let i = 0; i <= dl; i++) { const t = j / sut, a = i / dl * Math.PI * 2, r = Math.sin(Math.PI * Math.pow(t, .62)) * .5 * (1 - t * .25); V.P.push(Math.cos(a) * r, t, Math.sin(a) * r); V.N.push(Math.cos(a) * .9, .43, Math.sin(a) * .9); } for (let j = 0; j < sut; j++) for (let i = 0; i < dl; i++) { const a = j * (dl + 1) + i, b = a + 1, c = a + dl + 1, e = c + 1; V.I.push(a, c, b, b, c, e); } y.veri(V, 0, 0, 0, { e: 1.35 }); }, 64);
    this.golge = new Levhalar(24, `varying vec2 vU; varying vec4 vA; void main(){ float d = length(vU); float a = (1. - smoothstep(.15, 1., d)); gl_FragColor = vec4(vA.rgb, a * a * vA.a);` + SON);
    this.halka = new Levhalar(28, `varying vec2 vU; varying vec4 vA, vB; void main(){ float d = length(vU), w = fwidth(d) * 1.2, k = (1. - smoothstep(1. - w - vB.y, 1., d)) * smoothstep(vB.x - w, vB.x + w, d); float a = atan(vU.x, -vU.y) / 6.28318 + .5; if (vB.z > 0.) k *= smoothstep(.0, .06, .5 - abs(fract(a * vB.z + vB.w) - .5) - .16); float ic = (1. - smoothstep(0., 1., d)) * .16; gl_FragColor = vec4(vA.rgb, (k + ic) * vA.a);` + SON);
    this.hale = new Levhalar(26, `varying vec2 vU; varying vec4 vA; void main(){ float d = length(vU), f = max(0., 1. - d); gl_FragColor = vec4(vA.rgb * f * f * vA.a, 1.);` + SON, { blending: T.AdditiveBlending, depthTest: true }, 1);
    this.golge.ag.renderOrder = 2; this.halka.ag.renderOrder = 3; this.hale.ag.renderOrder = 6;
    for (const c of [this.top, this.yildiz, this.alev, this.golge, this.halka, this.hale]) sahne.add(c.ag);
  }
  // o: {x,y,z,vx,vy,vz,s,s2,om,c,g(yerçekimi),k(sürtünme),tur:'top'|'yildiz',zemin}
  at(o) { if (this.p.length > 110) this.p.shift(); this.p.push({ vx: 0, vy: 0, vz: 0, g: 0, k: 2, s2: 0, om: .5, t: 0, tur: 'top', r: Math.random() * 6, vr: (Math.random() - .5) * 8, ...o }); }
  patla(x, y, z, n, o = {}) { if (this.sade) n = Math.ceil(n * .4); const h = o.hiz || 90; for (let i = 0; i < n; i++) { const a = (i + Math.random() * .7) / n * Math.PI * 2 + (o.a0 || 0), v = h * (.6 + Math.random() * .6); this.at({ x: x + Math.cos(a) * 6, y: y + Math.random() * 6, z: z + Math.sin(a) * 6, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: (o.yuk || 40) * (.5 + Math.random()), s: (o.s || 6) * (.7 + Math.random() * .6), om: (o.om || .5) * (.8 + Math.random() * .4), c: Array.isArray(o.c) ? o.c[i % o.c.length] : o.c || '#c9cfe6', g: o.g ?? 60, k: o.k ?? 3.2, tur: o.tur || 'top', buyu: o.buyu }); } }
  yay(x, z, r0, r1, om, c, a = .8, kal = .72) { this.halkaL.push({ x, z, r0, r1, om, c, a, kal, t: 0 }); }
  kare(dt) {
    this.top.bas(); this.yildiz.bas(); this.alev.bas(); this.halka.bas(); this.hale.bas(); this.golge.bas();
    this.p = this.p.filter(o => (o.t += dt) < o.om); for (const o of this.p) { const f = Math.exp(-o.k * dt); o.vx *= f; o.vz *= f; o.vy = o.vy * f - o.g * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; if (o.y < 1.5) { o.y = 1.5; o.vy = Math.abs(o.vy) * .3; } const u = o.t / o.om, s = o.s * (o.buyu ? Math.min(1, u * 6) * (1 - u * u) * (1 + u * .8) : Math.min(1, u * 8) * (1 - u * u * u)); o.r += o.vr * dt; this[o.tur].koy(o.x, o.y, o.z, Math.max(.01, s), o.c, o.tur === 'yildiz' ? -.7 : 0, 0, o.r); }
    this.halkaL = this.halkaL.filter(h => (h.t += dt) < h.om); for (const h of this.halkaL) { const u = h.t / h.om, e = 1 - (1 - u) ** 3, r = h.r0 + (h.r1 - h.r0) * e; this.halka.koy(h.x, 1.6, h.z, r * 2, r * 2, 0, h.c, h.a * (1 - u) ** 1.5, [h.kal + (1 - h.kal) * u * .8, 0, 0, 0]); }
  }
  bit() { this.top.bit(); this.yildiz.bit(); this.alev.bit(); this.halka.bit(); this.hale.bit(); this.golge.bit(); }
}
