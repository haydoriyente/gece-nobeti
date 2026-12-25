// Yalnızca çizim: oyunun durumunu (S) okur, asla değiştirmez.
// Bölümler: 1 yardımcılar · 2 önbellek · 3 simgeler · 4 zemin, duvar, ışık · 5 eşyalar · 6 yaramazlık ve tuzak
//           7 karakter parçaları · 8 karakter hareketi · 9 yatak ve sepet · 10 göstergeler · 11 kare · 12 portre
const Ciz = (() => {
  const { WALLS, FURN, HOMES, PHONE, CAB, TEA, PUDDLE } = NobetSim, TAU = Math.PI * 2, { sin, cos, abs, min, max, PI } = Math;
  const INK = '#2a1538', YAZI = "'Baloo 2',ui-rounded,system-ui,sans-serif";
  const hareketAz = matchMedia('(prefers-reduced-motion:reduce)');
  let g, T = 0, still = hareketAz.matches;
  hareketAz.addEventListener?.('change', e => still = e.matches);

  // ───────── 1. yardımcılar ─────────
  const kis = (v, a, b) => v < a ? a : v > b ? b : v, ara = (a, b, t) => a + (b - a) * t;
  const sar = a => { while (a > PI) a -= TAU; while (a < -PI) a += TAU; return a; }; // açıyı -π..π'ye getir
  const yumusa = t => t * t * (3 - 2 * t), seker = t => { t = 1 - t; return 1 - t * t * t + sin(t * PI) * t * .35; }; // sekerek yerleşme
  const zar = n => { const s = sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }; // sabit rastgele: aynı sayıya hep aynı değer
  const boya = (c, st, w) => { if (st) { g.strokeStyle = st; g.lineWidth = w || 2.5; g.lineJoin = 'round'; g.stroke(); } if (c) { g.fillStyle = c; g.fill(); } };
  const rr = (x, y, w, h, r, c, st, sw) => { g.beginPath(); g.roundRect(x, y, w, h, r); boya(c, st, sw); };
  const ci = (x, y, r, c, ry, rot, st, sw) => { g.beginPath(); g.ellipse(x, y, r, ry ?? r, rot || 0, 0, TAU); boya(c, st, sw); };
  const cizgi = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const yay = (x, y, r, a, b, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, a, b); g.stroke(); };
  const cok = (c, st, w, ...p) => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); boya(c, st, w); }; // çokgen
  const yildizYol = (x, y, r, ic = .5, n = 5, a0 = -PI / 2) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = a0 + i * PI / n, q = i % 2 ? r * ic : r; g.lineTo(x + cos(a) * q, y + sin(a) * q); } g.closePath(); };
  const yildiz = (x, y, r, c, st, w) => { yildizYol(x, y, r); boya(c, st, w); };
  const kalp = (x, y, r, c) => { g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.9, y - r * .3, x - r * .9, y - r * 1.4, x, y - r * .45); g.bezierCurveTo(x + r * .9, y - r * 1.4, x + r * 1.9, y - r * .3, x, y + r);
    boya(c); };
  const hilal = (x, y, r, c) => { g.beginPath(); g.arc(x, y, r, .6, TAU - .6 + .2); g.quadraticCurveTo(x - r * .3, y - r * .1, x + r * cos(.6), y + r * sin(.6)); boya(c); };
  const yazi = (s, x, y, b, c, st, al = 'center') => { g.font = `800 ${b}px ${YAZI}`; g.textAlign = al; g.textBaseline = 'middle'; if (st) { g.lineJoin = 'round'; g.lineWidth = b * .28; g.strokeStyle = st; g.strokeText(s, x, y);
    } g.fillStyle = c; g.fillText(s, x, y); };
  const koyu = (hex, o) => { const n = parseInt(hex.slice(1), 16), f = v => Math.round(o < 0 ? v * (1 + o) : v + (255 - v) * o); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }; // o<0 koyulaştırır, o>0 açar

  // ───────── 2. önbellek ─────────
  // Pahalı şekiller bir kez küçük tuvale çizilir. QS: durağan eşya çözünürlüğü, QK: karakter (döndüğü için daha sık) çözünürlüğü
  let QS = 1, QK = 1.6;
  const depo = new Map();
  const tuval = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, Math.ceil(w)); c.height = max(1, Math.ceil(h)); return c; };
  // x0,y0: köke göre sol üst; kon: dış çizgi kalınlığı (siluetin çevresine tek renk halka)
  function sprite(x0, y0, w, h, q, ciz, kon) {
    const c = tuval(w * q, h * q), eski = g; g = c.getContext('2d'); g.scale(q, q); g.translate(-x0, -y0); ciz(); g = eski;
    return { c: kon ? kontur(c, kon * q) : c, x: x0, y: y0, w: c.width / q, h: c.height / q };
  }
  function kontur(c, w, renk = INK) {
    const o = tuval(c.width, c.height), n = o.getContext('2d'), m = max(16, Math.ceil(w * 5));
    for (let i = 0; i < m; i++) n.drawImage(c, cos(i / m * TAU) * w, sin(i / m * TAU) * w);
    n.globalCompositeOperation = 'source-in'; n.fillStyle = renk; n.fillRect(0, 0, o.width, o.height);
    n.globalCompositeOperation = 'source-over'; n.drawImage(c, 0, 0); return o;
  }
  const bul = (ad, uret) => { let s = depo.get(ad); if (!s) depo.set(ad, s = uret()); return s; };
  const bas = (s, x = 0, y = 0) => g.drawImage(s.c, x + s.x, y + s.y, s.w, s.h);

  // ───────── 3. simgeler ─────────
  // 24x24, tek yol, yuvarlak uçlu çizgi. "h.01" yuvarlak nokta üretir.
  const ICON = {
    melatonin: 'M20 14.2A8.5 8.5 0 1 1 9.8 4a6.8 6.8 0 0 0 10.2 10.2zM17 3.2v4.6M14.7 5.5h4.6',
    nefes: 'M3 8.5h10.3a2.7 2.7 0 1 0-2.6-3.5M3 12.5h15a2.9 2.9 0 1 1-2.8 3.7M3 16.5h7.2a2 2 0 1 1-1.9 2.7',
    aile: 'M3 11.6L12 4l9 7.6M5.7 9.6V20h12.6V9.6M12 17.4c-3.9-2.5-3.5-5.5-1.7-5.5 1.1 0 1.7 1.2 1.7 1.2s.6-1.2 1.7-1.2c1.8 0 2.2 3-1.7 5.5z',
    oyun: 'M7.5 4h9A3.5 3.5 0 0 1 20 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5v-9A3.5 3.5 0 0 1 7.5 4zM8.6 8.6h.01M15.4 8.6h.01M12 12h.01M8.6 15.4h.01M15.4 15.4h.01',
    sohbet: 'M7 4.5h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-4.5L7.5 20.5v-4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4zM8 10.5h.01M12 10.5h.01M16 10.5h.01',
    cizelge: 'M12 3l2.7 5.8 6.3.7-4.7 4.2 1.4 6.3L12 16.8 6.3 20l1.4-6.3L3 9.5l6.3-.7z',
    resim: 'M12 3.5a8.5 8.5 0 1 0 0 17c1.9 0 2.2-1.3 1.5-2.5-.9-1.5.1-2.9 1.7-2.9h2A3.3 3.3 0 0 0 20.5 11.8C20.5 7 16.7 3.5 12 3.5zM8 12.5h.01M9.7 8.3h.01M14.3 8.3h.01',
    ilac: 'M8.7 20.3a4.6 4.6 0 0 1-5-7.5l8.6-8.6a4.6 4.6 0 0 1 6.5 6.5l-8.6 8.6a4.6 4.6 0 0 1-1.5 1zM8 8.5l6.5 6.5',
    firlat: 'M9 8.5c0-2.7 1.7-3.6 4.3-2.7 1.5-.7 2.9-.7 4.4 0 2.6-.9 4.3 0 4.3 2.7-.8 2.3-.8 4.7 0 7 0 2.7-1.7 3.6-4.3 2.7-1.5.7-2.9.7-4.4 0-2.6.9-4.3 0-4.3-2.7.8-2.3.8-4.7 0-7zM2 8.5h3.5M2 12h4M2 15.5h3.5',
    kos: 'M3.5 7.5H10M2 12h6.5M3.5 16.5H10M13.5 5.5L20.5 12l-7 6.5',
    agla: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8.5 17c1.8-2.7 5.2-2.7 7 0M7 9.6c.9-.9 2.1-.9 3 0M14 9.6c.9-.9 2.1-.9 3 0M7.2 12.5v2.4M16.8 12.5v2.4',
    atil: 'M3.5 14.5C6.5 7 12 5 18 8.5M18.7 3.5V9h-5.5M4 20h5M12.5 20h7.5',
    tamam: 'M4 12.8l5.2 5.2L20 6.5',
    tuzak: 'M12 3v8.5M8.3 8L12 11.7 15.7 8M6 14c-2 .7-3.2 1.7-3.2 2.8C2.8 19.2 7 21 12 21s9.2-1.8 9.2-4.2c0-1.1-1.2-2.1-3.2-2.8',
    cirpin: 'M10 4c3 2.7-3 5.3 0 8s-3 5.3 0 8M15 4c3 2.7-3 5.3 0 8s-3 5.3 0 8M5 8.5L3 12l2 3.5M20 8.5l2 3.5-2 3.5',
    araba: 'M4.8 16.5H3.5a1 1 0 0 1-1-1v-3c0-1 .7-1.7 1.6-1.9l2-.4 2-3.6C8.5 5.9 9.1 5.5 10 5.5h4.3c.8 0 1.5.4 1.9 1l2.2 3.7 1.7.4c.9.2 1.5 1 1.5 1.9v3a1 1 0 0 1-1 1h-1.3M9.4 16.5h5.2M7.1 14.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4M16.9 14.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4M12.2 6v4.2M6.5 10.2h11.5',
    sabun: 'M6 12.5h12a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3zM8 16.5h5M8.5 5.5a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6M15.5 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
    ordek: 'M3.5 13.5c2.5 1 5 .6 6.3-1C8 11 7.5 9.5 7.7 7.9 8 5.4 10 4 12.2 4c2.5 0 4.4 1.8 4.5 4.2l4 .9c-.4 1.6-1.9 2.4-4 2.3-.2 1 .1 1.4 1 2 2.3 1.6 1.3 6.6-4.7 6.6H9.5c-3.7 0-6-2.7-6-6.5zM12.8 8h.01M9.5 16.5c1.7.7 3.5.5 4.8-.6',
    arti: 'M12 4.5v15M4.5 12h15',
    paylas: 'M12 15V3.5M7.8 7.3L12 3.2l4.2 4.1M8 11H6.5A2.5 2.5 0 0 0 4 13.5v5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-5a2.5 2.5 0 0 0-2.5-2.5H16',
    arkadas: 'M9 4a3.6 3.6 0 1 0 0 7.2A3.6 3.6 0 0 0 9 4M2.5 20c0-3.7 2.7-5.8 6.5-5.8s6.5 2.1 6.5 5.8M16 4.6a3.3 3.3 0 0 1 0 6.2M18.3 14.8c2.1.8 3.2 2.6 3.2 5.2',
    ayar: 'M10.2 5.3L10.4 2.8L13.6 2.8L13.8 5.3L15.4 6L17.3 4.4L19.6 6.7L18 8.6L18.7 10.2L21.2 10.4L21.2 13.6L18.7 13.8L18 15.4L19.6 17.3L17.3 19.6L15.4 18L13.8 18.7L13.6 21.2L10.4 21.2L10.2 18.7L8.6 18L6.7 19.6L4.4 17.3L6 15.4L5.3 13.8L2.8 13.6L2.8 10.4L5.3 10.2L6 8.6L4.4 6.7L6.7 4.4L8.6 6zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6',
    ses: 'M4 9.3v5.4h3.7L12.5 19V5L7.7 9.3zM16 9.2a4 4 0 0 1 0 5.6M18.7 6.5a8 8 0 0 1 0 11',
    sessiz: 'M4 9.3v5.4h3.7L12.5 19V5L7.7 9.3zM16.5 9.5l5 5M21.5 9.5l-5 5',
    duraklat: 'M8 5.5v13M16 5.5v13M8.6 5.5v13M15.4 5.5v13',
    cikis: 'M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10M9.5 12H20.5M16.5 7.8L20.7 12l-4.2 4.2',
    tac: 'M4 18.5L2.8 8l5 3.8L12 5l4.2 6.8 5-3.8L20 18.5zM8.5 15h7',
    kopyala: 'M11 8.5h7a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 8.5 18v-7A2.5 2.5 0 0 1 11 8.5zM5.5 15.5A2 2 0 0 1 3.5 13.5V6A2.5 2.5 0 0 1 6 3.5h7.5a2 2 0 0 1 2 2',
    bot: 'M7 8h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3zM12 8V4.5M12 3.5h.01M8.8 12.7v1.3M15.2 12.7v1.3M9.5 17h5M1.8 13v2.5M22.2 13v2.5',
    doktor: 'M6 3.5H4.5V9a4.5 4.5 0 0 0 9 0V3.5H12M9 13.5V15a5 5 0 0 0 10 0v-2.3M19 8.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4',
    kalem: 'M4 20l1-4.5L16.3 4.2a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19zM14 6.5l3.5 3.5',
    geri: 'M20 12H4.5M10.5 5.5L4 12l6.5 6.5',
    // oyun içi işaretlerde kullanılanlar
    zil: 'M12 4a5.8 5.8 0 0 0-5.8 5.8c0 4-1.2 5.3-2.2 6.7h16c-1-1.4-2.2-2.7-2.2-6.7A5.8 5.8 0 0 0 12 4zM10 20c1.2 1 2.8 1 4 0',
    duvar: 'M5 4h12v5H5zM17 6.5h3V12h-8v3M10.5 15h3v5.5h-3z',
    oyuncak: 'M4 13h7v7H4zM13 13h7v7h-7zM8.5 4h7v7h-7z',
    sebil: 'M12 3.5c3.5 4.2 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2-5.8 5.5-10zM9.5 14.5a2.6 2.6 0 0 0 2.3 2.3',
    yatak: 'M3 18v-3.5h18V18M4.5 14.5V11h15v3.5M12 8V2.5M9.3 5L12 2.3 14.7 5',
    tv: 'M5.5 8h13A2.5 2.5 0 0 1 21 10.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-7A2.5 2.5 0 0 1 5.5 8zM8 3.5L12 8l4-4.5M17 12.5h.01M17 15.5h.01',
    kasik: 'M8 3.5c2 0 3.2 1.8 3.2 4S10 11.5 8 11.5 4.8 9.7 4.8 7.5 6 3.5 8 3.5zM8 11.5v9M15 3.5v4a2.2 2.2 0 0 0 4.4 0v-4M17.2 9.7v10.8',
    kale: 'M4 20V8h3.5v2.5H10V8h4v2.5h2.5V8H20v12zM10 20v-3.5a2 2 0 0 1 4 0V20',
    telefon: 'M6.8 3.5H9l1.5 4.5L8.3 9.6a12 12 0 0 0 6.1 6.1L16 13.5l4.5 1.5v2.2a3.3 3.3 0 0 1-3.6 3.3A15 15 0 0 1 3.5 7.1a3.3 3.3 0 0 1 3.3-3.6z',
    cay: 'M7.5 7.5c0 3 1.7 3.6 1.7 5S7.5 15 8 18.5h8c.5-3.5-1.2-4.6-1.2-6s1.7-2 1.7-5zM5 21h14M10.5 4.5V3M13.5 4.5V3',
  };
  // Tedavi renkleri: kartlar ve doktorun üstündeki halka aynı rengi kullanır
  const COL = { oyun: '#ffc83d', sohbet: '#ff7a9c', nefes: '#5fd6ee', melatonin: '#b79cff', aile: '#ff9f5c', cizelge: '#ffe27a', resim: '#8fdc7a' };
  const P2 = {}; for (const k in ICON) P2[k] = new Path2D(ICON[k]);
  const svg = ad => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[ad] || ICON.tamam}"/></svg>`;
  const icon = (n, x, y, s, c, w = 2.4) => { g.save(); g.translate(x - s / 2, y - s / 2); g.scale(s / 24, s / 24); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(P2[n]); g.restore(); };

  // ───────── 4. zemin, duvar, ışık ─────────
  // Bütün servis tek tuvale, ekran çözünürlüğünde bir kez çizilir (ışık dahil). Her karede yalnız kopyalanır.
  const ODA = [ // x, y, w, h, döşeme, açık, koyu, duvar kâğıdı, lambri
    [32, 108, 368, 242, 'tahta', '#ebb987', '#d59c69', '#f7a071', '#c96f4c'], [400, 108, 440, 242, 'karo', '#bfe8da', '#a5d9c8', '#4fb8a8', '#2f8b80'], [840, 108, 408, 242, 'puzzle', '#ffe08f', '#fbcb62', '#f7b04a', '#cf7f2e'],
    [32, 350, 1216, 130, 'vinil', '#d2c5ef', '#c4b4e7'], [32, 480, 368, 212, 'tahta', '#efb0b1', '#d99097'], [400, 480, 440, 212, 'parke', '#dda36c', '#c98a52'], [840, 480, 408, 212, 'karo', '#bcdcf6', '#9fcaee'],
  ];
  const LAMBA = [[200, 235, 190, .8], [625, 235, 280, 1], [1045, 235, 245, .95], [240, 415, 190, .85], [640, 415, 200, .85], [1040, 415, 190, .85], [200, 590, 185, .8], [625, 590, 235, .95], [1045, 590, 235, .95]];
  function doseme(x, y, w, h, tur, a, b) {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = a; g.fillRect(x, y, w, h); const c = koyu(b, -.16);
    if (tur === 'tahta') for (let j = 0; j * 24 < h; j++) { for (let i = -1; i < w / 120 + 1; i++) { const bx = x + i * 120 + (j * 53) % 120, r = zar(i * 7 + j * 13 + x); g.globalAlpha = r * .55; g.fillStyle = b;
      g.fillRect(bx, y + j * 24, 120, 24); g.globalAlpha = .5; cizgi(c, 1.6, bx, y + j * 24 + 2, bx, y + j * 24 + 22); if (r > .6) cizgi(b, 1.6, bx + 26, y + j * 24 + 9, bx + 60, y + j * 24 + 9);
      if (r < .35) cizgi(b, 1.6, bx + 60, y + j * 24 + 16, bx + 104, y + j * 24 + 16); } g.globalAlpha = .8; g.fillStyle = c; g.fillRect(x, y + j * 24 - 1, w, 1.8); }
    else if (tur === 'karo') { for (let j = 0; j * 40 < h; j++) for (let i = 0; i * 40 < w; i++) { if ((i + j) % 2) { g.fillStyle = b; g.fillRect(x + i * 40, y + j * 40, 40, 40); } g.globalAlpha = .4;
      cizgi('#fff', 2, x + i * 40 + 6, y + j * 40 + 12, x + i * 40 + 6, y + j * 40 + 6, x + i * 40 + 13, y + j * 40 + 6); g.globalAlpha = 1; } g.globalAlpha = .35; g.fillStyle = c;
      for (let j = 0; j * 40 < h; j++) g.fillRect(x, y + j * 40 - .8, w, 1.6); for (let i = 0; i * 40 < w; i++) g.fillRect(x + i * 40 - .8, y, 1.6, h); g.globalAlpha = 1; }
    else if (tur === 'puzzle') { // geçmeli köpük mat
      const R = ['#ffe08f', '#ffc978', '#ffdf9f', '#f8d06a']; for (let j = 0; j * 61 < h; j++) for (let i = 0; i * 58.3 < w; i++) { const n = (i * 3 + j * 5) % 4, X = x + i * 58.3, Y = y + j * 61; g.fillStyle = R[n];
        g.fillRect(X, Y, 58.5, 61); if (i) { ci(X, Y + 20, 7, R[(n + 1) % 4]); ci(X, Y + 42, 7, R[(n + 1) % 4]); } if (j) { ci(X + 20, Y, 7, R[(n + 3) % 4]); ci(X + 40, Y, 7, R[(n + 3) % 4]); } }
      g.globalAlpha = .55; for (let j = 0; j * 61 < h; j++) for (let i = 0; i * 58.3 < w; i++) { const X = x + i * 58.3, Y = y + j * 61; g.strokeStyle = '#d99a3c'; g.lineWidth = 1.6; g.lineJoin = 'round'; if (i) { g.beginPath();
        g.moveTo(X, Y); g.lineTo(X, Y + 14); g.arc(X, Y + 20, 7, -PI / 2, PI / 2); g.lineTo(X, Y + 35); g.arc(X, Y + 42, 7, -PI / 2, PI / 2); g.lineTo(X, Y + 61); g.stroke(); } if (j) { g.beginPath(); g.moveTo(X, Y);
        g.lineTo(X + 13, Y); g.arc(X + 20, Y, 7, PI, 0); g.lineTo(X + 33, Y); g.arc(X + 40, Y, 7, PI, 0); g.lineTo(X + 58.3, Y); g.stroke(); } } g.globalAlpha = 1;
    } else if (tur === 'parke') { const u = 44; for (let j = 0; j * u < h; j++) for (let i = 0; i * u < w; i++) for (let q = 0; q < 4; q++) { const X = x + i * u, Y = y + j * u, d = (i + j) % 2;
      g.globalAlpha = .15 + zar(i * 5 + j * 11 + q) * .75; g.fillStyle = b; d ? g.fillRect(X, Y + q * 11, u, 10) : g.fillRect(X + q * 11, Y, 10, u); g.globalAlpha = .35; g.fillStyle = c;
      d ? g.fillRect(X, Y + q * 11 + 10, u, 1.2) : g.fillRect(X + q * 11 + 10, Y, 1.2, u); } g.globalAlpha = 1; }
    else { for (let i = 0; i * 65 < w; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { g.fillStyle = b; g.fillRect(x + i * 65, y + j * 65, 65, 65); } g.globalAlpha = .5;
      for (let i = 0; i < 90; i++) ci(x + zar(i) * w, y + zar(i + 200) * h, 1.2, i % 2 ? '#fff' : '#a993d8'); g.globalAlpha = 1; }
    g.restore();
  }
  function hali(x, y, rx, ry, renk) { ci(x, y + 3, rx, '#1a0c2e33', ry); ci(x, y, rx, renk[0], ry, 0, koyu(renk[0], -.3), 2.5); ci(x, y, rx * .84, renk[1], ry * .82); ci(x, y, rx * .7, renk[2], ry * .66); }
  function pencere(x, w) { // perdeli pencere, dışarıda gece
    rr(x - 6, 50, w + 12, 54, 6, '#fff0d9', INK, 2.5); g.save(); g.beginPath(); g.rect(x, 55, w, 41); g.clip(); g.fillStyle = '#1c2f73'; g.fillRect(x, 55, w, 41); g.fillStyle = '#2b4490'; g.fillRect(x, 80, w, 20);
      for (let i = 0; i < 9; i++) ci(x + zar(x + i) * w, 57 + zar(i * 3 + x) * 26, .8 + zar(i) * .9, '#fff'); for (let i = 0; i < 5; i++) ci(x + i * w / 4, 100, 13 + zar(i + x) * 5, '#16245a'); g.restore();
    cizgi('#fff0d9', 4, x + w / 2, 55, x + w / 2, 96); g.globalAlpha = .25; cok('#fff', 0, 0, x + 6, 96, x + 22, 55, x + 32, 55, x + 16, 96); g.globalAlpha = 1; rr(x - 9, 98, w + 18, 7, 3, '#fff7ea', INK, 2);
  }
  function perde(x, w, c) { for (const s of [0, 1]) { const X = s ? x + w + 9 : x - 9, d = s ? -1 : 1; g.beginPath(); g.moveTo(X, 48); g.lineTo(X + d * 24, 48); g.quadraticCurveTo(X + d * 21, 74, X + d * 6, 84);
    g.quadraticCurveTo(X + d * 13, 92, X + d * 11, 104); g.lineTo(X - d * 3, 104); g.closePath(); boya(c, INK, 2.5); cizgi(koyu(c, -.2), 1.8, X + d * 8, 51, X + d * 5, 78); cizgi(koyu(c, -.2), 1.8, X + d * 15, 51, X + d * 9, 77);
    rr(X - (s ? 6 : 0), 80, 8, 5, 2, '#ffd35c', INK, 1.4); } cizgi(INK, 6, x - 15, 48, x + w + 15, 48); cizgi('#ffd35c', 3, x - 15, 48, x + w + 15, 48); }
  function cizimKagit(x, y, w, h, a, ne) { g.save(); g.translate(x, y); g.rotate(a); rr(0, 0, w, h, 1.5, '#fffdf5', INK, 1.8); rr(w / 2 - 5, -3, 10, 5, 1, '#ffe27acc'); const m = w / 2;
    if (ne === 0) { cok('#ff7a9c', 0, 0, m - 8, 14, m, 7, m + 8, 14); g.fillStyle = '#5fc7ee'; g.fillRect(m - 6, 14, 12, 8); } else if (ne === 1) { ci(m, h / 2, 6, '#ffc83d');
    for (let i = 0; i < 8; i++) cizgi('#ffc83d', 1.6, m + cos(i * .785) * 8, h / 2 + sin(i * .785) * 8, m + cos(i * .785) * 11, h / 2 + sin(i * .785) * 11); } else if (ne === 2) { yay(m, h - 6, 10, PI, TAU, '#ff5f6e', 2.4);
    yay(m, h - 6, 7, PI, TAU, '#ffc83d', 2.4); yay(m, h - 6, 4, PI, TAU, '#5cc258', 2.4); } else { ci(m, 10, 4, 0, 4, 0, '#a06ff0', 1.8); cizgi('#a06ff0', 1.8, m, 14, m, 21, m - 4, 26); cizgi('#a06ff0', 1.8, m, 21, m + 4, 26);
    cizgi('#a06ff0', 1.8, m - 6, 16, m + 6, 18); } g.restore(); }
  function yildizLamba(x, y, r, c) { g.globalAlpha = .28; ci(x, y, r * 2.3, c); g.globalAlpha = 1; yildizYol(x, y, r, .58); g.lineJoin = 'round'; boya(c, INK, 2.5); ci(x - r * .24, y + r * .02, 1.2, INK);
    ci(x + r * .24, y + r * .02, 1.2, INK); yay(x, y + r * .16, r * .2, .2, PI - .2, INK, 1.3); }
  function arkaDuvar() {
    for (const [x, , w, , , , , d, l] of ODA) if (d) { g.fillStyle = d; g.fillRect(x, 40, w, 68); g.globalAlpha = .22; g.fillStyle = '#fff'; for (let i = 0; i * 26 < w; i++) g.fillRect(x + i * 26, 40, 11, 46); g.globalAlpha = 1;
      g.fillStyle = l; g.fillRect(x, 88, w, 20); g.fillStyle = koyu(l, -.28); g.fillRect(x, 102, w, 6); for (let i = 1; i * 34 < w; i++) cizgi(koyu(l, -.2), 1.5, x + i * 34, 92, x + i * 34, 101); g.fillStyle = '#fff0d9';
      g.fillRect(x, 86, w, 3.6); g.fillStyle = INK; g.globalAlpha = .5; g.fillRect(x, 89.6, w, 1.4); g.globalAlpha = 1; }
    pencere(104, 74); perde(104, 74, '#6d7fe0'); pencere(228, 74); perde(228, 74, '#6d7fe0'); ci(284, 68, 8, '#fff3c4'); cizimKagit(192, 60, 20, 26, -.06, 0); yildizLamba(58, 72, 11, '#ffe27a'); 
    // zil kutusu
    zilCiz(0);
    // doktor odası: nöbet tahtası, sertifika, saat yuvası
    rr(530, 54, 62, 42, 4, '#fff', INK, 2.5); g.fillStyle = '#ff7a9c'; g.fillRect(535, 59, 52, 7);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) rr(536 + i * 8.6, 70 + j * 8, 6.4, 5.6, 1, zar(i + j * 6) > .62 ? '#ffb45c' : '#d9e6f2'); rr(664, 58, 46, 34, 3, '#d59a4c', INK, 2.5);
      rr(669, 63, 36, 24, 1, '#fffdf5'); cizgi('#b9a07a', 1.6, 675, 69, 699, 69); cizgi('#b9a07a', 1.6, 678, 74, 696, 74); ci(699, 81, 3.6, '#ff5f6e'); rr(726, 62, 22, 26, 2, '#ffe27a', INK, 2);
      cizgi('#c79a2f', 1.5, 730, 70, 744, 70); cizgi('#c79a2f', 1.5, 730, 75, 741, 75);
    ci(628, 78, 19, '#fff', undefined, 0, INK, 2.8); ci(628, 78, 15.5, '#f3f8ff'); for (let i = 0; i < 12; i++) ci(628 + sin(i * PI / 6) * 13, 78 - cos(i * PI / 6) * 13, i % 3 ? 1 : 1.9, i % 3 ? '#9aa3c7' : INK);
    // oyun odası: boy cetveli zürafa, akvaryum, flamalar, resim
    rr(1004, 55, 88, 47, 7, '#3b3560', INK, 2.5); rr(1009, 59, 78, 38, 4, '#3f9fd8'); g.fillStyle = '#7fd4f5'; g.fillRect(1009, 62, 78, 3); g.fillStyle = '#f2cf8a'; g.beginPath(); g.moveTo(1009, 97);
      g.quadraticCurveTo(1030, 86, 1052, 91); g.quadraticCurveTo(1072, 95, 1087, 89); g.lineTo(1087, 97); g.fill();
      for (const [a, h, c] of [[1017, 20, '#4fc26a'], [1023, 14, '#7fdc82'], [1078, 24, '#4fc26a'], [1072, 13, '#7fdc82']]) { g.strokeStyle = c; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(a, 93);
      g.quadraticCurveTo(a + 5, 93 - h * .5, a - 1, 93 - h); g.stroke(); } ci(1047, 91, 7, '#ff9f8a', 5); ci(1047, 92, 3, '#5a2745', 3);
    rr(984, 44, 13, 58, 4, '#ffd35c', INK, 2.2); ci(990, 45, 8.5, '#ffd35c', 7, 0, INK, 2.2); ci(987, 44, 1.2, INK); for (let i = 0; i < 6; i++) cizgi('#b9742b', 1.8, 985.5, 56 + i * 8, 990, 56 + i * 8);
      ci(993, 62, 1.8, '#d98a3a'); ci(992, 76, 2, '#d98a3a');
    g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(1098, 50); g.quadraticCurveTo(1170, 66, 1244, 48); g.stroke();
      ['#ff7a9c', '#5fc7ee', '#8fdc7a', '#b79cff', '#ff9f5c', '#5fc7ee', '#ff7a9c'].forEach((c, i) => { const t = (i + .6) / 7.2, X = 1098 + t * 146, Y = 50 + sin(t * PI) * 7.5; cok(c, INK, 1.8, X - 7, Y, X + 7, Y, X, Y + 12); });
      cizimKagit(1220, 72, 20, 25, .08, 3);
  }
  function zilCiz(z) { // duvardaki çağrı zili; z: sallanma
    rr(334, 54, 40, 50, 8, '#fff7ea', INK, 2.5); rr(339, 92, 30, 7, 3, '#ff4d5e', INK, 1.6); g.save(); g.translate(354, 62); g.rotate(z); ci(0, 25, 4, '#d9912b', undefined, 0, INK, 2); g.beginPath(); g.moveTo(-14, 23);
      g.quadraticCurveTo(-10, 18, -10, 10); g.quadraticCurveTo(-9, -1, 0, -1); g.quadraticCurveTo(9, -1, 10, 10); g.quadraticCurveTo(10, 18, 14, 23); g.closePath(); boya('#ffc83d', INK, 2.5); cizgi('#fff3c4', 2.4, -5, 7, -5, 15);
      g.restore();
  }
  const TAC = '#a896e0', TACA = '#c4b6f0', ONRENK = (x, y) => y < 400 ? '#8f7ad0' : x < 400 ? '#d97886' : x < 840 ? '#b9713f' : '#5c9ad6'; // duvar tacı ve ön yüz renkleri
  function duvarKat() { // iç duvarlar tek katmanda: birleşme yerlerinde çizgi kalmaz
    const Z = 28; g.fillStyle = INK; for (const w of WALLS) { g.beginPath(); g.roundRect(w.x - 2.6, w.y - Z - 2.6, w.w + 5.2, w.h + Z + 5.2, 5); g.fill(); }
    for (const w of WALLS) { if (w.w > w.h) for (let x = w.x; x < w.x + w.w;) { const n = min(w.x + w.w, x < 400 ? 400 : x < 840 ? 840 : 1300), c = ONRENK(x + 1, w.y); g.fillStyle = c; g.fillRect(x, w.y - Z + w.h, n - x, Z);
      g.fillStyle = koyu(c, -.28); g.fillRect(x, w.y + w.h - 7, n - x, 7); g.fillStyle = koyu(c, .28); g.fillRect(x, w.y + w.h - 17, n - x, 3.4); x = n;
      } else if (w.y + w.h !== 350 && w.y + w.h < 690) { const c = w.y < 340 ? '#7f6bc2' : '#8f6aa8'; g.fillStyle = c; g.fillRect(w.x, w.y + w.h - Z, w.w, Z); g.fillStyle = koyu(c, -.28); g.fillRect(w.x, w.y + w.h - 7, w.w, 7); } }
    for (const w of WALLS) { const e = w.y + w.h > 685 ? Z : 0; g.fillStyle = TAC; g.beginPath(); g.roundRect(w.x, w.y - Z, w.w, w.h + e, 3); g.fill(); g.fillStyle = TACA; if (e) g.fillRect(w.x + 2.5, w.y - Z + 3, 4, w.h + e - 6);
      }
    for (const w of WALLS) { g.fillStyle = TACA; if (w.w > w.h) g.fillRect(w.x + 3, w.y - Z + 2.5, w.w - 6, 4); else g.fillRect(w.x + 2.5, w.y - Z + 3, 4, w.h - 6); }
    for (const w of WALLS) if (w.w > w.h) for (const q of [w.x, w.x + w.w - 7]) if (q > 40 && q < 1235) { g.fillStyle = '#fff0d9'; g.fillRect(q, w.y - Z + 1, 7, w.h + Z - 1); g.fillStyle = '#e2c9a8';
      g.fillRect(q, w.y - Z + w.h, 7, Z); } // kapı pervazı
  }
  function agac(x, y, r, n) { // tepeden görünen ağaç: iki tonlu yaprak kümeleri
    ci(x + r * .16, y + r * .3, r * 1.08, '#1f3f52', r * .98); for (const [m, c, dy] of [[1, '#4c8a78', 0], [.72, '#66a886', -.16], [.4, '#8cc79a', -.3]]) { g.fillStyle = c; g.beginPath();
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + n, X = x - r * (1 - m) * .3 + cos(a) * r * .62 * m, Y = y + r * dy + sin(a) * r * .56 * m; g.moveTo(X, Y); g.arc(X, Y, r * .4 * m, 0, TAU);
      } g.arc(x - r * (1 - m) * .3, y + r * dy, r * .6 * m, 0, TAU); g.fill(); }
  }
  function disari(v) { // servisin çevresi: gece bahçesi, sakin ve koyu
    const x0 = -v.bx - 20, y0 = -v.by - 20, w = v.w + 40, h = v.h + 40; g.fillStyle = '#3f6a70'; g.fillRect(x0, y0, w, h); g.fillStyle = '#457378'; for (let i = 0; i * 92 < w; i++) g.fillRect(x0 + i * 92, y0, 46, h);
    rr(-34, -20, 1348, 790, 30, '#6d7f92'); g.globalAlpha = .5; for (let i = 0; i < 40; i++) { for (const x of [-22, 1300]) rr(x - 7, -14 + i * 20, 14, 15, 4, i % 2 ? '#7e90a2' : '#74869a');
      if (i * 33 < 1300) rr(i * 33 - 20, 734, 28, 13, 4, i % 2 ? '#7e90a2' : '#74869a'); } g.globalAlpha = 1; // bina çevresinde taş yol
    for (let i = 0; i < 90; i++) { const x = x0 + zar(i) * w, y = y0 + zar(i + 90) * h; if (x > -44 && x < 1324 && y < 775) continue; if (i % 3) cizgi('#5b8f82', 2, x, y, x + 2, y - 6, x + 4, y);
      else { ci(x, y, 2.4, ['#ffd98a', '#ffb0c8', '#c9b8ff'][i % 9 / 3 | 0]); } }
    for (const [x, y, r] of [[-104, 70, 44], [-150, 190, 52], [-92, 300, 36], [-170, 420, 50], [-250, 90, 56], [-260, 320, 60], [1384, 60, 46], [1430, 196, 54], [1372, 318, 36], [1452, 430, 50], [1530, 110, 58], [1540, 330, 60], [-60, -74, 40], [240, -92, 46], [640, -84, 40], [1010, -96, 48], [1330, -80, 44], [120, 822, 46], [470, 834, 50], [840, 824, 42], [1190, 836, 52]]) agac(x, y, r, x);
  }
  function zeminCiz(v) {
    disari(v); rr(14, 28, 1252, 690, 10, '#0f0d30'); // bina gölgesi
    for (const o of ODA) doseme(...o); arkaDuvar();
    // eşikler
    for (const y of [342, 472]) for (const [a, b] of [[180, 300], [540, 700], [980, 1100]]) { rr(a, y + 2, b - a, 13, 2, '#e8c79b', koyu('#e8c79b', -.35), 1.6); cizgi('#c79d6b', 1.4, a + 4, y + 9, b - 4, y + 9);
      } for (const x of [392, 832]) for (const [a, b] of [[200, 300], [540, 640]]) { rr(x + 2, a, 12, b - a, 2, '#e8c79b', koyu('#e8c79b', -.35), 1.6); cizgi('#c79d6b', 1.4, x + 8, a + 4, x + 8, b - 4); }
    // halılar ve yer işaretleri
    hali(200, 296, 92, 30, ['#6d7fe0', '#8e9cf0', '#6d7fe0']); hilal(196, 295, 14, '#ffe9a8'); yildiz(226, 288, 6, '#ffe9a8'); yildiz(168, 304, 4.5, '#ffe9a8'); hali(1050, 304, 112, 32, ['#ff7a9c', '#fff0e0', '#5fc7ee']);
      yildiz(1050, 303, 17, '#fff6d8', INK, 2);
    rr(496, 550, 268, 80, 30, '#6b2f7a', koyu('#6b2f7a', -.3), 2.5); rr(508, 559, 244, 62, 22, 0, '#ffc97a', 3); rr(518, 567, 224, 46, 16, '#8d49a0');
      for (let i = 0; i < 9; i++) { yildiz(538 + i * 23, 590 + (i % 2 ? 9 : -9), 4, '#ffc97a'); } hali(200, 528, 76, 22, ['#ff9fb0', '#ffe6ea', '#ff9fb0']); kalp(200, 527, 8, '#ff5f7a');
    for (const [y, c] of [[393, '#4fc3b0'], [401, '#ff8fb0']]) { g.globalAlpha = .75; cizgi(c, 4.5, 60, y, 1222, y); g.globalAlpha = 1; } for (let i = 0; i < 17; i++) { g.globalAlpha = .75;
      const x = 235 + i * 58, y = 440 + (i % 2) * 14; ci(x, y, 7, '#fff', 5.4); for (let q = -1; q < 2; q++) ci(x + 7, y + q * 5.4, 2.3, '#fff'); ci(x + 9.5, y, 2.3, '#fff'); g.globalAlpha = 1; } // koridorda yön çizgisi ve pati izleri
    // dış duvar
    g.fillStyle = INK; for (const q of [[11, 26, 24, 694], [1245, 26, 24, 694], [11, 689, 1258, 32], [11, 26, 1258, 18]]) { g.beginPath(); g.roundRect(...q, 8); g.fill(); } g.fillStyle = TAC;
      for (const q of [[14, 29, 18, 688], [1248, 29, 18, 688], [14, 692, 1252, 13], [14, 29, 1252, 12]]) { g.beginPath(); g.roundRect(...q, 5); g.fill(); } g.fillStyle = TACA;
      for (const q of [[17, 34, 4, 668], [1251, 34, 4, 668], [20, 694.5, 1240, 3.5], [20, 31.5, 1240, 3.5]]) g.fillRect(...q); g.fillStyle = '#6f5bb5'; g.fillRect(14, 705, 1252, 12);
    g.globalAlpha = .28; g.fillStyle = INK; g.fillRect(32, 108, 1216, 9); g.fillRect(32, 108, 8, 584);
      for (const w of WALLS) g.fillRect(w.x + (w.w > w.h ? 0 : w.w), w.y + w.h - (w.w > w.h ? 0 : 10), w.w > w.h ? w.w : 7, w.w > w.h ? 9 : 14); for (const w of WALLS) if (w.w < w.h) g.fillRect(w.x + w.w, w.y - 6, 7, w.h);
      g.globalAlpha = 1; // duvar dibi gölgeleri
  }
  function isikCiz(v) { // çarpma haritası: mor gece + sıcak lambalar + pencereden ay ışığı
    const q = .25, c = tuval((v.w + 40) * q, (v.h + 40) * q), n = c.getContext('2d'); n.scale(q, q); n.translate(v.bx + 20, v.by + 20); n.fillStyle = '#7d70cc'; n.fillRect(-v.bx - 20, -v.by - 20, v.w + 40, v.h + 40);
    const leke = (x, y, r, renk, a) => { const d = n.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, renk + Math.round(a * 255).toString(16).padStart(2, '0'));
      d.addColorStop(.55, renk + Math.round(a * 150).toString(16).padStart(2, '0')); d.addColorStop(1, renk + '00'); n.fillStyle = d; n.fillRect(x - r, y - r, r * 2, r * 2); };
    n.save(); n.beginPath(); n.rect(24, 36, 1232, 676); n.clip(); n.fillStyle = '#b5a8ea'; n.fillRect(24, 36, 1232, 676); for (const [x, y, r, a] of LAMBA) leke(x, y, r, '#fff1da', a);
      for (const [x, y, r, k, a] of [[58, 76, 90, '#fff0b8', .8], [574, 176, 100, '#fff6dc', .8], [1047, 84, 95, '#c8f4ff', .7], [787, 110, 80, '#ffe2b8', .7]]) leke(x, y, r, k, a);
    n.globalAlpha = .5; n.fillStyle = '#d6e4ff'; for (const x of [104, 228]) { n.beginPath(); n.moveTo(x, 108); n.lineTo(x + 74, 108); n.lineTo(x + 150, 300); n.lineTo(x + 52, 300); n.fill(); } n.restore(); return c;
  }

  // ───────── 5. eşyalar ─────────
  const kutu = (x, y, w, h, z, ust, on, r = 7) => { rr(x, y - z, w, h + z, r, on); g.globalAlpha = .22; g.fillStyle = INK; g.fillRect(x + 2, y + h - 6, w - 4, 6); g.globalAlpha = 1; rr(x, y - z, w, h, r, ust); g.globalAlpha = .5;
    cizgi('#fff', 2.4, x + r, y - z + 3, x + w - r, y - z + 3); g.globalAlpha = 1; cizgi(koyu(on, -.35), 1.8, x + 3, y - z + h, x + w - 3, y - z + h); };
  const BEZ = [['#ff8433', '#ffb066', '#ffe3b8'], ['#ff82b0', '#ffaccb', '#ffe8f0'], ['#3ba6f0', '#7fcbff', '#dcf3ff'], ['#5cc258', '#93dd86', '#e6fadb'], ['#a06ff0', '#c4a2ff', '#efe4ff'], ['#ffc83d', '#ffde85', '#fff5d6']];
  function yorganCiz(c, x, y, w, h, kabar) { // y: üst kenar; kabar: altında çocuk var
    const [a, b, d] = BEZ[c], k = kabar * 5; g.beginPath(); g.moveTo(x - 1, y + 4); g.quadraticCurveTo(x + w / 2, y - k, x + w + 1, y + 4); g.quadraticCurveTo(x + w + 3 + k * .6, y + h * .5, x + w + 1, y + h);
      g.quadraticCurveTo(x + w / 2, y + h + 4, x - 1, y + h); g.quadraticCurveTo(x - 3 - k * .6, y + h * .5, x - 1, y + 4); g.closePath(); g.save(); boya(a); g.clip();
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const X = x + 7 + i * 16 + (j % 2) * 8, Y = y + 19 + j * 13;
      c === 0 ? yildiz(X, Y, 3.8, d) : c === 1 ? kalp(X, Y, 3, d) : c === 3 ? (ci(X - 2, Y, 2.6, d), ci(X + 2, Y - 1, 3, d)) : c === 4 ? hilal(X, Y, 3.4, d) : c === 5 ? ci(X, Y, 2.6, d) : 0; } if (c === 2) { g.fillStyle = d;
      for (let j = 0; j < 5; j++) g.fillRect(x - 6, y + 16 + j * 12, w + 12, 4); }
    if (kabar) { g.globalAlpha = .3; ci(x + w * .36, y + h * .45, w * .24, '#fff', h * .36); g.globalAlpha = .18; ci(x + w * .8, y + h * .6, w * .3, INK, h * .5); g.globalAlpha = 1; } else { g.globalAlpha = .16; g.fillStyle = INK;
      g.fillRect(x, y + h - 9, w, 12); g.globalAlpha = 1; } g.restore();
    g.beginPath(); g.moveTo(x - 2, y + 3); g.quadraticCurveTo(x + w / 2, y - 1 - k, x + w + 2, y + 3); g.lineTo(x + w + 2, y + 13); g.quadraticCurveTo(x + w / 2, y + 9 - k, x - 2, y + 13); g.closePath();
      boya(b, koyu(a, -.25), 1.6);
  }
  function yatakIskelet(c, x, y, w, h) { const t = '#e0a566', k = '#a96b3a'; g.beginPath(); g.moveTo(x - 3, y + 6); g.lineTo(x - 3, y - 22); g.quadraticCurveTo(x + w / 2, y - 40, x + w + 3, y - 22); g.lineTo(x + w + 3, y + 6);
    g.closePath(); boya(t); cizgi(k, 2, x + 6, y - 20, x + w - 6, y - 20); c < 5 ? yildiz(x + w / 2, y - 25, 5, BEZ[c][0]) : 0; rr(x - 3, y - 12, w + 6, h + 12, 7, k); rr(x + 1, y - 14, w - 2, h - 2, 8, '#fffaf0');
    g.globalAlpha = .16; rr(x + 1, y + h - 30, w - 2, 14, 4, INK); g.globalAlpha = 1; }
  const yastik = (x, y, w, h, c = '#fff') => { rr(x, y, w, h, h * .42, c, koyu(c === '#fff' ? '#d8cfe8' : c, -.12), 1.8); g.globalAlpha = .6; cizgi('#fff', 2.2, x + 8, y + 5, x + w * .5, y + 4); g.globalAlpha = 1; };
  const yatakUcu = (x, y, w, h) => { rr(x - 3, y + h - 15, w + 6, 16, 5, '#e0a566'); cizgi('#a96b3a', 1.8, x + 3, y + h - 5, x + w - 3, y + h - 5); cizgi('#f4c78d', 2.2, x + 3, y + h - 12, x + w - 3, y + h - 12); };
  const saksi = (x, y, z = 1) => { g.save(); g.translate(x, y); g.scale(z, z); for (const [a, b, r] of [[-13, -34, -.6], [13, -34, .6], [-7, -46, -.25], [8, -47, .28], [0, -38, 0]]) { g.save(); g.translate(a * .4, -20);
    g.rotate(r); ci(0, -16, 7, r ? '#4fb06a' : '#6acb80', 17); cizgi('#2f8a50', 1.6, 0, -4, 0, -26); g.restore(); } cok('#ff9f6b', 0, 0, -11, -22, 11, -22, 8, 0, -8, 0); rr(-13, -25, 26, 8, 3, '#ffb98f'); g.restore(); };
  const ESYA = {
    bed: (o, x, y, w, h) => { yatakIskelet(o.c, x, y, w, h); yastik(x + 7, y - 9, w - 14, 25); yorganCiz(o.c, x + 2, y + 20, w - 4, h - 33, 0); yatakUcu(x, y, w, h); },
    cabinet: (o, x, y, w, h) => { kutu(x, y, w, h, 38, '#f4fbff', '#dcebf3'); for (const i of [0, 1]) { rr(x + 6 + i * 41, y + 7, 37, 28, 3, '#a9d7e8', '#7fa9bd', 1.8);
      cizgi('#7fa9bd', 1.6, x + 7 + i * 41, y + 21, x + 42 + i * 41, y + 21);
      ['#ff7a9c', '#ffc83d', '#8fdc7a'].forEach((c, q) => { rr(x + 10 + i * 41 + q * 10, y + 11 + (q % 2) * 2, 7, 10 - (q % 2) * 2, 2, i ? c : ['#fff', '#b79cff', '#ff9f5c'][q]); rr(x + 11 + i * 41 + q * 11, y + 25, 8, 8, 2, i ? '#fff' : c); });
      } ci(x + w / 2, y - 19, 13, '#3dbdb0', undefined, 0, '#2a8b82', 1.6); g.save(); g.translate(x + w / 2, y - 19); g.rotate(-.7); rr(-8, -4, 16, 8, 4, '#fff'); rr(0, -4, 8, 8, 4, '#ff7a9c'); g.restore();
      rr(x + 9, y - 45, 14, 18, 3, '#ffb45c'); rr(x + 8, y - 49, 16, 6, 2, '#fff'); rr(x + 68, y - 41, 12, 14, 3, '#8fdc7a'); rr(x + 67, y - 45, 14, 6, 2, '#fff'); },
    desk: (o, x, y, w, h) => { kutu(x, y, w, h, 25, '#d18a4c', '#a5632f'); for (const i of [10, w - 52]) { rr(x + i, y + 29, 42, 17, 3, '#b8733b', '#824a1f', 1.8); ci(x + i + 21, y + 37, 2.6, '#ffd35c'); } g.globalAlpha = .3;
      cizgi('#8a5128', 2, x + 20, y - 4, x + 90, y - 4); cizgi('#8a5128', 2, x + 60, y + 10, x + 140, y + 10); g.globalAlpha = 1;
      rr(x + 26, y - 20, 18, 9, 2, '#3b3560'); rr(x + 8, y - 57, 56, 39, 6, '#4b4478'); rr(x + 13, y - 52, 46, 28, 3, '#2f8f86'); rr(x + 12, y - 6, 48, 13, 3, '#e9ecf8', '#a9b0d2', 1.6);
        for (let i = 0; i < 7; i++) cizgi('#b7bddb', 2, x + 17 + i * 6, y - 1, x + 19 + i * 6, y - 1); // ekran ve klavye
      for (let i = 0; i < 4; i++) rr(x + 118 + (i % 2) * 3, y - 14 - i * 4, 36, 23, 2, i === 3 ? '#fffdf5' : i % 2 ? '#fff' : '#ffeecb', '#c7a87c', 1.4); cizgi('#b99', 1.8, x + 126, y - 20, x + 146, y - 20);
        cizgi('#b99', 1.8, x + 126, y - 14, x + 142, y - 14); // epikriz yığını
      ci(x + 160, y - 11, 6, '#8a5128', 2.6); cizgi('#8a5128', 4, x + 160, y - 12, x + 157, y - 40, x + 144, y - 48); cok('#ffc83d', 0, 0, x + 126, y - 40, x + 134, y - 56, x + 150, y - 55, x + 152, y - 38);
        ci(x + 139, y - 39, 13, '#fff6cf', 4); },
    tea: (o, x, y, w, h) => { kutu(x, y, w, h, 22, '#c27a47', '#93532b'); rr(x + 6, y + 21, 50, 15, 3, '#7a4022'); ci(x + 20, y + 29, 5, '#fff'); ci(x + 36, y + 29, 5, '#ffd35c'); // çift katlı çaydanlık
      cizgi('#b9c3d6', 5, x + 47, y - 22, x + 56, y - 32); rr(x + 24, y - 38, 26, 26, 8, '#d5dcec', '#8f9bb8', 1.6); rr(x + 28, y - 56, 18, 20, 7, '#e9eef8', '#8f9bb8', 1.6); cizgi('#b9c3d6', 4, x + 45, y - 42, x + 52, y - 48);
        rr(x + 30, y - 60, 14, 6, 3, '#e4584f'); ci(x + 37, y - 62, 3, '#ffd35c'); yay(x + 27, y - 25, 8, PI * .6, PI * 1.4, '#e4584f', 4); g.globalAlpha = .8; cizgi('#fff', 2.4, x + 31, y - 32, x + 31, y - 20);
        g.globalAlpha = 1; ci(x + 11, y - 9, 8, '#fff', 3); },
    chest: (o, x, y, w, h) => { kutu(x, y, w, h, 20, '#ff8fb0', '#e2628a'); rr(x + 5, y - 17, w - 10, h - 6, 5, '#7a2745'); ci(x + 24, y - 12, 13, '#5fc7ee'); ci(x + 20, y - 16, 4, '#d9f4ff');
      cok('#ffc83d', 0, 0, x + 38, y - 2, x + 40, y - 26, x + 58, y - 22, x + 56, y - 2); ci(x + 70, y - 14, 11, '#c78a52'); ci(x + 62, y - 23, 4.5, '#c78a52'); ci(x + 78, y - 23, 4.5, '#c78a52');
      ci(x + 70, y - 11, 4.5, '#f0cf9c'); ci(x + 66, y - 16, 1.5, INK); ci(x + 74, y - 16, 1.5, INK); rr(x, y + 5, w, h - 5, 6, '#ff7a9c'); g.globalAlpha = .4; cizgi('#fff', 2.4, x + 6, y + 9, x + w - 6, y + 9);
      g.globalAlpha = 1; yildiz(x + w / 2, y + 27, 10, '#ffe27a'); yildiz(x + 16, y + 27, 6, '#ffc2d4'); yildiz(x + w - 16, y + 27, 6, '#ffc2d4'); },
    chestBos: (o, x, y, w, h) => { kutu(x, y, w, h, 20, '#ff8fb0', '#e2628a'); rr(x + 5, y - 17, w - 10, h - 6, 5, '#5a1a33'); rr(x, y + 5, w, h - 5, 6, '#ff7a9c');
      cok('#ff9dbb', 0, 0, x - 4, y - 24, x + 6, y - 50, x + w - 6, y - 50, x + w + 4, y - 24); g.globalAlpha = .4; cizgi('#fff', 2.4, x + 10, y - 46, x + w - 10, y - 46); g.globalAlpha = 1;
      yildiz(x + w / 2, y + 27, 10, '#ffe27a'); },
    table: (o, x, y, w, h) => { kutu(x, y, w, h, 19, '#fff4dc', '#5fc7ee', 12); g.save(); g.translate(x + 36, y - 2); g.rotate(-.12); rr(-22, -14, 44, 28, 2, '#fff', '#c9b9a4', 1.4); ci(-8, -2, 5, 0, 5, 0, '#ff7a9c', 2.2);
      cizgi('#5cc258', 2.4, 2, 8, 8, -4, 14, 8); g.restore();
      [['#ff5f6e', 66, -10], ['#3ba6f0', 74, 4], ['#5cc258', 84, -8], ['#a06ff0', 90, 7]].forEach(([c, a, b], i) => { cizgi(c, 5.5, x + a, y + b, x + a + 9, y + b + 8 - i * 4); }); rr(x + 86, y - 28, 14, 16, 3, '#ffc83d');
      cizgi('#ff5f6e', 3, x + 90, y - 28, x + 88, y - 37); cizgi('#3ba6f0', 3, x + 96, y - 28, x + 98, y - 39); },
    cooler: (o, x, y, w, h) => { kutu(x, y, w, h, 40, '#fff', '#dfeaf6'); rr(x + 5, y - 74, 24, 40, 9, '#6fd0fa', '#3a98cc', 1.6); rr(x + 7, y - 58, 20, 22, 6, '#46b4ec'); g.globalAlpha = .7;
      cizgi('#fff', 4, x + 10, y - 67, x + 10, y - 44); g.globalAlpha = 1; rr(x + 5, y - 4, 24, 20, 4, '#b7c9dc'); rr(x + 9, y, 6, 7, 2, '#ff5f6e'); rr(x + 19, y, 6, 7, 2, '#3ba6f0'); },
    tv: (o, x, y, w, h) => { kutu(x, y, w, h, 15, '#a5663a', '#7a4526'); rr(x + 10, y + 21, 30, 11, 3, '#5a2f17'); rr(x + 48, y + 21, 30, 11, 3, '#5a2f17'); cizgi('#5b5488', 3, x + 36, y - 50, x + 24, y - 64);
      cizgi('#5b5488', 3, x + 50, y - 50, x + 62, y - 64); ci(x + 24, y - 65, 3, '#ff7a9c'); ci(x + 62, y - 65, 3, '#ff7a9c'); rr(x + 6, y - 53, 76, 50, 9, '#5b5488'); rr(x + 12, y - 47, 53, 38, 6, '#24345f');
      g.globalAlpha = .25; cok('#fff', 0, 0, x + 18, y - 12, x + 32, y - 45, x + 42, y - 45, x + 28, y - 12); g.globalAlpha = 1; ci(x + 74, y - 40, 3.6, '#ffc83d'); ci(x + 74, y - 28, 3.6, '#ff7a9c');
      cizgi('#3b3560', 2, x + 70, y - 17, x + 78, y - 17); cizgi('#3b3560', 2, x + 70, y - 12, x + 78, y - 12); },
    sofa: (o, x, y, w, h) => { rr(x + 6, y - 12, w - 12, h, 12, '#46b8ab'); for (const i of [0, 1]) { rr(x + 20 + i * 81, y - 13, 79, 30, 10, '#5fd0c2', '#2f8b80', 1.8); } yastik(x + 28, y - 16, 38, 27, '#ffc83d');
      yastik(x + 134, y - 16, 38, 27, '#ff8fb0'); yildiz(x + 47, y - 3, 7, '#fff0c2'); rr(x, y - 14, 22, h + 12, 11, '#3aa598'); rr(x + w - 22, y - 14, 22, h + 12, 11, '#3aa598'); rr(x + 4, y + 10, w - 8, h - 10, 11, '#2f938a');
      g.globalAlpha = .5; cizgi('#8ae6da', 3, x + 16, y + 15, x + w - 16, y + 15); g.globalAlpha = 1; for (const i of [1, 2, 3]) ci(x + i * 50, y + 30, 2.8, '#1f6f68'); rr(x + 14, y + h - 3, 12, 5, 2, '#7a4526');
      rr(x + w - 26, y + h - 3, 12, 5, 2, '#7a4526'); },
    dining: (o, x, y, w, h) => { ESYA.diningBos(o, x, y, w, h); for (let i = 0; i < 3; i++) tabak(x + 32 + i * 53, y - 1, i); },
    diningBos: (o, x, y, w, h) => { kutu(x, y, w, h, 20, '#fff', '#d99a62', 12); g.save(); g.beginPath(); g.roundRect(x, y - 20, w, h + 6, 10); g.clip(); g.fillStyle = '#fff7ea'; g.fillRect(x, y - 20, w, h + 10);
      g.globalAlpha = .55; g.fillStyle = '#7fb8ee'; for (let i = 0; i * 24 < w; i++) g.fillRect(x + i * 24, y - 20, 12, 70); for (let j = 0; j * 24 < 70; j++) g.fillRect(x, y - 20 + j * 24, w, 12); g.globalAlpha = 1; g.restore();
      cizgi('#4f8cc7', 1.8, x + 4, y + h - 20, x + w - 4, y + h - 20); for (let i = 0; i < 11; i++) ci(x + 8 + i * 15.4, y + h - 13, 7.7, i % 2 ? '#8fc2f0' : '#fff7ea', 6); rr(x + 81, y - 32, 10, 15, 3, '#8fdc7a');
      ci(x + 86, y - 34, 5.5, '#ff7a9c'); },
  };
  function tabak(x, y, i) { ci(x, y + 2, 18, '#c9d3e6', 11); ci(x, y, 18, '#fff', 11, 0, '#9fb0cf', 1.4); ci(x, y, 11, i === 1 ? '#ffb45c' : '#eaf1fb', 6.4); if (i !== 1) ci(x + 3, y, 4, i ? '#8fdc7a' : '#d98a4c', 3); }
  // süs eşyaları: çarpışması yok, köşelerde durur
  const SUS = [{ x: 1232, y: 372, f: () => saksi(1231, 372, .95) }, { x: 420, y: 676, f: () => saksi(421, 676, .95) }, { x: 816, y: 330, f: () => saksi(817, 330, .8) }, { x: 1234, y: 520, f: () => saksi(1231, 516, .9) }];
  const SABIT = []; // çizim sırasına göre sabit nesneler: {y, x0, y0, x1, y1, s: sprite, o: eşya, ust: üstüne binen sabitler, yen: bu karede yenilenecek}
  let sahne = null, imza = '', bekle = 0, olcek = 1;
  function hazirla(v) { // ekran boyu değişince sahneyi yeniden kurar
    v.bx = (v.w - 1280) / 2; v.by = (v.h - 720) / 2; const im = v.k.toFixed(4) + '_' + v.w.toFixed(1) + '_' + v.h.toFixed(1); if (im === imza) return;
    if (sahne && performance.now() < bekle) return; bekle = performance.now() + 250; imza = im; olcek = v.k / min(2, window.devicePixelRatio || 1); QS = v.k; QK = kis(v.k * 1.5, 1.4, 3); depo.clear(); SABIT.length = 0;
    const eski = g, W = v.w + 40, H = v.h + 40, x0 = -v.bx - 20, y0 = -v.by - 20, c = tuval(W * QS, H * QS), n = c.getContext('2d'), isik = isikCiz(v); g = n; g.scale(QS, QS); g.translate(-x0, -y0); zeminCiz(v);
    const kat = sprite(Math.floor(-x0 * QS) / QS + x0, Math.floor((60 - y0) * QS) / QS + y0, 1290, 660, QS, duvarKat); // duvarlar tek kat, sonra parçalara bölünür
    const ekle = (y, a, b, w, h, f, o, kon) => { const X = Math.floor((a - x0) * QS) / QS + x0, Y = Math.floor((b - y0) * QS) / QS + y0; SABIT.push({ y, x0: a, y0: b, x1: a + w, y1: b + h, s: sprite(X, Y, w, h, QS, f, kon), o });
      };
    for (const w of WALLS) ekle(w.y + w.h, w.x - 4, w.y - 32, w.w + 8, w.h + 36, () => { g.imageSmoothingEnabled = false; bas(kat); });
    for (const o of FURN) ekle(o.y + o.h, o.x - 14, o.y - 82, o.w + 28, o.h + 90, () => ESYA[o.k](o, o.x, o.y, o.w, o.h), o, 2.6);
    for (const o of SUS) ekle(o.y, o.x - 26, o.y - 70, 52, 76, o.f, null, 2.4);
    SABIT.sort((p, q) => p.y - q.y);
    for (const o of FURN) { g.globalAlpha = .3; rr(o.x - 5, o.y + o.h - 14, o.w + 15, 21, 9, INK); g.globalAlpha = .16; rr(o.x + o.w - 6, o.y + 4, 17, o.h - 4, 7, INK); g.globalAlpha = 1;
      } for (const o of SUS) golge(o.x, o.y - 9, 15);
    for (const p of SABIT) bas(p.s);
    // ışığı hem zemine hem tek tek parçalara işle: kendi alfa kanalını korur
    const isle = (t, X, Y, w, h) => { t.save(); t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'multiply'; t.imageSmoothingQuality = 'high';
      t.drawImage(isik, (X - x0) * .25, (Y - y0) * .25, w * .25, h * .25, 0, 0, w * QS, h * QS); t.restore(); };
    isle(n, x0, y0, W, H); isikli = (s) => { const m = tuval(s.c.width, s.c.height), t = m.getContext('2d'); t.drawImage(s.c, 0, 0); isle(t, s.x, s.y, s.w, s.h); t.globalCompositeOperation = 'destination-in';
      t.drawImage(s.c, 0, 0); s.c = m; return s; };
    for (const p of SABIT) isikli(p.s); SABIT.forEach((p, i) => p.ust = SABIT.filter((q, j) => j > i && q.x0 + 6 < p.x1 && q.x1 - 6 > p.x0 && q.y0 + 6 < p.y1 && q.y1 - 6 > p.y0)); g = eski; sahne = { c, x0, y0 };
  }
  let isikli = s => s; // sonradan üretilen eşya parçalarına aynı ışığı verir
  // yaramazlıkta değişen eşya hâlleri ilk gerektiğinde üretilir
  const hal = (ad, o) => bul('h' + ad + o.x + '_' + o.y, () => isikli(sprite(o.x - 14, o.y - 82, o.w + 28, o.h + 90, QS, () => ESYA[ad](o, o.x, o.y, o.w, o.h), 2.6)));
  ESYA.yatakAcik = (o, x, y, w, h) => { yatakIskelet(o.c, x, y, w, h); yastik(x + 5, y - 11, w - 10, 28); yatakUcu(x, y, w, h); };

  // ───────── 6. yaramazlık ve tuzak ─────────
  const acik = (S, id) => { for (const s of S.spots) if (s.id === id) return s.on; return false; };
  const FI = {}; for (const o of FURN) FI[o.k === 'bed' ? 'bed' + o.c : o.k] = o;
  const dalga = (x, y, r, a0, a1, c, n = 3) => { for (let i = 0; i < n; i++) { const t = still ? i / n : (T * 1.8 + i / n) % 1; g.globalAlpha = 1 - t; yay(x, y, r + t * 26, a0, a1, c, 4 - t * 2); } g.globalAlpha = 1; };
    // ses dalgası
  const nota = (x, y, z, c) => { ci(x - 3 * z, y + 6 * z, 4.6 * z, c, 3.6 * z, -.4, INK, 1.8); cizgi(INK, 5 * z, x + 1.4 * z, y + 5 * z, x + 1.4 * z, y - 9 * z, x + 8 * z, y - 6 * z);
    cizgi(c, 2.4 * z, x + 1.4 * z, y + 5 * z, x + 1.4 * z, y - 9 * z, x + 8 * z, y - 6 * z); };
  function zeminYaramaz(S) { // karakterlerin altında kalanlar
    if (acik(S, 'duvar')) bas(bul('boyama', () => sprite(852, 48, 132, 96, QK, () => { // duvara çizilmiş doktor ve güneş
      const c = (r, w, ...p) => cizgi(r, w, ...p); g.lineCap = 'round'; yay(886, 76, 14, 0, TAU, '#ff4d5e', 4.5); ci(886, 58, 6, '#ff4d5e'); c('#ff4d5e', 3.6, 878, 70, 884, 73); c('#ff4d5e', 3.6, 894, 70, 888, 73);
        ci(881, 77, 2, '#ff4d5e'); ci(891, 77, 2, '#ff4d5e'); yay(886, 87, 5, PI + .3, TAU - .3, '#ff4d5e', 3); c('#ff4d5e', 4, 886, 91, 886, 103); c('#ff4d5e', 4, 872, 94, 886, 96, 900, 90);
      ci(930, 74, 9, '#ffd43d'); for (let i = 0; i < 9; i++) c('#ffd43d', 3.6, 930 + cos(i * .7) * 13, 74 + sin(i * .7) * 13, 930 + cos(i * .7) * 19, 74 + sin(i * .7) * 19);
        c('#3ba6f0', 4.5, 908, 100, 916, 92, 924, 101, 932, 92, 940, 101, 948, 93, 956, 101); for (const [x, y, r] of [[962, 74, '#5cc258'], [972, 92, '#a06ff0']]) { ci(x, y, 5.5, r);
        for (let q = 0; q < 4; q++) c(r, 3, x - 5 + q * 3.4, y - 4, x - 7 + q * 4.7, y - 11); }
      c('#ff4d5e', 3, 872, 103, 872, 109); c('#3ba6f0', 3, 932, 102, 932, 114); c('#ffd43d', 3, 930, 84, 930, 92); ci(872, 126, 12, '#ff4d5e', 5); ci(934, 124, 9, '#3ba6f0', 4); ci(948, 129, 4, '#3ba6f0', 2);
        cok('#e9eef8', INK, 2, 856, 110, 880, 110, 877, 130, 859, 130); ci(868, 110, 12, '#ff4d5e', 4, 0, INK, 2); cizgi(INK, 6, 874, 107, 888, 94); cizgi('#d9914a', 3, 874, 107, 888, 94);
    })));
    if (acik(S, 'oyuncak')) { bas(bul('dokuk', () => sprite(1070, 178, 178, 96, QK, () => {
      const kup = (x, y, c, a, h) => { g.save(); g.translate(x, y); g.rotate(a); rr(-10, -10, 20, 20, 4, c); rr(-6, -6, 12, 12, 2, '#fff'); yazi(h, 0, 1, 11, c); g.restore(); }; ci(1106, 212, 13, '#5fc7ee');
        ci(1102, 208, 4, '#d9f4ff'); yay(1106, 212, 12.5, .4, 2.2, '#ff7a9c', 4); kup(1140, 236, '#ff5f6e', .3, 'A'); kup(1190, 208, '#5cc258', -.25, 'B'); kup(1168, 252, '#a06ff0', .1, 'C'); yildiz(1212, 238, 12, '#ffd43d');
      ci(1224, 206, 9, '#c78a52'); ci(1217, 198, 4.5, '#c78a52'); ci(1231, 198, 4.5, '#c78a52'); ci(1224, 209, 4, '#f0cf9c'); ci(1221, 205, 1.3, INK); ci(1227, 205, 1.3, INK); ci(1224, 221, 8, '#c78a52', 7);
        cok('#ff9f5c', 0, 0, 1084, 246, 1104, 246, 1104, 236, 1098, 236, 1098, 230, 1090, 230, 1090, 236, 1084, 236); ci(1089, 248, 4, '#5b5488'); ci(1100, 248, 4, '#5b5488'); }, 2.4)));
    }
    if (acik(S, 'sebil')) { // su birikintisi ve kâğıt kayık
      const { x, y, r } = PUDDLE;
        bas(bul('su', () => sprite(x - 80, y - 46, 160, 92, QS, () => { for (const [k, c, a] of [[1, '#4fb4ea', .85], [.86, '#7fd4fa', .9]]) { g.globalAlpha = a; g.beginPath(); for (let i = 0; i <= 40; i++) { const q = i / 40 * TAU, m = (1 + .09 * sin(q * 3 + 1) + .05 * sin(q * 5)) * k; g.lineTo(x + cos(q) * r * m * 1.08, y + sin(q) * r * .58 * m); } g.closePath(); boya(c, k === 1 ? '#2f7fb8' : 0, 2.5); } g.globalAlpha = .8; cizgi('#e6f9ff', 4, x - 34, y - 14, x - 18, y - 19); cizgi('#e6f9ff', 4, x + 26, y + 15, x + 34, y + 11); g.globalAlpha = 1; })));
      for (let i = 0; i < 2; i++) { const t = still ? .5 : (T * .6 + i * .5) % 1; g.globalAlpha = (1 - t) * .8; ci(x - 34, y - 4, 8 + t * 34, 0, 4 + t * 17, 0, '#e6f9ff', 2.5); } g.globalAlpha = 1;
      const bx = x + 16 + (still ? 0 : sin(T * .9) * 12), by = y + 2 + (still ? 0 : sin(T * 2.3) * 1.5); g.save(); g.translate(bx, by); g.rotate(still ? 0 : sin(T * 1.7) * .1); cok('#fff', INK, 2, -6, -4, 0, -17, 6, -4);
        cok('#fffdf5', INK, 2, -17, -6, 17, -6, 10, 4, -10, 4); g.restore();
      const c = FI.cooler, z = still ? 0 : sin(T * 20); g.strokeStyle = '#8fdcff'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(c.x + 26, c.y + 6); g.quadraticCurveTo(c.x + 48 + z, c.y + 2, c.x + 58, c.y + 24);
        g.stroke(); g.strokeStyle = '#e6f9ff'; g.lineWidth = 2; g.stroke();
    }
    if (acik(S, 'tv')) { g.globalAlpha = still ? .2 : .16 + abs(sin(T * 9)) * .16; ci(770, 556, 92, TVR[still ? 0 : (T * 3 | 0) % 3], 44); g.globalAlpha = 1; }
    if (acik(S, 'yatak')) { const o = FI.bed5; g.save(); g.translate(o.x + 84, o.y + 66); g.scale(.62, .5); g.rotate(.3); bas(bul('serpik', () => sprite(-44, -40, 88, 84, QK, () => yorganCiz(5, -30, -30, 60, 60, 1), 3)));
      g.restore(); }
  }
  const TVR = ['#ffc83d', '#ff7a9c', '#5fd6ee'];
  function duvarYaramaz(S) { // arka duvardaki canlı parçalar: zil, saat, akvaryum, şafak
    if (acik(S, 'zil')) { const z = still ? .2 : sin(T * 34) * .32; zilCiz(z); dalga(354, 74, 24, -1, 1, '#ffe27a'); dalga(354, 74, 24, PI - 1, PI + 1, '#ffe27a'); if (still || (T * 6 | 0) % 2) { g.globalAlpha = .35;
      ci(354, 95, 26, '#ff4d5e', 16); g.globalAlpha = 1; } }
    const o = kis(S.t / (S.cfg.dur || 1), 0, 1), dk = o * 480, sa = dk / 720 * TAU, da = (dk % 60) / 60 * TAU; cizgi(INK, 3.2, 628, 78, 628 + sin(sa) * 8, 78 - cos(sa) * 8);
      cizgi('#ff5f6e', 2.2, 628, 78, 628 + sin(da) * 12.5, 78 - cos(da) * 12.5); ci(628, 78, 2, INK);
    if (o > .62) { g.globalAlpha = (o - .62) / .38 * .72; for (const x of [104, 228]) { g.fillStyle = '#ff9f6b'; g.fillRect(x, 68, 74, 28); g.fillStyle = '#ffd08a'; g.fillRect(x, 84, 74, 12); } g.globalAlpha = 1;
      } // sabaha doğru gün ağarır
    const w = still ? 0 : T;
      for (let i = 0; i < 3; i++) { const q = w * (.5 + i * .13) + i * 2.4, x = 1048 + sin(q) * (28 - i * 5), y = 70 + i * 8 + sin(w * 1.9 + i) * 2, d = cos(q) > 0 ? 1 : -1, c = i === 1 ? '#ffd43d' : i ? '#ff7a9c' : '#ff9142';
      ci(x, y, 6, c, 4); cok(c, 0, 0, x - d * 4, y, x - d * 10, y - 4, x - d * 10, y + 4); ci(x + d * 3, y - .8, 1.1, INK); }
    for (let i = 0; i < 2; i++) { const t = (w * .45 + i * .5) % 1; g.globalAlpha = .8 * (1 - t); ci(1066 + sin(t * 9 + i) * 2, 88 - t * 24, 1.8, '#e6f9ff'); } g.globalAlpha = 1;
  }
  // eşyanın canlı parçaları; her biri eşya sırasında çizilir
  const CANLI = {
    desk(S, o) { const { x, y } = o, r = S.phone.ring > 0, s = r && !still ? sin(T * 60) * 3 : 0;
      for (let i = 0; i < 3; i++) cizgi(i === 2 && (T * 2 | 0) % 2 ? '#2f8f86' : '#8ff0dc', 3, x + 19, y - 45 + i * 7, x + 19 + [26, 17, 30][(i + (T * .3 | 0)) % 3], y - 45 + i * 7); // ekranda akan satırlar
      rr(x + 72 + s, y - 13, 38, 17, 5, '#d8344c', INK, 2.5); ci(x + 91 + s, y - 4, 5, '#ffd9df'); rr(x + 68 + s, y - 23 - (r ? 5 : 0), 46, 10, 5, '#ff5f74', INK, 2.5); if (r) { dalga(x + 91, y - 18, 28, -2.3, -.85, '#fff'); } },
    tea(S, o) { const { x, y } = o, w = still ? 0 : T; for (let i = 0; i < 2; i++) { const t = (w * .5 + i * .5) % 1; g.globalAlpha = (1 - t) * .4; ci(x + 55 + sin(t * 5 + i) * 3, y - 36 - t * 18, 3 + t * 4, '#fff');
      } g.globalAlpha = 1; if (S.tea && S.tea.ready) { cayBardak(x + 11, y - 15, 1.45); for (let i = 0; i < 2; i++) { const t = (w * .9 + i * .5) % 1; g.globalAlpha = (1 - t) * .8;
      ci(x + 9 + i * 4 + sin(t * 6) * 2, y - 32 - t * 16, 2.4 + t * 2.5, '#fff'); } g.globalAlpha = 1; } },
    chest(S, o) { if (acik(S, 'oyuncak')) bas(hal('chestBos', o)); },
    tv(S, o) { if (!acik(S, 'tv')) return; const { x, y } = o, s = still ? 0 : sin(T * 50) * 2, z = still ? 0 : (T * 3 | 0) % 3; rr(x + 6 + s, y - 54, 76, 50, 9, '#5b5488', INK, 2.6); rr(x + 12 + s, y - 48, 53, 38, 6, TVR[z]);
      g.save(); g.translate(x + 38.5 + s, y - 28); g.rotate(still ? 0 : sin(T * 11) * .09); const k = 1 + (still ? 0 : abs(sin(T * 9)) * .16); g.scale(k, k); bas(yaziSp('GOL!', 21, '#fff', INK)); g.restore();
      ci(x + 74 + s, y - 41, 3.6, '#ffc83d'); ci(x + 74 + s, y - 29, 3.6, '#ff7a9c'); dalga(x + 86, y - 30, 14, -.8, .8, '#fff', 2); dalga(x + 2, y - 30, 14, PI - .8, PI + .8, '#fff', 2); },
    dining(S, o) { if (!acik(S, 'kasik')) return; const { x, y } = o; bas(hal('diningBos', o)); for (let i = 0; i < 3; i++) { const b = still ? 6 : abs(sin(T * 13 + i * 1.1)) * 17, q = x + 32 + i * 53;
      ci(q, y + 2, 15, '#2a153833', 7); tabak(q, y - 1 - b, i); g.save(); g.translate(q + 25, y - 8 - (still ? 6 : abs(sin(T * 13 + i * 1.1 + 1)) * 24)); g.rotate(still ? .4 : sin(T * 9 + i) * .8); cizgi(INK, 7, 0, 10, 0, -4);
      ci(0, -9, 5.4, '#dfe6f5', 7, 0, INK, 2.2); cizgi('#dfe6f5', 3, 0, 10, 0, -4); g.restore(); }
      for (let i = 0; i < 3; i++) { const t = still ? .4 : (T * .7 + i / 3) % 1; g.globalAlpha = min(1, (1 - t) * 2); nota(x + 26 + i * 58 + sin(t * 7 + i) * 7, y - 42 - t * 42, 1.1, TVR[i]); } g.globalAlpha = 1; },
    bed(S, o) { yatakCanli(S, o); },
  };
  function trambolin(o) { const { x, y, w, h } = o, z = still ? .5 : abs(sin(T * 6.5)), d = still ? 0 : cos(T * 6.5); bas(hal('yatakAcik', o)); g.save(); g.translate(x + w / 2, y + 34); g.scale(1, .5 + z * .1);
    ci(0, 0, 20, '#cbbfe0', 13); g.restore(); for (let i = 0; i < 2; i++) { const q = still ? .5 : abs(sin(T * 6.5 + i * .9)); ci(x + 18 + i * 26, y + 24 + i * 12, 11, '#2a153838', 6); g.save();
    g.translate(x + 18 + i * 26, y + 12 + i * 12 - q * (46 - i * 14)); g.rotate((still ? .2 : sin(T * 3.2 + i * 2)) * .7); if (i) { ci(0, 0, 11, '#c78a52', undefined, 0, INK, 2.5);
    ci(-8, -9, 4.6, '#c78a52', undefined, 0, INK, 2.2); ci(8, -9, 4.6, '#c78a52', undefined, 0, INK, 2.2); ci(0, 3, 5, '#f0cf9c', 4); ci(-4, -2, 1.7, INK); ci(4, -2, 1.7, INK); } else { rr(-19, -12, 38, 24, 11, '#fff', INK, 2.5);
    cizgi('#d8cfe8', 2, -10, 5, 8, 6); } g.restore(); } if (z < .3 || still) { cizgi('#fff', 3.5, x - 8, y + 20, x - 17, y + 13); cizgi('#fff', 3.5, x + w + 8, y + 20, x + w + 17, y + 13);
    cizgi('#fff', 3.5, x - 10, y + 34, x - 21, y + 34); cizgi('#fff', 3.5, x + w + 10, y + 34, x + w + 21, y + 34); } if (d > .92) toz(x + w / 2, y + 20, (zar(T) - .5) * 90, -40, .5, 3); }
  function kaleCiz(s) { // yastık kalesi: battaniyeli çadır, bayrak, ışıklar
    const { x, y } = s; g.globalAlpha = .35; ci(x, y + 18, 96, INK, 20); g.globalAlpha = 1; bas(bul('kale', () => sprite(-104, -122, 208, 150, QK, () => {
      cizgi('#a96b3a', 6, 0, -70, 0, -112); cok('#7f6bea', 0, 0, -78, 4, -58, -54, 0, -84, 58, -54, 78, 4); g.save(); g.beginPath(); g.moveTo(-78, 4); g.lineTo(-58, -54); g.lineTo(0, -84); g.lineTo(58, -54); g.lineTo(78, 4);
        g.clip(); for (let i = 0; i < 26; i++) yildiz(-74 + (i * 37) % 150, -74 + (i * 23) % 80, 3.4 + i % 3, '#c9bfff'); g.globalAlpha = .2; g.fillStyle = INK; g.beginPath(); g.moveTo(0, -90); g.lineTo(90, -60);
        g.lineTo(90, 20); g.lineTo(22, 20); g.fill(); g.restore(); cok('#2a1538', 0, 0, -24, 12, -16, -34, 0, -46, 16, -34, 24, 12); cizgi('#efe9ff', 4, -26, 10, -18, -34, 0, -48, 18, -34, 26, 10);
      const ys = (X, Y, w, h, c, a) => { g.save(); g.translate(X, Y); g.rotate(a); rr(-w / 2, -h / 2, w, h, h * .42, c, INK, 2.4); g.globalAlpha = .5; cizgi('#fff', 2.4, -w * .3, -h * .26, w * .1, -h * .28); g.restore(); };
        ys(-70, 8, 50, 30, '#ffc83d', -.06); ys(70, 8, 50, 30, '#5fc7ee', .06); ys(-46, 15, 44, 28, '#ff82b0', .1); ys(48, 15, 44, 28, '#8fdc7a', -.08); ys(-76, -16, 40, 27, '#fff', .12); ys(77, -16, 40, 27, '#ff9f5c', -.12);
    }, 2.6)), x, y); ci(x - 6, y - 14, 3.2, '#fff', (T % 3.1) < .12 ? .6 : 4); ci(x + 6, y - 14, 3.2, '#fff', (T % 3.1) < .12 ? .6 : 4); const w = still ? 0 : sin(T * 7) * 4; g.beginPath(); g.moveTo(x + 1, y - 114); g.quadraticCurveTo(x + 18, y - 118 + w, x + 36, y - 104 + w); g.quadraticCurveTo(x + 18, y - 98 - w * .4, x + 1, y - 92); g.closePath(); boya('#ff5f6e', INK, 2.5); yildiz(x + 13, y - 105 + w * .4, 5, '#fff');
    for (let i = 0; i < 7; i++) { const t = i / 6, X = x - 57 + t * 114, Y = y - 52 + abs(t - .5) * 4 - (1 - abs(t - .5) * 2) * 22; ci(X, Y, 3.4, still || (T * 3 + i | 0) % 2 ? '#fff3b0' : '#ffb45c', undefined, 0, INK, 1.4); }
  }
  // --- tuzaklar: zemine biraz karışır ama ara sıra parlar ---
  const ordekSp = () => bul('ordek', () => sprite(-22, -30, 44, 36, QK, () => { ci(0, -7, 15, '#ffd43d', 9); cok('#ffd43d', 0, 0, -12, -10, -19, -17, -8, -13); ci(6, -18, 9, '#ffd43d', 8.5); cok('#ff8a3d', 0, 0, 13, -21, 21, -17, 13, -14); ci(8, -20, 1.8, INK); yay(-3, -9, 6, .2, 2.4, '#e0a420', 2.4); g.globalAlpha = .7; cizgi('#fff6c9', 2.4, 1, -23, 4, -25); g.globalAlpha = 1; }, 2.2));
  function tuzakZemin(q, S) { // sabun yere yayılır, diğerlerinin gölgesi
    if (q.kind === 'sabun') { const z = q.arm > 0 ? 1 - min(1, q.arm * 1.8) : 1; g.save(); g.translate(q.x, q.y); g.scale(.3 + z * .7, .3 + z * .7); g.globalAlpha = .8;
      bas(bul('sabun', () => sprite(-48, -30, 96, 60, QK, () => { g.beginPath(); for (let i = 0; i <= 36; i++) { const a = i / 36 * TAU, m = 1 + .1 * sin(a * 4) + .06 * sin(a * 7 + 1); g.lineTo(cos(a) * 40 * m, sin(a) * 21 * m); } g.closePath(); g.globalAlpha = .62; boya('#dff3ff'); g.globalAlpha = 1; g.strokeStyle = '#8fb8e6'; g.lineWidth = 2; g.stroke(); for (let i = 0; i < 9; i++) ci(cos(i * 2.2) * (12 + i * 2.6), sin(i * 2.2) * (6 + i * 1.3), 3 + zar(i) * 3.6, '#ffffffcc', undefined, 0, '#a9cdf0', 1.4); rr(-13, -10, 25, 14, 5, '#ff9fc0', INK, 2.2); cizgi('#ffd6e4', 2.4, -7, -6, 4, -6); })));
      g.restore(); g.globalAlpha = 1; if (!still && q.arm <= 0) { const t = (T * .5 + q.x) % 1; g.globalAlpha = (1 - t) * .8; ci(q.x + 18 + sin(t * 8) * 4, q.y - 6 - t * 26, 3.5 + t * 2, 0, undefined, 0, '#fff', 1.6);
      g.globalAlpha = 1; } }
    else ci(q.x, q.y + 4, 17, '#1a0c2e44', 7);
    if (S.human === 'kid' || q.arm > 0) { const m = S.kids[S.mi || 0], be = S.human === 'kid' && m && (q.by === m.id || q.by === S.mi); g.globalAlpha = q.arm > 0 ? .9 : .5; g.setLineDash([7, 6]);
      g.lineDashOffset = still ? 0 : -T * 16; ci(q.x, q.y + 2, q.kind === 'sabun' ? 47 : 25, 0, q.kind === 'sabun' ? 26 : 13, 0, be ? '#fff' : '#ffe27a', 2.6); g.setLineDash([]); g.lineDashOffset = 0; g.globalAlpha = 1;
      } // çocuklar arkadaşlarının tuzağını görür
  }
  function tuzakCiz(q) {
    if (q.kind === 'sabun') return; const d = q.arm > 0 && !still ? -abs(sin(q.arm * 9)) * 18 : 0; g.globalAlpha = q.arm > 0 ? .75 : .92; if (q.kind === 'araba') arabaCiz(q.x, q.y + 5 + d, (q.id || 0) % 2 ? 1 : -1, .92);
      else bas(ordekSp(), q.x, q.y + 6 + d); g.globalAlpha = 1;
    const t = (T * .45 + (q.x * .013)) % 1; if (!still && t < .12) { const k = sin(t / .12 * PI); g.fillStyle = '#fff'; yildizYol(q.x + 9, q.y - 16, 8 * k, .28, 4); g.fill(); }
  }
  // fırlatılan eşya: 0 yastık, 1 terlik, 2 oyuncak ayı
  const esyaSp = k => bul('at' + k, () => sprite(-24, -22, 48, 44, QK, () => { if (k === 0) { rr(-18, -12, 36, 24, 10, '#fff'); g.fillStyle = '#ff9fc0'; g.fillRect(-18, -3, 36, 5); cizgi('#fff', 2, -10, -8, 4, -8); } else if (k === 1) { rr(-17, -8, 34, 16, 8, '#3ba6f0'); rr(-3, -9, 14, 18, 6, '#1f7cc4'); ci(5, 0, 3, '#ffd43d'); } else { ci(-9, -10, 5.5, '#c78a52'); ci(9, -10, 5.5, '#c78a52'); ci(0, 0, 13, '#c78a52'); ci(0, 4, 6, '#f0cf9c', 5); ci(-5, -3, 2, INK); ci(5, -3, 2, INK); ci(0, 2, 2, INK, 1.5); } }, 2.4));
  function firlatilan(o, z) { g.save(); g.translate(o.x, o.y - z); g.rotate(o.r || 0); bas(esyaSp(o.kind | 0)); g.restore(); }

  // ───────── 7. karakter parçaları ─────────
  // Kafa küre gibi düşünülür: her saç tutamı bir boylam/enlemdedir, bakış açısı değişince doğru yere kayar.
  const KISI = [
    { ad: 'Roket', sac: '#7a4220', sacA: '#a8642f', ten: '#f9cba2', tenG: '#e59f78', pj: '#ff8433', pjA: '#ffd9a0', pjG: '#d95f1c', ter: '#4aa8e8' },
    { ad: 'Pamuk', sac: '#ffc93f', sacA: '#ffe48f', ten: '#ffe0c9', tenG: '#f2ae97', pj: '#ff82b0', pjA: '#ffe3ee', pjG: '#dd5a8c', ter: '#ffffff' },
    { ad: 'Zıpır', sac: '#33211f', sacA: '#5d3f38', ten: '#b97a4d', tenG: '#94582f', pj: '#3ba6f0', pjA: '#d3f0ff', pjG: '#1f7cc4', ter: '#ffc83d' },
    { ad: 'Fırtına', sac: '#e2502a', sacA: '#ff8a4d', ten: '#ffdcc2', tenG: '#efa78a', pj: '#5cc258', pjA: '#e0f9cf', pjG: '#3a9440', ter: '#e63950' },
    { ad: 'Bıcır', sac: '#5d3327', sacA: '#8a5240', ten: '#efbd8f', tenG: '#d38f64', pj: '#a06ff0', pjA: '#ecdfff', pjG: '#7647c4', ter: '#ff82b0' },
    { ad: 'Doktor', sac: '#5a2d1f', sacA: '#8a4c33', ten: '#f6c8a4', tenG: '#dd9877', pj: '#ffffff', pjA: '#3dbdb0', pjG: '#c9cfe6', ter: '#ffffff', doc: true },
  ];
  const RX = 24, RY = 21.5, CP = .97, SP = .24; let px = 0, py = 0, pz = 0;
  const pr = (al, el, r = 1) => { const c = cos(el) * cos(al), y = sin(el); px = sin(al) * cos(el) * RX * r; py = (-y * CP + c * SP) * RY * r; pz = y * SP + c * CP; };
  // saç çizgisi: yüz boylamına (0 = burun) göre saçın indiği enlem
  const SAC_CIZGI = [
    f => { const a = abs(f); return a < .95 ? .42 + .17 * abs(((f * 2.4 + 10.3) % 1) - .5) * 2 : a < 1.25 ? -.12 : a < 1.75 ? .12 : -.75; },
    f => { const a = abs(f); return a < .8 ? .36 + .05 * cos(f * 13) : a < 1.35 ? .36 - (a - .8) * 1.75 : a < 1.7 ? -.6 : -.95; },
    f => { const a = abs(f); return a < .95 ? .52 + .08 * cos(f * 9) : a < 1.3 ? -.02 : a < 1.75 ? .15 : -.7; },
    f => { const a = abs(f); return a < .95 ? .34 + .27 * abs(((f * 1.65 + 10.5) % 1) - .5) * 2 : a < 1.25 ? -.18 : a < 1.75 ? .12 : -.8; },
    f => { const a = abs(f); return a < 1.05 ? .84 - .62 * Math.pow(a / 1.05, .62) : a < 1.35 ? -.32 : -.9; },
    f => { const p = f + .42, a = abs(f); return a > 1.3 ? (a > 1.75 ? -.72 : .1) : p < 0 ? .72 + p * .95 : .72 - p * .36 - (a > 1.05 ? .45 : 0); },
  ];
  // tutamlar: [boylam, enlem, boy, en, yana yatma]
  const TUTAM = {
    0: [[3.1, .75, 15, 8, .1], [-2.2, .6, 12, 8, -.1], [2.2, .6, 13, 8, .3], [-1.35, .8, 13, 8, -.15], [1.4, .8, 14, 8, .5], [-.55, 1.05, 16, 9, -.05], [.45, 1.0, 18, 10, .45]],
    3: [[3.1, .6, 17, 9, 0], [-2.3, .55, 16, 9, -.15], [2.3, .55, 16, 9, .15], [-1.55, .55, 16, 9, -.2], [1.55, .55, 16, 9, .2], [-.8, .85, 19, 9, -.12], [.8, .85, 19, 9, .12], [0, 1.0, 23, 10, 0]],
    r: [[3.1, .5, 20, 9, 0], [-2.4, .4, 21, 9, -.2], [2.4, .4, 21, 9, .2], [-1.5, .35, 22, 9, -.25], [1.5, .35, 22, 9, .25], [-1.1, .8, 25, 9, -.15], [1.1, .8, 25, 9, .15], [-.45, 1.1, 27, 9, -.08], [.45, 1.1, 27, 9, .08], [0, 1.45, 30, 9, 0]],
  };
  function diken(c, al, el, boy, en, yat) {
    pr(al, el); const bx = px, by = py; let dx = bx * .055 + yat, dy = by * .03 - .95; const n = Math.hypot(dx, dy); dx /= n; dy /= n; const tx = bx + dx * boy, ty = by + dy * boy;
    g.beginPath(); g.moveTo(bx + dy * en - dx * 5, by - dx * en - dy * 5); g.quadraticCurveTo(bx + dx * boy * .45 + dy * en * .75, by + dy * boy * .45 - dx * en * .75, tx, ty);
      g.quadraticCurveTo(bx + dx * boy * .45 - dy * en * .75, by + dy * boy * .45 + dx * en * .75, bx - dy * en - dx * 5, by + dx * en - dy * 5); g.closePath(); boya(c);
  }
  const topuz = (c, x, y, r, band) => { ci(x, y, r, c.sac); yay(x - 1, y - 1, r * .62, PI * 1.05, PI * 1.75, c.sacA, r * .26); yay(x + 1, y + 1, r * .3, .2, 2.2, koyu(c.sac, -.25), 1.6);
    if (band) ci(x, y + r * .82, r * .62, band, r * .3); };
  // n: karakter, a: bakış açısı (0 karşı, + sağa, π sırt), hal: 0 olağan, 1 gergin, 2 tepesi atmış
  function kafaCiz(n, a, hal) {
    const c = KISI[n], of = hal === 2, ten = of ? '#ff7a5c' : hal ? '#f9b08c' : c.ten, tenG = of ? '#d94a3a' : c.tenG, tut = of ? TUTAM.r : TUTAM[n];
    const arkada = on => { // önce kafanın arkasında kalan tutamlar, sonra öndekiler
      if (tut) for (const t of tut) { pr(a + t[0], t[1]); if (pz > .12 === on) { diken(c.sac, a + t[0], t[1], t[2], t[3], t[4] * cos(a)); if (on && t[2] > 13) { g.globalAlpha = .55;
        diken(c.sacA, a + t[0] - .06, t[1] + .08, t[2] * .62, t[3] * .32, t[4] * cos(a)); g.globalAlpha = 1; } } }
      if (n === 2) for (const [el, adim, r, k] of [[.3, .56, 7.2, 0], [.75, .7, 7.6, .3], [1.2, 1.57, 8, .5]]) for (let f = -PI + k; f < PI + k - .1; f += adim) { if (el < .5 && abs(sar(f)) < .35) continue; pr(a + f, el, 1.08);
        if (pz > .1 !== on) continue; ci(px, py, r, c.sac); yay(px - .5, py - .5, r * .5, PI, PI * 1.7, c.sacA, 1.8); }
      if (n === 4) for (const s of [-1, 1]) { pr(a + s * .95, .98, 1.2); if (pz > .05 === on) topuz(c, px, py - 1, 9.5, '#ff82b0'); }
      if (n === 5 && !of) { pr(a + PI, 1.12, 1.3); if (cos(a) < -.2 === on) { cizgi('#ffc83d', 3.4, px - 14, py - 6, px + 14, py + 3); cok('#ff82b0', 0, 0, px - 14, py - 8, px - 18, py - 8, px - 17, py - 4, px - 14, py - 4);
        topuz(c, px, py, 11, '#ff7a9c'); } }
    };
    const kulak = on => { if (n === 1 || n === 4) return; for (const s of [-1, 1]) { pr(a + s * 1.52, -.16, 1.04); if (pz > -.12 === on) { ci(px, py, 5, ten, 5.6); ci(px + (px > 0 ? -.6 : .6), py + .4, 2.6, tenG, 3.2); } } };
    arkada(false); kulak(false);
    ci(0, 0, RX, ten, RY); ci(0, 4.5, RX * .97, ten, RY * .84); // yanaklı kafa
    if (abs(a) > .5 && abs(a) < 2.1) { pr(a, -.2, 1.05); ci(px, py, 3.2, ten, 2.8); } // yandan burun
    g.save(); g.beginPath(); g.ellipse(0, 1, RX + 1.6, RY + 2.6, 0, 0, TAU); g.clip();
    const cizgiF = SAC_CIZGI[n], yol = (ek, dy) => { g.beginPath(); let y0 = 0; for (let i = 0; i <= 70; i++) { const al = -1.8 + i * 3.6 / 70; pr(al, cizgiF(sar(al - a)) + ek, 1.03); if (!i) y0 = py; g.lineTo(px, py + dy);
      } g.lineTo(60, py + dy); g.lineTo(60, -70); g.lineTo(-60, -70); g.lineTo(-60, y0 + dy); g.closePath(); };
    if (abs(a) < 2.4) { yol(0, 3); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .55; boya(tenG); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } // saçın yüze düşen gölgesi
    yol(0, 0); boya(c.sac); g.clip();
    // saç parlaması ve tel çizgileri
    if (n !== 2) { g.globalAlpha = .8; pr(a * .25 - .55, .62); g.strokeStyle = c.sacA; g.lineWidth = 4.2; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 3, RX * .74, RY * .8, 0, PI * 1.12, PI * 1.5); g.stroke(); g.beginPath();
      g.ellipse(0, 3, RX * .74, RY * .8, 0, PI * 1.58, PI * 1.66); g.stroke(); g.globalAlpha = 1; }
    if (abs(a) > 1.2) { g.strokeStyle = koyu(c.sac, -.22); g.lineWidth = 1.8; for (const f of [-.5, 0, .5]) { g.beginPath(); for (let e = .6; e > -.7; e -= .2) { pr(a + PI + f * (1.2 + .3 * e), e); g.lineTo(px, py); } g.stroke();
      } }
    g.restore();
    kulak(true); arkada(true);
    if (n === 3 && cos(a) > -.1) for (const [f, e] of [[-.62, -.24], [-.78, -.3], [-.55, -.36], [.62, -.24], [.78, -.3], [.55, -.36]]) { pr(a + f, e); if (pz > .25) ci(px, py, 1.05, '#d98a63'); }
  }
  const ACI = PI / 8; // kafa 22,5 derecelik adımlarla önbellekte
  const kafa = (n, i, hal) => bul('k' + n + '_' + i + '_' + hal, () => sprite(-46, -62, 92, 92, QK, () => kafaCiz(n, i * ACI, hal), 2.5));
  // sallanan saç: Pamuk'un iki yandan toplanmış saçı
  const orguCiz = () => sprite(-14, -8, 28, 40, QK, () => { const c = KISI[1]; g.beginPath(); g.moveTo(0, -2); g.bezierCurveTo(13, 0, 12, 20, 3, 27); g.quadraticCurveTo(0, 23, -3, 26); g.bezierCurveTo(-13, 18, -12, 0, 0, -2); boya(c.sac); cizgi(c.sacA, 3, -4, 5, -5, 14); cizgi(koyu(c.sac, -.18), 1.6, 3, 6, 4, 18); ci(0, -1, 5, '#ff5f95', 4); }, 2.5), orgu = () => bul('orgu', orguCiz);

  // gövde: boyun (0,0), kalça (0,BOY)
  function govdeCiz(n, a) {
    const c = KISI[n], doc = c.doc, B = doc ? 29 : 23, dar = 1 - .2 * abs(sin(a)), wu = (doc ? 13 : 11) * dar, wa = (doc ? 14.5 : 14) * dar, X = (f, w) => sin(a + f) * w;
    const sekil = () => { g.beginPath(); g.moveTo(-wu, 4); g.quadraticCurveTo(-wu, -2, -wu + 5, -2); g.lineTo(wu - 5, -2); g.quadraticCurveTo(wu, -2, wu, 4); g.quadraticCurveTo(wa + 1, B * .55, wa, B - 4);
      g.quadraticCurveTo(wa, B + 1, wa - 5, B + 1); g.lineTo(-wa + 5, B + 1); g.quadraticCurveTo(-wa, B + 1, -wa, B - 4); g.quadraticCurveTo(-wa - 1, B * .55, -wu, 4); g.closePath(); };
    sekil(); boya(c.pj); g.save(); sekil(); g.clip();
    g.globalAlpha = .45; g.fillStyle = c.pjG; g.beginPath(); g.ellipse(-wa * .4, B * .1, wa * 1.9, B * .88, .25, 0, TAU); g.rect(60, -20, -120, 80); g.fill('evenodd'); g.globalAlpha = 1; // kenar gölgesi
    if (doc) {
      if (cos(a) > -.25) { // önlüğün açık önü, forma, stetoskop, yaka kartı
        const m = X(0, wu), sol = X(-.42, wu), sag = X(.42, wu), alt = X(0, wa);
        cok(c.pjA, 0, 0, sol, -3, sag, -3, X(.2, wa), B * .62, alt, B + 2, X(-.12, wa), B * .62); cok(c.ten, 0, 0, X(-.24, wu), -3, X(.24, wu), -3, m, 5);
        cizgi(INK, 1.6, sol, -2, X(-.12, wa), B * .6, alt, B + 2); cizgi(INK, 1.6, sag, -2, X(.2, wa), B * .6);
        g.strokeStyle = '#3b3560'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(-.62, wu), -2); g.quadraticCurveTo(X(-.6, wu), 11, X(-.15, wu), 12); g.quadraticCurveTo(X(.55, wu), 11, X(.62, wu), -2);
          g.stroke(); g.beginPath(); g.moveTo(X(-.15, wu), 12); g.lineTo(X(-.2, wu), 17); g.stroke(); ci(X(-.2, wu), 18.5, 3.2, '#ffd35c', 3.2, 0, '#3b3560', 1.4);
        if (cos(a + .85) > .1) { rr(X(.85, wu) - 3, 13, 6.5, 7.5, 1.5, '#e9ecf8', '#8f97c4', 1.2); cizgi('#ff5f7a', 1.8, X(.85, wu) - 1.4, 14, X(.85, wu) - 1.4, 9.5);
          cizgi('#4aa8e8', 1.8, X(.85, wu) + 1.4, 14, X(.85, wu) + 1.4, 10.5); }
      } else { cizgi(c.pjG, 1.8, X(PI, wu), 5, X(PI, wa), B); rr(X(PI, wa) - 7, B * .55, 14, 3.6, 1.6, '#e4e8f6', '#a9b0d2', 1.2); }
    } else {
      const m = c.pjA; // her çocuğun pijama deseni
      if (n === 2) for (let y = 3; y < B; y += 7.5) { g.fillStyle = m; g.fillRect(-20, y, 40, 3); }
      else for (let s = 0; s < 3; s++) for (let i = 0; i < 6; i++) { const f = -PI + (i + (s % 2) * .5) * TAU / 6 + .45, x = X(f, wa * .98), y = 3.5 + s * 7.6; if (cos(a + f) < .2) continue;
        n === 0 ? yildiz(x, y, 3.1, m) : n === 1 ? kalp(x, y, 2.3, m) : n === 3 ? (ci(x - 1.3, y, 1.7, m), ci(x + 1.2, y - .3, 2.1, m), ci(x, y + .7, 1.9, m, 1.4)) : hilal(x, y, 2.5, m); }
      if (cos(a) > .1) { cizgi(c.pjG, 1.6, X(0, wu), 3, X(0, wa), B); for (const y of [8, 15]) ci(X(.0, wa), y, 1.7, '#fff'); cok('#fff', c.pjG, 1.4, X(-.75, wu), -2, X(0, wu), 1, X(-.18, wu), 6.5);
        cok('#fff', c.pjG, 1.4, X(.75, wu), -2, X(0, wu), 1, X(.18, wu), 6.5); }
    }
    g.restore();
  }
  const govde = (n, i) => bul('g' + n + '_' + i, () => sprite(-22, -8, 44, 46, QK, () => govdeCiz(n, i * ACI), 2.5));

  // yüz ifadesi. E: {goz, agiz, kas, bx, by, kirp(0-1), kizar, sis(şiş yanak)}
  const E = { goz: 'acik', agiz: 'sirit', kas: 'muzip', bx: 0, by: 0, kirp: 1, kizar: 0, sis: 0, ac: 1 };
  function yuz(n, a, hal) {
    if (cos(a) < -.35) return; const c = KISI[n], doc = c.doc, koz = INK, bx = E.bx, by = E.by;
    for (const s of [-1, 1]) { // yanaklar
      pr(a + s * .74, -.36); if (pz < .2) continue; const e = max(.4, pz);
      if (E.sis && s === 1) { ci(px + 2 * e, py - 1, 8 * e, hal === 2 ? '#ff7a5c' : c.ten, 7.4, 0, INK, 2); ci(px + 2.4, py - .5, 3.6 * e, '#ff5f7a', 2.4, -.5); ci(px + 1, py - 1.2, 1.5, '#fff', 1, -.5); continue; }
      g.globalAlpha = doc ? .28 + E.kizar * .5 : .5; ci(px, py, 4.6 * e, '#ff5f6e', 3); g.globalAlpha = 1;
    }
    for (const s of [-1, 1]) { // gözler ve kaşlar
      pr(a + s * .42, -.05); if (pz < .16) continue; const e = kis(pz * 1.12, .45, 1); px = min(px, RX * .86); const x = px + bx * 1.4, y = py + by; let k = E.goz;
      if (k === 'acik' && E.kirp < .3) k = 'kapali';
      if (k === 'acik') {
        ci(x, y, 3.9 * e, koz, 5.3 * E.kirp); ci(x - 1.1 * e + bx * .6, y - 2 * E.kirp + by * .5, 1.6 * e, '#fff'); ci(x + 1.4 * e, y + 2.2 * E.kirp, .8 * e, '#ffffffbb');
      } else if (k === 'yorgun') { // doktor: yarı kapalı göz kapağı, göz altı torbası
        yay(px, py + 3.6, 4.6 * e, .35, 2.8, '#b06f86', 1.7); ci(px, py, 5 * e, '#fff', 5, 0, INK, 1.6); ci(x + bx * 1.2, y + 1, 2.9 * e, koz, 3.3); ci(x - .9 + bx * 1.2, y, 1.1 * e, '#fff');
        g.beginPath(); g.ellipse(px, py, 6.1 * e, 6.1, 0, PI, TAU); g.lineTo(px + 6.1 * e, py + .2 - E.kirp * .9); g.lineTo(px - 6.1 * e, py + .2 - E.kirp * .9); g.closePath(); boya(hal ? '#eb9c7c' : c.tenG);
          cizgi(koz, 2.2, px - 5.6 * e, py + .6 - E.kirp, px + 5.6 * e, py + .6 - E.kirp);
      } else if (k === 'genis' || k === 'ofke') { ci(px, py - .5, 6 * e, '#fff', 6.6, 0, INK, 1.8); const r = k === 'ofke' ? 2.5 : 2.6; ci(px + bx * 2, py + by * 2, r * e, koz, r + .5); if (k === 'ofke') { g.beginPath();
        g.ellipse(px, py - .5, 7 * e, 7.8, 0, PI, TAU); g.lineTo(px + 6.6 * e, py - (s > 0 ? 3.4 : -.6)); g.lineTo(px - 6.6 * e, py - (s > 0 ? -.6 : 3.4)); g.closePath(); boya('#ff7a5c'); } }
      else if (k === 'kapali') yay(px, py - 1.4, 4.2 * e, .25, PI - .25, koz, 2.5);
      else if (k === 'mutlu') yay(px, py + 2.2, 4.2 * e, PI + .25, TAU - .25, koz, 2.6);
      else if (k === 'yas') { yay(px, py + 2, 4.4 * e, PI + .15, TAU - .15, koz, 2.7); }
      else if (k === 'sik') cizgi(koz, 2.6, px - s * -3.6 * e, py - 3.4, px - s * 3 * e, py, px - s * -3.6 * e, py + 3.4);
      // kaş
      pr(a + s * .43, .24); const w = 4.8 * e, m = E.kas, ky = py + by * .4; let d1 = 0, d2 = 0; // d1: dış uç, d2: iç uç
      if (m === 'muzip') { d1 = s > 0 ? -2.6 : .4; d2 = s > 0 ? -3 : .3; } else if (m === 'cat') { d1 = -2.6; d2 = 3.2; } else if (m === 'uz') { d1 = 2.2; d2 = -2.4; } else if (m === 'kalk') { d1 = -2.4; d2 = -3.4;
        } else if (m === 'yok') continue;
      cizgi(hal === 2 ? '#3a1712' : koyu(c.sac, n === 1 ? -.38 : -.15), hal === 2 ? 4 : 2.7, px + s * w, ky + d1, px - s * w * .8, ky + d2);
    }
    pr(a, -.2, 1.02); if (pz > .3 && !E.sis) { g.globalAlpha = .75; ci(px, py, 1.9, hal === 2 ? '#d94a3a' : c.tenG, 1.4); g.globalAlpha = 1; }
    // ağız
    pr(a, -.5); if (pz < .12) return; const e = kis(pz * 1.15, .5, 1), x = min(px, RX * .74 - (1 - e) * 3), y = py, k = E.agiz, q = E.ac;
    if (k === 'gulum') yay(x, y - 3, 5 * e, .35, PI - .35, koz, 2.3);
    else if (k === 'duz') cizgi(koz, 2.3, x - 3.4 * e, y, x + 3.4 * e, y - .3);
    else if (k === 'uzgun') yay(x, y + 3.6, 4.4 * e, PI + .5, TAU - .5, koz, 2.3);
    else if (k === 'dalga') { g.strokeStyle = koz; g.lineWidth = 2.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 6 * e, y); g.quadraticCurveTo(x - 3 * e, y - 3.6, x, y);
      g.quadraticCurveTo(x + 3 * e, y + 3.6, x + 6 * e, y - .6); g.stroke(); }
    else if (k === 'sirit') { g.beginPath(); g.moveTo(x - 6 * e, y - 3); g.quadraticCurveTo(x + 1.5 * e, y - .5, x + 7 * e, y - 4.4); g.quadraticCurveTo(x + 5 * e, y + 4.6, x - 1 * e, y + 3.6);
      g.quadraticCurveTo(x - 5 * e, y + 2.4, x - 6 * e, y - 3); g.closePath(); boya('#fff', koz, 2.2); }
    else if (k === 'ac' || k === 'dil') { const h = (k === 'ac' ? 7.5 : 5.5) * q; g.beginPath(); g.moveTo(x - 6.4 * e, y - 3.4); g.quadraticCurveTo(x, y - 1.6, x + 6.4 * e, y - 3.4);
      g.bezierCurveTo(x + 6.6 * e, y - 3.4 + h * 1.35, x - 6.6 * e, y - 3.4 + h * 1.35, x - 6.4 * e, y - 3.4); g.closePath(); boya('#7a1f3d', koz, 2.2); if (k === 'dil') { rr(x - 1 * e, y - 1, 6 * e, 8, 3, '#ff7a90', koz, 1.6);
      } else ci(x, y + h * .45, 3.4 * e, '#ff7a90', 2); }
    else if (k === 'o') { ci(x, y, 3.4 * e, '#7a1f3d', 4.2 * q, 0, koz, 2.2); }
    else if (k === 'agla') { const h = 6.6 * q; g.beginPath(); g.moveTo(x - 6.5 * e, y + h * .7); g.bezierCurveTo(x - 7 * e, y - h * 1.1, x + 7 * e, y - h * 1.1, x + 6.5 * e, y + h * .7);
      g.quadraticCurveTo(x, y + h * .35, x - 6.5 * e, y + h * .7); g.closePath(); boya('#7a1f3d', koz, 2.2); ci(x, y + h * .25, 3 * e, '#ff7a90', 1.8); }
    else if (k === 'bagir') { const h = 8 * q; g.beginPath(); g.moveTo(x - 6 * e, y - 5); g.quadraticCurveTo(x, y - 7.4, x + 6 * e, y - 5); g.lineTo(x + 7.4 * e, y - 5 + h);
      g.quadraticCurveTo(x, y - 1.6 + h, x - 7.4 * e, y - 5 + h); g.closePath(); boya('#7a1f3d', koz, 2.2); cok('#fff', 0, 0, x - 5 * e, y - 4.6, x + 5 * e, y - 4.6, x + 4.4 * e, y - 2.2, x - 4.4 * e, y - 2.2);
      ci(x, y - 4 + h * .8, 3.6 * e, '#ff7a90', 1.8); }
    else if (k === 'sis') cizgi(koz, 2.3, x - 4 * e, y - .5, x - .5, y + .4, x + 3 * e, y - 1.4);
  }

  // ───────── 8. karakter hareketi ─────────
  const yeniAnim = () => ({ var: false, x: 0, y: 0, yaw: 0, yv: 0, ph: 0, v: 0, sq: 0, sqv: 0, sal: 0, salV: 0, don: 0, calm: 0, held: 0, stun: 0, lunge: 0, cd: 0, rage: 0, slip: 0, at: 0, utan: 0, iska: false, yatak: 0, pop: 0, kay: 0, sabun: 0, tozT: 0, izT: 0, iz: new Float32Array(8) });
  const AN = Array.from({ length: 6 }, yeniAnim); // 0-4 çocuk karakteri, 5 doktor
  // Toz ve damla havuzu: her karede yeni nesne üretmemek için sabit dizi
  const TZ = new Float32Array(56 * 7); let tzi = 0;
  const toz = (x, y, vx, vy, om, b, damla) => { const i = tzi * 7; tzi = (tzi + 1) % 56; TZ[i] = x; TZ[i + 1] = y; TZ[i + 2] = vx; TZ[i + 3] = vy; TZ[i + 4] = TZ[i + 5] = om; TZ[i + 6] = damla ? -b : b; };
  function tozCiz(dt) { // artı boy: toz bulutu, eksi boy: su damlası
    for (let i = 0; i < TZ.length; i += 7) {
      if (TZ[i + 4] <= 0) continue; TZ[i + 4] -= dt; const t = TZ[i + 4] / TZ[i + 5], b = TZ[i + 6]; if (t <= 0) continue; TZ[i] += TZ[i + 2] * dt; TZ[i + 1] += TZ[i + 3] * dt;
      if (b > 0) { g.globalAlpha = t * .6; ci(TZ[i], TZ[i + 1], b * (1.5 - t * .6), '#fffaf0'); } else { TZ[i + 3] += 420 * dt; g.globalAlpha = min(1, t * 2); ci(TZ[i], TZ[i + 1], -b * .8, '#9be4ff', -b); }
    } g.globalAlpha = 1;
  }
  const yatakta = o => { const h = HOMES[o.i]; return !!h && !(o.zip > 0) && abs(o.x - h.x) + abs(o.y - h.y) < 15; };
  function guncelle(a, o, dt, n, S) { // iki kare arasındaki farktan yumuşak hareket üretir
    const dx = o.x - a.x, dy = o.y - a.y, yol = Math.hypot(dx, dy), hedef = Math.atan2(o.fx, o.fy), doc = n === 5; a.x = o.x; a.y = o.y;
    if (!a.var || yol > 130) { a.var = true; a.yaw = hedef; a.yv = a.sq = a.sqv = 0; a.v = o.v || 0; a.iz.fill(NaN); a.at = 0; a.yatak = !doc && o.calm > 0 && yatakta(o) ? 1 : 0; a.calm = o.calm || 0; }
    a.v += ((o.v || 0) - a.v) * min(1, dt * 16);
    const fark = sar(hedef - a.yaw); a.don -= dt;
    if (abs(fark) > 2 && a.v > .55 && a.don <= 0 && dt > 0 && !still) { a.don = .2; a.sqv -= 3.2;
      for (let i = 0; i < 3; i++) toz(o.x + zar(T + i) * 16 - 8, o.y + 8, -o.fx * 50 + (zar(T * 3 + i) - .5) * 50, -o.fy * 30 - 14, .4, 5); } // ani dönüşte ayak frenler
    a.yv += (fark * 260 - a.yv * 24) * dt; a.yaw = sar(a.yaw + a.yv * dt);
    a.ph = (a.ph + a.v * (8 + min(yol / (dt || 1), 560) / (doc ? 30 : 24)) * dt) % (TAU * 64);
    a.sqv += (-a.sq * 300 - a.sqv * 16) * dt; a.sq = kis(a.sq + a.sqv * dt, -.28, .28);
    a.salV += ((-o.fx * a.v * .7 - a.sal) * 120 - a.salV * 9) * dt; a.sal += a.salV * dt; // saçın gecikmeli salınımı
    // durum geçişleri
    const st = o.stun || 0, lu = o.lungeT || 0, ra = o.rage || 0, cd = o.throwCd || 0, he = o.held || 0, ca = o.calm || 0, sl = o.slipT || 0;
    if (lu > 0 && a.lunge <= 0) { a.sqv += 3; if (!still) for (let i = 0; i < 4; i++) toz(o.x, o.y + 8, -o.fx * 60 + (i - 1.5) * 26, -o.fy * 40 - 12, .4, 6); }
    if (st > .15 && a.stun <= .15) { a.iska = doc && (a.lunge > 0 || a.slip > 0 || lu > 0); a.sqv -= a.iska ? 1 : 4;
      if (a.iska && !still) for (let i = 0; i < 7; i++) toz(o.x + o.fx * 26, o.y + 6 + o.fy * 14, cos(i * .9) * 80, sin(i * .9) * 34 - 10, .5, 7); }
    if (cd > a.cd + .5 && !doc) a.at = .42; if (he && !a.held) a.sqv -= 4.5; if (!ra && a.rage > 0) a.utan = 2.6; if (sl > 0 && a.slip <= 0) a.sqv += 4;
    let kx = 0; if (he) { const u = o.x - S.doc.x; kx = max(0, 56 - abs(u)) * (u < 0 ? -1 : 1); } a.kay += (kx - a.kay) * min(1, dt * 14); // tutulan çocuk doktorun içine girmesin
    a.at -= dt; a.utan -= dt; a.stun = st; a.lunge = lu > 0 ? .12 : a.lunge - dt; a.cd = cd; a.rage = ra; a.held = he; a.slip = sl > 0 ? .12 : a.slip - dt;
    // sabunlu yerde ayaklar kayar
    let sb = 0; if (S.traps) for (const q of S.traps) if (q.kind === 'sabun' && !(q.arm > 0) && Math.hypot(q.x - o.x, q.y - o.y) < 42) sb = 1; a.sabun += (sb - a.sabun) * min(1, dt * 12);
    // yatağa girme ve fırlayıp kalkma
    if (!doc) { if (ca > 0 && yatakta(o)) a.yatak = min(1, a.yatak + dt * 3.4); else { if (a.yatak > .6 && ca <= 0) { a.pop = .42; a.sqv += 4; } a.yatak = 0; } a.pop -= dt; } a.calm = ca;
    // koşarken ayak tozu, hızlanınca arkada iz
    a.tozT -= dt; if (!still && a.v > .7 && yol > dt * 60 && a.tozT <= 0) { a.tozT = o.dashT > 0 || ra > 0 || o.tea > 0 || o.zip > 0 ? .05 : .16; toz(o.x - o.fx * 12, o.y + 8, -o.fx * 22, -o.fy * 16 - 14, .36, doc ? 4.4 : 3.6); }
    a.izT -= dt; if (a.izT <= 0) { a.izT = .035; const z = a.iz; for (let i = 7; i > 1; i--) z[i] = z[i - 2]; z[0] = o.x; z[1] = o.y; }
  }

  // P: iskeletin o anki duruşu. Ayaklar kökten, eller omuzdan ölçülür
  const P = { oy: 0, sx: 1, sy: 1, rot: 0, hip: 0, tx: 0, ty: -1, hy: 0, hr: 0, f0x: 0, f0y: 0, f1x: 0, f1y: 0, e0x: 0, e0y: 0, e1x: 0, e1y: 0, on: 0, yaw: 0, tutX: NaN, tutY: 0, tutEl: 0, etek: 0 };
  const eller = (x0, y0, x1, y1) => { P.e0x = x0; P.e0y = y0; P.e1x = x1; P.e1y = y1; }, ayaklar = (x0, y0, x1, y1) => { P.f0x = x0; P.f0y = y0; P.f1x = x1; P.f1y = y1; };
  const egil = (f, dx, dy) => { P.tx = sin(f) * dx; P.ty = -cos(f) + sin(f) * dy * .55; if (P.ty > -.3 && abs(P.tx) < .5) P.ty = -.3; };
  const ifade = (goz, agiz, kas) => { E.goz = goz; E.agiz = agiz; E.kas = kas; }, yon = (y, m) => kis(y, -m, m);

  function durus(n, a, o, S) {
    const doc = n === 5, v = a.v, yaw = a.yaw, fx = sin(yaw), fy = cos(yaw), yx = cos(yaw), yy = -sin(yaw) * .35, w = doc ? 16 : 14.5, s = sin(a.ph), c = cos(a.ph), ki = n * 1.7, me = still ? .35 : 1;
    const kayik = 1 + a.sabun * .9, adim = (doc ? 14 : 11) * v * kayik, ay = doc ? 6 : 5.5, kal = (doc ? 9 : 8) * v;
    P.oy = -abs(s) * 4.5 * v * me; P.rot = a.sabun * v * (still ? 0 : sin(T * 15) * .16); P.hip = doc ? 19 : 12; P.hy = P.hr = 0; P.on = 0; P.yaw = yaw; P.tutX = NaN; P.etek = 1;
    const es = a.sq + (abs(s) - .5) * .09 * v * me + (still ? 0 : sin(T * 2.6 + ki) * .018 * (1 - v)); P.sy = 1 + es; P.sx = 1 - es * .8; // esneme-basılma ve nefes
    ayaklar(yx * ay + fx * c * adim, yy * ay + fy * c * adim * .55 - max(0, -s) * kal, -yx * ay - fx * c * adim, -yy * ay - fy * c * adim * .55 - max(0, s) * kal);
    egil(.24 * v, fx, fy);
    eller(yx * w - fx * c * 10 * v, 14 - v * 5 - fy * c * 6 * v - abs(c) * 2 * v, -yx * w + fx * c * 10 * v, 14 - v * 5 + fy * c * 6 * v - abs(c) * 2 * v);
    if (a.sabun > .4 && v > .3) eller(19, -6 + s * 6, -19, -6 - s * 6);
    const kp = (T + ki * 1.3) % 3.4; E.kirp = kp < .14 ? abs(kp - .07) / .07 : 1; E.bx = E.by = 0; E.kizar = 0; E.sis = 0; E.ac = 1; // göz kırpma
    doc ? doktorDurus(a, o, v, fx, fy, yx, w, s, c) : cocukDurus(n, a, o, S, v, fx, fy, yx, w, s, c);
  }
  // oyuncak arabanın üstünde kayma: tek ayak havada, kollar çırpınır
  function kayDurus(fx, fy) { const d = fx < -.2 ? -1 : 1, z = still ? 0 : sin(T * 24); P.rot = -d * .3 + z * .07; P.oy = -14; ayaklar(d * -2, -16, d * 19, -20 + z * 4); eller(28, -10 + z * 9, -28, -10 - z * 9); P.yaw = d * .6;
    ifade('genis', 'bagir', 'kalk'); }

  function cocukDurus(n, a, o, S, v, fx, fy, yx, w, s, c) {
    const d = S.doc, ddx = d.x - o.x, dd = Math.hypot(ddx, d.y - o.y), t = T + n * 2.1; ifade('acik', 'sirit', 'muzip');
    if (o.slipT > 0) return kayDurus(fx, fy);
    if (o.zip > 0) { P.oy = -16 * sin(kis(1 - o.zip / .45, 0, 1) * PI); egil(.9, fx, fy); ayaklar(-fx * 17 + yx * 4, -8, -fx * 14 - yx * 4, -4); eller(fx * 26 + yx * 24, -10, fx * 26 - yx * 24, -10); ifade('mutlu', 'ac', 'kalk');
      return; } // yatağa uçuş
    if (o.held) { // elinden tutulmuş, kıpır kıpır
      const q = o.wrig || 0, z = still ? 0 : sin(T * (7 + q * 20)), kac = ddx < 0 ? 1 : -1; P.yaw = kac * (.55 + z * .12); egil(.2 + q * .3 + z * .06, kac, 0); P.hr = z * .05 * (1 + q * 2); P.oy = 0;
      ayaklar(kac * 11 + z * (2 + q * 9), -max(0, z) * (3 + q * 9), kac * -2 - z * (2 + q * 9), -max(0, -z) * (3 + q * 9));
      eller(kac * 15 + z * 3, 6 - q * 14 + z * 5, -kac * 14, 4); if (kac < 0) eller(-kac * 14, 4, kac * 15 + z * 3, 6 - q * 14 + z * 5);
      P.tutX = ara(o.x + a.kay, d.x, .5); P.tutY = ara(o.y, d.y, .5) - 24; P.tutEl = kac > 0 ? 1 : 0;
      if (q > .3) ifade('sik', 'dalga', 'cat'); else ifade('acik', o.cry > 0 ? 'uzgun' : 'duz', 'uz'); E.bx = -.7; E.by = -.6; return;
    }
    if (o.stun > .15) { const z = still ? 0 : sin(T * 13); P.hr = z * .14; P.rot = z * .05; egil(.18, -fx, -fy); eller(w + 2, -2 + z * 4, -w - 2, -2 - z * 4); ifade('sik', 'dalga', 'uz'); return; }
    if (o.calm > 0) { // yatağa dönüş: uykulu; azar işittiyse elleri başında
      if (o.scared) { eller(20, -14 + s * 2, -20, -14 - s * 2); P.on = 1; ifade('sik', 'dalga', 'uz'); }
      else { egil(.12, fx, fy); P.hr = (still ? 0 : sin(T * 4)) * .07; eller(yx * 5 + fx * 10, 8, -yx * 5 + fx * 10, 8); ifade('kapali', (t % 2.4) < .9 ? 'o' : 'gulum', 'yok'); E.ac = .8; } return;
    }
    if (o.cry > 0) { const z = still ? 0 : sin(T * 11); eller(27, -17 + z * 5, -27, -17 - z * 5); P.hy = z * 1.2; P.hr = z * .05; P.yaw = yon(a.yaw, .7); ifade('yas', 'agla', 'uz'); E.ac = .95 + z * .22; return; }
    const sakli = o.med === 2; if (sakli) { E.sis = 1; ifade('acik', 'sis', 'kalk'); if (!still) E.bx = sin(T * 2.4); }
    if (o.actT > 0) { const z = still ? 0 : sin(T * 17); egil(.22, fx, fy); eller(yx * 9 + fx * 13, 4 + z * 5, -yx * 9 + fx * 13, 4 - z * 5); if (!sakli) ifade('acik', 'dil', 'cat'); return; }
    if (a.at > 0) { // atış: kol geriden öne savrulur
      const p = 1 - a.at / .42, k = p < .22 ? -yumusa(p / .22) : p < .45 ? ara(-1, 1, yumusa((p - .22) / .23)) : 1 - (p - .45) * .9, dy = fy * .6; egil(.3 * k, fx, fy);
        eller(yx * 14 - fx * 9, 7, -yx * (k < 0 ? 26 : 20) + fx * 24 * k, k < 0 ? -20 : ara(-24, -1 + dy * 15, k)); P.on = k > .2 && fy > -.2 ? 1 : 0; if (!sakli) ifade('acik', 'ac', 'cat'); return;
    }
    if (o.dodgeT > 0) { P.oy = -11; eller(19, -8, -19, -8); ayaklar(11, -4, -11, -4); if (!sakli) ifade('mutlu', 'ac', 'kalk'); return; }
    if (o.dashT > 0) { egil(.55, fx, fy); eller(yx * 13 - fx * 16, 3 - fy * 7, -yx * 13 - fx * 16, 3 - fy * 7); if (!sakli) ifade('acik', 'ac', 'kalk'); return; }
    if (v > .35) {
      if (o.tired > 0) { egil(.34, fx, fy); P.hy = 2; eller(yx * 15, 15, -yx * 15, 15); if (!sakli) ifade('kapali', 'ac', 'uz'); E.ac = .7 + abs(s) * .3; return; }
      if (d.rage > 0 ? dd < 420 : dd < 190) { const u = 27 - abs(fx) * 4; eller(u, -17 + c * 6, -u, -17 - c * 6); if (!sakli) d.rage > 0 ? ifade('genis', 'bagir', 'uz') : ifade('mutlu', 'ac', 'kalk');
        } // kovalanırken kollar havada
      else if (!sakli) ifade('acik', n % 2 ? 'ac' : 'sirit', 'muzip'); return;
    }
    if (o.tired > 0) { P.hy = 2; E.ac = .8; if (!sakli) ifade('kapali', 'ac', 'uz'); return; }
    if (still) return; const bos = (T * .37 + n * .61) % 1, z = bos < .45 ? sin(bos / .45 * PI) : 0; // boşta: her çocuğun kendi kıpırtısı
    if (n === 0) { P.oy = -abs(sin(T * 9)) * 5 * z; eller(15, 8 - z * 4, -15, 8 - z * 4); } // yerinde zıplar
    else if (n === 1) { P.rot = sin(T * 2.2) * .05; eller(9, 12, -9, 12); E.by = -z * .6; if (!sakli) E.agiz = 'gulum'; } // iki yana salınır
    else if (n === 2) { E.bx = sin(T * 1.9) > .2 ? 1 : -1; P.yaw = a.yaw + E.bx * .3; } // etrafı kollar
    else if (n === 3) { P.f0y -= max(0, sin(T * 12)) * 4 * z; eller(12, 7, -12, 7); if (!sakli) E.kas = 'cat'; } // ayağını yere vurur
    else { egil(.14 * z, fx, fy); P.hr = sin(T * 3) * .08 * z; eller(8, 4, -8, 4); if (!sakli) E.agiz = 'gulum'; } // plan kurar
  }

  function doktorDurus(a, o, v, fx, fy, yx, w, s, c) {
    const kizgin = o.rage > 0, gergin = !kizgin && o.nerve > 55, z = still ? 0 : sin(T * 24); ifade('yorgun', 'duz', gergin ? 'cat' : 'uz');
    if (v > .3) { E.bx = .4; E.by = .2; E.agiz = gergin ? 'dalga' : 'duz'; }
    if (o.slipT > 0) return kayDurus(fx, fy);
    if (o.lungeT > 0) { // uzun atlayış: kollar ileri, bacaklar geride
      const p = kis(1 - o.lungeT / .3, 0, 1); P.oy = -13 * sin(p * PI); egil(1.12, fx, fy); P.hip = 17; ayaklar(-fx * 25 + yx * 4, -10 - fy * 9, -fx * 20 - yx * 4, -4 - fy * 9);
        eller(fx * 40 + yx * 27, 7 + fy * 11, fx * 37 - yx * 27, 11 + fy * 11); P.hr = fx * .18; P.etek = 2; ifade('genis', kizgin ? 'bagir' : 'ac', kizgin ? 'cat' : 'kalk'); return;
    }
    if (o.stun > 0 && a.iska) { // karın üstü iniş, sonra doğrulma
      const k = kis(o.stun / .16, 0, 1), cx = abs(fx) < .35 ? (fx < 0 ? -.55 : .55) : fx; egil(1.42 * k, cx, fy); P.hip = ara(17, 12, k); P.oy = 0;
        ayaklar(-cx * 19 * k + 6 * (1 - k), -(6 + z * 3) * k, -cx * 23 * k - 6 * (1 - k), -(2 - z * 3) * k); eller(cx * 20 * k + 12 * (1 - k), 10 + fy * 8, cx * 12 * k - 12 * (1 - k), 14 + fy * 5); P.hr = cx * .3 * k; P.etek = 2;
        ifade('sik', 'dalga', 'uz'); return;
    }
    if (o.stun > .1) { const q = still ? 0 : sin(T * 13); P.rot = q * .06; P.hr = q * .13; egil(.16, -fx, -fy); eller(w + 3, q * 4, -w - 3, -q * 4); ifade('sik', 'o', 'uz'); return; }
    const h = o.pick ? o.pick.k : o.ch ? o.ch.k : null;
    if (h) { // çocuğun elini tutup konuşur
      const kx = h.x < o.x ? -1 : 1, el = o.ch ? -2 + z * 2 : 13; P.yaw = kx * .6; egil(.2, kx, .2); ayaklar(7, 0, -7, 0); if (kx > 0) eller(14, 4, -15, el); else eller(15, el, -14, 4);
        P.tutX = ara(o.x, h.x + (AN[h.i] ? AN[h.i].kay : 0), .5); P.tutY = ara(o.y, h.y, .5) - 24; P.tutEl = kx > 0 ? 0 : 1;
      ifade('yorgun', o.ch && !still && sin(T * 15) > 0 ? 'o' : 'gulum', 'kalk'); E.ac = .7; E.by = .5; E.bx = .5; return;
    }
    if (kizgin) { egil(.34 * v + .1, fx, fy); P.hr = z * .02; if (v < .3) eller(18, 3 + z, -18, 3 - z); else eller(yx * 17 - fx * c * 14, -fy * c * 7, -yx * 17 + fx * c * 14, fy * c * 7); P.sx *= 1.05; P.sy *= 1.04;
      ifade('ofke', 'bagir', 'cat'); E.ac = .85 + (still ? 0 : sin(T * 21) * .2); E.bx = .4; return; }
    if (a.utan > 0) { const q = min(1, a.utan * 2); egil(.12, 0, 1); P.hy = 3 * q; eller(19, -9, -19, -9); P.on = 1; P.yaw = yon(a.yaw, .5); E.kizar = 1; ifade('yorgun', 'duz', 'uz'); E.by = .9; return; }
    if (o.actT > 0) { const q = still ? 0 : sin(T * 18); egil(.24, fx, fy); eller(yx * 9 + fx * 15, 5 + q * 5, -yx * 9 + fx * 15, 5 - q * 5); E.kas = 'cat'; }
    if (o.tray) { P.e0x = 27; P.e0y = 9; E.agiz = 'gulum'; }
    if (o.tea > 0) { P.e1x = -25; P.e1y = 9; ifade('acik', 'ac', 'kalk'); E.ac = .8; }
    if (v < .2 && !o.tray && !(o.tea > 0) && !(o.actT > 0) && !still) { const q = (T % 7.5) / 1.8; if (q < 1) { const k = sin(q * PI); P.hy = -2 * k; P.hr = -.06 * k; P.e1x = ara(-16, -3, k); P.e1y = ara(14, -3, k); P.on = 1;
      ifade('kapali', 'o', 'kalk'); E.ac = .5 + k * 1.1; } } // esneme
  }

  // --- iskeleti çiz ---
  const uzuv = (x1, y1, x2, y2, b, w, c) => { // iki katlı çizgi: altta koyu kontur, üstte renk; b: dirsek/diz bükümü
    g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo((x1 + x2) / 2 + b, (y1 + y2) / 2 + abs(b) * .5, x2, y2); g.strokeStyle = INK; g.lineWidth = w + 5; g.stroke(); g.strokeStyle = c; g.lineWidth = w;
      g.stroke();
  };
  const bak = (s, ay) => { if (ay < 0) { g.scale(-1, 1); bas(s); g.scale(-1, 1); } else bas(s); };
  const K = { nx: 0, e0x: 0, e0y: 0, e1x: 0, e1y: 0, sx: 0, sy: 0, w: 0 }; // kolların ortak ölçüleri
  function kol(q, n, hal) { const c = KISI[n], doc = n === 5, x1 = K.nx + (q ? -K.sx : K.sx), y1 = K.sy + (q ? K.w : -K.w), x2 = q ? K.e1x : K.e0x, y2 = q ? K.e1y : K.e0y;
    uzuv(x1, y1, x2, y2, (x2 > K.nx ? 2.5 : -2.5) * (y2 > y1 ? 1 : .2), doc ? 8 : 7.4, c.pj); ci(x2, y2, 4.7, hal === 2 ? '#ff7a5c' : c.ten, undefined, 0, INK, 2.4); }
  function iskelet(n, a, hal, o, kx) { // kök: ayak ucu
    const c = KISI[n], doc = n === 5, B = doc ? 27 : 21, yaw = P.yaw, ay = yaw < 0 ? -1 : 1, i = min(8, Math.round(abs(yaw) / ACI)), yx = cos(yaw), ys = sin(yaw);
    g.save(); g.translate(o.x + kx, o.y + 9); if (P.rot) { g.translate(0, -26); g.rotate(P.rot); g.translate(0, 26); } g.scale(P.sx, P.sy);
    const hy = -P.hip + P.oy, nx = P.tx * B, ny = hy + P.ty * B, once = P.f0y <= P.f1y; // kalça ve boyun
    if (o.slipT > 0) arabaCiz(0, 2, ys < 0 ? -1 : 1, 1.3);
    for (let q = 0; q < 2; q++) { const sol = (q === 0) === once, x = sol ? P.f0x : P.f1x, y = sol ? P.f0y : P.f1y; uzuv((sol ? yx : -yx) * (doc ? 5 : 4.6), hy - 1, x, y - 4, ys * 2.5 * a.v, doc ? 8 : 7.6, doc ? '#36ab9f' : c.pj);
      ci(x + ys * 2.6, y - 1.6, doc ? 7 : 6.4, doc ? '#ff8f6b' : c.ter, 4.4, 0, INK, 2.5); }
    K.nx = nx; K.sx = yx * (doc ? 11.5 : 9.5); K.sy = ny + 6; K.w = ys * 1.5; K.e0x = nx + P.e0x; K.e0y = ny + 3 + P.e0y; K.e1x = nx + P.e1x; K.e1y = ny + 3 + P.e1y;
    if (P.tutX === P.tutX) { const tx = (P.tutX - o.x - kx) / P.sx, ty = (P.tutY - o.y - 9) / P.sy; if (P.tutEl) { K.e1x = tx; K.e1y = ty; } else { K.e0x = tx; K.e0y = ty; } }
    const sirt = yx < -.5 && P.on, a0 = ys > .35 && !P.on || sirt, a1 = ys < -.35 && !P.on || sirt; if (a0) kol(0, n, hal); if (a1) kol(1, n, hal); // arkada kalan kol önce
    if (doc) etek(yaw, a, hy);
    g.save(); g.translate(nx, ny); g.rotate(Math.atan2(P.tx, -P.ty)); g.scale(1, kis(Math.hypot(P.tx, P.ty), .5, 1)); bak(govde(n, i), ay); g.restore();
    if (!P.on) { if (!a0) kol(0, n, hal); if (!a1) kol(1, n, hal); }
    g.save(); g.translate(nx + P.tx * 15, ny + P.ty * 15 - 1.5 + P.hy); g.rotate(P.hr + P.tx * .18);
    if (n === 1) for (let on = 0; on < 2; on++) { if (on) bak(kafa(n, i, hal), ay); for (let q = -1; q < 2; q += 2) { pr(yaw + q * 1.62, .02, 1.12); if (pz > -.05 === !!on) { g.save(); g.translate(px, py - 3);
      g.rotate(a.sal * .9 - q * yx * .32 + (still ? 0 : sin(a.ph * 2 + q) * .13 * a.v)); bas(orgu()); g.restore(); } } }
    else bak(kafa(n, i, hal), ay);
    if (ay < 0) { g.scale(-1, 1); } yuz(n, i * ACI, hal); g.restore();
    if (P.on && !sirt) { kol(0, n, hal); kol(1, n, hal); }
    if (doc) { if (o.tray) tepsi(K.e0x, K.e0y); if (o.tea > 0 && !(o.lungeT > 0)) cayBardak(K.e1x, K.e1y - 4, 1.25); }
    g.restore();
  }
  function etek(yaw, a, hy) { // önlüğün uçuşan etekleri
    const f = cos(yaw), y0 = hy - 7, y1 = hy + 11 - (P.etek - 1) * 5, u = P.etek > 1 ? 1 : a.v, sav = -sin(yaw) * u * 9 - P.tx * (P.etek > 1 ? 18 : 2), dal = still ? 0 : sin(a.ph * 2) * 2.4 * u, W = 14.5 * (1 - .15 * abs(sin(yaw))), H = W + 3 + u * 2;
    if (f > -.2) { const m = sin(yaw) * W * .8, ac = (3 + u * 3) * max(.25, f); cok('#fff', INK, 2.5, -W, y0, m - 1, y0, m - ac + sav * .7, y1 - 1 + dal * .5, -H + sav, y1 + dal);
      cok('#fff', INK, 2.5, m + 1, y0, W, y0, H + sav, y1 - dal, m + ac + sav * .7, y1 - 1 - dal * .5); }
    else cok('#fff', INK, 2.5, -W, y0, W, y0, H + sav, y1 - dal, 1 + sav, y1 - 1, sav, y1 - 6, -1 + sav, y1 - 1, -H + sav, y1 + dal);
  }
  function tepsi(x, y) { ci(x, y - 5, 19, '#cfd6ea', 5.4, 0, INK, 2.4); ci(x, y - 6, 14, '#eef1fa', 3.4); for (let i = 0; i < 3; i++) rr(x - 13 + i * 9.5, y - 16, 7, 9.5, 2, i === 1 ? '#fff' : i ? '#ffc83d' : '#ff82b0', INK, 2); }
  function cayBardak(x, y, z) { // ince belli
    g.save(); g.translate(x, y); g.scale(z, z); ci(0, 5.5, 8, '#fff', 2.8, 0, INK, 2); g.beginPath(); g.moveTo(-5, -10); g.quadraticCurveTo(-5, -5, -2.8, -2.5); g.quadraticCurveTo(-5.5, 1, -4, 5); g.lineTo(4, 5);
      g.quadraticCurveTo(5.5, 1, 2.8, -2.5); g.quadraticCurveTo(5, -5, 5, -10); g.closePath(); boya('#d2441c', INK, 2); g.fillStyle = '#ffe9d9'; g.fillRect(-4, -9.5, 8, 2.6); g.restore();
  }
  function arabaCiz(x, y, yo, z) { g.save(); g.translate(x, y); g.scale(yo * z, z); bas(bul('araba', () => sprite(-24, -26, 48, 34, QK, () => { // oyuncak araba
    cok('#ff5c5c', 0, 0, -17, -3, -17, -10, -10, -11, -6, -18, 6, -18, 11, -11, 17, -9, 18, -3); cok('#c9f0ff', 0, 0, -7, -11, -4, -16, 0, -16, 0, -11); cok('#c9f0ff', 0, 0, 2.5, -11, 2.5, -16, 5, -16, 8, -11);
      cizgi('#ffd43d', 3, -16, -6, 17, -6); for (const q of [-9, 10]) { ci(q, -2, 5, INK); ci(q, -2, 2.3, '#ffd43d'); } }, 2.2))); g.restore(); }

  const golge = (x, y, r) => ci(x, y + 9, r, '#1a0c2e59', r * .42);
  function kisi(o, n, S) { // ayakta duran çocuk ya da doktor
    const a = AN[n], doc = n === 5, hal = doc ? (o.rage > 0 ? 2 : o.nerve > 55 ? 1 : 0) : 0, d = S.doc;
    if (!still && a.v > .4 && (o.dashT > 0 || o.zip > 0 || (doc && (o.rage > 0 || o.tea > 0 || o.lungeT > 0)))) hayalet(n, a, hal);
    durus(n, a, o, S); let y0 = 0; if (a.pop > 0) { y0 = -sin((1 - a.pop / .42) * PI) * 34; P.oy = 0; eller(28, -14, -28, -14); ayaklar(8, -4, -8, -4); P.on = 0; ifade('mutlu', 'ac', 'kalk'); } // yataktan fırlama
    if (y0) { g.save(); g.translate(0, y0); } iskelet(n, a, hal, o, a.kay); if (y0) g.restore(); ustEfekt(o, n, a, hal);
  }
  function hayalet(n, a, hal) { // hızlı koşunun ardında kalan soluk izler
    const i = min(8, Math.round(abs(a.yaw) / ACI)), ay = a.yaw < 0 ? -1 : 1, B = n === 5 ? 46 : 33, s = kafa(n, i, hal), b = govde(n, i);
    for (let j = 3; j > 0; j--) { const x = a.iz[j * 2], y = a.iz[j * 2 + 1]; if (x !== x || Math.hypot(x - a.x, y - a.y) < 8) continue; g.globalAlpha = .34 - j * .08; g.save(); g.translate(x, y + 9 - B); bak(b, ay);
      g.translate(0, -15); bak(s, ay); g.restore(); } g.globalAlpha = 1;
  }
  const damla = (x, y, r) => { g.beginPath(); g.moveTo(x, y - r * 1.7); g.quadraticCurveTo(x + r * 1.3, y, x, y + r); g.quadraticCurveTo(x - r * 1.3, y, x, y - r * 1.7); boya('#9be4ff', INK, 1.6); };
  function ustEfekt(o, n, a, hal) { // baş çevresindeki yıldız, buhar, ter, gözyaşı
    const doc = n === 5, x = o.x + a.kay, y = o.y - (doc ? 58 : 44), ti = still ? .4 : T;
    if (o.stun > .15 && !o.held) { const bx = doc && a.iska ? x + o.fx * 40 : x, by = doc && a.iska ? o.y - 34 : y - 24; for (let i = 0; i < 3; i++) { const q = ti * 5 + i * TAU / 3;
      yildiz(bx + cos(q) * 25, by + sin(q) * 8, 6.5, '#ffd43d', INK, 2); } }
    if (o.cry > 0 && !o.held && !(o.calm > 0)) { // çizgi film usulü gözyaşı fıskiyesi
      g.lineCap = 'round'; for (let k = 0; k < 2; k++) { g.beginPath(); for (let s = -1; s < 2; s += 2) { const u = 26 + sin(ti * 13 + s) * 4; g.moveTo(x + s * 13, y + 2);
        g.quadraticCurveTo(x + s * (18 + u * .4), y - 24, x + s * (16 + u), y + 26); } g.strokeStyle = k ? '#9be4ff' : INK; g.lineWidth = k ? 4 : 8; g.stroke(); }
      for (let s = -1; s < 2; s += 2) for (let i = 0; i < 2; i++) { const t = (ti * 2.1 + i * .5) % 1; ci(x + s * (22 + t * 26), y - 10 - sin(t * PI) * 16 + t * t * 44, 3.4, '#cdf2ff'); }
    }
    if (o.tired > 0 && !(o.dashT > 0) && !(o.calm > 0)) { for (let s = -1; s < 2; s += 2) { const t = (ti * 1.8 + (s + 1) * .25) % 1; g.globalAlpha = 1 - t; damla(x + s * (24 + t * 12), y - 10 - sin(t * PI) * 10, 3.6);
      } g.globalAlpha = 1; }
    if (doc && a.utan > 0 && !(o.lungeT > 0)) damla(x + 25, y - 8 + (still ? 0 : sin(T * 5) * 2), 4.4);
    if (hal) { // kulaklardan buhar
      const m = hal === 2 ? 3 : 1; for (let s = -1; s < 2; s += 2) for (let i = 0; i < m; i++) { const t = (ti * (m > 1 ? 1.9 : .9) + i / m) % 1; g.globalAlpha = (1 - t) * .9;
        ci(x + s * (24 + t * 26), y + 2 - t * 16, 4 + t * 7, '#fff'); } g.globalAlpha = 1;
      if (hal === 1) { const k = 1 + (still ? 0 : sin(T * 7) * .15), qx = x + 17, qy = y - 22; for (let i = 0; i < 4; i++) { const q = i * PI / 2 + .78;
        yay(qx + cos(q) * 10.5 * k, qy + sin(q) * 10.5 * k, 6 * k, q + PI - .85, q + PI + .85, '#ff3d50', 3.2); } }
    }
    if (doc && o.tea > 0 && !still) { for (let i = 0; i < 2; i++) { const t = (T * 1.4 + i * .5) % 1; g.globalAlpha = (1 - t) * .7; ci(x - 26 + sin(t * 6 + i) * 3, o.y - 58 - t * 20, 2.5 + t * 3, '#fff'); } g.globalAlpha = 1; }
  }

  // ───────── 9. yatak ve sepet ─────────
  const yorganSp = c => bul('yorgan' + c, () => { const s = sprite(-42, -14, 84, 78, QK, () => yorganCiz(c, -29, 0, 58, 59, 1), 2.6); return s; });
  function yatakCanli(S, o) { // boş, dolu, trambolin ya da yastık numarası
    if (o.c === 5) { if (acik(S, 'yatak')) trambolin(o); return; }
    let k = null; for (const q of S.kids) if (q.i === o.c) k = q; if (!k) return; const a = AN[o.c], cx = o.x + o.w / 2, y = o.y;
    if (a.yatak > 0) {
      const t = a.yatak, h = HOMES[o.c]; bas(hal('yatakAcik', o)); if (t < .55) return; // önce zıplar (kare içinde ayakta çizilir), sonra örtünür
      const p = kis((t - .55) / .45, 0, 1), n = still ? 0 : sin(T * 2.1 + o.c), uyan = k.calm < 1.3, kork = k.scared && k.calm > 5; E.kirp = 1; E.bx = E.by = E.kizar = E.sis = 0; E.ac = .55 + (still ? 0 : n * .25);
      if (kork) ifade('sik', 'dalga', 'uz'); else if (uyan) { ifade('acik', 'sirit', 'muzip'); E.kirp = kis((1.3 - k.calm) * 1.6, .2, 1); if (!still) E.bx = sin(T * 5); } else ifade('kapali', n > 0 ? 'o' : 'gulum', 'yok');
      g.save(); g.translate(cx + (kork && !still ? sin(T * 40) * 1.2 : 0), y + 2 + (1 - p) * -8); g.rotate(uyan || still ? 0 : .07); g.scale(.96, .96); if (o.c === 1) for (const q of [-1, 1]) { g.save(); g.translate(q * 24, 0);
        g.rotate(q * -.75); bas(orgu()); g.restore(); } bas(kafa(o.c, 0, 0)); yuz(o.c, 0, 0); g.restore();
      const by = y + 21 + (1 - yumusa(p)) * 46; g.save(); g.translate(cx, by + 58); g.scale(1 + n * .008, (1 + n * .022) * (.35 + .65 * p)); g.translate(0, -58); bas(yorganSp(o.c)); g.restore();
      for (const q of [-1, 1]) if (p > .8) ci(cx + q * 13, y + 25 - (uyan ? 2 : 0), 4.6, KISI[o.c].ten, 4, 0, INK, 2.2); // yorganı tutan eller
    } else if (k.decoy > 0) { // yastık numarası: yorganın altından gülen yastık çıkar
      const t = 5 - k.decoy, z = still ? 1 : kis(seker(min(1, t * 2.2)), 0, 1.3), w = still ? 0 : sin(T * 9) * max(0, .3 - t * .07); g.globalAlpha = min(1, k.decoy * 2); bas(hal('yatakAcik', o)); g.save(); g.translate(cx, y + 14);
        g.rotate(w); g.scale(1, .5 + z * .5); g.translate(0, -20 * z); yastik(-24, -16, 48, 34, '#fff'); rr(-24, -16, 48, 34, 14, 0, INK, 2.6); cizgi(INK, 3, -10, -6, -10, 0); cizgi(INK, 3, 10, -6, 10, 0);
        yay(0, 3, 8, .2, PI - .2, INK, 2.8); cok('#ff7a90', INK, 2, 1, 11, 8, 9, 6, 17); cizgi(KISI[o.c].sac, 4, -6, -16, -9, -25); cizgi(KISI[o.c].sac, 4, 0, -16, 0, -27); cizgi(KISI[o.c].sac, 4, 6, -16, 9, -25); g.restore();
        g.save(); g.translate(cx, y + 24); bas(yorganSp(o.c)); g.restore(); g.globalAlpha = 1;
    }
  }
  function yatakZ(S) { // uyuyanların üstünden süzülen z harfleri
    for (const k of S.kids) if (k.calm > 1.3 && AN[k.i].yatak > .9 && !k.scared) { const h = FI['bed' + k.i]; for (let i = 0; i < 2; i++) { const t = still ? .3 + i * .3 : (T * .42 + i * .5 + k.i * .2) % 1;
      g.globalAlpha = min(1, t * 5, (1 - t) * 2.2); const z = .6 + t * .55, s = yaziSp('z', 24, '#fff', INK); g.save(); g.translate(h.x + h.w / 2 + 22 + t * 15 + sin(t * 6) * 3, h.y - 14 - t * 30); g.scale(z, z); bas(s);
      g.restore(); } } g.globalAlpha = 1;
  }
  function sepet(o) { // çamaşır sepetine saklanan çocuk: gözler ve saç tutamı onu ele verir
    const w = still ? 0 : sin(T * 26) * (sin(T * 2.2) > .72 ? .07 : 0), c = KISI[o.i], kp = (T % 2.7) < .12 || (T % 4.1) < .1; g.save(); g.translate(o.x, o.y + 10); g.rotate(w);
      bas(bul('sepet' + o.i, () => sprite(-42, -76, 84, 82, QK, () => {
      cok('#ff82b0', 0, 0, -26, -44, -30, -58, -8, -62, 0, -44); ci(12, -52, 17, '#fff', 11); cok('#5fc7ee', 0, 0, 12, -44, 22, -62, 31, -46); for (const q of [-7, 0, 7]) cok(c.sac, 0, 0, q - 6, -52, q * 1.5, -72, q + 6, -52);
      g.beginPath(); g.moveTo(-31, -44); g.lineTo(31, -44); g.lineTo(26, -4); g.quadraticCurveTo(25, 1, 20, 1); g.lineTo(-20, 1); g.quadraticCurveTo(-25, 1, -26, -4); g.closePath(); g.save(); boya('#d99c5c'); g.clip();
        for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { g.fillStyle = (i + j) % 2 ? '#c4834a' : '#e8b273'; g.fillRect(-32 + i * 9.4, -44 + j * 9.4, 8.4, 8.4); } g.globalAlpha = .2; g.fillStyle = INK;
        g.fillRect(12, -50, 30, 60); g.restore(); rr(-34, -50, 68, 12, 6, '#f0c088'); }, 2.6)));
    rr(-19, -34, 38, 16, 8, '#3a1c22'); const bx = still ? 0 : sin(T * 1.6) * 2.2; for (const s of [-1, 1]) { ci(s * 8.5, -26, 6, '#fff', kp ? 1 : 6.4); if (!kp) ci(s * 8.5 + bx, -25.500, 2.8, INK, 3.4); } g.restore();
  }

  // ───────── 10. göstergeler ─────────
  // Yazılar da önbellekte tutulur; web yazı tipi sonradan gelirse yenilenir
  const yaziDepo = new Map(), olcu = tuval(1, 1).getContext('2d'); document.fonts?.addEventListener?.('loadingdone', () => yaziDepo.clear());
  const yaziBul = (ad, uret) => { let s = yaziDepo.get(ad); if (!s) { if (yaziDepo.size > 70) yaziDepo.delete(yaziDepo.keys().next().value); yaziDepo.set(ad, s = uret()); } return s; };
  const en = (s, b) => { olcu.font = `800 ${b}px ${YAZI}`; return olcu.measureText(s).width; };
  const yaziSp = (s, b, c, st) => yaziBul(s + b + c + st, () => { const w = en(s, b) + b * .6; return sprite(-w / 2, -b * .8, w, b * 1.6, max(QK, 2), () => yazi(s, 0, b * .06, b, c, st)); });
  const enAz = n => max(n, min(30, 13 / olcek)); // gerçek ekranda 13 px'in altına inmez
  // isim etiketi: koyu hap, karakter renginde nokta
  function etiket(s, x, y, zemin, nokta) { const b = enAz(21), sp = yaziBul('e' + s + zemin + nokta + b, () => { const t = en(s, b), w = t + 26 + (nokta ? 14 : 0), h = b + 11; return sprite(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, max(QK, 2), () => { rr(-w / 2, -h / 2, w, h, h / 2, zemin, '#fff', 2); if (nokta) ci(-w / 2 + 15, 0, 5.5, nokta, undefined, 0, '#fff', 1.5); yazi(s, nokta ? 8 : 0, 1.5, b, '#fff'); }); });
    bas(sp, kis(x, sp.w / 2 + 34, 1246 - sp.w / 2), max(y, 82)); }
  function halka(x, y, p, c, r = 24) { yay(x, y, r, 0, TAU, INK, 13); yay(x, y, r, 0, TAU, '#ffffff40', 7); if (p > .01) yay(x, y, r, -PI / 2, -PI / 2 + TAU * min(1, p), c, 7); }
  // yer işareti: yanıp sönen halka ve üstte simgeli rozet
  const rozet = (ad, c, iki) => bul('r' + ad + c + iki, () => sprite(-30, -34, 66, 62, QK, () => { g.beginPath(); g.moveTo(-9, 14); g.lineTo(0, 25); g.lineTo(9, 14); g.closePath(); boya(c, INK, 3); rr(-21, -26, 42, 42, 14, c, INK, 3); g.fillStyle = c; g.fillRect(-8, 10, 16, 5); g.globalAlpha = .35; cizgi('#fff', 3, -11, -20, 9, -20); g.globalAlpha = 1; if (ad === '!') { cizgi('#fff', 7, 0, -15, 0, -5); ci(0, 5, 3.8, '#fff'); } else icon(ad, 0, -5, 31, '#fff', 2.7); if (iki) { ci(20, -22, 11, '#fff', undefined, 0, INK, 2.6); yazi('2', 20, -21, 16, INK); } }));
  const yerHalka = c => bul('y' + c, () => sprite(-42, -26, 84, 52, QK, () => { ci(0, 0, 36, c + '33', 20); g.setLineDash([13, 8.700]); ci(0, 0, 36, 0, 20, 0, '#fff', 6.5); ci(0, 0, 36, 0, 20, 0, c, 4); g.setLineDash([]); }));
  function yerIsareti(s, c) { const p = still ? 0 : sin(T * 4.5) * .06; g.save(); g.translate(s.x, s.y + 7); g.scale(1 + p, 1 + p); bas(yerHalka(c)); g.restore(); }
  let BX = 0, BY = 0; // oyuncunun yeri
  function rozetCiz(s, ad, c, iki, dy = 27) { const p = still ? 0 : abs(sin(T * 3.4 + s.x)) * 6; if (abs(s.x - BX) < 52 && abs(s.y - BY - 10) < 56) g.globalAlpha = .3; bas(rozet(ad, c, !!iki), s.x, max(s.y - dy - p, 96));
    g.globalAlpha = 1; } // dibindeyken rozet solar, yüzü kapatmaz
  function isaretler(S, ust) { // ust: rozetler karakterlerin üstünde, halkalar altında
    const d = S.doc, bos = !d.pick && !d.ch && !(d.rage > 0), b = S.human === 'kid' ? S.kids[S.mi || 0] || d : d; BX = b.x; BY = b.y;
    if (S.human === 'doc' && bos) { const k = '#ff4d5e';
      for (const s of S.spots) if (s.on) ust ? rozetCiz(s, s.id, k) : yerIsareti(s, k); if (S.phone.ring > 0) ust ? rozetCiz(PHONE, 'telefon', k) : yerIsareti(PHONE, k);
        if (S.med.on && !d.tray) ust ? rozetCiz(CAB, 'ilac', '#8a63e8') : yerIsareti(CAB, '#8a63e8'); if (S.tea.ready) ust ? rozetCiz(TEA, 'cay', '#e08a1e') : yerIsareti(TEA, '#e08a1e'); }
    if (S.human === 'kid') { const m = S.kids[S.mi || 0]; if (m && (m.calm > 0 || m.held)) return; for (const s of S.spots) if (!s.on && !(s.cd > 0)) { const c = s.two ? '#8a4fe0' : '#f0457f';
      ust ? (s.prog > 0 ? 0 : rozetCiz(s, s.id, c, s.two)) : yerIsareti(s, c); } }
  }
  function balonCiz(bubbles) { // konuşma balonları; büyük harfli bağırış dikenli ve kırmızı
    const b0 = enAz(23); for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i], bag = b.text.length > 3 && b.text === b.text.toLocaleUpperCase('tr'), B = bag ? b0 + 5 : b0, sp = yaziBul('b' + b.text + B, () => { const w = en(b.text, B) + (bag ? 44 : 32), h = B + (bag ? 26 : 18), dis = bag ? 12 : 3; return sprite(-w / 2 - dis, -h / 2 - dis, w + dis * 2, h + dis * 2 + 4, max(QK, 2), () => { if (bag) { const n = Math.round(w / 15), m = n * 2 + 8; g.beginPath(); for (let j = 0; j < m; j++) { const a = j / m * TAU, r = j % 2 ? 1.02 : .86, q = Math.pow(abs(cos(a)), .6) * Math.sign(cos(a)), u = Math.pow(abs(sin(a)), .6) * Math.sign(sin(a)); g.lineTo(q * (w / 2 + 6) * r, u * (h / 2 + 7) * r); } g.closePath(); boya('#ff4d5e', INK, 3); yazi(b.text, 0, 2, B, '#fff', INK); } else { rr(-w / 2, -h / 2 + 4, w, h, 18, '#2a153855'); rr(-w / 2, -h / 2, w, h, 18, '#fffaf0', INK, 3); yazi(b.text, 0, 2, B, INK); } }); });
      let yas = dogum.get(b); if (yas === undefined || yas > T) dogum.set(b, yas = T); const p = still ? 1 : min(1, (T - yas) * 6), z = still ? 1 : seker(p), doc = b.o.nerve !== undefined;
        const x = kis(b.o.x, sp.w / 2 + 34, 1246 - sp.w / 2); let y = max(86, b.o.y - (doc ? 142 : 124) - (b.o.human && b.o.name ? 28 : 0));
      for (let j = 0; j < i; j++) { const o = bubbles[j]; if (o._x !== undefined && abs(o._x - x) < (o._w + sp.w) / 2 && abs(o._y - y) < 38) y = o._y > 120 ? o._y - 40 : o._y + 40; } b._x = x; b._y = y; b._w = sp.w;
      const kx = kis(b.o.x, x - sp.w / 2 + 24, x + sp.w / 2 - 24), al = min(1, b.life * 5); g.globalAlpha = al; g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y);
        if (!bag) cok('#fffaf0', INK, 3, kx - 9, y + sp.h / 2 - 12, kx + 9, y + sp.h / 2 - 12, kx + (b.o.x - kx) * .3, y + sp.h / 2 + 7); bas(sp, x, y);
        if (!bag) cok('#fffaf0', 0, 0, kx - 7.5, y + sp.h / 2 - 14, kx + 7.5, y + sp.h / 2 - 14, kx + (b.o.x - kx) * .25, y + sp.h / 2 + 2); g.restore(); g.globalAlpha = 1;
    }
  }
  const dogum = new WeakMap();
  const patla = s => yaziBul('p' + s, () => { const w = en(s, 36) / 2 + 26; return sprite(-w - 12, -46, w * 2 + 24, 92, max(QK, 2), () => { for (const [k, c] of [[1, '#ff7a3d'], [.8, '#ffd43d']]) { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + .1, r = i % 2 ? .72 : 1; g.lineTo(cos(a) * (w + 6) * r * k, sin(a) * 40 * r * k); } g.closePath(); boya(c, k === 1 ? INK : 0, 3); } g.rotate(-.07); yazi(s, 0, 2, 34, '#fff', INK); }); });
    // çizgi roman patlaması
  function parcaCiz(parts) {
    for (const p of parts) { g.globalAlpha = min(1, p.life * 2.2);
      if (p.text) { if (p.text[0] === '+') bas(yaziSp(p.text, p.s, p.c, INK), p.x, p.y); else { const z = still ? 1 : 1 + max(0, p.life - .5) * .8; g.save(); g.translate(p.x, p.y); g.scale(z, z); bas(patla(p.text)); g.restore();
        } }
      else if (p.kind != null) firlatilan(p, 4); else { const r = p.s, q = (r * 10 | 0) % 3; if (q === 0) { g.fillStyle = p.c; yildizYol(p.x, p.y, r * 1.35, .5, 5, r + p.life * 5); g.fill();
        } else if (q === 1) ci(p.x, p.y, r * .8, p.c); else ci(p.x, p.y, r, p.c, r * .45, r + p.life * 7); }
    } g.globalAlpha = 1;
  }
  // kenar kızarması: ortası boş olduğundan tam ekran yerine dört şerit basılır
  const serit = (c, yatay) => bul('v' + c + yatay, () => { const t = tuval(yatay ? 32 : 2, yatay ? 2 : 32), n = t.getContext('2d'), d = n.createLinearGradient(0, 0, yatay ? 32 : 0, yatay ? 0 : 32); d.addColorStop(0, c + 'd0'); d.addColorStop(.45, c + '48'); d.addColorStop(1, c + '00'); n.fillStyle = d; n.fillRect(0, 0, 32, 32); return { c: t }; });
  function kizar(c, a, x, y, w, h) { const d = serit(c, false).c, s = serit(c, true).c, H = 96, W = 150; g.globalAlpha = a; g.drawImage(d, x, y, w, H); g.drawImage(s, x, y, W, h); g.save(); g.translate(x + w, y + h);
    g.scale(-1, -1); g.drawImage(d, 0, 0, w, H); g.drawImage(s, 0, 0, W, h); g.restore(); g.globalAlpha = 1; }
  function ustKatman(S, v, parts, bubbles) {
    const d = S.doc, rol = S.human, x0 = -v.ox, y0 = -v.oy, ben = rol === 'kid' ? S.kids[S.mi || 0] : rol === 'doc' ? d : null;
    yatakZ(S); isaretler(S, true);
    for (const s of S.spots) if (s.prog > 0) { const c = s.two ? '#a06ff0' : '#ff5f95'; halka(s.x + 50, s.y - 50, s.prog, c, 23); icon(s.id, s.x + 50, s.y - 50, 27, '#fff', 2.6);
      if (s.two && s.who < 2) etiket('1 kişi daha!', s.x, s.y - 108, '#8a4fe0'); }
    if (S.med.on || S.human === 'kid') for (const k of S.kids) if ((k.med === 1 || k.med === 2) && !k.held && !(k.calm > 0) && !(k.hid > 0)) { const y = max(96, k.y - 106);
      if (k.med === 2) { halka(k.x, y, (k.cheek || 0) / 6, '#ff4d5e', 23); icon('ilac', k.x, y, 26, '#fff', 2.8); } else if (S.med.on) { ci(k.x, y, 17, '#fff', undefined, 0, INK, 3); icon('ilac', k.x, y, 23, '#8a63e8', 2.9); } }
    // isim etiketleri
    for (const k of S.kids) { if (k.hid > 0 && k !== ben && rol === 'doc') continue; const a = AN[k.i], uy = a.yatak > .5, y = uy ? FI['bed' + k.i].y - 56 : k.y - (k.med === 2 || (k.med === 1 && S.med.on) ? 148 : 98);
      if (k === ben) continue; if (k.human && k.name) etiket(k.name, k.x + (uy ? 0 : a.kay), y, '#3a2358', KISI[k.i].pj); }
    if (d.human && d.name && rol !== 'doc') etiket(d.name, d.x, d.y - 122, '#1f7d74', '#fff'); else if (rol === 'doc' && S.t < 6) etiket('Sen', d.x, d.y - 122, '#1f7d74');
    if (ben && rol === 'kid') { const a = AN[ben.i], uy = a.yatak > .5; etiket('Sen', ben.x + (uy ? 0 : a.kay), uy ? FI['bed' + ben.i].y - 56 : ben.y - (ben.med === 2 || (ben.med === 1 && S.med.on) ? 148 : 98), '#e0357a'); } // hep en üstte
    for (const k of S.kids) if (k.held && k.wrig > .03) { const x = k.x + AN[k.i].kay, y = max(100, k.y - 112); halka(x, y, k.wrig, '#ffd43d', 22); icon('cirpin', x, y, 27, '#fff', 2.6); }
    // doktorun işi
    if (d.actT > 0) halka(d.x, d.y - 128, d.actT / (d.actDur || 1), '#4fe0cf', 21); if (d.ch) { const ad = NobetSim.TOOLS[d.ch.tool], y = max(100, d.y - 130); halka(d.x, y, d.ch.t / (d.ch.dur || 1), COL[ad], 27);
      icon(ad, d.x, y, 31, '#fff'); }
    if (rol === 'doc' && !d.pick && !d.ch) { // en yakın uyanık çocuk: üstünde ok, uzaktaysa doktorun çevresinde yön oku
      let k = null, bd = 1e9; for (const q of S.kids) { const e = Math.hypot(q.x - d.x, q.y - d.y); if (!(q.calm > 0) && !(q.hid > 0) && !q.held && q.med !== 1 && q.med !== 2 && e < bd) { bd = e; k = q; } }
      if (k) { const p = still ? 0 : sin(T * 7) * 5, y = max(74, k.y - (k.human && k.name ? 130 : 102)) + p; cok('#ffd43d', INK, 3.5, k.x - 16, y - 15, k.x + 16, y - 15, k.x, y + 5);
        if (bd > 170) { const q = Math.atan2(k.y - d.y, k.x - d.x), r = 54 + p * .6; g.save(); g.translate(d.x + cos(q) * r, d.y - 20 + sin(q) * r * .86); g.rotate(q); cok('#ffd43d', INK, 3.5, -8, -11, 12, 0, -8, 11, -3, 0);
        g.restore(); } }
    }
    parcaCiz(parts); balonCiz(bubbles);
    if (d.rage > 0) { if (!still) { // hız çizgileri: kenardan doktora
        g.fillStyle = '#ffffff5e'; g.beginPath(); const cx = d.x, cy = d.y - 30, z = (T * 12 | 0) * 1.7;
          for (let i = 0; i < 20; i++) { const a = i / 20 * TAU + zar(i + z) * .24, q = 330 + zar(i * 3 + z) * 170, e = .012 + zar(i + 9) * .016; g.moveTo(cx + cos(a) * q, cy + sin(a) * q * .7);
          g.lineTo(cx + cos(a - e) * 1500, cy + sin(a - e) * 1050); g.lineTo(cx + cos(a + e) * 1500, cy + sin(a + e) * 1050); } g.fill(); }
      kizar('#ff2a3c', min(1, d.rage) * (still ? .4 : .55 + sin(T * 10) * .12), x0, y0, v.w, v.h); }
    else if (S.chaos > 70) kizar('#ff2a50', (S.chaos - 70) / 30 * (still ? .6 : .62 + sin(T * 6) * .22), x0, y0, v.w, v.h);
    if (S.flash > 0) { g.globalAlpha = still ? .18 : kis(S.flash * .7, 0, .7); g.fillStyle = '#e4ecff'; g.fillRect(x0, y0, v.w, v.h); g.globalAlpha = 1; } // şimşek: tek yumuşak parlama
  }

  // ───────── 11. kare ─────────
  // Hareketli nesneler sıraya dizilir; sabit eşya yalnız önünden biri geçiyorsa yeniden basılır
  const LI = Array.from({ length: 48 }, () => ({ y: 0, x: 0, w: 0, h: 0, t: 0, o: null })); let ln = 0, son = 0, bosParca = [];
  const koy = (t, o, x, y, w, h) => { if (ln >= LI.length) return; let i = ln++; const e = LI[i]; e.t = t; e.o = o; e.x = x; e.y = y; e.w = w; e.h = h; while (i && LI[i - 1].y > y) { LI[i] = LI[i - 1]; i--; } LI[i] = e; };
  const CIZ = [(o, S) => kisi(o, o.i, S), (o, S) => kisi(o, 5, S), o => { ci(o.x, o.y + 6, 13, '#1a0c2e44', 5); firlatilan(o, 28); }, o => tuzakCiz(o), o => kaleCiz(o), o => sepet(o), (o, S) => yatagaZipla(o, S)];
  function yatagaZipla(o, S) { const a = AN[o.i], b = FI['bed' + o.i], p = a.yatak / .55, ex = o.x, ey = o.y; g.save(); g.translate((b.x + b.w / 2 - ex) * p, (b.y + 40 - ey) * p - sin(p * PI) * 40); durus(o.i, a, o, S); P.oy = 0;
    eller(24, -12, -24, -12); ayaklar(9, -5, -9, -5); ifade('kapali', 'gulum', 'yok'); iskelet(o.i, a, 0, o, 0); g.restore(); }
  function sirala(S) {
    ln = 0; const d = S.doc;
    for (const k of S.kids) { const a = AN[k.i]; if (k.hid > 0) koy(5, k, k.x, k.y + 10, 40, 84); else if (a.yatak > 0) { if (a.yatak < .55) koy(6, k, k.x, max(k.y, FI['bed' + k.i].y + FI['bed' + k.i].h) + 11, 40, 160);
      } else koy(0, k, k.x, k.y + 10, 46, 112); }
    koy(1, d, d.x, d.y + 10, 50, 130); for (const o of S.shots) koy(2, o, o.x, o.y + 24, 24, 80); if (S.traps) for (const q of S.traps) if (q.kind !== 'sabun') koy(3, q, q.x, q.y + 6, 26, 40);
      for (const s of S.spots) if (s.id === 'kale' && s.on) koy(4, s, s.x, s.y + 18, 110, 140);
  }
  function onunde(p) { for (let i = 0; i < ln; i++) { const e = LI[i]; if (e.y < p.y && e.x + e.w > p.x0 && e.x - e.w < p.x1 && e.y > p.y0 && e.y - e.h < p.y1) return true; } return false; } // p'nin arkasında biri var mı

  function frame(ctx, S, view, time, parts, bubbles) {
    g = ctx; const dt = kis(time - son, 0, .05); if (time < son - 1) for (const a of AN) a.var = false; son = T = time; parts = parts || bosParca; bubbles = bubbles || bosParca;
    hazirla(view); const k = view.k, ox = view.ox, oy = view.oy, d = S.doc, rol = S.human;
    const X = Math.round((sahne.x0 + ox) * k), Y = Math.round((sahne.y0 + oy) * k); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = true;
      g.drawImage(sahne.c, X, Y); g.setTransform(k, 0, 0, k, X - sahne.x0 * k, Y - sahne.y0 * k); // zeminle aynı piksele oturur
    for (const o of S.kids) guncelle(AN[o.i], o, dt, o.i, S); guncelle(AN[5], d, dt, 5, S);
    duvarYaramaz(S); zeminYaramaz(S); if (S.traps) for (const q of S.traps) tuzakZemin(q, S); isaretler(S, false);
    const ben = rol === 'kid' ? S.kids[S.mi || 0] : rol === 'doc' ? d : null; if (ben && !(ben.hid > 0) && !(ben.calm > 0)) { const p = still ? 0 : sin(T * 4) * 1.5;
      ci(ben.x + AN[rol === 'doc' ? 5 : ben.i].kay, ben.y + 9, 32 + p, '#ffffff2e', 14.5 + p * .5, 0, '#fff', 3.6); } // oyuncunun kendi halkası
    for (const o of S.kids) if (!(o.hid > 0) && AN[o.i].yatak < .3) golge(o.x + AN[o.i].kay, o.y, 21); else if (o.hid > 0) golge(o.x, o.y, 32);
      golge(d.x + (d.lungeT > 0 || AN[5].iska && d.stun > 0 ? d.fx * 10 : 0), d.y, d.lungeT > 0 ? 28 : 23);
    if (dt > 0 || TZ[4]) tozCiz(dt);
    sirala(S); let i = 0;
    for (const p of SABIT) { while (i < ln && LI[i].y <= p.y) { const e = LI[i++]; CIZ[e.t](e.o, S); } const c = p.o && CANLI[p.o.k]; if (p.yen || onunde(p)) { bas(p.s); p.yen = false; for (const q of p.ust) q.yen = true;
      } if (c) c(S, p.o); }
    while (i < ln) { const e = LI[i++]; CIZ[e.t](e.o, S); }
    ustKatman(S, view, parts, bubbles);
  }

  // ───────── 12. portre ─────────
  // Menü, lobi ve sonuç için büst. Tuvalin CSS boyuna göre keskin çizer; opts: {mood:'mutlu'|'saskin'|'uyku'|'kizgin', bg: renk | null (saydam)}
  const FON = ['#ffc98a', '#ffc0d6', '#a6dcff', '#bde8a6', '#d6c2ff', '#9ee2d7'], boylar = new WeakMap();
  function portrait(canvas, av, opts) {
    opts = opts || {}; const n = kis(av | 0, 0, 5), doc = n === 5, mood = opts.mood || '', eskiG = g, eskiQ = QK, dpr = kis(window.devicePixelRatio || 1, 1, 3);
    let b = boylar.get(canvas); const cw = canvas.clientWidth, ch = canvas.clientHeight; if (cw && ch) b = [cw, ch]; else if (!b) b = [canvas.width, canvas.height]; boylar.set(canvas, b);
    const W = Math.round(b[0] * dpr), H = Math.round(b[1] * dpr); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; if (cw && canvas.clientWidth !== cw) { canvas.style.width = cw + 'px';
      canvas.style.height = ch + 'px'; } }
    const s = min(W, H) / 100; g = canvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    const fon = opts.bg === undefined ? FON[n] : opts.bg; if (fon) { g.fillStyle = fon; g.fillRect(0, 0, W, H); }
    g.setTransform(s, 0, 0, s, W / 2, H / 2 - 50 * s + (H > W ? (H - W) / 2 : 0));
    if (fon) { g.globalAlpha = .35; ci(0, 62, 47, '#fff'); g.globalAlpha = .5; yildiz(-37, 20, 5, '#fff'); yildiz(38, 30, 3.6, '#fff'); ci(33, 12, 2, '#fff'); ci(-41, 42, 1.8, '#fff'); g.globalAlpha = 1; }
    const kizgin = mood === 'kizgin', hal = doc && kizgin ? 2 : 0, c = KISI[n], yan = mood === 'uyku' ? 0 : 1, z = hal ? 1.12 : doc ? 1.3 : 1.36, hy = hal ? 60 : doc ? 57 : 56;
    E.kirp = 1; E.bx = E.by = 0; E.kizar = 0; E.sis = 0; E.ac = 1;
    if (mood === 'mutlu') ifade(doc ? 'mutlu' : 'acik', 'ac', 'kalk'); else if (mood === 'saskin') ifade('genis', 'o', 'kalk'); else if (mood === 'uyku') { ifade('kapali', 'o', 'yok'); E.ac = .6;
      } else if (kizgin) ifade(doc ? 'ofke' : 'acik', doc ? 'bagir' : 'uzgun', 'cat'); else ifade(doc ? 'yorgun' : 'acik', doc ? 'gulum' : 'sirit', doc ? 'uz' : 'muzip');
    // omuz ve gövde
    for (const q of [-1, 1]) { g.lineCap = 'round'; for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(q * 13, 91); g.quadraticCurveTo(q * 25, 93, q * 26, 112); g.strokeStyle = k ? c.pj : INK; g.lineWidth = k ? 13 : 19;
      g.stroke(); } }
    QK = s * 1.75; g.save(); g.translate(0, doc ? 87 : 86); g.scale(1.72, 1.55); bas(sprite(-22, -8, 44, 46, QK, () => govdeCiz(n, yan * ACI), 1.9)); g.restore();
    g.save(); g.translate(0, hy); if (mood === 'uyku') g.rotate(.1); g.scale(z, z); QK = s * z;
    if (n === 1) for (const q of [-1, 1]) { pr(yan * ACI + q * 1.62, .02, 1.12); g.save(); g.translate(px, py - 3); g.rotate(q * -.3); bas(orguCiz()); g.restore(); }
    bas(sprite(-46, -62, 92, 92, QK, () => kafaCiz(n, yan * ACI, hal), 2.3)); yuz(n, yan * ACI, hal); g.restore();
    if (mood === 'uyku') { yazi('z', 30, 34, 15, '#fff', INK); yazi('z', 38, 20, 11, '#fff', INK); }
    if (hal === 2) for (const q of [-1, 1]) { ci(q * 40, 52, 6, '#fff', 5, 0, INK, 1.8); ci(q * 45, 42, 4, '#fff', 3.6, 0, INK, 1.6); }
    g.setTransform(1, 0, 0, 1, 0, 0); g = eskiG; QK = eskiQ;
  }

  return { frame, svg, COL, portrait };
})();
