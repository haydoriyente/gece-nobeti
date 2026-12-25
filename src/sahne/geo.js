// Parça geometri üretici: hepsi tek ağda birleşir. Birim = sim birimi (x, yükseklik y, z = sim y).
import * as T from 'three';

const _m = new T.Matrix4(), _v = new T.Vector3(), _n = new T.Vector3(), _c = new T.Color(), _nm = new T.Matrix3();

// Tek pahlı kutu: 24 köşe, 44 üçgen. Normaller yüzeye dik, pah aradaki geçişi yuvarlak gösterir.
function kutuVeri(w, h, d, b) {
  b = Math.min(b, w / 2.01, h / 2.01, d / 2.01);
  const P = [], N = [], I = [], X = w / 2, Y = h / 2, Z = d / 2;
  const ek = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], H = [X, Y, Z], vi = {};
  const kose = (ax, sx, sy, sz) => { // ax yüzünün (sx,sy,sz) köşesi
    const k = ax + '' + sx + sy + sz; if (vi[k] != null) return vi[k];
    const s = [sx, sy, sz], p = [0, 0, 0], n = [0, 0, 0];
    for (let i = 0; i < 3; i++) p[i] = s[i] * (i === ax ? H[i] : H[i] - b);
    n[ax] = s[ax]; P.push(...p); N.push(...n); return vi[k] = P.length / 3 - 1;
  };
  const uc = (a, b2, c) => { // sarımı dışa çevir
    const A = [P[a * 3], P[a * 3 + 1], P[a * 3 + 2]], B = [P[b2 * 3], P[b2 * 3 + 1], P[b2 * 3 + 2]], C = [P[c * 3], P[c * 3 + 1], P[c * 3 + 2]];
    const u = B.map((q, i) => q - A[i]), v = C.map((q, i) => q - A[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const m = [A[0] + B[0] + C[0], A[1] + B[1] + C[1], A[2] + B[2] + C[2]];
    n[0] * m[0] + n[1] * m[1] + n[2] * m[2] >= 0 ? I.push(a, b2, c) : I.push(a, c, b2);
  };
  const dort = (a, b2, c, e) => { uc(a, b2, c); uc(a, c, e); };
  for (const [a, u, v] of ek) for (const s of [-1, 1]) { const q = (su, sv) => { const t = [0, 0, 0]; t[a] = s; t[u] = su; t[v] = sv; return kose(a, ...t); }; dort(q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)); }
  for (const [a, u, v] of ek) for (const su of [-1, 1]) for (const sv of [-1, 1]) { const q = (ax, sa) => { const t = [0, 0, 0]; t[a] = sa; t[u] = su; t[v] = sv; return kose(ax, ...t); }; dort(q(u, -1), q(u, 1), q(v, 1), q(v, -1)); }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) uc(kose(0, x, y, z), kose(1, x, y, z), kose(2, x, y, z));
  return { P, N, I };
}
// Süper elipsoit: yastık, minder, yorgan. e: 1 küre, küçüldükçe köşeli
function sisVeri(w, h, d, e1 = .5, e2 = .5, u = 16, v = 10) {
  const P = [], N = [], I = [], g = (a, e) => Math.sign(a) * Math.pow(Math.abs(a), e);
  for (let j = 0; j <= v; j++) for (let i = 0; i <= u; i++) {
    const t = -Math.PI / 2 + Math.PI * j / v, p = 2 * Math.PI * i / u, ct = Math.cos(t), st = Math.sin(t), cp = Math.cos(p), sp = Math.sin(p);
    P.push(w / 2 * g(ct, e1) * g(cp, e2), h / 2 * g(st, e1), d / 2 * g(ct, e1) * g(sp, e2));
    let nx = g(ct, 2 - e1) * g(cp, 2 - e2) / w, ny = g(st, 2 - e1) / h, nz = g(ct, 2 - e1) * g(sp, 2 - e2) / d; const l = Math.hypot(nx, ny, nz) || 1; if (l < 1e-6) { nx = 0; ny = Math.sign(st); nz = 0; } N.push(nx / l, ny / l, nz / l);
  }
  for (let j = 0; j < v; j++) for (let i = 0; i < u; i++) { const a = j * (u + 1) + i, b = a + 1, c = a + u + 1, e = c + 1; I.push(a, c, b, b, c, e); }
  return { P, N, I };
}
// Dönel yüzey: [[yarıçap, y], ...] aşağıdan yukarı. Keskin kırık için noktayı yinele.
function donelVeri(prof, seg = 16) {
  const P = [], N = [], I = [], n = prof.length;
  for (let j = 0; j < n; j++) {
    const a = prof[Math.max(0, j - 1)], b = prof[Math.min(n - 1, j + 1)], q = prof[j]; let tx = b[0] - a[0], ty = b[1] - a[1];
    if (j && a[0] === q[0] && a[1] === q[1]) { tx = b[0] - q[0]; ty = b[1] - q[1]; } else if (j < n - 1 && b[0] === q[0] && b[1] === q[1]) { tx = q[0] - a[0]; ty = q[1] - a[1]; }
    const l = Math.hypot(tx, ty) || 1, nr = ty / l, ny = -tx / l;
    for (let i = 0; i <= seg; i++) { const t = i / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); P.push(q[0] * c, q[1], q[0] * s); N.push(nr * c, ny, nr * s); }
  }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + 1, c = a + seg + 1, e = c + 1; I.push(a, c, b, b, c, e); }
  return { P, N, I };
}
// Boru: nokta dizisi boyunca (Catmull-Rom), yarıçap sabit ya da işlev
function boruVeri(nok, r, seg = 24, yan = 8, kapali = false) {
  const k = new T.CatmullRomCurve3(nok.map(p => new T.Vector3(...p)), kapali), F = k.computeFrenetFrames(seg, kapali), P = [], N = [], I = [];
  for (let j = 0; j <= seg; j++) { const c = k.getPointAt(j / seg), R = typeof r === 'function' ? r(j / seg) : r; for (let i = 0; i <= yan; i++) { const t = i / yan * 2 * Math.PI, x = Math.cos(t), y = Math.sin(t), n = F.normals[j], b = F.binormals[j]; const nx = n.x * x + b.x * y, ny = n.y * x + b.y * y, nz = n.z * x + b.z * y; P.push(c.x + nx * R, c.y + ny * R, c.z + nz * R); N.push(nx, ny, nz); } }
  for (let j = 0; j < seg; j++) for (let i = 0; i < yan; i++) { const a = j * (yan + 1) + i, b = a + 1, c = a + yan + 1, e = c + 1; I.push(a, b, c, b, e, c); }
  if (!kapali) for (const [j, s] of [[0, -1], [seg, 1]]) { const t = k.getTangentAt(j / seg), c = k.getPointAt(j / seg), o = P.length / 3; P.push(c.x, c.y, c.z); N.push(t.x * s, t.y * s, t.z * s); for (let i = 0; i <= yan; i++) { const a = (j * (yan + 1) + i) * 3; P.push(P[a], P[a + 1], P[a + 2]); N.push(t.x * s, t.y * s, t.z * s); } for (let i = 0; i < yan; i++) s > 0 ? I.push(o, o + 1 + i, o + 2 + i) : I.push(o, o + 2 + i, o + 1 + i); }
  return { P, N, I };
}
// Düz levha (yukarı bakan), köşeleri yuvarlak: r
function levhaVeri(w, d, r = 0, n = 5) {
  const P = [0, 0, 0], N = [0, 1, 0], I = []; r = Math.min(r, w / 2, d / 2); const kn = [];
  for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]]) for (let i = 0; i <= (r ? n : 0); i++) { const a = (a0 + (r ? 90 * i / n : 45)) * Math.PI / 180; kn.push([sx * (w / 2 - r) + Math.cos(a) * r, sz * (d / 2 - r) + Math.sin(a) * r]); }
  for (const [x, z] of kn) { P.push(x, 0, z); N.push(0, 1, 0); }
  for (let i = 0; i < kn.length; i++) I.push(0, 1 + (i + 1) % kn.length, 1 + i);
  return { P, N, I };
}

export class Yigin {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.i = []; this.M = new T.Matrix4(); this.son = []; this.renkler = { color: '#ffffff', g: 0, e: 0 }; }
  it(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) { this.son.push(this.M.clone()); this.M.multiply(_m.compose(_v.set(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new T.Vector3().setScalar(s).multiply(s.isVector3 ? s : new T.Vector3(1, 1, 1)))); return this; }
  cek() { this.M = this.son.pop(); return this; }
  // o: { c renk, g parlaklık 0-1, e ışıma 0-4, rx, ry, rz, s ölçek [x,y,z], alt: dip rengi (aşağıdan yukarı geçiş) }
  veri(V, x, y, z, o = {}) {
    const q = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), new T.Vector3(...(o.s ? (Array.isArray(o.s) ? o.s : [o.s, o.s, o.s]) : [1, 1, 1]))).premultiply(this.M);
    _nm.getNormalMatrix(q); const t0 = this.p.length / 3, r = new T.Color(o.c || '#ffffff'), a = o.alt && new T.Color(o.alt), ters = q.determinant() < 0; let y0 = 1e9, y1 = -1e9;
    if (a) for (let k = 1; k < V.P.length; k += 3) { y0 = Math.min(y0, V.P[k]); y1 = Math.max(y1, V.P[k]); }
    for (let k = 0; k < V.P.length; k += 3) {
      _v.set(V.P[k], V.P[k + 1], V.P[k + 2]).applyMatrix4(q); _n.set(V.N[k], V.N[k + 1], V.N[k + 2]).applyMatrix3(_nm).normalize(); this.p.push(_v.x, _v.y, _v.z); this.n.push(_n.x, _n.y, _n.z);
      _c.copy(r); if (a) _c.lerpColors(a, r, (V.P[k + 1] - y0) / (y1 - y0 || 1)); this.c.push(_c.r, _c.g, _c.b); this.m.push(o.g || 0, o.e || 0);
    }
    for (let k = 0; k < V.I.length; k += 3) ters ? this.i.push(t0 + V.I[k], t0 + V.I[k + 2], t0 + V.I[k + 1]) : this.i.push(t0 + V.I[k], t0 + V.I[k + 1], t0 + V.I[k + 2]);
    return this;
  }
  // Kutu: x,z merkez, y taban
  kutu(x, y, z, w, h, d, o = {}) { return this.veri(kutuVeri(w, h, d, o.b ?? 3), x, y + h / 2, z, o); }
  // Sol üst köşeyle (sim dikdörtgeni gibi)
  dik(x, y, z, w, h, d, o) { return this.kutu(x + w / 2, y, z + d / 2, w, h, d, o); }
  sis(x, y, z, w, h, d, o = {}) { return this.veri(sisVeri(w, h, d, o.e1 ?? .5, o.e2 ?? .5, o.u || 14, o.v || 8), x, y, z, o); }
  kure(x, y, z, r, o = {}) { return this.veri(sisVeri(2 * r, 2 * r, 2 * r, 1, 1, o.u || 14, o.v || 10), x, y, z, o); }
  donel(x, y, z, prof, o = {}) { return this.veri(donelVeri(prof, o.seg || 14), x, y, z, o); }
  boru(nok, r, o = {}) { return this.veri(boruVeri(nok, r, o.seg || 16, o.yan || 7, o.kapali), 0, 0, 0, o); }
  levha(x, y, z, w, d, o = {}) { return this.veri(levhaVeri(w, d, o.r || 0), x, y, z, o); }
  bitir() {
    const g = new T.BufferGeometry(), nv = this.p.length / 3;
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(this.p), 3));
    const n = new Int8Array(nv * 4), r = new Uint8Array(nv * 4);
    for (let k = 0; k < nv; k++) {
      for (let q = 0; q < 3; q++) { n[k * 4 + q] = Math.round(this.n[k * 3 + q] * 127); r[k * 4 + q] = Math.round(Math.sqrt(Math.min(1, Math.max(0, this.c[k * 3 + q]))) * 255); } // renk karekökle saklanır: koyuda bant olmaz
      r[k * 4 + 3] = Math.round(Math.min(1, this.m[k * 2 + 1] / 4) * 15) * 16 + Math.round(Math.min(1, this.m[k * 2]) * 15); // üst 4 bit ışıma, alt 4 bit parlaklık
    }
    g.setAttribute('normal', new T.BufferAttribute(n, 4, true)); g.setAttribute('renk', new T.BufferAttribute(r, 4, true));
    g.setIndex(new T.BufferAttribute(nv > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1)); g.computeBoundingSphere(); return g;
  }
}
