// Sim olaylarını kısa ve net 3B efektlere çevirir.
import { FURN } from './ayar.js';
import { LAMBA } from './servis.js';
import { SICAK } from './yaramazlik.js';
const B = '#ffffff', TOZ = '#8f96b8', ALTIN = '#ffe07a', max = Math.max;
export function olay(D, e) {
  const ef = D.ef, k = e.k, x = e.x ?? (k ? k.x : 0), z = e.y ?? (k ? k.y : 0), dok = D.dok;
  const toz = (a, b, n, s, hiz, yuk = 20, om = .42) => ef.patla(a, 5, b, n, { c: TOZ, s, hiz, yuk, om, buyu: 1, g: -10 }), yil = (a, y, b, n, c, hiz, yuk, s = 6.5, om = .5, g = 60) => ef.patla(a, y, b, n, { c, tur: 'yildiz', hiz, yuk, s, om, g });
  if (D.rol === 'doc' && k && k.gizli && ['dash', 'dodge', 'hide', 'trap', 'throw', 'awake', 'land'].includes(e.type)) return; // karanlıkta görülmeyeni ele verme
  switch (e.type) {
    case 'catch': ef.yay(x, z, 12, 74, .42, B, .9); yil(x, 34, z, 9, [B, ALTIN], 130, 70); D.sars = max(D.sars, .12); break;
    case 'hit': ef.yay(x, z, 8, 58, .32, B, .9); yil(x, 52, z, 8, [ALTIN, B], 150, 60, 7, .45); D.es.dusur(x, z, e.kind); break;
    case 'land': D.es.dusur(x, z, e.kind); toz(x, z, 5, 5, 50, 14, .35); break;
    case 'slip': toz(x, z, 12, 9, 120, 30, .5); ef.yay(x, z, 10, 70, .4, '#ffd3a0', .8); break;
    case 'duck': ef.yay(x, z, 8, 90, .5, '#ffd21f', .9); ef.yay(x, z, 4, 54, .35, B, .7); yil(x, 14, z, 8, ['#ffd21f', B], 140, 80, 6); break;
    case 'sabun': ef.patla(dok ? dok.x : x, 8, dok ? dok.y : z, 14, { c: ['#e8f7ff', '#bfe6ff'], s: 6, hiz: 80, yuk: 60, om: .8, g: 40 }); break;
    case 'prank': if (e.s) { D.halka2 = D.halka; D.halka = e.s; const c = SICAK[e.s.id] || '#ffb81a'; ef.yay(e.s.x, e.s.y, 16, e.s.two ? 150 : 104, .6, c, 1); yil(e.s.x, 26, e.s.y, e.s.two ? 14 : 9, [c, '#fff1cf'], 150, 110, 7, .65, 150); } break;
    case 'fix': if (e.s) { ef.yay(e.s.x, e.s.y, 70, 12, .4, '#9fd8ff', .8, .8); toz(e.s.x, e.s.y, 6, 6, 60); } break;
    case 'clean': toz(x, z, 6, 6, 60, 24); break;
    case 'calm': ef.yay(x, z, 14, 60, .5, '#ffe3a8', .8); yil(x, 40, z, 7, [ALTIN, '#cfeaff'], 70, 90, 5.5, .7, 40); break;
    case 'dash': case 'dodge': toz(x, z, 7, 8, 70); break;
    case 'lunge': if (dok) toz(dok.x, dok.y, 8, 9, 90, 18, .45); break;
    case 'miss': if (dok) { toz(dok.x, dok.y, 12, 9, 110, 26, .5); ef.yay(dok.x, dok.y, 14, 70, .35, B, .6); } break;
    case 'escape': case 'cut': if (k) { ef.yay(x, z, 10, 80, .4, ALTIN, .9); yil(x, 40, z, 8, [ALTIN, B], 130, 80, 6); } break;
    case 'rage': D.sars = max(D.sars, .5); if (dok) { ef.yay(dok.x, dok.y, 24, 190, .45, '#ff6a50', .9, .90); ef.patla(dok.x, 8, dok.y, 12, { c: TOZ, s: 8, hiz: 170, yuk: 20, buyu: 1, g: -10, om: .45 }); } break;
    case 'scare': ef.yay(x, z, 10, 60 + 14 * Math.min(4, e.n || 1), .4, '#ff8a70', .8); if (e.n > 1) yil(x, 40, z, 5 + 2 * e.n, ['#ffb09c', B], 120, 70, 5.5); break;
    case 'decoy': if (k) { const b = FURN[k.i]; ef.patla(b.x + 31, 36, b.y + 46, 9, { c: B, s: 7, hiz: 70, yuk: 60, buyu: 1, g: 10, om: .7 }); toz(k.x, k.y, 7, 9, 60, 30); } break;
    case 'hide': toz(x, z, 7, 7, 60, 30); break;
    case 'spit': ef.patla(x, 46, z, 5, { c: ['#38e0c0', B], s: 4, hiz: 90, yuk: 60, g: 260, om: .5 }); break;
    case 'swallow': ef.yay(x, z, 10, 52, .4, '#38e0c0', .8); break;
    case 'dark': if (e.z) { yil(LAMBA.x, LAMBA.y, LAMBA.z, 10, ['#fff3cf', ALTIN], 130, 90, 4.5, .55, 260); D.simsek = max(D.simsek, .6); } break;
    case 'light': ef.yay(LAMBA.x, LAMBA.z + 40, 20, 220, .7, '#ffd08a', .5, .9); D.simsek = max(D.simsek, .35); break;
    case 'chain': if (e.s) { const c = SICAK[e.s.id] || '#ffb81a', o = (D.halka === e.s ? D.halka2 : D.halka) || e.s, m = Math.min(4, e.n || 2); for (let i = 0; i <= 9; i++) { const u = i / 9; ef.at({ x: o.x + (e.s.x - o.x) * u, y: 26 + Math.sin(u * Math.PI) * 70, z: o.y + (e.s.y - o.y) * u, vy: 10, g: 0, k: 1, s: 5 + 2 * u, om: .30 + .55 * u, c: i % 2 ? c : '#fff1cf', tur: 'yildiz' }); } ef.yay(e.s.x, e.s.y, 20, 90 + 26 * m, .65, c, 1, .82); yil(e.s.x, 30, e.s.y, 6 + 3 * m, [c, '#fff1cf'], 170, 130, 7.5, .7, 150); } break; // kıvılcım önceki halkadan yenisine atlar
    case 'unchain': if (D.halka) { ef.yay(D.halka.x, D.halka.y, 90, 14, .45, '#9fd8ff', .9, .8); toz(D.halka.x, D.halka.y, 10, 8, 110); } break;
    case 'near': toz(x, z, 9, 7, 120, 16, .36); ef.yay(x, z, 16, 54, .3, B, .7, .86); break;
    case 'thunder': if (!e.n) D.simsek = 1; break;
    case 'trap': toz(x, z, 5, 6, 40, 20, .35); break;
  }
}
