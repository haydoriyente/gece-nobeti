// Test girişi: gerçek sunucuyu olduğu gibi çalıştırır; süreleri AYAR değişkeninden kısaltır,
// istek/yazma sayar ve nesneyi zorla yeniden başlatmaya izin verir. Yayına giden pakette bu dosya yoktur.
import { env as ortam } from 'cloudflare:workers';
import ana, { Uye as U, Oda as O, Sinir as S } from '../../server/index.js';
import { AYAR } from '../../server/ayar.js';
for (const [k, v] of Object.entries(ortam.AYAR || {})) AYAR[k] = v;

let say = {}, sarili = false; const art = k => { say[k] = (say[k] || 0) + 1; };
const bekle = ms => new Promise(r => setTimeout(r, Math.random() * ms));
const RPC = ['kur', 'kimlik', 'tanit', 'odaGiris', 'odaIzni', 'kurtar', 'profil', 'yeniKod', 'cikis', 'sil', 'tekOda', 'macIzni', 'cikar', 'anahtar', 'esle', 'davetGeldi', 'davetRet', 'bilgi', 'dene'];
function sar(Sinif, ad) {
  class T extends Sinif {
    constructor(ctx, env) {
      if (!sarili) { sarili = true; const K = Object.getPrototypeOf(ctx.storage.kv), D = Object.getPrototypeOf(ctx.storage), p = K.put, a = D.setAlarm; K.put = function (...x) { art('satir'); return p.apply(this, x); }; D.setAlarm = function (...x) { art('satir'); return a.apply(this, x); }; }
      super(ctx, env); art(ad + '.dogum'); art('dogum:' + ctx.id.name);
    }
    fetch(r) { art(ad + '.istek'); return super.fetch(r); }
    alarm() { art(ad + '.istek'); art(ad + '.alarm'); return super.alarm(); }
    webSocketMessage(w, m) { art(ad + '.mesaj'); return super.webSocketMessage(w, m); }
    _oldur() { this.ctx.abort('test'); }
    _karanlik() { this.sim.darkAt = 0; } // maç testi: elektrik erken gitsin
    async _depo() { return { v: this.ctx.storage.kv.get('u') || this.ctx.storage.kv.get('o') || this.ctx.storage.kv.get('s') || null, alarm: await this.ctx.storage.getAlarm() }; }
  }
  for (const r of RPC) if (Sinif.prototype[r]) T.prototype[r] = function (...a) {
    art(ad + '.istek'); art(ad + '.' + r); const is = () => Sinif.prototype[r].apply(this, a), g = AYAR.gecikme; if (!g) return is();
    return bekle(g).then(is).then(y => bekle(g).then(() => y)); // yavaş ve sırasız ağ
  };
  return T;
}
export const Uye = sar(U, 'uye'), Oda = sar(O, 'oda'), Sinir = sar(S, 'sinir');
export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.pathname === '/api/_test') {
      const n = u.searchParams.get('nesne'), ad = u.searchParams.get('ad'), is = u.searchParams.get('is');
      if (n) { const s = env[n].get(env[n].idFromName(ad)); try { return Response.json(await s[is]() ?? null); } catch (e) { return Response.json({ hata: String(e) }); } }
      const y = Response.json(say); if (u.searchParams.has('sifirla')) say = {}; return y;
    }
    art('worker'); return ana.fetch(req, env, ctx);
  },
};
