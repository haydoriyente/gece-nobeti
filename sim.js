// Oyunun kuralları. Çizim, ses ve dokunma burada YOK: aynı dosya ileride sunucuda da çalışır.
// Her oyuncu (insan ya da bot) yalnızca bir "girdi" yollar: {mx,my,act,pick,throw,dash,cry}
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
  // human: 'doc' | 'kid' | null (null: herkes bot)
  constructor(night, human, seed) {
    this.cfg = NIGHTS[night]; this.night = night; this.human = human; this.seed = seed || 1; this.skill = 1; this.idle = 0;
    if (human === 'kid') { this.cfg = { ...this.cfg, calm: 11, brain: [.8, 1, 1.2][night], sp: 184 }; this.skill = [.5, .65, .85][night]; this.idle = [1.6, 1.1, .7][night]; } // bot doktor geceden geceye ustalaşır
    // Doktor insansa ve oyun tek kişilikse: tedavi seçilirken servis bekler. Çok oyunculuda kapatılacak.
    this.wait = human === 'doc'; this.rescued = human !== 'doc' || night > 1; this.last = -1;
    this.t = 0; this.chaos = 12; this.score = 0; this.combo = 0; this.comboT = 0; this.over = null; this.events = [];
    this.stats = { calm: 0, first: 0, scare: 0, rage: 0, med: 0, fix: 0, hit: 0, prank: 0, spit: 0, cry: 0 };
    this.doc = { id: 'doc', x: 625, y: 300, fx: 0, fy: 1, v: 0, stun: 0, slow: 0, tea: 0, tray: false, ch: null, nerve: 0, rage: 0, lungeT: 0, lungeCd: 0, pick: null, auto: '', actKey: '', actT: 0, bot: human !== 'doc', ai: { wait: 0 } };
    const n = human === 'kid' ? 4 : this.cfg.kids;
    this.kids = Array.from({ length: n }, (_, i) => ({ id: 'k' + i, i, name: NAMES[i], x: HOMES[i].x, y: HOMES[i].y, fx: 0, fy: 1, v: 0, need: this.newNeed(),
      calm: 0, held: 0, stun: 0, grace: 0, pat: 9 + this.rnd() * 14, cry: 0, cryCd: 0, hid: 0, tired: 0, dodgeT: 0, scared: false, decoy: 0, throwCd: 2 + this.rnd() * 3, dashT: 0, dashCd: 0, med: 0, cheek: 0, actKey: '', actT: 0, bot: !(human === 'kid' && i === 0), ai: { t: 1 + i * 1.2, mode: 'idle' } }));
    this.spots = SPOTS.map(s => ({ ...s, on: false, prog: 0, who: 0, cd: 0 }));
    this.phone = { ring: 0, next: 16 }; this.tea = { ready: false, next: 22 };
    this.quiet = 0; this.noteCd = 6; this.med = { on: false, left: 0, idx: 0 }; this.shots = [];
  }
  rnd() { this.seed = (this.seed + 0x6D2B79F5) | 0; let t = Math.imul(this.seed ^ this.seed >>> 15, 1 | this.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  ev(type, o) { this.events.push(Object.assign({ type }, o)); }
  heat() { return this.human === 'kid' ? this.cfg.heatKid : this.cfg.heat; }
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
    if (tool === p.k.need) { d.ch = { k: p.k, tool, t: 0, dur: .8, miss: p.bad.length }; d.pick = null; this.ev('talk', { tool, k: p.k }); }
    else { p.bad.push(tool); p.t = 0; this.combo = 0; this.addNerve(7); this.ev('wrong', { k: p.k, tool }); }
  }
  addNerve(v) { const d = this.doc; if (d.rage > 0) return; d.nerve = Math.max(0, d.nerve + v); if (d.nerve >= 100) { d.nerve = 100; d.rage = 7; d.stun = 0; d.auto = ''; this.kids.forEach(k => { k.hid = 0; if (!k.calm && k.bot) { k.ai.mode = 'idle'; k.ai.t = 0; } }); this.ev('rage'); } }
  docTarget() { let b = null, bd = this.doc.lungeT > 0 ? 62 : this.doc.rage > 0 ? 58 : 48; for (const k of this.kids) { if (k.calm > 0 || k.held > 0 || k.grace > 0 || k.med === 2 || (k.med === 1 && this.doc.tray)) continue; const d = dist(k, this.doc); if (d < bd) { bd = d; b = k; } } return b; }
  // Doktorun tek "Yap" tuşu, yakındaki işe göre değişir
  docContext() {
    const d = this.doc; let b = null, bd = 92;
    for (const k of this.kids) { const e = dist(k, d); if (e < bd && (k.med === 2 || (k.med === 1 && d.tray))) { b = k; bd = k.med === 2 ? e - 40 : e; } }
    if (d.rage > 0) return null; // tepesi atmışken iş yapamaz
    if (b) return b.med === 2 ? { key: 'chk' + b.id, type: 'check', k: b, dur: .45, label: 'Ağzını aç bakayım' } : { key: 'giv' + b.id, type: 'give', k: b, dur: .55, label: 'İlacı ver' };
    if (this.med.on && !d.tray && dist(d, CAB) < 66) return { key: 'cab', type: 'cab', dur: .25, label: 'İlaç tepsisini al' };
    let s = null; bd = 66; for (const q of this.spots) { const e = dist(q, d); if (q.on && e < bd) { s = q; bd = e; } }
    if (s) return { key: 'fix' + s.id, type: 'fix', s, dur: s.two ? 1.4 : .8, label: s.fix };
    if (this.phone.ring > 0 && dist(d, PHONE) < 66) return { key: 'ph', type: 'phone', dur: 1, label: 'Telefonu aç' };
    if (this.tea.ready && dist(d, TEA) < 66) return { key: 'tea', type: 'tea', dur: .3, label: 'Çayı iç' };
    if (this.noteCd <= 0 && dist(d, PHONE) < 60) return { key: 'note', type: 'note', dur: 2.2, label: 'Epikriz yaz' };
    return null;
  }
  kidContext(k) { let s = null, bd = 60; for (const q of this.spots) { const e = dist(q, k); if (!q.on && q.cd <= 0 && e < bd) { s = q; bd = e; } } return s && { key: s.id, s, label: s.two ? s.name + ' (2 kişi)' : s.name }; }

  move(o, mx, my, sp, dt) {
    const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
    if (m > .15) { const q = Math.hypot(mx, my); o.fx = mx / q; o.fy = my / q; }
    o.v += ((m > .15 ? Math.min(1, m) : 0) - o.v) * Math.min(1, dt * 14);
    o.x += mx * sp * dt; o.y += my * sp * dt;
    for (let pass = 0; pass < 2; pass++) for (const s of (o.i === 4 ? WALLS : SOLID)) {
      const cx = Math.max(s.x, Math.min(o.x, s.x + s.w)), cy = Math.max(s.y, Math.min(o.y, s.y + s.h)), dx = o.x - cx, dy = o.y - cy, d = Math.hypot(dx, dy);
      if (d >= R) continue;
      if (d > .01) { o.x = cx + dx / d * R; o.y = cy + dy / d * R; } else o.y = s.y + s.h + R;
    }
    o.x = Math.max(32 + R, Math.min(1248 - R, o.x)); o.y = Math.max(108 + R, Math.min(692 - R, o.y));
  }
  steer(o, target) { const a = o.ai; if (o.i === 4 && clearW(o, target)) { const q = dist(o, target) || 1; return { mx: (target.x - o.x) / q, my: (target.y - o.y) / q }; } a.rp = (a.rp || 0) - 1; if (!a.np || a.rp <= 0 || dist(o, a.np) < 12) { a.np = nextPoint(o, target); a.rp = 14; } const dx = a.np.x - o.x, dy = a.np.y - o.y, d = Math.hypot(dx, dy) || 1; return { mx: dx / d, my: dy / d }; }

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
      if (free.length && r < .62 * b) {
        const s = free[Math.floor(this.rnd() * free.length)]; a.mode = 'prank'; a.s = s; a.goal = { x: s.x + (this.rnd() - .5) * 26, y: s.y + 4 }; a.t = 9;
        if (s.two) { const m = this.kids.find(q => q !== k && q.bot && !q.calm && q.ai.mode !== 'flee'); if (m) { m.ai.mode = 'prank'; m.ai.s = s; m.ai.goal = { x: s.x - 34, y: s.y }; m.ai.t = 9; m.ai.np = null; } }
      } else if (r < .85) { a.mode = 'hunt'; a.goal = d; a.t = 3; }
      else { a.mode = 'roam'; const p = ROAM[Math.floor(this.rnd() * ROAM.length)]; a.goal = { x: p[0], y: p[1] }; a.t = 3; }
    }
    if (a.mode === 'hide' && dist(k, a.goal) < 14) { k.hid = 9; a.mode = 'roam'; this.ev('hide', { k }); return inp; }
    if (k.i === 3 && a.mode === 'flee' && k.throwCd <= 0 && dd < 240 && clear(k, d)) { k.fx = (d.x - k.x) / dd; k.fy = (d.y - k.y) / dd; inp.throw = true; return inp; }
    if (a.mode === 'hunt' && dd < 210) { if (k.throwCd <= 0 && clear(k, d)) { k.fx = (d.x - k.x) / dd; k.fy = (d.y - k.y) / dd; inp.throw = true; a.t = 0; } else if (k.throwCd > 1.5) a.t = 0; }
    if (a.mode === 'prank') { if (a.s.on) a.t = 0; else if (dist(k, a.goal) < 16) { inp.act = true; return inp; } }
    if (a.mode === 'idle' || (a.goal && dist(k, a.goal) < 14)) { if (a.mode !== 'prank') a.t = Math.min(a.t, .3 + this.rnd() * .5); return inp; }
    if (k.throwCd <= 0 && dd < 260 && dd > 70 && this.rnd() < dt * .35 * b && clear(k, d)) { k.fx = (d.x - k.x) / dd; k.fy = (d.y - k.y) / dd; inp.throw = true; return inp; }
    return Object.assign(inp, this.steer(k, a.goal));
  }
  botDoc(dt) {
    const d = this.doc, a = d.ai; if (d.pick) return d.pick.t < .7 / this.skill ? {} : { pick: d.pick.opts.indexOf(this.rnd() < .2 / this.skill ? d.pick.opts[Math.floor(this.rnd() * 3)] : d.pick.k.need) };
    if (d.ch) { a.rest = this.idle; return {}; }
    a.rest = (a.rest || 0) - dt; if (a.rest > 0) return {};
    a.re = (a.re || 0) - dt;
    if (!a.job || a.re <= 0) {
      const jobs = [];
      const mad = d.rage > 0; if (!mad) for (const s of this.spots) if (s.on) jobs.push({ p: s, w: s.two ? 420 : 260, act: 1 });
      for (const k of this.kids) { if (mad) { if (!k.calm) jobs.push({ p: k, w: 300, k, r: 8 }); continue; } if (k.med === 2) jobs.push({ p: k, w: 420, act: 1, r: 76 }); else if (k.med === 1 && d.tray) jobs.push({ p: k, w: 330, act: 1, r: 76 }); if (!k.calm && k.hid <= 0) jobs.push({ p: k, w: 230, k, r: 8 }); }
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
    if (this.over) return; input = input || {};
    const d = this.doc, L = this;
    if (this.wait && (d.pick || d.ch)) { // tek kişilik: seçim boyunca saat, kaos ve diğer çocuklar bekler
      d.v = 0; if (d.pick) { d.pick.t += dt; const i = d.bot ? this.botDoc(dt) : input; if (i.pick != null) this.choose(i.pick); return; }
      d.ch.t += dt; if (d.ch.t >= d.ch.dur) this.treat(); return;
    }
    this.t += dt;
    this.comboT -= dt;
    // --- gece olayları ---
    if (this.phone.ring > 0) { this.phone.ring -= dt; if (this.phone.ring <= 0) { this.addChaos(5); this.phone.next = this.t + 22; this.ev('say', { who: 'doc', text: 'Kim aradı acaba…' }); } }
    else if (this.t > this.phone.next) { this.phone.ring = 14; this.phone.next = 1e9; this.ev('phone'); }
    if (!this.tea.ready && this.t > this.tea.next) { this.tea.ready = true; this.ev('tea'); }
    const M = this.med;
    if (!M.on && M.idx < this.cfg.meds.length && this.t > this.cfg.meds[M.idx]) { M.on = true; M.left = 34; M.idx++; this.kids.forEach(k => k.med = 1); this.ev('med'); }
    if (M.on) {
      M.left -= dt; const rest = this.kids.filter(k => k.med === 1 || k.med === 2).length;
      if (!rest) { M.on = false; d.tray = false; this.points(150, d); this.ev('meddone'); }
      else if (M.left <= 0) { M.on = false; d.tray = false; this.kids.forEach(k => { k.med = 0; k.cheek = 0; }); this.addChaos(rest * 5); this.ev('medfail', { n: rest }); }
    }
    // Herkes uyuduysa fırtına birini uyandırır: servis hiç boş kalmaz
    this.noteCd -= dt; this.quiet = this.kids.every(k => k.calm > 0) ? this.quiet + dt : 0;
    if (this.quiet > 4) { this.quiet = 0; const k = this.kids.reduce((a, b) => b.calm < a.calm ? b : a); k.calm = Math.min(k.calm, .4); this.ev('thunder', { k, n: Math.floor(this.rnd() * 3) }); }
    // Sinir: yavaşça iner, yanında ağlayan varsa artar
    if (d.rage > 0) { d.rage -= dt; if (d.rage <= 0) { d.rage = 0; d.nerve = 15; d.slow = 2; this.addChaos(3); this.ev('shame'); } }
    else { d.nerve = Math.max(0, d.nerve - dt * .45); for (const k of this.kids) if (k.cry > 0 && !k.held && dist(k, d) < 140) this.addNerve(dt * 1.8); }
    d.lungeCd -= dt;
    // --- doktor ---
    d.stun = Math.max(0, d.stun - dt); d.slow = Math.max(0, d.slow - dt); d.tea = Math.max(0, d.tea - dt); d.hurt = Math.max(0, (d.hurt || 0) - dt);
    let di = d.bot ? this.botDoc(dt) : (this.human === 'doc' ? input : {}), ctx = null;
    if (d.pick) { d.pick.t += dt; d.v *= .8; if (di.pick != null) this.choose(di.pick); }
    else if (d.ch) { d.ch.t += dt; d.v *= .8; if (d.ch.t >= d.ch.dur) this.treat();
    } else if (d.stun <= 0) {
      ctx = this.docContext(); let sp = d.rage > 0 ? 325 : d.slow > 0 ? 130 : d.tea > 0 ? 285 : 226; const wet = this.spots[3].on && dist(d, PUDDLE) < PUDDLE.r; if (wet) sp *= .5;
      if (di.act && ctx) d.auto = ctx.key; else if (!ctx || d.auto !== ctx.key) d.auto = ''; // tek dokunuş yeter
      const busy = ctx && d.auto === ctx.key; if (di.dash && d.lungeCd <= 0 && !busy) { d.lungeT = .3; d.lungeCd = d.rage > 0 ? .8 : 2.6; d.lx = d.fx; d.ly = d.fy; this.ev('lunge'); }
      if (d.lungeT > 0) { this.move(d, d.lx, d.ly, 560, dt); d.lungeT -= dt; if (d.lungeT <= 0 && !this.docTarget() && d.rage <= 0) { d.stun = .45; this.addNerve(9); this.ev('miss'); } }
      else this.move(d, di.mx || 0, di.my || 0, busy ? 40 : sp, dt);
      const c = !busy && this.docTarget();
      if (c && d.rage > 0) { // bağırmak işe yarar ama kısa sürer: çocuk az uyur, ağlayarak kalkar
        c.calm = c.bot ? 9 : 6; c.scared = true; c.cry = 0; c.hid = 0; c.actT = 0; c.ai.np = null; this.stats.scare++; this.addChaos(-3); this.points(30, c); this.ev('scare', { k: c });
      } else if (c) { d.lungeT = 0; c.hid = 0; d.fx = (c.x - d.x) / (dist(c, d) || 1); d.fy = (c.y - d.y) / (dist(c, d) || 1); c.held = 1; c.actT = 0; c.dashT = 0; d.pick = { k: c, opts: this.options(c.need), bad: [], t: 0 }; this.ev('catch', { k: c }); }
      if (busy) {
        if (d.actKey !== ctx.key) { d.actKey = ctx.key; d.actT = 0; }
        d.actT += dt; d.actDur = ctx.dur; if (ctx.k) ctx.k.stun = Math.max(ctx.k.stun, .12);
        if (d.actT >= ctx.dur) { d.actT = 0; d.actKey = ''; d.auto = ''; this.finish(ctx); }
      } else { d.actT = 0; d.actKey = ''; }
    } else d.v *= .8;
    // --- çocuklar ---
    for (const s of this.spots) { s.who = 0; s.cd -= dt; }
    for (const k of this.kids) {
      k.throwCd -= dt; k.dashCd -= dt; k.dashT -= dt; k.tired -= dt; k.dodgeT -= dt; k.decoy -= dt; k.grace -= dt; k.stun = Math.max(0, k.stun - dt);
      if (k.med === 2) { k.cheek -= dt; if (k.cheek <= 0) { k.med = 1; this.stats.spit++; this.addChaos(5); this.addNerve(12); this.ev('spit', { k }); } }
      if (k.calm > 0) {
        k.calm -= dt; const h = HOMES[k.i]; if (dist(k, h) > 8) { const m = this.steer(k, h); this.move(k, m.mx, m.my, 230, dt); } else { k.v = 0; k.fx = 0; k.fy = 1; }
        if (k.calm <= 0) { // uyanış: başında bekleyen doktor yatakta yastık bulur
          k.calm = 0; k.grace = 1.4; k.ai.t = 0; k.ai.mode = 'idle'; k.ai.brave = 1; k.dashCd = 0;
          if (k.bot && dist(k, d) < 240) { const far = HIDES.slice().sort((p, q) => dist(q, d) - dist(p, d)), h = far[Math.floor(this.rnd() * 3)]; k.decoy = 5; k.x = h.x; k.y = h.y; k.ai.np = null; this.addNerve(15); this.ev('decoy', { k }); }
          else this.ev('awake', { k });
          if (k.scared) { k.scared = false; this.startCry(k, 7); }
        } continue;
      }
      if (k.held || k.stun > 0) { k.v *= .8; k.actT = 0; continue; }
      // Mızmızlanma: ilgisiz kalan çocuk ağlar, ağlama yakındakilere bulaşır
      k.cryCd -= dt;
      if (k.cry > 0) { k.cry -= dt; if (k.cry <= 0) { k.cry = 0; k.pat = 12 + this.rnd() * 12; } else for (const q of this.kids) if (q !== k && !q.calm && !q.cry && dist(q, k) < 150) q.pat -= dt * 1.5; }
      else if (k.bot && k.med !== 2) { k.pat -= dt; if (k.pat <= 0) this.startCry(k, 11); }
      const i = k.bot ? this.botKid(k, dt) : input, c = i.act ? this.kidContext(k) : null;
      if (k.bot && k.i === 2 && k.dashCd <= 0 && k.grace <= 0 && !k.cry && dist(k, d) < 84 && !d.pick && !d.ch) { const q = dist(k, d) || 1, w = this.rnd() < .5 ? 1 : -1; k.dodgeT = .24; k.dx = -(k.y - d.y) / q * w; k.dy = (k.x - d.x) / q * w; k.dashCd = 4.5; this.ev('dodge', { k }); }
      if (k.dodgeT > 0) { this.move(k, k.dx, k.dy, 430, dt); continue; }
      if (i.dash && k.dashCd <= 0) { k.dashT = k.i === 0 && k.bot ? .5 : .32; k.dashCd = k.i === 0 && k.bot ? 3.4 : 3; if (k.i === 0 && k.bot) k.tired = 1.9; this.ev('dash', { k }); }
      if (i.cry && k.cryCd <= 0 && !k.cry) { k.cryCd = 13; this.startCry(k, 4.5); }
      this.move(k, i.mx || 0, i.my || 0, c ? 30 : k.cry > 0 ? 150 : k.dashT > 0 ? 430 : k.tired > 0 ? 95 : k.bot ? this.cfg.sp : 212, dt);
      if (c) { c.s.who++; k.actKey = c.key; k.actT = 1; } else { k.actT = 0; k.actKey = ''; }
      if (i.throw && k.throwCd <= 0) { k.throwCd = k.bot ? 5.2 / this.cfg.brain : 2; this.shots.push({ x: k.x + k.fx * 16, y: k.y + k.fy * 16, vx: k.fx * 430, vy: k.fy * 430, t: .75, by: k, kind: Math.floor(this.rnd() * 3), r: 0 }); this.ev('throw', { k }); }
    }
    for (const s of this.spots) {
      if (s.on) continue; const ok = s.two ? s.who >= 2 : s.who >= 1;
      s.prog = Math.max(0, Math.min(1, s.prog + (ok ? dt / (s.two ? 1.8 : 1.5) : -dt)));
      if (s.prog >= 1) { s.on = true; s.prog = 0; this.stats.prank++; this.addChaos(s.two ? 9 : 4); this.ev('prank', { s }); }
    }
    // --- fırlatılan eşyalar ---
    this.shots = this.shots.filter(o => {
      o.t -= dt; o.x += o.vx * dt; o.y += o.vy * dt; o.r += dt * 11;
      if (o.t <= 0) { L.ev('land', { x: o.x, y: o.y, kind: o.kind }); return false; }
      if (WALLS.some(s => o.x > s.x && o.x < s.x + s.w && o.y > s.y && o.y < s.y + s.h) || o.x < 32 || o.x > 1248 || o.y < 108 || o.y > 692) { L.ev('land', { x: o.x, y: o.y, kind: o.kind }); return false; }
      if (dist(o, d) < 30 && !(d.hurt > 0)) {
        if (d.rage > 0) { L.ev('land', { x: o.x, y: o.y, kind: o.kind }); return false; }
        const h = d.ch || d.pick; if (h) { h.k.held = 0; h.k.grace = .9; d.ch = d.pick = null; L.ev('cut'); }
        d.stun = .55; d.hurt = 1.8; d.actT = 0; d.auto = ''; L.combo = 0; L.stats.hit++; L.addChaos(3); L.addNerve(20); L.ev('hit', { x: d.x, y: d.y, who: 'doc', kind: o.kind }); return false;
      }
      for (const k of L.kids) if (k !== o.by && !k.calm && !(k.hid > 0) && !k.held && dist(o, k) < 28) { k.stun = .7; L.addChaos(2); L.ev('hit', { x: k.x, y: k.y, who: k.id, kind: o.kind }); if (k.bot) { k.ai.mode = 'idle'; k.ai.t = .1; k.throwCd = Math.min(k.throwCd, .8); } return false; }
      return true;
    });
    // --- kaos ---
    let leak = 0; for (const s of this.spots) if (s.on) leak += s.leak; leak += this.kids.filter(k => !k.calm).length * .1; if (this.phone.ring > 0) leak += .4; for (const k of this.kids) if (k.cry > 0 && !k.held) leak += k.bot ? .7 : 1.8;
    this.chaos = Math.max(0, Math.min(100, this.chaos + (leak * this.heat() - .5) * dt));
    if (!this.rescued && this.chaos >= 85) { // ilk iki gecede bir kerelik can simidi
      this.rescued = true; this.chaos = 40; for (const q of this.spots) if (q.on) { q.on = false; q.cd = 10; } for (const k of this.kids) if (k.cry > 0) { k.cry = 0; k.pat = 16; } this.phone.ring = 0; if (this.phone.next > 1e8) this.phone.next = this.t + 24; this.ev('rescue');
    }
    if (this.chaos >= 100) this.over = 'kids'; else if (this.t >= this.cfg.dur) this.over = 'doc';
    if (this.over) { this.stars = this.over !== 'doc' ? 0 : this.chaos < 35 ? 3 : this.chaos < 65 ? 2 : 1; this.ev('over', { win: this.over }); }
  }
  startCry(k, t) { k.cry = t; this.stats.cry++; this.ev('cry', { k }); }
  treat() {
    const d = this.doc, c = d.ch, k = c.k; d.ch = null; for (const q of this.kids) if (q !== k) q.grace = Math.max(q.grace, 1); // kartlar üst üste açılmasın
    k.held = 0; k.calm = k.bot ? this.cfg.calm - 3 + this.rnd() * 6 : 7; k.ai.mode = 'idle'; k.ai.t = .5; k.ai.np = null; k.cry = 0; k.pat = 16 + this.rnd() * 14;
    this.stats.calm++; if (!c.miss) this.stats.first++; this.addChaos(-8); this.addNerve(-7); this.points(100 >> c.miss, k); this.ev('calm', { k, tool: c.tool }); k.need = this.newNeed();
  }
  finish(c) {
    const d = this.doc; d.ai.job = null;
    if (c.type === 'note') { this.noteCd = 7; this.addNerve(-10); this.points(40, d); this.ev('note'); }
    if (c.type === 'fix') { c.s.on = false; c.s.cd = 9; this.stats.fix++; this.addChaos(-3); this.points(50, d); this.ev('fix', { s: c.s }); }
    if (c.type === 'cab') { d.tray = true; this.ev('tray'); }
    if (c.type === 'phone') { this.phone.ring = 0; this.phone.next = this.t + 26 + this.rnd() * 10; this.addChaos(-2); this.points(60, d); this.ev('answer'); }
    if (c.type === 'tea') { this.tea.ready = false; this.tea.next = this.t + 34; d.tea = 8; this.addNerve(-45); this.ev('sip'); }
    if (c.type === 'give') {
      const k = c.k; if (!k.bot || (!k.calm && this.rnd() < .34 + this.night * .08)) { k.med = 2; k.cheek = 6; k.ai.t = 0; this.ev('cheek', { k }); } else this.swallow(k);
    }
    if (c.type === 'check') this.swallow(c.k);
  }
  swallow(k) { k.grace = Math.max(k.grace, 1.2); k.med = 3; k.cheek = 0; this.stats.med++; this.addChaos(-3); this.points(70, k); this.ev('swallow', { k }); }
}
root.NobetSim = { Sim, WALLS, FURN, SPOTS, HOMES, NIGHTS, TOOLS, CASES, TRAITS, HIDES, PHONE, CAB, TEA, PUDDLE, dist, inside };
})(typeof window !== 'undefined' ? window : globalThis);
