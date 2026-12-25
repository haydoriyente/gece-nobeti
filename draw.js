// Yalnızca çizim: oyunun durumunu okur, asla değiştirmez.
const Ciz = (() => {
  const { WALLS, FURN, SPOTS, PHONE, CAB, TEA, PUDDLE } = NobetSim, TAU = Math.PI * 2;
  const ICON = { melatonin: 'M19.500 14.500A8.200 8.200 0 019.500 4.500a8.200 8.200 0 1010 10zM16 4v4M14 6h4', aile: 'M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5', cizelge: 'M12 3l2.700 5.800 6.300.7-4.700 4.200 1.400 6.300L12 16.800 6.300 20l1.400-6.300L3 9.500l6.300-.7z', resim: 'M4 20c0-4 2-5 4-5l2.500 2.500C10.500 20 8 21 4 20zM9 14.500L18.500 4 20.500 6 11 16', atil: 'M3 15c4-7 9-9 15-7M13 4l5.500 4-4 5.500M4 20h4M11 18.500h5', tamam: 'M4 12.500l5 5L20 6.500', oyun: 'M12 3a9 9 0 100 18 9 9 0 000-18M3 12c5-3.5 13-3.5 18 0M12 3c-3.5 5-3.5 13 0 18', sohbet: 'M4 4h16v12H11l-5 4.5V16H4zM8 8.5h8M8 12h5', nefes: 'M3 8.5h10.5a2.7 2.7 0 10-2.7-2.7M3 12.5h15a3 3 0 11-3 3M3 16.5h7', masal: 'M12 6.5C10 4.5 7 4.5 3 4.5v14c4 0 7 0 9 2 2-2 5-2 9-2v-14c-4 0-7 0-9 2zM12 6.5v14',
    ilac: 'M8.5 20.5a4.6 4.6 0 01-5-7.5l8.5-8.500a4.600 4.600 0 016.500 6.500L10 19.500a4.600 4.600 0 01-1.500 1zM8 9l6.500 6.500', firlat: 'M4 9c0-3 2-4 5-3 2-1 4-1 6 0 3-1 5 0 5 3-1 2-1 4 0 6 0 3-2 4-5 3-2 1-4 1-6 0-3 1-5 0-5-3 1-2 1-4 0-6z', kos: 'M4 7h8M2 12h8M4 17h8M13 5l7 7-7 7', agla: 'M12 3a9 9 0 100 18 9 9 0 000-18M8 17c2-3 6-3 8 0M7 9l3 1M17 9l-3 1M8.500 12.500v2M15.500 12.500v2' };
  const COL = { oyun: '#ffc83d', sohbet: '#ff7a9c', nefes: '#5fd6ee', melatonin: '#b79cff', aile: '#ff9f5c', cizelge: '#ffe27a', resim: '#8fdc7a' }, P2 = {}; for (const k in ICON) P2[k] = new Path2D(ICON[k]);
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[n]}"/></svg>`;
  const KIDS = [{ h: '#5b2c1a', p: '#ff8a4c', p2: '#ffd08a', s: '#f6c9a0', st: 0 }, { h: '#f0b43c', p: '#ff8fb4', p2: '#ffd9e6', s: '#fbdcc0', st: 1 }, { h: '#2a1a16', p: '#45b7e8', p2: '#c8f0ff', s: '#d99c6c', st: 2 }, { h: '#c2481f', p: '#7ccb5a', p2: '#e2f7c4', s: '#fbd9bd', st: 3 }, { h: '#3b2620', p: '#a47be8', p2: '#e6d6ff', s: '#eab88c', st: 4 }];
  let g, floor, night, T = 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rr = (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const ci = (x, y, r, c, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry ?? r, 0, 0, TAU); g.fill(); };
  const line = (pts, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
  const text = (s, x, y, size, c, al = 'center', st) => { g.font = `800 ${size}px 'Baloo 2',system-ui`; g.textAlign = al; g.textBaseline = 'middle'; if (st) { g.lineJoin = 'round'; g.lineWidth = size * .24; g.strokeStyle = st; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); };
  const icon = (n, x, y, s, c, w = 2.3) => { g.save(); g.translate(x - s / 2, y - s / 2); g.scale(s / 24, s / 24); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(P2[n]); g.restore(); };
  const box = (x, y, w, h, z, top, front, r = 8) => { rr(x + 4, y + 8, w, h, r, '#0003'); rr(x, y - z, w, h + z, r, front); rr(x, y - z, w, h, r, top); };

  function build() { // zemin ve ışık bir kez çizilir
    floor = document.createElement('canvas'); floor.width = 1920; floor.height = 1080; const old = g; g = floor.getContext('2d'); g.scale(1.5, 1.5);
    g.fillStyle = '#2b1b47'; g.fillRect(0, 0, 1280, 720);
    const rooms = [[32, 108, 368, 242, '#f2b27c', '#eaa56c'], [400, 108, 440, 242, '#8fd3c4', '#81c8b8'], [840, 108, 408, 242, '#ffd576', '#f9ca62'], [32, 350, 1216, 130, '#c9b5ea', '#bea8e2'], [32, 480, 368, 212, '#f5a3a3', '#ec9595'], [400, 480, 440, 212, '#e8a35e', '#de9850'], [840, 480, 408, 212, '#9cc9ee', '#8dbde6']];
    for (const [x, y, w, h, a, b] of rooms) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = a; g.fillRect(x, y, w, h); g.fillStyle = b;
      if (b === '#de9850') for (let j = 0; j * 26 < h; j++) { g.fillRect(x, y + j * 26, w, 2.5); for (let i = 0; i < 6; i++) g.fillRect(x + i * 90 + (j % 2) * 45, y + j * 26, 2.5, 26); }
      else for (let j = 0; j * 38 < h; j++) for (let i = j % 2; i * 38 < w; i += 2) g.fillRect(x + i * 38, y + j * 38, 38, 38); g.restore(); }
    // halılar
    ci(1060, 290, 118, '#ff7a9c', 40); ci(1060, 290, 92, '#ffe3ea', 30); ci(1060, 290, 62, '#ff7a9c', 19);
    rr(500, 552, 260, 82, 24, '#7c3f8f'); rr(512, 562, 236, 62, 18, '#9b59b0'); for (let i = 0; i < 7; i++) ci(538 + i * 31, 593, 7, '#ffd576');
    rr(60, 236, 300, 46, 20, '#fff3dc88');
    for (let x = 80; x < 1220; x += 60) rr(x, 412, 30, 7, 4, '#ffffff55');
    // arka duvar ve pencereler
    g.fillStyle = '#5a3d8c'; g.fillRect(24, 44, 1232, 66); g.fillStyle = '#7450ad'; g.fillRect(24, 88, 1232, 22); g.fillStyle = '#fff3dc'; g.fillRect(24, 86, 1232, 4);
    const win = (x, w) => { rr(x - 5, 50, w + 10, 42, 6, '#fff3dc'); rr(x, 54, w, 34, 3, '#15265c'); for (let i = 0; i < 6; i++) ci(x + 8 + (i * 37) % (w - 12), 59 + (i * 13) % 24, 1.6, '#fff'); g.fillStyle = '#fff3dc'; g.fillRect(x + w / 2 - 2, 54, 4, 34); };
    win(110, 90); win(230, 90); win(900, 80); win(1010, 80); ci(258, 68, 9, '#ffe9a8'); ci(262, 65, 8, '#15265c');
    rr(548, 54, 150, 32, 6, '#fff3dc'); text('Doktor odası', 623, 71, 21, '#5a3d8c');
    // duvar resimleri, çocuk çizimleri
    [[1110, '#ffc83d'], [1150, '#5fd6ee'], [1190, '#ff7a9c']].forEach(([x, c], i) => { rr(x, 56 + i % 2 * 4, 28, 26, 2, '#fff'); ci(x + 14, 69 + i % 2 * 4, 7, c); });
    g = old;
    night = document.createElement('canvas'); night.width = 320; night.height = 180; const n = night.getContext('2d'); n.scale(.25, .25); n.fillStyle = 'rgba(28,14,70,.44)'; n.fillRect(0, 0, 1280, 720); n.globalCompositeOperation = 'destination-out';
    for (const [x, y, r] of [[625, 230, 270], [1050, 230, 250], [200, 250, 170], [620, 580, 240], [1045, 590, 220], [200, 580, 150], [330, 415, 170], [920, 415, 170]]) { const q = n.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(0,0,0,.95)'); q.addColorStop(1, 'rgba(0,0,0,0)'); n.fillStyle = q; n.fillRect(0, 0, 1280, 720); }
  }
  function furn(o, S) {
    const { x, y, w, h } = o, on = id => S.spots.find(s => s.id === id).on;
    if (o.k === 'bed') {
      const c = KIDS[o.c] || { p: '#ffb347', p2: '#ffe0b0' }, mess = o.c === 5 && on('yatak'), j = mess ? Math.sin(T * 16) * 4 : 0;
      box(x, y, w, h, 16, '#fff7e8', '#c98d54'); rr(x + 8, y - 11 + j, w - 16, 24, 9, '#fff'); rr(x + 8, y + 3, w - 16, 5, 3, '#e7dccb');
      if (mess) { g.save(); g.translate(x + 30, y + 44); g.rotate(.4); rr(-28, -20 + j, 60, 44, 14, c.p); rr(-18, -10 + j, 30, 10, 5, c.p2); g.restore(); } else { rr(x + 3, y + 17, w - 6, h - 24, 9, c.p); rr(x + 3, y + 17, w - 6, 12, 6, c.p2); for (let i = 0; i < 6; i++) ci(x + 17 + i % 2 * 27, y + 42 + (i >> 1) * 14, 4, c.p2); }
    } else if (o.k === 'desk') {
      box(x, y, w, h, 24, '#b9743d', '#8a5128'); rr(x + 12, y - 48, 50, 34, 5, '#33234f'); rr(x + 16, y - 44, 42, 26, 3, '#8ff0dc'); line([[x + 22, y - 36], [x + 46, y - 36]], '#2d8f80', 3); line([[x + 22, y - 28], [x + 38, y - 28]], '#2d8f80', 3);
      rr(x + 122, y - 18, 34, 22, 3, '#fff'); rr(x + 126, y - 23, 34, 22, 3, '#ffeecb'); line([[x + 131, y - 16], [x + 153, y - 16]], '#b99', 2); line([[x + 131, y - 10], [x + 147, y - 10]], '#b99', 2);
      const r = S.phone.ring > 0, s = r ? Math.sin(T * 60) * 3 : 0; rr(x + 78 + s, y - 14, 34, 18, 5, '#e63950'); rr(x + 74 + s, y - 23 - (r ? 4 : 0), 42, 11, 6, '#ff5c70');
      if (r) for (const q of [0, 1]) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(x + 95, y - 22, 28 + q * 11 + (T * 30) % 10, -2.3, -.85); g.stroke(); }
    } else if (o.k === 'cabinet') { box(x, y, w, h, 34, '#fff', '#dfeef0'); g.fillStyle = '#b8d3d8'; g.fillRect(x + w / 2 - 1.5, y + 12, 3, h - 14); rr(x + 34, y + 11, 22, 22, 5, '#e63950'); rr(x + 42, y + 14, 6, 16, 1, '#fff'); rr(x + 37, y + 19, 16, 6, 1, '#fff'); }
    else if (o.k === 'tea') { box(x, y, w, h, 20, '#a5633a', '#7a4526'); rr(x + 20, y - 50, 24, 34, 8, '#d9dfe8'); rr(x + 24, y - 64, 16, 14, 6, '#d44'); line([[x + 40, y - 58], [x + 48, y - 62]], '#d44', 4); if (S.tea.ready) { rr(x + 4, y - 16, 12, 16, 4, '#c43d12'); rr(x + 4, y - 18, 12, 4, 2, '#fff8'); for (const i of [0, 1]) line([[x + 8 + i * 5, y - 24], [x + 6 + i * 5 + Math.sin(T * 4 + i) * 3, y - 34]], '#fff9', 2.5); } }
    else if (o.k === 'chest') { box(x, y, w, h, 24, '#ff7a9c', '#d64f74'); rr(x + 8, y - 18, w - 16, h - 12, 6, '#7a2745'); const e = on('oyuncak'); if (!e) { ci(x + 26, y - 14, 13, '#5fd6ee'); ci(x + 50, y - 18, 14, '#ffc83d'); rr(x + 62, y - 30, 18, 24, 4, '#7ccb5a'); } }
    else if (o.k === 'table') { box(x, y, w, h, 20, '#fff', '#c9b5ea'); rr(x + 14, y - 12, 34, 26, 2, '#ffeecb'); line([[x + 20, y], [x + 28, y - 7], [x + 40, y + 4]], '#ff7a9c', 3);[['#e63950', 60], ['#5fd6ee', 72], ['#7ccb5a', 84]].forEach(([c, d], i) => line([[x + d, y - 6 + i * 4], [x + d + 8, y + 14 + i * 3]], c, 5)); }
    else if (o.k === 'cooler') { box(x, y, w, h, 40, '#fff', '#dbe9f3'); rr(x + 5, y - 70, 24, 36, 9, '#6bc9f2'); rr(x + 9, y - 66, 6, 24, 3, '#fff9'); rr(x + 10, y + 4, 14, 8, 3, '#5a88a8'); }
    else if (o.k === 'tv') { box(x, y, w, h, 14, '#6b4a2f', '#4b321d'); const l = on('tv'), s = l ? Math.sin(T * 50) * 2 : 0; rr(x + 8 + s, y - 44, 72, 46, 7, '#231a35'); rr(x + 13 + s, y - 39, 62, 36, 4, l ? ['#ffc83d', '#ff7a9c', '#5fd6ee'][(T * 8 | 0) % 3] : '#3f5f8f'); if (l) text('GOL!', x + 44 + s, y - 20, 23, '#fff', 'center', '#231a35'); }
    else if (o.k === 'sofa') { box(x, y, w, h, 14, '#3da99e', '#2a7d75', 16); rr(x, y - 14, 20, h + 8, 10, '#2f938a'); rr(x + w - 20, y - 14, 20, h + 8, 10, '#2f938a'); if (!on('kale')) { rr(x + 30, y - 12, 44, 32, 10, '#ffc83d'); rr(x + 130, y - 12, 44, 32, 10, '#ff7a9c'); } }
    else if (o.k === 'dining') { box(x, y, w, h, 20, '#ffe1b0', '#c98d54', 14); const l = on('kasik'); for (let i = 0; i < 3; i++) { const b = l ? Math.abs(Math.sin(T * 14 + i)) * 16 : 0; ci(x + 32 + i * 53, y + 8 - b, 17, '#fff', 12); ci(x + 32 + i * 53, y + 8 - b, 11, '#dcebf5', 7); line([[x + 54 + i * 53, y + 14 - b * 1.4], [x + 56 + i * 53, y - 4 - b * 1.4]], '#9fb0c4', 4); } }
  }
  function spotFx(s) {
    if (!s.on) return; const { x, y } = s, w = Math.sin(T * 12);
    if (s.id === 'duvar') { line([[868, 58], [886, 82], [902, 56], [920, 84], [940, 60]], '#e63950', 6); line([[948, 80], [960, 60], [975, 80]], '#ffc83d', 6); ci(880, 98, 10, '#5fd6ee'); }
    if (s.id === 'oyuncak') [[-50, 14, '#5fd6ee'], [-20, 30, '#ffc83d'], [16, 12, '#7ccb5a'], [40, 34, '#ff7a9c'], [-70, 40, '#b79cff']].forEach(([a, b, c], i) => { i % 2 ? rr(x + a, y + b, 18, 18, 4, c) : ci(x + a, y + b, 10, c); ci(x + a - 3, y + b - 3, 3, '#fff8'); });
    if (s.id === 'sebil') { ci(PUDDLE.x, PUDDLE.y, PUDDLE.r, '#6bc9f2cc', 36); ci(PUDDLE.x + w * 3, PUDDLE.y - 6, 38, '#a8e6ffaa', 18); }
    if (s.id === 'kale') { [[-60, 0, '#ffc83d'], [-24, 6, '#ff7a9c'], [14, 0, '#5fd6ee'], [50, 6, '#b79cff'], [-42, -24, '#fff'], [-4, -22, '#7ccb5a'], [32, -24, '#ffc83d'], [-20, -46, '#ff7a9c'], [14, -46, '#fff']].forEach(([a, b, c]) => { rr(x + a - 21, y + b - 11, 42, 28, 11, '#0003'); rr(x + a - 21, y + b - 14, 42, 28, 11, c); }); line([[x, y - 58], [x, y - 92]], '#8a5128', 4); g.fillStyle = '#e63950'; g.beginPath(); g.moveTo(x, y - 92); g.lineTo(x + 30, y - 82 + w * 3); g.lineTo(x, y - 72); g.fill(); }
  }
  function basket(o) { const w = Math.sin(T * 9) * (Math.sin(T * 2.2) > .5 ? .07 : 0); g.save(); g.translate(o.x, o.y + 8); ci(0, 3, 30, '#1d113355', 11); g.rotate(still ? 0 : w); rr(-27, -40, 54, 42, 10, '#c98d54'); for (let i = 0; i < 3; i++) line([[-24, -31 + i * 12], [24, -31 + i * 12]], '#a56c39', 3); rr(-31, -48, 62, 13, 6, '#e0aa70'); ci(-14, -49, 11, '#ff8fb4', 7); ci(4, -51, 14, '#fff', 8); ci(18, -48, 9, '#5fd6ee', 6); for (const s of [-1, 1]) { ci(s * 8, -26, 6, '#fff', (T % 2.700) < .12 ? 1 : 7); ci(s * 8 + 1, -25, 3, '#33203a', (T % 2.700) < .12 ? .5 : 3.600); } g.restore(); }
  function person(o, k, S) { // k: çocuk görünümü, yoksa doktor
    if (o.hid > 0) return basket(o); const mad = !k && o.rage > 0, tense = !k && !mad && o.nerve > 55;
    const doc = !k, z = doc ? 1.32 : 1.08, ph = T * (doc ? 13 : 16) + (o.i || 0), mv = o.v || 0, bob = still ? 0 : Math.abs(Math.sin(ph)) * 5 * mv, sw = Math.sin(ph) * mv, up = o.fy < -.6, lx = o.fx * 5, cry = o.cry > 0, asleep = o.calm > 0 && mv < .2, hurt = o.stun > .15 && (doc || !o.held);
    g.save(); g.translate(o.x, o.y + 8); ci(0, 4, 21 * z, '#1d113355', 9 * z); if (hurt) g.rotate(Math.sin(T * 30) * .12); g.scale(z, z);
    if (o.lungeT > 0) g.rotate((o.fx < 0 ? -1 : 1) * .5); const skin = mad ? '#ff7d62' : tense ? '#f7b08f' : doc ? '#f3c7a2' : k.s, main = doc ? '#fff' : k.p;
    rr(-11, -9 - Math.max(0, sw) * 6, 9, 11, 4, doc ? '#3da99e' : k.p); rr(2, -9 - Math.max(0, -sw) * 6, 9, 11, 4, doc ? '#3da99e' : k.p); // ayak
    g.translate(0, -bob);
    const throwing = !doc && o.throwCd > (o.bot ? 3.5 : 1.7), arm = cry || mad ? -16 : throwing ? -14 : sw * 5;
    rr(-19, -30 + arm * (throwing ? .2 : 1), 9, 19, 5, main); ci(-14.500, -12 + arm * (throwing ? .2 : 1), 4.500, skin); rr(10, -30 - arm * (cry || mad ? -1 : 1) + (throwing ? -14 : 0), 9, 19, 5, main); ci(14.500, -12 - arm * (cry || mad ? -1 : 1) + (throwing ? -14 : 0), 4.500, skin);
    rr(-14, -33, 28, 28, 10, main);
    if (doc) { if (!up) { g.fillStyle = '#4fd0c5'; g.beginPath(); g.moveTo(-6, -33); g.lineTo(6, -33); g.lineTo(0, -19); g.fill(); g.strokeStyle = '#33234f'; g.lineWidth = 2.200; g.beginPath(); g.arc(0, -29, 7, .2, 2.9); g.stroke(); ci(6, -20, 2.600, '#33234f'); rr(-11, -20, 7, 7, 2, '#dfe6ee'); line([[-8, -24], [-8, -18]], '#e63950', 2); } g.fillStyle = '#dfe6ee'; g.fillRect(-.8, -18, 1.600, 12); }
    else for (let i = 0; i < 4; i++) ci(-7 + (i % 2) * 14, -25 + (i >> 1) * 11, 2.600, k.p2);
    // baş
    const hy = -48; const hair = doc ? '#4a2718' : k.h;
    if (mad) { g.fillStyle = hair; for (let i = -3; i <= 3; i++) { const a = i * .42, j = still ? 0 : Math.sin(T * 30 + i * 2) * 2; g.beginPath(); g.moveTo(Math.sin(a - .2) * 16, hy - Math.cos(a - .2) * 14); g.lineTo(Math.sin(a) * (34 + j), hy - Math.cos(a) * (34 + j)); g.lineTo(Math.sin(a + .2) * 16, hy - Math.cos(a + .2) * 14); g.fill(); } }
    else if (doc) { ci(-lx * .8, hy - 20, 8.500, hair); ci(-lx * .8, hy - 20, 4, '#ff7a9c'); if (tense) for (const a of [-1, 1]) line([[a * 12, hy - 14], [a * 21, hy - 24], [a * 25, hy - 18]], hair, 2.600); }
    if (mad || tense) for (const s of [-1, 1]) for (let i = 0; i < (mad ? 3 : 1); i++) { const t = (T * (mad ? 2.200 : 1) + i / 3) % 1; ci(s * (21 + t * 22), hy - 2 - t * 14, 4 + t * 6, `rgba(255,255,255,${.85 - t * .85})`); }
    if (k && k.st === 1) { ci(-19, hy - 2 + sw * 2, 7.500, hair, 10); ci(19, hy - 2 - sw * 2, 7.500, hair, 10); }
    if (k && k.st === 4) { ci(-13, hy - 15, 8, hair); ci(13, hy - 15, 8, hair); }
    ci(0, hy, 18.500, hair, 18); if (!up) { ci(lx * .5, hy + 3, 16, skin, 14.500); ci(-16.500 + lx * .2, hy + 3, 3.500, skin); ci(16.500 + lx * .2, hy + 3, 3.500, skin); }
    g.save(); g.beginPath(); g.ellipse(0, hy, 18.500, 18, 0, 0, TAU); g.clip(); g.fillStyle = hair;
    if (!up) { if (doc) { g.beginPath(); g.ellipse(-9 + lx * .3, hy - 13, 13, 9, -.5, 0, TAU); g.ellipse(10 + lx * .3, hy - 13, 12, 8, .5, 0, TAU); g.fill(); } else if (k.st === 2) for (let i = -2; i < 3; i++) ci(i * 7 + lx * .3, hy - 13, 6, hair); else if (k.st === 1) { g.fillRect(-20, hy - 20, 40, 12); } else { g.beginPath(); g.ellipse(-3 + lx * .3, hy - 15, 20, 9.500, k.st === 3 ? .25 : -.18, 0, TAU); g.fill(); } } g.restore();
    if (k && (k.st === 0 || k.st === 3)) { g.fillStyle = hair; for (const a of k.st ? [-9, 0, 9] : [-4, 4]) { g.beginPath(); g.moveTo(a - 5, hy - 14); g.lineTo(a + (k.st ? a * .3 : 3), hy - 27); g.lineTo(a + 5, hy - 14); g.fill(); } }
    if (!up) {
      const e = '#33203a', ex = lx, y = hy + 3 + (o.fy > .5 ? 1.500 : 0);
      if (mad) { for (const s of [-1, 1]) { ci(ex + s * 7, y - 1, 6, '#fff', 6.500); ci(ex + s * 7 + Math.sin(T * 25) * 1.500, y - 1, 2, e); line([[ex + s * 13, y - 12], [ex + s * 2.500, y - 6]], hair, 3.200); } ci(ex, y + 8, 6.500, '#7a2038', 5 + Math.sin(T * 22) * 1.500); rr(ex - 5, y + 4, 10, 2.600, 1, '#fff'); }
      else if (asleep || cry || hurt) { for (const s of [-1, 1]) { g.strokeStyle = e; g.lineWidth = 2.400; g.lineCap = 'round'; g.beginPath(); if (hurt) { g.moveTo(ex + s * 6.500 - 3, y - 3); g.lineTo(ex + s * 6.500 + 3, y + 1); g.moveTo(ex + s * 6.500 + 3, y - 3); g.lineTo(ex + s * 6.500 - 3, y + 1); } else g.arc(ex + s * 6.500, y - 2, 3.400, cry ? Math.PI : 0, cry ? TAU : Math.PI); g.stroke(); } }
      else { const bl = (T + (o.i || 7) * .7) % 3.300 < .1 ? .15 : 1; for (const s of [-1, 1]) { ci(ex + s * 6.500, y - 1, doc ? 2.700 : 3.300, e, (doc ? 3 : 3.900) * bl); if (bl === 1) ci(ex + s * 6.500 + 1, y - 2.500, 1.100, '#fff'); if (doc) { g.strokeStyle = '#b27a86'; g.lineWidth = 1.700; g.beginPath(); g.arc(ex + s * 6.500, y + 1, 4, .4, 2.700); g.stroke(); } else line([[ex + s * 10, y - 8], [ex + s * 3.500, y - 6]], hair, 2.200); } }
      if (!doc) { ci(ex - 10, y + 5, 3.400, '#ff7a7a66', 2.300); ci(ex + 10, y + 5, 3.400, '#ff7a7a66', 2.300); }
      if (mad) {} else if (cry) { ci(ex, y + 8, 5.500, '#7a2038', 5 + Math.sin(T * 20)); ci(ex, y + 10.500, 3.300, '#ff7a8a', 2); for (const s of [-1, 1]) for (const q of [0, .5]) { const t = (T * 1.800 + q) % 1; ci(ex + s * (8 + t * 13), y + 1 + t * t * 20 - t * 7, 3 * (1 - t * .5), '#6bd2ff'); } }
      else if (o.med === 2) { ci(ex + 9, y + 6, 6.500, skin, 5.800); g.strokeStyle = '#c4785e'; g.lineWidth = 1.600; g.beginPath(); g.arc(ex + 9, y + 6, 6, -.6, 1.900); g.stroke(); line([[ex - 4, y + 8], [ex + 2, y + 7]], e, 2.200); }
      else { g.strokeStyle = e; g.lineWidth = 2.200; g.beginPath(); if (doc) { const talk = o.ch || o.pick ? Math.abs(Math.sin(T * 14)) * 3 : 0; if (talk) ci(ex, y + 7, 3, '#7a2038', talk); else { g.arc(ex, y + 6, 3, .3, 2.800); g.stroke(); } } else { g.arc(ex, y + 5, 5, .15, 3); g.stroke(); } }
    }
    if (doc && o.tray) { rr(-16, -24, 32, 6, 3, '#9fb0c4'); for (let i = 0; i < 3; i++) rr(-12 + i * 9, -31, 6, 8, 2, ['#ff7a9c', '#fff', '#ffc83d'][i]); }
    g.restore();
    if (doc && o.tea > 0) for (let i = 0; i < 3; i++) { const t = (T * 2 + i / 3) % 1; ci(o.x - o.fx * (20 + t * 26), o.y - 10 - o.fy * t * 26, 5 * (1 - t), '#fff8'); }
    if (o.tired > 0 && o.dashT <= 0 && !asleep) for (const s of [-1, 1]) { const t = (T * 2.500 + (s + 1) / 4) % 1; ci(o.x + s * (20 + t * 12), o.y - 58 - t * 12, 4.500 * (1 - t) + 1, '#8fdcff'); }
    if (asleep) for (let i = 0; i < 2; i++) { const t = (T * .5 + i * .5) % 1; g.globalAlpha = 1 - t; text('z', o.x + 22 + t * 14, o.y - 52 - t * 30, 18 + t * 10, '#fff', 'center', '#33234f'); g.globalAlpha = 1; }
  }
  function need(k, S, doc) {
    if (k.calm > 0 || k.held || k.hid > 0) return; const y = k.y - 88; if (k.med === 2) { rr(k.x - 26, y - 24, 52, 48, 16, '#fff'); icon('ilac', k.x, y, 32, '#e63950', 2.600); return; }
    if (k.med === 1) { ci(k.x, y, 18, '#fff'); icon('ilac', k.x, y, 24, '#e63950', 2.800); }
  }
  const ring = (x, y, p, c, r = 26) => { g.lineCap = 'round'; g.strokeStyle = '#1d1133aa'; g.lineWidth = 11; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.strokeStyle = c; g.lineWidth = 7; g.beginPath(); g.arc(x, y, r, -TAU / 4, -TAU / 4 + TAU * Math.min(1, p)); g.stroke(); };
  function shot(o, z = 26) { g.save(); g.translate(o.x, o.y - z); g.rotate(o.r || 0); if (o.kind === 0) { rr(-16, -11, 32, 22, 9, '#fff'); rr(-16, -2, 32, 4, 2, '#ff7a9c'); } else if (o.kind === 1) { rr(-14, -7, 28, 14, 7, '#45b7e8'); rr(-2, -8, 10, 16, 4, '#1f86b8'); } else { ci(0, 0, 11, '#b5793f'); ci(-8, -9, 5, '#b5793f'); ci(8, -9, 5, '#b5793f'); ci(0, 3, 5, '#f0cf9c'); ci(-4, -2, 1.700, '#321'); ci(4, -2, 1.700, '#321'); } g.restore(); }
  function marker(s, c, big) { const p = still ? 0 : Math.sin(T * 5) * 4; g.strokeStyle = c; g.lineWidth = big ? 6 : 4; g.setLineDash([10, 8]); g.beginPath(); g.ellipse(s.x, s.y + 6, 32 + p, 18 + p * .6, 0, 0, TAU); g.stroke(); g.setLineDash([]); g.fillStyle = c; const y = s.y - 34 + p; g.beginPath(); g.moveTo(s.x - 11, y); g.lineTo(s.x + 11, y); g.lineTo(s.x, y + 14); g.fill(); }

  function frame(ctx, S, view, time, parts, bubbles) {
    g = ctx; T = time; if (!floor) build();
    g.setTransform(view.k, 0, 0, view.k, view.ox * view.k, view.oy * view.k); g.fillStyle = '#2b1b47'; g.fillRect(-view.ox, -view.oy, view.w, view.h); g.drawImage(floor, 0, 0, 1280, 720);
    const role = S.human, me = role === 'kid' ? S.kids[0] : role === 'doc' ? S.doc : null;
    for (const s of S.spots) if (s.id !== 'kale') spotFx(s);
    if (role === 'doc') { for (const s of S.spots) if (s.on) marker(s, '#e63950', true); if (S.phone.ring > 0) marker(PHONE, '#e63950', true); if (S.med.on && !S.doc.tray) marker(CAB, '#fff', true); if (S.tea.ready) marker(TEA, '#c43d12'); }
    if (role === 'kid') for (const s of S.spots) if (!s.on && s.cd <= 0) marker(s, s.two ? '#a13fd0' : '#e0457a', s.two);
    if (me) { g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.ellipse(me.x, me.y + 10, 30, 14, 0, 0, TAU); g.stroke(); }
    const items = [];
    for (const f of FURN) items.push([f.y + f.h, () => furn(f, S)]);
    for (const w of WALLS) items.push([w.y + w.h, () => { rr(w.x, w.y - 26, w.w, w.h + 26, 5, '#5a3d8c'); rr(w.x, w.y - 26, w.w, w.h, 5, '#8c68c6'); }]);
    const kale = S.spots.find(s => s.id === 'kale'); if (kale.on) items.push([kale.y + 10, () => spotFx(kale)]);
    for (const k of S.kids) if (k.decoy > 0) { const h = NobetSim.HOMES[k.i], c = KIDS[k.i]; items.push([h.y + 4, () => { g.globalAlpha = Math.min(1, k.decoy); rr(h.x - 20, h.y - 22, 40, 26, 10, '#fff'); rr(h.x - 16, h.y - 46, 32, 26, 10, c.p); ci(h.x - 6, h.y - 34, 2.500, '#33203a'); ci(h.x + 6, h.y - 34, 2.500, '#33203a'); line([[h.x - 5, h.y - 27], [h.x + 5, h.y - 27]], '#33203a', 2); g.globalAlpha = 1; }]); }
    for (const k of S.kids) items.push([k.y + 10, () => person(k, KIDS[k.i], S)]); items.push([S.doc.y + 10, () => person(S.doc, null, S)]);
    for (const o of S.shots) items.push([o.y + 30, () => shot(o)]);
    items.sort((a, b) => a[0] - b[0]); for (const i of items) i[1]();
    g.drawImage(night, 0, 0, 1280, 720); g.fillStyle = 'rgba(28,14,70,.44)'; g.fillRect(-view.ox - 20, -view.oy, view.ox + 20, view.h); g.fillRect(1280, -view.oy, view.ox + 20, view.h); if (view.oy > 0) { g.fillRect(0, -view.oy, 1280, view.oy); g.fillRect(0, 720, 1280, view.oy); }
    for (const k of S.kids) need(k, S, role !== 'kid');
    if (role === 'kid') { const k = me; if (k.calm <= 0) text('Sen', k.x, k.y - 86, 22, '#fff', 'center', '#d64f74'); if (k.cheek > 0) ring(k.x, k.y - 88, k.cheek / 6, '#e63950', 32); }
    for (const s of S.spots) if (s.prog > 0) { ring(s.x, s.y - 66, s.prog, '#ff7a9c'); if (s.two && s.who < 2) text('1 kişi daha!', s.x, s.y - 106, 24, '#fff', 'center', '#a13fd0'); }
    const d = S.doc; if (d.actT > 0) ring(d.x, d.y - 106, d.actT / d.actDur, '#4fd0c5'); if (d.ch) { ring(d.x, d.y - 108, d.ch.t / d.ch.dur, COL[NobetSim.TOOLS[d.ch.tool]], 30); icon(NobetSim.TOOLS[d.ch.tool], d.x, d.y - 108, 32, '#fff'); }
    if (role === 'doc' && !d.pick && !d.ch) { // en yakın uyanık çocuğu göster
      let k = null, bd = 1e9; for (const q of S.kids) { const e = NobetSim.dist(q, d); if (!q.calm && !(q.hid > 0) && q.med !== 1 && q.med !== 2 && e < bd) { bd = e; k = q; } }
      if (k) { const y = k.y - 84 + (still ? 0 : Math.sin(T * 7) * 5); g.fillStyle = '#fff'; g.strokeStyle = '#2b1b47'; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(k.x - 15, y - 16); g.lineTo(k.x + 15, y - 16); g.lineTo(k.x, y + 4); g.closePath(); g.stroke(); g.fill(); }
    }
    for (const p of parts) { g.globalAlpha = Math.min(1, p.life * 2); if (p.text) text(p.text, p.x, p.y, p.s, p.c, 'center', '#2b1b47'); else if (p.kind != null) shot({ x: p.x, y: p.y, kind: p.kind, r: p.r }, 4); else ci(p.x, p.y, p.s, p.c); } g.globalAlpha = 1;
    for (const b of bubbles) { const w = b.w || (g.font = "800 22px 'Baloo 2',system-ui", b.w = g.measureText(b.text).width + 30), x = Math.max(w / 2 + 36, Math.min(1244 - w / 2, b.o.x)), y = Math.max(76, b.o.y - 128); g.globalAlpha = Math.min(1, b.life * 4); rr(x - w / 2, y - 20, w, 40, 16, '#fff'); g.beginPath(); g.moveTo(b.o.x - 8, y + 19); g.lineTo(b.o.x + 8, y + 19); g.lineTo(b.o.x, y + 31); g.fill(); text(b.text, x, y + 2, 22, '#2b1b47'); g.globalAlpha = 1; }
    if (S.doc.rage > 0 && !still) { g.strokeStyle = '#ffffff55'; g.lineWidth = 5; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU + (T * 9 | 0) * .7, q = 330 + (i * 53) % 90; g.beginPath(); g.moveTo(d.x + Math.cos(a) * q, d.y - 30 + Math.sin(a) * q * .7); g.lineTo(d.x + Math.cos(a) * 1300, d.y - 30 + Math.sin(a) * 910); g.stroke(); } }
    if (S.flash > 0) { g.fillStyle = `rgba(225,235,255,${still ? .2 : S.flash * .75})`; g.fillRect(-view.ox, -view.oy, view.w, view.h); }
    if (S.chaos > 70) { const a = (S.chaos - 70) / 30 * (still ? .4 : .3 + Math.sin(T * 7) * .15); g.strokeStyle = `rgba(255,50,80,${a})`; g.lineWidth = 46; g.strokeRect(-view.ox, -view.oy, view.w, view.h); }
  }
  return { frame, svg, COL };
})();
