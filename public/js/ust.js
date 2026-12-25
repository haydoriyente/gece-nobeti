// Sahnenin üstündeki yazı katmanı: balon, ad, "sen" işareti, yer işaretleri, ekran dışı okları, PAT yazıları.
// Dünyayı sahne.js çizer; burası yalnız HTML öğesi taşır. Konumlar css piksel, sahne css ile dönmüş olabilir.
const Ust = (() => {
  const { FURN, PHONE, CAB, TEA, TOOLS, dist } = NobetSim, BOY = 75;
  const RENK = ['#ff8a24', '#ff9cc8', '#86e04a', '#25d3e6', '#ffd22e'], YATAK = FURN.filter(f => f.k === 'bed').map(f => ({ x: f.x + f.w / 2, y: f.y + f.h * .55 }));
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const yuz = (av, hal) => ({ yuz: Simge.kar(av, hal), yedek: Simge.yedek(av, hal), renk: RENK[av] || '#fff' });
  let kok = null, O = null, balon = [], yazi = [], kareNo = 0;
  const havuz = {};
  const SABLON = {
    im: '<i class="ok"></i><div class="ic"><svg class="halka" viewBox="0 0 44 44"><circle class="z" cx="22" cy="22" r="19"/><circle class="d" cx="22" cy="22" r="19" pathLength="100"/></svg><span class="sim"></span></div><b class="not"></b>',
    ad: '<span></span>', sen: '', balon: '<span></span><i></i>', yazi: '<b></b>',
  };
  // Öğeler havuzdan gelir: maç sırasında DOM büyümez, yalnız değişen özellik yazılır
  function al(tur, no) {
    const h = havuz[tur] ||= Object.assign([], { n: 0 }), i = no ?? h.n++;
    while (!h[i]) { const d = document.createElement('div'), e = { d, v: {}, q: s => e['_' + s] ||= d.querySelector(s) }; d.className = 'u-' + tur; d.innerHTML = SABLON[tur]; kok.append(d); h.push(e); }
    h[i].kare = kareNo; return h[i];
  }
  const bosYer = (L, n) => { for (let i = 0; i < n; i++) if (!L.some(b => b.yer === i)) return i; return 0; };
  const yaz = (e, k, v, fn) => { if (e.v[k] !== v) { e.v[k] = v; fn(v); } };
  const koy = (e, x, y, a = 1) => { yaz(e, 'gor', true, () => { e.d.style.visibility = 'visible'; }); yaz(e, 't', `translate3d(${Math.round(x * 2) / 2}px,${Math.round(y * 2) / 2}px,0)`, v => { e.d.style.transform = v; }); yaz(e, 'a', Math.round(a * 20) / 20, v => { e.d.style.opacity = v; }); };
  const gizle = e => yaz(e, 'gor', false, () => { e.d.style.visibility = 'hidden'; });
  const sinif = (e, ad, v) => yaz(e, 's' + ad, !!v, () => e.d.classList.toggle(ad, !!v));

  // Yer işareti. Nokta ekrandaysa üstünde durur; dışındaysa (kenar: true) ekranın kenarında okla gösterir.
  // o: {ikon | yuz, tur: 'is'|'firsat'|'tehlike'|'hedef'|'sade', h, dx, prog, not, kenar, a, buyuk}
  function isaret(p, o) {
    const s = O.ekran(p.x, p.y, o.h ?? 96), K = O.kenar, orta = Math.abs(s.x - O.W / 2) < O.orta.w, ic = s.x > K.l - 8 && s.x < O.W - K.r + 8 && s.y > (orta ? O.orta.t - 8 : K.t - 14) && s.y < O.H - K.b + 14;
    if (!ic && !o.kenar) return false; // saatin altında kalan da dışarıda sayılır
    const e = al('im'); let x = s.x + (ic ? o.dx || 0 : 0), y = s.y, aci = null;
    if (!ic) {
      const g = O.ekran(p.x, p.y, 40); x = kis(g.x, K.l, O.W - K.r); y = kis(g.y, Math.abs(x - O.W / 2) < O.orta.w ? O.orta.t : K.t, O.H - K.b); // üst ortada saat ve ileti var
      const T = O.kume; if (T && x > T.x && x < T.x + T.w && y > T.y) { if (Math.abs(g.y - O.H) < Math.abs(g.x - (T.x > O.W / 2 ? O.W : 0)) || g.x > T.x && g.x < T.x + T.w) x = T.x > O.W / 2 ? T.x : T.x + T.w; else y = T.y; } // tuşların altında kalmasın
      aci = Math.atan2(g.y - y, g.x - x);
    }
    yaz(e, 'tur', o.tur || 'is', v => { e.d.dataset.tur = v; }); sinif(e, 'dis', !ic); sinif(e, 'buyuk', o.buyuk && ic);
    yaz(e, 'ikon', (o.yuz ? '@' + o.yuz : '') + '|' + (o.ikon || '') + '|' + (o.renk || ''), () => { const n = e.q('.sim'); if (o.yuz) { n.innerHTML = ''; const r = new Image(); r.alt = ''; r.src = o.yuz; r.onerror = () => { r.onerror = null; if (o.yedek) r.src = o.yedek; else { r.remove(); n.style.background = o.renk || ''; } }; n.append(r); } else { n.innerHTML = o.ikon ? Simge.svg(o.ikon) : ''; } n.style.background = o.yuz ? '' : o.renk || ''; });
    const pr = o.prog > 0 ? Math.round(Math.min(1, o.prog) * 50) * 2 : 0; sinif(e, 'dolar', pr > 0); yaz(e, 'pr', pr, v => { e.q('.d').style.strokeDashoffset = 100 - v; });
    yaz(e, 'not', ic && o.not || '', v => { e.q('.not').textContent = v; });
    if (aci != null) yaz(e, 'aci', Math.round(aci * 20) / 20, v => { e.q('.ok').style.transform = `rotate(${v}rad) translateX(23px)`; });
    koy(e, x, y, o.a ?? 1); return ic;
  }

  // Karakterin şu anki yeri: yatıyorsa yatağının ortası
  const yer = k => k.calm > 0 && !(k.zip > 0) && k.i != null ? YATAK[k.i] : k, basi = k => k.calm > 0 && k.i != null ? 46 : k.hid > 0 ? 52 : k.id === 'doc' ? 108 : 99;

  function isaretler(S) {
    const d = S.doc, doc = O.rol === 'doc', ben = doc ? d : S.kids[S.mi], dis = [], uz = p => dist(p, ben), yakin = O.yakin; // yakin: tuşu şu an çıkmış olan iş
    const ekle = (p, ikon, tur, onem, ek) => { const o = { ikon, tur, ...ek }; if (!isaret(p, o)) dis.push([onem - uz(p) / 400, p, o]); };
    if (doc) {
      const mesgul = d.pick || d.ch;
      for (const s of S.spots) if (s.on && !mesgul) ekle(s, s.id, 'is', s.two ? 4 : 2, { a: yakin === 'fix' + s.id ? 0 : 1 });
      if (S.phone.ring > 0) ekle(PHONE, 'telefon', 'is', 3, { a: yakin === 'ph' ? 0 : 1 });
      if (S.med.on && !d.tray) ekle(CAB, 'ilac', 'is', 5, { a: yakin === 'cab' ? 0 : 1 });
      if (S.tea.ready) ekle(TEA, 'cay', d.nerve > 55 ? 'is' : 'sade', d.nerve > 55 ? 3 : 0, { a: yakin === 'tea' ? 0 : 1 });
      if (S.med.on) for (const k of S.kids) if ((k.med === 2 || k.med === 1 && d.tray) && !k.held && !(k.hid > 0)) ekle(yer(k), 'ilac', k.med === 2 ? 'tehlike' : 'is', k.med === 2 ? 7 : 4, { h: basi(k) + 26, prog: k.med === 2 ? k.cheek / 6 : 0 });
      // en yakın uyanık çocuk
      if (!mesgul) { let k = null, bd = 1e9; for (const q of S.kids) { const e = uz(q); if (!(q.calm > 0) && !(q.hid > 0) && !q.held && q.med !== 1 && q.med !== 2 && e < bd) { bd = e; k = q; } }
        if (k) { const s = O.ekran(k.x, k.y, basi(k) + 10), K = O.kenar; if (s.x > K.l && s.x < O.W - K.r && s.y > 20 && s.y < O.H - 10) { if (!balon.some(b => b.o === k)) { const e = al('sen'); sinif(e, 'hedef', true); koy(e, s.x, s.y); } } else dis.push([6, k, { ...yuz(k.i, 'mutlu'), tur: 'hedef' }]); } }
      if (d.actT > 0) isaret(d, { h: BOY + 34, dx: 34, prog: d.actT / (d.actDur || 1), tur: 'dolum', ikon: 'tamam' });
    } else if (ben) {
      const bos = !(ben.calm > 0) && !ben.held; let en = null, bd = 1e9;
      if (bos) for (const s of S.spots) { if (s.on || s.cd > 0 && !(s.prog > 0)) continue; const e = uz(s), o = { ikon: s.id, tur: 'firsat', prog: s.prog, dx: s.prog > 0 ? 40 : 0, not: s.two && s.prog > 0 && s.who < 2 ? '1 kişi daha' : s.two && e < 150 ? '2 kişi' : '', buyuk: e < 130 && !(s.prog > 0), a: s.prog > 0 ? 1 : yakin === s.id ? 0 : e < 420 ? 1 : .6 }; if (!isaret(s, o) && !s.two && e < bd) { bd = e; en = [s, o]; } else if (!s.two && e < bd) { bd = e; en = null; } }
      if (en) dis.push([1, en[0], { ...en[1], a: 1 }]); // yalnız en yakın iş dışarıdaysa
      if (bos && uz(d) < 520 && !d.pick && !d.ch) dis.push([9, d, { ...yuz(5, d.rage > 0 ? 'kizgin' : 'mutlu'), tur: 'tehlike', gor: 1 }]);
      for (const k of S.kids) if (k !== ben && k.held && k.human) dis.push([5, k, { ...yuz(k.i, 'saskin'), tur: 'hedef', gor: 1 }]);
    }
    for (const k of S.kids) if (k.held && k.wrig > .03) isaret(k, { h: BOY + 40, prog: k.wrig, ikon: 'cirpin', tur: 'dolum' });
    if (d.ch) isaret(d, { h: BOY + 44, prog: d.ch.t / (d.ch.dur || 1), ikon: TOOLS[d.ch.tool], tur: 'dolum' });
    // Kenarda en çok üç ok: önemli ve yakın olan kalır
    dis.sort((a, b) => b[0] - a[0]); let n = 0; for (const [, p, o] of dis) { if (n > 2) break; if (o.a === 0) continue; if (o.gor) { const s = O.ekran(p.x, p.y, 40); if (s.x > 0 && s.x < O.W && s.y > 0 && s.y < O.H) continue; } isaret(p, { ...o, h: 40, kenar: true, dx: 0, not: '' }); n++; }
  }

  function adlar(S) {
    const doc = O.rol === 'doc', ben = doc ? S.doc : S.kids[S.mi], ilk = O.gecen < 7;
    const etiket = (k, ad, renk, own) => { const p = yer(k), s = O.ekran(p.x, p.y, 0); if (s.x < -30 || s.x > O.W + 30 || s.y < 30 || s.y > O.H + 10) return; const e = al('ad'); yaz(e, 'ad', ad, v => { e.q('span').textContent = v; }); yaz(e, 'renk', renk, v => { e.d.style.setProperty('--r', v); }); sinif(e, 'ben', own); koy(e, kis(s.x, 34, O.W - 34), Math.min(s.y + 13, O.H - 12)); };
    for (const k of S.kids) if (k !== ben && k.human && k.name && !(k.hid > 0 && doc)) etiket(k, k.name, RENK[k.i], false);
    if (!doc && S.doc.human && S.doc.name) etiket(S.doc, S.doc.name, '#fff', false);
    if (ben && ilk) etiket(ben, 'Sen', doc ? '#fff' : RENK[ben.i], true);
    if (ben && !doc && !balon.some(b => b.o === ben) && !(ben.held)) { const p = yer(ben), s = O.ekran(p.x, p.y, basi(ben) + 6), e = al('sen'); sinif(e, 'hedef', false); koy(e, s.x, s.y); }
  }

  function balonlar(dt) {
    const B = []; for (const b of balon) {
      b.life -= dt; if (b.life <= 0 || !b.o) continue; const e = al('balon', b.yer), p = b.o.id ? yer(b.o) : b.o, s = O.ekran(p.x, p.y, b.o.id ? basi(b.o) + 8 : BOY + 30);
      yaz(e, 'no', b.no, () => { e.q('span').textContent = b.text; e.w = e.d.offsetWidth; e.h = e.d.offsetHeight; e.d.classList.remove('gel'); void e.d.offsetWidth; e.d.classList.add('gel'); });
      sinif(e, 'bagir', b.text.length > 3 && b.text === b.text.toLocaleUpperCase('tr'));
      const dis = s.x < -10 || s.x > O.W + 10 || s.y < 0 || s.y > O.H + 40; if (dis && !(b.onem > 1)) { gizle(e); continue; }
      const x = kis(s.x, O.kenar.l + e.w / 2 - 12, O.W - O.kenar.r - e.w / 2 + 12); let y = kis(s.y, (Math.abs(x - O.W / 2) < O.orta.w + e.w / 2 ? O.orta.t - 12 : 24) + e.h, O.H - 14);
      for (const o of B) if (Math.abs(o.x - x) < (o.w + e.w) / 2 + 4 && Math.abs(o.y - y) < e.h + 2) y = o.y - o.h - 4 > 60 + e.h ? o.y - o.h - 4 : o.y + e.h + 6;
      B.push({ x, y, w: e.w, h: e.h }); yaz(e, 'uc', Math.round(kis(s.x - x, -e.w / 2 + 14, e.w / 2 - 14)), v => { e.q('i').style.transform = `translateX(${v}px)`; }); koy(e, x - e.w / 2, y - e.h - 6, Math.min(1, b.life * 6));
    }
    balon = balon.filter(b => b.life > 0);
  }

  function yazilar(dt) {
    for (const y of yazi) { y.life -= dt; if (y.life <= 0) continue; const e = al('yazi', y.yer); yaz(e, 'no', y.no, () => { const b = e.q('b'); b.textContent = y.text; e.d.dataset.tur = y.tur; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; }); const s = O.ekran(y.x, y.y, y.h); koy(e, kis(s.x, 60, O.W - 60), kis(s.y, 64, O.H - 20), Math.min(1, y.life * 5)); }
    yazi = yazi.filter(y => y.life > 0);
  }

  let no = 0;
  return {
    kur(el) { kok = el; },
    // onem 0: boş laf (ekran sakinse), 1: olay, 2: oyuncunun sözü
    soyle(o, text, life = 1.7, onem = 1) { const v = balon.filter(b => b.o !== o); if (onem === 0 && (v.length > 1 || v.length !== balon.length)) return; balon = v; if (balon.length > 2) balon.splice(Math.max(0, balon.findIndex(b => b.onem < 2)), 1); balon.push({ o, text, life, onem, no: ++no, yer: bosYer(balon, 3) }); },
    yazi(text, x, y, h = BOY, tur = 'pat') { if (yazi.length > 5) yazi.shift(); yazi.push({ text, x, y, h, tur, life: tur === 'puan' ? 1 : .8, no: ++no, yer: bosYer(yazi, 6) }); },
    // o: {dt, rol, ekran, W, H, kenar:{l,r,t,b}, orta:{w,t}, kume, yakin, gecen}
    kare(S, o) { if (!kok) return; O = o; kareNo++; for (const t in havuz) havuz[t].n = 0; if (o.rol) { isaretler(S); adlar(S); balonlar(o.dt); yazilar(o.dt); } for (const t in havuz) for (const e of havuz[t]) if (e.kare !== kareNo) gizle(e); },
    sil() { balon = []; yazi = []; for (const t in havuz) for (const e of havuz[t]) gizle(e); },
    get balon() { return balon; },
  };
})();
window.Ust = Ust;
