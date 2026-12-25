// Gerçek Uye, Oda ve Worker sınıflarını wrangler olmadan, Node içinde çalıştıran sahte ortam.
// Hız ve kontrol için: binlerce rastgele sıralama, depolama hatası, https çerezi gibi durumlar burada denenir.
import { registerHooks } from 'node:module';
registerHooks({ resolve: (ad, b, sonraki) => ad === 'cloudflare:workers' ? { url: 'data:text/javascript,export class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}', shortCircuit: true } : sonraki(ad, b) });
globalThis.WebSocketRequestResponsePair ??= class {};
export const { Uye } = await import('../../server/uye.js'), { Oda } = await import('../../server/oda.js'), { Sinir } = await import('../../server/sinir.js'), { AYAR } = await import('../../server/ayar.js'), worker = (await import('../../server/index.js')).default;
Object.assign(AYAR, { ekleHak: { n: 1e9, sn: 600 }, engelleHak: { n: 1e9, sn: 600 }, sosyalHak: { n: 1e9, sn: 600 }, yayinHak: { n: 1e9, sn: 600 } });
export const bekle = ms => new Promise(r => setTimeout(r, ms));

export function soket(ek) {
  return { readyState: 1, ek, gelen: [], deserializeAttachment() { return structuredClone(this.ek); }, serializeAttachment(x) { this.ek = structuredClone(x); }, send(s) { const m = JSON.parse(s); this.gelen.push(m); if (m.t === 'arkadas') this.son = m; }, close(kod) { this.readyState = 3; this.kod = kod; } };
}
export function durumlu(Sinif, env, ad) { // tek nesne: depolama, alarm, soketler
  const kv = new Map(), n = { kv, sok: [], bozuk: false, yazma: 0 }; let z = null, alarm = null;
  const yaz = f => { if (n.bozuk) throw new Error('günlük yazma hakkı doldu'); n.yazma++; return f(); };
  const ctx = { id: { name: ad }, storage: { kv: { get: k => structuredClone(kv.get(k)), put: (k, v) => yaz(() => { kv.set(k, structuredClone(v)); }) }, getAlarm: async () => alarm, setAlarm: async t => yaz(() => { alarm = t; clearTimeout(z); z = setTimeout(() => { alarm = null; n.o.alarm(); }, Math.min(2 ** 31 - 1, Math.max(0, t - Date.now()))); z.unref?.(); }), deleteAlarm: async () => { alarm = null; clearTimeout(z); }, deleteAll: async () => { await bekle(1); yaz(() => kv.clear()); } }, getWebSockets: () => n.sok, setWebSocketAutoResponse() {}, getWebSocketAutoResponseTimestamp: () => null, waitUntil() {} };
  n.o = new Sinif(ctx, env); return n;
}
// Üyeler birbirine gecikmeli ve isteğe göre kayıplı bir ağdan ulaşır
export function dunya(rnd, kayip = 0) {
  const D = new Map(), iz = []; let yolda = 0;
  const ag = async f => { yolda++; try { await bekle(rnd() * 4); if (rnd() < kayip) throw new Error('ağ'); const y = structuredClone(await f()); await bekle(rnd() * 4); if (rnd() < kayip) throw new Error('ağ (yanıt)'); return y; } finally { yolda--; } };
  const env = { UYE: { idFromName: x => x, get: id => new Proxy({}, { get: (_, m) => (...a) => { const g = structuredClone(a); return ag(() => { const y = D.get(id)[m](...g); iz.push([id, m, JSON.stringify(g), JSON.stringify(y)]); return y; }); } }) }, ODA: { idFromName: x => x, get: kod => ({ cikar: async (...a) => { iz.push(['oda', kod, ...a]); } }) } };
  const ekle = id => {
    const n = durumlu(Uye, env, id), u = n.o, ws = soket({ h: 'h', bas: Date.now(), on: 1, y: 1, m: {} }); n.sok.push(ws); u.bellek = true; u.yayinda = 1; ws.son = { list: [], istek: [], giden: [] };
    D.set(id, u); u.kur(id, 'Ad' + id[6], 1, 'h', 'k'); return Object.assign(u, { ws, id_: id, n_: n });
  };
  return { ekle, iz, duzel() { kayip = 0; }, dur: async () => { do await bekle(3); while (yolda || [...D.values()].some(u => u.sira.size)); await bekle(2); } };
}
