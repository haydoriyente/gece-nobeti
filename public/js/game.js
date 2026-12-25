// Maç ekranı: döngü, dokunma, göstergeler, olayların ses ve yazıya çevrilmesi.
// Dışarıya yalnız Oyun nesnesi açılır; menüler ui.js'dedir.
const Oyun = (() => {
  const { Sim, CASES, TOOLS, TRAITS, dist } = NobetSim, { Client, TICK, EMOTES } = NobetNet;
  const kok = document.getElementById('oyun');
  kok.innerHTML = `<div id="sahne"><canvas></canvas><div id="hud" hidden>
    <div class="h-ust"><div class="h-saat">00:00</div><div class="h-bar k"><i></i><span>Kaos</span></div><div class="h-bar s"><i></i><span>Sinir</span></div><div class="h-puan"></div>
      <button class="h-kare" data-b="ifade" aria-label="Hazır ifadeler"></button><button class="h-kare" data-b="ses" aria-label="Ses"></button><button class="h-kare" data-b="dur" aria-label="Duraklat"></button></div>
    <div class="h-toast" role="status"></div><div id="pad" class="bos"><div id="nub"></div></div><div class="h-tus"></div>
    <button id="act" hidden></button><button id="cirp" hidden></button>
    <div id="care" role="dialog" aria-label="Çözüm seç" hidden><div class="bas"></div><div class="ipucu"></div><div class="sec"></div><div class="huy"></div><div class="sure" hidden><i></i></div></div>
    <div id="ifade" hidden></div><div class="h-ag" hidden></div>
    <div class="h-perde" hidden><h2></h2><p></p><div></div></div></div></div>`;
  const q = s => kok.querySelector(s), sahne = q('#sahne'), cv = q('canvas'), ctx = cv.getContext('2d', { alpha: false }), hud = q('#hud'), pad = q('#pad'), nub = q('#nub'), act = q('#act'), cirp = q('#cirp'), care = q('#care'), tus = q('.h-tus'), toastEl = q('.h-toast'), ifadeEl = q('#ifade'), perde = q('.h-perde'), agEl = q('.h-ag');
  const saat = q('.h-saat'), kBar = q('.h-bar.k'), sBar = q('.h-bar.s'), kI = q('.h-bar.k i'), sI = q('.h-bar.s i'), puan = q('.h-puan'), kare = b => q(`[data-b=${b}]`);
  const az = matchMedia('(prefers-reduced-motion:reduce)');

  let S = null, C = null, mode = 'bos', role = 'doc', opt = null, view = {}, rot = false, sc = 1, parts = [], bubbles = [], toastT = 0, toastP = 0, acc = 0, last = 0, clock = 0, shake = 0, sayT = 2, raf = 0, overAt = 0, stopT = 0, seen = {}, sonuc = null, ringT = 0;
  const api = { solo, online, attract, stop, onEnd: null, onExit: null, onEmote: null, emote, serverEnd, get S() { return S; }, get client() { return C; }, get mode() { return mode; } };

  const LINES = {
    idle: ['Uykum yok ki!', 'Bir su daha!', 'Ben yapmadım!', 'Yakalayamazsın!', 'Sabah oldu mu?', 'Son bir oyun!', 'O başlattı!', 'Kim ışığı kapattı?', 'Acıktım galiba…'],
    whine: ['Doktooor!', 'Bana bakmıyosun!', 'O bana vurduuu!', 'Annemi isterim!', 'Karnım ağrıyo… galiba', 'Sıkıldıııım!', 'Bu haksızlık!', 'Seni şikâyet edicem!', 'Uyuyamıyoruuum!', 'Terliğim kayboldu!', 'O daha çok aldı!', 'Bana kızdıııı!'],
    calm: [['Esniyorum galiba…', 'Gözüm kapanıyo'], ['Hııı… hoooh', 'Karanlık o kadar da kötü değil'], ['Annem öptü beni!', 'Yarın geliyolarmış!'], ['Ben kazandım!', 'Yarın rövanş!'], ['Tamam… biraz iyiyim', 'Barışırım belki'], ['Bir yıldızım oldu!', 'Beş yıldız ne ediyo?'], ['Bak, bu ejderha', 'Bunu kapıya asalım']],
    talk: ['Bununla uykun gelir', 'Derin nefes al…', 'Hadi evi arayalım', 'Kim oynamak ister?', 'Gel, anlat bakalım', 'Bir yıldız kazandın!', 'Al kalemi, çiz bakalım'], phone: ['Acil’den konsültasyon', 'Yanlış numara', 'Laboratuvar arıyor', 'Epikriz bitti mi diyorlar'],
  };
  const TEDAVI = { melatonin: 'Melatonin', nefes: 'Nefes egzersizi', aile: 'Ailesini ara', oyun: 'Oyun terapisi', sohbet: 'Sohbet et', cizelge: 'Yıldız çizelgesi', resim: 'Resim yaptır' };
  const TUZAK = { araba: 'Araba', sabun: 'Sabun', ordek: 'Ördek' };
  const pick = a => a[Math.random() * a.length | 0], html = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const say = (o, text, life = 1.7) => { bubbles = bubbles.filter(b => b.o !== o); if (bubbles.length > 3) bubbles.shift(); bubbles.push({ o, text, life }); };
  const toast = (t, s = 2.4, pr = 1) => { if (toastT > 0 && toastP > pr) return; toastEl.textContent = t; toastT = s; toastP = pr; toastEl.classList.add('on'); };
  const burst = (x, y, c, n) => { if (az.matches) n = n / 3 | 0; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 60 + Math.random() * 150; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: .6, s: 4 + Math.random() * 5, c: Array.isArray(c) ? pick(c) : c }); } };
  const ses = (n, o) => { if (mode === 'oyna') Ses.play(n, o); };
  // Uzaktaki olay kısık, ekrandaki yerine göre sağdan ya da soldan gelir; titreşim yalnız seni ilgilendirirse
  const uzak = (x, own) => ({ vol: own ? 1 : .55, pan: Math.max(-.8, Math.min(.8, (x - 640) / 700)), titre: !!own });

  // --- ekran: dik tutulan telefonda sahne 90° döner, oyuncu telefonu yan çevirir ---
  function fit() {
    const w = kok.clientWidth || innerWidth, h = kok.clientHeight || innerHeight, play = mode === 'oyna' || mode === 'mola';
    rot = play && h > w; const W = rot ? h : w, H = rot ? w : h;
    sc = play ? Math.min(W / 1280, H / 720) : Math.max(W / 1280, H / 720); // menü arkasında ekranı kaplar
    view.w = W / sc; view.h = H / sc; view.ox = (view.w - 1280) / 2; view.oy = (view.h - 720) / 2;
    sahne.style.width = view.w + 'px'; sahne.style.height = view.h + 'px'; sahne.style.transform = rot ? `translate(${w}px,0) rotate(90deg) scale(${sc})` : `scale(${sc})`;
    // çentik payı: dönmüş sahnede sol kenar telefonun üstüdür
    const cs = getComputedStyle(document.documentElement), sa = n => parseFloat(cs.getPropertyValue('--sa' + n)) || 0, L = rot ? sa('t') : sa('l'), R = rot ? sa('b') : sa('r'), B = rot ? sa('l') : sa('b');
    sahne.style.setProperty('--pl', Math.max(20, L / sc + 8) + 'px'); sahne.style.setProperty('--pr', Math.max(20, R / sc + 8) + 'px'); sahne.style.setProperty('--pb', Math.max(18, B / sc + 6) + 'px'); view.pl = Math.max(20, L / sc + 8);
    view.k = sc * Math.min(play ? 2 : 1.5, devicePixelRatio || 1); const cw = Math.round(view.w * view.k), ch = Math.round(view.h * view.k); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; } padHome();
  }
  addEventListener('resize', fit); if (window.visualViewport) visualViewport.addEventListener('resize', fit);
  const pos = e => { const r = kok.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return rot ? { x: y / sc, y: (r.width - x) / sc } : { x: x / sc, y: y / sc }; };

  // --- girdi ---
  const keys = {}, inp = { act: false, tapAct: false, pick: null, throw: false, dash: false, cry: false, trap: false, tap: 0 }; let joy = null;
  const clearInp = () => { inp.pick = null; inp.tapAct = inp.throw = inp.dash = inp.cry = inp.trap = false; };
  function padHome() { pad.style.left = (view.pl || 20) + 24 + 'px'; pad.style.top = view.h - 236 + 'px'; nub.style.transform = ''; pad.classList.add('bos'); }
  sahne.addEventListener('pointerdown', e => {
    if (mode !== 'oyna' || joy || e.target.closest('button,#care,#ifade,.h-perde')) return; if (!ifadeEl.hidden) { ifadeEl.hidden = true; return; }
    const p = pos(e); if (p.x > view.w * .55) return; joy = { id: e.pointerId, x: p.x, y: p.y, dx: 0, dy: 0 }; pad.style.left = p.x - 100 + 'px'; pad.style.top = p.y - 100 + 'px'; pad.classList.remove('bos');
  });
  addEventListener('pointermove', e => {
    if (!joy || e.pointerId !== joy.id) return; const p = pos(e); let x = p.x - joy.x, y = p.y - joy.y; const d = Math.hypot(x, y);
    if (d > 110) { joy.x += x * (1 - 110 / d); joy.y += y * (1 - 110 / d); pad.style.left = joy.x - 100 + 'px'; pad.style.top = joy.y - 100 + 'px'; x = p.x - joy.x; y = p.y - joy.y; } // parmak uzaklaşınca kol peşinden gelir
    const m = Math.min(1, 76 / (d || 1)); joy.dx = x / 76 * (d > 76 ? m : 1); joy.dy = y / 76 * (d > 76 ? m : 1); const q = Math.hypot(joy.dx, joy.dy); if (q > 1) { joy.dx /= q; joy.dy /= q; } nub.style.transform = `translate(${joy.dx * 76}px,${joy.dy * 76}px)`;
  });
  const drop = e => { if (joy && e.pointerId === joy.id) { joy = null; padHome(); } }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  kok.addEventListener('contextmenu', e => e.preventDefault());
  // iOS'ta çift dokunuşla büyütmeyi ve kaydırmayı engelle
  kok.addEventListener('touchmove', e => { if (mode === 'oyna') e.preventDefault(); }, { passive: false });
  const press = (el, fn, up) => { el.addEventListener('pointerdown', e => { if (e.button) return; el.classList.add('dn'); try { el.setPointerCapture(e.pointerId); } catch {} fn(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, () => { el.classList.remove('dn'); up && up(); }); };
  press(act, () => { inp.act = inp.tapAct = true; }, () => { inp.act = false; }); press(cirp, () => { inp.tap++; Ses.play('cirp'); });
  const KEY = { doc: { ShiftLeft: 'dash', ShiftRight: 'dash', KeyF: 'dash' }, kid: { KeyF: 'throw', ShiftLeft: 'dash', ShiftRight: 'dash', KeyR: 'trap', KeyC: 'cry', KeyQ: 'cry' } };
  addEventListener('keydown', e => {
    if (mode !== 'oyna') { if (mode === 'mola' && e.code === 'Escape') resume(); return; } keys[e.code] = 1; if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); if (e.repeat) return;
    if (e.code === 'Escape') return pause(); const n = +e.key; if (role === 'doc' && n >= 1 && n <= 3) inp.pick = n - 1; const a = KEY[role][e.code]; if (a) inp[a] = true; if (e.code === 'Space' && S.kids[S.mi] && role === 'kid' && S.kids[S.mi].held) inp.tap++;
  });
  addEventListener('keyup', e => { keys[e.code] = 0; });
  const release = () => { for (const k in keys) keys[k] = 0; inp.act = false; joy = null; padHome(); };
  addEventListener('blur', release); document.addEventListener('visibilitychange', () => { if (document.hidden) { release(); if (mode === 'oyna') C ? C.input({}) : pause(); } else { last = 0; acc = 0; } });
  function read() {
    const x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
    const r = { mx: x || (joy ? joy.dx : 0), my: y || (joy ? joy.dy : 0), act: inp.act || inp.tapAct || !!keys.Space || !!keys.KeyE, pick: inp.pick, throw: inp.throw, dash: inp.dash, cry: inp.cry, trap: inp.trap, tap: inp.tap > 0 };
    if (inp.tap > 0) inp.tap--; return r;
  }

  // --- tuşlar: baş parmağın alıştığı yerleşim, ana eylem en altta ---
  let T = {};
  function buttons() {
    const k = S.kids[S.mi], L = role === 'doc' ? [['atil', 'Atıl', '#ff9f5c', 'dash', 'a']] : [['firlat', 'Fırlat', '#ff7a9c', 'throw', 'a'], ['kos', S.kids[S.mi].i === 2 ? 'Sıçra' : 'Koş', '#ffc83d', 'dash', 'b'], [NobetSim.TRAPS[k.i], TUZAK[NobetSim.TRAPS[k.i]], '#8fdc7a', 'trap', 'c'], ['agla', 'Ağla', '#5fd6ee', 'cry', 'd']];
    T = {}; tus.innerHTML = ''; for (const [ic, ad, c, key, cl] of L) { const b = document.createElement('button'); b.className = 't ' + cl; b.style.setProperty('--c', c); b.innerHTML = `<b></b>${Ciz.svg(ic)}<span>${ad}</span>`; press(b, () => { inp[key] = true; }); tus.append(b); T[key] = { el: b, cd: b.firstChild, v: -1 }; }
    act.classList.toggle('doc', role === 'doc'); cirp.innerHTML = Ciz.svg('cirpin') + 'Çırpın!<small>hızlı hızlı bas</small>';
    kare('ifade').innerHTML = Ciz.svg('sohbet'); kare('ifade').hidden = !C; kare('dur').innerHTML = Ciz.svg(C ? 'cikis' : 'duraklat'); kare('dur').setAttribute('aria-label', C ? 'Maçtan çık' : 'Duraklat'); sesUi();
    ifadeEl.innerHTML = ''; ifadeEl.hidden = true; EMOTES.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { ifadeEl.hidden = true; if (api.onEmote) api.onEmote(i); else if (window.Net) Net.send({ t: 'ifade', e: i }); }; ifadeEl.append(b); });
  }
  const cool = (t, v, max, off) => { const p = off ? 1 : Math.max(0, Math.min(1, v / max)), n = Math.round(p * 24) / 24; if (n !== t.v) { t.v = n; t.cd.style.transform = `scaleY(${n})`; t.el.classList.toggle('off', n > 0); } };
  const sesUi = () => { kare('ses').innerHTML = Ciz.svg(Ses.on ? 'ses' : 'sessiz'); };
  kare('ses').onclick = () => { Ses.init(); Ses.toggle(); sesUi(); }; kare('dur').onclick = () => pause(); kare('ifade').onclick = () => { ifadeEl.hidden = !ifadeEl.hidden; };

  function panel(t, p, L) { perde.querySelector('h2').textContent = t; perde.querySelector('p').textContent = p; const d = perde.querySelector('div'); d.innerHTML = ''; for (const [ad, fn, sade] of L) { const b = document.createElement('button'); b.textContent = ad; b.className = sade ? 'sade' : ''; b.onclick = () => { Ses.play('tap'); fn(); }; d.append(b); } perde.hidden = false; }
  function pause() {
    if (mode !== 'oyna' || overAt) return; release();
    if (C) return panel('Maçtan çıkılsın mı?', 'Yerine bot geçer, oda açık kalır.', [['Oyna', () => { perde.hidden = true; }], ['Çık', exit, true]]);
    mode = 'mola'; Ses.music(null); panel('Mola', 'Çocuklar da soluklanıyor.', [['Devam et', resume], ['Menüye dön', exit, true]]);
  }
  function resume() { perde.hidden = true; mode = 'oyna'; last = 0; acc = 0; Ses.music('oyun'); }
  function exit() { perde.hidden = true; const f = api.onExit; stop(); if (f) f(); }

  // --- olaylar: ses, yazı, parçacık ---
  function events(list) {
    const doc = role === 'doc', live = mode === 'oyna', To = (...a) => live && toast(...a), me = doc ? S.doc : S.kids[S.mi], mine = k => !doc && k === me;
    const once = (key, t, s) => { if (live && !seen[key]) { seen[key] = 1; toast(t, s || 3.4, 4); } };
    for (const e of list) {
      const k = e.k;
      switch (e.type) {
        case 'pts': if (doc || !live) parts.push({ x: e.x, y: e.y - 100, vx: 0, vy: -46, life: 1.1, s: 30, c: '#ffc83d', text: '+' + e.v }); break;
        case 'talk': ses('talk'); say(S.doc, LINES.talk[e.tool], 1.1); break;
        case 'calm': ses('calm'); say(k, pick(LINES.calm[e.tool]), 1.8); burst(k.x, k.y - 40, ['#ffc83d', '#ff7a9c', '#5fd6ee', '#fff'], 14); if (mine(k)) To('Yatağa! 2 saniyeye kalkarsın', 1.8, 4); break;
        case 'wrong': ses('wrong'); if (!doc || C) say(k, pick(['Onu istemiyorum!', 'Yaa hayır!', 'Hiç anlamıyosun!'])); break;
        case 'catch': ses(doc || mine(k) ? 'yakala' : 'fix'); burst(k.x, k.y - 40, '#fff', 8); if (mine(k)) { To('Yakalandın! Çırpın, hızlı hızlı bas', 2.4, 4); } else if (!doc && live) To(k.name + ' yakalandı! Doktoru vur, kurtar', 2, 2); break;
        case 'escape': ses('kurtul'); shake = .2; say(k, pick(['Kaçtııım!', 'Kaygan çocuk!', 'Tutamazsın!'])); burst(k.x, k.y - 30, ['#ffc83d', '#fff'], 14); To(doc ? k.name + ' elinden kurtuldu!' : mine(k) ? 'Kurtuldun, kaç!' : k.name + ' kurtuldu!', 1.8, mine(k) ? 4 : 3); break;
        case 'rage': ses('rage'); shake = .6; say(S.doc, 'YATAAAĞAAA!', 2.4); To(doc ? 'Tepen attı! Dokunduğun çocuk yatağa kaçar' : 'Doktorun tepesi attı, KAÇ!', 2.8, 5); for (const q of S.kids) if (!(q.calm > 0) && Math.random() < .6) say(q, pick(['Kaçııın!', 'Eyvaaah!', 'Ben bi şey yapmadım!']), 1.8); break;
        case 'shame': ses('shame'); say(S.doc, pick(['Ay… sesim çok mu çıktı?', 'Pardon çocuklar…', 'Bana bir çay lazım']), 2.4); break;
        case 'scare': ses('hit', uzak(k.x, mine(k))); say(k, pick(['Tamam tamam yattım!', 'Bağırmaaa!', 'Uyuyorum bile!'])); burst(k.x, k.y - 40, '#fff', 8); break;
        case 'lunge': if (!(C && doc)) ses('lunge'); break;
        case 'miss': ses('miss'); shake = .12; burst(S.doc.x, S.doc.y, '#ffffffaa', 8); { const z = S.kids.find(z => !(z.calm > 0) && dist(z, S.doc) < 170); if (z) say(z, pick(['Iskaladın!', 'Kıl payı!', 'Yavaşsın doktor!'])); } break;
        case 'decoy': ses('decoy'); say({ x: S.doc.x, y: S.doc.y }, 'Bu… yastık mı?!', 2); To(doc ? 'Yatakta yastık varmış! ' + k.name + ' kaçmış' : mine(k) ? 'Yastık numarası tuttu, başka odadasın!' : k.name + ' yastık numarasıyla kaçtı!', 2.4, 3); break;
        case 'thunder': if (e.n === 0) { ses('thunder'); S.flash = 1; shake = .25; } else ses('ring'); To(['Gök gürledi, ', 'Ambulans geçti, ', 'Biri dolabı çarptı, '][e.n] + k.name + ' uyandı!', 2.4, 3); break;
        case 'hide': say(k, 'Şşşt, burada yokum!', 1.6); if (mine(k)) To('Saklandın. Kıpırdarsan belli olur', 2.4, 2); break;
        case 'dodge': if (!(C && mine(k))) ses('dodge'); say(k, pick(['Hop!', 'Olee!', 'Yanlış taraf!']), .9); break;
        case 'note': ses('fix'); say(S.doc, pick(['Bir epikriz bitti!', 'Kaldı on dört…', 'Bunu kim okuyacak?'])); break;
        case 'rescue': ses('win'); shake = .2; To('Gece hemşiresi yetişti! Bu gece bir daha gelemez', 4, 4); break;
        case 'throw': if (!(C && mine(k))) ses('throw'); break;
        case 'hit': ses('hit', uzak(e.x, me && e.who === me.id)); shake = e.who === 'doc' ? .3 : .12; burst(e.x, e.y - 40, '#fff', 8); parts.push({ x: e.x, y: e.y - 20, vx: 60, vy: -90, life: 1, kind: e.kind, r: 1, g: 300 }, { x: e.x, y: e.y - 84, vx: 0, vy: -20, life: .6, s: 34, c: '#fff', text: 'PAT!' }); if (e.who !== 'doc') { const z = S.kids.find(z => z.id === e.who); z && say(z, pick(['Kim attı onu?', 'Şimdi gör!', 'Doktor, bana vurdu!'])); } break;
        case 'land': parts.push({ x: e.x, y: e.y, vx: 0, vy: 0, life: 1.6, kind: e.kind, r: 1 }); break;
        case 'cut': if (doc) To('Çocuk elinden kaçtı!', 1.6); else if (mine(k)) To(e.by && e.by !== k.id ? S.who(e.by).name + ' seni kurtardı, kaç!' : 'Kurtuldun, kaç!', 2, 4); else if (me && e.by === me.id) { To(k.name + ' senin sayende kurtuldu!', 2, 4); ses('kurtul'); } break;
        case 'prank': ses('prank'); shake = .12; burst(e.s.x, e.s.y - 30, ['#ff7a9c', '#ffc83d'], 12); if (e.s.two) To('Yastık kalesi kuruldu!', 2.2); break;
        case 'fix': ses('fix'); burst(e.s.x, e.s.y - 20, '#4fd0c5', 8); break;
        case 'trap': ses('tuzak'); if (mine(k)) once('tuzak', 'Tuzağın hazır. Doktoru üstüne çek!'); break;
        case 'slip': ses('kay', uzak(e.x, me && e.who === me.id)); shake = .2; parts.push({ x: e.x, y: e.y - 60, vx: 0, vy: -30, life: .8, s: 36, c: '#fff', text: 'KAYDI!' }); burst(e.x, e.y, '#fff', 10); if (e.who === 'doc') { say(S.doc, pick(['Bu arabayı kim bıraktııı!', 'Aaaaa!', 'Belim!'])); if (mine(k)) To('Doktor tuzağına bastı!', 2, 3); } else { const z = S.kids.find(z => z.id === e.who); z && say(z, 'Kendi arabamızmış!'); } break;
        case 'duck': ses('ordek'); shake = .15; parts.push({ x: e.x, y: e.y - 60, vx: 0, vy: -30, life: .9, s: 38, c: '#ffc83d', text: 'VİYK!' }); say(S.doc, pick(['Ödüm koptu!', 'Ördek mi o?!', 'Çayım döküldü!'])); if (mine(k)) To('Doktor ördeğe bastı!', 2, 3); break;
        case 'sabun': ses('sabun'); say(S.doc, pick(['Burası niye kaygan?', 'Kim yıkadı burayı!'])); if (mine(k)) To('Doktor sabuna bastı!', 2, 3); break;
        case 'clean': ses('fix'); burst(e.x, e.y, '#8fdc7a', 8); break;
        case 'cry': ses('cry', uzak(k.x, mine(k))); say(k, pick(LINES.whine), 2.2); break;
        case 'med': ses('med'); To(doc ? 'İlaç saati! Tepsi dolapta' : 'İlaç saati! Doktordan uzak dur', 3.6, 3); break;
        case 'tray': ses('fix'); if (doc) To('Şimdi çocuklara dağıt', 2.4, 2); break;
        case 'cheek': ses('swallow'); if (mine(k)) To('İlaç dilinin altında! 6 saniye kaç', 3, 4); else if (doc) To(k.name + ' yutmadı galiba… Ağzına bak!', 2.6, 3); break;
        case 'swallow': ses('swallow'); say(k, pick(['Yuttum işte!', 'Böğğ!', 'Tadı kötü!'])); break;
        case 'spit': ses('spit'); say(k, pick(['Tüh!', 'Hihihi, yutmadım!'])); if (doc) To(k.name + ' ilacı tükürdü!', 2.4, 3); break;
        case 'meddone': ses('calm'); if (doc) To('Herkes ilacını içti!', 2.4, 3); break;
        case 'medfail': ses('wrong'); To(doc ? e.n + ' çocuk ilacını içmedi' : 'İlaç saati atlatıldı!', 2.6, 3); break;
        case 'phone': ses('ring'); ringT = 2; if (doc) To('Telefon çalıyor!', 2.4); break;
        case 'answer': ses('fix'); say(S.doc, pick(LINES.phone)); break;
        case 'tea': if (doc) To('Sıcak çay hazır: hızlandırır, sakinleştirir', 2.6); break;
        case 'sip': ses('sip'); say(S.doc, 'Oh be, sıcak!'); break;
        case 'awake': say(k, pick(['Uyandııım!', 'Uyudum, bitti!', 'Çişim geldi!'])); break;
        case 'dash': if (!(C && mine(k)) && k.human) ses('dash'); break;
        case 'say': say(S.doc, e.text); break;
        case 'over': if (mode === 'vitrin') return demo(); if (!C) finish(S.result()); return;
      }
    }
  }
  function finish(r) { if (overAt) return; sonuc = r; overAt = clock; release(); ifadeEl.hidden = true; care.hidden = true; const win = r.win === (role === 'doc' ? 'doc' : 'kids'); Ses.music(null); Ses.play(win ? 'win' : 'lose'); toastT = 0; shake = win ? 0 : .5; toast(r.win === 'doc' ? 'Sabah oldu!' : 'Servis çocukların!', 3, 9); if (win) for (let i = 0; i < 5; i++) burst(240 + i * 200, 200 + i % 2 * 160, ['#ffc83d', '#ff7a9c', '#5fd6ee', '#8fdc7a'], 16); }
  function serverEnd(r) { if (mode === 'oyna') finish(r); }

  // Yakalanan çocuğun kartı: derdi, ipucu ve üç seçenek
  let cardKey = '', careT = 0;
  function card() {
    const p = role === 'doc' && !overAt ? S.doc.pick : null, key = p ? p.k.id + p.opts + '|' + p.bad : ''; if (C && p) care.querySelector('.sure i').style.transform = `scaleX(${Math.max(0, 1 - Math.max(p.t / 8, p.k.wrig || 0))})`;
    if (key === cardKey) return; const fresh = !cardKey; cardKey = key; care.hidden = !p; if (!p) return; if (!C) release(); if (fresh) careT = clock;
    const c = CASES[p.k.need], first = !C && opt.night === 0 && S.stats.calm < 2, hint = p.bad.length > 1 || first;
    care.classList.toggle('hizli', !!C); care.querySelector('.sure').hidden = !C; care.querySelector('.bas').textContent = p.k.name + ': ' + c.title; care.querySelector('.ipucu').textContent = (p.bad.length ? 'Bu işe yaramadı. ' : '') + '“' + c.clue + '”';
    const sec = care.querySelector('.sec'); sec.innerHTML = p.opts.map(t => `<button style="--c:${Ciz.COL[TOOLS[t]]}" ${p.bad.includes(t) ? 'disabled' : ''} class="${hint && t === p.k.need ? 'hint' : ''}">${Ciz.svg(TOOLS[t])}${TEDAVI[TOOLS[t]]}</button>`).join('');
    const huy = care.querySelector('.huy'); huy.hidden = !!C; huy.textContent = p.k.name + ' nasıl kaçar? ' + TRAITS[p.k.i];
    [...sec.children].forEach((b, i) => b.addEventListener(C ? 'pointerdown' : 'click', () => { if (clock - careT > .22) inp.pick = i; }));
  }
  let hz = {}; const set = (k, v, fn) => { if (hz[k] !== v) { hz[k] = v; fn(v); } };
  function gosterge(dt) {
    const m = S.t / S.cfg.dur * 480; set('saat', String(m / 60 | 0).padStart(2, '0') + ':' + (m % 60 / 10 | 0) + '0', v => { saat.textContent = v; }); set('az', S.cfg.dur - S.t < 12, v => saat.classList.toggle('az', v));
    const c = S.chaos, d = S.doc; kI.style.transform = `scaleX(${c / 100})`; set('kr', c < 40 ? '#4fd0c5' : c < 70 ? '#ff9f2e' : '#ff3d5c', v => { kI.style.background = v; }); set('kd', c > 85, v => kBar.classList.toggle('dur', v));
    const n = d.rage > 0 ? d.rage / (d.rageMax || 7) * 100 : d.nerve; sI.style.transform = `scaleX(${Math.min(1, n / 100)})`; set('sr', d.rage > 0 ? '#ff3d5c' : n > 55 ? '#ff9f2e' : '#b79cff', v => { sI.style.background = v; }); set('sm', d.rage > 0, v => { sBar.classList.toggle('mad', v); Ses.rage = v; });
    set('pn', role === 'doc' ? S.score : '', v => { puan.textContent = v; puan.hidden = role !== 'doc'; });
    toastT -= dt; if (toastT <= 0 && toastP) { toastP = 0; toastEl.classList.remove('on'); }
    const k = S.kids[S.mi], cx = overAt ? null : C ? C.context() : role === 'doc' ? (d.pick || d.ch ? null : S.docContext()) : k.calm > 0 || k.held ? null : S.kidContext(k);
    set('lab', cx ? cx.label : '', v => { act.hidden = !v; if (v) act.textContent = v; else { inp.act = false; act.classList.remove('dn'); } });
    if (role === 'doc') { set('tus', !!(d.pick || d.ch || overAt), v => { tus.hidden = v; }); cool(T.dash, d.lungeCd, d.rage > 0 ? .8 : 2.6); }
    else {
      const held = !!k.held && !S.doc.ch && !overAt; set('cirp', held, v => { cirp.hidden = !v; tus.hidden = v; }); const off = k.calm > 0 || overAt;
      cool(T.throw, k.throwCd, k.i === 3 ? 1.3 : 2.1, off); cool(T.dash, k.dashCd, 3.2, off); cool(T.trap, S.canTrap(k) ? 0 : Math.max(.3, S.traps.some(q => q.by === k.id) ? 1 : k.trapCd / 7), 1, off); cool(T.cry, k.cryCd, 12, off);
    }
    if (C) { const r = window.Net ? Net.rtt : 0, bad = !overAt && (!C.snaps.length || performance.now() / 1000 - C.lastRecv > 1.2); set('ag', bad ? 'Bağlantı bekleniyor…' : r > 260 ? 'Bağlantı zayıf' : '', v => { agEl.hidden = !v; agEl.textContent = v; }); }
    card();
  }

  // --- döngü ---
  const local = out => { if (out === 'dash') ses('dash'); else if (out === 'lunge') ses('lunge'); else if (out === 'dodge') ses('dodge'); };
  function frame(ms) {
    raf = requestAnimationFrame(frame); if (!S) return; const now = ms / 1000, dt = last ? Math.min(.1, now - last) : 1 / 60; last = now;
    if (mode === 'vitrin' && document.hidden) return;
    if (mode !== 'mola') {
      clock += dt;
      if (C) {
        if (!overAt) { acc = Math.min(acc + dt, .25); while (acc >= TICK) { acc -= TICK; const r = read(); if (r.throw && !(C.own.throwCd > 0) && !C.thr && !C.own.held && !(C.own.calm > 0) && role === 'kid') ses('throw'); local(C.input(r)); clearInp(); } }
        const ev = C.frame(performance.now() / 1000, dt, acc / TICK); if (ev.length) events(ev);
      } else if (!overAt) { acc += dt; let n = 0; while (acc >= 1 / 60 && n++ < 8 && !overAt && S) { acc -= 1 / 60; S.step(1 / 60, mode === 'oyna' ? read() : {}); clearInp(); if (S.events.length) { const l = S.events.slice(); S.clearEvents(); events(l); } } if (n > 8) acc = 0; }
      for (const p of parts) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.g) p.vy += p.g * dt; else if (!p.text && p.kind == null) p.vy += 260 * dt; } if (parts.length) parts = parts.filter(p => p.life > 0).slice(-90);
      for (const b of bubbles) b.life -= dt; if (bubbles.length) bubbles = bubbles.filter(b => b.life > 0);
      if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 2.5);
      for (const k of S.kids) if (k.hid > 0 && (k.gig = (k.gig ?? 1.5) - dt) <= 0) { k.gig = 2.4; if (!(role === 'kid' && k === S.kids[S.mi])) say(k, 'Kıkır kıkır…', 1); ses('giggle'); }
      sayT -= dt; if (sayT <= 0 && !overAt) { sayT = 2.4 + Math.random() * 1.8; const a = S.kids.filter(k => !(k.calm > 0) && !k.held && !(k.hid > 0) && !(C && k.human)); if (a.length) { const z = a.filter(k => k.cry > 0), k = pick(z.length ? z : a); say(k, pick(z.length || Math.random() < .5 ? LINES.whine : LINES.idle)); } }
      if (mode === 'oyna') { Ses.chaos = S.chaos; if (S.phone.ring > 0 && (ringT -= dt) <= 0) { ringT = 2; ses('ring'); } gosterge(dt); if (overAt && clock - overAt > 2.6) { const r = sonuc, f = api.onEnd; stop(); if (f) f(r); return; } }
      shake = Math.max(0, shake - dt);
    }
    const v = shake > 0 && !az.matches ? { ...view, ox: view.ox + (Math.random() - .5) * shake * 34, oy: view.oy + (Math.random() - .5) * shake * 34 } : view;
    Ciz.frame(ctx, S, v, clock, parts, bubbles);
  }

  // --- dış arayüz ---
  function reset(m) { mode = m; parts = []; bubbles = []; toastT = toastP = 0; toastEl.classList.remove('on'); acc = 0; last = 0; shake = 0; overAt = 0; sonuc = null; joy = null; cardKey = ''; hz = {}; care.hidden = cirp.hidden = act.hidden = perde.hidden = ifadeEl.hidden = agEl.hidden = true; tus.hidden = false; release(); clearInp(); inp.tap = 0; Ses.rage = false; if (!raf) raf = requestAnimationFrame(frame); }
  function begin() { reset('oyna'); hud.hidden = false; kok.classList.add('oyunda'); fit(); buttons(); padHome(); Ses.init(); Ses.music('oyun'); kilit(true); if (document.activeElement) document.activeElement.blur(); }
  function solo(o) { opt = { night: 0, ch: 0, ...o }; role = opt.role; C = null; S = new Sim(opt.night, role, Date.now() & 0xffffff, { ch: opt.ch }); S.flash = 0; begin(); toast(role === 'doc' ? 'Oklu çocuğu yakala! Yaklaşınca Atıl' : 'İşaretli bir yere git, çıkan tuşa bas', 4.5, 2); }
  function online(m) {
    const again = C && mode === 'oyna'; role = m.you === 'doc' ? 'doc' : 'kid'; opt = { night: m.init.night, online: true }; C = new Client(m, x => window.Net && Net.send(x)); C.lastRecv = performance.now() / 1000; S = C.S;
    begin(); if (!again) toast(role === 'doc' ? 'Sabaha kadar kaosu durdur!' : 'İşaretli yerlere git, çıkan tuşa bas: kaos dolsun!', 3.8, 2);
  }
  function snap(p) { if (!C || mode !== 'oyna') return; C.lastRecv = performance.now() / 1000; C.recv(p, C.lastRecv); }
  // Maça sonradan gelen ya da çıkan olunca başların üstündeki adlar da değişsin
  function adlar(m) { if (!C || !m.slots) return; for (const s of [C.S, C.A]) m.slots.forEach((k, i) => { const o = i ? s.kids[i - 1] : s.doc; if (o) o.name = k.p ? k.p.name : i ? NobetSim.NAMES[o.i] : 'Doktor'; }); }
  function emote(kim, e) { if (S && mode === 'oyna' && EMOTES[e]) { const o = S.who(kim); if (o) { say(o, EMOTES[e], 2.4); ses('ifade'); } } }
  function demo() { S = new Sim(1, null, Date.now() & 0xffff); S.cfg = { ...S.cfg, heat: .3 }; S.flash = 0; parts = []; bubbles = []; }
  function attract(on) { if (on) { C = null; role = null; hud.hidden = true; kok.classList.remove('oyunda'); demo(); reset('vitrin'); fit(); } else if (mode === 'vitrin') { mode = 'bos'; S = null; } }
  function stop() { mode = 'bos'; C = null; hud.hidden = true; kok.classList.remove('oyunda'); Ses.rage = false; Ses.music(null); kilit(false); cancelAnimationFrame(raf); raf = 0; S = null; }
  // Maç boyunca ekran kararmasın
  let wake = null; async function kilit(on) { try { if (on && navigator.wakeLock && !document.hidden) wake = await navigator.wakeLock.request('screen'); else if (!on && wake) { wake.release(); wake = null; } } catch {} }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && mode === 'oyna') kilit(true); });
  // Çentik ölçüleri
  const st = document.createElement('style'); st.textContent = ':root{--sat:env(safe-area-inset-top);--sar:env(safe-area-inset-right);--sab:env(safe-area-inset-bottom);--sal:env(safe-area-inset-left)}'; document.head.append(st);
  if (window.Net && Net.on) { /* net.js yüklü: anlık paketler doğrudan buraya */ Net.on('s', snap); Net.on('oda', adlar); Net.on('ifade', m => { const r = Net.room, i = m.slot; if (r && r.slots[i]) emote(i === 0 ? 'doc' : 'k' + (i - 1), m.e); }); Net.on('son', m => serverEnd(m.sonuc)); }
  api.snap = snap; fit(); return api;
})();
window.Oyun = Oyun;
