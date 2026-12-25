// Yalnız test: sunucusuz geliştirme için sayfanın içinde çalışan sahte sunucu. Oyunla birlikte YAYINLANMAZ.
// window.__ayar ile kurulur, window.__m ile yönetilir (birini odaya sok, davet yolla, bağlantıyı kes...).
(() => {
  const A = window.__ayar = Object.assign({ sunucu: 'var', me: { id: 'HAYDAR7', name: 'Haydar', av: 0 }, list: [], istek: [], giden: [], hiz: 1, v: 1, gecikme: 30, odalar: {}, sayimMs: 1000 }, window.__ayar);
  try { const k = JSON.parse(localStorage.getItem('mock-me')); if (k) A.me = k; if (localStorage.getItem('mock-me') === 'null') A.me = null; } catch {}
  const sakla = () => localStorage.setItem('mock-me', JSON.stringify(A.me)), KOD = 'HAYDA-R7K2M-9PQRT-XYZ34';
  let oda = null, sosyal = null, odaWs = null, dongu = null;
  const yanit = (j, s = 200) => new Response(JSON.stringify(j), { status: s, headers: { 'content-type': 'application/json' } });
  const asil = window.fetch.bind(window);
  window.fetch = async (u, o = {}) => {
    const yol = new URL(u, document.baseURI).pathname, m = yol.match(/\/api\/(\w+)$/); if (!m) return asil(u, o); await new Promise(r => setTimeout(r, A.gecikme));
    if (A.sunucu === 'yok') return new Response('<h1>404</h1>', { status: 404, headers: { 'content-type': 'text/html' } }); if (A.sunucu === 'koptu') throw new TypeError('Failed to fetch');
    const g = o.body ? JSON.parse(o.body) : {};
    switch (m[1]) {
      case 'health': return yanit({ ok: true, v: A.v });
      case 'me': return A.me ? yanit({ me: A.me }) : yanit({ err: 'giris' }, 401);
      case 'register': if (/kaba/i.test(g.name)) return yanit({ err: 'ad' }, 400); A.me = { id: 'HAYDAR7', name: g.name, av: g.av }; sakla(); return yanit({ me: A.me, kurtarma: KOD });
      case 'recover': if (g.code.replace(/\W/g, '').length !== 20) return yanit({ err: 'kod' }, 400); A.me = { id: 'HAYDAR7', name: 'Haydar', av: 5 }; sakla(); return yanit({ me: A.me });
      case 'profile': A.me = { ...A.me, ...g }; sakla(); return yanit({ me: A.me });
      case 'recovery': return yanit({ kurtarma: 'YENI2-R7K2M-9PQRT-XYZ34' });
      case 'logout': case 'delete': A.me = null; sakla(); return yanit({ ok: true });
      case 'rooms': kur('K7M2P', g.night); return yanit({ code: 'K7M2P' });
    }
    return yanit({ err: 'yok' }, 404);
  };
  const kur = (code, night = 0) => { oda = { t: 'oda', code, host: null, st: 'lobi', night, bot: true, slots: [5, 0, 1, 2, 3].map(ch => ({ ch, p: null })), you: 0 }; };
  class WS {
    constructor(u) { this.u = String(u); this.readyState = 0; if (this.u.includes('/ws/me')) sosyal = this; else odaWs = this; setTimeout(() => { if (A.sunucu !== 'var') return this.kes(); this.readyState = 1; this.onopen?.({}); this.basla(); }, A.gecikme); }
    al(m) { const s = JSON.stringify(m); setTimeout(() => this.readyState === 1 && this.onmessage?.({ data: s }), 5); }
    kes(code = 1006) { if (this.readyState === 3) return; this.readyState = 3; this.onclose?.({ code }); }
    close() { this.readyState = 3; }
    basla() {
      if (this.u.includes('/ws/me')) { ark(); return; } const k = this.u.match(/room\/(\w+)/)[1];
      if (A.odalar[k]) { this.al(A.odalar[k] === 'atildin' ? { t: 'atildin' } : { t: 'err', err: A.odalar[k] }); return setTimeout(() => this.kes(4004), 10); }
      if (!oda || oda.code !== k) { kur(k); const p = { id: 'AYSE234', name: 'Ayşe', av: 1, on: 1 }; oda.slots[2].p = p; oda.slots[2].ch = 1; oda.host = p.id; } const v = oda.slots.findIndex(s => s.p?.id === A.me.id);
      if (v < 0) { const i = oda.host ? oda.slots.findIndex((s, i) => i && !s.p) : 0; oda.slots[i].p = { ...A.me, on: 1 }; oda.you = i; oda.host ||= A.me.id; } gonder(); if (oda.st === 'oyun') this.al(M.sonBasla); if (oda.st === 'son') this.al(M.sonMesaj);
    }
    send(s) { const m = JSON.parse(s); M.giden.push(m); if (this === sosyal) return sosyalMesaj(m); odaMesaj(m); }
  }
  const ark = () => sosyal?.al({ t: 'arkadas', list: A.list, istek: A.istek, giden: A.giden }), gonder = () => odaWs?.al(JSON.parse(JSON.stringify(oda)));
  function sosyalMesaj(m) {
    if (m.t === 'ping') sosyal.al({ t: 'pong' }); if (m.t === 'ekle') { if (m.id === 'YABANC2') A.giden = [...A.giden, m.id]; else if (/^(ZEYNEP|DENEME)/.test(m.id)) A.giden = [...A.giden, m.id]; else return sosyal.al({ t: 'err', err: 'yok', id: m.id }); ark(); }
    if (m.t === 'kabul') { const a = A.istek.find(a => a.id === m.id); A.istek = A.istek.filter(a => a.id !== m.id); A.list = [...A.list, { ...a, on: 1 }]; ark(); } if (m.t === 'ret') { A.istek = A.istek.filter(a => a.id !== m.id); ark(); } if (m.t === 'cikar' || m.t === 'engelle') { A.list = A.list.filter(a => a.id !== m.id); ark(); }
  }
  function odaMesaj(m) {
    if (!oda) return; const ben = () => oda.slots[oda.you];
    if (m.t === 'ping') odaWs.al({ t: 'pong', c: m.c }); if (m.t === 'otur' && !oda.slots[m.slot].p) { oda.slots[m.slot].p = ben().p; ben().p = null; oda.you = m.slot; gonder(); }
    if (m.t === 'ch') { const o = oda.slots.find((s, i) => i && s.ch === m.ch); if (o?.p) return odaWs.al({ t: 'err', err: 'ch-dolu' }); if (o) o.ch = ben().ch; ben().ch = m.ch; gonder(); } if (m.t === 'gece') { oda.night = m.n; gonder(); }
    if (m.t === 'at') { oda.slots.find(s => s.p?.id === m.id).p = null; gonder(); } if (m.t === 'ifade') odaWs.al({ t: 'ifade', slot: oda.you, e: m.e }); if (m.t === 'basla') M.sayim(); if (m.t === 'rovans') { oda.st = 'lobi'; gonder(); } if (m.t === 'i') M.kuyruk?.push(m); if (m.t === 'ayril') { clearInterval(dongu); oda = null; }
  }
  const M = window.__m = {
    A, giden: [], ark, gonder, get oda() { return oda; }, get odaWs() { return odaWs; }, get sosyal() { return sosyal; },
    katil(p, slot, ch) { oda.slots[slot].p = { on: 1, ...p }; if (ch != null) oda.slots[slot].ch = ch; gonder(); }, sahip(id) { oda.host = id; gonder(); }, ben(slot) { oda.slots[slot].p = oda.slots[oda.you].p; oda.slots[oda.you].p = null; oda.you = slot; gonder(); },
    davet: (from, room = 'ZZZ22') => sosyal.al({ t: 'davet', from, room }), davetret: (id, name) => sosyal.al({ t: 'davetret', id, name }), ifade: (slot, e) => odaWs.al({ t: 'ifade', slot, e }), at: () => { odaWs.al({ t: 'atildin' }); setTimeout(() => odaWs.kes(4003), 20); }, mesaj: m => odaWs.al(m), kop: () => { odaWs?.kes(); }, sunucu(d) { A.sunucu = d; if (d !== 'var') { sosyal?.kes(); odaWs?.kes(); } },
    sayim() { oda.st = 'sayim'; gonder(); [3, 2, 1].forEach((n, i) => setTimeout(() => odaWs.al({ t: 'say', n }), i * A.sayimMs)); setTimeout(() => oda && M.mac(), 3 * A.sayimMs); },
    mac() { // gerçek kurallarla maç; A.hiz ile hızlanır
      const { Sim } = NobetSim, { InputQueue, TICK, SNAP } = NobetNet, kim = oda.you === 0 ? 'doc' : 'k' + (oda.you - 1), sim = Sim.online({ night: oda.night, seed: 7, doc: { human: !!oda.slots[0].p, name: oda.slots[0].p?.name }, kids: oda.slots.slice(1).map(s => ({ ch: s.ch, human: !!s.p, name: s.p?.name })) }), q = M.kuyruk = new InputQueue(); let n = 0;
      for (const [i, s] of oda.slots.entries()) if (s.p && i !== oda.you) sim.setHuman(i ? 'k' + (i - 1) : 'doc', false); oda.st = 'oyun'; gonder(); odaWs.al(M.sonBasla = { t: 'basla', init: sim.initPack(), you: kim, tick: 0 });
      dongu = setInterval(() => { for (let i = 0; i < A.hiz && !sim.over; i++) { sim.step(TICK, { [kim]: q.next() }); if (++n % SNAP === 0 || sim.over) { odaWs.al({ t: 's', ...sim.pack(kim), ack: q.ack }); sim.clearEvents(); } } if (sim.over) { clearInterval(dongu); oda.st = 'son'; gonder(); const r = sim.result(); r.players.forEach((p, i) => { p.human = !!oda.slots[i].p; }); odaWs.al(M.sonMesaj = { t: 'son', sonuc: { ...r, slots: JSON.parse(JSON.stringify(oda.slots)) } }); } }, 1000 / 30);
    },
  };
  WS.OPEN = 1; window.WebSocket = WS;
})();
