// Yontu: karakterler uzaklık alanıyla (SDF) yontulur, yüzey ağı yöntemiyle örülür.
// Kol, bacak ve kulak gövdeye kil gibi kaynaşır; kemik ağırlığı ve renk bölgesi aynı alandan gelir.
const enk = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const enb = (a, b, k) => -enk(-a, -b, k);
export { enk, enb };

// --- parçalar: hepsi (x,y,z) -> yaklaşık uzaklık ---
export const elip = (cx, cy, cz, rx, ry, rz) => (x, y, z) => {
  x -= cx; y -= cy; z -= cz; const a = x / rx, b = y / ry, c = z / rz, k0 = Math.sqrt(a * a + b * b + c * c), k1 = Math.sqrt(a * a / rx / rx + b * b / ry / ry + c * c / rz / rz);
  return k1 < 1e-6 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1;
};
// Uçları farklı kalınlıkta kapsül; yas: z yönünde yassılık (1 yuvarlak)
export const kapsul = (a, b, r1, r2) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = dx * dx + dy * dy + dz * dz; return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], t = Math.max(0, Math.min(1, (px * dx + py * dy + pz * dz) / L)); const qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t; return Math.sqrt(qx * qx + qy * qy + qz * qz) - (r1 + (r2 - r1) * t); }; };
// Kırık çizgi boyunca kapsül dizisi; r: her noktada yarıçap
export const zincir = (nok0, r0, m = 3) => { const nok = [], r = [], n = nok0.length - 1, A = (L, i, q) => q == null ? L[Math.max(0, Math.min(n, i))] : L[Math.max(0, Math.min(n, i))][q], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); // köşesiz eğri
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const t = k / m; nok.push([0, 1, 2].map(q => cr(A(nok0, i - 1, q), A(nok0, i, q), A(nok0, i + 1, q), A(nok0, i + 2, q), t))); r.push(Math.max(.01, cr(A(r0, i - 1), A(r0, i), A(r0, i + 1), A(r0, i + 2), t))); } nok.push(nok0[n]); r.push(r0[n]);
  const P = nok.slice(1).map((b, i) => kapsul(nok[i], b, r[i], r[i + 1])); return (x, y, z) => { let d = 1e9; for (const f of P) d = Math.min(d, f(x, y, z)); return d; }; };
// Bir parçayı döndürüp ölçekle: merkez m, Euler açıları (x,y,z), ölçek s
export const don = (f, m, r = [0, 0, 0], s = [1, 1, 1]) => {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(r[0]), Math.sin(r[0]), Math.cos(r[1]), Math.sin(r[1]), Math.cos(r[2]), Math.sin(r[2])], e = Math.min(...s);
  return (x, y, z) => { x -= m[0]; y -= m[1]; z -= m[2]; let a = x * cz + y * sz, b = -x * sz + y * cz; x = a; y = b; a = x * cy - z * sy; b = x * sy + z * cy; x = a; z = b; a = y * cx + z * sx; b = -y * sx + z * cx; y = a; z = b; return f(x / s[0], y / s[1], z / s[2]) * e; };
};
export const ayna = f => (x, y, z) => f(Math.abs(x), y, z);

// Kırık çizgi üstünde en yakın noktanın 0-1 konumu
function yol(nok, x, y, z) { let en = 1e9, r = 0; const n = nok.length - 1; for (let i = 0; i < n; i++) { const a = nok[i], b = nok[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz))), q = (x - a[0] - dx * t) ** 2 + (y - a[1] - dy * t) ** 2 + (z - a[2] - dz * t) ** 2; if (q < en) { en = q; r = (i + t) / n; } } return r; }

/* model: { kutu:[x0,y0,z0,x1,y1,z1], parca:[{ f, k, kemik, oy }], bol:(x,y,z)=>[b,c,d,e], yuz?:(x,y,z)=>[u,v], at?:(x,y,z)=>bool }
   kemik: sayı | { z:[kemikler], nok:[[x,y,z],...] } (kırık çizgi boyunca kemikten kemiğe geçiş)
   k: kaynaşma payı; oy: true ise parça oyulur */
export function ore(model, h) {
  const { kutu: B, parca } = model, n = [0, 1, 2].map(i => Math.ceil((B[i + 3] - B[i]) / h) + 1), [nx, ny, nz] = n, sx = nx, sy = nx * ny;
  const D = (x, y, z) => { let d = 1e9; for (const p of parca) d = p.oy ? enb(d, -p.f(x, y, z), p.k) : d > 1e8 ? p.f(x, y, z) : enk(d, p.f(x, y, z), p.k); return d; };
  const F = new Float32Array(nx * ny * nz).fill(1), s = 4, R = h * s * 1.05;
  // önce kaba ızgara: yüzeyden uzak bölgeler hiç hesaplanmaz
  for (let k = 0; k < nz; k += s) for (let j = 0; j < ny; j += s) for (let i = 0; i < nx; i += s) {
    const d = D(B[0] + (i + s / 2) * h, B[1] + (j + s / 2) * h, B[2] + (k + s / 2) * h), i1 = Math.min(nx, i + s), j1 = Math.min(ny, j + s), k1 = Math.min(nz, k + s);
    if (Math.abs(d) > R * 1.5) { if (d < 0) for (let c = k; c < k1; c++) for (let b = j; b < j1; b++) for (let a = i; a < i1; a++) F[c * sy + b * sx + a] = -1; continue; }
    for (let c = k; c < k1; c++) for (let b = j; b < j1; b++) for (let a = i; a < i1; a++) F[c * sy + b * sx + a] = D(B[0] + a * h, B[1] + b * h, B[2] + c * h);
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], K = [0, 1, sx, sx + 1, sy, sy + 1, sy + sx, sy + sx + 1];
  const KE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = k * sy + j * sx + i; let m = 0; for (let q = 0; q < 8; q++) if (F[o + K[q]] < 0) m |= 1 << q; if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, c = 0; for (const [a, b] of KE) { const u = m >> a & 1, v = m >> b & 1; if (u === v) continue; const fa = F[o + K[a]], fb = F[o + K[b]], t = fa / (fa - fb); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; c++; }
    id[o] = P.length / 3; P.push(B[0] + (i + x / c) * h, B[1] + (j + y / c) * h, B[2] + (k + z / c) * h);
  }
  const e = .004, G = (x, y, z) => { const a = D(x + e, y - e, z - e), b = D(x - e, y - e, z + e), c = D(x - e, y + e, z - e), d = D(x + e, y + e, z + e); const gx = a - b - c + d, gy = -a - b + c + d, gz = -a + b - c + d, l = Math.hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l, l / (4 * e)]; };
  const N = new Float32Array(P.length);
  for (let v = 0; v < P.length; v += 3) { // köşeyi gerçek yüzeye oturt, normali alandan al
    let x = P[v], y = P[v + 1], z = P[v + 2], g; for (let q = 0; q < 2; q++) { g = G(x, y, z); const d = Math.max(-h * .5, Math.min(h * .5, D(x, y, z) / Math.max(.4, g[3]))); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; }
    P[v] = x; P[v + 1] = y; P[v + 2] = z; g = G(x, y, z); N[v] = g[0]; N[v + 1] = g[1]; N[v + 2] = g[2];
  }
  const dort = (a, b, c, d, t) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; t ? I.push(a, b, c, a, c, d) : I.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = k * sy + j * sx + i, f = F[o] < 0;
    if (f !== F[o + 1] < 0) dort(id[o - sx - sy], id[o - sy], id[o], id[o - sx], f);
    if (f !== F[o + sx] < 0) dort(id[o - 1 - sy], id[o - 1], id[o], id[o - sy], f);
    if (f !== F[o + sy] < 0) dort(id[o - 1 - sx], id[o - sx], id[o], id[o - 1], f);
  }
  // kemik ve bölge
  const nv = P.length / 3, S = new Uint8Array(nv * 4), W = new Uint8Array(nv * 4), C = new Float32Array(nv * 4), Y = new Float32Array(nv * 2).fill(-9), tut = new Uint8Array(nv).fill(1), tau = .035;
  for (let v = 0; v < nv; v++) {
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], w = {}; let en = 1e9; const L = [];
    for (const p of parca) { if (p.oy || p.kemik == null) continue; const d = p.f(x, y, z); L.push([p, d]); en = Math.min(en, d); }
    for (const [p, d] of L) {
      const a = Math.exp(-(d - en) / (p.gec || tau)); if (a < .02) continue; const q = p.kemik;
      if (typeof q === 'number') w[q] = (w[q] || 0) + a;
      else { const t = Math.min(.9999, yol(q.nok, x, y, z)) * (q.z.length - 1), i = t | 0, f = t - i, u = f * f * (3 - 2 * f); w[q.z[i]] = (w[q.z[i]] || 0) + a * (1 - u); w[q.z[i + 1]] = (w[q.z[i + 1]] || 0) + a * u; }
    }
    const E = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4), T = E.reduce((a, b) => a + b[1], 0) || 1; let kal = 255;
    E.forEach(([b, a], i) => { const q = i ? Math.round(a / T * 255) : 0; S[v * 4 + i] = +b; W[v * 4 + i] = q; kal -= q; }); W[v * 4] = Math.max(0, kal);
    C.set(model.bol(x, y, z), v * 4); if (model.yuz) Y.set(model.yuz(x, y, z), v * 2); if (model.at && model.at(x, y, z)) tut[v] = 0;
  }
  return { P: new Float32Array(P), N, S, W, C, Y, I: model.at ? I.filter((_, q) => { const b = q - q % 3; return tut[I[b]] || tut[I[b + 1]] || tut[I[b + 2]]; }) : I };
}
