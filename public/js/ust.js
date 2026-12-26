// Sahnenin üstündeki yazı katmanı: balon, ad, "sen" işareti, yer işaretleri, ekran dışı okları, PAT yazıları.
// Dünyayı sahne.js çizer; burası yalnız HTML öğesi taşır. Konumlar css piksel, sahne css ile dönmüş olabilir.
// Yerleşim sırası: göstergeler > eylem simgesi > balon > ad > ekran dışı oku. Çakışan alt sıradaki kayar, yer yoksa gizlenir.
const Ust = (() => {
  const { FURN, PHONE, CAB, TEA, TOOLS, dist } = NobetSim, BOY = 75, { abs, min, max, round } = Math;
  const RENK = ['#ff8a24', '#ff9cc8', '#86e04a', '#25d3e6', '#ffd22e', '#f4f1ea'], YATAK = FURN.filter(f => f.k === 'bed').map(f => ({ x: f.x + f.w / 2, y: f.y + f.h * .55 }));
  const kis = (v, a, b) => max(a, min(b, v)), yuz = (av, hal) => ({ yuz: Simge.kar(av, hal), yedek: Simge.yedek(av, hal), renk: RENK[av] });
  let kok = null, O = null, balon = [], yazi = [], kareNo = 0, no = 0, dolu = [], baslar = [];
  const havuz = {}, SABLON = {
    im: '<i class="ok"></i><div class="u-ic"><svg class="halka" viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="d" cx="22" cy="22" r="19" pathLength="100"/></svg><span class="sim"></span></div><b class="u-not"></b>',
    ad: '<span></span>', sen: '', balon: '<span></span><i></i>', yazi: '<b></b>',
  };
  // Öğeler havuzdan gelir: maç sırasında DOM büyümez, yalnız değişen özellik yazılır
  function al(tur, i) {
    const h = havuz[tur] ||= Object.assign([], { n: 0 }); i ??= h.n++;
    while (!h[i]) { const d = document.createElement('div'), e = { d, v: {}, q: s => e['_' + s] ||= d.querySelector(s) }; d.className = 'u-' + tur; d.innerHTML = SABLON[tur]; kok.append(d); h.push(e); }
    h[i].kare = kareNo; return h[i];
  }
  const bosYer = (L, n) => { for (let i = 0; i < n; i++) if (!L.some(b => b.yer === i)) return i; return 0; };
  const yaz = (e, k, v, fn) => { if (e.v[k] !== v) { e.v[k] = v; fn(v); } };
  const koy = (e, x, y, a = 1) => { yaz(e, 'gor', true, () => { e.d.style.visibility = 'visible'; }); yaz(e, 't', `translate3d(${round(x * 2) / 2}px,${round(y * 2) / 2}px,0)`, v => { e.d.style.transform = v; }); yaz(e, 'a', round(a * 20) / 20, v => { e.d.style.opacity = v; }); };
  const olc = (e, el) => { if (!e.w) { e.w = el.offsetWidth; e.h = el.offsetHeight; } return e.w > 0; }; // ekran henüz gizliyken ölçü 0 gelir, sonra yeniden ölçülür
  const gizle = e => yaz(e, 'gor', false, () => { e.d.style.visibility = 'hidden'; });
  const sinif = (e, ad, v) => yaz(e, 's' + ad, !!v, () => e.d.classList.toggle(ad, !!v));

  // Dolu dikdörtgenler [sol, üst, sağ, alt]
  const cak = (L, l, t, r, b) => L.some(q => l < q[2] && r > q[0] && t < q[3] && b > q[1]), tut = (l, t, r, b) => { dolu.push([l, t, r, b]); };
  // Adaylardan ilk boş olanı seçer; sahibinin son yerini önce dener ki yazı titremesin
  function yerlestir(sahip, adaylar, w, h, bas) {
    const dene = (i, L) => { const [x, y] = adaylar[i]; return x - w / 2 >= 4 && x + w / 2 <= O.W - 4 && y >= 2 && y + h <= O.H - 2 && !cak(L, x - w / 2, y, x + w / 2, y + h); };
    const s = sahip.aday || 0, sira = [s, ...adaylar.keys()].filter((v, i, a) => v < adaylar.length && a.indexOf(v) === i);
    for (const L of bas ? [dolu.concat(bas), dolu] : [dolu]) for (const i of sira) if (dene(i, L)) { sahip.aday = i; return adaylar[i]; } return null;
  }

  // Yer işareti. Nokta görünüyorsa üstünde durur ve true döner; görünmüyorsa (ekran dışı, saatin ya da tuşların altı) false döner.
  // o: {ikon | yuz, tur: 'is'|'firsat'|'tehlike'|'sade'|'dolum', h, dx, prog, not, a, buyuk}
  function gorunur(s) { const K = O.kenar, T = O.kume; return s.x > K.l - 8 && s.x < O.W - K.r + 8 && s.y > (abs(s.x - O.W / 2) < O.orta.w ? O.orta.t : K.t - 14) + 4 && s.y < O.H - K.b + 14 && !(s.x > T.x - 14 && s.x < T.x + T.w + 14 && s.y > T.y - 14); }
  function isaret(p, o) {
    const s = O.ekran(p.x, p.y, o.h ?? 96); if (!gorunur(s)) return false; if (o.a === 0) return true;
    let x = s.x + (o.dx || 0), y = s.y; if (cak(dolu, x - 17, y - 17, x + 17, y + 17)) { y -= 38; if (cak(dolu, x - 17, y - 17, x + 17, y + 17)) return true; }
    const e = al('im'), r = o.buyuk ? 20 : 17; doldur(e, o); sinif(e, 'dis', false); sinif(e, 'u-iri', o.buyuk); yaz(e, 'not', o.not || '', v => { e.q('.u-not').textContent = v; });
    tut(x - r, y - r, x + r, y + r + (o.not ? 24 : 0)); koy(e, x, y, (o.a ?? 1) * (o.prog > 0 || !cak(baslar, x - 12, y - 12, x + 12, y + 12) ? 1 : .5)); return true;
  }
  function doldur(e, o) {
    yaz(e, 'tur', o.tur || 'is', v => { e.d.dataset.tur = v; }); yaz(e, 'renk', o.yuz ? o.renk : '', v => { e.d.style.setProperty('--ok', v || 'var(--yazi)'); });
    yaz(e, 'ikon', o.yuz || o.ikon, () => { const n = e.q('.sim'); if (!o.yuz) { n.innerHTML = Simge.svg(o.ikon); return; } const r = new Image(); r.alt = ''; r.onerror = () => { r.onerror = null; r.src = o.yedek; }; r.src = o.yuz; n.replaceChildren(r); });
    const pr = o.prog > 0 ? round(min(1, o.prog) * 50) * 2 : 0; sinif(e, 'dolar', pr > 0); yaz(e, 'pr', pr, v => { e.q('.d').style.strokeDashoffset = 100 - v; });
  }
  // Ekran dışındaki iş ya da kişi: kenarda simge ve ok. Kişininki kendi rengindedir.
  function kenarda(p, o) {
    const g = O.ekran(p.x, p.y, 40), K = O.kenar, T = O.kume, sag = T.x > O.W / 2; let x = kis(g.x, K.l, O.W - K.r), y = kis(g.y, abs(x - O.W / 2) < O.orta.w ? O.orta.t + 18 : K.t, O.H - K.b);
    if (x > T.x - 20 && x < T.x + T.w + 20 && y > T.y - 20) { if (g.y > O.H - K.b && !(g.x > O.W || g.x < 0)) x = sag ? T.x - 20 : T.x + T.w + 20; else y = T.y - 20; }
    const dik = y === K.t || y === O.H - K.b || y === O.orta.t + 18, A = [0, 42, -42, 84, -84, 126, -126].map(d => dik ? [x + d, y - 19] : [x, y + d - 19]), q = yerlestir(o.sahip || p, A, 38, 38); if (!q) return false; [x, y] = [q[0], q[1] + 19];
    const e = al('im'); doldur(e, { ...o, prog: 0 }); sinif(e, 'dis', Math.hypot(g.x - x, g.y - y) > 48); // dibindeyse oka gerek yok
     sinif(e, 'u-iri', false); yaz(e, 'not', '', v => { e.q('.u-not').textContent = v; });
    yaz(e, 'aci', round(Math.atan2(g.y - y, g.x - x) * 20) / 20, v => { e.q('.ok').style.transform = `rotate(${v}rad) translateX(23px)`; }); tut(x - 19, y - 19, x + 19, y + 19); koy(e, x, y); return true;
  }

  // Karanlıkta görünmeyen çocuğun hiçbir işareti doktora gösterilmez
  const sakli = k => O.rol === 'doc' && k.gizli;
  // Karakterin şu anki yeri: yatıyorsa yatağının ortası
  const yer = k => k.calm > 0 && !(k.zip > 0) && k.i != null ? YATAK[k.i] : k, basi = k => k.calm > 0 && k.i != null ? 46 : k.hid > 0 ? 52 : k.id === 'doc' ? 108 : 99;

  function isaretler(S) { // dışarıda kalanları [önem, nokta, görünüş] olarak döndürür
    const d = S.doc, doc = O.rol === 'doc', ben = doc ? d : S.kids[S.mi], dis = [], uz = p => dist(p, ben), Y = O.yakin; // Y: tuşu şu an çıkmış olan iş
    const ekle = (p, ikon, tur, onem, ek) => { const o = { ikon, tur, ...ek }; if (!isaret(p, o)) dis.push([onem - uz(p) / 400, p, o]); };
    if (doc) {
      const mesgul = d.pick || d.ch;
      if (S.med.on && !mesgul) for (const k of S.kids) if ((k.med === 2 || k.med === 1 && d.tray) && !k.held && !(k.hid > 0) && !k.gizli) ekle(yer(k), 'ilac', k.med === 2 ? 'tehlike' : 'is', k.med === 2 ? 7 : 4, { h: basi(k) + 26, prog: k.med === 2 ? k.cheek / 6 : 0, sahip: k });
      if (S.med.on && !d.tray && !mesgul) ekle(CAB, 'ilac', 'is', 5, { a: Y === 'cab' ? 0 : 1 });
      if (S.phone.ring > 0 && !mesgul) ekle(PHONE, 'telefon', 'is', 3, { a: Y === 'ph' ? 0 : 1 });
      for (const s of S.spots) if (s.on && !mesgul) { const z = zincirde(S, s); ekle(s, s.id, z ? 'tehlike' : 'is', z ? 8 : s.two ? 4 : 2, { a: Y === 'fix' + s.id ? 0 : 1, prog: z, not: z ? 'x' + S.zincir.n : '' }); } // zincirin son halkası önce
      if (S.tea.ready && !mesgul) ekle(TEA, 'cay', d.nerve > 55 ? 'is' : 'sade', d.nerve > 55 ? 3 : 0, { a: Y === 'tea' ? 0 : 1 });
      if (d.actT > 0) isaret(d, { h: BOY + 34, dx: 34, prog: d.actT / (d.actDur || 1), tur: 'dolum', ikon: 'tamam' });
      if (!mesgul) { // en yakın uyanık çocuk
        let k = null, bd = 1e9; for (const q of S.kids) { const e = uz(q); if (!(q.calm > 0) && !(q.hid > 0) && !q.held && !q.gizli && q.med !== 1 && q.med !== 2 && e < bd) { bd = e; k = q; } }
        if (k) { const s = O.ekran(k.x, k.y, basi(k) + 8); if (gorunur({ x: s.x, y: s.y + 8 })) hedef = k; else if (s.x < O.kenar.l || s.x > O.W - O.kenar.r || s.y < 0 || s.y > O.H) dis.push([6, k, yuz(k.i, 'mutlu')]); }
      }
    } else if (ben) {
      const bos = !(ben.calm > 0) && !ben.held; let en = null, bd = 1e9;
      if (bos) for (const s of S.spots) { if (s.on || s.cd > 0 && !(s.prog > 0)) continue; const e = uz(s), pr = s.prog > 0, o = { ikon: s.id, tur: 'firsat', prog: s.prog, dx: pr ? 40 : 0, not: s.two && pr && s.who < 2 ? '1 kişi daha' : s.two && e < 150 ? '2 kişi' : '', buyuk: e < 130 && !pr, a: pr ? 1 : Y === s.id ? 0 : e < 420 ? 1 : .6 }, g = isaret(s, o); if (!s.two && e < bd) { bd = e; en = g || Y === s.id ? null : [1, s, { ikon: s.id, tur: 'firsat' }]; } }
      for (const s of S.spots) { const z = s.on && zincirde(S, s); if (z) isaret(s, { ikon: s.id, tur: 'dolum', prog: z, not: 'x' + S.zincir.n }); }
      if (en) dis.push(en); // yalnız en yakın iş dışarıdaysa
      const uzakta = p => { const s = O.ekran(p.x, p.y, 40); return s.x < 0 || s.x > O.W || s.y < 0 || s.y > O.H; };
      if (bos && uz(d) < 520 && !d.pick && !d.ch && uzakta(d)) dis.push([9, d, { ...yuz(5, d.rage > 0 ? 'kizgin' : 'mutlu'), tur: 'tehlike' }]);
      for (const k of S.kids) if (k !== ben && k.held && k.human && uzakta(k)) dis.push([5, k, yuz(k.i, 'saskin')]);
    }
    for (const k of S.kids) if (k.held && k.wrig > .03 && !S.doc.ch) isaret(k, { h: BOY + 44, prog: k.wrig, ikon: 'cirpin', tur: 'dolum' });
    if (d.ch) isaret(d, { h: BOY + 48, prog: d.ch.t / (d.ch.dur || 1), ikon: TOOLS[d.ch.tool], tur: 'dolum' });
    return dis;
  }
  const zincirde = (S, s) => S.zincir && S.zincir.n > 1 && S.zincir.son === s ? S.zincir.t / (NobetSim.ZINCIR || 7) : 0;
  let hedef = null;
  // Küçük üçgen: doktorda en yakın çocuğun, çocukta kendi başının üstünde
  function ucgen(k, buyuk) { if (balon.some(b => b.o === k && b.gor)) return; const p = yer(k), s = O.ekran(p.x, p.y, basi(k) + 8); if (cak(dolu, s.x - 9, s.y - 16, s.x + 9, s.y)) return; const e = al('sen'); sinif(e, 'hedef', buyuk); koy(e, s.x, s.y); }

  function adlar(S) {
    const doc = O.rol === 'doc', ben = doc ? S.doc : S.kids[S.mi];
    const etiket = (k, ad, renk, own) => {
      const e = al('ad', k.id === 'doc' ? 0 : S.kids.indexOf(k) + 1), p = yer(k), s = O.ekran(p.x, p.y, 0); yaz(e, 'ad', ad, v => { e.q('span').textContent = v; e.w = 0; }); yaz(e, 'renk', renk, v => { e.d.style.setProperty('--r', v); }); sinif(e, 'u-ben', own);
      const q = olc(e, e.q('span')) && s.x > -10 && s.x < O.W + 10 && s.y > 40 ? yerlestir(e, [[s.x, s.y + 4], [s.x, s.y + 24]], e.w, e.h) : null; if (!q) return gizle(e); tut(q[0] - e.w / 2, q[1], q[0] + e.w / 2, q[1] + e.h); koy(e, q[0], q[1] + e.h / 2);
    };
    if (ben && O.gecen < 7) etiket(ben, 'Sen', '#fff', true);
    for (const k of S.kids) if (k !== ben && k.human && k.name && !(k.hid > 0 && doc) && !sakli(k)) etiket(k, k.name, RENK[k.i], false);
    if (!doc && S.doc.human && S.doc.name) etiket(S.doc, S.doc.name, '#fff', false);
  }

  function balonlar(dt) {
    for (const b of [...balon].sort((x, y) => y.onem - x.onem)) {
      b.life -= dt; b.yas += dt; b.gor = false; if (b.life <= 0 || !b.o || sakli(b.o)) continue; const e = al('balon', b.yer), p = b.o.id ? yer(b.o) : b.o, s = O.ekran(p.x, p.y, b.o.id ? basi(b.o) + 6 : 105);
      yaz(e, 'no', b.no, () => { e.q('span').textContent = b.text; e.d.classList.toggle('bagir', b.text.length > 3 && b.text === b.text.toLocaleUpperCase('tr')); e.w = 0; });
      const var_ = olc(e, e.d), w = e.w, h = e.h + 6; if (!var_ || (s.x < -10 || s.x > O.W + 10 || s.y < 0 || s.y > O.H + 40) && b.onem < 2) { gizle(e); continue; }
      const x = kis(s.x, w / 2 + 6, O.W - w / 2 - 6), y = kis(s.y - h, 6, O.H - h - 14), sag = w / 2 + 26, A = [[x, y], [x, y - h - 2], [x + sag, y + 12], [x - sag, y + 12], [x, y - 38], [x + sag, y - 26], [x - sag, y - 26], [x, y + BOY * O.W / 985 + 44]];
      const q = yerlestir(b, A, w, h, baslar.filter(r => r.o !== b.o)); if (!q) { gizle(e); continue; }
      b.gor = true; tut(q[0] - w / 2, q[1], q[0] + w / 2, q[1] + h); const alt = q[1] > s.y; sinif(e, 'alt', alt); yaz(e, 'uc', round(kis(s.x - q[0], -w / 2 + 14, w / 2 - 14)), v => { e.q('i').style.transform = `translateX(${v}px)`; }); koy(e, q[0] - w / 2, q[1], min(1, b.life * 6, b.yas * 9));
    }
    balon = balon.filter(b => b.life > 0);
  }

  function yazilar(dt) {
    for (const y of yazi) {
      y.life -= dt; if (y.life <= 0) continue; const e = al('yazi', y.yer); yaz(e, 'no', y.no, () => { const b = e.q('b'); b.textContent = y.text; e.d.dataset.tur = y.tur; e.w = 0; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; });
      const s = O.ekran(y.x, y.y, y.h), q = olc(e, e.q('b')) && yerlestir(y, [0, 26, -28, 52].map(d => [kis(s.x, e.w / 2 + 6, O.W - e.w / 2 - 6), s.y + d - 15]), e.w, 30); if (!q) { gizle(e); continue; } tut(q[0] - e.w / 2, q[1], q[0] + e.w / 2, q[1] + 30); koy(e, q[0], q[1] + 15, min(1, y.life * 5));
    }
    yazi = yazi.filter(y => y.life > 0);
  }

  return {
    kur(el) { kok = el; },
    // onem 0: boş laf (ekran sakinse), 1: olay, 2: oyuncunun sözü
    soyle(o, text, life = 1.7, onem = 1) { const v = balon.filter(b => b.o !== o); if (onem === 0 && (v.length > 1 || v.length !== balon.length)) return; balon = v; if (balon.length > 2) balon.splice(max(0, balon.findIndex(b => b.onem < 2)), 1); balon.push({ o, text, life, onem, yas: 0, no: ++no, yer: bosYer(balon, 3) }); },
    yazi(text, x, y, h = BOY, tur = 'pat') { if (yazi.length > 5) yazi.shift(); yazi.push({ text, x, y, h, tur, life: /puan|kotu|olumlu|sizinti/.test(tur) ? 1.1 : .8, no: ++no, yer: bosYer(yazi, 6) }); },
    // o: {dt, rol, ekran, W, H, kenar:{l,r,t,b}, orta:{w,t}, kume:{x,y,w,h}, engel:[[sol,üst,sağ,alt]], yakin, gecen}
    kare(S, o) {
      if (!kok) return; O = o; kareNo++; for (const t in havuz) havuz[t].n = 0;
      if (o.rol) {
        dolu = o.engel.slice(); hedef = null; const r = 24 * o.W / 985 + 4; baslar = [S.doc, ...S.kids].filter(k => !(k.hid > 0) && !sakli(k)).map(k => { const p = yer(k), s = o.ekran(p.x, p.y, k.calm > 0 ? 40 : 58); return Object.assign([s.x - r, s.y - r, s.x + r, s.y + r], { o: k }); });
        const dis = isaretler(S); yazilar(o.dt); balonlar(o.dt); if (hedef) ucgen(hedef, true); const ben = S.kids[S.mi]; if (o.rol === 'kid' && ben && !ben.held) ucgen(ben, false); adlar(S);
        dis.sort((a, b) => b[0] - a[0]); let n = 0; for (const [, p, q] of dis) { if (n > 2) break; if (q.a !== 0 && kenarda(p, q)) n++; } // kenarda en çok üç ok: önemli ve yakın olan
      }
      for (const t in havuz) for (const e of havuz[t]) if (e.kare !== kareNo) gizle(e);
    },
    sil() { balon = []; yazi = []; for (const t in havuz) for (const e of havuz[t]) gizle(e); },
    get balon() { return balon; },
  };
})();
window.Ust = Ust;
