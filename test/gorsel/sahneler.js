// Temsili sahneler: gerçek Sim durumunun elle kurulmuş hâlleri. okunur.py ve cek.py kullanır.
(function () {
  const { Sim } = NobetSim;
  const kur = (n = 4) => { const S = new Sim(2, null, 7, { online: true, doc: { human: true, name: 'D' }, kids: [0, 1, 2, 3, 4].slice(0, n).map(ch => ({ ch, human: true, name: 'k' + ch })) }); S.t = 20; S.kids.forEach(k => { k.grace = 0; k.throwCd = 1; }); return S; };
  const k = (S, i, x, y, a = 90, o = {}) => { const q = S.kids[i], r = a * Math.PI / 180; Object.assign(q, { x, y, fx: Math.cos(r), fy: Math.sin(r), v: 0 }, o); return q; }; // a: 0 sağ, 90 aşağı (bize)
  const d = (S, x, y, a = 90, o = {}) => { const r = a * Math.PI / 180; Object.assign(S.doc, { x, y, fx: Math.cos(r), fy: Math.sin(r), v: 0 }, o); };
  const ac = (S, ...L) => { for (const id of L) S.spots.find(s => s.id === id).on = true; };
  const yuru = L => (S, dt) => { for (const [o, vx, vy] of L(S)) { o.x += vx * dt; o.y += vy * dt; o.v = 1; } }; // koşu canlandırmasını ısıtmak için
  // her biri: { S, izle, role, adim?, sure }
  const T = {
    sakin() { const S = kur(5); d(S, 620, 290, 60); k(S, 0, 730, 415, 100); k(S, 1, 470, 300, 60); k(S, 2, 930, 310, 110); k(S, 3, 560, 420, 40); k(S, 4, 0, 0, 90, { calm: 5, x: 189, y: 570 }); S.kids[4].i = 4; return { S, izle: S.doc, role: 'doc' }; },
    kosu() { const S = kur(4); d(S, 540, 420, 0); k(S, 0, 700, 400, 0); k(S, 1, 640, 330, -90); k(S, 2, 860, 430, 20); k(S, 3, 420, 400, 180); return { S, izle: S.doc, role: 'doc', sure: .9, adim: yuru(S => [[S.doc, 226, 0], [S.kids[0], 200, 20], [S.kids[1], 0, -150], [S.kids[2], 180, 40], [S.kids[3], -200, 10]]) }; },
    yogun() { const S = kur(4); d(S, 700, 430, 40); k(S, 0, 830, 560, 60); k(S, 1, 640, 540, 90, { cry: 3 }); k(S, 2, 1000, 520, 90); k(S, 3, 560, 420, 0); ac(S, 'tv', 'kasik', 'kale'); return { S, izle: S.doc, role: 'doc' }; },
    kizgin() { const S = kur(4); d(S, 700, 420, 0, { rage: 4, rageMax: 6 }); k(S, 0, 850, 410, 180); k(S, 1, 640, 560, 70); k(S, 2, 960, 440, 200); k(S, 3, 480, 420, 0); ac(S, 'tv'); return { S, izle: S.doc, role: 'kid' }; },
    tuzak() { const S = kur(4); d(S, 480, 420, 0); k(S, 0, 860, 420, 170); k(S, 1, 330, 440, 0); k(S, 2, 760, 390, 180); k(S, 3, 960, 440, 180); S.traps = [{ id: 1, kind: 'araba', x: 600, y: 405, by: 'k0', arm: 0 }, { id: 2, kind: 'sabun', x: 690, y: 440, by: 'k1', arm: 0 }, { id: 3, kind: 'ordek', x: 550, y: 450, by: 'k2', arm: 0 }]; S.shots = [{ id: 9, x: 660, y: 390, r: 2, kind: 1 }, { id: 10, x: 800, y: 440, r: 4, kind: 0 }, { id: 11, x: 420, y: 390, r: 1, kind: 2 }]; return { S, izle: S.doc, role: 'doc' }; },
    ilac() { const S = kur(4); S.med = { on: true, left: 20, idx: 1 }; d(S, 500, 260, 60, { tray: true }); k(S, 0, 590, 290, 180, { med: 1 }); k(S, 1, 720, 300, 180, { med: 2, cheek: 4 }); k(S, 2, 430, 320, 60, { med: 1 }); k(S, 3, 660, 420, 220, { med: 1 }); S.tea.ready = true; S.phone.ring = 8; return { S, izle: S.doc, role: 'doc' }; },
    karanlik() { const S = kur(4); S.dark = 1; d(S, 560, 420, 0); k(S, 0, 730, 405, 180); k(S, 1, 640, 560, 90); k(S, 2, 900, 430, 180); k(S, 3, 480, 300, 60); return { S, izle: S.doc, role: 'doc' }; },
    safak() { const S = kur(4); Object.defineProperty(S, 'perde', { value: 3 }); S.t = S.cfg.dur - 8; d(S, 620, 290, 160); k(S, 0, 330, 260, 200); k(S, 1, 200, 300, 60, { calm: 0 }); k(S, 2, 930, 310, 110); k(S, 3, 480, 420, 180, { hizT: 1 }); return { S, izle: { x: 420, y: 250 }, role: 'doc', sure: 5 }; },
    karanlik2() { const q = T.karanlik(); const S = q.S; S.kids.forEach(k => { k.gizli = !S.isikta(k); }); return q; }, // doktorun gördüğü: gizli çocuk çizilmez
    karanlik3() { const q = T.karanlik(); const S = q.S; d(S, 620, 300, 90); k(S, 0, 600, 420, -90); k(S, 1, 690, 560, 240); return q; }, // aşağı bakarken
    yataklar() { const S = kur(5); d(S, 230, 300, 200); [0, 1, 3, 4].forEach(i => { const h = NobetSim.HOMES[i]; k(S, i, h.x, h.y, 90, { calm: 5 }); }); k(S, 2, 330, 420, 180); ac(S, 'zil', 'sebil', 'yatak'); return { S, izle: { x: 200, y: 400 }, role: 'doc' }; },
    oyunodasi() { const S = kur(4); d(S, 960, 420, -60); k(S, 0, 1080, 300, 90); k(S, 1, 1000, 310, 90, { hid: 5 }); k(S, 2, 900, 190, -90, { actT: 1 }); k(S, 3, 1160, 250, -90); ac(S, 'duvar', 'oyuncak'); return { S, izle: { x: 1100, y: 300 }, role: 'kid' }; },
    durum1() { const S = kur(5); d(S, 200, 425, 0); S.doc.pick = { k: S.kids[0], opts: [0, 1, 2], bad: [], t: 1 }; k(S, 0, 230, 425, 180, { held: 1, wrig: .4 }); k(S, 1, 420, 425, 90, { cry: 3 }); k(S, 2, 540, 425, 90, { stun: 1 }); k(S, 3, 660, 425, 0, { slipT: .5, sx: 1, sy: 0 }); k(S, 4, 780, 425, 90, { tired: 1 }); return { S, izle: { x: 500, y: 420 }, role: null }; },
    durum2() { const S = kur(5); d(S, 180, 425, 0, { lungeT: .2 }); k(S, 0, 330, 425, 0, { dashT: .3 }); k(S, 1, 470, 425, 90, { hid: 5 }); k(S, 2, 600, 425, 0, { dodgeT: .2 }); k(S, 3, 740, 425, 90, { throwCd: 0 }); k(S, 4, 870, 425, 90, { med: 2, cheek: 3 }); return { S, izle: { x: 520, y: 420 }, role: null }; },
    doktor1() { const S = kur(1); d(S, 560, 425, 90, { rage: 3 }); k(S, 0, 700, 425, 180); return { S, izle: { x: 620, y: 420 }, role: null }; },
    doktor2() { const S = kur(1); d(S, 560, 425, 60, { stun: 1 }); k(S, 0, 700, 425, 90); return { S, izle: { x: 620, y: 420 }, role: null }; },
    doktor3() { const S = kur(1); d(S, 560, 425, 0, { slipT: .4 }); k(S, 0, 700, 425, 90); return { S, izle: { x: 620, y: 420 }, role: null }; },
    hepsi() { const S = kur(5); d(S, 640, 420, 0, { tray: true }); S.kids.forEach((q, i) => k(S, i, 400 + i * 120, 560 - (i % 2) * 140, 90, { cry: i % 2 ? 2 : 0, stun: i % 2 ? 0 : 1 })); S.spots.forEach(s => { s.on = true; }); S.phone.ring = 5; S.tea.ready = true; S.med.on = true; S.traps = [0, 1, 2, 3].map(i => ({ id: i + 1, kind: ['araba', 'sabun', 'ordek'][i % 3], x: 300 + i * 200, y: 410, by: 'k' + i, arm: 0 })); S.shots = [0, 1, 2].map(i => ({ id: 20 + i, x: 500 + i * 90, y: 330, r: i, kind: i })); return { S, izle: S.doc, role: 'doc' }; }, // en ağır kare
    vitrin() { return T.yogun(); },
    bos() { const S = kur(1); S.kids = []; S.doc.gizli = true; return { S, izle: { x: 620, y: 400 }, role: null }; },
  };
  // Sahneyi kur, birkaç kare canlandır, son kareyi çiz
  window.sahneCiz = async function (ad, o = {}) {
    const cv = document.querySelector('canvas'), q = T[ad](), W = o.w || innerWidth, H = o.h || innerHeight; if (!Sahne.baslat(cv)) return { hata: 'webgl' };
    Sahne._ic.TEST.kilit = true; cv.style.width = W + 'px'; cv.style.height = H + 'px'; Sahne.boyut(W, H, o.dpr || 1); Sahne._ic.D.mod = null;
    const D = Sahne._ic.D, R = Sahne._ic.R, ciz = R.render, son = q.sure || .7, dt = 1 / 30; D.can.forEach(c => { if (c) c.x = null; }); let t = o.t0 || 10;
    const P = { mod: o.mod || 'oyna', role: q.role, izle: o.izle || q.izle, gen: o.gen, sars: 0, sade: false }; R.render = () => {}; // ara kareler çizilmez, yalnız canlandırılır
    const n = Math.round(son / dt); for (let i = 0; i < n; i++) { t += dt; if (q.adim) q.adim(q.S, dt); if (i === n - 5 && o.olay) o.olay.forEach(e => Sahne.olay(e)); if (ad === 'durum2' && i === n - 4) q.S.kids[3].throwCd = 2; Sahne.kare(q.S, { ...P, dt, clock: t }); }
    R.render = ciz; const t0 = performance.now(); Sahne.kare(q.S, { ...P, dt: 1e-4, clock: t }); R.getContext().finish(); return { ...Sahne.bilgi(), cizMs: Math.round(performance.now() - t0) };
  };
  window.SAHNELER = Object.keys(T);
})();
