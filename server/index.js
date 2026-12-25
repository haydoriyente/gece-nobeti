// Worker girişi: yollar, çerez, köken denetimi, paylaşım linkleri. Durum tutmaz.
import { BOLGE, SURUM } from './ayar.js';
import { adTemizle, avMi, b64, hataYaz, kurtarmaOku, kurtarmaYaz, odaMi, ozet, rastgele, soketRet, uyeMi } from './ortak.js';
export { Uye } from './uye.js';
export { Oda } from './oda.js';
export { Sinir } from './sinir.js';

const uye = (env, id) => env.UYE.get(env.UYE.idFromName(id), { locationHint: BOLGE });
const oda = (env, kod) => env.ODA.get(env.ODA.idFromName(kod), { locationHint: BOLGE });
const sinir = (env, ad) => env.SINIR.get(env.SINIR.idFromName(ad), { locationHint: BOLGE });

const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self' wss://*.workers.dev; manifest-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
const GUVENLIK = { 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'DENY', 'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()', 'strict-transport-security': 'max-age=31536000' };

const json = (o, durum = 200, ek) => new Response(JSON.stringify(o), { status: durum, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...GUVENLIK, ...ek } });
const KOD = { giris: 401, kod: 403, kilit: 429, cok: 429, yogun: 503 };
const sonuc = (r, ek) => r.err ? json(r, KOD[r.err] || 400, r.sn && { 'retry-after': String(r.sn) }) : json(r, 200, ek);

// --- çerez: "id.sır". __Host- öneki: yalnız https, yalnız bu adres; komşu alt alan adı üzerine yazamaz. Yerelde (http) düz ad. ---
const cerezAd = url => url.protocol === 'https:' ? '__Host-nb' : 'nb';
function cerezOku(req, url) {
  const on = cerezAd(url) + '=', c = (req.headers.get('cookie') || '').split(';').map(x => x.trim()).find(x => x.startsWith(on)), m = c && /^([2-9A-Z]{7})\.([A-Za-z0-9]{20,64})$/.exec(c.slice(on.length));
  return m && uyeMi(m[1]) ? { id: m[1], sir: m[2] } : null;
}
const cerez = (url, deger, sn) => ({ 'set-cookie': `${cerezAd(url)}=${deger}; Path=/; Max-Age=${sn}; HttpOnly; SameSite=Lax${url.protocol === 'https:' ? '; Secure' : ''}` });
const yeniCerez = (url, id, sir) => cerez(url, `${id}.${sir}`, 400 * 86400);
const silCerez = url => cerez(url, '', 0);

async function govde(req) { // en çok 2 KB okur; bozuksa null
  if (Number(req.headers.get('content-length') || 0) > 2048 || !req.body) return null;
  const r = req.body.getReader(), p = []; let n = 0;
  for (;;) { const { done, value } = await r.read(); if (done) break; if ((n += value.byteLength) > 2048) { r.cancel().catch(() => {}); return null; } p.push(value); }
  try { const j = JSON.parse(await new Blob(p).text()); return j && typeof j === 'object' && !Array.isArray(j) ? j : null; } catch { return null; }
}
let anahtar = null; // HMAC anahtarı; Worker belleğinde kalır, ilk seferde Sinir nesnesinden gelir
async function ipHak(req, env, tur) { // IP'nin kendisi hiçbir yere yazılmaz
  const ip = req.headers.get('cf-connecting-ip') || 'yok', ag = ip.includes('.') ? ip.slice(ip.lastIndexOf(':') + 1) : ip.includes(':') ? obek(ip) : ip;
  anahtar ??= await crypto.subtle.importKey('raw', await sinir(env, 'anahtar').anahtar(), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return sinir(env, b64(await crypto.subtle.sign('HMAC', anahtar, new TextEncoder().encode(ag)))).dene(tur);
}
// IPv6'nın /48 öbeği: bir aboneye bütün bir /64 ya da /56 verilir, tek tek saymak sınırı boşa çıkarır
function obek(ip) { const [a, b] = ip.split('::'), s = a.split(':').filter(Boolean), t = (b || '').split(':').filter(Boolean); if (b !== undefined) while (s.length + t.length < 8) s.push('0'); return [...s, ...t].slice(0, 3).map(x => x.replace(/^0+(?=.)/, '').toLowerCase()).join(':'); }

const UCLAR = {
  __proto__: null,
  async register({ req, env, url, k, g }) {
    if (k) { const me = await uye(env, k.id).kimlik(await ozet(k.sir)); if (me) return json({ me }); }
    const name = adTemizle(g.name); if (!name) return json({ err: 'ad' }, 400); if (!avMi(g.av)) return json({ err: 'av' }, 400);
    const sn = await ipHak(req, env, 'kayit'); if (sn) return sonuc({ err: 'cok', sn });
    const sir = rastgele(32), gizli = rastgele(13), h = await ozet(sir);
    for (let n = 0; n < 5; n++) { const id = rastgele(7); if (await uye(env, id).kur(id, name, g.av, h, await ozet(id + gizli))) return json({ me: { id, name, av: g.av }, kurtarma: kurtarmaYaz(id, gizli) }, 200, yeniCerez(url, id, sir)); }
    return json({ err: 'yogun' }, 503);
  },
  async recover({ req, env, url, g }) {
    const c = kurtarmaOku(g.code); if (!c) return json({ err: 'kod' }, 403);
    const sir = rastgele(32), r = await uye(env, c.id).kurtar(await ozet(c.id + c.gizli), await ozet(sir)); if (r.me) return sonuc(r, yeniCerez(url, c.id, sir));
    const sn = await ipHak(req, env, 'kurtar'); return sonuc(sn ? { err: 'cok', sn } : r); // yalnız yanlış denemeler sayılır: ağını paylaşan biri doğru kodu engelleyemez
  },
  async profile({ env, k, h, g }) {
    const p = {}; if (g.name !== undefined) { p.name = adTemizle(g.name); if (!p.name) return json({ err: 'ad' }, 400); } if (g.av !== undefined) { if (!avMi(g.av)) return json({ err: 'av' }, 400); p.av = g.av; }
    return sonuc(await uye(env, k.id).profil(h, p));
  },
  async recovery({ env, k, h }) { const gizli = rastgele(13), r = await uye(env, k.id).yeniKod(h, await ozet(k.id + gizli)); return sonuc(r.err ? r : { kurtarma: kurtarmaYaz(k.id, gizli) }); },
  async logout({ env, url, k, h }) { await uye(env, k.id).cikis(h); return json({ ok: true }, 200, silCerez(url)); },
  async delete({ env, url, k, h }) { const r = await uye(env, k.id).sil(h); return r.err ? sonuc(r) : json({ ok: true }, 200, silCerez(url)); }, // silinemezse çerez durur, kişi yeniden dener
  async rooms({ env, k, h, g }) {
    const night = g.night ?? 0; if (!Number.isInteger(night) || night < 0 || night > 2) return json({ err: 'bicim' }, 400);
    for (let n = 0; n < 5; n++) { const code = rastgele(5), r = await uye(env, k.id).odaIzni(h, code); if (r.err) return sonuc(r); if (await oda(env, code).kur(code, r.kart, night)) return json({ code }); }
    return json({ err: 'yogun' }, 503);
  },
};
const UYESIZ = new Set(['register', 'recover']);

async function api(req, env, url) {
  const ad = url.pathname.slice(5), k = cerezOku(req, url);
  if (ad === 'health') return json({ ok: true, v: SURUM });
  if (ad === 'me') {
    if (req.method !== 'GET') return json({ err: 'yontem' }, 405); if (!k) return json({ err: 'giris' }, 401);
    const me = await uye(env, k.id).kimlik(await ozet(k.sir)); return me ? json({ me }) : json({ err: 'giris' }, 401, silCerez(url));
  }
  const is = UCLAR[ad]; if (!is) return json({ err: 'yok' }, 404); if (req.method !== 'POST') return json({ err: 'yontem' }, 405);
  if (req.headers.get('origin') !== url.origin) return json({ err: 'koken' }, 403);
  const g = await govde(req); if (!g) return json({ err: 'bicim' }, 400);
  if (!UYESIZ.has(ad) && !k) return json({ err: 'giris' }, 401);
  return is({ req, env, url, k, g, h: k && await ozet(k.sir) });
}

async function soket(req, env, url, ctx) {
  if (req.headers.get('upgrade')?.toLowerCase() !== 'websocket') return json({ err: 'bicim' }, 426);
  if (req.headers.get('origin') !== url.origin) return json({ err: 'koken' }, 403);
  const k = cerezOku(req, url), kod = url.pathname.startsWith('/ws/room/') ? url.pathname.slice(9).toUpperCase() : null;
  if (kod === null && url.pathname !== '/ws/me') return json({ err: 'yok' }, 404);
  if (!k) return soketRet('uye', 4010); const h = await ozet(k.sir), ac = ek => new Request('https://ic/ws', { headers: { upgrade: 'websocket', ...ek } });
  if (kod === null) return uye(env, k.id).fetch(ac({ 'x-ozet': h }));
  if (!odaMi(kod)) return soketRet('yok');
  const g = await uye(env, k.id).odaGiris(h, kod); if (!g) return soketRet('uye', 4010); if (g === 'cok') return soketRet('cok', 4008);
  const y = await oda(env, kod).fetch(ac({ 'x-uye': encodeURIComponent(JSON.stringify(g.kart)) }));
  if (g.diger && y.headers.get('x-girdi')) ctx.waitUntil(uye(env, k.id).tekOda(kod)); // başka odada da yeri vardı: oradan kalksın
  return y;
}

// Davet linki: aynı sayfa, paylaşım başlığı davet edene göre
async function paylas(req, env, url) {
  const tur = url.pathname[1], kod = url.pathname.slice(3).replace(/\/$/, '').toUpperCase();
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405, headers: GUVENLIK });
  if (!(tur === 'o' ? odaMi : uyeMi)(kod)) return Response.redirect(url.origin + '/', 302);
  let baslik = 'MANIGHT: yatağın hazır', aciklama = 'Bir doktor, dört uykusuz çocuk. Linke dokun, telefondan hemen katıl.';
  try {
    if (tur === 'o') { const b = await oda(env, kod).bilgi(); if (b?.host) baslik = `${b.host} seni MANIGHT oynamaya çağırıyor`; if (b) aciklama = `Oda ${kod}. ${b.bos ? `${b.bos} boş yatak var, ` : ''}linke dokun, telefondan hemen katıl.`; else aciklama = 'Bu oda kapanmış olabilir. Linke dokun, yenisini sen aç.'; }
    else { const u = await uye(env, kod).tanit(); if (u) { baslik = `${u.name} seni arkadaş eklemek istiyor`; aciklama = 'MANIGHT: bir doktor, dört uykusuz çocuk. Telefondan oynanan ücretsiz parti oyunu.'; } }
  } catch (e) { hataYaz('paylas', e); } // başlık süs: sayfa yine açılsın
  const s = await env.ASSETS.fetch(new Request(url.origin + '/')); if (!s.ok) return s;
  const yaz = deger => ({ element(e) { e.setAttribute('content', deger); } }), tam = { element(e) { try { const u = new URL(e.getAttribute('content'), url.origin + '/'); e.setAttribute('content', url.origin + u.pathname + u.search); } catch { /* olduğu gibi kalsın */ } } };
  const y = new HTMLRewriter().on('head', { element(e) { e.prepend(`<base href="/"><meta property="og:url" content="${url.origin}/${tur}/${kod}"><meta name="robots" content="noindex">`, { html: true }); } })
    .on('title', { element(e) { e.setInnerContent(baslik); } }).on('meta[property="og:title"],meta[name="twitter:title"]', yaz(baslik)).on('meta[property="og:description"],meta[name="description"],meta[name="twitter:description"]', yaz(aciklama))
    .on('meta[property="og:image"],meta[name="twitter:image"]', tam).transform(s);
  return new Response(y.body, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'content-security-policy': CSP, ...GUVENLIK } });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), y = url.pathname;
    try {
      if (y.startsWith('/api/')) return await api(req, env, url);
      if (y.startsWith('/ws/')) return await soket(req, env, url, ctx);
      if (y.startsWith('/o/') || y.startsWith('/e/')) return await paylas(req, env, url);
      return new Response('Bulunamadı', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8', ...GUVENLIK } });
    } catch (e) { // en olası neden: günlük hak doldu ya da nesne o an yeniden başlıyor
      hataYaz('worker ' + y.split('/')[1], e); return json({ err: 'yogun' }, 503, { 'retry-after': '5' });
    }
  },
};
