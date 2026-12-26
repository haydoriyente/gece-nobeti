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
// dark: elektriğin kendiliğinden gideceği aralık (sn). Zincir 3'e çıkarsa sigorta daha erken atar.
const NIGHTS = [
  { kids: 3, dur: 110, meds: [54], dark: [30, 36], calm: 9, brain: 1, sp: 180, heat: 1.7, hedef: [12, 45], heatKid: .95, title: 'Sakin sanılan gece' },
  { kids: 4, dur: 130, meds: [40], dark: [80, 88], calm: 9, brain: .95, sp: 190, heat: 1.3, hedef: [18, 58], heatKid: .95, title: 'Dolunay' },
  { kids: 5, dur: 150, meds: [35, 95], dark: [72, 80], calm: 8, brain: 1.1, sp: 198, heat: .92, hedef: [20, 60], heatKid: .85, title: 'Bayram öncesi' },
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
// Maç sonu cümleleri
const YAPTI = { zil: 'zile bastı', duvar: 'duvarı boyadı', oyuncak: 'oyuncakları döktü', sebil: 'sebili açtı', yatak: 'yatağı trambolin yaptı', tv: 'televizyonun sesini açtı', kasik: 'kaşık orkestrası kurdu', kale: 'yastık kalesi kurdu' };
const DUZELTTI = { zil: 'zili susturdu', duvar: 'duvarı sildi', oyuncak: 'oyuncakları topladı', sebil: 'sebili kapattı', yatak: 'yatağı topladı', tv: 'televizyonu kıstı', kasik: 'kaşıkları topladı', kale: 'yastık kalesini dağıttı' };
// Saklanma ve gizlice ortaya çıkma yerleri
const HIDES = [{ x: 760, y: 664 }, { x: 1094, y: 150 }, { x: 1160, y: 640 }, { x: 738, y: 214 }, { x: 130, y: 450 }, { x: 1200, y: 416 }];
// Çevrimiçi maçta gece = zorluk. Gerçek oyuncu yatakta 2 sn kalır.
const ONLINE = [
  { dur: 100, meds: [24], dark: [53, 60], calm: 6, brain: .8, sp: 200, heat: .84, title: 'Sakin sanılan gece' },
  { dur: 120, meds: [22, 74], dark: [50, 57], calm: 6, brain: 1, sp: 205, heat: .83, title: 'Dolunay' },
  { dur: 140, meds: [20, 66, 94], dark: [48, 54], calm: 5, brain: 1.2, sp: 210, heat: .78, title: 'Bayram öncesi' },
];
// Gecenin üç perdesi: ilk %20 ısınma, orta bölüm (karanlık burada), son 20 sn final (yaramazlık ve düzeltme iki kat)
const PERDE1 = .2, FINAL = 20, DARK = 11;
const FENER = { r: 340, aci: .6, yakin: 120 }; // karanlıkta doktorun gördüğü: fener konisi (yarım açı, radyan) ve çok yakını
const ZINCIR = 7, oda = p => p.y > 350 && p.y < 480 ? 6 : (p.x < 400 ? 0 : p.x < 840 ? 1 : 2) + (p.y > 480 ? 3 : 0); // 0-5 odalar, 6 koridor
const TAMPON = .13; // bekleme bitmeden az önce basılan tuş unutulmaz (sn)
const BED = 2; // gerçek oyuncunun yatakta kaldığı süre (sn)
const PERKS = ['Herkesten hızlı koşar, Koş tuşuyla çok uzağa fırlar', 'Durunca sepete saklanır, sepetten ok gibi fırlar', 'Koş tuşuyla yatakların ve masaların üstünden atlar', 'Herkesten sık ve hızlı fırlatır', 'Yatakların ve masaların altından geçer'];
const TRAPS = ['araba', 'sabun', 'ordek', 'araba', 'sabun'];
const TRAITS = ['Çok hızlı kaçar ama çabuk yorulur', 'Sepete saklanır, kıkırdayınca yerini belli eder', 'Tam yakalarken yana sıçrar', 'Kaçarken arkasına terlik atar', 'Yatak ve masaların altından geçer'];
const R = 18, TOOLS = CASES.map(c => c.tool);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// --- yol bulma (20 px'lik ızgara) ---
const C = 20, GW = 64, GH = 36, blocked = new Uint8Array(GW * GH);
const degen = (L, x, y, m) => L.some(s => x > s.x - m && x < s.x + s.w + m && y > s.y - m && y < s.y + s.h + m), disari = (x, y) => x < 32 + R || x > 1248 - R || y < 108 + R || y > 692 - R;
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
    this.stats = { calm: 0, first: 0, scare: 0, rage: 0, med: 0, fix: 0, hit: 0, prank: 0, spit: 0, cry: 0, trap: 0, miss: 0, near: 0 };
    const dh = on ? !!(opts.doc && opts.doc.human) : human === 'doc';
    this.doc = { id: 'doc', name: (on ? opts.doc && opts.doc.name : opts.name) || 'Doktor', human: dh, bot: !dh, x: 625, y: 300, fx: 0, fy: 1, v: 0, stun: 0, slow: 0, tea: 0, tray: false, ch: null, nerve: 0, rage: 0, lungeT: 0, lungeCd: 0, lx: 0, ly: 1, slipT: 0, sx: 0, sy: 0, hurt: 0, hx: 0, hy: 0, dashTam: 0, birak: 0, yk: 1e9, yn: null, korku: 0, pick: null, auto: '', actKey: '', actT: 0, actDur: 1, ai: { wait: 0 } };
    let list;
    if (on) list = opts.kids;
    else if (human === 'kid') { const me = opts.ch || 0; list = [{ ch: me, human: true, name: opts.name }, ...[0, 1, 2, 3, 4].filter(c => c !== me).slice(0, 3).map(ch => ({ ch }))]; }
    else list = Array.from({ length: this.cfg.kids }, (_, ch) => ({ ch }));
    this.kids = list.map((p, n) => { const i = p.ch, h = HOMES[i]; return { id: 'k' + n, i, name: p.name || NAMES[i], human: !!p.human, bot: !p.human, x: h.x, y: h.y, fx: 0, fy: 1, v: 0, need: this.newNeed(),
      izT: [], calm: 0, held: 0, wrig: 0, tapCd: 0, stun: 0, grace: on || human === 'kid' ? 2.5 : 0, pat: 9 + this.rnd() * 14, cry: 0, cryCd: 0, hid: 0, still: 0, tired: 0, dodgeT: 0, dx: 0, dy: 0, slipT: 0, sx: 0, sy: 0, zip: 0, zx: 0, zy: 0, scared: false, decoy: 0, throwCd: p.human ? .5 : 2 + this.rnd() * 3, dashT: 0, dashCd: 0, trapCd: p.human ? 1.5 : 4 + this.rnd() * 6, hizT: 0, ustu: false, dashTam: 0, atTam: 0, tuzTam: 0, gizli: false, gx: h.x, gy: h.y, gt: 0, belli: 0, kork: false, cesaret: 0, med: 0, cheek: 0, auto: '', actKey: '', actT: 0, hist: [],
      st: { prank: 0, hit: 0, cry: 0, spit: 0, trap: 0, free: 0, esc: 0, caught: 0, near: 0, zincir: 0, sak: 0, dost: 0 }, ai: { t: 1 + n * 1.2, mode: 'idle' } }; });
    this.spots = SPOTS.map(s => ({ ...s, on: false, yas: 0, prog: 0, who: 0, cd: 0, by: [] }));
    this.phone = { ring: 0, next: 16 }; this.tea = { ready: false, next: 22 };
    this.dark = 0; this.darkT = 0; this.darkAt = this.cfg.dark[0] + this.rnd() * (this.cfg.dark[1] - this.cfg.dark[0]); this.zincir = { n: 0, t: 0, son: null, kim: null, l: [] }; this.pz = 1; this.sdt = 1 / 60; this.anlar = []; this.egri = []; this.sonCalm = -99;
    this.quiet = 0; this.noteCd = 6; this.med = { on: false, left: 0, idx: 0 }; this.shots = [];
  }
  static online(o) { return new Sim(o.night || 0, null, o.seed, { online: true, doc: o.doc, kids: o.kids }); }
  who(kim) { return kim === 'doc' ? this.doc : this.kids[+kim.slice(1)]; }
  setHuman(kim, v) { const o = this.who(kim); if (!o) return; o.human = !!v; o.bot = !v; o.ai = { t: .3, mode: 'idle', wait: 0 }; o.auto = ''; if (kim !== 'doc') { o.pat = 14; o.hid = 0; o.still = 0; if (v && o.calm > BED) o.calm = BED; } }
  get perde() { return this.t < this.cfg.dur * PERDE1 ? 1 : this.t < this.cfg.dur - FINAL ? 2 : 3; }
  get agir() { return this.perde === 3 ? 2 : 1; } // finalde yaramazlık da düzeltmek de iki kat sayılır
  rnd() { this.seed = (this.seed + 0x6D2B79F5) | 0; let t = Math.imul(this.seed ^ this.seed >>> 15, 1 | this.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  ev(type, o) { this.events.push(Object.assign({ type }, o)); }
  clearEvents() { this.events.length = 0; }
  // Kaosun ne kadar hızlı büyüdüğü. Gizli dengeleyici: beklenen eğrinin gerisinde kalan taraf destek alır, sonuç son saniyelere kadar açık kalır.
  // Son 20 puan zor gelir: bitirmek için zincir, kale ya da final gerekir.
  heat() {
    const c = this.cfg, [a, b] = this.human === 'doc' ? c.hedef : [20, 58], u = Math.max(-1, Math.min(1, (this.chaos - a - b * this.t / c.dur) / 30));
    return (this.human === 'kid' ? c.heatKid : c.heat) * (1 - u * .75) * (this.chaos > 80 ? 1 - (this.chaos - 80) / 40 : 1);
  }
  // o: değişimin olduğu yer; ekranda "+5 kaos" diye görünür. k: karanlıkta gizliyse doktora gitmez
  addChaos(v, o, k) { if (v > 0) v *= this.heat(); const e = this.chaos; this.chaos = Math.max(0, Math.min(100, this.chaos + v)); const f = Math.round(this.chaos - e); if (o && f) this.ev('kaos', { x: o.x, y: o.y, v: f, ...(k ? { k } : {}) }); }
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
    else { p.bad.push(tool); if (!this.online) p.t = 0; p.k.wrig = Math.min(.95, p.k.wrig + .1); this.combo = 0; this.addNerve(7); this.ev('wrong', { k: p.k, tool }); }
  }
  // Sinir hızlı dolar: dolunca doktorun tepesi atar
  addNerve(v) {
    const d = this.doc; if (d.rage > 0) return; d.nerve = Math.max(0, d.nerve + (v > 0 ? v * 1.7 : v)); if (d.nerve < 100) return;
    d.nerve = 100; d.rage = d.rageMax = this.online ? 6 : 7; d.korku = 0; for (const k of this.kids) k.kork = false; d.stun = 0; d.auto = ''; d.slipT = 0; this.stats.rage++; if (d.pick && this.online) { const k = d.pick.k; d.pick = null; this.korkut(k); } // elindeki çocuk da soluğu yatakta alır
    this.kids.forEach(k => { if (k.bot) { k.hid = 0; if (!k.calm) { k.ai.mode = 'idle'; k.ai.t = 0; } } }); this.ev('rage');
  }
  release(k, grace) { k.held = 0; k.wrig = 0; k.grace = Math.max(k.grace, grace); }
  reach(k) { // çevrimiçinde gecikme payı: 100 ms önceki yer de sayılır
    const d = this.doc, a = dist(k, d); if (!this.online || !d.human || k.hist.length < 6) return a; return Math.min(a, Math.hypot(k.hist[0] - d.x, k.hist[1] - d.y) + 4);
  }
  docTarget() {
    const d = this.doc; let b = null, bd = d.lungeT > 0 ? 58 : d.rage > 0 ? 56 : 48; if (this.online && d.human) bd += 5;
    for (const k of this.kids) { if (k.calm > 0 || k.held > 0 || k.grace > 0 || (d.rage > 0 && (k.kork || k.med === 2))) continue; const e = this.reach(k) + (k.hid > 0 && k.human ? 12 : 0); if (e < bd) { bd = e; b = k; } }
    return b;
  }
  // Telefon "yakaladım" dedi: oyuncunun ekranda gördüğü an, yani çocuğun son 0,27 sn'deki yerleri de sayılır
  iddia(n) {
    const d = this.doc, k = this.kids[n]; if (!k || !this.online || d.rage > 0 || k.calm > 0 || k.held > 0 || k.grace > 0 || k.gizli) return null;
    for (let i = k.izT.length - 2; i >= 0; i -= 2) if (Math.hypot(k.izT[i] - d.x, k.izT[i + 1] - d.y) < (d.lungeT > 0 || d.lungeCd > 2.1 ? 92 : 80)) { k.x = k.izT[i]; k.y = k.izT[i + 1]; return k; } return null;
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
  yeri(c) { return c.k || c.s || c.q || (c.type === 'cab' ? CAB : c.type === 'tea' ? TEA : PHONE); }
  kidContext(k) { let s = null, bd = 60; for (const q of this.spots) { const e = dist(q, k); if (!q.on && q.cd <= 0 && e < bd) { s = q; bd = e; } } return s && { key: s.id, s, label: s.two ? s.name + ' (2 kişi)' : s.name }; }
  canTrap(k) { return this.trapOn && k.trapCd <= 0 && !k.calm && !k.held && !this.traps.some(q => q.by === k.id || dist(q, k) < 44) && !HOMES.some(h => dist(h, k) < 46); }

  move(o, mx, my, sp, dt) {
    const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
    if (m > .15) { const q = Math.hypot(mx, my); o.fx = mx / q; o.fy = my / q; }
    o.v += ((m > .15 ? Math.min(1, m) : 0) - o.v) * Math.min(1, dt * 14);
    // hızlı hareketlerde ince duvardan geçmesin diye adımı böl
    const L = Math.hypot(mx, my) * sp * dt, n = L > 12 ? Math.ceil(L / 12) : 1, ax = mx * sp * dt / n, ay = my * sp * dt / n, K = o.i === 4 || o.ustu ? WALLS : SOLID;
    for (let q = 0; q < n; q++) {
      const bx = o.x, by = o.y; o.x += ax; o.y += ay;
      for (let pass = 0; pass < 2; pass++) for (const s of K) {
        const cx = Math.max(s.x, Math.min(o.x, s.x + s.w)), cy = Math.max(s.y, Math.min(o.y, s.y + s.h)), dx = o.x - cx, dy = o.y - cy, d = Math.hypot(dx, dy);
        if (d >= R) continue;
        if (d > .01) { o.x = cx + dx / d * R; o.y = cy + dy / d * R; } else o.y = s.y + s.h + R;
      }
      o.x = Math.max(32 + R, Math.min(1248 - R, o.x)); o.y = Math.max(108 + R, Math.min(692 - R, o.y));
      const gx = o.x - bx, gy = o.y - by, g = Math.hypot(gx, gy), u = L / n; if (sp < 100 || L < .3 || g > u * .85) continue;
      if (g < u * .4) this.kay(o, mx, my, u * .7, K); // dikine tosladı
      else { const f = u * .85 / g, x = bx + gx * f, y = by + gy * f; if (!disari(x, y) && !degen(K, x, y, R - .5)) { o.x = x; o.y = y; } } // duvara sürtünerek giderken hız az düşer
    }
  }
  // Kapı kenarına ya da eşya köşesine azıcık takılanı açıklığa doğru kaydırır: parmak piksel kadar hassas değildir
  kay(o, mx, my, L, K) {
    const dik = Math.abs(my) > Math.abs(mx), ix = dik ? 0 : Math.sign(mx), iy = dik ? Math.sign(my) : 0, s = K.find(s => degen([s], o.x + ix * 6, o.y + iy * 6, R)); if (!s) return;
    let en = R + 27, yon = 0; for (const u of [-1, 1]) {
      if ((dik ? mx : my) * u < -.3) continue; const e = dik ? (u < 0 ? s.x - R - .5 : s.x + s.w + R + .5) : (u < 0 ? s.y - R - .5 : s.y + s.h + R + .5), m = Math.abs(e - (dik ? o.x : o.y)); if (m >= en) continue;
      const x = dik ? e : o.x + ix * 14, y = dik ? o.y + iy * 14 : e; if (disari(x, y) || degen(K, x, y, R - 1)) continue; en = m; yon = u;
    }
    if (yon) { const m = Math.min(en, L) * yon; if (dik) o.x += m; else o.y += m; }
  }
  // Kurbağa sıçrayışı: önünde alçak eşya varsa ve arkası boşsa üstünden aşar. [süre, aşıyor mu]
  sicra(o) {
    let ust = false; for (let L = 10; L <= 270; L += 5) { const x = o.x + o.dx * L, y = o.y + o.dy * L; if (disari(x, y) || degen(WALLS, x, y, R)) break; if (degen(FURN, x, y, R)) ust = true; else if (L >= 125) return ust ? [L / 430, true] : [.3, false]; } return [.3, false];
  }
  soapy(o) { for (const q of this.traps) if (q.kind === 'sabun' && q.arm <= 0 && q.by !== o.id && dist(q, o) < 44) return true; return false; }
  // Bir oyuncunun kendi bedenini bir adım ilerletir. Telefon da aynı işlevle kendi hareketini önceden hesaplar.
  // Dönüş: 'lunge' | 'miss' | 'dash' | 'dodge' | null
  body(o, inp, dt) {
    const doc = o.id === 'doc'; o.stun = Math.max(0, o.stun - dt);
    o.dashTam = inp.dash ? TAMPON : Math.max(0, o.dashTam - dt); // tuş azıcık erken basıldıysa hazır olunca işler
    if (doc) { o.slow = Math.max(0, o.slow - dt); o.tea = Math.max(0, o.tea - dt); o.lungeCd -= dt; o.busy = false; }
    else { o.dashT -= dt; o.dashCd -= dt; o.tired -= dt; o.dodgeT -= dt; o.hizT = Math.max(0, o.hizT - dt); if (o.dodgeT <= 0) o.ustu = false; if (o.calm > 0) { o.dashTam = 0; return null; } }
    if (o.slipT > 0) { o.slipT -= dt; this.move(o, o.sx, o.sy, 400, dt); if (o.slipT <= 0) { o.slipT = 0; o.stun = doc ? .4 : .3; } return null; }
    if (o.stun > 0 || (doc ? o.pick || o.ch || o.tut : o.held)) { o.v *= .8; o.auto = ''; o.hx = o.hy = 0; return null; }
    if (doc) {
      const ctx = this.docContext(), im = Math.hypot(inp.mx || 0, inp.my || 0), ux = im > .15 ? inp.mx / im : 0, uy = im > .15 ? inp.my / im : 0; let sp = o.rage > 0 ? 325 : o.slow > 0 ? 130 : o.tea > 0 ? 285 : 222 + o.nerve * .16, out = null; // sinirlendikçe hızlanır
      // Ağır gövde: keskin dönüşte ve kalkışta yavaşlar. Düz koridorda doktor, köşede çocuk üstündür
      const y = Math.min(1, dt * 6.5); o.hx += (ux - o.hx) * y; o.hy += (uy - o.hy) * y; sp *= .55 + .45 * Math.max(0, Math.min(1, ux * o.hx + uy * o.hy));
      if ((this.spots[3].on && dist(o, PUDDLE) < PUDDLE.r) || this.soapy(o)) sp *= .5;
      if (inp.act && ctx) o.auto = ctx.key; else if (!ctx || o.auto !== ctx.key) o.auto = ''; // tek dokunuş yeter
      o.busy = !!ctx && o.auto === ctx.key; this.ctx = ctx;
      if (o.busy && im > .3) { const h = this.yeri(ctx); if ((h.x - o.x) * ux + (h.y - o.y) * uy < 0) o.birak += dt; if (o.birak > .16) { o.auto = ''; o.busy = false; o.birak = 0; } } else o.birak = 0; // başladığı işten yürüyerek vazgeçebilir
      if (o.dashTam > 0 && o.lungeCd <= 0 && !o.busy) {
        o.dashTam = 0; o.lungeT = .24; o.lungeCd = o.rage > 0 ? .8 : 2.6; o.lx = im > .15 ? ux : o.fx; o.ly = im > .15 ? uy : o.fy; out = 'lunge';
        let en = .82; if (!(this.online && o.human)) for (const k of this.kids) { const q = dist(k, o); if (k.calm > 0 || k.hid > 0 || k.gizli || q > 150 || q < 1) continue; const x = (k.x - o.x) / q, y = (k.y - o.y) / q, c = x * o.lx + y * o.ly; if (c > en) { en = c; o.fx = x; o.fy = y; } } // nişan payı: 35 dereceye kadar. Çevrimiçi oyuncunun nişanını telefonu alır (netcode.js): iki uç ayrı çocuğa yönelip doktoru geri çekmesin
        if (en > .82) { o.lx = o.fx; o.ly = o.fy; } else { o.fx = o.lx; o.fy = o.ly; }
      }
      if (o.lungeT > 0) { this.move(o, o.lx, o.ly, 560, dt); o.lungeT -= dt; if (o.lungeT <= 0 && o.rage <= 0) out = 'miss'; }
      else this.move(o, inp.mx || 0, inp.my || 0, o.busy ? 40 : sp, dt);
      return out;
    }
    if (o.dodgeT > 0) { this.move(o, o.dx, o.dy, 430, dt); return null; }
    let out = null;
    if (o.dashTam > 0 && o.dashCd <= 0) { o.dashTam = 0;
      if (o.i === 2 && o.human) { const q = Math.hypot(inp.mx || 0, inp.my || 0); o.dx = q > .15 ? inp.mx / q : o.fx; o.dy = q > .15 ? inp.my / q : o.fy; [o.dodgeT, o.ustu] = this.sicra(o); o.dashCd = 3.2; o.grace = Math.max(o.grace, o.dodgeT + .1); this.move(o, o.dx, o.dy, 430, dt); return 'dodge'; }
      o.dashT = o.i === 0 ? .5 : .32; o.dashCd = o.i === 0 ? 3.4 : 3; if (o.i === 0) o.tired = o.bot ? 1.9 : 1.2; out = 'dash';
    }
    const cx = this.kidContext(o), yur = Math.hypot(inp.mx || 0, inp.my || 0) > .3; if (inp.act && cx) o.auto = cx.key; else if (!cx || yur || o.auto !== cx.key) o.auto = ''; // tek dokunuş yeter, yürüyünce bırakır
    const c = o.auto && cx;
    let sp = c ? 30 : o.cry > 0 ? 176 : o.dashT > 0 ? 430 : o.tired > 0 ? (o.bot ? 95 : 150) : (o.bot ? this.cfg.sp : 212) * (o.i === 0 ? 1.06 : 1); if (o.hizT > 0) sp *= 1.2; if (this.soapy(o)) sp *= .55;
    this.move(o, inp.mx || 0, inp.my || 0, sp, dt); this.kctx = c;
    return out;
  }
  steer(o, target) { const a = o.ai; if (o.i === 4 && clearW(o, target)) { const q = dist(o, target) || 1; return { mx: (target.x - o.x) / q, my: (target.y - o.y) / q }; } a.rp = (a.rp || 0) - this.sdt; if (!a.np || a.rp <= 0 || dist(o, a.np) < 12) { a.np = nextPoint(o, target); a.rp = .25; } const dx = a.np.x - o.x, dy = a.np.y - o.y, d = Math.hypot(dx, dy) || 1; return { mx: dx / d, my: dy / d }; }

  // --- botlar: insanla aynı girdiyi üretir ---
  botKid(k, dt) {
    const a = k.ai, d = this.doc, dd = dist(k, d), inp = {}, b = this.cfg.brain; a.t -= dt;
    a.brave = (a.brave ?? 2) - dt;
    if (k.hid > 0) { k.hid -= dt; if (k.hid <= 0) a.t = 0; return inp; }
    const mad = d.rage > 0;
    if (k.cry > 0 && k.med !== 2 && !mad) { a.mode = 'idle'; a.t = .2; return dd > 58 ? this.steer(k, d) : inp; }
    if ((mad && dd < 320 && a.mode !== 'flee') || (dd < 120 && a.brave < 0 && a.mode !== 'flee' && !d.ch) || (k.med === 2 && a.mode !== 'flee' && dd < 220)) {
      const uz = q => { const x = q.x - k.x, y = q.y - k.y; return dist(q, d) - dist(q, k) * .4 - (x * (d.x - k.x) + y * (d.y - k.y)) / (Math.hypot(x, y) || 1) / (dd || 1) * 220; }, far = ROAM.map(p => ({ x: p[0], y: p[1] })).sort((p, q) => uz(q) - uz(p)); // doktorun üstüne değil, ters yöne
      a.mode = 'flee'; a.goal = far[Math.floor(this.rnd() * 3)]; a.t = 1.3; a.np = null; if (this.rnd() < (k.i === 0 ? .9 : .4)) inp.dash = true;
    } else if (a.t <= 0) {
      a.np = null; const Z = this.zincir, zin = Z.t > 1.5 && !Z.l.includes(k.id), bos = this.spots.filter(s => !s.on && s.cd <= 0 && dist(s, d) > 130), ayri = zin ? bos.filter(s => !Z.l.includes(oda(s))) : bos, free = ayri.length ? ayri : bos, r = this.rnd(), hev = (this.dark > .3 || this.perde === 3 ? 1.35 : zin ? 1.2 : 1) * b; // zinciri sürdürmeye, karanlığı ve finali değerlendirmeye heveslidir
      if (a.mode === 'flee') { a.brave = 2.6 / b;
        if (k.i === 1 && dd > 170 && !mad) { const h = HIDES.filter(q => dist(q, d) > 220).sort((p, q) => dist(p, k) - dist(q, k))[0]; if (h) { a.mode = 'hide'; a.goal = h; a.t = 6; return inp; } } }
      if (d.pick && d.pick.k !== k && r < .5 * b) { a.mode = 'hunt'; a.goal = d; a.t = 2.5; } // yakalanan arkadaşını kurtarmaya koşar
      else if (free.length && r < .62 * hev) {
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
      if (!mad) { const Z = this.zincir; for (const s of this.spots) if (s.on) jobs.push({ p: s, w: (s.two ? 420 : 260) + (Z.n > 1 && Z.son === s ? 110 : 0), act: 1 }); for (const q of this.traps) if (dist(q, d) < 170) jobs.push({ p: q, w: 190, act: 1, r: 52 }); }
      for (const k of this.kids) { if (k.gizli) { if (!k.calm && this.t - k.gt < 1.5) jobs.push({ p: { x: k.gx, y: k.gy }, w: 150, k, r: 8 }); continue; } if (mad) { if (!k.calm && !k.kork) jobs.push({ p: k, w: 300, k, r: 8 }); continue; } if (k.med === 2) jobs.push({ p: k, w: 420, act: 1, r: 76 }); else if (k.med === 1 && d.tray) jobs.push({ p: k, w: 330, act: 1, r: 76 }); if (!k.calm && !(k.hid > 0 && dist(k, d) > 150)) jobs.push({ p: k, w: 220 + 30 * k.cesaret, k, r: 8 }); }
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
    if (this.over) return; this.sdt = dt;
    const d = this.doc, L = this, one = input || {}, IN = this.online ? one : this.human === 'doc' ? { doc: one } : this.human === 'kid' ? { ['k' + this.mi]: one } : {};
    if (this.wait && (d.pick || d.ch)) { // tek kişilik: seçim boyunca saat, kaos ve diğer çocuklar bekler
      d.v = 0; if (d.pick) { d.pick.t += dt; const i = d.bot ? this.botDoc(dt) : one; if (i.pick != null) this.choose(i.pick); return; }
      d.ch.t += dt; if (d.ch.t >= d.ch.dur) this.treat(); return;
    }
    this.t += dt; this.comboT -= dt;
    // --- gece olayları ---
    if (this.phone.ring > 0) { this.phone.ring -= dt; if (this.phone.ring <= 0) { this.addChaos(5, PHONE); this.phone.next = this.t + 22; this.ev('say', { who: 'doc', text: 'Kim aradı acaba…' }); } }
    else if (this.t > this.phone.next) { this.phone.ring = 14; this.phone.next = 1e9; this.ev('phone'); }
    if (!this.tea.ready && this.t > this.tea.next) { this.tea.ready = true; this.ev('tea'); }
    const M = this.med;
    if (!M.on && M.idx < this.cfg.meds.length && this.t > this.cfg.meds[M.idx] && this.darkT <= 0 && this.perde < 3) { M.on = true; M.left = this.online ? 26 : 34; M.idx++; this.kids.forEach(k => k.med = 1); this.ev('med'); }
    if (M.on) {
      M.left -= dt; const rest = this.kids.filter(k => k.med === 1 || k.med === 2).length;
      if (!rest) { M.on = false; d.tray = false; this.points(150, d); this.addChaos(-6, d); this.ev('meddone'); }
      else if (M.left <= 0) { M.on = false; d.tray = false; this.kids.forEach(k => { k.med = 0; k.cheek = 0; }); this.addChaos(rest * 3, d); this.ev('medfail', { n: rest }); }
    }
    this.olaylar(dt);
    // Herkes uyuduysa bir gürültü birini uyandırır: servis hiç boş kalmaz
    this.noteCd -= dt; this.quiet = this.kids.every(k => k.calm > 0) ? this.quiet + dt : 0;
    if (this.quiet > 4) { this.quiet = 0; const k = this.kids.reduce((a, b) => b.calm < a.calm ? b : a); k.calm = Math.min(k.calm, .4); this.ev('thunder', { k, n: Math.floor(this.rnd() * 3) }); }
    // Sinir: yavaşça iner, yanında ağlayan varsa artar
    if (d.rage > 0) { d.rage -= dt; if (d.rage <= 0) { d.rage = 0; d.nerve = 12; d.slow = 2; this.addChaos(3, d); this.ev('shame'); } }
    else { d.nerve = Math.max(0, d.nerve - dt * .35); for (const k of this.kids) if (k.cry > 0 && !k.held && dist(k, d) < 140) this.addNerve(dt * 1.8); }
    this.stepDoc(dt, d.bot ? this.botDoc(dt) : IN.doc || {});
    // --- çocuklar ---
    for (const s of this.spots) { s.who = 0; s.by.length = 0; s.cd -= dt; }
    for (const k of this.kids) this.stepKid(k, dt, IN[k.id] || {});
    for (const s of this.spots) {
      if (s.on) continue; const ok = s.two ? s.who >= 2 : s.who >= 1;
      s.prog = Math.max(0, Math.min(1, s.prog + (ok ? dt / (s.two ? 1.8 : 1.5) : -dt)));
      if (s.prog >= 1) this.patlat(s);
    }
    this.stepTraps(dt); this.stepShots(dt);
    // --- kaos ---
    let leak = 0; for (const s of this.spots) if (s.on) { s.yas += dt; leak += s.leak * (1 + Math.min(1, s.yas / 18) * .8); } else s.yas = 0; // açık kalan yaramazlık büyür
    for (const k of this.kids) { if (!k.calm) leak += .1; if (k.cry > 0 && !k.held) leak += .7; } if (this.phone.ring > 0) leak += .4;
    const dolu = this.chaos >= 100;
    this.chaos = Math.max(0, Math.min(100, this.chaos + (leak * this.heat() - (this.online ? .35 : .5)) * dt));
    if (!this.rescued && (this.chaos >= 85 || dolu)) { // ilk iki gecede bir kerelik can simidi
      this.rescued = true; this.chaos = 40; this.zincir = { n: 0, t: 0, son: null, kim: null, l: [] }; for (const q of this.spots) if (q.on) { q.on = false; q.cd = 10; } for (const k of this.kids) if (k.cry > 0) { k.cry = 0; k.pat = 16; } this.phone.ring = 0; if (this.phone.next > 1e8) this.phone.next = this.t + 24; this.ev('rescue');
    }
    if (this.chaos >= 100 || (dolu && this.chaos > 90)) { this.chaos = 100; this.over = 'kids'; } else if (this.t >= this.cfg.dur) this.over = 'doc';
    this.gorus(dt); if (this.t >= this.egri.length * this.cfg.dur / 40) this.egri.push(Math.round(this.chaos));
    if (this.over) { this.stars = this.over !== 'doc' ? 0 : this.chaos < 35 ? 3 : this.chaos < 65 ? 2 : 1; this.ev('over', { win: this.over }); }
  }

  // Perde geçişleri, elektrik kesintisi, zincirin süresi
  olaylar(dt) {
    const Z = this.zincir, p = this.perde; if (Z.t > 0 && (Z.t -= dt) <= 0) { Z.n = 0; Z.t = 0; Z.son = Z.kim = null; Z.l = []; }
    if (p !== this.pz) {
      this.pz = p; if (p === 3) { this.kids.forEach((k, n) => { if (k.calm > 0) k.calm = Math.min(k.calm, .1 + n * .25); }); this.tea.ready = true; } // final: herkes ayakta, doktorun çayı hazır
      this.ev('perde', { n: p });
    }
    if (this.darkT > 0) { this.darkT -= dt; if (this.darkT <= 0) { this.darkT = 0; this.ev('light'); } }
    else if (this.darkAt < 1e9 && p === 2 && !this.med.on && (this.t > this.darkAt || (Z.n >= 3 && this.t > this.cfg.dur * .28))) { this.darkT = DARK; this.darkAt = 1e9; this.ev('dark', { sn: DARK, z: Z.n >= 3 }); }
    this.dark = this.darkT > 0 ? Math.max(0, Math.min(1, (DARK - this.darkT) / .7, this.darkT / .9)) : 0;
  }
  isikta(o) { const d = this.doc, x = o.x - d.x, y = o.y - d.y, q = Math.hypot(x, y); return q < FENER.yakin || (q < FENER.r && (x * d.fx + y * d.fy) / q > Math.cos(FENER.aci) && clearShot(d, o)); }
  // Karanlıkta doktorun göremediği çocuklar. Fırlatan, yaramazlık açan ve ağlayan kendini belli eder.
  gorus(dt) {
    const kor = this.dark > .5; for (const k of this.kids) { k.belli = Math.max(0, k.belli - dt); k.gizli = kor && !(k.calm > 0 || k.held > 0 || k.cry > 0 || k.belli > 0 || this.isikta(k)); if (!k.gizli) { k.gx = k.x; k.gy = k.y; k.gt = this.t; } }
    if (this.human === 'doc' && kor) this.events = this.events.filter(e => this.duyulur(e));
  }
  duyulur(e) {
    if (['slip', 'duck', 'sabun'].includes(e.type)) { const w = e.who && e.who !== 'doc' ? this.who(e.who) : null; return !(w && w.gizli); } // doktor bastıysa duyar, kayan gizli çocuksa duymaz; k tuzağın sahibidir
    const w = e.k || (e.who && e.who !== 'doc' ? this.who(e.who) : null); return !(w && w.gizli) || ['cut', 'escape', 'thunder', 'swallow', 'cheek', 'spit', 'decoy'].includes(e.type);
  }
  // Yaramazlık açıldı. Zincir: 7 sn içinde eklenen her halka başka çocuktan ve başka odadan olmalı
  patlat(s) {
    const Z = this.zincir, k = s.by[0]; s.on = true; s.prog = 0; this.stats.prank++;
    const yeni = s.by.find(q => !Z.l.includes(q.id)), halka = Z.t > 0 && yeni && !Z.l.includes(oda(s)); if (Z.t <= 0) { Z.n = 0; Z.l = []; }
    if (halka || !Z.n) { Z.n++; Z.t = ZINCIR; Z.son = s; Z.kim = (yeni || k).id; Z.l.push(oda(s), ...s.by.map(q => q.id)); }
    for (const q of s.by) { q.st.prank++; if (halka) q.st.zincir = Math.max(q.st.zincir, Z.n); q.belli = 1; }
    const ces = Math.max(...s.by.map(q => q.cesaret)); for (const q of s.by) q.cesaret = Math.min(3, q.cesaret + 1); // yakalanmayan çocuk cesaretlenir, yakalanınca sıfırlanır
    this.addChaos((s.two ? 9 : 4) * (halka ? 1 + .5 * (Z.n - 1) : 1) * (1 + .35 * ces) * this.agir, s, k); this.ev('prank', { s, k }); if (halka) this.ev('chain', { n: Z.n, s, k: yeni });
    if (halka && Z.n > 2) this.an(46 + Z.n * 9, k, `${k.name} zinciri ${Z.n} halkaya çıkardı`); if (s.two && this.dark > .5) this.an(84, k, `Işıklar sönükken yastık kalesi kuruldu: ${s.by.map(q => q.name).slice(0, 2).join(' ve ')}`);
    if (this.chaos >= 100) this.an(92, k, `Son vuruş: ${k.name} ${YAPTI[s.id]} ve kaos taştı`);
  }
  // Doktor son halkayı söndürürse ya da o halkayı takan çocuğu yakalarsa zincir kopar
  kopar(s, k) { const Z = this.zincir, n = Z.n; if (n < 2 || !(s ? Z.son === s : Z.kim === k.id)) return; this.zincir = { n: 0, t: 0, son: null, kim: null, l: [] }; this.addChaos(-1.5 * n); this.points(30 * n, this.doc); this.ev('unchain', { n }); if (n > 2) this.an(50 + n * 8, this.doc, `${this.doc.name} ${n} halkalı zinciri kopardı`); }
  // Maç sonu için: gecenin akılda kalan anları
  an(p, o, metin) { this.anlar.push({ p: p + (o.human ? 8 : 0) + (this.perde === 3 ? 10 : 0), kim: o.id, t: this.t, metin }); if (this.anlar.length > 24) this.anlar.sort((a, b) => b.p - a.p).length = 12; }

  korkut(c) {
    const d = this.doc; this.bed(c, c.bot ? (this.online ? 5 : 9) : BED); c.scared = true; c.kork = true; d.korku++; this.stats.scare++; this.addChaos(-2 - d.korku, d); this.points(20 * d.korku, c); this.ev('scare', { k: c, n: d.korku });
    if (this.kids.every(k => k.kork || k.calm > 0)) { d.rage = Math.min(d.rage, .6); if (d.korku > 3) this.an(82, d, `${d.name} tek bağırışta bütün servisi yatırdı`); } // herkes bir kez korkar, sonra öfke söner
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
    if (out === 'lunge') { this.ev('lunge'); d.yk = 1e9; d.yn = null; }
    if (d.lungeT > 0 || out === 'miss') for (const k of this.kids) { const q = dist(k, d); if (q < d.yk && !k.calm && !k.held && !k.hid) { d.yk = q; d.yn = k; } }
    if (d.stun > 0 && di.tut != null && this.online && this.iddia(di.tut)) d.stun = 0; // oyuncu yakaladığını gördüyse, aynı anda yediği terlik onu geri almaz
    if (d.stun > 0 || d.slipT > 0) { d.actT = 0; d.actKey = ''; return; }
    let c = !d.busy && this.docTarget();
    if (this.online && d.human && !(d.rage > 0)) { // yakalamaya oyuncunun ekranı karar verir, yoksa doktor boşlukta durdurulur. Telefon susarsa 0,3 sn sonra sunucu yakalar
      const y = !d.busy && di.tut != null ? this.iddia(di.tut) : null, ilac = c && (c.med === 2 || (c.med === 1 && d.tray));
      d.degT = c && !ilac && !y ? (d.degT || 0) + dt : 0; c = y || (ilac || d.degT > .3 ? c : null);
    }
    if (c && d.rage > 0) this.korkut(c); // bağırmak işe yarar ama kısa sürer: çocuk az uyur, ağlayarak kalkar
    else if (c && (c.med === 2 || (c.med === 1 && d.tray))) { // ilaç saatinde yakalamak: tepsi eldeyse ilacı verir, dil altındaysa yutturur
      d.lungeT = 0; c.dashT = 0; c.stun = .45; if (c.med === 2) this.swallow(c); else { this.finish({ type: 'give', k: c }); c.grace = Math.max(c.grace, .5); }
    } else if (c) {
      d.lungeT = 0; c.hid = 0; c.still = 0; d.fx = (c.x - d.x) / (dist(c, d) || 1); d.fy = (c.y - d.y) / (dist(c, d) || 1); c.held = 1; c.wrig = 0; c.actT = 0; c.dashT = 0; c.dodgeT = 0; c.slipT = 0; c.st.caught++; if (this.dark > .5) this.an(58, d, `${d.name} zifiri karanlıkta ${c.name} adlı kaçağı buldu`); this.kopar(null, c);
      d.pick = { k: c, opts: this.options(c.need), bad: [], t: 0 }; this.ev('catch', { k: c }); return;
    } else if (out === 'miss') { // ıskalamanın bedeli var; dibinden kaçan çocuk hız kazanır
      d.stun = this.online || this.night ? .55 : .3; d.hx = d.hy = 0; this.stats.miss++; this.addNerve(9); this.ev('miss'); const k = d.yn;
      if (k && d.yk < 96 && !k.calm && !k.held) { k.dashCd = Math.min(k.dashCd, .2); k.tired = 0; k.hizT = 1.3; k.st.near++; this.stats.near++; this.addChaos(1.5); this.ev('near', { k, n: k.st.near, d: Math.round(d.yk) }); if (k.st.near > 2) this.an(36 + 6 * k.st.near, k, `${k.name} doktoru ${k.st.near} kez kıl payı atlattı`); } return;
    }
    const ctx = this.ctx;
    if (d.busy && ctx) {
      if (d.actKey !== ctx.key) { d.actKey = ctx.key; d.actT = 0; }
      d.actT += dt; d.actDur = ctx.dur; if (ctx.k) ctx.k.stun = Math.max(ctx.k.stun, .12);
      if (d.actT >= ctx.dur) { d.actT = 0; d.actKey = ''; d.auto = ''; this.finish(ctx); }
    } else { d.actT = 0; d.actKey = ''; }
  }

  stepKid(k, dt, inp) {
    const d = this.doc; k.throwCd -= dt; k.decoy -= dt; k.grace -= dt; k.trapCd -= dt; k.cryCd -= dt; k.atTam = inp.throw ? TAMPON : k.atTam - dt; k.tuzTam = inp.trap ? TAMPON : k.tuzTam - dt; if (k.hid > 0) k.st.sak += dt;
    if (this.online) { k.izT.push(k.x, k.y); if (k.izT.length > 16) k.izT.splice(0, 2); k.hist.push(k.x, k.y); if (k.hist.length > 6) k.hist.splice(0, 2); }
    if (k.med === 2) { k.cheek -= dt; if (k.cheek <= 0) { k.med = 1; this.stats.spit++; k.st.spit++; this.addChaos(5, k, k); this.addNerve(12); this.ev('spit', { k }); } }
    if (k.calm > 0) {
      this.body(k, inp, dt); k.calm -= dt; const h = HOMES[k.i];
      if (k.zip > 0) { k.zip = Math.max(0, k.zip - dt); const p = 1 - k.zip / .45, e = p * p * (3 - 2 * p); k.x = k.zx + (h.x - k.zx) * e; k.y = k.zy + (h.y - k.zy) * e; k.v = 1; }
      else if (dist(k, h) > 8) { const m = this.steer(k, h); this.move(k, m.mx, m.my, 260, dt); } else { k.v = 0; k.fx = 0; k.fy = 1; }
      if (k.calm <= 0) this.wake(k); return;
    }
    if (k.held) { // doktorun elinde: çırpınan kurtulabilir (yalnız çevrimiçi ve çocuk modunda)
      this.body(k, inp, dt); if (!d.pick || d.pick.k !== k || this.wait) return;
      k.wrig = Math.max(0, k.wrig + (k.bot ? dt * (.16 + this.night * .04) : (inp.tap && k.tapCd <= 0 ? .063 : 0) - dt * .11)); k.tapCd = inp.tap && k.tapCd <= 0 ? .095 : k.tapCd - dt; k.wrig = Math.min(1, k.wrig);
      if (k.wrig >= 1) { this.release(k, 1.3); d.pick = null; d.stun = .5; k.st.esc++; this.addNerve(10); this.ev('escape', { k }); this.an(50, k, `${k.name} çırpına çırpına doktorun elinden sıyrıldı`); } return;
    }
    // Mızmızlanma: ilgisiz kalan çocuk ağlar, ağlama yakındakilere bulaşır
    if (k.cry > 0) { k.cry -= dt; if (k.cry <= 0) { k.cry = 0; k.pat = 12 + this.rnd() * 12; } else for (const q of this.kids) if (q !== k && !q.calm && !q.cry && dist(q, k) < 150) q.pat -= dt * 1.5; }
    else if (k.bot && k.med !== 2 && k.stun <= 0) { k.pat -= dt; if (k.pat <= 0) this.startCry(k, this.online ? 7 : 11); }
    const free = k.stun <= dt && k.slipT <= 0, i = k.bot ? (free ? this.botKid(k, dt) : {}) : inp;
    if (k.bot && k.i === 2 && free && k.dashCd <= 0 && k.grace <= 0 && !k.cry && dist(k, d) < 84 && !d.pick && !d.ch) { const q = dist(k, d) || 1, w = this.rnd() < .5 ? 1 : -1; k.dodgeT = .24; k.dx = -(k.y - d.y) / q * w; k.dy = (k.x - d.x) / q * w; k.dashCd = 4.5; this.ev('dodge', { k }); }
    // Pamuk oyuncusu kıpırdamadan durursa sepete saklanır
    if (k.human && k.i === 1) { const go = Math.hypot(i.mx || 0, i.my || 0) > .15 || i.act || k.auto || i.throw || i.dash || i.cry || k.cry > 0 || k.stun > 0; if (go) { if (k.hid && k.still > 1.4 && !(k.stun > 0)) k.hizT = 1; k.still = 0; k.hid = 0; } else { k.still += dt; if (!k.hid && k.still > .7 && dist(k, d) > 130) { k.hid = 1; this.ev('hide', { k }); } } }
    this.kctx = null; const out = this.body(k, i, dt); if (out) this.ev(out, { k });
    if (k.stun > 0 || k.slipT > 0 || k.dodgeT > 0) { k.actT = 0; return; }
    const c = this.kctx; if (c) { c.s.who++; c.s.by.push(k); k.actKey = c.key; k.actT = 1; } else { k.actT = 0; k.actKey = ''; }
    if (i.cry && k.cryCd <= 0 && !k.cry) { k.cryCd = 12; this.startCry(k, 4.5); }
    if ((k.tuzTam > 0 || i.trap) && this.canTrap(k)) { k.tuzTam = 0; k.trapCd = 7; this.traps.push({ id: this.nid++, kind: TRAPS[k.i], x: k.x, y: k.y + 6, by: k.id, arm: .5, left: 28 }); this.ev('trap', { k, kind: TRAPS[k.i] }); }
    if ((k.atTam > 0 || i.throw) && k.throwCd <= 0) { k.atTam = 0; k.belli = .7; const hz = k.i === 3 ? 540 : 430;
      if (k.human) { const e = dist(k, d); if (e < 330 && clearShot(k, d)) { k.fx = (d.x - k.x) / (e || 1); k.fy = (d.y - k.y) / (e || 1); } } // yakındaysa doktora kendisi nişan alır
      k.throwCd = k.bot ? 5.2 / this.cfg.brain : k.i === 3 ? 1.3 : 2.1; this.shots.push({ id: this.nid++, x: k.x + k.fx * 16, y: k.y + k.fy * 16, vx: k.fx * hz, vy: k.fy * hz, t: .75, by: k, kind: Math.floor(this.rnd() * 3), r: 0 }); this.ev('throw', { k });
    }
  }
  wake(k) { // uyanış: başında bekleyen doktor yatakta yastık bulur
    const d = this.doc; k.calm = 0; k.zip = 0; k.grace = k.human ? 1.8 : 1.4; k.ai.t = 0; k.ai.mode = 'idle'; k.ai.brave = 1; k.dashCd = 0;
    if (dist(k, d) < 240) { const far = HIDES.slice().sort((p, q) => dist(q, d) - dist(p, d)), h = far[Math.floor(this.rnd() * 3)]; k.decoy = 5; k.x = h.x; k.y = h.y; k.ai.np = null; this.addNerve(12); this.ev('decoy', { k }); }
    else this.ev('awake', { k });
    if (k.scared) { k.scared = false; this.startCry(k, k.human ? 1.6 : 7); }
  }
  bed(k, sec) { k.held = 0; k.wrig = 0; k.calm = k.calmMax = sec; k.cry = 0; k.hid = 0; k.still = 0; k.actT = 0; k.cesaret = 0; k.slipT = 0; k.dodgeT = 0; k.dashT = 0; k.hizT = 0; k.ustu = false; k.stun = 0; k.ai.mode = 'idle'; k.ai.t = .5; k.ai.np = null; if (k.human) { k.zip = .45; k.zx = k.x; k.zy = k.y; } }

  stepTraps(dt) {
    const d = this.doc;
    this.traps = this.traps.filter(q => {
      q.arm = Math.max(0, q.arm - dt); q.left -= dt; if (q.left <= 0) return false; if (q.arm > 0) return true;
      const own = this.kids.find(k => k.id === q.by), hit = o => { o.slipT = q.kind === 'araba' ? .6 : 0; const m = Math.hypot(o.fx, o.fy) || 1; o.sx = o.fx / m; o.sy = o.fy / m; };
      if (!d.pick && !d.ch && d.slipT <= 0 && dist(q, d) < (q.kind === 'sabun' ? 40 : 28)) {
        if (q.kind === 'sabun') { if (!q.used) { q.used = 1; q.left = Math.min(q.left, 7); own && own.st.trap++; this.stats.trap++; this.addNerve(8); this.ev('sabun', { k: own }); } return true; }
        if (own && this.kids.some(k => !k.calm && !k.held && dist(k, d) < 170)) this.an(56, own, `${own.name} tuzağı öyle bir yere koydu ki doktor kovalarken bastı`);
        if (q.kind === 'araba') { hit(d); d.lungeT = 0; } else { d.stun = .4; d.tea = 0; if (d.tray) { d.tray = false; } }
        d.actT = 0; d.auto = ''; own && own.st.trap++; this.stats.trap++; this.addNerve(13); this.addChaos(2, d); this.ev(q.kind === 'araba' ? 'slip' : 'duck', { x: q.x, y: q.y, who: 'doc', k: own }); return false;
      }
      if (q.kind === 'araba') for (const k of this.kids) if (k.id !== q.by && !k.calm && !k.held && !(k.hid > 0) && !(k.dodgeT > 0) && k.slipT <= 0 && k.v > .3 && dist(q, k) < 24) { hit(k); if (own) own.st.dost++; this.ev('slip', { x: q.x, y: q.y, who: k.id, k: own }); return false; }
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
        const h = d.pick; if (h) { h.k.wrig += .6; if (h.k.wrig >= 1) { L.release(h.k, .9); d.pick = null; if (o.by !== h.k) { o.by.st.free++; this.an(66, o.by, `${o.by.name} terliği tam isabet attı, ${h.k.name} doktorun elinden kurtuldu`); } L.ev('cut', { k: h.k, by: o.by.id }); } }
        if (!d.pick && !d.ch) d.stun = .5; d.hurt = d.pick ? 1.2 : 2.6; d.actT = 0; d.auto = ''; L.combo = 0; L.stats.hit++; o.by.st.hit++; L.addChaos(3, d); L.addNerve(12); L.ev('hit', { x: d.x, y: d.y, who: 'doc', kind: o.kind }); return false;
      }
      for (const k of L.kids) if (k !== o.by && !k.calm && !(k.hid > 0) && !(k.dodgeT > 0) && !k.held && dist(o, k) < 28) { k.stun = .7; o.by.st.dost++; L.addChaos(2); L.ev('hit', { x: k.x, y: k.y, who: k.id, kind: o.kind }); if (k.bot) { k.ai.mode = 'idle'; k.ai.t = .1; k.throwCd = Math.min(k.throwCd, .8); } return false; }
      return true;
    });
  }
  startCry(k, t) { k.cry = t; k.hid = 0; this.stats.cry++; k.st.cry++; this.ev('cry', { k }); }
  treat() {
    const c = this.doc.ch, k = c.k, ces = k.cesaret; this.doc.ch = null; if (!this.online) for (const q of this.kids) if (q !== k) q.grace = Math.max(q.grace, 1); // kartlar üst üste açılmasın
    this.bed(k, k.human ? BED : this.cfg.calm - (this.online ? 1 : 3) + this.rnd() * (this.online ? 2 : 6)); k.pat = 16 + this.rnd() * 14;
    if (this.t - this.sonCalm < 7) this.an(60, this.doc, `${this.doc.name} yedi saniyede iki çocuk yatırdı`); this.sonCalm = this.t; this.stats.calm++; if (!c.miss) this.stats.first++; this.addChaos(-(this.online ? 6 : 7) - 2.5 * ces, this.doc); this.addNerve(-6); this.points(100 >> c.miss, k); this.ev('calm', { k, tool: c.tool }); k.need = this.newNeed();
  }
  finish(c) {
    const d = this.doc; d.ai.job = null;
    if (c.type === 'note') { this.noteCd = 7; this.addNerve(-10); this.points(40, d); this.ev('note'); }
    if (c.type === 'fix') { if (this.chaos > 86) this.an(48 + this.chaos / 3, d, `Kaos ${Math.round(this.chaos)} iken ${d.name} ${DUZELTTI[c.s.id]}`); c.s.on = false; c.s.cd = 9; this.stats.fix++; this.addChaos(-3 * this.agir, c.s); this.points(50, d); this.ev('fix', { s: c.s }); this.kopar(c.s); }
    if (c.type === 'trap') { this.traps = this.traps.filter(q => q !== c.q); this.points(30, d); this.addNerve(-3); this.ev('clean', { x: c.q.x, y: c.q.y }); }
    if (c.type === 'cab') { d.tray = true; this.ev('tray'); }
    if (c.type === 'phone') { this.phone.ring = 0; this.phone.next = this.t + 26 + this.rnd() * 10; this.addChaos(-2, PHONE); this.points(60, d); this.ev('answer'); }
    if (c.type === 'tea') { this.tea.ready = false; this.tea.next = this.t + 34; d.tea = 8; this.addNerve(-40); this.ev('sip'); }
    if (c.type === 'give') {
      const k = c.k; if (!k.calm && (!k.bot || this.rnd() < .34 + this.night * .08)) { k.med = 2; k.cheek = 6; k.ai.t = 0; this.ev('cheek', { k }); } else this.swallow(k);
    }
    if (c.type === 'check') this.swallow(c.k);
  }
  swallow(k) { k.grace = Math.max(k.grace, 1.2); k.med = 3; k.cheek = 0; this.stats.med++; this.addChaos(-3, this.doc); this.points(70, k); this.ev('swallow', { k }); }

  result() {
    const s = this.stats, P = [{ kim: 'doc', ch: 5, name: this.doc.name, human: this.doc.human, st: { ...s }, puan: s.calm * 100 + s.first * 50 + s.fix * 40 + s.med * 50 + s.scare * 20 }];
    for (const k of this.kids) { const q = k.st; P.push({ kim: k.id, ch: k.i, name: k.name, human: k.human, st: { ...q }, puan: q.prank * 100 + q.hit * 60 + q.trap * 80 + q.free * 70 + q.esc * 50 + q.spit * 60 + q.cry * 15 }); }
    // Herkese bir unvan: en belirgin huyu. Aynı unvan iki kişiye verilmez.
    const A = []; for (const p of P) { const q = p.st, ekle = (unvan, n, w, neden) => { if (n > 0) A.push({ kim: p.kim, unvan, neden, w: n * w }); };
      if (p.kim === 'doc') {
        ekle(this.over === 'doc' ? 'Nöbetin kahramanı' : 'Yorgun savaşçı', q.calm, 1, `${q.calm} çocuğu yatağına yolladı`); ekle('Dert ortağı', q.calm > 3 && q.first / q.calm > .8 ? q.first : 0, 1.3, `${q.first} derdi ilk seferde bildi`); ekle('Tamirat şefi', q.fix, .8, `${q.fix} yaramazlığı toparladı`);
        ekle('Servisin megafonu', q.scare > 5 ? q.scare : 0, .75, `${q.scare} çocuğu bağırarak yatırdı`); ekle('Sabır taşı', q.rage ? 0 : 12, 1, 'bir kez bile tepesi atmadı'); ekle('Terlik mıknatısı', q.hit > 9 ? q.hit : 0, .5, `${q.hit} terlik yedi`); ekle('Hava kucaklayan', q.miss > 5 ? q.miss : 0, .8, `${q.miss} kez boşluğu yakaladı`);
      } else {
        ekle('Baş belası', q.prank, 1, `${q.prank} yaramazlık yaptı`); ekle('Terlik şampiyonu', q.hit, .7, `doktoru ${q.hit} kez vurdu`); ekle('Tuzak ustası', q.trap, 1.3, `doktoru ${q.trap} kez tuzağa düşürdü`); ekle('Kurtarıcı', q.free, 2, `${q.free} arkadaşını kurtardı`); ekle('Elden kaçan', q.esc, 1.4, `doktorun elinden ${q.esc} kez kaçtı`);
        ekle('Dil altı uzmanı', q.spit, 1.6, `${q.spit} kez ilacı tükürdü`); ekle('Kıl payı ustası', q.near, 1.5, `doktoru ${q.near} kez dibinden atlattı`); ekle('Elebaşı', q.zincir > 2 ? q.zincir : 0, 2.2, `${q.zincir} halkalı zincirin içindeydi`); ekle('Görünmez çocuk', q.sak > 12 ? q.sak / 6 : 0, 1, `${Math.round(q.sak)} saniye saklandı`);
        ekle('Dost ateşi', q.dost > 2 ? q.dost : 0, .9, `${q.dost} kez kendi arkadaşını devirdi`); ekle('Ağlama birincisi', q.cry, .4, `${q.cry} kez ortalığı ayağa kaldırdı`); ekle('Yatak müdavimi', q.caught > 4 ? q.caught : 0, .5, `${q.caught} kez yakalandı, pes etmedi`);
      }
    }
    const U = new Map(), al = new Set(); for (const a of A.sort((a, b) => b.w - a.w)) if (!U.has(a.kim) && !al.has(a.unvan)) { U.set(a.kim, a); al.add(a.unvan); }
    const YEDEK = ['Sağ kol', 'Suç ortağı', 'Gece kuşu', 'Gölge yaramaz'], unvanlar = P.map(p => { const a = U.get(p.kim); return a ? { kim: p.kim, unvan: a.unvan, neden: a.neden } : p.kim === 'doc' ? this.over === 'doc' ? { kim: 'doc', unvan: 'Nöbetçi', neden: 'sabahı gördü, bu da bir şey' } : { kim: 'doc', unvan: 'İyi niyetli nöbetçi', neden: 'elinden geleni yaptı, servis daha fazlasını' } : p.puan > 0 ? { kim: p.kim, unvan: YEDEK.shift(), neden: p.st.prank ? `${p.st.prank} yaramazlık yaptı` : p.st.hit ? `doktoru ${p.st.hit} kez vurdu` : 'ortalığı karıştırmaya yardım etti' } : { kim: p.kim, unvan: 'Uslu çocuk', neden: 'hiçbir şeye karışmadı, güya' }; });
    // Gecenin yıldızı: kazanan tarafın en iyisi
    const side = P.filter(p => (p.kim === 'doc') === (this.over === 'doc')), y = side.reduce((a, b) => b.puan > a.puan ? b : a), { unvan, neden } = unvanlar.find(u => u.kim === y.kim);
    // En iyi an: kazanan tarafınki biraz öne geçer
    const E = this.anlar.map(a => ({ ...a, p: a.p + ((a.kim === 'doc') === (this.over === 'doc') ? 6 : 0) })).sort((a, b) => b.p - a.p)[0], dk = E ? Math.floor(E.t / this.cfg.dur * 480) : 0;
    const an = E ? { kim: E.kim, t: Math.round(E.t), saat: String(dk / 60 | 0).padStart(2, '0') + ':' + String(dk % 60).padStart(2, '0'), metin: E.metin } : null;
    // Rövanş isteği: ne kadar yaklaşıldığı
    const kalan = Math.ceil(this.cfg.dur - this.t), c = Math.round(this.chaos), kilpayi = this.over === 'kids' ? (kalan <= 25 ? `Sabaha ${Math.max(1, kalan)} saniye kalmıştı.` : '') : c >= 94 ? `Kaos ${c}: tek bir yaramazlık daha yeterdi.` : c >= 80 ? `Kaos ${c}: çocuklara az kalmıştı.` : '';
    const tip = this.over === 'doc' ? '' : s.fix < 4 ? 'Açık kalan TV, zil ve sebil kaosu sürekli büyütür.' : s.cry > 6 ? 'Önce ağlayanları yakala, ağlama bulaşır.' : 'Zincirin son halkasını söndürürsen zincir kopar.';
    return { win: this.over, night: this.night, online: this.online, stars: this.stars || 0, score: this.score, chaos: c, t: Math.round(this.t), players: P, yildiz: { kim: y.kim, unvan, neden }, unvanlar, an, kilpayi, egri: this.egri.slice(0, 41), tip };
  }

  // --- ağ paketi: alan listeleri iki uçta aynı ---
  initPack() { return { night: this.night, dur: this.cfg.dur, doc: { name: this.doc.name, human: this.doc.human }, kids: this.kids.map(k => ({ ch: k.i, name: k.name, human: k.human })) }; }
  // kim: 'doc' verilirse karanlıkta görünmeyen çocukların yeri pakete konmaz (son görüldükleri yer gider)
  pack(kim) {
    if (kim === 'doc' && this.dark > .5) return this.docPack();
    if (this.pk && this.pk.at === this.t) return this.pk.p; // aynı tikte herkese aynı paket
    const d = this.doc, idx = k => this.kids.indexOf(k), n2 = v => Math.round(v * 100) / 100;
    const p = { T: n2(this.t), c: n2(this.chaos), sc: this.score, d: enc(d, DF), k: this.kids.map(k => enc(k, KF)),
      sp: this.spots.map(s => (s.on ? 1000 : 0) + (s.cd > 0 ? 500 : 0) + Math.round(s.prog * 100)), w: this.spots.map(s => s.who).join(''),
      sh: this.shots.map(o => [o.id, Math.round(o.x), Math.round(o.y), n2(o.r), o.kind]), tr: this.traps.map(q => [q.id, TKIND.indexOf(q.kind), Math.round(q.x), Math.round(q.y), +q.by.slice(1), q.arm > 0 ? 1 : 0]),
      m: [n2(Math.max(0, this.phone.ring)), this.tea.ready ? 1 : 0, this.med.on ? 1 : 0, this.noteCd <= 0 ? 1 : 0, this.quiet > 0 ? 1 : 0] };
    if (d.pick) p.pi = [idx(d.pick.k), d.pick.k.need, d.pick.opts, d.pick.bad, n2(d.pick.t)];
    if (d.ch) p.ch = [idx(d.ch.k), d.ch.tool, n2(d.ch.t), d.ch.dur];
    if (this.dark > 0) p.dk = n2(this.dark); if (this.zincir.n > 0) p.z = [this.zincir.n, n2(this.zincir.t), this.spots.indexOf(this.zincir.son), +this.zincir.kim.slice(1)];
    if (this.events.length) p.e = this.evPack(this.events);
    this.pk = { at: this.t, p }; return p;
  }
  evPack(L) { return L.filter(e => e.type !== 'pts').map(e => { const o = { ...e }; if (e.k) o.k = this.kids.indexOf(e.k); if (e.s) o.s = this.spots.indexOf(e.s); if (o.x != null) { o.x = Math.round(o.x); o.y = Math.round(o.y); } return o; }); }
  docPack() {
    const p = { ...this.pack() }, lit = q => this.isikta(q); if (p.e) { p.e = this.evPack(this.events.filter(e => this.duyulur(e))); if (!p.e.length) delete p.e; }
    p.k = p.k.map((a, n) => { const k = this.kids[n]; return k.gizli ? enc({ x: k.gx, y: k.gy, fx: 0, fy: 1, med: k.med, human: k.human, cesaret: k.cesaret, gizli: true }, KF) : a; });
    p.sp = p.sp.map((v, n) => this.spots[n].on || lit(this.spots[n]) ? v : v - v % 500); p.w = this.spots.map(s => lit(s) ? s.who : 0).join(''); p.tr = p.tr.filter((a, n) => lit(this.traps[n])); if (p.z) p.z = [...p.z.slice(0, 3), 0]; return p;
  }
  // Telefondaki seyirlik kopya: paketle beslenir, body() ve bağlam işlevleri aynen çalışır
  static view(init, you) {
    const S = new Sim(init.night, null, 1, { online: true, doc: init.doc, kids: init.kids }); S.view = true; S.cfg = { ...S.cfg, dur: init.dur }; S.human = you === 'doc' ? 'doc' : 'kid'; S.me = you; S.mi = you === 'doc' ? 0 : +you.slice(1); S.flash = 0; return S;
  }
  apply(p) {
    const d = this.doc; this.t = p.T; this.chaos = p.c; this.score = p.sc; dec(d, p.d, DF); this.kids.forEach((k, n) => { if (p.k[n]) { dec(k, p.k[n], KF); k.bot = !k.human; } }); d.bot = !d.human;
    this.spots.forEach((s, n) => { const v = p.sp[n]; s.on = v >= 1000; s.cd = v % 1000 >= 500 ? 1 : 0; s.prog = v % 500 / 100; s.who = +p.w[n]; });
    this.shots = p.sh.map(a => ({ id: a[0], x: a[1], y: a[2], r: a[3], kind: a[4] })); this.traps = p.tr.map(a => ({ id: a[0], kind: TKIND[a[1]], x: a[2], y: a[3], by: 'k' + a[4], arm: a[5] ? .3 : 0 }));
    this.dark = p.dk || 0; const z = p.z; this.zincir = z ? { n: z[0], t: z[1], son: this.spots[z[2]] || null, kim: 'k' + z[3], l: [] } : { n: 0, t: 0, son: null, kim: null, l: [] };
    this.phone.ring = p.m[0]; this.tea.ready = !!p.m[1]; this.med.on = !!p.m[2]; this.noteCd = p.m[3] ? 0 : 1;
    d.pick = p.pi ? { k: this.kids[p.pi[0]], opts: p.pi[2], bad: p.pi[3], t: p.pi[4] } : null; if (p.pi) d.pick.k.need = p.pi[1];
    d.ch = p.ch ? { k: this.kids[p.ch[0]], tool: p.ch[1], t: p.ch[2], dur: p.ch[3] } : null;
    return (p.e || []).map(e => { const o = { ...e }; if (e.k != null) o.k = this.kids[e.k]; if (e.s != null) o.s = this.spots[e.s]; return o; });
  }
}
// [alan, ölçek]; ölçek 0 = doğru/yanlış
const TKIND = ['araba', 'sabun', 'ordek'];
const DF = [['x', 10], ['y', 10], ['fx', 100], ['fy', 100], ['v', 50], ['stun', 100], ['slow', 100], ['tea', 50], ['tray', 0], ['nerve', 10], ['rage', 100], ['lungeT', 100], ['lungeCd', 100], ['lx', 100], ['ly', 100], ['slipT', 100], ['sx', 100], ['sy', 100], ['hurt', 20], ['actT', 100], ['actDur', 100], ['human', 0], ['hx', 100], ['hy', 100], ['dashTam', 100], ['birak', 100]];
const KF = [['x', 10], ['y', 10], ['fx', 100], ['fy', 100], ['v', 50], ['stun', 100], ['calm', 100], ['held', 1], ['wrig', 100], ['hid', 10], ['tired', 50], ['dodgeT', 100], ['dx', 100], ['dy', 100], ['dashT', 100], ['dashCd', 100], ['slipT', 100], ['sx', 100], ['sy', 100], ['decoy', 10], ['med', 1], ['cheek', 50], ['cry', 50], ['cryCd', 10], ['throwCd', 50], ['trapCd', 10], ['grace', 50], ['zip', 100], ['human', 0], ['hizT', 100], ['ustu', 0], ['dashTam', 100], ['cesaret', 1], ['gizli', 0]];
const enc = (o, F) => F.map(([f, q]) => { const v = o[f]; return q ? Math.round(Math.max(f === 'x' || f === 'y' || f.length === 2 ? -1e6 : 0, +v || 0) * q) : v ? 1 : 0; });
const dec = (o, a, F) => { for (let i = 0; i < F.length; i++) { const [f, q] = F[i]; if (a[i] != null) o[f] = q ? a[i] / q : !!a[i]; } };
root.NobetSim = { Sim, WALLS, FURN, SPOTS, HOMES, NIGHTS, ONLINE, NAMES, TOOLS, CASES, TRAITS, PERKS, TRAPS, BED, HIDES, PHONE, CAB, TEA, PUDDLE, FENER, FINAL, ZINCIR, GIZLI: KF.length - 1, oda, dist, inside };
})(typeof window !== 'undefined' ? window : globalThis);
