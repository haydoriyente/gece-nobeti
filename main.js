{
const { Sim, NIGHTS, TOOLS, CASES, TRAITS, dist } = NobetSim, $ = i => document.getElementById(i), stage = $('stage'), cv = $('cv'), ctx = cv.getContext('2d');
let S = null, mode = 'home', role = 'doc', night = 0, view = {}, rot = false, sc = 1, parts = [], bubbles = [], toastT = 0, toastP = 0, acc = 0, last = 0, clock = 0, shake = 0, sayT = 2;
let best = {}; try { best = JSON.parse(localStorage.getItem('nobet1') || '{}'); } catch {}
const LINES = {
  idle: ['Uykum yok ki!', 'Bir su daha!', 'Ben yapmadım!', 'Yakalayamazsın!', 'Sabah oldu mu?', 'Son bir oyun!', 'O başlattı!'],
  whine: ['Doktooor!', 'Bana bakmıyosun!', 'O bana vurduuu!', 'Annemi isterim!', 'Karnım ağrıyo… galiba', 'Sıkıldıııım!', 'Bu haksızlık!', 'Seni şikâyet edicem!', 'Uyuyamıyoruuum!', 'Terliğim kayboldu!', 'O daha çok aldı!'],
  calm: [['Esniyorum galiba…', 'Gözüm kapanıyo'], ['Hııı… hoooh', 'Karanlık o kadar da kötü değil'], ['Annem öptü beni!', 'Yarın geliyolarmış!'], ['Ben kazandım!', 'Yarın rövanş!'], ['Tamam… biraz iyiyim', 'Barışırım belki'], ['Bir yıldızım oldu!', 'Beş yıldız ne ediyo?'], ['Bak, bu ejderha', 'Bunu kapıya asalım']],
  talk: ['Bununla uykun gelir', 'Derin nefes al…', 'Hadi evi arayalım', 'Kim oynamak ister?', 'Gel, anlat bakalım', 'Bir yıldız kazandın!', 'Al kalemi, çiz bakalım'], phone: ['Acil’den konsültasyon', 'Yanlış numara', 'Laboratuvar arıyor', 'Epikriz bitti mi diyorlar'],
};
const pick = a => a[Math.random() * a.length | 0];
const say = (o, text, life = 1.7) => { bubbles = bubbles.filter(b => b.o !== o); if (bubbles.length > 2) bubbles.shift(); bubbles.push({ o, text, life }); };
const toast = (t, s = 2.6, pr = 1) => { if (toastT > 0 && toastP > pr) return; $('toast').textContent = t; toastT = s; toastP = pr; };
const burst = (x, y, c, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 60 + Math.random() * 150; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: .6, s: 4 + Math.random() * 5, c: Array.isArray(c) ? pick(c) : c }); } };

// --- ekran: dik tutulan telefonda sahne 90° döner, oyuncu telefonu yan çevirir ---
function fit() {
  const w = innerWidth, h = innerHeight; rot = h > w; const W = rot ? h : w, H = rot ? w : h; sc = Math.min(W / 1280, H / 720); view.w = W / sc; view.h = H / sc; view.ox = (view.w - 1280) / 2; view.oy = (view.h - 720) / 2;
  stage.style.width = view.w + 'px'; stage.style.height = view.h + 'px'; stage.style.transform = rot ? `translate(${w}px,0) rotate(90deg) scale(${sc})` : `scale(${sc})`;
  view.k = sc * Math.min(2, devicePixelRatio || 1); cv.width = Math.round(view.w * view.k); cv.height = Math.round(view.h * view.k);
}
addEventListener('resize', fit); fit();
const pos = e => rot ? { x: e.clientY / sc, y: (innerWidth - e.clientX) / sc } : { x: e.clientX / sc, y: e.clientY / sc };

// --- girdi ---
const keys = {}, inp = { mx: 0, my: 0, act: false, pick: null, throw: false, dash: false, cry: false }; let joy = null;
const pad = $('pad'), nub = $('nub');
const home = () => { pad.style.left = '40px'; pad.style.top = view.h - 226 + 'px'; pad.style.bottom = 'auto'; nub.style.transform = ''; };
stage.addEventListener('pointerdown', e => { Ses.init(); if (mode !== 'play' || joy || e.target.closest('button')) return; const p = pos(e); if (p.x > view.w * .6) return; joy = { id: e.pointerId, x: p.x, y: p.y, dx: 0, dy: 0 }; pad.style.left = p.x - 95 + 'px'; pad.style.top = p.y - 95 + 'px'; pad.style.bottom = 'auto'; });
addEventListener('pointermove', e => { if (!joy || e.pointerId !== joy.id) return; const p = pos(e); let x = p.x - joy.x, y = p.y - joy.y; const d = Math.hypot(x, y), m = Math.min(1, 72 / (d || 1)); x *= m; y *= m; joy.dx = x / 72; joy.dy = y / 72; nub.style.transform = `translate(${x}px,${y}px)`; });
const drop = e => { if (joy && e.pointerId === joy.id) { joy = null; home(); } }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
addEventListener('contextmenu', e => e.preventDefault());
const hold = $('act'); hold.addEventListener('pointerdown', e => { inp.act = inp.tap = true; hold.classList.add('dn'); try { hold.setPointerCapture(e.pointerId); } catch {} }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) hold.addEventListener(t, () => { inp.act = false; hold.classList.remove('dn'); });
addEventListener('keydown', e => { keys[e.code] = 1; if (mode !== 'play') return; if (e.code === 'Escape') return setPause(); if (e.repeat) return; const n = +e.key; if (n >= 1 && n <= 3) (role === 'doc' ? (inp.pick = n - 1) : (inp[['throw', 'dash', 'cry'][n - 1]] = true)); if (role === 'doc' && (e.code.startsWith('Shift') || e.code === 'KeyF')) inp.dash = true; if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); });
addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; inp.act = false; if (mode === 'play') setPause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') setPause(); });
function read() { const x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0); return { ...inp, mx: x || (joy ? joy.dx : 0), my: y || (joy ? joy.dy : 0), act: inp.act || !!inp.tap || !!keys.Space || !!keys.KeyE }; }

// --- tuşlar ---
const NAMES = { melatonin: 'Melatonin', nefes: 'Nefes egzersizi', aile: 'Ailesini ara', oyun: 'Oyun terapisi', sohbet: 'Sohbet et', cizelge: 'Yıldız çizelgesi', resim: 'Resim yaptır' };
function buttons() {
  const list = role === 'doc' ? [['atil', 'Atıl', '#ff9f5c', () => inp.dash = true]] : [['firlat', 'Fırlat', '#ff7a9c', () => inp.throw = true], ['kos', 'Koş', '#ffc83d', () => inp.dash = true], ['agla', 'Ağla', '#5fd6ee', () => inp.cry = true]];
  $('tools').innerHTML = list.map(l => `<button class="b" style="--c:${l[2]}">${Ciz.svg(l[0])}${l[1]}</button>`).join('');[...$('tools').children].forEach((b, i) => b.addEventListener('pointerdown', list[i][3]));
}
const HOW = { doc: [['kos', 'Yakala', 'Çocuğun peşinden koş, dokunman yeter'], ['sohbet', 'Çözümü seç', 'Derdini oku, üç seçenekten birini seç'], ['tamam', 'Toparla', 'TV, telefon, ilaç: yanına git, butona bas'], ['agla', 'Sinirine dikkat', 'Dolunca tepen atar: hızlanırsın, çocuklar ağlar']], kid: [['firlat', 'Fırlat', 'Doktoru vur, arkadaşını elinden kurtar'], ['kos', 'Yaramazlık', 'İşaretli yere git, Yap tuşunu basılı tut'], ['ilac', 'Dil altı', 'İlacı saklarsan 6 saniye doktordan kaç'], ['agla', 'Ağla', 'Kaosu artırır, yakındakilere de bulaşır']] };
const show = id => { $('care').hidden = id !== null || !cardKey; for (const s of ['home', 'role', 'pause', 'end']) $('s-' + s).hidden = s !== id; $('hud').hidden = !(id === null || id === 'pause'); };
function roleUi() {
  for (const b of $('roles').children) b.classList.toggle('sel', b.dataset.r === role);
  $('how').innerHTML = HOW[role].map(h => `<div>${Ciz.svg(h[0])}<b>${h[1]}</b>${h[2]}</div>`).join('');
  $('nights').innerHTML = NIGHTS.map((n, i) => { const s = best[role + i]; return `<button class="big" data-n="${i}">${i + 1}. gece<small>${s ? (role === 'doc' ? s + ' yıldız' : 'Kazandın') : n.title}</small></button>`; }).join('');
}
function start(n) { night = n; cardKey = ''; $('care').hidden = true; S = new Sim(n, role, Date.now() & 0xffffff); parts = []; bubbles = []; mode = 'play'; toastT = 0; toastP = 0; acc = 0; joy = null; Object.assign(inp, { act: false, pick: null, throw: false, dash: false, cry: false }); buttons(); home(); show(null); Ses.init(); Ses.music(true); toast(role === 'doc' ? 'Oklu çocuğu yakala! Yaklaşınca Atıl' : 'İşaretli yerlere git, Yap tuşunu basılı tut', 5); }
function demo() { S = new Sim(1, null, Date.now() & 0xffff); S.cfg = { ...S.cfg, heat: .3 }; parts = []; bubbles = []; }
function setPause() { if (mode !== 'play') return; mode = 'pause'; show('pause'); Ses.music(false); }
const toMenu = () => { mode = 'home'; demo(); show('role'); roleUi(); Ses.music(true); Ses.chaos = 10; };
const on = (id, f) => $(id).addEventListener('click', () => { Ses.init(); Ses.play('tap'); f(); });
on('ward', () => { Ses.music(true); show('role'); roleUi(); }); on('pause', setPause); on('resume', () => { mode = 'play'; show(null); Ses.music(true); }); on('quit', toMenu); on('menu', toMenu); on('again', () => start(night)); on('next', () => start(night + 1));
$('roles').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { role = b.dataset.r; Ses.play('tap'); roleUi(); } }); $('nights').addEventListener('click', e => { const b = e.target.closest('button'); if (b) start(+b.dataset.n); });
const sndUi = () => $('snd').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z${Ses.on ? 'M16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11' : 'M17 9.500l5 5M22 9.500l-5 5'}"/></svg>`;
on('snd', () => { Ses.toggle(); sndUi(); }); sndUi(); $('pause').innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';

function events() {
  const quiet = mode !== 'play';
  for (const e of S.events) {
    const doc = role === 'doc', P = n => !quiet && Ses.play(n), To = (...a) => !quiet && toast(...a);
    switch (e.type) {
      case 'pts': if (doc || quiet) parts.push({ x: e.x, y: e.y - 100, vx: 0, vy: -46, life: 1.1, s: 30, c: '#ffc83d', text: '+' + e.v }); break;
      case 'talk': P('talk'); say(S.doc, LINES.talk[e.tool], 1.1); break;
      case 'calm': P('calm'); say(e.k, pick(LINES.calm[e.tool]), 2); burst(e.k.x, e.k.y - 40, ['#ffc83d', '#ff7a9c', '#5fd6ee', '#fff'], 14); if (!doc && !e.k.bot) To('Yakalandın! 7 saniye yataktasın', 2.6, 2); break;
      case 'wrong': P('wrong'); if (quiet || !doc) say(e.k, pick(['Onu istemiyorum!', 'Yaa hayır!', 'Hiç anlamıyosun!'])); break;
      case 'catch': P('fix'); burst(e.k.x, e.k.y - 40, '#fff', 8); if (!doc && !e.k.bot) To('Yakalandın! Arkadaşların doktoru vurursa kurtulursun', 2, 2); break;
      case 'rage': S.stats.rage++; P('rage'); shake = .6; say(S.doc, 'YATAAAĞAAA!', 2.4); To(doc ? 'Tepen attı! Dokunduğun çocuk yatağa kaçar' : 'Doktorun tepesi attı, KAÇ!', 3, 5); for (const k of S.kids) if (!k.calm && Math.random() < .6) say(k, pick(['Kaçııın!', 'Eyvaaah!', 'Ben bi şey yapmadım!']), 1.8); break;
      case 'shame': P('shame'); say(S.doc, pick(['Ay… sesim çok mu çıktı?', 'Pardon çocuklar…', 'Bana bir çay lazım']), 2.4); break;
      case 'scare': P('hit'); say(e.k, pick(['Tamam tamam yattım!', 'Bağırmaaa!', 'Uyuyorum bile!'])); burst(e.k.x, e.k.y - 40, '#fff', 8); break;
      case 'lunge': P('lunge'); break;
      case 'miss': P('miss'); shake = .12; burst(S.doc.x, S.doc.y, '#ffffffaa', 8); { const k = S.kids.find(k => !k.calm && dist(k, S.doc) < 170); if (k) say(k, pick(['Iskaladın!', 'Kıl payı!', 'Yavaşsın doktor!'])); } break;
      case 'decoy': P('decoy'); say({ x: S.doc.x, y: S.doc.y }, 'Bu… yastık mı?!', 2); To(doc ? 'Yatakta yastık varmış! ' + e.k.name + ' kaçmış' : e.k.name + ' yastık numarasıyla kaçtı!', 2.6, 3); break;
      case 'thunder': if (e.n === 0) { P('thunder'); S.flash = 1; shake = .25; } else P('ring'); To(['Gök gürledi, ', 'Ambulans geçti, ', 'Biri dolabı çarptı, '][e.n] + e.k.name + ' uyandı!', 2.4, 3); break;
      case 'hide': say(e.k, 'Şşşt, burada yokum!', 1.6); break;
      case 'dodge': P('dodge'); say(e.k, pick(['Hop!', 'Olee!', 'Yanlış taraf!']), .9); break;
      case 'note': P('fix'); say(S.doc, pick(['Bir epikriz bitti!', 'Kaldı on dört…', 'Bunu kim okuyacak?'])); break;
      case 'rescue': P('win'); shake = .2; To('Gece hemşiresi yetişti! Bu gece bir daha gelemez', 4, 4); break;
      case 'throw': P('throw'); break;
      case 'hit': P('hit'); shake = e.who === 'doc' ? .3 : .12; burst(e.x, e.y - 40, '#fff', 8); parts.push({ x: e.x, y: e.y - 20, vx: 60, vy: -90, life: 1, kind: e.kind, r: 1, g: 300 }); parts.push({ x: e.x, y: e.y - 84, vx: 0, vy: -20, life: .6, s: 34, c: '#fff', text: 'PAT!' }); if (e.who !== 'doc') say(S.kids.find(k => k.id === e.who), pick(['Kim attı onu?', 'Şimdi gör!', 'Doktor, bana vurdu!'])); break;
      case 'land': parts.push({ x: e.x, y: e.y, vx: 0, vy: 0, life: 1.6, kind: e.kind, r: 1 }); break;
      case 'cut': To('Sözün yarıda kaldı!', 1.6); break;
      case 'prank': P('prank'); shake = .12; burst(e.s.x, e.s.y - 30, ['#ff7a9c', '#ffc83d'], 12); if (e.s.two) To('Yastık kalesi kuruldu!', 2.2); break;
      case 'fix': P('fix'); burst(e.s.x, e.s.y - 20, '#4fd0c5', 8); break;
      case 'cry': P('cry'); say(e.k, pick(LINES.whine), 2.4); break;
      case 'med': P('med'); To(doc ? 'İlaç saati! Tepsi dolapta' : 'İlaç saati! Doktordan uzak dur', 4, 3); break;
      case 'tray': P('fix'); To('Şimdi çocuklara dağıt', 2.4, 2); break;
      case 'cheek': P('swallow'); if (!e.k.bot) To('İlaç dilinin altında! 6 saniye kaç', 3, 3); else if (doc) To(e.k.name + ' yutmadı galiba… Ağzına bak!', 2.6, 3); break;
      case 'swallow': P('swallow'); say(e.k, pick(['Yuttum işte!', 'Böğğ!', 'Tadı kötü!'])); break;
      case 'spit': P('spit'); say(e.k, pick(['Tüh!', 'Hihihi, yutmadım!'])); if (doc) To(e.k.name + ' ilacı tükürdü!', 2.4, 3); break;
      case 'meddone': P('calm'); if (doc) To('Herkes ilacını içti!', 2.4, 3); break;
      case 'medfail': P('wrong'); To(doc ? e.n + ' çocuk ilacını içmedi' : 'İlaç saati atlatıldı!', 2.6, 3); break;
      case 'phone': P('ring'); if (doc) To('Telefon çalıyor!', 2.4); break;
      case 'answer': P('fix'); say(S.doc, pick(LINES.phone)); break;
      case 'tea': if (doc) To('Sıcak çay hazır: içersen hızlanırsın', 2.6); break;
      case 'sip': P('sip'); say(S.doc, 'Oh be, sıcak!'); break;
      case 'awake': say(e.k, pick(['Uyandııım!', 'Uyudum, bitti!', 'Çişim geldi!'])); break;
      case 'dash': if (!e.k.bot) P('dash'); break;
      case 'say': say(S.doc, e.text); break;
      case 'over': quiet ? demo() : end(); return;
    }
  }
  S.events.length = 0;
}
const STAR = c => `<svg viewBox="0 0 24 24"><path fill="${c}" d="M12 2l3 6.700 7.200.8-5.400 4.900 1.500 7.100L12 17.900l-6.300 3.600 1.500-7.100L1.800 9.500 9 8.700z"/></svg>`;
function end() {
  const doc = role === 'doc', win = S.over === (doc ? 'doc' : 'kids'), s = S.stats; mode = 'end'; Ses.music(false); Ses.play(win ? 'win' : 'lose'); show('end');
  $('e-t').textContent = doc ? (win ? 'Sabah oldu!' : 'Başhekim geldi!') : (win ? 'Servis sizin!' : 'Doktor sabahı gördü');
  $('stars').innerHTML = doc && win ? [1, 2, 3].map(i => STAR(i <= S.stars ? '#ffc83d' : '#ffffff33')).join('') : '';
  $('e-p').textContent = doc ? (win ? 'Çay soğudu ama servis ayakta.' : (s.fix < 4 ? 'İpucu: açık kalan TV, zil ve sebil kaosu sürekli büyütür.' : 'İpucu: önce ağlayanları yakala, ağlama bulaşıyor.')) : (win ? 'Başhekim terliği kafasına yedi.' : 'Yarın gece rövanş var.');
  $('e-s').textContent = doc ? `${S.score} puan · ${s.calm} çocuk yatağına döndü, ${s.first} tanesinde ilk seçim doğruydu · ${s.fix} toparlama${s.rage ? ' · tepen ' + s.rage + ' kez attı' : ''}` : `${s.prank} yaramazlık · ${s.hit} isabet · ${s.cry} ağlama · ${s.spit} tükürülen ilaç`;
  $('next').hidden = night > 1; if (win) { best[role + night] = Math.max(best[role + night] || 0, doc ? S.stars : 1); try { localStorage.setItem('nobet1', JSON.stringify(best)); } catch {} }
}
// Yakalanan çocuğun kartı: derdi, ipucu ve üç seçenek
let cardKey = '';
function care() {
  const p = role === 'doc' ? S.doc.pick : null, key = p ? p.k.id + p.opts + '|' + p.bad : ''; if (key === cardKey) return;
  const fresh = !cardKey; cardKey = key; $('care').hidden = !p; if (!p) return; joy = null; home(); if (fresh) careT = clock;
  const c = CASES[p.k.need], hint = p.bad.length > 1 || (night === 0 && S.stats.calm < 2);
  $('c-t').textContent = p.k.name + ': ' + c.title; $('c-q').textContent = (p.bad.length ? 'Bu işe yaramadı. ' : '') + '“' + c.clue + '”';
  $('c-o').innerHTML = p.opts.map(t => `<button style="--c:${Ciz.COL[TOOLS[t]]}" ${p.bad.includes(t) ? 'disabled' : ''} class="${hint && t === p.k.need ? 'hint' : ''}">${Ciz.svg(TOOLS[t])}${NAMES[TOOLS[t]]}</button>`).join('');
  $('c-h').textContent = p.k.name + ' nasıl kaçar? ' + TRAITS[p.k.i];
  [...$('c-o').children].forEach((b, i) => b.addEventListener('click', () => { if (clock - careT > .25) inp.pick = i; }));
}
let careT = 0;
function hud(dt) {
  const t = S.t / S.cfg.dur * 480; $('clock').textContent = String(t / 60 | 0).padStart(2, '0') + ':' + String((t % 60 / 10 | 0) * 10).padStart(2, '0');
  const c = S.chaos; $('fill').style.transform = `scaleX(${c / 100})`; $('fill').style.background = c < 40 ? '#4fd0c5' : c < 70 ? '#ff9f2e' : '#ff3d5c'; $('score').textContent = role === 'doc' ? S.score : ''; $('score').hidden = role !== 'doc';
  toastT -= dt; $('toast').style.opacity = toastT > 0 ? 1 : 0;
  const k = S.kids[0], c2 = role === 'doc' ? S.docContext() : k.calm > 0 ? null : S.kidContext(k), lab = c2 ? c2.label : 'Yap'; if (hold.firstChild.textContent !== lab) hold.firstChild.textContent = lab; hold.classList.toggle('off', !c2);
  const tb = $('tools').children; hold.classList.toggle('go', role === 'doc'); hold.hidden = role === 'doc' && (!c2 || !!S.doc.pick || !!S.doc.ch); care();
  const n = S.doc.rage > 0 ? S.doc.rage / 7 * 100 : S.doc.nerve; $('nfill').style.transform = `scaleX(${n / 100})`; $('nfill').style.background = S.doc.rage > 0 ? '#ff3d5c' : n > 55 ? '#ff9f2e' : '#b79cff'; $('nerve').classList.toggle('mad', S.doc.rage > 0);
  if (role === 'doc') { tb[0].classList.toggle('off', S.doc.lungeCd > 0); tb[0].hidden = !!S.doc.pick || !!S.doc.ch; } else { tb[0].classList.toggle('off', k.throwCd > 0 || k.calm > 0); tb[1].classList.toggle('off', k.dashCd > 0 || k.calm > 0); tb[2].classList.toggle('off', k.cryCd > 0 || k.calm > 0); }
}
function tick(now) {
  const dt = Math.min(.1, (now - last) / 1000 || 0); last = now;
  if (mode === 'play' || mode === 'home') {
    clock += dt; acc += dt;
    while (acc >= 1 / 60 && (mode === 'play' || mode === 'home')) { acc -= 1 / 60; const i = read(); S.step(1 / 60, mode === 'play' ? i : {}); inp.pick = null; inp.tap = false; inp.throw = inp.dash = inp.cry = false; if (S.events.length) events(); }
    for (const p of parts) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.g) p.vy += p.g * dt; else if (!p.text && p.kind == null) p.vy += 260 * dt; } parts = parts.filter(p => p.life > 0).slice(-90);
    for (const b of bubbles) b.life -= dt; bubbles = bubbles.filter(b => b.life > 0);
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 2.5);
    for (const k of S.kids) if (k.hid > 0 && (k.gig = (k.gig ?? 1.5) - dt) <= 0) { k.gig = 2.4; say(k, 'Kıkır kıkır…', 1); if (mode === 'play') Ses.play('giggle'); }
    sayT -= dt; if (sayT <= 0) { sayT = 2.2 + Math.random() * 1.6; const a = S.kids.filter(k => !k.calm && !k.held && !(k.hid > 0)); if (a.length) { const c = a.filter(k => k.cry > 0), k = pick(c.length ? c : a); say(k, pick(c.length ? LINES.whine : Math.random() < .5 ? LINES.whine : LINES.idle)); } }
    if (mode === 'play') { Ses.chaos = S.chaos; if (S.phone.ring > 0 && (clock * 1 | 0) !== ((clock - dt) * 1 | 0) && (clock | 0) % 2 === 0) Ses.play('ring'); hud(dt); }
  }
  shake = Math.max(0, shake - dt); const v = shake > 0 && !matchMedia('(prefers-reduced-motion:reduce)').matches ? { ...view, ox: view.ox + (Math.random() - .5) * shake * 34, oy: view.oy + (Math.random() - .5) * shake * 34 } : view;
  Ciz.frame(ctx, S, v, clock, parts, mode === 'play' || !$('s-home').hidden ? bubbles : []); requestAnimationFrame(tick);
}
window.__nobet = { get S() { return S; }, start, setRole(r) { role = r; } };
demo(); show('home'); requestAnimationFrame(tick);
}
