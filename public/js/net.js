// Sunucu bağlantısı: üyelik (HTTP), çevrimiçi durumu (ws/me) ve oda (ws/room/KOD).
// Sunucu yoksa (GitHub Pages) Net.ready false döner, oyun tek başına oynanır.
const Net = (() => {
  const BEKLE = [400, 900, 1800, 3500, 7000, 12000, 20000]; // yeniden bağlanma aralıkları (ms)
  const dinle = new Map();
  const on = (t, f) => { if (!dinle.has(t)) dinle.set(t, new Set()); dinle.get(t).add(f); return () => off(t, f); };
  const off = (t, f) => { dinle.get(t)?.delete(f); };
  const emit = (t, m) => { for (const f of [...(dinle.get(t) || [])]) try { f(m); } catch (e) { console.error(e); } };
  const hata = (err, http = 0, sn = 0) => Object.assign(new Error(err), { err, http, sn });
  const depo = (d, k, v) => { try { if (v === undefined) return d.getItem(k); v === null ? d.removeItem(k) : d.setItem(k, v); } catch {} return null; };
  const yerel = (k, v) => depo(localStorage, k, v), oturum = (k, v) => depo(sessionStorage, k, v);
  const oku = k => { try { return JSON.parse(yerel(k)); } catch { return null; } };

  let durum = 'bekliyor'; // 'var' | 'yok' (bu adreste sunucu hiç yok) | 'koptu' (şu an ulaşılamıyor)
  let surum = null, me = null, friends = { list: [], istek: [], giden: [] }, room = null, rtt = 0, onNe = 1;

  // --- HTTP ---
  const adres = y => new URL(y, document.baseURI);
  async function api(yol, govde, sure = 9000) {
    const c = new AbortController(), z = setTimeout(() => c.abort(), sure);
    try {
      const r = await fetch(adres('api/' + yol), { cache: 'no-store', credentials: 'same-origin', signal: c.signal, ...(govde && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(govde) }) });
      let j = null; if ((r.headers.get('content-type') || '').includes('json')) j = await r.json().catch(() => null);
      if (!j) throw hata(r.status >= 500 || r.status === 429 ? 'sunucu' : 'sunucusuz', r.status);
      if (!r.ok || j.err) throw hata(j.err || 'sunucu', r.status, j.sn);
      return j;
    } catch (e) { throw e.err ? e : hata('baglanti'); } finally { clearTimeout(z); }
  }
  function benim(m) { // üye bilgisini sakla ki bir dahaki açılış beklemesin
    me = m; if (m) yerel('nb-ben', JSON.stringify({ id: m.id, name: m.name, av: m.av })); emit('me', me); if (m) sosyalAc(); else sosyal?.kapat();
  }

  let yoklama = null, yokZ = 0, yokN = 0;
  function yokla() {
    if (yoklama) return yoklama; clearTimeout(yokZ);
    if (!/^http/.test(location.protocol)) { durum = 'yok'; return Promise.resolve(false); }
    return yoklama = (async () => {
      const eski = durum;
      try {
        const [h, u] = await Promise.all([api('health', null, 6000), api('me', null, 6000).catch(e => e)]);
        if (u instanceof Error && u.http !== 401) throw u;
        durum = 'var'; yokN = 0;
        if (surum != null && h.v !== surum) emit('surum', h.v); surum ??= h.v;
        if (u instanceof Error) { if (me || eski !== 'var') benim(null); } else if (!me || me.id !== u.me.id || me.name !== u.me.name || me.av !== u.me.av) benim(u.me);
      } catch (e) {
        durum = e.err === 'sunucusuz' ? 'yok' : 'koptu';
        if (durum === 'koptu') yokZ = setTimeout(yokla, BEKLE[Math.min(BEKLE.length - 1, 2 + yokN++)]);
      }
      yoklama = null; if (durum !== eski) emit('sunucu', durum); return durum === 'var';
    })();
  }

  // --- kopunca kendi kendine yeniden bağlanan soket ---
  function hat(yol, o) {
    let ws = null, z = 0, n = 0, bitti = false, son = 0;
    const birak = () => { const w = ws; ws = null; if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch {} } };
    const dustu = e => { if (bitti) return; birak(); clearTimeout(z); if (o.dustu?.(e, n) === false) return; z = setTimeout(ac, BEKLE[Math.min(BEKLE.length - 1, n++)] * (.75 + Math.random() * .5)); };
    function ac() {
      clearTimeout(z); if (bitti || ws) return;
      const u = adres(yol); u.protocol = u.protocol === 'https:' ? 'wss:' : 'ws:';
      let w; try { w = ws = new WebSocket(u); } catch { return dustu({}); }
      const asim = setTimeout(() => w === ws && w.readyState !== 1 && dustu({}), 9000);
      w.onopen = () => { clearTimeout(asim); son = Date.now(); o.acildi?.(); };
      w.onmessage = e => { if (w !== ws) return; son = Date.now(); let m; try { m = JSON.parse(e.data); } catch { return; } if (m.t !== 'err') n = 0; o.mesaj(m); };
      w.onclose = w.onerror = e => { clearTimeout(asim); if (w === ws) dustu(e); };
    }
    ac();
    return {
      yolla(m) { if (!ws || ws.readyState !== 1) return false; ws.send(JSON.stringify(m)); return true; },
      acik: () => !!ws && ws.readyState === 1, son: () => son,
      hemen() { if (!ws) { n = 0; ac(); } }, yenile() { birak(); n = 0; ac(); },
      kapat() { bitti = true; clearTimeout(z); birak(); },
    };
  }

  // --- arkadaşlar, davetler ---
  let sosyal = null, kuyruk = [];
  function sosyalAc() {
    if (sosyal) return;
    let ilk = true;
    sosyal = hat('ws/me', {
      acildi() { if (onNe !== 1) sosyal.yolla({ t: 'durum', on: onNe }); const k = kuyruk; kuyruk = []; k.forEach(m => sosyal.yolla(m)); if (!ilk) yokla(); ilk = false; },
      mesaj(m) { if (m.t === 'pong') return; if (m.t === 'arkadas') friends = { list: m.list || [], istek: m.istek || [], giden: m.giden || [] }; if (m.t !== 'err') emit(m.t, m); else if (m.err === 'uye') yokla(); else emit('sosyalerr', m); },
      dustu(e, n) { if (n >= 2) yokla(); },
    });
    const z = setInterval(() => { if (!sosyal?.acik()) return; if (Date.now() - sosyal.son() > 60000) return sosyal.yenile(); sosyal.yolla({ t: 'ping' }); }, 25000);
    const k = sosyal.kapat; sosyal.kapat = () => { k(); clearInterval(z); sosyal = null; friends = { list: [], istek: [], giden: [] }; emit('arkadas', friends); };
  }
  function social(m) { if (m.t === 'durum') onNe = m.on; if (sosyal?.yolla(m)) return true; if (m.t !== 'durum' && kuyruk.length < 20) kuyruk.push(m); return false; }

  // --- oda ---
  let oda = null, giris = null, kod = null, girdi = false, taze = true, pingZ = 0, kopuk = 0;
  const SON = ['yok', 'dolu', 'uye', 'kapandi', 'cok']; // girişte gelirse oda bizim için kapalıdır
  function odaBitti(neden) { // oda bizim için kapandı: kod, atılma, silinme
    oda?.kapat(); oda = null; clearInterval(pingZ); room = null; kopuk = 0; const k = kod; kod = null; oturum('nb-oda', null);
    if (giris) { const g = giris; giris = null; g.ret(hata(neden)); } else emit('odabitti', { neden, code: k });
  }
  function join(k) {
    k = String(k || '').toUpperCase(); if (kod === k && room) return Promise.resolve(room);
    if (oda) leave(); kod = k; girdi = false; kopuk = 0; oturum('nb-oda', k);
    const soz = new Promise((tamam, ret) => { giris = { tamam, ret }; });
    oda = hat('ws/room/' + encodeURIComponent(k), {
      acildi() { taze = true; olc(); },
      mesaj(m) {
        if (m.t === 'oda') {
          room = m; taze = false; if (kopuk) { kopuk = 0; emit('baglandi'); }
          girdi = true; if (giris) { const g = giris; giris = null; emit('oda', m); g.tamam(m); return; }
        } else if (m.t === 'pong') { const s = performance.now() - m.c; rtt = rtt ? rtt * .7 + s * .3 : s; }
        else if (m.t === 'atildin') return odaBitti('atildin');
        else if (m.t === 'err' && (m.err === 'baska' || (taze && SON.includes(m.err)))) return odaBitti(m.err);
        emit(m.t, m);
      },
      dustu(e, n) {
        if (giris && n >= 3) { odaBitti('baglanti'); return false; } // ilk girişte uzun bekletme
        if (!girdi) return; if (!kopuk) { kopuk = Date.now(); emit('kopma'); }
        if (Date.now() - kopuk > 180000) { odaBitti('koptu'); return false; }
      },
    });
    clearInterval(pingZ); pingZ = setInterval(nabiz, 2000); return soz;
  }
  const olc = () => oda?.yolla({ t: 'ping', c: Math.round(performance.now()) });
  let vurus = 0;
  function nabiz() { // maçta 2, lobide 10 sn'de bir; ses gelmezse hattı yenile
    if (!oda || document.hidden) return; const oyun = room?.st === 'oyun', sessiz = Date.now() - oda.son();
    if (oda.acik() && sessiz > (oyun ? 5000 : 25000)) { if (!kopuk) { kopuk = Date.now(); emit('kopma'); } return oda.yenile(); }
    if (oyun || ++vurus % 5 === 0) olc();
  }
  function leave() { if (!oda) return; oda.yolla({ t: 'ayril' }); oda.kapat(); oda = null; giris?.ret(hata('ayrildi')); giris = null; clearInterval(pingZ); room = null; kod = null; kopuk = 0; oturum('nb-oda', null); emit('ayrildi'); }
  async function createRoom(night = 0) { const { code } = await api('rooms', { night }); await join(code); return code; }

  // --- telefon uyudu / internet geldi ---
  let gizli = 0;
  const uyan = () => { if (durum === 'koptu') yokla(); sosyal?.hemen(); oda?.hemen(); };
  addEventListener('online', uyan);
  addEventListener('pageshow', e => { if (e.persisted) uyan(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { gizli = Date.now(); return; }
    uyan(); const ara = gizli ? Date.now() - gizli : 0; gizli = 0;
    if (ara > 45000) sosyal?.yenile(); // uzun uykudan sonra soket ölü kalabiliyor
    if (oda?.acik()) { const o = oda, t = Date.now(); olc(); setTimeout(() => { if (oda === o && !document.hidden && o.acik() && o.son() < t) o.yenile(); }, 2500); }
  });

  const kodSakla = j => { if (j.kurtarma) yerel('nb-kod', j.kurtarma); return j; };
  const unut = () => { for (const k of ['nb-ben', 'nb-kod', 'nb-kodgor']) yerel(k, null); leave(); benim(null); };
  const ready = window.NOBET?.gidiyor ? new Promise(() => {}) : yokla();
  return {
    on, off, ready, social, join, leave, createRoom, retry: yokla,
    send: m => !!oda?.yolla(m),
    register: async (name, av) => { const j = kodSakla(await api('register', { name, av })); benim(j.me); return j; },
    recover: async code => { const j = await api('recover', { code }); yerel('nb-kod', null); benim(j.me); return j; },
    profile: async p => { const j = await api('profile', p); benim(j.me); return j; },
    newRecovery: async () => kodSakla(await api('recovery', {})).kurtarma,
    logout: async () => { await api('logout', {}); unut(); },
    remove: async () => { await api('delete', {}); unut(); },
    get me() { return me; }, get friends() { return friends; }, get room() { return room; }, get rtt() { return Math.round(rtt); },
    get state() { return durum; }, get lost() { return !!kopuk; },
    get last() { return oku('nb-ben'); }, get recovery() { return yerel('nb-kod'); }, get pending() { return oturum('nb-oda'); },
  };
})();
window.Net = Net;
