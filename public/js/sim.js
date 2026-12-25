// Oyunun kuralları. Çizim, ses ve dokunma burada YOK: aynı dosya sunucuda da çalışır.
// Her oyuncu (insan ya da bot) yalnızca bir "girdi" yollar: {mx,my,act,pick,throw,dash,cry,trap,tap}
(function (root) {
const T = 16;
const seg = (x, y, w, h) => ({ x, y, w, h, wall: true });
const WALLS = [
  ...[350, 480].flatMap(y => [[32, 180], [300, 540], [700, 980], [1100, 1248]].map(([a, b]) => seg(a, y - T / 2, b - a, T))),
  ...[400, 840].flatMap(x => [[110, 200], [300, 350], [480, 540], [640, 690]].map(([a, b]) => seg(x - T / 2, a, T, b - a))),
];
const FURN = [
  { k: 'bed', x: 64, y: 112, w: 62, h: 92, c: 0 }, { k: 'bed', x: 158, y: 112, w: 62, h: 92, c: 1 }, { k: 'bed', x: 252, y: 112, w: 62, h: 92, c: 2 },
  { k: 'bed', x: 64, y: 594, w: 62, h: 92, c: 3 }, { k: 'bed', x: 158, y: 594, w: 62, h: 92, c: 4 }, { k: 'bed', x: 262, y: 594, w: 62, h: 92, c: 5 },
  { k: 'cabinet', x: 424, y: 112, w: 90, h: 40 }, { k: 'desk', x: 540, y: 186, w: 170, h: 50 }, { k: 'tea', x: 756, y: 112, w: 62, h: 40 },
  { k: 'chest', x: 1120, y: 114, w: 92, h: 46 }, { k: 'table', x: 930, y: 206, w: 110, h: 56 },
  { k: 'cooler', x: 44, y: 396, w: 34, h: 36 }, { k: 'tv', x: 726, y: 490, w: 88, h: 34 }, { k: 'sofa', x: 530, y: 640, w: 200, h: 46 },
  { k: 'dining', x: 960, y: 574, w: 170, h: 56 },
];
const SOLID = WALLS.concat(FURN);
const SPOTS = [
  { id: 'zil', name: 'Zile bas', fix: 'Zili sustur', x: 354, y: 146, leak: .8 },
  { id: 'duvar', name: 'Duvarı boya', fix: 'Duvarı sil', x: 900, y: 146, leak: .7 },
  { id: 'oyuncak', name: 'Oyuncakları dök', fix: 'Oyuncakları topla', x: 1166, y: 192, leak: .7 },
  { id: 'sebil', name: 'Sebili aç', fix: 'Sebili kapat', x: 106, y: 416, leak: .7 },
  { id: 'yatak', name: 'Yatağı trambolin yap', fix: 'Yatağı topla', x: 293, y: 566, leak: .7 },
  { id: 'tv', name: 'TV sesini aç', fix: 'TV sesini kıs', x: 770, y: 556, leak: .8 },
  { id: 'kasik', name: 'Kaşık orkestrası', fix: 'Kaşıkları topla', x: 1045, y: 546, leak: .7 },
  { id: 'kale', name: 'Yastık kalesi', fix: 'Kaleyi dağıt', x: 630, y: 600, leak: 1.5, two: true },
];
const PHONE = { x: 625, y: 262 }, CAB = { x: 469, y: 180 }, TEA = { x: 787, y: 180 };
const PUDDLE = { x: 165, y: 420, r: 62 };
const HOMES = [{ x: 95, y: 228 }, { x: 189, y: 228 }, { x: 283, y: 228 }, { x: 95, y: 570 }, { x: 189, y: 570 }];
const ROAM = [[200, 290], [620, 300], [1060, 300], [200, 530], [620, 550], [900, 660], [1180, 540], [480, 416], [900, 416], [1190, 416], [330, 416]];
const NIGHTS = [
  { kids: 3, dur: 110, meds: [60], calm: 16, brain: .6, sp: 164, heat: .5, heatKid: .45, title: 'Sakin sanılan gece' },
  { kids: 4, dur: 130, meds: [40], calm: 16, brain: .85, sp: 174, heat: .43, heatKid: .48, title: 'Dolunay' },
  { kids: 5, dur: 150, meds: [35, 95], calm: 15, brain: 1, sp: 184, heat: .36, heatKid: .52, title: 'Bayram öncesi' },
];
const NAMES = ['Roket', 'Pamuk', 'Zıpır', 'Fırtına', 'Bıcır'];
// Çocuğun derdi ve ona iyi gelen yaklaşım. "avoid": kafa karıştırmasın diye yanlış şık olarak hiç çıkmaz.
const CASES = [
  { tool: 'melatonin', title: 'Uykusu kaçmış', clue: 'Bin koyun saydım, uykum gelmiyor!', avoid: ['nefes'] },
  { tool: 'nefes', title: 'Karanlıktan korkmuş', clue: 'Kalbim küt küt atıyor!', avoid: ['sohbet', 'melatonin'] },
  { tool: 'aile', title: 'Evini özlemiş', clue: 'Annemin sesini duymak istiyorum!', avoid: ['sohbet', 'resim'] },
  { tool: 'oyun', title: 'Çok sıkılmış', clue: 'Oynayacak kimse yok, patlıyorum!', avoid: ['resim', 'cizelge'] },
  { tool: 'sohbet', title: 'Arkadaşına küsmüş', clue: 'Beni kimse dinlemiyor!', avoid: ['resim', 'aile'] },
  { tool: 'cizelge', title: 'Dişini fırçalamıyor', clue: 'Fırçalarsam ne kazanıcam ki?', avoid: ['sohbet', 'oyun'] },
  { tool: 'resim', title: 'Derdini söyleyemiyor', clue: 'Anlatamam… ama çizebilirim!', avoid: ['sohbet', 'oyun'] },
];
// Saklanma ve gizlice ortaya çıkma yerleri
const HIDES = [{ x: 760, y: 664 }, { x: 1094, y: 150 }, { x: 1160, y: 640 }, { x: 738, y: 214 }, { x: 130, y: 450 }, { x: 1200, y: 416 }];
// Çevrimiçi maçta gece = zorluk. Gerçek oyuncu yatakta 2 sn kalır.
const ONLINE = [
  { dur: 100, meds: [45], calm: 6, brain: .8, sp: 180, heat: .61, title: 'Sakin sanılan gece' },
  { dur: 120, meds: [35, 85], calm: 6, brain: 1, sp: 186, heat: .52, title: 'Dolunay' },
  { dur: 140, meds: [30, 75, 115], calm: 5, brain: 1.2, sp: 190, heat: .51, title: 'Bayram öncesi' },
];
const BED = 2; // gerçek oyuncunun yatakta kaldığı süre (sn)
const PERKS = ['Koş tuşuyla çok uzağa fırlar, sonra biraz soluklanır', 'Kıpırdamadan durursa sepete saklanır', 'Koş tuşu yakalanmaz bir yana sıçrayıştır', 'Herkesten daha sık fırlatır', 'Yatakların ve masaların altından geçer'];
const TRAPS = ['araba', 'sabun', 'ordek', 'araba', 'sabun'];
const TRAITS = ['Çok hızlı kaçar ama çabuk yorulur', 'Sepete saklanır, kıkırdayınca yerini belli eder', 'Tam yakalarken yana sıçrar', 'Kaçarken arkasına terlik atar', 'Yatak ve masaların altından geçer'];
const R = 18, TOOLS = CASES.map(c => c.tool);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// --- yol bulma (20 px'lik ızgara) ---
const C = 20, GW = 64, GH = 36, blocked = new Uint8Array(GW * GH);
const inside = (x, y, m) => x < 32 + m || x > 1248 - m || y < 108 + m || y > 692 - m || SOLID.some(s => x > s.x - m && x < s.x + s.w + m && y > s.y - m && y < s.y + s.h + m);
for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) blocked[j * GW + i] = inside(i * C + 10, j * C + 10, R) ? 1 : 0;
function cell(p) {
  const ci = Math.floor(p.x / C), cj = Math.floor(p.y / C); let best = -1, bd = 1e9;
  for (let j = cj - 3; j <= cj + 3; j++) for (let i = ci - 3; i <= ci + 3; i++) {
    if (i < 0 || j < 0 || i >= GW || j >= GH || blocked[j * GW + i]) continue;
    const d = Math.hypot(i * C + 10 - p.x, j * C + 10 - p.y); if (d < bd) { bd = d; best = j * GW + i; }
  }
  return best;
}
const clearW = (a, b) => { const n = Math.ceil(dist(a, b) / 8); for (let i = 1; i <= n; i++) { const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n; if (WALLS.some(s => x > s.x - 17 && x < s.x + s.w + 17 && y > s.y - 17 && y < s.y + s.h + 17)) return false; } return true; };
const clear = (a, b) => { const n = Math.ceil(dist(a, b) / 8); for (let i = 1; i <= n; i++) if (inside(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, R - 2)) return false; return true; };
const clearShot = (a, b) => { const n = Math.ceil(dist(a, b) / 10); for (let i = 1; i < n; i++) { const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n; if (WALLS.some(s => x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h)) return false; } return true; };
const prev = new Int32Array(GW * GH), queue = new Int32Array(GW * GH);
function nextPoint(a, b) {
  if (clear(a, b)) return b;
  const s = cell(b), g = cell(a); if (s < 0 || g < 0) return b;
  prev.fill(-1); prev[s] = s; let h = 0, t = 0; queue[t++] = s;
  while (h < t && prev[g] < 0) {
    const c = queue[h++], x = c % GW, y = (c / GW) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const i = x + dx, j = y + dy, n = j * GW + i;
      if (i < 0 || j < 0 || i >= GW || j >= GH || blocked[n] || prev[n] >= 0) continue;
      prev[n] = c; queue[t++] = n;
    }
  }
  if (prev[g] < 0) return b;
  let c = g, out = null;
  for (let k = 0; k < 14 && c !== s; k++) { c = prev[c]; const p = { x: (c % GW) * C + 10, y: ((c / GW) | 0) * C + 10 }; if (!out || clear(a, p)) out = p; }
  return out || b;
}

class Sim {
  // human: 'doc' | 'kid' | null (null: herkes bot). opts: { ch, name, online, doc, kids }
  constructor(night, human, seed, opts = {}) {
    const on = !!opts.online;
    this.cfg = on ? ONLINE[night] : NIGHTS[night]; this.night = night; this.human = human; this.online = on; this.mi = 0; this.seed = seed || 1; this.skill = 1; this.idle = 0;
    if (on) { this.skill = [.6, .75, .9][night]; this.idle = [1.1, .8, .5][night]; }
    if (human === 'kid') { this.cfg = { ...this.cfg, calm: 9, brain: [.8, 1, 1.2][night], sp: 184 }; this.skill = [.5, .65, .85][night]; this.idle = [1.6, 1.1, .7][night]; } // bot doktor geceden geceye ustalaşır
    // Tek kişilikte doktor seçim yaparken servis bekler, çevrimiçinde beklemez.
    this.wait = human === 'doc'; this.rescued = human !== 'doc' || night > 1; this.last = -1;
    this.traps = []; this.trapOn = on || human === 'kid'; this.nid = 1;
    this.t = 0; this.chaos = on ? 20 : 12; this.score = 0; this.combo = 0; this.comboT = 0; this.over = null; this.events = [];
    this.stats = { calm: 0, first: 0, scare: 0, rage: 0, med: 0, fix: 0, hit: 0, prank: 0, spit: 0, cry: 0, trap: 0 };
    const dh = on ? !!(opts.doc && opts.doc.human) : human === 'doc';
    this.doc = { id: 'doc', name: (on ? opts.doc && opts.doc.name : opts.name) || 'Doktor', human: dh, bot: !dh, x: 625, y: 300, fx: 0, fy: 1, v: 0, stun: 0, slow: 0, tea: 0, tray: false, ch: null, nerve: 0, rage: 0, lungeT: 0, lungeCd: 0, lx: 0, ly: 1, slipT: 0, sx: 0, sy: 0, hurt: 0, pick: null, auto: '', actKey: '', actT: 0, actDur: 1, ai: { wait: 0 } };
    let list;
    if (on) list = opts.kids;
    else if (human === 'kid') { const me = opts.ch || 0; list = [{ ch: me, human: true, name: opts.name }, ...[0, 1, 2, 3, 4].filter(c => c !== me).slice(0, 3).map(ch => ({ ch }))]; }
    else list = Array.from({ length: this.cfg.kids }, (_, ch) => ({ ch }));
    this.kids = list.map((p, n) => { const i = p.ch, h = HOMES[i]; return { id: 'k' + n, i, name: p.name || NAMES[i], human: !!p.human, bot: !p.human, x: h.x, y: h.y, fx: 0, fy: 1, v: 0, need: this.newNeed(),
      calm: 0, held: 0, wrig: 0, tapCd: 0, stun: 0, grace: on || human === 'kid' ? 2.5 : 0, pat: 9 + this.rnd() * 14, cry: 0, cryCd: 0, hid: 0, still: 0, tired: 0, dodgeT: 0, dx: 0, dy: 0, slipT: 0, sx: 0, sy: 0, zip: 0, zx: 0, zy: 0, scared: false, decoy: 0, throwCd: p.human ? .5 : 2 + this.rnd() * 3, dashT: 0, dashCd: 0, trapCd: p.human ? 1.5 : 4 + this.rnd() * 6, med: 0, cheek: 0, auto: '', actKey: '', actT: 0, hist: [],
      st: { prank: 0, hit: 0, cry: 0, spit: 0, trap: 0, free: 0, esc: 0, caught: 0 }, ai: { t: 1 + n * 1.2, mode: 'idle' } }; });
    this.spots = SPOTS.map(s => ({ ...s, on: false, prog: 0, who: 0, cd: 0, by: [] }));
    this.phone = { ring: 0, next: 16 }; this.tea = { ready: false, next: 22 };
    this.quiet = 0; this.noteCd = 6; this.med = { on: false, left: 0, idx: 0 }; this.shots = [];
  }
  static online(o) { return new Sim(o.night || 0, null, o.seed, { online: true, doc: o.doc, kids: o.kids }); }
  who(kim) { return kim === 'doc' ? this.doc : this.kids[+kim.slice(1)]; }
  setHuman(kim, v) { const o = this.who(kim); if (!o) return; o.human = !!v; o.bot = !v; o.ai = { t: .3, mode: 'idle', wait: 0 }; o.auto = ''; if (kim !== 'doc') { o.pat = 14; o.hid = 0; o.still = 0; if (v && o.calm > BED) o.calm = BED; } }
  rnd() { this.seed = (this.seed + 0x6D2B79F5) | 0; let t = Math.imul(this.seed ^ this.seed >>> 15, 1 | this.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  ev(type, o) { this.events.push(Object.assign({ type }, o)); }
  clearEvents() { this.events.length = 0; }
  heat() {
    if (this.human === 'doc') { const goal = 14 + (10 + 10 * this.night) * this.t / this.cfg.dur, u = Math.max(-1, Math.min(1, (this.chaos - goal) / 30)); return this.cfg.heat * (u < 0 ? 1 - u * (.6 + .5 * this.night) : 1 - u * .3); }
    if (!this.online) return this.human === 'kid' ? this.cfg.heatKid : this.cfg.heat;
    // Gizli dengeleyici: geride kalan taraf biraz destek alır, maç son saniyeye kadar açık kalır
    const goal = 30 + 48 * this.t / this.cfg.dur, u = Math.max(-1, Math.min(1, (this.chaos - goal) / 30)); return this.cfg.heat * (1 - u * .6);
  }
  addChaos(v) { if (v > 0) v *= this.heat(); this.chaos = Math.max(0, Math.min(100, this.chaos + v)); }
  points(v, p) { if (v > 0) { this.combo = this.comboT > 0 ? Math.min(5, this.combo + 1) : 1; this.comboT = 7; v *= 1 + (this.combo - 1) * .25; } v = Math.round(v / 5) * 5; this.score = Math.max(0, this.score + v); this.ev('pts', { v, x: p.x, y: p.y }); }

  newNeed() { let n; do n = Math.floor(this.rnd() * CASES.length); while (n === this.last); this.last = n; return n; }
  // Yakalanan çocuk için üç seçenek: biri doğru, ikisi çeldirici
  options(need) {
    const c = CASES[need], o = TOOLS.map((t, i) => i).filter(i => i !== need && !c.avoid.includes(TOOLS[i])), out = [need];
    while (out.length < 3) out.push(o.splice(Math.floor(this.rnd() * o.length), 1)[0]);
    for (let i = 2; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }
  choose(i) {
    const d = this.doc, p = d.pick, tool = p.opts[i]; if (tool == null || p.bad.includes(tool)) return;
    if (tool === p.k.need) { d.ch = { k: p.k, tool, t: 0, dur: this.online ? .6 : .8, miss: p.bad.length }; d.pick = null; this.ev('talk', { tool, k: p.k }); }
    else { p.bad.push(tool); if (!this.online) p.t = 0; p.k.wrig = Math.min(.95, p.k.wrig + .15); this.combo = 0; this.addNerve(7); this.ev('wrong', { k: p.k, tool }); }
  }
  // Sinir hızlı dolar: dolunca doktorun tepesi atar
  addNerve(v) {
    const d = this.doc; if (d.rage > 0) return; d.nerve = Math.max(0, d.nerve + (v > 0 ? v * 1.7 : v)); if (d.nerve < 100) return;
    d.nerve = 100; d.rage = d.rageMax = this.online ? 6 : 7; d.stun = 0; d.auto = ''; d.slipT = 0; this.stats.rage++; if (d.pick && this.online) { this.release(d.pick.k, .3); d.pick = null; }
    this.kids.forEach(k => { if (k.bot) { k.hid = 0; if (!k.calm) { k.ai.mode = 'idle'; k.ai.t = 0; } } }); this.ev('rage');
  }
  release(k, grace) { k.held = 0; k.wrig = 0; k.grace = Math.max(k.grace, grace); }
  reach(k) { // çevrimiçinde gecikme payı: 100 ms önceki yer de sayılır
    const d = this.doc, a = dist(k, d); if (!this.online || !d.human || k.hist.length < 6) return a; return Math.min(a, Math.hypot(k.hist[0] - d.x, k.hist[1] - d.y) + 4);
  }
  docTarget() {
    const d = this.doc; let b = null, bd = d.lungeT > 0 ? 62 : d.rage > 0 ? 58 : 48; if (this.online && d.human) bd += 5;
    for (const k of this.kids) { if (k.calm > 0 || k.held > 0 || k.grace > 0 || k.med === 2 || (k.med === 1 && d.tray)) continue; const e = this.reach(k) + (k.hid > 0 && k.human ? 12 : 0); if (e < bd) { bd = e; b = k; } }
    return b;
  }
  // Doktorun tek "Yap" tuşu, yakındaki işe göre değişir
  docContext() {
    const d = this.doc; if (d.rage > 0) return null; // tepesi atmışken iş yapamaz
    let b = null, bd = 92;
    for (const k of this.kids) { if (k.med !== 2 && !(k.med === 1 && d.tray)) continue; const e = dist(k, d); if (e < 92) { const w = k.med === 2 ? e - 40 : e; if (w < bd) { b = k; bd = w; } } }
    if (b) return b.med === 2 ? { key: 'chk' + b.id, type: 'check', k: b, dur: .45, label: 'Ağzını aç bakayım' } : { key: 'giv' + b.id, type: 'give', k: b, dur: .55, label: 'İlacı ver' };
    if (this.med.on && !d.tray && dist(d, CAB) < 66) return { key: 'cab', type: 'cab', dur: .25, label: 'İlaç tepsisini al' };
    let s = null; bd = 66; for (const q of this.spots) { const e = dist(q, d); if (q.on && e < bd) { s = q; bd = e; } }
    if (s) return { key: 'fix' + s.id, type: 'fix', s, dur: s.two ? 1.4 : .8, label: s.fix };
    if (this.phone.ring > 0 && dist(d, PHONE) < 66) return { key: 'ph', type: 'phone', dur: 1, label: 'Telefonu aç' };
    if (this.tea.ready && dist(d, TEA) < 66) return { key: 'tea', type: 'tea', dur: .3, label: 'Çayı iç' };
    for (const q of this.traps) if (dist(q, d) < 64) return { key: 'trp' + q.id, type: 'trap', q, dur: .35, label: 'Tuzağı topla' };
    if (this.noteCd <= 0 && dist(d, PHONE) < 60) return { key: 'note', type: 'note', dur: 2.2, label: 'Epikriz yaz' };
    return null;
  }
  kidContext(k) { let s = null, bd = 60; for (const q of this.spots) { const e = dist(q, k); if (!q.on && q.cd <= 0 && e < bd) { s = q; bd = e; } } return s && { key: s.id, s, label: s.two ? s.name + ' (2 kişi)' : s.name }; }
  canTrap(k) { return this.trapOn && k.trapCd <= 0 && !k.calm && !k.held && !this.traps.some(q => q.by === k.id || dist(q, k) < 44) && !HOMES.some(h => dist(h, k) < 46); }

  move(o, mx, my, sp, dt) {
    const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
    if (m > .15) { const q = Math.hypot(mx, my); o.fx = mx / q; o.fy = my / q; }
    o.v += ((m > .15 ? Math.min(1, m) : 0) - o.v) * Math.min(1, dt * 14);
    // hızlı hareketlerde ince duvardan geçmesin diye adımı böl
    const L = Math.hypot(mx, my) * sp * dt, n = L > 12 ? Math.ceil(L / 12) : 1, ax = mx * sp * dt / n, ay = my * sp * dt / n;
    for (let q = 0; q < n; q++) {
      o.x += ax; o.y += ay;
      for (let pass = 0; pass < 2; pass++) for (const s of (o.i === 4 ? WALLS : SOLID)) {
        const cx = Math.max(s.x, Math.min(o.x, s.x + s.w)), cy = Math.max(s.y, Math.min(o.y, s.y + s.h)), dx = o.x - cx, dy = o.y - cy, d = Math.hypot(dx, dy);
        if (d >= R) continue;
        if (d > .01) { o.x = cx + dx / d * R; o.y = cy + dy / d * R; } else o.y = s.y + s.h + R;
      }
      o.x = Math.max(32 + R, Math.min(1248 - R, o.x)); o.y = Math.max(108 + R, Math.min(692 - R, o.y));
    }
  }
  soapy(o) { for (const q of this.traps) if (q.kind === 'sabun' && q.arm <= 0 && q.by !== o.id && dist(q, o) < 44) return true; return false; }
  // Bir oyuncunun kendi bedenini bir adım ilerletir. Telefon da aynı işlevle kendi hareketini önceden hesaplar.
  // Dönüş: 'lunge' | 'miss' | 'dash' | 'dodge' | null
  body(o, inp, dt) {
    const doc = o.id === 'doc'; o.stun = Math.max(0, o.stun - dt);
    if (doc) { o.slow = Math.max(0, o.slow - dt); o.tea = Math.max(0, o.tea - dt); o.lungeCd -= dt; o.busy = false; }
    else { o.dashT -= dt; o.dashCd -= dt; o.tired -= dt; o.dodgeT -= dt; if (o.calm > 0) return null; }
    if (o.slipT > 0) { o.slipT -= dt; this.move(o, o.sx, o.sy, 400, dt); if (o.slipT <= 0) { o.slipT = 0; o.stun = doc ? .4 : .3; } return null; }
    if (o.stun > 0 || (doc ? o.pick || o.ch : o.held)) { o.v *= .8; o.auto = ''; return null; }
    if (doc) {
      const ctx = this.docContext(); let sp = o.rage > 0 ? 325 : o.slow > 0 ? 130 : o.tea > 0 ? 285 : 226, out = null;
      if ((this.spots[3].on && dist(o, PUDDLE) < PUDDLE.r) || this.soapy(o)) sp *= .5;
      if (inp.act && ctx) o.auto = ctx.key; else if (!ctx || o.auto !== ctx.key) o.auto = ''; // tek dokunuş yeter
      o.busy = !!ctx && o.auto === ctx.key; this.ctx = ctx;
      if (inp.dash && o.lungeCd <= 0 && !o.busy) { o.lungeT = .3; o.lungeCd = o.rage > 0 ? .8 : 2.6; o.lx = o.fx; o.ly = o.fy; out = 'lunge'; }
      if (o.lungeT > 0) { this.move(o, o.lx, o.ly, 560, dt); o.lungeT -= dt; if (o.lungeT <= 0 && o.rage <= 0) out = 'miss'; }
      else this.move(o, inp.mx || 0, inp.my || 0, o.busy ? 40 : sp, dt);
      return out;
    }
    if (o.dodgeT > 0) { this.move(o, o.dx, o.dy, 430, dt); return null; }
    let out = null;
    if (inp.dash && o.dashCd <= 0) {
      if (o.i === 2 && o.human) { const q = Math.hypot(inp.mx || 0, inp.my || 0); o.dx = q > .15 ? inp.mx / q : o.fx; o.dy = q > .15 ? inp.my / q : o.fy; o.dodgeT = .3; o.dashCd = 3.2; o.grace = Math.max(o.grace, .4); this.move(o, o.dx, o.dy, 430, dt); return 'dodge'; }
      o.dashT = o.i === 0 ? .5 : .32; o.dashCd = o.i === 0 ? 3.4 : 3; if (o.i === 0) o.tired = o.bot ? 1.9 : 1.2; out = 'dash';
    }
    const cx = this.kidContext(o), yur = Math.hypot(inp.mx || 0, inp.my || 0) > .3; if (inp.act && cx) o.auto = cx.key; else if (!cx || yur || o.auto !== cx.key) o.auto = ''; // tek dokunuş yeter, yürüyünce bırakır
    const c = o.auto && cx;
    let sp = c ? 30 : o.cry > 0 ? 150 : o.dashT > 0 ? 430 : o.tired > 0 ? (o.bot ? 95 : 150) : o.bot ? this.cfg.sp : 212; if (this.soapy(o)) sp *= .55;
    this.move(o, inp.mx || 0, inp.my || 0, sp, dt); this.kctx = c;
    return out;
  }
  steer(o, target) { const a = o.ai; if (o.i === 4 && clearW(o, target)) { const q = dist(o, target) || 1; return { mx: (target.x - o.x) / q, my: (target.y - o.y) / q }; } a.rp = (a.rp || 0) - 1; if (!a.np || a.rp <= 0 || dist(o, a.np) < 12) { a.np = nextPoint(o, target); a.rp = 10; } const dx = a.np.x - o.x, dy = a.np.y - o.y, d = Math.hypot(dx, dy) || 1; return { mx: dx / d, my: dy / d }; }

  // --- botlar: insanla aynı girdiyi üretir ---
  botKid(k, dt) {
    const a = k.ai, d = this.doc, dd = dist(k, d), inp = {}, b = this.cfg.brain; a.t -= dt;
    a.brave = (a.brave ?? 2) - dt;
    if (k.hid > 0) { k.hid -= dt; if (k.hid <= 0) a.t = 0; return inp; }
    const mad = d.rage > 0;
    if (k.cry > 0 && k.med !== 2 && !mad) { a.mode = 'idle'; a.t = .2; return dd > 58 ? this.steer(k, d) : inp; }
    if ((mad && dd < 320 && a.mode !== 'flee') || (dd < 120 && a.brave < 0 && a.mode !== 'flee' && !d.ch) || (k.med === 2 && a.mode !== 'flee' && dd < 220)) {
      const far = ROAM.map(p => ({ x: p[0], y: p[1] })).sort((p, q) => (dist(q, d) - dist(q, k) * .5) - (dist(p, d) - dist(p, k) * .5));
      a.mode = 'flee'; a.goal = far[Math.floor(this.rnd() * 3)]; a.t = 1.3; a.np = null; if (this.rnd() < (k.i === 0 ? .9 : .4)) inp.dash = true;
    } else if (a.t <= 0) {
      a.np = null; const free = this.spots.filter(s => !s.on && s.cd <= 0 && dist(s, d) > 130), r = this.rnd();
      if (a.mode === 'flee') { a.brave = 2.6 / b;
        if (k.i === 1 && dd > 170 && !mad) { const h = HIDES.filter(q => dist(q, d) > 220).sort((p, q) => dist(p, k) - dist(q, k))[0]; if (h) { a.mode = 'hide'; a.goal = h; a.t = 6; return inp; } } }
      if (d.pick && d.pick.k !== k && r < .5 * b) { a.mode = 'hunt'; a.goal = d; a.t = 2.5; } // yakalanan arkadaşını kurtarmaya koşar
      else if (free.length && r < .62 * b) {
        // Tek başına kalan iki kişilik işe yardım eder
        const wait = this.spots.find(s => s.two && !s.on && s.who === 1), s = wait && this.rnd() < .7 ? wait : free[Math.floor(this.rnd() * free.length)]; a.mode = 'prank'; a.s = s; a.goal = { x: s.x + (this.rnd() - .5) * 26, y: s.y + 4 }; a.t = 9;
        if (s.two) { const m = this.kids.find(q => q !== k && q.bot && !q.calm && q.ai.mode !== 'flee'); if (m) { m.ai.mode = 'prank'; m.ai.s = s; m.ai.goal = { x: s.x - 34, y: s.y }; m.ai.t = 9; m.ai.np = null; } }
      } else if (r < .85) { a.mode = 'hunt'; a.goal = d; a.t = 3; }
      else { a.mode = 'roam'; const p = ROAM[Math.floor(this.rnd() * ROAM.length)]; a.goal = { x: p[0], y: p[1] }; a.t = 3; }
    }
    if (a.mode === 'flee' && dd > 80 && dd < 210 && this.rnd() < dt * .9 && this.canTrap(k)) inp.trap = true;
    if (a.mode === 'hide' && dist(k, a.goal) < 14) { k.hid = 9; a.mode = 'roam'; this.ev('hide', { k }); return inp; }
    const aim = () => { k.fx = (d.x - k.x) / dd; k.fy = (d.y - k.y) / dd; inp.throw = true; };
    if (k.i === 3 && a.mode === 'flee' && k.throwCd <= 0 && dd < 240 && clear(k, d)) { aim(); return inp; }
    if (a.mode === 'hunt' && dd < 210) { if (k.throwCd <= 0 && clear(k, d)) { aim(); a.t = 0; } else if (k.throwCd > 1.5) a.t = 0; }
    if (a.mode === 'prank') { if (a.s.on) a.t = 0; else if (dist(k, a.goal) < 16) { inp.act = true; return inp; } }
    if (a.mode === 'idle' || (a.goal && dist(k, a.goal) < 14)) { if (a.mode !== 'prank') a.t = Math.min(a.t, .3 + this.rnd() * .5); return inp; }
    if (k.throwCd <= 0 && dd < 260 && dd > 70 && this.rnd() < dt * .35 * b && clear(k, d)) { aim(); return inp; }
    return Object.assign(inp, this.steer(k, a.goal));
  }
  botDoc(dt) {
    const d = this.doc, a = d.ai; if (d.pick) return d.pick.t < .7 / this.skill ? {} : { pick: d.pick.opts.indexOf(this.rnd() < .2 / this.skill ? d.pick.opts[Math.floor(this.rnd() * 3)] : d.pick.k.need) };
    if (d.ch) { a.rest = this.idle; return {}; }
    a.rest = (a.rest || 0) - dt; if (a.rest > 0) return {};
    a.re = (a.re || 0) - dt;
    if (!a.job || a.re <= 0) {
      const jobs = [], mad = d.rage > 0;
      if (!mad) { for (const s of this.spots) if (s.on) jobs.push({ p: s, w: s.two ? 420 : 260, act: 1 }); for (const q of this.traps) if (dist(q, d) < 170) jobs.push({ p: q, w: 190, act: 1, r: 52 }); }
      for (const k of this.kids) { if (mad) { if (!k.calm) jobs.push({ p: k, w: 300, k, r: 8 }); continue; } if (k.med === 2) jobs.push({ p: k, w: 420, act: 1, r: 76 }); else if (k.med === 1 && d.tray) jobs.push({ p: k, w: 330, act: 1, r: 76 }); if (!k.calm && !(k.hid > 0 && dist(k, d) > 150)) jobs.push({ p: k, w: 230, k, r: 8 }); }
      if (!mad && this.med.on && !d.tray && this.kids.some(k => k.med === 1)) jobs.push({ p: CAB, w: 420, act: 1 });
      if (!mad && this.tea.ready && d.nerve > 55) jobs.push({ p: TEA, w: 260, act: 1 });
      if (!mad && this.phone.ring > 0) jobs.push({ p: PHONE, w: 240, act: 1 });
      jobs.forEach(j => j.s = j.w - dist(d, j.p) + (a.job && a.job.p === j.p ? 70 : 0)); jobs.sort((x, y) => y.s - x.s);
      a.job = jobs[0]; a.re = .7; a.wait = .22 / this.skill;
    }
    const j = a.job; if (!j) return {};
    if (dist(d, j.p) > (j.r || 30)) { const o = this.steer(d, j.p), q = dist(d, j.p); if (j.k && q < 115 && q > 60 && this.rnd() < dt * 1.6 * this.skill) o.dash = true; return o; }
    a.wait -= dt; if (a.wait > 0) return {};
    if (j.k) { a.job = null; return {}; }
    if (!this.docContext()) a.job = null; else a.re = .5;
    return { act: true };
  }

  step(dt, input) {
    if (this.over) return;
    const d = this.doc, L = this, one = input || {}, IN = this.online ? one : this.human === 'doc' ? { doc: one } : this.human === 'kid' ? { ['k' + this.mi]: one } : {};
    if (this.wait && (d.pick || d.ch)) { // tek kişilik: seçim boyunca saat, kaos ve diğer çocuklar bekler
      d.v = 0; if (d.pick) { d.pick.t += dt; const i = d.bot ? this.botDoc(dt) : one; if (i.pick != null) this.choose(i.pick); return; }
      d.ch.t += dt; if (d.ch.t >= d.ch.dur) this.treat(); return;
    }
    this.t += dt; this.comboT -= dt;
    // --- gece olayları ---
    if (this.phone.ring > 0) { this.phone.ring -= dt; if (this.phone.ring <= 0) { this.addChaos(5); this.phone.next = this.t + 22; this.ev('say', { who: 'doc', text: 'Kim aradı acaba…' }); } }
    else if (this.t > this.phone.next) { this.phone.ring = 14; this.phone.next = 1e9; this.ev('phone'); }
    if (!this.tea.ready && this.t > this.tea.next) { this.tea.ready = true; this.ev('tea'); }
    const M = this.med;
    if (!M.on && M.idx < this.cfg.meds.length && this.t > this.cfg.meds[M.idx]) { M.on = true; M.left = this.online ? 26 : 34; M.idx++; this.kids.forEach(k => k.med = 1); this.ev('med'); }
    if (M.on) {
      M.left -= dt; const rest = this.kids.filter(k => k.med === 1 || k.med === 2).length;
      if (!rest) { M.on = false; d.tray = false; this.points(150, d); this.addChaos(-6); this.ev('meddone'); }
      else if (M.left <= 0) { M.on = false; d.tray = false; this.kids.forEach(k => { k.med = 0; k.cheek = 0; }); this.addChaos(rest * 5); this.ev('medfail', { n: rest }); }
    }
    // Herkes uyuduysa bir gürültü birini uyandırır: servis hiç boş kalmaz
    this.noteCd -= dt; this.quiet = this.kids.every(k => k.calm > 0) ? this.quiet + dt : 0;
    if (this.quiet > 4) { this.quiet = 0; const k = this.kids.reduce((a, b) => b.calm < a.calm ? b : a); k.calm = Math.min(k.calm, .4); this.ev('thunder', { k, n: Math.floor(this.rnd() * 3) }); }
    // Sinir: yavaşça iner, yanında ağlayan varsa artar
    if (d.rage > 0) { d.rage -= dt; if (d.rage <= 0) { d.rage = 0; d.nerve = 12; d.slow = 2; this.addChaos(3); this.ev('shame'); } }
    else { d.nerve = Math.max(0, d.nerve - dt * .35); for (const k of this.kids) if (k.cry > 0 && !k.held && dist(k, d) < 140) this.addNerve(dt * 1.8); }
    this.stepDoc(dt, d.bot ? this.botDoc(dt) : IN.doc || {});
    // --- çocuklar ---
    for (const s of this.spots) { s.who = 0; s.by.length = 0; s.cd -= dt; }
    for (const k of this.kids) this.stepKid(k, dt, IN[k.id] || {});
    for (const s of this.spots) {
      if (s.on) continue; const ok = s.two ? s.who >= 2 : s.who >= 1;
      s.prog = Math.max(0, Math.min(1, s.prog + (ok ? dt / (s.two ? 1.8 : 1.5) : -dt)));
      if (s.prog >= 1) { s.on = true; s.prog = 0; this.stats.prank++; for (const k of s.by) k.st.prank++; this.addChaos(s.two ? 9 : 4); this.ev('prank', { s, k: s.by[0] }); }
    }
    this.stepTraps(dt); this.stepShots(dt);
    // --- kaos ---
    let leak = 0; for (const s of this.spots) if (s.on) leak += s.leak; for (const k of this.kids) { if (!k.calm) leak += .1; if (k.cry > 0 && !k.held) leak += .7; } if (this.phone.ring > 0) leak += .4;
    const dolu = this.chaos >= 100;
    this.chaos = Math.max(0, Math.min(100, this.chaos + (leak * this.heat() - (this.online ? .35 : .5)) * dt));
    if (!this.rescued && (this.chaos >= 85 || dolu)) { // ilk iki gecede bir kerelik can simidi
      this.rescued = true; this.chaos = 40; for (const q of this.spots) if (q.on) { q.on = false; q.cd = 10; } for (const k of this.kids) if (k.cry > 0) { k.cry = 0; k.pat = 16; } this.phone.ring = 0; if (this.phone.next > 1e8) this.phone.next = this.t + 24; this.ev('rescue');
    }
    if (this.chaos >= 100 || (dolu && this.chaos > 90)) { this.chaos = 100; this.over = 'kids'; } else if (this.t >= this.cfg.dur) this.over = 'doc';
    if (this.over) { this.stars = this.over !== 'doc' ? 0 : this.chaos < 35 ? 3 : this.chaos < 65 ? 2 : 1; this.ev('over', { win: this.over }); }
  }

  stepDoc(dt, di) {
    const d = this.doc; d.hurt = Math.max(0, d.hurt - dt); this.ctx = null;
    const out = this.body(d, di, dt);
    if (d.pick) {
      d.pick.t += dt; if (di.pick != null) this.choose(di.pick);
      if (d.pick && this.online && d.pick.t > 8) { this.release(d.pick.k, 1.2); d.pick = null; this.ev('cut'); }
      return;
    }
    if (d.ch) { d.ch.t += dt; if (d.ch.t >= d.ch.dur) this.treat(); return; }
    if (out === 'lunge') this.ev('lunge');
    if (d.stun > 0 || d.slipT > 0) { d.actT = 0; d.actKey = ''; return; }
    const c = !d.busy && this.docTarget();
    if (c && d.rage > 0) { // bağırmak işe yarar ama kısa sürer: çocuk az uyur, ağlayarak kalkar
      this.bed(c, c.bot ? (this.online ? 5 : 9) : BED); c.scared = true; this.stats.scare++; this.addChaos(-3); this.points(30, c); this.ev('scare', { k: c });
    } else if (c) {
      d.lungeT = 0; c.hid = 0; c.still = 0; d.fx = (c.x - d.x) / (dist(c, d) || 1); d.fy = (c.y - d.y) / (dist(c, d) || 1); c.held = 1; c.wrig = 0; c.actT = 0; c.dashT = 0; c.dodgeT = 0; c.slipT = 0; c.st.caught++;
      d.pick = { k: c, opts: this.options(c.need), bad: [], t: 0 }; this.ev('catch', { k: c }); return;
    } else if (out === 'miss') { d.stun = .45; this.addNerve(9); this.ev('miss'); return; }
    const ctx = this.ctx;
    if (d.busy && ctx) {
      if (d.actKey !== ctx.key) { d.actKey = ctx.key; d.actT = 0; }
      d.actT += dt; d.actDur = ctx.dur; if (ctx.k) ctx.k.stun = Math.max(ctx.k.stun, .12);
      if (d.actT >= ctx.dur) { d.actT = 0; d.actKey = ''; d.auto = ''; this.finish(ctx); }
    } else { d.actT = 0; d.actKey = ''; }
  }

  stepKid(k, dt, inp) {
    const d = this.doc; k.throwCd -= dt; k.decoy -= dt; k.grace -= dt; k.trapCd -= dt; k.cryCd -= dt;
    if (this.online) { k.hist.push(k.x, k.y); if (k.hist.length > 6) k.hist.splice(0, 2); }
    if (k.med === 2) { k.cheek -= dt; if (k.cheek <= 0) { k.med = 1; this.stats.spit++; k.st.spit++; this.addChaos(5); this.addNerve(12); this.ev('spit', { k }); } }
    if (k.calm > 0) {
      this.body(k, inp, dt); k.calm -= dt; const h = HOMES[k.i];
      if (k.zip > 0) { k.zip = Math.max(0, k.zip - dt); const p = 1 - k.zip / .45, e = p * p * (3 - 2 * p); k.x = k.zx + (h.x - k.zx) * e; k.y = k.zy + (h.y - k.zy) * e; k.v = 1; }
      else if (dist(k, h) > 8) { const m = this.steer(k, h); this.move(k, m.mx, m.my, 260, dt); } else { k.v = 0; k.fx = 0; k.fy = 1; }
      if (k.calm <= 0) this.wake(k); return;
    }
    if (k.held) { // doktorun elinde: çırpınan kurtulabilir (yalnız çevrimiçi ve çocuk modunda)
      this.body(k, inp, dt); if (!d.pick || d.pick.k !== k || this.wait) return;
      k.wrig = Math.max(0, k.wrig + (k.bot ? dt * (.16 + this.night * .04) : (inp.tap && k.tapCd <= 0 ? .07 : 0) - dt * .08)); k.tapCd = inp.tap && k.tapCd <= 0 ? .095 : k.tapCd - dt; k.wrig = Math.min(1, k.wrig);
      if (k.wrig >= 1) { this.release(k, 1.3); d.pick = null; d.stun = .5; k.st.esc++; this.addNerve(10); this.ev('escape', { k }); } return;
    }
    // Mızmızlanma: ilgisiz kalan çocuk ağlar, ağlama yakındakilere bulaşır
    if (k.cry > 0) { k.cry -= dt; if (k.cry <= 0) { k.cry = 0; k.pat = 12 + this.rnd() * 12; } else for (const q of this.kids) if (q !== k && !q.calm && !q.cry && dist(q, k) < 150) q.pat -= dt * 1.5; }
    else if (k.bot && k.med !== 2 && k.stun <= 0) { k.pat -= dt; if (k.pat <= 0) this.startCry(k, this.online ? 7 : 11); }
    const free = k.stun <= dt && k.slipT <= 0, i = k.bot ? (free ? this.botKid(k, dt) : {}) : inp;
    if (k.bot && k.i === 2 && free && k.dashCd <= 0 && k.grace <= 0 && !k.cry && dist(k, d) < 84 && !d.pick && !d.ch) { const q = dist(k, d) || 1, w = this.rnd() < .5 ? 1 : -1; k.dodgeT = .24; k.dx = -(k.y - d.y) / q * w; k.dy = (k.x - d.x) / q * w; k.dashCd = 4.5; this.ev('dodge', { k }); }
    // Pamuk oyuncusu kıpırdamadan durursa sepete saklanır
    if (k.human && k.i === 1) { const go = Math.hypot(i.mx || 0, i.my || 0) > .15 || i.act || i.throw || i.dash || i.cry || k.cry > 0 || k.stun > 0; if (go) { k.still = 0; k.hid = 0; } else { k.still += dt; if (!k.hid && k.still > .9 && dist(k, d) > 130) { k.hid = 1; this.ev('hide', { k }); } } }
    this.kctx = null; const out = this.body(k, i, dt); if (out) this.ev(out, { k });
    if (k.stun > 0 || k.slipT > 0 || k.dodgeT > 0) { k.actT = 0; return; }
    const c = this.kctx; if (c) { c.s.who++; c.s.by.push(k); k.actKey = c.key; k.actT = 1; } else { k.actT = 0; k.actKey = ''; }
    if (i.cry && k.cryCd <= 0 && !k.cry) { k.cryCd = 12; this.startCry(k, 4.5); }
    if (i.trap && this.canTrap(k)) { k.trapCd = 7; this.traps.push({ id: this.nid++, kind: TRAPS[k.i], x: k.x, y: k.y + 6, by: k.id, arm: .5, left: 28 }); this.ev('trap', { k, kind: TRAPS[k.i] }); }
    if (i.throw && k.throwCd <= 0) {
      if (k.human) { const e = dist(k, d); if (e < 330 && clearShot(k, d)) { k.fx = (d.x - k.x) / (e || 1); k.fy = (d.y - k.y) / (e || 1); } } // yakındaysa doktora kendisi nişan alır
      k.throwCd = k.bot ? 5.2 / this.cfg.brain : k.i === 3 ? 1.3 : 2.1; this.shots.push({ id: this.nid++, x: k.x + k.fx * 16, y: k.y + k.fy * 16, vx: k.fx * 430, vy: k.fy * 430, t: .75, by: k, kind: Math.floor(this.rnd() * 3), r: 0 }); this.ev('throw', { k });
    }
  }
  wake(k) { // uyanış: başında bekleyen doktor yatakta yastık bulur
    const d = this.doc; k.calm = 0; k.zip = 0; k.grace = k.human ? 1.8 : 1.4; k.ai.t = 0; k.ai.mode = 'idle'; k.ai.brave = 1; k.dashCd = 0;
    if (dist(k, d) < 240) { const far = HIDES.slice().sort((p, q) => dist(q, d) - dist(p, d)), h = far[Math.floor(this.rnd() * 3)]; k.decoy = 5; k.x = h.x; k.y = h.y; k.ai.np = null; this.addNerve(12); this.ev('decoy', { k }); }
    else this.ev('awake', { k });
    if (k.scared) { k.scared = false; this.startCry(k, k.human ? 2.5 : 7); }
  }
  bed(k, sec) { k.held = 0; k.wrig = 0; k.calm = k.calmMax = sec; k.cry = 0; k.hid = 0; k.still = 0; k.actT = 0; k.slipT = 0; k.dodgeT = 0; k.dashT = 0; k.stun = 0; k.ai.mode = 'idle'; k.ai.t = .5; k.ai.np = null; if (k.human) { k.zip = .45; k.zx = k.x; k.zy = k.y; } }

  stepTraps(dt) {
    const d = this.doc;
    this.traps = this.traps.filter(q => {
      q.arm = Math.max(0, q.arm - dt); q.left -= dt; if (q.left <= 0) return false; if (q.arm > 0) return true;
      const own = this.kids.find(k => k.id === q.by), hit = o => { o.slipT = q.kind === 'araba' ? .6 : 0; const m = Math.hypot(o.fx, o.fy) || 1; o.sx = o.fx / m; o.sy = o.fy / m; };
      if (!d.pick && !d.ch && d.slipT <= 0 && dist(q, d) < (q.kind === 'sabun' ? 40 : 28)) {
        if (q.kind === 'sabun') { if (!q.used) { q.used = 1; q.left = Math.min(q.left, 7); own && own.st.trap++; this.stats.trap++; this.addNerve(8); this.ev('sabun', { k: own }); } return true; }
        if (q.kind === 'araba') { hit(d); d.lungeT = 0; } else { d.stun = .4; d.tea = 0; if (d.tray) { d.tray = false; } }
        d.actT = 0; d.auto = ''; own && own.st.trap++; this.stats.trap++; this.addNerve(13); this.addChaos(2); this.ev(q.kind === 'araba' ? 'slip' : 'duck', { x: q.x, y: q.y, who: 'doc', k: own }); return false;
      }
      if (q.kind === 'araba') for (const k of this.kids) if (k.id !== q.by && !k.calm && !k.held && !(k.hid > 0) && k.slipT <= 0 && k.v > .3 && dist(q, k) < 24) { hit(k); this.ev('slip', { x: q.x, y: q.y, who: k.id, k: own }); return false; }
      return true;
    });
  }
  stepShots(dt) {
    const d = this.doc, L = this;
    this.shots = this.shots.filter(o => {
      o.t -= dt; o.x += o.vx * dt; o.y += o.vy * dt; o.r += dt * 11;
      if (o.t <= 0 || WALLS.some(s => o.x > s.x && o.x < s.x + s.w && o.y > s.y && o.y < s.y + s.h) || o.x < 32 || o.x > 1248 || o.y < 108 || o.y > 692) { L.ev('land', { x: o.x, y: o.y, kind: o.kind }); return false; }
      if (dist(o, d) < 30 && !(d.hurt > 0)) {
        if (d.rage > 0) { L.ev('land', { x: o.x, y: o.y, kind: o.kind }); return false; }
        // Elindeki çocuğu ilk isabet gevşetir, çırpınma ya da ikinci isabet kurtarır
        const h = d.pick; if (h) { h.k.wrig += .6; if (h.k.wrig >= 1) { L.release(h.k, .9); d.pick = null; if (o.by !== h.k) o.by.st.free++; L.ev('cut', { k: h.k, by: o.by.id }); } }
        if (!d.pick && !d.ch) d.stun = .5; d.hurt = d.pick ? 1.2 : 2.6; d.actT = 0; d.auto = ''; L.combo = 0; L.stats.hit++; o.by.st.hit++; L.addChaos(3); L.addNerve(16); L.ev('hit', { x: d.x, y: d.y, who: 'doc', kind: o.kind }); return false;
      }
      for (const k of L.kids) if (k !== o.by && !k.calm && !(k.hid > 0) && !k.held && dist(o, k) < 28) { k.stun = .7; L.addChaos(2); L.ev('hit', { x: k.x, y: k.y, who: k.id, kind: o.kind }); if (k.bot) { k.ai.mode = 'idle'; k.ai.t = .1; k.throwCd = Math.min(k.throwCd, .8); } return false; }
      return true;
    });
  }
  startCry(k, t) { k.cry = t; k.hid = 0; this.stats.cry++; k.st.cry++; this.ev('cry', { k }); }
  treat() {
    const c = this.doc.ch, k = c.k; this.doc.ch = null; if (!this.online) for (const q of this.kids) if (q !== k) q.grace = Math.max(q.grace, 1); // kartlar üst üste açılmasın
    this.bed(k, k.human ? BED : this.cfg.calm - (this.online ? 1 : 3) + this.rnd() * (this.online ? 2 : 6)); k.pat = 16 + this.rnd() * 14;
    this.stats.calm++; if (!c.miss) this.stats.first++; this.addChaos(this.online ? -7 : -8); this.addNerve(-6); this.points(100 >> c.miss, k); this.ev('calm', { k, tool: c.tool }); k.need = this.newNeed();
  }
  finish(c) {
    const d = this.doc; d.ai.job = null;
    if (c.type === 'note') { this.noteCd = 7; this.addNerve(-10); this.points(40, d); this.ev('note'); }
    if (c.type === 'fix') { c.s.on = false; c.s.cd = 9; this.stats.fix++; this.addChaos(-3); this.points(50, d); this.ev('fix', { s: c.s }); }
    if (c.type === 'trap') { this.traps = this.traps.filter(q => q !== c.q); this.points(30, d); this.addNerve(-3); this.ev('clean', { x: c.q.x, y: c.q.y }); }
    if (c.type === 'cab') { d.tray = true; this.ev('tray'); }
    if (c.type === 'phone') { this.phone.ring = 0; this.phone.next = this.t + 26 + this.rnd() * 10; this.addChaos(-2); this.points(60, d); this.ev('answer'); }
    if (c.type === 'tea') { this.tea.ready = false; this.tea.next = this.t + 34; d.tea = 8; this.addNerve(-40); this.ev('sip'); }
    if (c.type === 'give') {
      const k = c.k; if (!k.calm && (!k.bot || this.rnd() < .34 + this.night * .08)) { k.med = 2; k.cheek = 6; k.ai.t = 0; this.ev('cheek', { k }); } else this.swallow(k);
    }
    if (c.type === 'check') this.swallow(c.k);
  }
  swallow(k) { k.grace = Math.max(k.grace, 1.2); k.med = 3; k.cheek = 0; this.stats.med++; this.addChaos(-3); this.points(70, k); this.ev('swallow', { k }); }

  result() {
    const s = this.stats, P = [{ kim: 'doc', ch: 5, name: this.doc.name, human: this.doc.human, st: { ...s }, puan: s.calm * 100 + s.first * 50 + s.fix * 40 + s.med * 50 + s.scare * 20 }];
    for (const k of this.kids) { const q = k.st; P.push({ kim: k.id, ch: k.i, name: k.name, human: k.human, st: { ...q }, puan: q.prank * 100 + q.hit * 60 + q.trap * 80 + q.free * 70 + q.esc * 50 + q.spit * 60 + q.cry * 15 }); }
    // Gecenin yıldızı: kazanan tarafın en iyisi
    const side = P.filter(p => (p.kim === 'doc') === (this.over === 'doc')), y = side.reduce((a, b) => b.puan > a.puan ? b : a), q = y.st;
    let unvan = 'Nöbetin kahramanı', neden = `${s.calm} çocuğu yatağına yolladı`;
    if (y.kim !== 'doc') { const A = [['Baş belası', q.prank, 1, n => `${n} yaramazlık yaptı`], ['Terlik şampiyonu', q.hit, .8, n => `doktoru ${n} kez vurdu`], ['Tuzak ustası', q.trap, 1.3, n => `doktoru ${n} kez tuzağa düşürdü`], ['Kurtarıcı', q.free, 1.4, n => `${n} arkadaşını kurtardı`], ['Elden kaçan', q.esc, 1.2, n => `doktorun elinden ${n} kez kaçtı`], ['Dil altı uzmanı', q.spit, 1.5, n => `${n} kez ilacı tükürdü`], ['Ağlama birincisi', q.cry, .5, n => `${n} kez ortalığı ayağa kaldırdı`]].filter(a => a[1]).sort((a, b) => b[1] * b[2] - a[1] * a[2])[0]; [unvan, neden] = A ? [A[0], A[3](A[1])] : ['Uslu çocuk', 'hiçbir şeye karışmadı, güya']; }
    const tip = this.over === 'doc' ? '' : s.fix < 4 ? 'Açık kalan TV, zil ve sebil kaosu sürekli büyütür.' : s.cry > 6 ? 'Önce ağlayanları yakala, ağlama bulaşır.' : 'Sinir dolmadan çay iç ya da epikriz yaz.';
    return { win: this.over, night: this.night, online: this.online, stars: this.stars || 0, score: this.score, chaos: Math.round(this.chaos), t: Math.round(this.t), players: P, yildiz: { kim: y.kim, unvan, neden }, tip };
  }

  // --- ağ paketi: alan listeleri iki uçta aynı ---
  initPack() { return { night: this.night, dur: this.cfg.dur, doc: { name: this.doc.name, human: this.doc.human }, kids: this.kids.map(k => ({ ch: k.i, name: k.name, human: k.human })) }; }
  pack() {
    if (this.pk && this.pk.at === this.t) return this.pk.p; // aynı tikte herkese aynı paket
    const d = this.doc, idx = k => this.kids.indexOf(k), n2 = v => Math.round(v * 100) / 100;
    const p = { T: n2(this.t), c: n2(this.chaos), sc: this.score, d: enc(d, DF), k: this.kids.map(k => enc(k, KF)),
      sp: this.spots.map(s => (s.on ? 1000 : 0) + (s.cd > 0 ? 500 : 0) + Math.round(s.prog * 100)), w: this.spots.map(s => s.who).join(''),
      sh: this.shots.map(o => [o.id, Math.round(o.x), Math.round(o.y), n2(o.r), o.kind]), tr: this.traps.map(q => [q.id, TKIND.indexOf(q.kind), Math.round(q.x), Math.round(q.y), +q.by.slice(1), q.arm > 0 ? 1 : 0]),
      m: [n2(Math.max(0, this.phone.ring)), this.tea.ready ? 1 : 0, this.med.on ? 1 : 0, this.noteCd <= 0 ? 1 : 0, this.quiet > 0 ? 1 : 0] };
    if (d.pick) p.pi = [idx(d.pick.k), d.pick.k.need, d.pick.opts, d.pick.bad, n2(d.pick.t)];
    if (d.ch) p.ch = [idx(d.ch.k), d.ch.tool, n2(d.ch.t), d.ch.dur];
    if (this.events.length) p.e = this.events.filter(e => e.type !== 'pts' || e.v > 0).map(e => { const o = { ...e }; if (e.k) o.k = idx(e.k); if (e.s) o.s = this.spots.indexOf(e.s); if (o.x != null) { o.x = Math.round(o.x); o.y = Math.round(o.y); } return o; });
    this.pk = { at: this.t, p }; return p;
  }
  // Telefondaki seyirlik kopya: paketle beslenir, body() ve bağlam işlevleri aynen çalışır
  static view(init, you) {
    const S = new Sim(init.night, null, 1, { online: true, doc: init.doc, kids: init.kids }); S.view = true; S.cfg = { ...S.cfg, dur: init.dur }; S.human = you === 'doc' ? 'doc' : 'kid'; S.me = you; S.mi = you === 'doc' ? 0 : +you.slice(1); S.flash = 0; return S;
  }
  apply(p) {
    const d = this.doc; this.t = p.T; this.chaos = p.c; this.score = p.sc; dec(d, p.d, DF); this.kids.forEach((k, n) => { if (p.k[n]) { dec(k, p.k[n], KF); k.bot = !k.human; } }); d.bot = !d.human;
    this.spots.forEach((s, n) => { const v = p.sp[n]; s.on = v >= 1000; s.cd = v % 1000 >= 500 ? 1 : 0; s.prog = v % 500 / 100; s.who = +p.w[n]; });
    this.shots = p.sh.map(a => ({ id: a[0], x: a[1], y: a[2], r: a[3], kind: a[4] })); this.traps = p.tr.map(a => ({ id: a[0], kind: TKIND[a[1]], x: a[2], y: a[3], by: 'k' + a[4], arm: a[5] ? .3 : 0 }));
    this.phone.ring = p.m[0]; this.tea.ready = !!p.m[1]; this.med.on = !!p.m[2]; this.noteCd = p.m[3] ? 0 : 1;
    d.pick = p.pi ? { k: this.kids[p.pi[0]], opts: p.pi[2], bad: p.pi[3], t: p.pi[4] } : null; if (p.pi) d.pick.k.need = p.pi[1];
    d.ch = p.ch ? { k: this.kids[p.ch[0]], tool: p.ch[1], t: p.ch[2], dur: p.ch[3] } : null;
    return (p.e || []).map(e => { const o = { ...e }; if (e.k != null) o.k = this.kids[e.k]; if (e.s != null) o.s = this.spots[e.s]; return o; });
  }
}
// [alan, ölçek]; ölçek 0 = doğru/yanlış
const TKIND = ['araba', 'sabun', 'ordek'];
const DF = [['x', 10], ['y', 10], ['fx', 100], ['fy', 100], ['v', 50], ['stun', 100], ['slow', 100], ['tea', 50], ['tray', 0], ['nerve', 10], ['rage', 100], ['lungeT', 100], ['lungeCd', 100], ['lx', 100], ['ly', 100], ['slipT', 100], ['sx', 100], ['sy', 100], ['hurt', 20], ['actT', 100], ['actDur', 100], ['human', 0]];
const KF = [['x', 10], ['y', 10], ['fx', 100], ['fy', 100], ['v', 50], ['stun', 100], ['calm', 100], ['held', 1], ['wrig', 100], ['hid', 10], ['tired', 50], ['dodgeT', 100], ['dx', 100], ['dy', 100], ['dashT', 100], ['dashCd', 100], ['slipT', 100], ['sx', 100], ['sy', 100], ['decoy', 10], ['med', 1], ['cheek', 50], ['cry', 50], ['cryCd', 10], ['throwCd', 50], ['trapCd', 10], ['grace', 50], ['zip', 100], ['human', 0]];
const enc = (o, F) => F.map(([f, q]) => { const v = o[f]; return q ? Math.round(Math.max(f === 'x' || f === 'y' || f.length === 2 ? -1e6 : 0, +v || 0) * q) : v ? 1 : 0; });
const dec = (o, a, F) => { for (let i = 0; i < F.length; i++) { const [f, q] = F[i]; o[f] = q ? a[i] / q : !!a[i]; } };
root.NobetSim = { Sim, WALLS, FURN, SPOTS, HOMES, NIGHTS, ONLINE, NAMES, TOOLS, CASES, TRAITS, PERKS, TRAPS, BED, HIDES, PHONE, CAB, TEA, PUDDLE, dist, inside };
})(typeof window !== 'undefined' ? window : globalThis);
