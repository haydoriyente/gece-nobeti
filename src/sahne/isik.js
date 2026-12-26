// Işık alanı: servisin kuş bakışı ışık haritası. Her ışık, duvarların kestiği görüş çokgeniyle
// küçük bir dokuya toplanır; bütün malzemeler buradan okur. Işık kapıdan sızar, duvardan geçmez.
import * as T from 'three';
import { WALLS, HAR, IC } from './ayar.js';

const EN = 24, KATMAN = 3, KENAR = [{ x: -200, y: IC.z1, w: 2000, h: 60 }, { x: -200, y: IC.z0 - 60, w: 2000, h: 60 }, { x: IC.x0 - 60, y: 0, w: 60, h: 900 }, { x: IC.x1, y: 0, w: 60, h: 900 }], ENGEL = WALLS.concat(KENAR);
export function isin(ox, oy, dx, dy, r, D) { // en yakın engele uzaklık
  let t = r; for (const s of ENGEL) { let a = -1e9, b = 1e9; if (Math.abs(dx) > 1e-6) { const p = (s.x - ox) / dx, q = (s.x + s.w - ox) / dx; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); } else if (ox < s.x || ox > s.x + s.w) continue; if (Math.abs(dy) > 1e-6) { const p = (s.y - oy) / dy, q = (s.y + s.h - oy) / dy; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); } else if (oy < s.y || oy > s.y + s.h) continue; if (b >= a && b > 0 && a < t) t = Math.max(0, a); }
  if (D) for (const c of D) { const px = c.x - ox, py = c.y - oy, k = px * dx + py * dy; if (k < 8 || k > t) continue; const d2 = px * px + py * py - k * k; if (d2 < c.r * c.r) t = Math.min(t, k + 4); }
  return t;
}
export class IsikAlani {
  constructor(R) {
    let tip = T.HalfFloatType; if (!R.extensions.has('EXT_color_buffer_half_float') && !R.extensions.has('EXT_color_buffer_float')) tip = T.UnsignedByteType;
    this.hedef = new T.WebGLRenderTarget(320, 180, { type: tip, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false });
    this.isik = []; this.renk = Array.from({ length: EN }, () => new T.Vector4()); this.P = []; this.M = []; this.I = [];
    this.malz = new T.ShaderMaterial({ uniforms: { uR: { value: this.renk }, uH: { value: new T.Vector4(HAR.x, HAR.z, 1 / HAR.w, 1 / HAR.h) }, uYon: { value: new T.Vector4(0, 1, .8, .95) }, uYak: { value: new T.Vector2(3, .3) } }, depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
      vertexShader: `attribute vec4 mer; varying vec3 vD; varying vec4 vR; uniform vec4 uR[${EN}]; uniform vec4 uH; void main(){ vR = uR[int(mer.w + .5)]; vD = vec3((position.xy - mer.xy) / mer.z, mer.w); gl_Position = max(max(vR.r, vR.g), max(vR.b, vR.a)) <= 0. ? vec4(3., 3., 3., 1.) : vec4((position.xy - uH.xy) * uH.zw * 2. - 1., 0., 1.); }`,
      fragmentShader: `varying vec3 vD; varying vec4 vR; uniform vec4 uYon; uniform vec2 uYak; void main(){ float d = length(vD.xy), f = max(0., 1. - d * d); f *= f; f = f * (.35 + .65 / (1. + d * d * 7.)); if (vD.z < .5) { float c = dot(vD.xy / max(d, .001), uYon.xy); f = (.26 + .74 * pow(max(0., 1. - d), 1.2)) * (1. - smoothstep(.90, 1., d)) * smoothstep(uYon.z, uYon.w, c) * smoothstep(.0, .10, d) + uYak.y * (1. - smoothstep(.45, 1., d * uYak.x)); } gl_FragColor = vR * f; }` });
    // fener konisinin kenarı oyun kuralındaki görüş sınırında (FENER) biter
    this.sahne = new T.Scene(); this.kam = new T.Camera(); this.kurulu = false;
    this.fN = 96 * KATMAN; this.fener = { x: 625, y: 300, r: 380 };
  }
  // Sabit konumlu ışık; dönen nesnenin guc ve renk alanı her karede değiştirilebilir
  ekle(ad, x, y, r, renk, guc = 0) { const o = { ad, x, y, r, renk: new T.Color(renk), guc, no: this.isik.length + 1 }; this.isik.push(o); return o; }
  kur() {
    const P = [], M = [], I = [], yay = [[0, 0], [5, 3], [-4, 5]];
    // 0 numara: doktorun feneri, her karede yeniden kurulur
    for (let k = 0; k < this.fN + KATMAN; k++) { P.push(0, 0, 0); M.push(0, 0, 1, 0); } const s = this.fN / KATMAN + 1; for (let q = 0; q < KATMAN; q++) for (let i = 1; i < s - 1; i++) I.push(q * s, q * s + i, q * s + i + 1);
    for (const l of this.isik) for (const [jx, jy] of yay) {
      const x = l.x + jx, y = l.y + jy, A = []; for (let i = 0; i < 28; i++) A.push(-Math.PI + i / 28 * 2 * Math.PI);
      for (const w of WALLS) for (const [a, b] of [[w.x, w.y], [w.x + w.w, w.y], [w.x, w.y + w.h], [w.x + w.w, w.y + w.h]]) if (Math.hypot(a - x, b - y) < l.r) { const t = Math.atan2(b - y, a - x); A.push(t - 3e-4, t + 3e-4); }
      A.sort((a, b) => a - b); const o = P.length / 3; P.push(x, y, 0); M.push(l.x, l.y, l.r, l.no); for (const t of A) { const d = isin(x, y, Math.cos(t), Math.sin(t), l.r * 1.12); P.push(x + Math.cos(t) * d, y + Math.sin(t) * d, 0); M.push(l.x, l.y, l.r, l.no); }
      for (let i = 0; i < A.length; i++) I.push(o, o + 1 + i, o + 1 + (i + 1) % A.length);
    }
    const g = new T.BufferGeometry(); this.pos = new T.BufferAttribute(new Float32Array(P), 3); this.mer = new T.BufferAttribute(new Float32Array(M), 4); this.pos.setUsage(T.DynamicDrawUsage); this.mer.setUsage(T.DynamicDrawUsage); g.setAttribute('position', this.pos); g.setAttribute('mer', this.mer); g.setIndex(I);
    this.ag = new T.Mesh(g, this.malz); this.malz.side = T.DoubleSide; this.ag.frustumCulled = false; this.sahne.add(this.ag); this.kurulu = true;
  }
  // golge: feneri kesen çocuklar [{x,y,r}]
  fenerKur(x, y, yon, r, yari, yakin, guc, yakGuc, golge) {
    const P = this.pos.array, M = this.mer.array, s = this.fN / KATMAN + 1, dis = yari * 1.06, dx = Math.cos(yon), dy = Math.sin(yon), A = this.aci || (this.aci = []); let o = 0;
    for (let q = 0; q < KATMAN; q++) {
      const j = (q - 1) * 4.5, ox = x - dy * j, oy = y + dx * j, kes = q < 2 ? golge : null; A.length = 0; for (let i = 0; i <= 26; i++) A.push((i / 13 - 1) * dis);
      const ekle = (px, py, sap) => { let t = Math.atan2(py - oy, px - ox) - yon; t -= Math.round(t / 6.28318530718) * 6.28318530718; for (const e of sap) { const v = t + e; if (Math.abs(v) < dis && A.length < 78) A.push(v); } }; // köşe ve gövde kenarına tam ışın: gölge tırtıksız
      if (kes) for (const c of kes) { const m = Math.hypot(c.x - ox, c.y - oy); if (m > c.r + 4 && m < r) { const w = Math.asin(c.r / m); ekle(c.x, c.y, [-w - .004, -w + .004, w - .004, w + .004]); } }
      for (const w of WALLS) for (const cx of [w.x, w.x + w.w]) for (const cy of [w.y, w.y + w.h]) if (Math.hypot(cx - ox, cy - oy) < r) ekle(cx, cy, [-.002, .002]);
      A.sort((a, b) => a - b); const n = A.length, kal = s - 1 - n; // kalanlar: çepeçevre yakın ışık
      for (let i = 0; i < s; i++, o++) { let px = ox, py = oy; if (i) { const on = i <= n, a = yon + (on ? A[i - 1] : dis + (i - n) / kal * (2 * Math.PI - 2 * dis)), c = Math.cos(a), e = Math.sin(a), d = isin(ox, oy, c, e, on ? r : yakin * 1.02, on ? kes : null); px += c * d; py += e * d; } P[o * 3] = px; P[o * 3 + 1] = py; M[o * 4] = x; M[o * 4 + 1] = y; M[o * 4 + 2] = r; M[o * 4 + 3] = 0; }
    }
    this.pos.clearUpdateRanges(); this.mer.clearUpdateRanges(); this.pos.addUpdateRange(0, o * 3); this.mer.addUpdateRange(0, o * 4); this.pos.needsUpdate = this.mer.needsUpdate = true;
    this.renk[0].set(0, 0, 0, guc / KATMAN); this.malz.uniforms.uYon.value.set(dx, dy, Math.cos(yari * 1.03), Math.cos(yari * .84)); this.malz.uniforms.uYak.value.set(r / yakin, yakGuc);
  }
  ciz(R) { for (const l of this.isik) this.renk[l.no].set(l.renk.r, l.renk.g, l.renk.b, 0).multiplyScalar(Math.max(0, l.guc) / KATMAN); const e = R.getRenderTarget(); R.setRenderTarget(this.hedef); R.setClearColor(0, 0); R.clear(true, false, false); R.render(this.sahne, this.kam); R.setRenderTarget(e); }
}
// Havadaki huzme: fenerin camından yere inen yumuşak ışık yelpazesi; yönü bir bakışta okutur
export class Huzme {
  constructor(sahne, n = 10) {
    this.n = n; const g = new T.BufferGeometry(), I = [], U = []; for (let i = 0; i <= n; i++) { U.push(0, i / n * 2 - 1, 1, i / n * 2 - 1); if (i < n) { const o = i * 2; I.push(o, o + 1, o + 3, o, o + 3, o + 2); } }
    this.pos = new T.BufferAttribute(new Float32Array((n + 1) * 6), 3); this.pos.setUsage(T.DynamicDrawUsage); this.uv = new T.BufferAttribute(new Float32Array(U), 2); this.uv.setUsage(T.DynamicDrawUsage); g.setAttribute('position', this.pos); g.setAttribute('uv', this.uv); g.setIndex(I);
    this.malz = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uR: { value: new T.Color() }, uG: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 vU; uniform vec3 uR; uniform float uG; void main(){ float u = clamp(vU.x, 0., 1.), k = max(0., 1. - vU.y * vU.y); gl_FragColor = vec4(uR * uG * pow(1. - u, 1.7) * k * k * smoothstep(0., .04, u), 1.); }' });
    this.ag = new T.Mesh(g, this.malz); this.ag.frustumCulled = false; this.ag.renderOrder = 5; sahne.add(this.ag);
  }
  kur(uc, x, z, yon, yari, r, guc, renk) { // uc: fenerin camı (dünya)
    const P = this.pos.array, U = this.uv.array, dx = -Math.sin(yon), dz = Math.cos(yon); this.ag.visible = guc > .01; if (!this.ag.visible) return;
    for (let i = 0; i <= this.n; i++) { const v = i / this.n * 2 - 1, a = yon + v * yari * .92, d = Math.min(isin(x, z, Math.cos(a), Math.sin(a), r), r), o = i * 6; P[o] = uc.x + dx * v * 4; P[o + 1] = uc.y; P[o + 2] = uc.z + dz * v * 4; P[o + 3] = x + Math.cos(a) * d; P[o + 4] = Math.max(4, uc.y * (1 - d / r)); P[o + 5] = z + Math.sin(a) * d; U[i * 4 + 2] = d / r; }
    this.pos.needsUpdate = this.uv.needsUpdate = true; this.malz.uniforms.uR.value.copy(renk); this.malz.uniforms.uG.value = guc;
  }
}
// Dip karartması: duvar ve eşya çevresinde yumuşak temas gölgesi (bir kez hesaplanır)
// G kanalı: pencereden zemine düşen ay ışığı (kayık dikdörtgen, ortada çıta gölgesi)
export function dipDoku(dikler, pencere = []) {
  const w = 480, h = 270, D = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = HAR.x + (i + .5) * HAR.w / w, y = HAR.z + (j + .5) * HAR.h / h; let a = 1;
    for (const s of dikler) { const dx = Math.max(s.x - x, 0, x - s.x - s.w), dy = Math.max(s.y - y, 0, y - s.y - s.h), d = Math.sqrt(dx * dx + dy * dy); if (d < (s.g || 40)) { const t = 1 - d / (s.g || 40); a *= 1 - (s.k || .5) * t * t; } }
    let m = 0; for (const [px, pw] of pencere) { const v = (y - 138) / 128, u = (x - px - (y - 108) * .50) / pw; if (v < -.12 || v > 1.12 || Math.abs(u) > .62) continue; const k = (q, e) => { const t = Math.min(1, Math.max(0, q / e)); return t * t * (3 - 2 * t); }; m = Math.max(m, k(.5 - Math.abs(u) + .05, .10) * k(.5 - Math.abs(v - .5) + .03, .06) * (.25 + .75 * k(Math.abs(u) - .012, .05)) * (.25 + .75 * k(Math.abs(v - .48) - .012, .05)) * (1 - v * .35)); }
    const o = (j * w + i) * 4; D[o] = Math.round(Math.max(.25, a) * 255); D[o + 1] = Math.round(m * 255); D[o + 2] = 0; D[o + 3] = 255;
  }
  const t = new T.DataTexture(D, w, h); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t;
}
