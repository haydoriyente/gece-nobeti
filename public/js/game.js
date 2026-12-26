// Maç ekranı: döngü, dokunma, göstergeler, olayların ses ve yazıya çevrilmesi.
// Dışarıya yalnız Oyun nesnesi açılır; menüler ui.js'de, dünya sahne.js'de, balon ve oklar ust.js'dedir.
const Oyun = (() => {
  const { Sim, CASES, TOOLS, TRAITS, dist } = NobetSim, { Client, TICK, EMOTES } = NobetNet;
  const kok = document.getElementById('oyun');
  kok.innerHTML = `<div id="sahne"><div id="tuval"></div><div id="kizar"></div><div id="ust" aria-hidden="true"></div><div id="hud" hidden>
    <div id="pad" aria-hidden="true"><div id="nub"></div></div>
    <div class="h-ust"><div class="h-gos s"><span>Sinir</span><b><i></i></b></div><div class="h-saat"><span>00:00</span><small>/ 08:00</small></div><div class="h-gos k"><em class="h-bas" title="Başhekim"></em><b><i></i></b><span>Kaos</span></div></div>
    <div class="h-amac" hidden><strong></strong><span></span></div>
    <div class="h-kose"><button class="h-kare" data-b="ifade" aria-label="Hazır sözler"></button><button class="h-kare" data-b="dur" aria-label="Duraklat"></button></div>
    <div class="h-toast" role="status"></div><div class="h-ag" hidden></div>
    <div class="h-rehber" hidden><div class="iz"><i></i></div><p></p></div>
    <div class="h-tus"></div><button id="act" hidden></button><button id="cirp" hidden></button>
    <div id="care" role="dialog" aria-label="Çözüm seç" hidden><div class="c-ust"><span class="c-yuz"></span><div><div class="bas"></div><div class="ipucu"></div></div></div><div class="sec"><button></button><button></button><button></button></div><div class="huy"></div><div class="sure" hidden><i></i></div></div>
    <div id="ifade" hidden></div>
    <div class="h-perde" hidden><h2></h2><p></p><div class="h-ayar"></div><div class="tuslar"></div></div></div></div>`;
  const q = s => kok.querySelector(s), sahne = q('#sahne'), tuval = q('#tuval'), hud = q('#hud'), pad = q('#pad'), nub = q('#nub'), act = q('#act'), cirp = q('#cirp'), care = q('#care'), tus = q('.h-tus'), toastEl = q('.h-toast'), ifadeEl = q('#ifade'), perde = q('.h-perde'), agEl = q('.h-ag'), rehber = q('.h-rehber'), kizar = q('#kizar'), ustEl = q('#ust');
  const saat = q('.h-saat'), saatY = q('.h-saat span'), amac = q('.h-amac'), kYazi = q('.h-gos.k span'), kG = q('.h-gos.k'), sG = q('.h-gos.s'), kI = q('.h-gos.k i'), sI = q('.h-gos.s i'), kare = b => q(`[data-b=${b}]`);
  const az = matchMedia('(prefers-reduced-motion:reduce)'), parmakli = matchMedia('(any-pointer:coarse)');
  const depo = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const svg = ad => Simge.svg(ad); Ust.kur(ustEl); q('.h-bas').innerHTML = svg('bashekim');

  let S = null, C = null, mode = 'bos', role = 'doc', opt = null, view = {}, rot = false, W = 844, H = 390, u = 1, toastT = 0, toastP = 0, acc = 0, last = 0, clock = 0, gecen = 0, sars = 0, donT = 0, yavasT = 0, yukT = 0, sayT = 2, raf = 0, overAt = 0, seen = {}, sonuc = null, ringT = 0, bekle = false, engel = [], engelT = 0;
  const api = { hazirla: () => hazirla(), solo, online, attract, stop, el, onEnd: null, onExit: null, onEmote: null, emote, serverEnd, get S() { return S; }, get client() { return C; }, get mode() { return mode; }, get kol() { return vektor(); }, get parmak() { return P.length; } };

  const LINES = {
    idle: ['Uykum yok ki!', 'Bir su daha!', 'Ben yapmadım!', 'Yakalayamazsın!', 'Sabah oldu mu?', 'Son bir oyun!', 'O başlattı!', 'Kim ışığı kapattı?', 'Acıktım galiba…'],
    whine: ['Doktooor!', 'Bana bakmıyosun!', 'O bana vurduuu!', 'Annemi isterim!', 'Karnım ağrıyo… galiba', 'Sıkıldıııım!', 'Bu haksızlık!', 'Seni şikâyet edicem!', 'Uyuyamıyoruuum!', 'Terliğim kayboldu!', 'O daha çok aldı!', 'Bana kızdıııı!'],
    calm: [['Esniyorum galiba…', 'Gözüm kapanıyo'], ['Hııı… hoooh', 'Karanlık o kadar da kötü değil'], ['Annem öptü beni!', 'Yarın geliyolarmış!'], ['Ben kazandım!', 'Yarın rövanş!'], ['Tamam… biraz iyiyim', 'Barışırım belki'], ['Bir yıldızım oldu!', 'Beş yıldız ne ediyo?'], ['Bak, bu ejderha', 'Bunu kapıya asalım']],
    talk: ['Bununla uykun gelir', 'Derin nefes al…', 'Hadi evi arayalım', 'Kim oynamak ister?', 'Gel, anlat bakalım', 'Bir yıldız kazandın!', 'Al kalemi, çiz bakalım'], phone: ['Acil’den konsültasyon', 'Yanlış numara', 'Laboratuvar arıyor', 'Epikriz bitti mi diyorlar'],
  };
  const TEDAVI = { melatonin: 'Melatonin', nefes: 'Nefes egzersizi', aile: 'Ailesini ara', oyun: 'Oyun terapisi', sohbet: 'Sohbet et', cizelge: 'Yıldız çizelgesi', resim: 'Resim yaptır' };
  const TUZAK = { araba: 'Araba', sabun: 'Sabun', ordek: 'Ördek' };
  const pick = a => a[Math.random() * a.length | 0];
  const say = (o, text, life = 1.7, onem = 1) => Ust.soyle(o, text, life, onem), patla = (text, x, y, h, tur) => Ust.yazi(text, x, y, h, tur);
  const toast = (t, s = 2.4, pr = 1) => { if (toastT > 0 && toastP > pr) return; toastEl.textContent = t; toastT = Math.min(s, pr > 3 ? 3.2 : 2.6); toastP = pr; toastEl.classList.add('on'); engelT = 0; };
  const ses = (n, o) => { if (mode === 'oyna') Ses.play(n, o); };
  const titre = d => { if (mode === 'oyna' && Ses.buzz) Ses.buzz(d); };
  // Uzaktaki olay kısık, ekrandaki yerine göre sağdan ya da soldan gelir; titreşim yalnız seni ilgilendirirse
  const uzak = (x, own) => ({ vol: own ? 1 : .55, pan: Math.max(-.8, Math.min(.8, (x - 640) / 700)), titre: !!own });
  // Vuruş hissi: kısa donma ve sarsıntı. Çevrimiçinde donma yok: maç arkada sürdüğü için doktor sıçramış görünür.
  const vur = (ms, s) => { if (mode !== 'oyna' || az.matches) return; if (!C) donT = Math.max(donT, Math.min(ms, 90) / 1000); sars = Math.min(1, Math.max(sars, s)); };

  // --- çizim: 3B sahne. Dosyası menüden sonra iner; inince menü boştayken ısıtılır, ilk maç takılmaz ---
  let sahneHal = ''; // '' yükleniyor | 'var' | 'yok' (tarayıcı çizemiyor)
  function tuvalKur() {
    if (sahneHal || !window.Sahne) return; const cv = document.createElement('canvas'); tuval.replaceChildren(cv); let ok = false; try { ok = Sahne.baslat(cv); } catch (e) { console.error(e); }
    sahneHal = ok ? 'var' : 'yok'; if (ok) { fit(); Sahne.isitma(); }
  }
  const isin = () => { if (sahneHal) return; if (window.Sahne && !document.hidden) (window.requestIdleCallback || setTimeout)(tuvalKur, { timeout: 1500 }); else setTimeout(isin, 400); };
  // Giriş sayfasında 3B çalışmaz: eski telefon tam ad yazılırken donuyordu. Menü ilk açıldığında ui.js çağırır.
  let isindi = false; const hazirla = () => { if (!isindi) { isindi = true; setTimeout(isin, 700); } };

  // --- ekran: ölçüler css piksel. Dik tutulan telefonda sahne 90° döner, oyuncu telefonu yan çevirir ---
  function fit() {
    const w = kok.clientWidth || innerWidth, h = kok.clientHeight || innerHeight, play = mode === 'oyna' || mode === 'mola', r = play && h > w;
    if (r !== rot) { rot = r; fiske = null; for (const p of P) { p.x0 = p.x; p.y0 = p.y; } } // telefon döndü: basılı parmak olduğu yeri yeni merkez sayar
    W = r ? h : w; H = r ? w : h; u = play ? Math.max(1, Math.min(1.6, W / 844, H / 390)) : 1;
    sahne.style.width = W + 'px'; sahne.style.height = H + 'px'; sahne.style.transform = r ? `translate(${w}px,0) rotate(90deg)` : ''; for (const e of [hud, ustEl]) { e.style.width = W / u + 'px'; e.style.height = H / u + 'px'; e.style.transform = u > 1 ? `scale(${u})` : ''; }
    // çentik payı: dönmüş sahnede sol kenar telefonun üstüdür
    const cs = getComputedStyle(document.documentElement), sa = n => parseFloat(cs.getPropertyValue('--sa' + n)) || 0, L = r ? sa('t') : sa('l'), R = r ? sa('b') : sa('r'), B = r ? sa('l') : sa('b'), T = r ? sa('r') : sa('t');
    view.pl = Math.max(14, L + 6); view.pr = Math.max(14, R + 6); view.pb = Math.max(14, B + 4); view.pt = Math.max(4, T + 2); engelT = 0; for (const k of ['pl', 'pr', 'pb', 'pt']) hud.style.setProperty('--' + k, view[k] / u + 'px');
    const tusPay = (role === 'kid' ? 178 : 110) * u; // köşeye giden oyuncu kendi tuşlarının altında kalmasın: kamera o yana biraz fazla kayar
    if (sahneHal === 'var') Sahne.boyut(W, H, Math.min(2, devicePixelRatio || 1), { ust: play ? view.pt + 34 * u : 0, alt: 0, sol: play && yerSol ? tusPay : 0, sag: play && !yerSol ? tusPay : 0 });
  }
  addEventListener('resize', fit); if (window.visualViewport) visualViewport.addEventListener('resize', fit);

  // --- parmaklar ---
  // Düğme olmayan her yer kol olur. Ölçüler gerçek css piksel: parmak her telefonda aynı yolu gider.
  const OLU = 7, BIRAK = 4, TAM = 24, IZ = 38, SURUKLE = 18, BASILI = 90;
  let P = [], sira = 0, fiske = null; // P: ekrandaki parmaklar; yon > 0 olan yön verir, en son sürükleyen kazanır, o kalkınca önceki sürer
  const kol = () => { let k = null; for (const p of P) if (p.yon && (!k || p.yon > k.yon)) k = p; return k; };
  const cevir = (x, y) => rot ? { x: y, y: -x } : { x, y }; // ekran yönü → sahne yönü
  // Parmak ekranın kenarındaysa o yöne gidecek yeri azdır: kalan yol tam hız sayılır
  const kenar = (d, geri, ileri) => { const yer = d < 0 ? geri : ileri; return yer < TAM + 4 ? d * Math.min(2.6, (TAM + 4) / Math.max(4, yer)) : d; };
  function sapma(p) { const v = cevir(kenar(p.x - p.x0, p.x0, innerWidth - p.x0), kenar(p.y - p.y0, p.y0, innerHeight - p.y0)); v.d = Math.hypot(v.x, v.y); return v; }
  function vektor() {
    const p = kol(); if (!p) return fiske ? { x: fiske.x, y: fiske.y } : { x: 0, y: 0 };
    const v = sapma(p); if (v.d < BIRAK) return { x: 0, y: 0 }; const m = Math.min(1, .4 + .6 * Math.max(0, v.d - OLU) / (TAM - OLU)); return { x: v.x / v.d * m, y: v.y / v.d * m };
  }
  // Tuş davranışı: 'ani' bastığın an; 'yon' öbür parmak ekrandaysa anında, tek parmaksa sürükleme olmadığı anlaşılınca; 'dokun' parmak kalkınca
  const tuslar = new WeakMap(), tusYap = (el, tur, bas, birak) => { tuslar.set(el, { tur, bas, birak }); };
  const isle = p => { if (p.oldu || !p.tus) return; p.oldu = true; p.tus.bas(p.b); };
  const birakTus = p => { if (!p.tus) return; p.b.classList.remove('dn'); if (p.tus.birak && !P.some(z => z !== p && z.b === p.b)) p.tus.birak(); p.tus = null; };
  kok.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button || mode === 'bos' || mode === 'vitrin') return;
    const b = e.target.closest('button'), kart = e.target.closest('#care,#ifade,.h-perde'), fare = e.pointerType === 'mouse', t = b && b.getAttribute('aria-disabled') !== 'true' ? tuslar.get(b) : null;
    const p = { id: e.pointerId, fare, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, xi: e.clientX, yi: e.clientY, t: performance.now(), b, tus: t, kart, yon: 0, oldu: false };
    P = P.filter(z => z.id !== p.id); P.push(p); fiske = null;
    if (!ifadeEl.hidden && !kart && b !== kare('ifade')) ifadeEl.hidden = true;
    if (!cirp.hidden && !b && !kart) return cirpin(); // tutulurken ekranın her yeri çırpınma tuşudur
    if (t) { b.classList.add('dn'); if (t.tur === 'ani' || t.tur === 'yon' && (fare || P.some(z => z !== p && !z.b && !z.kart))) isle(p); }
    if (!b && !kart) kolCiz();
  });
  addEventListener('pointermove', e => {
    let p = P.find(z => z.id === e.pointerId);
    if (!p) { // ekran değişirken izi kaybolan parmağı yeniden tanı
      if (e.pointerType === 'mouse' || mode !== 'oyna' || !e.target.closest || !e.target.closest('#oyun')) return; p = { id: e.pointerId, x0: e.clientX, y0: e.clientY, xi: e.clientX, yi: e.clientY, t: performance.now(), yon: 0 }; P.push(p);
    }
    if (p.fare && !e.buttons) return kalk(e, true);
    p.x = e.clientX; p.y = e.clientY; if (mode === 'oyna') surukle(p);
  });
  function surukle(p) {
    if (p.kart) { if (!p.kart.hidden) return; birakTus(p); p.b = p.kart = null; p.x0 = p.x; p.y0 = p.y; return; } // kart kapandı, parmak hâlâ basılı: buradan yön verebilir
    const dx = p.x - p.x0, dy = p.y - p.y0, d = Math.hypot(dx, dy);
    if (p.b) { if (d < SURUKLE) return; birakTus(p); p.b = null; } // düğmeden taşan parmak yön verir
    if (!p.yon) { if (sapma(p).d < OLU) return; p.yon = ++sira; }
    if (d > IZ) { p.x0 += dx * (1 - IZ / d); p.y0 += dy * (1 - IZ / d); } // parmak uzaklaşınca merkez peşinden gelir: geri dönüş hep kısa kalır
    kolCiz();
  }
  function kalk(e, iptal) {
    const i = P.findIndex(z => z.id === e.pointerId); if (i < 0) return; const p = P[i], v = p.yon && p === kol() ? sapma(p) : null; P.splice(i, 1);
    if (p.tus) { const r = p.b.getBoundingClientRect(), ic = e.clientX > r.left - 12 && e.clientX < r.right + 12 && e.clientY > r.top - 12 && e.clientY < r.bottom + 12; if (!iptal && !p.oldu && (ic || !p.kart && Math.hypot(e.clientX - p.xi, e.clientY - p.yi) < SURUKLE)) isle(p); birakTus(p); }
    // Kısa çekiş (fiske): parmağını kaydırıp kaldıran da biraz yürür
    else if (v && !kol() && mode === 'oyna' && performance.now() - p.t < 240 && Math.hypot(p.x - p.xi, p.y - p.yi) > 22 && v.d > OLU) fiske = { x: v.x / v.d, y: v.y / v.d, t: .28 };
    kolCiz();
  }
  addEventListener('pointerup', e => kalk(e, false)); addEventListener('pointercancel', e => kalk(e, true));
  // Klavye ve ekran okuyucu tıklaması (dokunma yukarıda işlendi)
  kok.addEventListener('click', e => { if (e.detail) return; const b = e.target.closest('button'), t = b && tuslar.get(b); if (t && b.getAttribute('aria-disabled') !== 'true') { t.bas(b); t.birak && t.birak(); } });
  // iOS: kenardan geri kaydırma, büyütme ve kaydırma kapalı. Kalkışı bildirilmeyen parmak burada temizlenir.
  kok.addEventListener('touchstart', e => { if (mode !== 'oyna' && mode !== 'mola') return; if (e.cancelable) e.preventDefault(); if (e.touches.length === 1 && P.length > 1) { const s = P[P.length - 1]; P.forEach(p => { if (p !== s && !p.fare) birakTus(p); }); P = P.filter(p => p === s || p.fare); } }, { passive: false });
  kok.addEventListener('touchmove', e => { if (mode === 'oyna' && e.cancelable) e.preventDefault(); }, { passive: false });
  const bitti = e => { if (e.touches.length || !P.some(p => !p.fare)) return; P.forEach(p => { if (!p.fare) birakTus(p); }); P = P.filter(p => p.fare); kolCiz(); }; addEventListener('touchend', bitti); addEventListener('touchcancel', bitti);
  kok.addEventListener('contextmenu', e => e.preventDefault());
  // Kolun görüntüsü yalnız parmak basılıyken durur
  function kolCiz() {
    let p = kol(); if (!p) for (const z of P) if (!z.b && !z.kart) p = z; const gor = !!p && mode === 'oyna' && cirp.hidden && care.hidden && perde.hidden; pad.classList.toggle('on', !!gor); if (!gor) return;
    const r = kok.getBoundingClientRect(), c = cevir(p.x0 - (rot ? r.right : r.left), p.y0 - r.top), v = cevir(p.x - p.x0, p.y - p.y0), m = Math.min(1, IZ / (Math.hypot(v.x, v.y) || 1));
    pad.style.transform = `translate3d(${c.x / u}px,${c.y / u}px,0)`; nub.style.transform = `translate3d(${v.x * m / u}px,${v.y * m / u}px,0)`; pad.classList.toggle('yon', !!p.yon);
  }

  // --- girdi ---
  const TAMPON = .2, EYLEM = ['dash', 'throw', 'cry', 'trap'], keys = {}, inp = { act: false, tapAct: false, pick: null, tap: 0, tapT: 0, dash: 0, throw: 0, cry: 0, trap: 0 };
  const ben = () => C ? C.own : role === 'doc' ? S.doc : S.kids[S.mi], yurur = () => { const v = vektor(); return Math.hypot(v.x, v.y) > .3 || Object.values(keys).some(Boolean); };
  const hazir = (k, o) => k === 'dash' ? (role === 'doc' ? o.lungeCd : o.dashCd) <= 0 : k === 'throw' ? o.throwCd <= 0 && !(C && C.thr) : k === 'cry' ? o.cryCd <= 0 && !(o.cry > 0) : S.canTrap(o);
  const bosta = o => !(o.stun > 0) && !(o.slipT > 0) && !(o.calm > 0) && !o.held && !o.pick && !o.ch;
  const clearInp = () => { inp.pick = null; inp.tapAct = false; };
  const canlandir = (el, ad) => { el.classList.remove('hazir', 'dolu', 'h-vur'); void el.offsetWidth; el.classList.add(ad); };
  const cirpin = () => { if (inp.tap < 3) inp.tap++; Ses.play('cirp'); canlandir(cirp, 'h-vur'); };
  function basildi(k) { if (!S || mode !== 'oyna') return; inp[k] = TAMPON; titre(8); }
  tusYap(act, 'yon', () => { inp.act = inp.tapAct = true; titre(8); }, () => { inp.act = false; }); tusYap(cirp, 'ani', cirpin);
  const KEY = { doc: { ShiftLeft: 'dash', ShiftRight: 'dash', KeyF: 'dash' }, kid: { KeyF: 'throw', ShiftLeft: 'dash', ShiftRight: 'dash', KeyR: 'trap', KeyC: 'cry', KeyQ: 'cry' } };
  addEventListener('keydown', e => {
    if (mode !== 'oyna') { if (mode === 'mola' && e.code === 'Escape') resume(); return; } if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape') { if (!e.repeat) perde.hidden ? pause() : perde.hidden = true; return; } keys[e.code] = 1; if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); if (e.repeat) return;
    const n = +e.key; if (role === 'doc' && n >= 1 && n <= 3) inp.pick = n - 1; const a = KEY[role][e.code]; if (a) basildi(a); if (e.code === 'Space' && !cirp.hidden) cirpin();
  });
  addEventListener('keyup', e => { keys[e.code] = 0; });
  // Girdiyi bırakır. parmaklar: true ise ekrandakileri de unutur (sekme değişti)
  const release = parmaklar => { for (const k in keys) keys[k] = 0; inp.act = false; fiske = null; for (const k of EYLEM) inp[k] = 0; if (parmaklar) { P.forEach(birakTus); P = []; } kolCiz(); };
  addEventListener('blur', () => release(true)); document.addEventListener('visibilitychange', () => { if (document.hidden) { release(true); if (mode === 'oyna') C ? C.input({}) : pause(); } else { last = 0; acc = 0; } });
  function read(dt) {
    const x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), y = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0), v = x || y ? { x, y } : vektor(), o = ben();
    const r = { mx: v.x, my: v.y, act: inp.act || inp.tapAct || !!keys.Space || !!keys.KeyE, pick: inp.pick, throw: false, dash: false, cry: false, trap: false, tap: false };
    // Erken basılan tuş 0,2 sn bekletilir, sırası gelince işler: basış kaybolmaz
    for (const k of EYLEM) if (inp[k] > 0) { if (bosta(o) && hazir(k, o)) { r[k] = true; inp[k] = 0; } else if ((inp[k] -= dt) <= 0) { inp[k] = 0; if (T[k] && !tus.hidden) canlandir(T[k].el, 'dolu'); } }
    if ((inp.tapT -= dt) <= 0 && inp.tap > 0) { inp.tap--; inp.tapT = .1; r.tap = true; }
    if (fiske && (fiske.t -= dt) <= 0) fiske = null; return r;
  }

  // --- tuşlar: baş parmağın alıştığı yerleşim, ana eylem en altta ---
  let T = {}, yerSol = depo('nb-el') === 'sol';
  function el(v) { if (v === 'sag' || v === 'sol') { yerSol = v === 'sol'; depo('nb-el', v); } hud.classList.toggle('sol', yerSol); engelT = 0; if (v) fit(); return yerSol ? 'sol' : 'sag'; }
  function buttons() {
    const k = S.kids[S.mi], tz = k && NobetSim.TRAPS[k.i], L = role === 'doc' ? [['atil', 'Atıl', 'dash', 'a']] : [['firlat', 'Fırlat', 'throw', 'a'], ['kos', k.i === 2 ? 'Sıçra' : 'Koş', 'dash', 'b'], [tz, TUZAK[tz], 'trap', 'c'], ['agla', 'Ağla', 'cry', 'd']];
    T = {}; tus.innerHTML = ''; hud.dataset.rol = role; for (const [ic, ad, key, cl] of L) { const b = document.createElement('button'); b.className = 't ' + cl; b.dataset.k = key; b.innerHTML = `<svg class="cd" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" pathLength="100"/></svg><em>${svg(ic)}<span>${ad}</span></em>`; tusYap(b, 'yon', () => basildi(key)); tus.append(b); T[key] = { el: b, cd: b.querySelector('circle'), v: -1 }; }
    cirp.innerHTML = svg('cirpin') + '<span>Çırpın</span><small>hızlı hızlı bas</small>';
    kare('ifade').innerHTML = svg('sohbet'); kare('ifade').hidden = !C; kare('dur').innerHTML = svg('duraklat'); kare('dur').setAttribute('aria-label', C ? 'Maç menüsü' : 'Duraklat');
    ifadeEl.innerHTML = ''; ifadeEl.hidden = true; EMOTES.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t; tusYap(b, 'dokun', () => { ifadeEl.hidden = true; if (api.onEmote) api.onEmote(i); else if (window.Net) Net.send({ t: 'ifade', e: i }); }); ifadeEl.append(b); }); el();
  }
  // Bekleme halkası boşalır; bitince tuş kısa bir an büyür. sicak: şimdi basmaya değer
  const cool = (t, v, max, off, sicak) => { const n = off ? 100 : Math.round(Math.max(0, Math.min(1, v / max)) * 50) * 2, z = n + (off ? 1e3 : 0) + (sicak && !n ? 2e3 : 0); if (z === t.v) return; const once = t.v; t.v = z; t.cd.style.strokeDashoffset = 100 - n; t.cd.style.opacity = off || !n ? 0 : 1; t.el.classList.toggle('off', n > 0); t.el.classList.toggle('sicak', !!sicak && !n); if (!n && once > 0 && once < 1e3) canlandir(t.el, 'hazir'); };
  tusYap(kare('dur'), 'dokun', () => pause()); tusYap(kare('ifade'), 'dokun', () => { ifadeEl.hidden = !ifadeEl.hidden; });

  // --- mola ---
  function panel(t, p, L, ayar = true) {
    perde.querySelector('h2').textContent = t; perde.querySelector('p').textContent = p; const d = perde.querySelector('.tuslar'), a = perde.querySelector('.h-ayar'); d.innerHTML = a.innerHTML = '';
    for (const [ad, fn, sade] of L) { const b = document.createElement('button'); b.textContent = ad; b.className = sade ? 'sade' : ''; tusYap(b, 'dokun', () => { Ses.play('tap'); fn(); }); d.append(b); }
    const satir = (ad, oku, yaz) => { const b = document.createElement('button'), y = () => { b.innerHTML = `<span>${ad}</span><b>${oku()}</b>`; }; y(); tusYap(b, 'dokun', () => { yaz(); y(); Ses.play('tap'); }); a.append(b); };
    if (ayar) { satir('Ses', () => Ses.on ? 'Açık' : 'Kapalı', () => { Ses.init(); Ses.toggle(); }); if (parmakli.matches) satir('Tuşlar', () => yerSol ? 'Solda' : 'Sağda', () => el(yerSol ? 'sag' : 'sol')); } perde.hidden = false; kolCiz();
  }
  function pause() {
    if (mode !== 'oyna' || overAt) return; release(); ifadeEl.hidden = true;
    if (C) return panel('Maç sürüyor', 'Çıkarsan yerine bot geçer, oda açık kalır.', [['Oyna', () => { perde.hidden = true; }], ['Maçtan çık', exit, true]]);
    mode = 'mola'; Ses.music(null); panel('Mola', 'Çocuklar da soluklanıyor.', [['Devam et', resume], ['Menüye dön', exit, true]]);
  }
  function resume() { if (sahneHal === 'yok') return; perde.hidden = true; mode = 'oyna'; last = 0; acc = 0; Ses.music('oyun'); }
  function exit() { perde.hidden = true; const f = api.onExit; stop(); if (f) f(); }

  // --- olaylar: ses, yazı, vuruş hissi ---
  function events(list) {
    const doc = role === 'doc', live = mode === 'oyna', To = (...a) => live && toast(...a), me = role && (doc ? S.doc : S.kids[S.mi]), mine = k => !doc && k === me;
    const once = (key, t, s) => { if (live && !seen[key]) { seen[key] = 1; toast(t, s || 3.4, 4); } };
    for (const e of list) {
      const k = e.k; if (sahneHal === 'var') Sahne.olay(e);
      switch (e.type) {
        case 'kaos': // kaosu ne yükseltti, ne düşürdü: olduğu yerde yazar, çubuk da zıplar
          if (live) { patla((e.v > 0 ? '+' : '−') + Math.abs(e.v) + ' kaos', e.x, e.y, 104, e.v > 0 === doc ? 'kotu' : 'olumlu'); kG.classList.remove('zip'); void kG.offsetWidth; kG.classList.add('zip'); } break;
        case 'talk': ses('talk'); say(S.doc, LINES.talk[e.tool], 1.1); break;
        case 'calm': ses('calm'); say(k, pick(LINES.calm[e.tool]), 1.8); if (mine(k)) To('Yatağa. 2 saniyeye kalkarsın', 1.8, 4); if (doc) titre([12, 40, 18]); break;
        case 'wrong': ses('wrong'); if (doc) vur(40, .12); if (!doc || C) say(k, pick(['Onu istemiyorum!', 'Yaa hayır!', 'Hiç anlamıyosun!'])); break;
        case 'catch': ses(doc || mine(k) ? 'yakala' : 'fix'); if (doc || mine(k)) vur(80, .28); if (mine(k)) To('Yakalandın. Çırpın, hızlı hızlı bas', 2.4, 4); else if (!doc) To(k.name + ' yakalandı. Doktoru vur, kurtar', 2, 2); break;
        case 'escape': ses('kurtul'); if (doc || mine(k)) vur(60, .3); say(k, pick(['Kaçtııım!', 'Kaygan çocuk!', 'Tutamazsın!'])); To(doc ? k.name + ' elinden kurtuldu' : mine(k) ? 'Kurtuldun, kaç!' : k.name + ' kurtuldu', 1.8, mine(k) ? 4 : 3); break;
        case 'rage': ses('rage'); vur(130, 1); say(S.doc, 'YATAAAĞAAA!', 2.8, 2); To(doc ? 'Tepen attı. Dokunduğun çocuk yatağa kaçar' : 'Doktorun tepesi attı, kaç!', 2.8, 5); { const L = ['Kaçııın!', 'Ben bi şey yapmadım!']; for (const z of S.kids) if (L.length && !(z.calm > 0) && !(C && z.human)) say(z, L.shift(), 1.8); } break;
        case 'shame': ses('shame'); say(S.doc, pick(['Ay… sesim çok mu çıktı?', 'Pardon çocuklar…', 'Bana bir çay lazım']), 2.4); break;
        case 'scare': ses('hit', uzak(k.x, mine(k))); if (doc || mine(k)) vur(50, .3); if (doc && e.n > 1) patla('x' + e.n, k.x, k.y, 96, 'iyi'); say(k, pick(['Tamam tamam yattım!', 'Bağırmaaa!', 'Uyuyorum bile!'])); break;
        case 'lunge': if (!(C && doc)) ses('lunge'); break;
        case 'miss': ses('miss'); if (doc) vur(0, .15); break;
        case 'near': ses('kilpayi', uzak(k.x, mine(k))); // doktor dibinden kaçırdı
          if (mine(k)) { patla(e.n > 1 ? 'Kıl payı x' + e.n : 'Kıl payı', k.x, k.y, 96, 'iyi'); titre([10, 30, 10]); if (!C && !az.matches) yavasT = .22; } else { if (doc) patla('Az kaldı', S.doc.x, S.doc.y, 104, 'sade'); if (!(C && k.human)) say(k, pick(['Iskaladın!', 'Kıl payı!', 'Yavaşsın doktor!'])); } break;
        case 'perde': if (e.n === 3) { ses('final'); vur(0, .3); To('Sabaha az kaldı. Yaramazlıklar iki kat', 3, 5); } break;
        case 'dark': ses('karanlik'); vur(0, .25); To((e.z ? 'Sigorta attı. ' : 'Elektrik gitti. ') + (doc ? 'Fenerinle ara' : 'Fenerden uzak dur'), 3, 5); break;
        case 'light': ses('isik'); To('Işıklar geldi', 1.4, 2); break;
        case 'chain': ses('zincir', { rate: 1 + (e.n - 2) * .12 }); patla('x' + e.n, e.s.x, e.s.y, 120, 'iyi'); if (doc) once('zincir', 'Zincir kuruldu. İşaretli olanı söndür, kopsun'); else To(`Zincir x${e.n}. Sıradaki başka odada`, 2, 2); break;
        case 'unchain': ses('kopar'); if (doc) { patla('Zincir koptu', S.doc.x, S.doc.y, 104, 'iyi'); titre(20); } else To('Doktor zinciri kopardı', 1.6, 2); break;
        case 'decoy': ses('decoy'); say({ x: S.doc.x, y: S.doc.y }, 'Bu… yastık mı?!', 2); To(doc ? 'Yatakta yastık varmış. ' + k.name + ' kaçmış' : mine(k) ? 'Yastık numarası tuttu, başka odadasın' : k.name + ' yastık numarasıyla kaçtı', 2.4, 3); break;
        case 'thunder': if (e.n === 0) { ses('thunder'); S.flash = 1; vur(0, .3); } else ses('ring'); To(['Gök gürledi, ', 'Ambulans geçti, ', 'Biri dolabı çarptı, '][e.n] + k.name + ' uyandı', 2.4, 3); break;
        case 'hide': say(k, 'Şşşt, burada yokum!', 1.6); if (mine(k)) To('Saklandın. Kıpırdarsan belli olur', 2.4, 2); break;
        case 'dodge': if (!(C && mine(k))) ses('dodge'); if (!mine(k)) say(k, pick(['Hop!', 'Olee!', 'Yanlış taraf!']), .9); break;
        case 'note': ses('fix'); say(S.doc, pick(['Bir epikriz bitti!', 'Kaldı on dört…', 'Bunu kim okuyacak?'])); break;
        case 'rescue': ses('win'); vur(0, .25); To('Gece hemşiresi yetişti. Bu gece bir daha gelemez', 4, 4); break;
        case 'throw': if (!(C && mine(k))) ses('throw'); break;
        case 'hit': { const own = me && e.who === me.id; ses('hit', uzak(e.x, own)); if (own) vur(60, e.who === 'doc' ? .45 : .35); else if (e.who === 'doc') vur(0, .12); patla('PAT!', e.x, e.y, 84); if (e.who !== 'doc') { const z = S.kids.find(z => z.id === e.who); z && say(z, pick(['Kim attı onu?', 'Şimdi gör!', 'Doktor, bana vurdu!'])); } break; }
        case 'cut': if (doc) To('Çocuk elinden kaçtı', 1.6); else if (mine(k)) { vur(60, .2); To(e.by && e.by !== k.id ? S.who(e.by).name + ' seni kurtardı, kaç!' : 'Kurtuldun, kaç!', 2, 4); } else if (me && e.by === me.id) { vur(50, .2); To(k.name + ' senin sayende kurtuldu', 2, 4); ses('kurtul'); } break;
        case 'prank': ses('prank'); if (mine(k)) { vur(40, .15); titre(20); } if (e.s.two) To('Yastık kalesi kuruldu', 2.2); break;
        case 'fix': ses('fix'); if (doc) titre(15); break;
        case 'trap': ses('tuzak'); if (mine(k)) once('tuzak', 'Tuzağın hazır. Doktoru üstüne çek'); break;
        case 'slip': { const own = me && e.who === me.id; ses('kay', uzak(e.x, own)); if (own || mine(k)) vur(50, own ? .5 : .2); patla('KAYDI!', e.x, e.y, 60); if (e.who === 'doc') { say(S.doc, pick(['Bu arabayı kim bıraktııı!', 'Aaaaa!', 'Belim!'])); if (mine(k)) To('Doktor tuzağına bastı', 2, 3); } else { const z = S.kids.find(z => z.id === e.who); z && say(z, 'Kendi arabamızmış!'); } break; }
        case 'duck': ses('ordek'); if (doc || mine(k)) vur(50, .35); patla('VİYK!', e.x, e.y, 60); say(S.doc, pick(['Ödüm koptu!', 'Ördek mi o?!', 'Çayım döküldü!'])); if (mine(k)) To('Doktor ördeğe bastı', 2, 3); break;
        case 'sabun': ses('sabun'); say(S.doc, pick(['Burası niye kaygan?', 'Kim yıkadı burayı!'])); if (mine(k)) To('Doktor sabuna bastı', 2, 3); break;
        case 'clean': ses('fix'); break;
        case 'cry': ses('cry', uzak(k.x, mine(k))); say(k, pick(LINES.whine), 2.2); break;
        case 'med': ses('med'); To(doc ? 'İlaç saati. Tepsi dolapta' : 'İlaç saati. Doktordan uzak dur', 3.6, 3); break;
        case 'tray': ses('fix'); if (doc) To('Şimdi çocuklara dağıt', 2.4, 2); break;
        case 'cheek': ses('swallow'); if (mine(k)) To('İlaç dilinin altında. 6 saniye kaç', 3, 4); else if (doc) To(k.name + ' yutmadı galiba. Ağzına bak', 2.6, 3); break;
        case 'swallow': ses('swallow'); say(k, pick(['Yuttum işte!', 'Böğğ!', 'Tadı kötü!'])); break;
        case 'spit': ses('spit'); say(k, pick(['Tüh!', 'Hihihi, yutmadım!'])); if (doc) To(k.name + ' ilacı tükürdü', 2.4, 3); break;
        case 'meddone': ses('calm'); if (doc) To('Herkes ilacını içti', 2.4, 3); break;
        case 'medfail': ses('wrong'); To(doc ? e.n + ' çocuk ilacını içmedi' : 'İlaç saati atlatıldı', 2.6, 3); break;
        case 'phone': ses('ring'); ringT = 2; if (doc) To('Telefon çalıyor', 2.4); break;
        case 'answer': ses('fix'); say(S.doc, pick(LINES.phone)); break;
        case 'tea': if (doc) To('Çay demlendi: hızlandırır, sakinleştirir', 2.6); break;
        case 'sip': ses('sip'); say(S.doc, 'Oh be, sıcak!'); break;
        case 'awake': say(k, pick(['Uyandııım!', 'Uyudum, bitti!', 'Çişim geldi!'])); break;
        case 'dash': if (!(C && mine(k)) && k.human) ses('dash'); break;
        case 'say': say(S.doc, e.text); break;
        case 'over': if (mode === 'vitrin') return demo(); if (!C) finish(S.result()); return;
      }
    }
  }
  function finish(r) { if (overAt) return; sonuc = r; overAt = clock || .001; release(); donT = 0; ifadeEl.hidden = care.hidden = rehber.hidden = perde.hidden = true; const win = r.win === (role === 'doc' ? 'doc' : 'kids'); Ses.music(null); Ses.play(win ? 'win' : 'lose'); toastT = 0; if (!win && !az.matches) sars = .5; toast(r.win === 'doc' ? 'Saat 08:00, kaos dolmadı!' : 'Kaos doldu, başhekim geldi!', 3, 9); }
  function serverEnd(r) { if (mode === 'oyna') finish(r); }

  // Yakalanan çocuğun kartı: derdi, ipucu ve üç seçenek
  let cardKey = '', careT = 0; const huyGor = {}, sec = [...q('.sec').children];
  function card() {
    const p = role === 'doc' && !overAt ? S.doc.pick : null, key = p ? p.k.id + (p.bekle ? '?' : p.opts) + '|' + p.bad : ''; if (C && p) care.querySelector('.sure i').style.transform = `scaleX(${Math.max(0, 1 - Math.max(p.t / 8, p.k.wrig || 0))})`;
    if (key === cardKey) return; const fresh = !cardKey; cardKey = key; engelT = 0; care.hidden = !p; hud.classList.toggle('kartta', !!p && !C); kolCiz(); if (!p) return; if (fresh) careT = performance.now();
    if (p.bekle) { // yakaladı, sunucunun soruyu yollaması an meselesi: kart hemen açılır
      care.querySelector('.sure').hidden = false; care.querySelector('.huy').hidden = true; care.querySelector('.bas').textContent = p.k.name; care.querySelector('.ipucu').textContent = 'Yakaladın! Derdi neymiş?'; const r = new Image(); r.alt = ''; r.src = Simge.kar(p.k.i, 'saskin'); care.querySelector('.c-yuz').replaceChildren(r);
      for (const b of sec) { b.className = 'bos'; b.innerHTML = ''; b.setAttribute('aria-disabled', 'true'); tusYap(b, 'dokun', () => {}); } return; }
    const c = CASES[p.k.need], first = !C && opt.night === 0 && S.stats.calm < 2, hint = p.bad.length > 1 || first, yz = care.querySelector('.c-yuz');
    care.querySelector('.sure').hidden = !C; care.querySelector('.bas').textContent = p.k.name + ' · ' + c.title; care.querySelector('.ipucu').textContent = (p.bad.length ? 'Bu işe yaramadı. ' : '') + '“' + c.clue + '”';
    { const hal = p.bad.length ? 'kizgin' : 'saskin', r = new Image(); r.alt = ''; r.onerror = () => { r.onerror = null; r.src = Simge.yedek(p.k.i, hal); }; r.src = Simge.kar(p.k.i, hal); yz.replaceChildren(r); }
    // Kart, basmakta olan parmağın altında açılabilir: ilk 0,25 sn seçim sayılmaz
    p.opts.forEach((t, i) => { const b = sec[i], ad = TOOLS[t], kotu = p.bad.includes(t); b.style.setProperty('--c', Simge.COL[ad] || '#ffc56b'); b.className = hint && t === p.k.need ? 'hint' : ''; b.innerHTML = svg(ad) + `<span>${TEDAVI[ad]}</span>`; if (kotu) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); tusYap(b, C ? 'ani' : 'dokun', () => { if (performance.now() - careT > 250) { inp.pick = i; titre(12); } }); });
    const huy = care.querySelector('.huy'), ilk = !C && (!huyGor[p.k.i] || huyGor[p.k.i] === S); if (ilk) huyGor[p.k.i] = S; huy.hidden = !ilk; huy.textContent = TRAITS[p.k.i]; // her çocuğun huyu ilk maçta anlatılır
  }

  // --- göstergeler ---
  let hz = {}, yakin = null; const set = (k, v, fn) => { if (hz[k] !== v) { hz[k] = v; fn(v); } };
  const IKON = { cab: 'ilac', give: 'ilac', check: 'ilac', phone: 'telefon', tea: 'cay', note: 'kalem' };
  let basamak = 0, amacT = 0, sizT = 3, sizN = 0;
  // Maç başında tek cümlelik amaç
  function amacGoster() { const [a, b] = role === 'doc' ? ['Sabah 08:00’e kadar dayan', 'Kaos dolarsa başhekim gelir, gece biter'] : ['Başhekimi getirtin', 'Sabah 08:00 olmadan yaramazlıkla kaosu doldurun']; amac.children[0].textContent = a; amac.children[1].textContent = b; amac.hidden = false; void amac.offsetWidth; amac.classList.add('on'); amacT = 4.2; }
  function gosterge(dt) {
    const m = S.t / S.cfg.dur * 480; set('saat', String(m / 60 | 0).padStart(2, '0') + ':' + (m % 60 / 10 | 0) + '0', v => { saatY.textContent = v; }); set('az', S.cfg.dur - S.t < 12, v => saat.classList.toggle('az', v));
    const c = S.chaos, d = S.doc; set('kv', Math.round(c * 2) / 200, v => { kI.style.transform = `scaleX(${v})`; }); set('ka', S.agir > 1, v => { kYazi.textContent = v ? 'Kaos x2' : 'Kaos'; }); set('kr', c < 45 ? '' : c < 75 ? 'orta' : 'son', v => { kG.dataset.h = v; });
    const n = d.rage > 0 ? d.rage / (d.rageMax || 7) * 100 : d.nerve; set('sv', Math.round(Math.min(100, n) * 2) / 200, v => { sI.style.transform = `scaleX(${v})`; }); set('sr', d.rage > 0 ? 'son' : n > 60 ? 'orta' : '', v => { sG.dataset.h = v; }); set('sm', d.rage > 0, v => { Ses.rage = v; });
    // Başhekim basamakları: oyuncu neyin yaklaştığını duyar
    const bas = c >= 90 ? 3 : c >= 72 ? 2 : c >= 48 ? 1 : 0; if (bas > basamak && !overAt) toast((role === 'doc' ? ['Başhekim gürültüyü duydu', 'Başhekim yola çıktı, kaosu düşür', 'Başhekim kapıda! Hemen bir yaramazlık söndür'] : ['Başhekim gürültüyü duydu, devam', 'Başhekim yolda, az kaldı', 'Başhekim kapıda! Bir yaramazlık daha'])[bas - 1], 3, 4);
    if (bas > basamak || c < [0, 40, 62, 82][basamak]) basamak = bas; set('bs', bas, v => { kG.dataset.bas = v; });
    if (amacT > 0 && (amacT -= d.rage > 0 || overAt ? 9 : dt) <= 0) { amac.classList.remove('on'); setTimeout(() => { if (!(amacT > 0)) amac.hidden = true; }, 250); }
    if (role === 'doc' && !overAt && (sizT -= dt) <= 0) { sizT = 1.6; const A = S.spots.filter(z => z.on); if (A.length) { const z = A[sizN++ % A.length]; patla('kaos artıyor', z.x, z.y, 74, 'sizinti'); } }
    set('kz', d.rage > 0 ? 'ofke' : c > 85 ? 'kaos' : '', v => { kizar.className = v; });
    toastT -= dt; if (toastT <= 0 && toastP) { toastP = 0; toastEl.classList.remove('on'); engelT = 0; }
    const k = S.kids[S.mi], cx = overAt ? null : C ? C.context() : role === 'doc' ? (d.pick || d.ch ? null : S.docContext()) : k.calm > 0 || k.held ? null : S.kidContext(k);
    yakin = cx && cx.key; set('lab', cx ? cx.label : '', v => { act.hidden = !v; if (v) { const [ad, ek] = v.split(' ('); act.innerHTML = svg(cx.s ? cx.s.id : cx.q ? cx.q.kind : IKON[cx.type]) + `<span>${ad}${ek ? `<small>${ek.replace(')', ' gerek')}</small>` : ''}</span>`; } else inp.act = false; engelT = 0; }); set('surer', !!cx && (role === 'doc' ? d.actT > 0 : k.actT > 0), v => act.classList.toggle('surer', v));
    if (role === 'doc') { set('tus', !!(d.pick || d.ch || overAt), v => { tus.hidden = v; }); cool(T.dash, d.lungeCd, d.rage > 0 ? .8 : 2.6, false, S.kids.some(z => !(z.calm > 0) && !z.held && !(z.hid > 0) && !z.gizli && dist(z, d) < 165)); }
    else {
      const held = !!k.held && !S.doc.ch && !overAt; set('cirp', held, v => { cirp.hidden = !v; tus.hidden = v; inp.tap = 0; engelT = 0; kolCiz(); }); const off = k.calm > 0 || overAt;
      cool(T.throw, k.throwCd, k.i === 3 ? 1.3 : 2.1, off, dist(k, d) < 330 && !(d.hurt > 0)); cool(T.dash, k.dashCd, 3.2, off, dist(k, d) < 130); cool(T.trap, S.canTrap(k) ? 0 : S.traps.some(z => z.by === k.id) ? 1 : Math.max(.3, k.trapCd / 7), 1, off); cool(T.cry, k.cryCd, 12, off);
    }
    if (C) { const r = window.Net ? Net.rtt : 0, bad = !overAt && (!C.snaps.length || performance.now() / 1000 - C.lastRecv > 1.2); set('ag', bad ? 'Bağlantı bekleniyor…' : r > 260 ? 'Bağlantı zayıf' : '', v => { agEl.hidden = !v; agEl.textContent = v; }); }
    card(); rehberlik(dt);
  }
  // İlk maç: nasıl yürüneceğini gösterir, oyuncu yürüyünce kaybolur
  let rehT = 0, yurudu = 0;
  function rehberlik(dt) {
    if (yurur()) { yurudu += dt; rehT = 0; if (yurudu > .6 && depo('nb-kol') !== '1') depo('nb-kol', '1'); } else rehT += dt;
    const o = ben(), gos = !overAt && perde.hidden && yurudu < .6 && !(role === 'doc' ? o.pick || o.ch : o.calm > 0 || o.held) && (depo('nb-kol') !== '1' || rehT > 5);
    set('reh', gos, v => { rehber.hidden = !v; if (v) rehber.querySelector('p').textContent = parmakli.matches ? 'Ekranın herhangi bir yerine dokun, sürükle' : 'WASD ya da ok tuşlarıyla yürü'; });
  }

  // --- döngü ---
  const local = out => { if (out === 'dash') ses('dash'); else if (out === 'lunge') ses('lunge'); else if (out === 'dodge') ses('dodge'); };
  const olaylar = () => { if (S.events.length) { const l = S.events.slice(); S.clearEvents(); events(l); } };
  let molaT = 0;
  function frame(ms) {
    raf = requestAnimationFrame(frame); if (!S) return; const now = ms / 1000; let dt = last ? Math.max(0, Math.min(.1, now - last)) : 1 / 60, dur = false; last = now;
    if (mode === 'vitrin' && document.hidden || !tuvalHazir(dt)) return;
    if (mode === 'oyna') for (const p of P) if (p.tus && p.tus.tur === 'yon' && !p.oldu && performance.now() - p.t > BASILI && Math.hypot(p.x - p.xi, p.y - p.yi) < 10) isle(p);
    if (mode === 'mola') { if (now - molaT > .4) { molaT = now; ciz(0); } return; } // molada ekran seyrek çizilir, pil gitmez
    if (donT > 0) { donT -= dt; dur = true; }
    if (C) {
      if (!overAt) { acc = Math.min(acc + dt, .25); while (acc >= TICK) { acc -= TICK; const r = read(TICK); if (r.throw && role === 'kid') ses('throw'); local(C.input(r)); clearInp(); } }
      if (!dur) { const ev = C.frame(performance.now() / 1000, dt, acc / TICK); if (ev.length) events(ev); }
    } else if (!overAt && !dur) {
      if (bekle) { if (yurur() || EYLEM.some(k => inp[k] > 0)) bekle = false; olaylar(); } // ilk oyunda gece, oyuncu ilk adımını atınca başlar
      if (yavasT > 0) { yavasT -= dt; dt *= .45; }
      if (!bekle && dt > 0) { const n = Math.ceil(dt * 50), h = dt / n; for (let i = 0; i < n && !overAt && S && !(donT > 0); i++) { S.step(h, mode === 'oyna' ? read(h) : {}); clearInp(); olaylar(); } }
    }
    if (!S) return; if (dur) dt = 0; clock += dt; gecen += dt;
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 2.5);
    for (const k of S.kids) if (k.hid > 0 && (k.gig = (k.gig ?? 1.5) - dt) <= 0) { k.gig = 2.4; if (!(role === 'kid' && k === S.kids[S.mi])) say(k, 'Kıkır kıkır…', 1); ses('giggle'); }
    sayT -= dt; if (sayT <= 0 && !overAt && !bekle) { sayT = 2.8 + Math.random() * 2.2; const a = S.kids.filter(k => !(k.calm > 0) && !k.held && !(k.hid > 0) && !(C && k.human) && !(k.gizli && role === 'doc')); if (a.length) { const z = a.filter(k => k.cry > 0), k = pick(z.length ? z : a); say(k, pick(z.length || Math.random() < .5 ? LINES.whine : LINES.idle), 1.7, 0); } }
    if (mode === 'oyna') { Ses.chaos = S.chaos; if (S.phone.ring > 0 && (ringT -= dt) <= 0) { ringT = 2; ses('ring'); } gosterge(dt); if (overAt && clock - overAt > 2.6) { const r = sonuc, f = api.onEnd; stop(); if (f) f(r); return; } }
    sars = Math.max(0, sars - dt * 1.7); ciz(dt);
  }
  // Sahne dosyası maçtan sonra da inebilir: gelene kadar bekler, hiç gelmezse söyler
  function tuvalHazir(dt) {
    if (!sahneHal) { tuvalKur(); if (sahneHal) agEl.hidden = true; if (sahneHal === 'yok') olmadi(false); }
    if (sahneHal === 'var') { if (mode !== 'oyna' || Sahne.bilgi().hazir !== false || yukT > 8) { if (yukT > 0 && yukT < 90) { agEl.hidden = true; yukT = 99; } return true; } yukT += dt; if (yukT > .3) { agEl.textContent = 'Işıklar kısılıyor…'; agEl.hidden = false; } return false; }
    if (!sahneHal && mode === 'oyna') { const e = yukT; yukT += dt; if (yukT > .3) { agEl.textContent = 'Işıklar kısılıyor…'; agEl.hidden = false; } if (e <= 15 && yukT > 15) olmadi(true); } return false;
  }
  function olmadi(ag) { if (mode === 'vitrin') { mode = 'bos'; return; } mode = 'mola'; panel('Sahne açılamadı', ag ? 'Oyunun bir parçası inmedi. Bağlantını kontrol edip sayfayı yenile.' : 'Tarayıcın 3B çizimi desteklemiyor ya da kapalı. Tarayıcını güncelleyip yeniden dene.', [['Menüye dön', exit]], false); }
  function ciz(dt) {
    const o = role === 'doc' ? S.doc : role === 'kid' ? S.kids[S.mi] : null, vit = mode === 'vitrin',
      h = o && o.v > .3 && !(o.calm > 0) ? 46 : 0; Sahne.kare(S, { dt, clock, role, me: S.mi, izle: o ? { x: o.x + o.fx * h, y: o.y + o.fy * h } : null, sars: az.matches ? 0 : sars, mod: vit ? 'vitrin' : 'oyna', sade: az.matches });
    Ust.kare(S, { dt, rol: vit ? null : role, ekran: ekranla, W: W / u, H: H / u, kenar: { l: view.pl / u + 14, r: view.pr / u + 14, t: view.pt / u + 28, b: view.pb / u + 14 }, orta: { w: 175, t: view.pt / u + (toastP ? 64 : 34) }, kume: kume(), engel: engeller(dt), yakin, gecen });
  }
  const ekranla = (x, y, h) => { const s = Sahne.ekran(x, y, h); return u > 1 ? { x: s.x / u, y: s.y / u } : s; }; // yazı katmanı göstergelerle aynı ölçekte
  // Göstergelerin kapladığı yerler: balon ve oklar buralara girmez. Değişince ve saniyede birkaç kez ölçülür.
  function engeller(dt) {
    if ((engelT -= dt) > 0 || mode !== 'oyna') return engel; const r = kok.getBoundingClientRect(); engelT = r.width ? .25 : 0;
    return engel = [q('.h-ust'), q('.h-kose'), toastP ? toastEl : null, care, act, cirp, rehber, ifadeEl, ...(tus.hidden ? [] : tus.children)].filter(e => e && !e.hidden).map(e => { const b = e.getBoundingClientRect(), p = e === act ? 16 : 3; /* büyüyerek açılır */ return (rot ? [b.top - r.top - p, r.right - b.right - p, b.bottom - r.top + p, r.right - b.left + p] : [b.left - r.left - p, b.top - r.top - p, b.right - r.left + p, b.bottom - r.top + p]).map(v => v / u); });
  }
  const kume = () => { const w = role === 'doc' ? 104 : 172, h = role === 'doc' ? 104 : 164, pl = view.pl / u, pr = view.pr / u, pb = view.pb / u; return { x: yerSol ? 0 : W / u - w - pr, y: H / u - h - pb, w: w + (yerSol ? pl : pr), h: h + pb }; };

  // --- dış arayüz ---
  function reset(m) { mode = m; Ust.sil(); toastT = toastP = 0; toastEl.classList.remove('on'); basamak = amacT = sizN = 0; sizT = 3; amac.hidden = true; amac.classList.remove('on'); kG.classList.remove('zip'); acc = last = gecen = sars = donT = yavasT = yukT = overAt = rehT = yurudu = 0; sonuc = null; cardKey = ''; hz = {}; yakin = null; bekle = false; kizar.className = ''; hud.classList.remove('kartta'); care.hidden = cirp.hidden = act.hidden = perde.hidden = ifadeEl.hidden = agEl.hidden = rehber.hidden = true; tus.hidden = false; release(); clearInp(); inp.tap = 0; Ses.rage = false; if (!raf) raf = requestAnimationFrame(frame); }
  function begin() { reset('oyna'); hud.hidden = false; kok.classList.add('oyunda'); fit(); buttons(); Ses.init(); Ses.music('oyun'); kilit(true); if (document.activeElement) document.activeElement.blur(); if (sahneHal === 'yok') olmadi(false); }
  function solo(o) { opt = { night: 0, ch: 0, ...o }; role = opt.role; C = null; S = new Sim(opt.night, role, Date.now() & 0xffffff, { ch: opt.ch }); S.flash = 0; begin(); bekle = depo('nb-kol') !== '1'; amacGoster(); }
  function online(m) {
    const again = C && mode === 'oyna'; role = m.you === 'doc' ? 'doc' : 'kid'; opt = { night: m.init.night, online: true }; C = new Client(m, x => window.Net && Net.send(x)); C.lastRecv = performance.now() / 1000; S = C.S;
    begin(); if (!again) amacGoster();
  }
  function snap(p) { if (!C || mode !== 'oyna') return; C.lastRecv = performance.now() / 1000; C.recv(p, C.lastRecv); }
  // Maça sonradan gelen ya da çıkan olunca adlar da değişsin
  function adlar(m) { if (!C || !m.slots) return; for (const s of [C.S, C.A]) m.slots.forEach((k, i) => { const o = i ? s.kids[i - 1] : s.doc; if (o) o.name = k.p ? k.p.name : i ? NobetSim.NAMES[o.i] : 'Doktor'; }); }
  function emote(kim, e) { if (S && mode === 'oyna' && EMOTES[e]) { const o = S.who(kim); if (o) { say(o, EMOTES[e], 2.4, 2); ses('ifade'); } } }
  function demo() { S = new Sim(1, null, Date.now() & 0xffff); S.cfg = { ...S.cfg, heat: .3 }; S.flash = 0; Ust.sil(); }
  function attract(on) { if (on) { C = null; role = null; hud.hidden = true; kok.classList.remove('oyunda'); demo(); reset('vitrin'); fit(); } else if (mode === 'vitrin') { mode = 'bos'; S = null; cancelAnimationFrame(raf); raf = 0; } }
  function stop() { mode = 'bos'; C = null; hud.hidden = true; kizar.className = ''; Ust.sil(); kok.classList.remove('oyunda'); release(true); Ses.rage = false; Ses.music(null); kilit(false); cancelAnimationFrame(raf); raf = 0; S = null; }
  // Maç boyunca ekran kararmasın
  let wake = null; async function kilit(on) { try { if (on && navigator.wakeLock && !document.hidden) wake = await navigator.wakeLock.request('screen'); else if (!on && wake) { wake.release(); wake = null; } } catch {} }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && mode === 'oyna') kilit(true); });
  // Çentik ölçüleri
  const st = document.createElement('style'); st.textContent = ':root{--sat:env(safe-area-inset-top);--sar:env(safe-area-inset-right);--sab:env(safe-area-inset-bottom);--sal:env(safe-area-inset-left)}'; document.head.append(st);
  if (window.Net && Net.on) { /* net.js yüklü: anlık paketler doğrudan buraya */ Net.on('s', snap); Net.on('oda', adlar); Net.on('ifade', m => { const r = Net.room, i = m.slot; if (r && r.slots[i]) emote(i === 0 ? 'doc' : 'k' + (i - 1), m.e); }); Net.on('son', m => serverEnd(m.sonuc)); }
  api.snap = snap; fit(); return api;
})();
window.Oyun = Oyun;
