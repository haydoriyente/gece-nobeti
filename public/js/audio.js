// MANIGHT sesleri: özgün müzik, efekt ve titreşim. Dosya yok, hepsi WebAudio ile üretilir.
// Akış: ilk dokunuşta bağlam açılır, çalgılar ve efektler bir kez OfflineAudioContext'te tampona yazılır,
// oyun sırasında yalnız tampon çalınır. Böylece telefonda ses, çizimin işlemcisini yemez.
const Ses = (() => {
  const AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ANAHTAR = 'nobet_ses', ILERI = .22; // ILERI: kaç saniye önceden planlanır
  const hz = m => 440 * 2 ** ((m - 69) / 12), kis = (v, a, b) => Math.min(b, Math.max(a, v)), an = () => performance.now();

  // ---------- Ayarlar ----------
  const ayar = { muzik: .6, efekt: .9, titresim: true, acik: true };
  const isle = o => {
    if (!o || typeof o !== 'object') return;
    for (const k of ['muzik', 'efekt']) if (Number.isFinite(o[k])) ayar[k] = kis(o[k], 0, 1);
    for (const k of ['titresim', 'acik']) if (typeof o[k] === 'boolean') ayar[k] = o[k];
  };
  try { isle(JSON.parse(localStorage.getItem(ANAHTAR))); } catch {}
  const sakla = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(ayar)); } catch {} };
  const seviye = v => v ** 1.5; // kulağa eşit gelen kaydırıcı

  // ---------- Kalem: tek seferlik ses çizen küçük araçlar ----------
  let gurultu = null;
  const UNLU = { a: [880, 1450], e: [620, 1950], i: [430, 2350], o: [580, 980], u: [430, 820] };
  const kalem = (c, out) => {
    const egri = (p, d, t) => { if (typeof d === 'number') p.setValueAtTime(d, t); else d.forEach(([x, v], i) => i ? p.exponentialRampToValueAtTime(v, t + x) : p.setValueAtTime(v, t + x)); };
    // r verilirse düz zarf (sonda r saniyede kapanır), verilmezse vurmalı zarf
    const zarf = (t, d, v, a, r) => {
      const g = c.createGain(), p = g.gain; p.value = 0; p.setValueAtTime(0, t); p.linearRampToValueAtTime(v, t + a);
      if (r) { p.setValueAtTime(v, Math.max(t + a, t + d - r)); p.linearRampToValueAtTime(0, t + d); }
      else { p.exponentialRampToValueAtTime(v * .0015, t + d - .005); p.linearRampToValueAtTime(0, t + d); }
      return g;
    };
    const suz = (tip, fr, q, t) => { const b = c.createBiquadFilter(); b.type = tip; b.Q.value = q; egri(b.frequency, fr, t); return b; };
    const osil = (t, fr, d, o) => {
      const s = c.createOscillator(); if (o.dalga) s.setPeriodicWave(o.dalga); else s.type = o.tip || 'sine';
      egri(s.frequency, fr, t); if (o.det) s.detune.value = o.det;
      if (o.tit) { const l = c.createOscillator(), g = c.createGain(); l.frequency.value = o.tit[0]; g.gain.value = o.tit[1]; l.connect(g); g.connect(s.detune); l.start(t); l.stop(t + d + .01); }
      s.start(t); s.stop(t + d + .01); return s;
    };
    const bagla = (...n) => { for (let i = 1; i < n.length; i++) n[i - 1].connect(n[i]); };
    const K = {
      c,
      dalga(amp) { const n = amp.length + 1, re = new Float32Array(n), im = new Float32Array(n); amp.forEach((a, i) => { im[i + 1] = a; }); return c.createPeriodicWave(re, im); },
      ton(t, fr, d, v, o = {}) { const s = osil(t, fr, d, o), g = zarf(t, d, v, o.a || .004, o.r); if (o.f) bagla(s, suz(o.ft || 'lowpass', o.f, o.q || .7, t), g, out); else bagla(s, g, out); },
      gur(t, d, v, fr, o = {}) { // gürültü; tr: [hız, derinlik] titreme
        const s = c.createBufferSource(), g = zarf(t, d, v, o.a || .003, o.r); s.buffer = gurultu; s.loop = true; s.start(t, Math.random()); s.stop(t + d + .01);
        const b = suz(o.tip || 'bandpass', fr, o.q || 1, t);
        if (o.tr) { const l = c.createOscillator(), lg = c.createGain(), m = c.createGain(); l.frequency.value = o.tr[0]; lg.gain.value = o.tr[1]; m.gain.value = 1 - o.tr[1]; bagla(l, lg); lg.connect(m.gain); l.start(t); l.stop(t + d + .01); bagla(s, b, m, g, out); }
        else bagla(s, b, g, out);
      },
      agiz(t, d, v, f0, unlu, o = {}) { // çizgi film ağzı: testere dalga + iki biçimlendirici
        const s = osil(t, f0, d, { tip: 'sawtooth', tit: o.tit }), g = zarf(t, d, v, o.a || .025, o.r || d * .4), u = [...unlu].map(x => UNLU[x]);
        [0, 1].forEach(i => { const p = u.map((x, n) => [d * n / Math.max(1, u.length - 1), x[i]]), k = c.createGain(); k.gain.value = i ? .42 : 1; bagla(s, suz('bandpass', p, i ? 5 : 2.8, t), k, g); });
        const k = c.createGain(); k.gain.value = .22; bagla(s, suz('lowpass', 650, .5, t), k, g); g.connect(out);
        if (o.nefes) K.gur(t, d, v * o.nefes, UNLU[unlu[0]][1], { q: 1.2, a: .02, r: d * .5 });
      },
      trom(t, d, v, fr, wah, o = {}) { // sürdinli trombon
        for (const det of [-5, 5]) K.ton(t, fr, d, v * .5, { tip: 'sawtooth', det, f: wah, q: 3.2, a: .03, r: o.r || .09, tit: o.tit });
      },
      zil(t, m, d, v) { const f = hz(m); K.ton(t, f, d, v, { a: .002 }); K.ton(t, f * 2.003, d * .45, v * .22, { a: .002 }); K.ton(t, f * 4.02, d * .12, v * .07, { a: .002 }); }, // çan
      tahta(t, m, d, v) { const f = hz(m); K.ton(t, f, d, v, { a: .0015 }); K.ton(t, f * 3.0, d * .3, v * .22, { a: .0015 }); K.gur(t, .015, v * .5, 1900, { q: 1 }); }, // ksilofon
      pof(t, v, k = 1) { K.gur(t, .24, v * 1.6, [[0, 1500 * k], [.09, 800 * k], [.24, 280]], { tip: 'lowpass', q: .7, a: .004 }); K.ton(t, [[0, 420 * k], [.05, 240 * k], [.2, 135]], .22, v * .7, { a: .003 }); }, // yastık
      top(t, d, v, notalar, s = 1) { for (const m of notalar) for (const det of [-6, 5]) K.ton(t, hz(m), d, v * .5, { tip: 'sawtooth', det, a: .014, f: [[0, 500], [.045, 2100 * s], [d, 420]], q: .8, r: d * .55 }); }, // bakır üflemeli vuruş
    };
    return K;
  };

  // ---------- Çalgılar: kök notalarda bir kez üretilir, aradaki notalar hız değişimiyle çıkar ----------
  const tel = (K, b, n, p) => K.dalga(Array.from({ length: n }, (_, i) => Math.abs(Math.sin((i + 1) * Math.PI * b)) / (i + 1) ** p));
  const CALGI = {
    kutu: { kok: [71, 75, 79, 83, 87], sure: 1.5, yaz(K, t, f) { K.ton(t, f, 1.5, .34, { a: .002 }); K.ton(t, f * 1.0017, 1.2, .16, { a: .002 }); K.ton(t, f * 2.004, .55, .11, { a: .002 }); K.ton(t, f * 3.01, .2, .035, { a: .002 }); K.ton(t, f * 6.27, .07, .026, { a: .002 }); K.ton(t, f * .5, .1, .06, { a: .003 }); K.gur(t, .012, .10, 2000, { q: 1.4 }); } },
    piz: { kok: [46, 51, 56, 62, 68], sure: .6, yaz(K, t, f) { const l = kis(.62 - (f - 110) / 900, .3, .6); K.ton(t, [[0, f * 1.012], [.03, f]], l, .5, { dalga: tel(K, .23, 16, .75), a: .003, f: [[0, Math.min(3000, f * 11)], [.05, f * 6], [l, f * 2.2]], q: .8 }); K.gur(t, .025, .16, 750, { q: 1 }); } },
    celesta: { kok: [58, 63, 68, 73, 78, 84], sure: 1.3, yaz(K, t, f) { K.ton(t, f, 1.3, .42, { a: .004 }); K.ton(t, f * 2, .5, .07, { a: .004 }); K.ton(t, f * 4, .16, .05, { a: .003 }); } },
    fagot: { kok: [50, 55, 60, 65], sure: .3, yaz(K, t, f) {
      const amp = Array.from({ length: 14 }, (_, i) => { const h = (i + 1) * f; return (.25 + 1.3 * Math.exp(-(((h - 480) / 190) ** 2)) + .55 * Math.exp(-(((h - 1180) / 260) ** 2))) / (i + 1) ** .45; });
      K.ton(t, [[0, f * .97], [.035, f]], .24, .3, { dalga: K.dalga(amp), a: .014, r: .1, f: 2300 }); K.gur(t, .03, .04, 900, { q: 1 }); } },
    pirinc: { kok: [51, 56, 62, 68], sure: .55, yaz(K, t, f) { for (const det of [-6, 5]) K.ton(t, [[0, f * .985], [.03, f]], .5, .2, { tip: 'sawtooth', det, a: .014, r: .34, f: [[0, 480], [.045, 2700], [.2, 1500], [.5, 520]], q: .8 }); } },
    ksilo: { kok: [70, 76, 82, 88], sure: .24, yaz(K, t, f) { K.ton(t, f, .24, .42, { a: .0015 }); K.ton(t, f * 3, .06, .08, { a: .0015 }); K.gur(t, .012, .16, 1800, { q: 1 }); } },
    ped: { kok: [56, 61, 66], sure: 3.7, yaz(K, t, f) { for (const det of [-7, 6]) K.ton(t, f, 3.7, .2, { tip: 'triangle', det, a: .55, r: 1.6, f: 900 }); K.ton(t, f * 2, 3.7, .035, { a: .9, r: 1.8 }); } },
    // vurmalılar tek köklü: m verilmez
    fircaUzun: { kok: [0], sure: .3, yaz(K, t) { K.gur(t, .28, .95, [[0, 2400], [.12, 3100], [.28, 2100]], { q: .7, a: .07, r: .2 }); } },
    fircaKisa: { kok: [0], sure: .1, yaz(K, t) { K.gur(t, .09, .95, 2300, { q: .6, a: .002 }); K.ton(t, 330, .05, .2); } },
    trampet: { kok: [0], sure: .18, yaz(K, t) { K.gur(t, .16, .62, 2000, { q: .5, a: .002 }); K.ton(t, [[0, 290], [.05, 190]], .1, .42); } },
    tik: { kok: [0], sure: .06, yaz(K, t) { K.ton(t, 1480, .05, .7, { a: .001 }); K.gur(t, .012, .5, 2100, { q: 2 }); } },
    tak: { kok: [0], sure: .07, yaz(K, t) { K.ton(t, 1050, .06, .75, { a: .001 }); K.gur(t, .012, .5, 1500, { q: 2 }); } },
    siklat: { kok: [0], sure: .12, yaz(K, t) { K.gur(t, .02, 1, 1700, { q: 2.5 }); K.gur(t + .014, .09, 1.7, 1900, { q: 2.5 }); } },
    davul: { kok: [0], sure: .2, yaz(K, t) { K.ton(t, [[0, 260], [.03, 150], [.18, 105]], .19, .75, { a: .002 }); K.ton(t, [[0, 560], [.05, 300]], .07, .4, { a: .002 }); K.gur(t, .035, .7, 800, { q: .8 }); } },
    zilcik: { kok: [0], sure: .09, yaz(K, t) { K.gur(t, .08, .8, 6800, { q: .8, a: .002 }); } },
    zilBuyuk: { kok: [0], sure: 1, yaz(K, t) { K.gur(t, .98, .42, [[0, 5200], [.9, 6500]], { q: .4, a: .003 }); K.gur(t, .4, .2, 2300, { q: .5 }); } },
  };

  // ---------- Efektler ----------
  // sure saniye, n çeşit sayısı, v ses, p öncelik (0-3), ara en sık tekrar (sn), kis [müziği indir, süre], perde: ufak perde oynaması açık mı
  const ar = (a, b) => a + (b - a) * Math.random();
  const FX = {
    tap: { sure: .09, n: 1, v: 1.55, p: 2, ara: .03, yaz(K, t) { K.ton(t, [[0, 560], [.03, 840]], .075, .4, { tip: 'triangle' }); K.gur(t, .01, .2, 1700); } },
    calm: { sure: 1, n: 2, v: .83, p: 2, ara: .2, kis: [.7, .6], perde: 0, yaz(K, t, i) { // parıltı + esneme
      [[77, 81, 84, 89], [74, 77, 81, 86]][i].forEach((m, n) => K.zil(t + n * .065, m, .55, .24)); K.agiz(t + .24, .66, .4, [[0, 300], [.2, 420], [.66, 215]], 'uaou', { a: .12, r: .3, nefes: .25 }); } },
    wrong: { sure: .62, n: 2, v: .58, p: 2, ara: .2, yaz(K, t, i) { const f = hz([62, 61][i]); K.trom(t, .17, .5, f, [[0, 560], [.08, 1900], [.17, 700]]); K.trom(t + .2, .4, .5, [[0, f * .944], [.25, f * .93], [.4, f * .86]], [[0, 560], [.12, 1800], [.4, 520]], { r: .16, tit: [6, 22] }); } },
    talk: { sure: .58, n: 3, v: 1.19, p: 1, ara: .25, yaz(K, t, i) { const u = ['aeoa', 'oiau', 'eaoe'][i], b = [150, 165, 140][i]; for (let k = 0; k < 4; k++) K.agiz(t + k * .125, .105, .5, [[0, b * ar(.95, 1.2)], [.1, b * (k === 3 ? .82 : ar(.95, 1.15))]], u[k], { a: .014, r: .05 }); } },
    throw: { sure: .26, n: 2, v: .71, p: 0, ara: .06, yaz(K, t, i) { K.gur(t, .22, .55, [[0, 600], [.14, 2100], [.22, 1500]], { q: 1.6, a: .05, r: .12 }); K.ton(t, [[0, 360 + i * 40], [.17, 900 + i * 90]], .19, .2, { a: .02, r: .08 }); } },
    hit: { sure: .4, n: 3, v: 2.32, p: 2, ara: .06, kis: [.75, .25], yaz(K, t, i) { K.pof(t, .6, 1 + i * .12); K.ton(t + .055, [[0, 620 + i * 60], [.07, 1150 + i * 80], [.2, 760]], .24, .16, { tip: 'triangle', a: .012, tit: [19, 70] }); } },
    prank: { sure: .62, n: 2, v: .67, p: 1, ara: .15, perde: 0, yaz(K, t, i) { const n = [[74, 73, 77], [77, 76, 81]][i]; n.forEach((m, k) => K.agiz(t + [0, .11, .22][k], [.09, .09, .3][k], .5, k < 2 ? hz(m) : [[0, hz(m) * .94], [.05, hz(m)], [.3, hz(m)]], 'ie', { a: .01, r: k < 2 ? .04 : .14, tit: k < 2 ? 0 : [8, 45] })); K.ton(t + .22, [[0, 300], [.06, 700]], .08, .2); } },
    fix: { sure: .5, n: 2, v: 1.12, p: 1, ara: .1, perde: 0, yaz(K, t, i) { K.gur(t, .02, .4, 1500, { q: 2 }); K.ton(t, [[0, 420], [.03, 260]], .05, .3); K.zil(t + .05, [81, 77][i], .16, .28); K.zil(t + .13, [86, 84][i], .36, .32); } },
    med: { sure: 1.25, n: 1, v: .91, p: 3, ara: .5, kis: [.55, .9], perde: 0, yaz(K, t) { for (let k = 0; k < 9; k++) K.gur(t + k * .036 + ar(0, .012), .035, ar(.3, .6), ar(1900, 2700), { q: 3.5 }); K.zil(t + .36, 86, .5, .3); K.zil(t + .56, 81, .66, .32); K.zil(t + .56, 77, .66, .16); } },
    swallow: { sure: .34, n: 2, v: .38, p: 1, ara: .1, yaz(K, t, i) { K.ton(t, [[0, 420 + i * 40], [.1, 190]], .12, .5, { a: .01, r: .03 }); K.ton(t + .125, [[0, 200], [.12, 560 + i * 60]], .16, .5, { a: .01, r: .06 }); K.gur(t + .115, .02, .3, 700, { q: 2 }); } },
    spit: { sure: .36, n: 2, v: .87, p: 1, ara: .1, yaz(K, t, i) { K.gur(t, .015, .6, 900, { q: 1 }); K.gur(t + .012, .13, .55, [[0, 1100], [.12, 2500]], { q: 1.4, tr: [44, .45], r: .05 }); K.ton(t + .17, [[0, 520], [.06, 1250 + i * 150]], .09, .3, { a: .008, r: .04 }); K.ton(t + .27, [[0, 700], [.04, 1000]], .06, .15, { a: .006, r: .03 }); } },
    cry: { sure: 1.1, n: 3, v: 1.04, p: 0, ara: .35, yaz(K, t, i) { // yumuşak, abartılı "vaaa-a-aa"
      const b = [390, 420, 360][i], h = [[0, .3, .52], [0, .42, .66], [0, .2, .4]][i]; h.forEach((x, k) => { const son = k === 2, d = son ? 1.02 - x : (h[k + 1] - x) * .92; K.agiz(t + x, d, .34 - k * .04, [[0, b * .8], [.07, b * (1.12 - k * .07)], [d, b * (son ? .66 : .92)]], son ? 'aou' : 'uae', { a: .05, r: son ? .3 : .08, tit: [6.5, 55] }); }); } },
    ring: { sure: .8, n: 1, v: 1.11, p: 1, ara: .4, perde: 0, yaz(K, t) { for (let k = 0; k < 16; k++) { K.ton(t + k * .043, hz(k % 2 ? 86 : 89), k > 14 ? .13 : .075, .2, { a: .002 }); K.ton(t + k * .043, hz(k % 2 ? 74 : 77), .07, .13, { tip: 'triangle', a: .003 }); } } },
    sip: { sure: .95, n: 2, v: 1.43, p: 1, ara: .3, yaz(K, t, i) { K.gur(t, .42, .55, [[0, 800], [.4, 2300]], { q: 2.6, a: .08, r: .06, tr: [27 + i * 5, .42] }); K.agiz(t + .5, .42, .36, [[0, 185], [.1, 205], [.42, 125]], 'aao', { a: .05, r: .25, nefes: .5 }); } },
    dash: { sure: .34, n: 3, v: 1.30, p: 0, ara: .1, yaz(K, t, i) { [0, .075, .14, .195].forEach((x, k) => { K.gur(t + x, .035, .55 - k * .05, 750 + k * 90 + i * 60, { q: 2 }); K.ton(t + x, [[0, 330 + k * 30], [.03, 190]], .04, .3); }); K.gur(t + .04, .28, .3, [[0, 700], [.26, 1900]], { q: 1.5, a: .1, r: .14 }); } },
    rage: { sure: 1.6, n: 1, v: .73, p: 3, ara: 1, kis: [.35, 1.1], perde: 0, yaz(K, t) { // çaydanlık gibi kaynar, sonra patlar
      K.agiz(t, .82, .5, [[0, 105], [.5, 170], [.82, 290]], 'uoa', { a: .1, r: .06, tit: [13, 60] }); K.gur(t + .1, .74, .34, [[0, 900], [.74, 2600]], { q: 1.2, a: .6, r: .05 });
      K.ton(t + .3, [[0, 820], [.5, 1560]], .52, .11, { a: .2, r: .04, tit: [11, 50] }); K.pof(t + .84, .7, 1.2); K.top(t + .84, .2, .34, [50, 57, 62, 65]); K.top(t + 1.06, .5, .36, [51, 58, 63, 67]); K.gur(t + .84, .5, .16, 4200, { q: .5 }); } },
    shame: { sure: .85, n: 1, v: .58, p: 2, ara: .4, yaz(K, t) { K.gur(t, .62, .3, [[0, 1700], [.6, 600]], { q: 1.8, tr: [23, .45], r: .1 }); K.ton(t, [[0, 640], [.25, 520], [.62, 190]], .62, .3, { tip: 'triangle', a: .02, r: .1, tit: [12, 120] }); K.ton(t + .72, [[0, 210], [.05, 330]], .08, .3); } }, // sönen balon
    lunge: { sure: .34, n: 2, v: 1.16, p: 1, ara: .1, yaz(K, t, i) { K.agiz(t, .15, .5, [[0, 210 + i * 20], [.13, 330 + i * 30]], 'oa', { a: .012, r: .06 }); K.gur(t + .06, .24, .5, [[0, 600], [.18, 1700], [.24, 1100]], { q: 1.4, a: .07, r: .12 }); } },
    miss: { sure: .52, n: 2, v: 1.11, p: 1, ara: .1, yaz(K, t, i) { K.gur(t, .16, .4, [[0, 1600], [.15, 500]], { q: 1.4, a: .03, r: .07 }); K.pof(t + .15, .55, .8); K.ton(t + .3, [[0, 880 + i * 90], [.06, 620], [.14, 740]], .17, .16, { tip: 'triangle', a: .015, r: .07 }); } },
    thunder: { sure: 1.8, n: 1, v: 1.40, p: 2, ara: 1, kis: [.6, .8], yaz(K, t) { [0, .05, .11].forEach((x, k) => K.gur(t + x, .16, .5 - k * .1, [[0, 1700 - k * 300], [.15, 450]], { tip: 'lowpass', q: .6 })); [[.1, .9], [.42, .75], [.82, .5], [1.15, .3]].forEach(([x, v], k) => K.gur(t + x, .62, v, [[0, 480 - k * 50], [.6, 240]], { q: .7, a: .12, r: .45, tr: [9 + k * 2, .35] })); } },
    decoy: { sure: .75, n: 1, v: .75, p: 2, ara: .2, perde: 0, yaz(K, t) { K.pof(t, .5, .9); [[.15, 77], [.24, 76], [.33, 77], [.47, 82]].forEach(([x, m]) => K.tahta(t + x, m, .22, .38)); K.ton(t + .47, [[0, 330], [.1, 620]], .13, .16, { r: .06 }); } },
    dodge: { sure: .3, n: 2, v: .61, p: 1, ara: .08, yaz(K, t, i) { K.ton(t, [[0, 430 + i * 50], [.09, 1050 + i * 90], [.2, 860]], .22, .32, { a: .01, r: .12, tit: [21, 40] }); K.gur(t, .16, .3, [[0, 1000], [.14, 2200]], { q: 1.6, a: .04, r: .08 }); } },
    giggle: { sure: .56, n: 3, v: .82, p: 0, ara: .3, yaz(K, t, i) { const b = [560, 620, 520][i], s = [5, 4, 5][i]; for (let k = 0; k < s; k++) { const x = k * .096; K.gur(t + x, .035, .12, 1900, { q: 1, a: .012, r: .015 }); K.agiz(t + x + .022, .064, .42 - k * .035, [[0, b * (1.12 - k * .05)], [.06, b * (.94 - k * .045)]], 'i', { a: .009, r: .03 }); } } },
    tuzak: { sure: .5, n: 2, v: 1.14, p: 1, ara: .1, yaz(K, t, i) { K.tahta(t, 72, .06, .4); K.tahta(t + .07, 67, .06, .4); K.ton(t + .14, [[0, 400 + i * 30], [.34, 330 + i * 30]], .35, .4, { tip: 'triangle', a: .004, tit: [21, 330], f: 2200 }); } }, // yay
    kay: { sure: .95, n: 2, v: .47, p: 2, ara: .2, kis: [.7, .5], yaz(K, t, i) { K.ton(t, [[0, 700], [.09, 1350 + i * 120], [.52, 300]], .54, .32, { a: .015, r: .05, tit: [7, 45] }); K.gur(t, .4, .16, [[0, 1700], [.4, 700]], { q: 2, a: .04, r: .2 }); K.pof(t + .54, .62, 1); K.ton(t + .68, [[0, 300], [.05, 480]], .07, .2, { r: .03 }); K.ton(t + .79, [[0, 340], [.05, 540]], .07, .13, { r: .03 }); } },
    sabun: { sure: .6, n: 2, v: .62, p: 1, ara: .1, yaz(K, t, i) { K.ton(t, [[0, 900], [.06, 1300], [.13, 950]], .14, .18, { tip: 'triangle', a: .015, r: .05, tit: [30, 60] }); [.15, .24, .31, .42].forEach((x, k) => { const f = [380, 560, 460, 700][(k + i) % 4]; K.ton(t + x, [[0, f], [.055, f * 1.9]], .075, .36 - k * .04, { a: .006, r: .035 }); }); } }, // köpük
    ordek: { sure: .5, n: 2, v: 1.05, p: 1, ara: .1, yaz(K, t, i) { [[0, .15], [.2, .2]].forEach(([x, d], k) => { const f = (k ? 470 : 540) + i * 40; K.ton(t + x, [[0, f * .8], [.03, f * 1.25], [d, f * .8]], d, .5, { tip: 'sawtooth', ft: 'bandpass', f: [[0, 1000], [.04, 1500], [d, 950]], q: 2.4, a: .008, r: .05 }); K.gur(t + x, d * .6, .18, 1500, { q: 2, r: .04 }); }); } },
    cirp: { sure: .26, n: 4, v: .84, p: 0, ara: .09, yaz(K, t, i) { K.gur(t, .06, .5, 1250, { q: 1.4, a: .01, r: .04 }); K.gur(t + .075, .07, .45, 1650, { q: 1.4, a: .012, r: .04 }); K.agiz(t + .03, .12, .3, [[0, 400 + i * 35], [.06, 520 + i * 30], [.12, 440]], 'ue'[i % 2], { a: .015, r: .05 }); } },
    kurtul: { sure: .65, n: 2, v: .64, p: 2, ara: .2, kis: [.75, .3], perde: 0, yaz(K, t, i) { K.ton(t, [[0, 260], [.045, 900]], .06, .5, { a: .003, r: .02 }); K.gur(t, .02, .5, 900); [74, 77, 81, 86].forEach((m, k) => K.tahta(t + .07 + k * .05, m, .16, .34)); K.agiz(t + .27, .32, .42, [[0, 420 + i * 40], [.12, 640 + i * 50], [.32, 560]], 'ii', { a: .03, r: .16, tit: [9, 40] }); } },
    davet: { sure: 1.3, n: 1, v: .94, p: 3, ara: .5, kis: [.55, .9], perde: 0, yaz(K, t) { for (const x of [0, .15]) { K.ton(t + x, [[0, 330], [.05, 215]], .09, .6, { a: .002 }); K.gur(t + x, .03, .5, 850, { q: 1.5 }); } K.zil(t + .36, 77, .4, .3); K.zil(t + .5, 81, .4, .3); K.zil(t + .64, 84, .64, .3); K.zil(t + .64, 72, .6, .14); } },
    katil: { sure: .5, n: 2, v: .71, p: 2, ara: .1, perde: 0, yaz(K, t, i) { K.ton(t, [[0, 280], [.05, 760]], .07, .36, { r: .03 }); K.tahta(t + .07, [74, 69][i], .22, .42); K.tahta(t + .17, [81, 77][i], .32, .46); } },
    say: { sure: .4, n: 1, v: 1.97, p: 3, ara: .3, perde: 0, yaz(K, t) { K.tahta(t, 69, .12, .34); K.zil(t, 81, .36, .34); } },
    basla: { sure: 1.3, n: 1, v: .50, p: 3, ara: .5, kis: [.5, 1], perde: 0, yaz(K, t) { K.top(t, .12, .34, [57, 62, 65]); K.top(t + .14, .12, .34, [57, 62, 65]); K.top(t + .28, .7, .4, [50, 57, 62, 66, 69]); [74, 78, 81, 86].forEach((m, k) => K.zil(t + .28 + k * .055, m, .6, .17)); K.pof(t + .28, .5, 1.1); K.gur(t + .28, .7, .12, 4600, { q: .5 }); } },
    ifade: { sure: .24, n: 3, v: .58, p: 1, ara: .06, yaz(K, t, i) { const f = [300, 350, 260][i]; K.ton(t, [[0, f], [.07, f * 2.5]], .09, .45, { a: .006, r: .035 }); K.ton(t + .1, [[0, f * 1.5], [.06, f * 3]], .08, .28, { a: .006, r: .035 }); } },
    yakala: { sure: .55, n: 2, v: 1.07, p: 2, ara: .15, kis: [.7, .4], perde: 0, yaz(K, t, i) { K.gur(t, .1, .4, [[0, 900], [.09, 1800]], { q: 1.4, a: .03, r: .04 }); K.pof(t + .09, .5, 1.1); K.agiz(t + .12, .2, .46, [[0, 480 + i * 40], [.05, 690 + i * 50], [.2, 450]], 'ae', { a: .015, r: .09 }); K.tahta(t + .12, 69, .14, .3); K.tahta(t + .22, 74, .26, .36); } },
    // gecenin olayları
    karanlik: { sure: 1.5, n: 1, v: .9, p: 3, ara: 1, kis: [.42, 10], perde: 0, yaz(K, t) { // şalter atar, servis söner; karanlık boyunca müzik geri çekilir
      K.gur(t, .03, .8, 1300, { q: 1.2 }); K.ton(t, [[0, 210], [.05, 120]], .09, .6, { a: .002 }); for (const det of [-8, 7]) K.ton(t + .06, [[0, 196], [.35, 150], [1.2, 48]], 1.2, .2, { tip: 'sawtooth', det, a: .01, r: .4, f: [[0, 1500], [.5, 700], [1.2, 160]], q: 1.1 });
      K.gur(t + .06, .9, .16, [[0, 1900], [.9, 240]], { q: .8, a: .02, r: .5 }); K.tahta(t + .95, 62, .16, .2); K.tahta(t + 1.13, 57, .22, .18); } },
    isik: { sure: .95, n: 1, v: .8, p: 2, ara: 1, perde: 0, yaz(K, t) { // floresan iki kez kırpışır, sonra yanar
      for (const [x, u, v] of [[0, .05, .4], [.11, .07, .5], [.27, .5, .34]]) { K.gur(t + x, .015, v, 2600, { q: 1.5 }); K.ton(t + x, 100, u, v * .5, { tip: 'sawtooth', f: 1400, a: .004, r: u * .5 }); } K.zil(t + .29, 84, .4, .26); K.zil(t + .37, 89, .5, .24); } },
    zincir: { sure: .62, n: 1, v: .95, p: 2, ara: .15, kis: [.75, .3], perde: 0, yaz(K, t) { // halkalar birbirine geçer; oyun her halkada tizleştirir
      [74, 79, 83].forEach((m, k) => { K.tahta(t + k * .075, m, .16, .36); K.gur(t + k * .075, .018, .3, 3200, { q: 4 }); }); K.zil(t + .22, 86, .38, .26); K.agiz(t + .22, .2, .22, [[0, 520], [.08, 690], [.2, 610]], 'ie', { a: .015, r: .08 }); } },
    kopar: { sure: .62, n: 1, v: 1.25, p: 2, ara: .2, perde: 0, yaz(K, t) { // tel kopar, düzen geri gelir
      K.gur(t, .025, .8, 2400, { q: 1.5 }); K.ton(t, [[0, 1150], [.05, 700], [.2, 260]], .22, .34, { tip: 'triangle', a: .002, tit: [34, 90] }); K.pof(t + .1, .28, .9); K.zil(t + .22, 77, .2, .26); K.zil(t + .31, 81, .3, .28); } },
    kilpayi: { sure: .46, n: 2, v: .85, p: 2, ara: .2, yaz(K, t, i) { // dipten geçen rüzgâr ve ucuz atlatma cıvıltısı
      K.gur(t, .26, .55, [[0, 700], [.12, 2700], [.26, 900]], { q: 1.8, a: .06, r: .1 }); K.ton(t + .14, [[0, 620 + i * 60], [.08, 1240 + i * 90], [.2, 1080]], .24, .3, { tip: 'triangle', a: .01, r: .1, tit: [16, 60] }); } },
    final: { sure: 2, n: 1, v: .52, p: 3, ara: 2, kis: [.45, 1.5], perde: 0, yanki: .16, yaz(K, t) { // saat üç kez vurur, ezgi şafağa tırmanır
      [0, .3, .6].forEach((x, k) => { K.zil(t + x, 62, .7, .3); K.zil(t + x, 74, .4, .16); K.tahta(t + x, 50, .1, .3 + k * .04); }); [69, 74, 77, 81].forEach((m, k) => K.tahta(t + .82 + k * .075, m, .2, .3)); K.top(t + 1.13, .7, .34, [50, 57, 62, 65, 69]); K.gur(t + .84, .3, .14, [[0, 2200], [.3, 4400]], { q: .6, a: .26, r: .02 }); K.zil(t + 1.13, 86, .8, .2); } },
    win: { sure: 3, n: 1, v: .49, p: 3, ara: 1, kis: [.2, 2.2], perde: 0, yanki: .22, yaz(K, t) { // ana ezginin majör hali
      const e = .125, L = [[0, 81], [2, 80], [3, 81], [5, 78], [7, 81], [8, 86]];
      for (const [x, m] of L) { K.zil(t + x * e, m, m > 85 ? 1.6 : .45, .22); K.tahta(t + x * e, m - 12, .3, .2); }
      K.top(t, .22, .26, [50, 57, 62, 66]); K.top(t + 3 * e, .2, .24, [52, 57, 61, 64, 69]); K.top(t + 5 * e, .2, .24, [54, 59, 62, 66]); K.top(t + 7 * e, .11, .24, [57, 61, 64, 67]); K.top(t + 8 * e, 1.3, .32, [50, 57, 62, 66, 69]);
      K.pof(t, .35); K.pof(t + 8 * e, .55, 1.2); K.gur(t + 6 * e, .25, .16, [[0, 2600], [.25, 4600]], { q: .5, a: .23, r: .015 }); K.gur(t + 8 * e, 1.1, .14, 5000, { q: .4 });
      [78, 81, 86, 90, 93].forEach((m, k) => K.zil(t + 8.6 * e + k * .075, m, .8, .1)); } },
    lose: { sure: 3, n: 1, v: .67, p: 3, ara: 1, kis: [.2, 2.2], perde: 0, yanki: .18, yaz(K, t) { // aynı ezgi yorgun: trombon söner, saat tıklar
      const T = (x, d, f, o) => K.trom(t + x, d, .5, f, [[0, 520], [d * .4, 1850], [d, 560]], o);
      T(0, .3, hz(62)); T(.36, .2, hz(61)); T(.6, .3, hz(62)); T(1, 1.05, [[0, hz(57)], [.45, hz(57) * .985], [1.05, hz(52)]], { r: .3, tit: [5.5, 38] });
      K.ton(t + 1, hz(50), .5, .16, { tip: 'triangle' }); [[2.12, 77], [2.32, 74]].forEach(([x, m]) => K.zil(t + x, m, .5, .16)); K.ton(t + 2.56, hz(50), .32, .34, { tip: 'triangle' }); K.tahta(t + 2.56, 62, .2, .22); } },
  };
  // Titreşim desenleri (ms)
  const TITRE = { hit: 35, karanlik: [60, 40, 20], final: [30, 50, 30], zincir: 16, kilpayi: [10, 24, 14], yakala: [18, 40, 34], kurtul: [12, 28, 22], kay: [14, 24, 14, 24, 45], rage: [50, 40, 50, 40, 170], cirp: 9, tuzak: 12, basla: 40, win: [30, 60, 30, 60, 90], lose: [90, 60, 40], davet: [25, 60, 25], thunder: 60 };

  // ---------- Beste ----------
  // Re minör, 48 ölçü: A (8) A' (8) B (8, fa majör ninni) A'' (8) C (8, saklambaç) B' (8). Satır = 4 ölçü, işaret = sekizlik.
  const AD = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const oku = s => s.trim().split(/\s*\|\s*/).map(o => { const n = []; o.trim().split(/\s+/).forEach((x, p) => { const e = /^(~?)([a-g])(#?)(\d)$/.exec(x); if (e) n.push({ p, sus: !!e[1], m: 12 * (+e[4] + 1) + AD[e[2]] + (e[3] ? 1 : 0) }); }); return n; });
  const EZGI = oku(`
    a5 . g#5 a5 . f5 . d5   | e5 . . . . . . c#5       | d5 . c#5 d5 . f5 . a5   | g5 . . . . f5 d5 .      |
    a#5 . a5 a#5 . f5 . d5  | g5 . f#5 g5 . e5 . d5    | c#5 . e5 g5 . a#5 . a5  | f5 . . d5 . . . .       |
    a5 . g#5 a5 . f5 . d5   | e5 . . f5 e5 . . c#5     | d5 . c#5 d5 . f5 . a5   | b5 . . . . a5 g5 .      |
    a#5 . a5 a#5 . g5 . d5  | e5 . d#5 e5 . g5 . a#5   | a5 . . f5 . . c5 .      | e5 . g5 . a#5 . . .     |
    c6 . . . a5 . . .       | g5 . . a5 a#5 . . .      | a5 . . . f5 . . .       | d5 . . e5 f5 . . .      |
    g5 . . . a#5 . . .      | e5 . . f5 g5 . . .       | a5 . . g5 f5 . . .      | e5 . c#5 . e5 . g5 .    |
    ~a5 . g#5 a5 . f5 e5 d5 | e5 . . . g5 f5 e5 c#5    | ~d5 . c#5 d5 . f5 . a5  | g5 . a5 g5 . f5 d5 b4   |
    ~a#5 . a5 a#5 . f5 . d5 | ~g5 . f#5 g5 . e5 . d5   | c#5 . e5 g5 . a#5 . c#6 | d6 . . a5 . . d5 .      |
    . . d6 . a#5 . . .      | . . c6 . a5 . . f#5      | . . a#5 . g5 . . .      | . . a#5 . g5 . . e5     |
    g5 . f#5 g5 . a#5 . d6  | c#6 . . a5 . g5 . e5     | f5 . e5 f5 . a5 . d6    | c6 . a#5 . g5 . e5 .    |
    c6 . . . a5 . c6 .      | a#5 . . a5 g5 . . .      | a5 . . . d6 . . .       | d6 . . c6 a#5 . . .     |
    g5 . a#5 . d6 . . .     | c6 . . a#5 g5 . e5 .     | f5 . . . a5 . . .       | g5 . e5 . c#5 . . .     `);
  // Fagotun alttan verdiği cevaplar (ezginin sustuğu yerler)
  const CEVAP = oku(`
    . . . . . . . .         | . . . a3 . c#4 e4 .      | . . . . . . . .         | . . b3 d4 f4 . . .      |
    . . . . . . . .         | . . . . . . . .          | . . . . . . . .         | . . . . a3 g#3 a3 d3    |
    . . . . . . . .         | . a3 . . . c#4 e4 .      | . . . . . . . .         | . . b3 d4 f4 . . .      |
    . . . . . . . .         | . . . . . . . .          | . . . . . f4 . a3       | . . . . . . c4 e4       |
    . . . . . f4 c4 a3      | . . . . . . c4 e4        | . . . . . d4 a3 f3      | . . . . . d4 c4 a#3     |
    . . . . . d4 a#3 g3     | . . . . . e4 c4 a#3      | . . . . . c4 a3 f3      | . . . . . a3 . c#4      |
    . . . . . . . .         | . a3 . c#4 . . . .       | . . . . . . . .         | . . b3 . . . . .        |
    . . . . . . . .         | . . . . . . . .          | . . . . . . . .         | . . . . a3 g#3 a3 d3    |
    . . . . . g3 . a#3      | . . . . . a3 c4 .        | . . . . . g3 . a#3      | . . . . . a#3 g3 .      |
    . . . . . . . .         | . . . . . . . .          | . . . . . . . .         | . . . . . . . c4        |
    . . . . . f4 . a3       | . . . . . . c4 e4        | . . . . . a3 d4 f4      | . . . . . f4 d4 a#3     |
    . . . . . d4 a#3 g3     | . . . . . . . a#3        | . . . . . d4 a3 f3      | . . . . . a3 c#4 e4     `);
  // Uygular: b yürüyen bas sesleri, v orta ses dizilimi (sesler en az kıpırdayacak biçimde bağlanır)
  const AKOR = {
    d: { b: [50, 57, 53], v: [57, 62, 65] }, a_: { b: [49, 57, 52], v: [57, 61, 67] }, d7: { b: [48, 57, 53], v: [57, 62, 65] }, g_: { b: [47, 55, 50], v: [59, 62, 65] },
    bb: { b: [46, 53, 50], v: [58, 62, 65] }, g6: { b: [55, 50, 46], v: [58, 62, 64] }, a7: { b: [45, 52, 49], v: [57, 61, 67] },
    f: { b: [53, 48, 57], v: [57, 60, 65] }, c_: { b: [52, 48, 55], v: [55, 60, 64] }, g7: { b: [55, 50, 46], v: [58, 62, 65] }, c7: { b: [48, 55, 52], v: [58, 64, 67] },
    gm: { b: [55, 50, 46], v: [58, 62, 67] }, fs: { b: [54, 50, 57], v: [57, 60, 62] }, gf: { b: [53, 50, 55], v: [58, 62, 67] }, em: { b: [52, 58, 55], v: [58, 62, 67] }, eb: { b: [51, 58, 55], v: [58, 62, 67] },
  };
  const SIRA = 'd a_ d7 g_ bb g6 a7 d  d a_ d7 g_ g7 c7 f c7  f c_ d bb g7 c7 f a7  d a_ d7 g_ bb g6 a7 d  gm fs gf em eb a7 d c7  f c_ d bb g7 c7 d a7'.split(/\s+/).map(x => AKOR[x]);
  // A''ndeki tiz karşı ses: inen kromatik çizgi (re, do#, do, si)
  const INEN = { 24: 86, 25: 85, 26: 84, 27: 83, 28: 86, 29: 88, 31: 86, 40: 81, 41: 84, 42: 86, 43: 82, 44: 86, 45: 82 };
  const OFKE = [ // doktorun tepesi atınca: aynı ezgi kalın bakırlarda, davul iki kat
    { v: [62, 65, 69], b: 50, e: 'a3 . g#3 a3 . f3 . d3' }, { v: [62, 65, 69], b: 45, e: 'd3 . c#3 d3 . f3 . a3' },
    { v: [63, 67, 70], b: 51, e: 'a#3 . a3 a#3 . g3 . d#3' }, { v: [61, 64, 67], b9: 70, b: 57, e: 'a3 . e3 g3 . a#3 . a3' },
  ].map(o => ({ ...o, e: oku(o.e)[0] }));
  const MENU = [16, 0, 40, 24]; // menü sırası: B A B' A'' (32 ölçü, daha sıcak başlar)

  // ---------- Durum ----------
  let ac = null, ana, sfx, sfxYol, muz, dal, sesV, yol = {}, zamanlayici = 0, calgiHazir = false, hazirlaniyor = false, deneme = 0, uyanAn = 0, bekleyen = null;
  let istek = null, calan = null, bas = 0; // istenen ve çalan müzik
  const yer = { oyun: 0, menu: 0 };
  let kaos = 0, ofke = false, ofkeli = false, ofkeN = 0, kat = 0, yeniKat = 0, katN = 0, tempo = 100, duraklama = 0, dolgu = false;
  let olay = [], oi = 0, ob = 0, uz = 4, vs = .6, sonT = 0, sallanma = .6;
  let donuk = false, sonSaat = -1, sonAn = 0;
  const ornek = {}, calanlar = new Set(), sesler = [], sonCalis = {};

  // ---------- Üretim ----------
  const ara0 = () => new Promise(ok => setTimeout(ok, 0));
  async function grup(liste) { // uç uca dizip tek seferde üretir
    const sr = gurultu.sampleRate; let n = 128; const yerler = [];
    for (const x of liste) { yerler.push(n); n += Math.ceil((x.sure + .04) * sr); }
    let buf = null;
    try {
      const c = new OAC(1, n, sr); let t0 = an();
      for (let i = 0; i < liste.length; i++) {
        const x = liste[i]; if (an() - t0 > 5) { await ara0(); t0 = an(); } // kareyi takma: 5 ms'de bir nefes ver
        const t = yerler[i] / sr, g = c.createGain(); g.gain.setValueAtTime(1, t + x.sure - .012); g.gain.linearRampToValueAtTime(0, t + x.sure); g.connect(c.destination);
        let cik = g; if (x.yanki) { // küçük oda: geri beslemeli üç gecikme (süzgeçli)
          cik = c.createGain(); cik.connect(g); for (const [d, k] of [[.031, .62], [.043, .58], [.057, .54]]) { const y = c.createDelay(.1), b = c.createBiquadFilter(), f = c.createGain(), s = c.createGain(); y.delayTime.value = d; b.type = 'lowpass'; b.frequency.value = 2400; b.Q.value = .3; f.gain.value = k; s.gain.value = x.yanki; cik.connect(y); y.connect(b); b.connect(f); f.connect(y); b.connect(s); s.connect(g); }
        }
        x.yaz(kalem(c, cik), t);
      }
      buf = await new Promise((ok, ret) => { c.oncomplete = e => ok(e.renderedBuffer); const p = c.startRendering(); if (p && p.catch) p.catch(ret); });
    } catch { return false; }
    const D = buf.getChannelData(0);
    liste.forEach((x, i) => { let g = 0; if (x.cesit) for (let j = yerler[i], s = j + x.sure * sr; j < s; j += 3) g += D[j] * D[j]; ornek[x.id] = { buf, o: yerler[i] / sr, d: x.sure, g: Math.sqrt(g) }; });
    return true;
  }
  async function hazirla() {
    if (hazirlaniyor || !OAC) return; hazirlaniyor = true;
    const calgi = [], fx = [];
    for (const [ad, c] of Object.entries(CALGI)) c.kok.forEach(m => calgi.push({ id: ad + m, sure: c.sure, yaz: (K, t) => c.yaz(K, t, hz(m)) }));
    for (const [ad, f] of Object.entries(FX)) for (let i = 0; i < f.n; i++) fx.push({ id: ad + '/' + i, sure: f.sure, yanki: f.yanki, cesit: f.n > 1, yaz: (K, t) => f.yaz(K, t, i) });
    const bol = (l, s) => { const g = [[]]; let d = 0; for (const x of l) { if (d > s) { g.push([]); d = 0; } g[g.length - 1].push(x); d += x.sure; } return g; };
    let tamam = true; for (const g of bol(calgi, 8)) tamam = await grup(g) && tamam;
    calgiHazir = tamam; if (!tamam && deneme++ < 2) hazirlaniyor = false;
    for (const g of bol(fx, 6)) await grup(g);
  }
  function yankiTamponu(c) { // sönen gürültüden küçük koğuş yankısı; tizi zamanla kısılır
    const sr = c.sampleRate, n = Math.floor(sr * .95), b = c.createBuffer(2, n, sr);
    for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let y = 0, z = 0; for (let i = 0; i < n; i++) { const u = i / n, a = .5 * (1 - u) + .06; y += a * ((Math.random() * 2 - 1) - y); z += .02 * (y - z); d[i] = (y - z) * Math.exp(-4.8 * u) * Math.min(1, i / (sr * .008)) * (1 - u); } }
    return b;
  }

  // ---------- Bağlam ve kurulum ----------
  function kur() {
    ac = new AC();
    if (!gurultu || gurultu.sampleRate !== ac.sampleRate) { gurultu = ac.createBuffer(1, ac.sampleRate * 2 | 0, ac.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const G = (v, ...h) => { const g = ac.createGain(); g.gain.value = v; h.forEach(x => g.connect(x)); return g; };
    const pan = (x, h) => { if (!x || !ac.createStereoPanner) return h; const p = ac.createStereoPanner(); p.pan.value = x; p.connect(h); return p; };
    // son kat: yumuşak sıkıştırma, ardından taşmayı kesin önleyen eğri
    const egri = ac.createWaveShaper(), E = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i / 1024 - 1) * 1.5, m = Math.abs(x); E[i] = Math.sign(x) * (m < .7 ? m : .7 + .25 * Math.tanh((m - .7) / .25)); } egri.curve = E; egri.connect(ac.destination);
    const s = ac.createDynamicsCompressor(); s.threshold.value = -14; s.knee.value = 10; s.ratio.value = 4; s.attack.value = .004; s.release.value = .18; const son = G(.62, egri); s.connect(son);
    ana = G(ayar.acik ? 1 : 0, s);
    sfx = G(1.0 * seviye(ayar.efekt), ana); sfxYol = [-.6, -.3, 0, .3, .6].map(x => pan(x, sfx));
    sesV = G(1.3 * seviye(ayar.muzik), ana); dal = G(1, sesV); muz = G(1); const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 95; hp.Q.value = .6; muz.connect(hp); hp.connect(dal);
    const giris = G(1); giris.channelCount = 1; giris.channelCountMode = 'explicit'; // yankı ayrı adımda gelir, ilk dokunuş takılmasın
    { const c = ac, m = muz; setTimeout(() => { if (ac !== c) return; try { const b = yankiTamponu(c), y = c.createConvolver(); setTimeout(() => { y.buffer = b; giris.connect(y); y.connect(G(.95, m)); }, 0); } catch {} }, 30); }
    yol = {}; const Y = (ad, p, yanki) => { const g = G(1, pan(p, muz)); if (yanki) g.connect(G(yanki, giris)); yol[ad] = g; };
    Y('bas', 0, .05); Y('kutuA', -.16, .3); Y('kutuB', .16, .3); Y('celesta', -.3, .38); Y('piz', .32, .2); Y('fagot', -.38, .2); Y('pirinc', .12, .18); Y('ksilo', .42, .2); Y('ped', 0, .25); Y('vurA', -.22, .08); Y('vurB', .24, .08);
    ac.onstatechange = () => { if (ac && ac.state === 'running' && bekleyen) { const b = bekleyen; bekleyen = null; if (an() - b.an < 450) cal(b.ad, b.o); } };
    calan = null; olay = []; oi = 0; calanlar.clear(); sesler.length = 0; donuk = false; sonSaat = -1; kisSon = 0; bas = 0; for (const k in sonCalis) delete sonCalis[k];
    try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch {} // iPhone: sessiz tuşuna uy, dinlenen müziği kesme
    const bos = ac.createBufferSource(); bos.buffer = ac.createBuffer(1, 1, ac.sampleRate); bos.connect(ac.destination); bos.start(0); // eski iOS kilidi
  }
  const uyan = () => { if (ac && ac.state !== 'running' && ayar.acik && !document.hidden) { try { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); } catch {} } };
  function init() {
    if (!AC) return;
    if (ac && donuk) { try { ac.close(); } catch {} ac = null; } // iOS: kesintiden sonra saati donan bağlam yeniden kurulur
    if (!ac) {
      if (!ayar.acik) return; // ses kapalıyken hiç kurma
      const u = navigator.userActivation; if (u && !u.hasBeenActive) return; // dokunuş henüz sayılmadı, birazdan pointerup gelir
      try { kur(); } catch { ac = null; return; }
      if (!zamanlayici) zamanlayici = setInterval(tik, 45);
    }
    if (!calgiHazir && !hazirlaniyor) setTimeout(hazirla, 60);
    uyan();
  }
  for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(e, init, { capture: true, passive: true });
  const gorunur = () => { if (!ac) return; if (document.hidden) { try { const p = ac.suspend(); if (p && p.catch) p.catch(() => {}); } catch {} } else uyan(); };
  document.addEventListener('visibilitychange', gorunur); window.addEventListener('pageshow', gorunur); window.addEventListener('focus', gorunur);

  // ---------- Müzik ----------
  const yavas = (p, v, t, s) => { p.cancelScheduledValues(t); p.setTargetAtTime(v, t, s); };
  function nota(t, ad, m, v, sure) {
    if (calanlar.size > 30 && v < .5) return; // ses sayısı sınırı
    const C = CALGI[ad]; let k = C.kok[0]; for (const x of C.kok) if (Math.abs(x - m) < Math.abs(k - m)) k = x;
    const o = ornek[ad + k]; if (!o) return;
    const s = ac.createBufferSource(), g = ac.createGain(), h = k ? 2 ** ((m - k) / 12) : 1 + (Math.random() - .5) * .05;
    s.buffer = o.buf; s.playbackRate.value = h; g.gain.setValueAtTime(v, 0); s.connect(g);
    g.connect(yol[ad === 'piz' ? (m < 59 ? 'bas' : 'piz') : ad === 'kutu' ? (m < 79 ? 'kutuA' : 'kutuB') : ad === 'davul' ? 'bas' : yol[ad] ? ad : /^(tak|firca|siklat)/.test(ad) ? 'vurA' : 'vurB']);
    s.start(t, o.o, o.d); if (sure && sure < o.d / h) { g.gain.setValueAtTime(v, t + sure); g.gain.setTargetAtTime(0, t + sure, .035); s.stop(t + sure + .22); }
    calanlar.add(s); s.onended = () => { s.onended = null; s.disconnect(); g.disconnect(); calanlar.delete(s); };
  }
  // sekizlik yerini vuruşa çevirir, sallantıyı uygular
  const vur = b => { const k = Math.floor(b), x = b - k; return k + (x < .5 ? x * 2 * sallanma : sallanma + (x - .5) * 2 * (1 - sallanma)); };
  const ekle = (b, ad, m, v, sure = 0, duz = 0) => olay.push({ b: duz ? b : vur(b), ad, m, v, sure });
  const ustAlt = (m, v) => { let e = 0; for (const x of v) for (const y of [x, x + 12, x + 24]) if (y <= m - 3 && y > e) e = y; return e; }; // ezginin altına akordan eşlik sesi
  const surtunur = (m, v) => v.some(x => { const d = Math.abs(m - x) % 12; return d === 1 || d === 11; });

  function ezgiYaz(n, calgi, v, tut, o = {}) {
    EZGI[n].forEach((e, i) => {
      const vurgu = e.p === 0 ? 1.12 : e.p % 2 ? .84 : 1, ara = (EZGI[n][i + 1] ? EZGI[n][i + 1].p : 8) - e.p, sure = ara > 3 ? tut * 2.2 : tut; // uzun notalar çınlasın
      if (e.sus && o.sus) { ekle(e.p / 2, calgi, e.m - 1, v * .5, .07, 1); ekle(e.p / 2 + .11, calgi, e.m, v * vurgu, sure, 1); } else ekle(e.p / 2, calgi, e.m, v * vurgu, sure);
      if (o.kat2 && !surtunur(e.m, SIRA[n].v)) { const a = ustAlt(e.m, SIRA[n].v); if (a) ekle(e.p / 2, calgi, a, v * .5, sure); }
    });
  }
  const yaklas = (B, s) => Math.abs(B[0] - s) < 2 ? B[1] : s + (B[0] > s ? 1 : -1); // sıradaki basa yarım sesten yaklaş; zaten yakınsa akorda kal

  function oyunOlcu(n, f) {
    const A = SIRA[n], S = SIRA[(n + 1) % 48], bol = n >> 3, p = n & 7, B = A.b, tek = n & 1, C = bol === 4, ninni = bol === 2 || bol === 5, yh = yaklas(B, S.b[0]), yk = ninni || EZGI[n].some(e => e.p > 5 && surtunur(e.m, [yh])) ? B[1] : yh, uy = v => v.filter(m => !surtunur(m, [yk]));
    if (kat === 0) { // sakin: parmak ucunda
      ezgiYaz(n, 'kutu', .62, ninni ? 0 : .7, { sus: 1 });
      if (C) { ekle(0, 'piz', B[0], .9, .3); if (tek) ekle(3.5, 'piz', yk, .5, .2); }
      else if (tek) { ekle(0, 'piz', B[0], .92, .32); ekle(2, 'piz', B[1], .6, .25); ekle(3, 'piz', B[2], .5, .22); }
      else { ekle(0, 'piz', B[0], .92, .32); ekle(1, 'piz', B[1], .48, .22); ekle(2, 'piz', B[2], .7, .25); ekle(3.5, 'piz', yk, .5, .18); }
      if (ninni) [0, 1, 2, 1, 2, 1, 0, 1].forEach((i, k) => ekle(k / 2, 'celesta', A.v[i], k ? .24 : .32));
      else if (bol || p > 3) for (const b of C ? [3] : [1, 3]) for (const m of A.v.slice(1)) ekle(b, 'piz', m, .4, .16);
      if (INEN[n]) ekle(0, 'celesta', INEN[n], .26);
      if (C || bol === 3) for (const e of CEVAP[n]) ekle(e.p / 2, 'fagot', e.m, .42);
      for (let k = 0; k < 4; k += C ? 1 : 2) ekle(k, (C ? k % 2 : k) ? 'tak' : 'tik', 0, .3); // nöbet odasının saati
      if (n > 7) { ekle(1, 'fircaUzun', 0, .3); ekle(3, 'fircaUzun', 0, .38); ekle(p === 7 ? 3.5 : 2.5, 'fircaKisa', 0, p === 7 ? .3 : .14); }
    } else if (kat === 1) { // yaramaz: yürüyen bas, zayıf zamanda pizzicato, fagot laf atar
      ezgiYaz(n, 'kutu', .62, ninni ? .9 : .5, { sus: 1 }); if (!ninni && !C) for (const e of EZGI[n]) ekle(e.p / 2, 'ksilo', e.m, .3);
      ekle(0, 'piz', B[0], .98, .28); ekle(1, 'piz', B[1], .7, .22); ekle(2, 'piz', B[2], .84, .24); ekle(3, 'piz', p % 4 === 3 ? B[1] : yk, .7, .22); if (tek) ekle(2.5, 'piz', B[2], .34, .1);
      const yer2 = C ? [.5, 2.5] : tek ? [.5, 1.5, 2.5] : [.5, 1.5, 2.5, 3.5]; for (const b of yer2) (b > 3 ? uy(A.v) : A.v).forEach((m, i) => ekle(b, 'piz', m, i ? .44 : .32, .12));
      if (ninni) { [2, 1, 0, 1].forEach((i, k) => ekle(k, 'celesta', A.v[i] + 12, .15)); }
      if (INEN[n]) ekle(0, 'celesta', INEN[n], .24);
      for (const e of CEVAP[n]) ekle(e.p / 2, 'fagot', e.m, .56);
      for (let k = 0; k < 4; k++) { ekle(k, k % 2 ? 'tak' : 'tik', 0, .3); ekle(k, 'fircaKisa', 0, k % 2 ? .5 : .28); ekle(k + .5, 'fircaKisa', 0, .22); if (k % 2) ekle(k, 'siklat', 0, .42); }
      if (!tek) ekle(1.5, 'fircaUzun', 0, .24); if (p % 4 === 3) { ekle(3.25, 'fircaKisa', 0, .3); ekle(3.75, 'fircaKisa', 0, .4); }
    } else { // telaş: sekizlik oktav bas, iki sesli ezgi, koşuşturan ksilofon, geçiş akorları
      ezgiYaz(n, 'kutu', .6, .34, { sus: 1, kat2: 1 }); for (const e of EZGI[n]) ekle(e.p / 2, 'ksilo', e.m, .3);
      // geçiş: 4. vuruşta bütün takım sıradaki akorun eksik yedilisine kayar (ezgi, cevap ya da karşı sesle sürtünmeyecekse)
      const eks = S.b[0] - 1, D = [0, 3, 6, 9].map(x => { let m = eks + x; while (m < 58) m += 12; while (m > 69) m -= 12; return m; }).sort((a, b) => a - b);
      const son = EZGI[n].filter(e => e.p > 4).flatMap(e => [e.m, ustAlt(e.m, A.v)]).concat(CEVAP[n].filter(e => e.p > 5).map(e => e.m), INEN[n] || []), gec = !ninni && !son.some(m => m && surtunur(m, D)), G = gec ? D.slice(0, 3) : A.v, G4 = gec ? G : uy(A.v);
      for (let k = 0; k < 4; k++) { const b = [B[0], B[1], B[2], gec ? eks < 45 ? eks + 12 : eks : yk][k]; ekle(k, 'piz', b, k ? .8 : .98, .17); ekle(k + .5, 'piz', b + 12 > 66 ? b : b + 12, .42, .1); (k > 2 ? G4 : A.v).forEach(m => ekle(k + .5, 'piz', m, .46, .09)); }
      if (gec) G.forEach(m => ekle(3, 'pirinc', m, .24, .12)); if (p === 0 || p === 4) A.v.forEach(m => ekle(0, 'pirinc', m, .3, .2));
      for (const e of CEVAP[n]) ekle(e.p / 2, 'fagot', e.m, .56);
      if (tek || C) for (let k = 0; k < 16; k++) { const V = k > 11 ? G : A.v, i = k % 10, j = i < 6 ? i : 10 - i; ekle(k / 4, 'ksilo', V[j % 3] + (j > 2 ? 24 : 12), k % 4 ? .17 : .25); }
      if (INEN[n]) ekle(0, 'celesta', INEN[n], .3);
      for (let k = 0; k < 4; k++) { ekle(k, 'davul', 0, k % 2 ? .3 : .5); if (k % 2) ekle(k, 'trampet', 0, .3); ekle(k, k % 2 ? 'tak' : 'tik', 0, .34); ekle(k + .5, k % 2 ? 'tak' : 'tik', 0, .22); for (let j = 0; j < 4; j++) ekle(k + j / 4, j % 2 ? 'fircaKisa' : 'zilcik', 0, [.26, .2, .42, .24][j]); }
      if (p === 7) for (let k = 0; k < 8; k++) ekle(2 + k / 4, 'trampet', 0, .12 + k * .045);
    }
    if (f) { for (let k = 0; k < 8; k++) ekle(2 + k / 4, 'fircaKisa', 0, .2 + k * .06); for (let k = 0; k < 4; k++) ekle(3 + k / 4, 'ksilo', [69, 73, 76, 81][k], .22 + k * .04); } // kat yükselmeden önceki dolgu
  }
  function ofkeOlcu(i) {
    const O = OFKE[i & 3]; if (!i) ekle(0, 'zilBuyuk', 0, .5);
    for (const e of O.e) { ekle(e.p / 2, 'pirinc', e.m, .3, .2); ekle(e.p / 2, 'pirinc', e.m + 12, .72, .18); ekle(e.p / 2, 'fagot', e.m + 12, .4); }
    for (const b of i % 4 === 3 ? [0, 1, 2.5, 3] : [0, 1.5, 3]) (O.b9 && b > 2 ? [...O.v, O.b9] : O.v).forEach(m => ekle(b, 'pirinc', m, .42, b ? .13 : .22));
    for (let k = 0; k < 8; k++) { ekle(k / 2, 'piz', k % 2 ? O.b + (O.b > 54 ? 0 : 12) : O.b, k % 2 ? .38 : .6, .12); ekle(k / 2, 'davul', 0, k % 2 ? .28 : .5); ekle(k / 2 + .25, 'trampet', 0, k % 2 ? .4 : .28); ekle(k / 2, 'zilcik', 0, .4); }
    const kos = [...O.v.slice(0, 3), ...O.v.slice(0, 3).map(m => m + 12)].map(m => m + 12); for (let k = 0; k < 16; k++) { const j = (k + i * 3) % 10; ekle(k / 4, 'ksilo', kos[j < 6 ? j : 10 - j], .3); }
    if ((i & 3) === 3) for (let k = 0; k < 8; k++) ekle(3 + k / 8, 'trampet', 0, .14 + k * .03, 0, 1);
  }
  function menuOlcu(i) {
    const n = MENU[i >> 3] + (i & 7), A = SIRA[n], B = A.b, S = SIRA[MENU[((i + 1) % 32) >> 3] + ((i + 1) & 7)];
    for (const e of EZGI[n]) { const v = e.p === 0 ? 1.1 : e.p % 2 ? .82 : 1; ekle(e.p / 2, 'celesta', e.m, .56 * v); ekle(e.p / 2, 'kutu', e.m, (i > 15 ? .42 : .3) * v); }
    [0, 1, 2, 1, 2, 1, 2, 1].forEach((x, k) => ekle(k / 2, 'celesta', A.v[x], k ? .2 : .26));
    A.v.forEach(m => ekle(0, 'ped', m, .1)); ekle(0, 'piz', B[0], .72, .5); ekle(2, 'piz', B[1], .44, .4); if (i % 4 === 3) ekle(3.5, 'piz', B[2], .3, .2);
    if (INEN[n] && i > 15) ekle(0, 'celesta', INEN[n], .2); if (i > 7) { ekle(1, 'fircaUzun', 0, .17); ekle(3, 'fircaUzun', 0, .21); }
  }
  function yeniOlcu(t) {
    ob = t; oi = 0; uz = 4; olay = [];
    if (calan === 'menu') { tempo = 84; sallanma = .57; menuOlcu(yer.menu); yer.menu = (yer.menu + 1) % 32; }
    else if (ofke) { if (!ofkeli) { ofkeli = true; ofkeN = 0; } tempo = Math.max(150, 100 + kaos * .6); sallanma = .52; ofkeOlcu(ofkeN++); }
    else {
      if (ofkeli) { ofkeli = false; duraklama = 1; yer.oyun -= yer.oyun % 4; tempo = 100 + kaos * .6; katN = 0; dolgu = false; kat = yeniKat = hedefKat(); } // öfke geçti: bir ölçü utanç, sonra cümle başından
      if (duraklama) { duraklama = 0; sallanma = .5; for (let k = 0; k < 4; k++) ekle(k, k % 2 ? 'tak' : 'tik', 0, .3); [57, 56, 55, 52].forEach((m, k) => ekle(k, 'piz', m, .7 - k * .1, .2)); }
      else {
        if (dolgu) { kat = yeniKat; dolgu = false; katN = 0; }
        const h = hedefKat(); if (h !== kat && katN > 1) { if (h > kat) { yeniKat = h; dolgu = true; } else { kat = h; katN = 0; } }
        katN++; const ht = 100 + kaos * .6; tempo += kis(ht - tempo, -9, 9); sallanma = [.62, .6, .54][kat];
        oyunOlcu(yer.oyun, dolgu); yer.oyun = (yer.oyun + 1) % 48;
      }
    }
    vs = 60 / tempo; olay.sort((a, b) => a.b - b.b);
  }
  const hedefKat = () => kaos > (kat > 1 ? 55 : 62) ? 2 : kaos > (kat > 0 ? 25 : 32) ? 1 : 0; // inerken 7 puan geç bırakır, kat gidip gelmez
  function sus(s = .09) { // çalan müziği söndür
    if (!calan) return; const t = ac.currentTime; calan = null; olay = []; oi = 0; yavas(muz.gain, 0, t, s); bas = t + s * 5; for (const x of calanlar) { try { x.stop(bas); } catch {} }
  }
  function tik() {
    if (!ac) return; const an0 = an();
    if (ac.state !== 'running' || document.hidden) { sonSaat = -1; if (an0 - uyanAn > 1000) { uyanAn = an0; uyan(); } return; }
    const now = ac.currentTime; if (now === sonSaat) { if (an0 - sonAn > 2500) donuk = true; } else { sonSaat = now; sonAn = an0; donuk = false; }
    const hedef = ayar.muzik > 0 && ayar.acik ? istek : null;
    if (calan && calan !== hedef) sus();
    if (!calan) {
      if (!hedef || !calgiHazir || now < bas) return;
      calan = hedef; muz.gain.cancelScheduledValues(now); muz.gain.setValueAtTime(1, now + .02); ofkeli = false; duraklama = 0; dolgu = false; katN = 0; kat = yeniKat = hedefKat(); tempo = 100 + kaos * .6; yer[calan] -= yer[calan] % 4; yeniOlcu(now + .08); sonT = now;
    }
    for (let g = 0; g < 500; g++) {
      if (calan === 'oyun' && ofke && !ofkeli) { // öfke ölçüyü beklemez: ilk vuruşta keser
        const k = Math.max(1, Math.ceil((Math.max(sonT, now + .03) - ob) / vs + .01)); if (k < uz) { uz = k; olay = olay.slice(0, oi).concat(olay.slice(oi).filter(e => e.b < k - .3)); }
      }
      if (oi >= olay.length) { const s = ob + uz * vs; if (s > now + ILERI) break; yeniOlcu(Math.max(s, now + .04)); continue; }
      const e = olay[oi]; let t = ob + e.b * vs; if (t > now + ILERI) break;
      if (t < now - .02) { ob += now + .04 - t; t = now + .04; } // geç kaldık: yığma, kaldığın yerden sür
      oi++; sonT = Math.max(sonT, t);
      const kd = calan === 'menu' ? 1 : ofkeli ? .92 : [1, .93, .86][kat];
      nota(Math.max(now + .004, t + (e.b ? (Math.random() - .5) * (kat ? .008 : .013) : 0)), e.ad, e.m, e.v * kd * (.92 + Math.random() * .16), e.sure);
    }
  }
  function music(v) {
    const y = v === true ? 'oyun' : v === 'menu' || v === 'oyun' ? v : null; if (y && istek && y !== istek) yer[y] = 0;
    istek = y; if (y === 'menu') yer.oyun = 0; if (ac && ac.state === 'running' && calan && calan !== y) sus();
  }

  // ---------- Efekt çalma ----------
  let sayac = 0, kisSon = 0, kisDerin = 1;
  function cal(ad, o = {}) {
    const f = FX[ad]; if (!f) return; const t = ac.currentTime + .004; if (sonCalis[ad] && t - sonCalis[ad] < f.ara) return;
    if (ad === 'say') sayac = t - (sonCalis.say || -9) < 1.7 ? sayac + 1 : 0; sonCalis[ad] = t; // sayım her adımda tizleşir
    if (sesler.length >= 8) { // en önemsiz ve en eski ses yerini verir
      let z = null; for (const s of sesler) if (s.p <= f.p && (!z || s.p < z.p)) z = s; if (!z) return; sesler.splice(sesler.indexOf(z), 1); yavas(z.g.gain, 0, t, .008); try { z.s.stop(t + .05); } catch {}
    }
    const h = kis(o.rate || 1, .5, 2) * (ad === 'say' ? [1, 1.1225, 1.26][sayac % 3] : f.perde === 0 ? 1 : ar(.955, 1.045)), g = ac.createGain(), x = ornek[ad + '/' + (Math.random() * f.n | 0)], x0 = ornek[ad + '/0'], es = x && x0 && x.g ? kis(x0.g / x.g, .6, 1.6) : 1; // çeşitler eşit yükseklikte
    g.gain.setValueAtTime(f.v * es * kis(o.vol ?? 1, 0, 1.5) * ar(.92, 1.06), 0); g.connect(sfxYol[kis(Math.round((o.pan ?? ar(-.25, .25)) / .3) + 2, 0, 4)]);
    if (x) {
      const s = ac.createBufferSource(), k = { s, g, p: f.p }; s.buffer = x.buf; s.playbackRate.value = h; s.connect(g); s.start(t, x.o, x.d); sesler.push(k);
      s.onended = () => { s.onended = null; s.disconnect(); g.disconnect(); const i = sesler.indexOf(k); if (i >= 0) sesler.splice(i, 1); };
    } else { try { f.yaz(kalem(ac, g), t, Math.random() * f.n | 0); } catch {} setTimeout(() => g.disconnect(), f.sure * 1000 + 300); } // tampon hazır değilse canlı çiz
    if (f.kis) { // müziği kısa süre geri çek; üst üste binerse derin ve uzun olan kazanır
      const p = dal.gain, b = Math.max(t < kisSon ? kisSon : 0, t + f.kis[1]); kisDerin = t < kisSon ? Math.min(kisDerin, f.kis[0]) : f.kis[0]; kisSon = b;
      p.cancelScheduledValues(t); p.setTargetAtTime(kisDerin, t, .025); p.setTargetAtTime(1, b, .22);
    }
  }
  // o (isteğe bağlı): { pan: -1..1, vol: 0..1.5, rate: .5..2, titre: false }. Uzaktaki olay için vol'u düşür; .6 altı titretmez.
  function play(ad, o) {
    if (TITRE[ad] && !(o && (o.titre === false || o.vol < .6))) buzz(TITRE[ad]);
    if (!calan && (ad === 'win' || ad === 'lose' || ad === 'basla')) yer.oyun = 0; // maç bitti ya da başlıyor: ezgi baştan (moladan dönünce kaldığı cümleden)
    if (!ac || !FX[ad] || !ayar.acik || ayar.efekt <= 0) return;
    if (ac.state !== 'running') { bekleyen = { ad, o, an: an() }; return; }
    cal(ad, o);
  }
  function buzz(d) {
    if (!ayar.titresim || !navigator.vibrate || document.hidden) return; const u = navigator.userActivation; if (u && !u.hasBeenActive) return;
    try { navigator.vibrate(d); } catch {}
  }
  function set(o) {
    isle(o); sakla(); if (!ac) { if (ayar.acik) init(); } else { const t = ac.currentTime; yavas(sfx.gain, seviye(ayar.efekt), t, .03); yavas(sesV.gain, 1.3 * seviye(ayar.muzik), t, .03); yavas(ana.gain, ayar.acik ? 1 : 0, t, .02); if (ayar.acik) uyan(); else setTimeout(() => { if (ac && !ayar.acik) try { ac.suspend(); } catch {} }, 160); }
    return get();
  }
  const get = () => ({ ...ayar });
  return {
    init, play, music, set, get, buzz, toggle() { set({ acik: !ayar.acik }); return ayar.acik; }, get on() { return ayar.acik; },
    get chaos() { return kaos; }, set chaos(v) { kaos = kis(+v || 0, 0, 100); }, get rage() { return ofke; }, set rage(v) { ofke = !!v; },
  };
})();
