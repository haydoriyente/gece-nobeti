// Hareketli eşya: tuzaklar, uçan şeyler, sepet, yorgan, tepsi.
import * as T from 'three';
import { Coklu } from './efekt.js';
import { Yigin } from './geo.js';
import { servisMalz } from './golge.js';
import { sepet, R } from './servis.js';
import { kis } from './ayar.js';

export class Esya {
  constructor(sahne) {
    const E = this;
    E.araba = new Coklu(y => { y.kutu(0, 4, 0, 24, 8, 14, { c: '#ff4b3e', b: 3, g: .8 }); y.sis(-1, 13.5, 0, 14, 10, 12, { c: '#ffd9cf', e1: .5, e2: .4, g: .9, u: 10, v: 6 }); for (const a of [-7.5, 7.5]) for (const b of [-7, 7]) y.donel(a, 4, b, [[0, -2], [4.6, -2], [4.6, 2], [0, 2]].map(q => q), { c: '#262b4c', rx: Math.PI / 2, seg: 12 }); y.kutu(12, 6, 0, 2, 3, 9, { c: '#ffe9a8', e: .8, b: .8 }); }, 6);
    E.sabun = new Coklu(y => { y.sis(0, 6, 0, 24, 10, 16, { c: '#ff9ccb', e1: .4, e2: .4, g: 1, u: 14, v: 8 }); y.kutu(0, 10.4, 0, 12, 1, 6, { c: '#ffc3e0', b: .4 }); }, 6);
    E.ordek = new Coklu(y => { y.sis(0, 8, 0, 22, 15, 17, { c: '#ffd21f', e1: .9, e2: .9, g: .8, u: 12, v: 8 }); y.kure(6.5, 19, 0, 7.4, { c: '#ffd21f', g: .8, u: 12, v: 8 }); y.sis(14, 18, 0, 8, 3.6, 7.5, { c: '#ff7a1a', e1: .8, e2: .8, u: 10, v: 6, g: .6 }); y.sis(-11, 13, 0, 7, 8, 8, { c: '#ffd21f', rz: .6, u: 10, v: 6, g: .8 }); for (const e of [-1, 1]) y.kure(10.2, 21, e * 4.8, 1.5, { c: '#1b1130', u: 8, v: 6, g: 1 }); for (const e of [-1, 1]) y.sis(-1, 9, e * 8.4, 12, 7, 4, { c: '#ffbf0f', rz: .25, u: 10, v: 6 }); }, 6);
    E.kopuk = new T.Group();
    E.yastik = new Coklu(y => { y.sis(0, 0, 0, 32, 13, 23, { c: '#ffffff', e1: .7, e2: .45, g: .1 }); y.kutu(0, -6.6, 0, 5, 13.2, 21.5, { c: '#ff9fc0', b: 2 }); }, 8);
    E.terlik = new Coklu(y => { y.sis(0, -3.4, 0, 34, 5, 15, { c: '#e8453a', e1: .3, e2: .75, u: 14, v: 6 }); y.sis(0, -1.2, 0, 31, 3, 12.6, { c: '#ffd9b0', e1: .3, e2: .75, u: 14, v: 5 }); y.sis(7, 1.8, 0, 18, 12.5, 17, { c: '#ff6a55', e1: .8, e2: .6, g: .3, u: 14, v: 8 }); y.kure(10, 8.4, 0, 3.2, { c: '#ffd43d', u: 8, v: 6 }); }, 8);
    E.ayi = new Coklu(y => { const c = '#c98a4e'; y.sis(0, -5, 0, 15, 15, 12, { c, e1: 1, e2: 1, u: 10, v: 7 }); y.kure(0, 6, 0, 7.6, { c, u: 12, v: 8 }); y.kure(0, 4.6, 5.4, 3.5, { c: '#f3d3a4', u: 8, v: 6 }); for (const e of [-1, 1]) { y.kure(e * 6, 12, 0, 3, { c, u: 8, v: 6 }); y.kure(e * 2.8, 7.4, 6.6, 1.1, { c: '#1b1130', u: 6, v: 5 }); y.sis(e * 8.6, -2, 1, 6, 10, 6, { c, e1: 1, e2: 1, rz: e * .7, u: 8, v: 6 }); y.sis(e * 5, -12, 2, 7, 8, 9, { c, e1: 1, e2: 1, u: 8, v: 6 }); } }, 8);
    E.sepet = new Coklu(y => sepet(y, 0, 0, 0, 1), 5, true);
    E.yorgan = new Coklu(y => { y.sis(0, 0, 0, 60, 27, 62, { c: '#ffffff', e1: .62, e2: .32, u: 20, v: 9 }); y.sis(0, 7, -27, 58, 13, 12, { c: '#e6e9f5', e1: .7, e2: .4, u: 16, v: 7 }); }, 5, true);
    E.L = [E.araba, E.sabun, E.ordek, E.yastik, E.terlik, E.ayi, E.sepet, E.yorgan]; for (const c of E.L) sahne.add(c.ag);
    const y = new Yigin(); y.kutu(0, 0, 0, 1.0, .05, .68, { c: '#dfe4f4', b: .02, g: .8 }); for (const [a, b, c] of [[-.32, -.14, '#38e0c0'], [0, .10, '#ffffff'], [.31, -.12, '#38e0c0'], [-.28, .18, '#ffffff'], [.27, .18, '#38e0c0']]) y.donel(a, .05, b, [[0, 0], [.075, 0], [.095, .17], [.08, .17], [.07, .04], [0, .04]], { c, seg: 10, g: .6 });
    E.tepsi = new T.Mesh(y.bitir(), servisMalz()); E.tepsi.castShadow = true; E.dustu = []; E.kop = new Map();
  }
  bas() { for (const c of this.L) c.bas(); }
  bit() { for (const c of this.L) c.bit(); }
  dusur(x, z, tur) { this.dustu.push({ x, z, tur, t: 0, r: Math.random() * 6, vx: (Math.random() - .5) * 50, vz: (Math.random() - .5) * 50 }); if (this.dustu.length > 6) this.dustu.shift(); }
  kare(S, t, dt, ef) {
    const A = [this.yastik, this.terlik, this.ayi];
    for (const o of S.shots || []) { const c = A[(o.kind | 0) % 3], r = o.r || 0; c.koy(o.x, 40 + Math.sin(r * .5) * 4, o.y, 1.12, null, r * .9, r * .35, r * .5); ef.golge.koy(o.x, 1.4, o.y, 34, 26, 0, '#0a0c20', .5); }
    this.dustu = this.dustu.filter(o => (o.t += dt) < 1.7); for (const o of this.dustu) { const u = Math.min(1, o.t / .45), h = Math.abs(Math.cos(u * 4.7)) * (1 - u) * 26, s = o.t > 1.35 ? Math.max(.01, 1 - (o.t - 1.35) / .35) : 1; A[(o.tur | 0) % 3].koy(o.x + o.vx * u * .5, 7 * s + h, o.z + o.vz * u * .5, s, null, u < 1 ? u * 5 : 0, o.r, 0); }
    for (const q of S.traps || []) {
      const kur = q.arm > 0 ? 1 - Math.min(1, q.arm * 2) : 1, s = q.arm > 0 ? .4 + .6 * kur + Math.sin(kur * 3.1) * .35 : 1, z = q.arm > 0 ? Math.sin(kur * 3.1) * 18 : 0, i = q.id || 0;
      if (q.kind === 'araba') this.araba.koy(q.x, z, q.y, 1.15 * s, null, 0, i * 1.7 + Math.sin(t * 2 + i) * .1, 0); else if (q.kind === 'ordek') this.ordek.koy(q.x, z, q.y, 1.12 * s, null, 0, -.9 + i * .9, Math.sin(t * 3 + i) * .05);
      else { this.sabun.koy(q.x, z + 2, q.y, s, null, 0, i * 1.1 + .4, 0); for (let k = 0; k < 9; k++) { const a = k * 2.4 + i, r = 12 + (k * 37 % 23), b = (Math.sin(t * 2.2 + k * 1.7) * .15 + 1) * (3 + k * 5 % 4) * kur; ef.top.koy(q.x + Math.cos(a) * r, b * .6, q.y + Math.sin(a) * r * .85, b, '#dff4ff'); } }
      const rr = q.kind === 'sabun' ? 42 : 26; ef.golge.koy(q.x, 1.3, q.y + 2, rr * 1.9, rr * 1.6, 0, q.kind === 'sabun' ? '#7fc8ff' : '#0a0c20', q.kind === 'sabun' ? .42 * kur : .55);
      ef.halka.koy(q.x, 1.8, q.y, rr * 2, rr * 2, 0, q.kind === 'araba' ? '#ff6a55' : q.kind === 'ordek' ? '#ffd21f' : '#ff9ccb', .75 * kur, [.88, 0, 10, t * .25]);
    }
  }
}
