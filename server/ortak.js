// Worker ile Durable Object'lerin ortak yardımcıları
import { AYAR } from './ayar.js';

export const ALFABE = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // 31 harf: 0/O, 1/I/L karışmasın
const UYE_RE = /^[2-9A-HJKMNP-Z]{7}$/, ODA_RE = /^[2-9A-HJKMNP-Z]{5}$/;
export const uyeMi = s => typeof s === 'string' && UYE_RE.test(s);
export const odaMi = s => typeof s === 'string' && ODA_RE.test(s);

// Alfabeden yansız rastgele yazı
export function rastgele(n) {
  let s = '';
  while (s.length < n) for (const b of crypto.getRandomValues(new Uint8Array(n * 2))) if (b < 248 && s.length < n) s += ALFABE[b % 31];
  return s;
}
export const b64 = h => btoa(String.fromCharCode(...new Uint8Array(h))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const ozet = async s => b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
export function ayni(a, b) { // süre sızdırmayan karşılaştırma
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let f = 0; for (let i = 0; i < a.length; i++) f |= a.charCodeAt(i) ^ b.charCodeAt(i); return f === 0;
}

// --- kurtarma kodu: 7 harf üye id + 13 harf gizli bölüm (31^13, 64 bit), beşerli dört öbek ---
export const kurtarmaYaz = (id, gizli) => (id + gizli).match(/.{5}/g).join('-');
export function kurtarmaOku(s) {
  if (typeof s !== 'string' || s.length > 80) return null;
  const k = s.toUpperCase().replace(/[^0-9A-Z]/g, '');
  return k.length === 20 && [...k].every(c => ALFABE.includes(c)) ? { id: k.slice(0, 7), gizli: k.slice(7) } : null;
}

// --- takma ad ---
const KABA_ICINDE = ['orospu', 'orosbu', 'siktir', 'sikti', 'sikerim', 'sikeyim', 'sikis', 'yarrak', 'yarak', 'amcik', 'aminako', 'aminiko', 'gotver', 'gotos', 'pezevenk', 'kahpe', 'ibne', 'gavat', 'kaltak', 'surtuk', 'tassak', 'tasak', 'fuck', 'nigger', 'nigga', 'hitler', 'porno', 'pussy', 'whore', 'bitch', 'cunt', 'tecavuz'];
const KABA_TAM = ['amk', 'amq', 'aq', 'oc', 'mk', 'pic', 'got', 'sik', 'am', 'pust', 'nazi', 'penis', 'dick', 'cock', 'sex', 'seks', 'isis', 'isid', 'pkk', 'feto', 'picler', 'picsin'];
const RAKAM = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't' };
const sade = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
export function kabaMi(ad) {
  const d = sade(ad), harf = d.replace(/[013457]/g, c => RAKAM[c]), bitisik = harf.replace(/[^a-z]/g, ''), teke = s => s.replace(/(.)\1+/g, '$1'), tek = teke(bitisik);
  if (KABA_ICINDE.some(k => bitisik.includes(k) || tek.includes(teke(k)))) return true;
  return [bitisik, ...harf.split(/[^a-z]+/), ...d.split(/[^a-z]+/)].some(p => KABA_TAM.includes(p));
}
// Geçerliyse temiz adı, değilse null döndürür. Yalnız Latin harfleri: görünmez ve kılık değiştiren harf giremez.
export function adTemizle(s) {
  if (typeof s !== 'string' || s.length > 60) return null;
  const ad = s.normalize('NFKC').replace(/\s+/g, ' ').trim(), n = [...ad].length;
  if (n < 2 || n > 12 || !/^[\p{Script=Latin}0-9 _.\-]+$/u.test(ad) || !/[\p{L}0-9]/u.test(ad)) return null;
  if (ad.replace(/\D/g, '').length >= 7 || kabaMi(ad)) return null; // telefon ve kimlik numarası da girmesin
  return ad;
}
export const avMi = a => Number.isInteger(a) && a >= 0 && a <= 5;

// --- sınırlar ---
export class Kova { // bellekte jeton kovası: n birikir, saniyede sn dolar
  constructor({ n, sn }) { this.n = this.kap = n; this.sn = sn; this.t = Date.now(); }
  al() { const t = Date.now(); this.n = Math.min(this.kap, this.n + (t - this.t) / 1000 * this.sn); this.t = t; if (this.n < 1) return false; this.n--; return true; }
}
// Saklanan pencere sayacı [başlangıç, sayı]; hak bittiyse kalan saniye, yoksa 0
export function pencere(kap, ad, { n, sn }, adet = 1) {
  const t = Date.now(), p = kap[ad];
  if (!p || t - p[0] >= sn * 1000) { kap[ad] = [t, adet]; return 0; }
  if (p[1] + adet > n) return Math.max(1, Math.ceil((p[0] + sn * 1000 - t) / 1000));
  p[1] += adet; return 0;
}

// --- soket ---
export function yolla(ws, m) { try { if (ws.readyState === 1) ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch { /* kapanmış */ } }
export function kapat(ws, kod, neden) { try { ws.close(kod, neden); } catch { /* kapanmış */ } }
export const devMi = v => (typeof v === 'string' ? v.length : v.byteLength) > AYAR.mesajDev;
// Gelen ham mesaj → nesne. Bozuk ya da büyükse null.
export function coz(veri) {
  if (typeof veri !== 'string' || veri.length > AYAR.mesajBoy) return null;
  try { const m = JSON.parse(veri); return m && typeof m === 'object' && typeof m.t === 'string' ? m : null; } catch { return null; }
}
// Odaya ya da üyeye hiç uğramadan reddet: tarayıcı el sıkışma hatasını okuyamaz, bu yüzden açıp kapatırız
export function soketRet(err, kod = 4004) {
  const [c, s] = Object.values(new WebSocketPair()); s.accept();
  yolla(s, err === 'atildin' ? { t: 'atildin' } : { t: 'err', err }); kapat(s, kod, err);
  return new Response(null, { status: 101, webSocket: c });
}
export const PING = '{"t":"ping"}', PONG = '{"t":"pong"}';

export const kayit = (olay, ek) => console.log(JSON.stringify({ olay, ...ek })); // kişisel bilgi yazma
export const hataYaz = (yer, e) => console.error(JSON.stringify({ hata: yer, mesaj: String(e?.message || e).slice(0, 300), yigin: String(e?.stack || '').split('\n').slice(1, 4).join(' | ').slice(0, 400) }));
