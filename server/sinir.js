// Ağ (IP) başına sayaç. Adı IP'nin gizli anahtarla alınmış özetidir (HMAC), IP hiçbir yere yazılmaz; iş bitince kendini siler.
// Anahtar ilk kullanımda rastgele üretilir ve adı 'anahtar' olan nesnede durur: elle kurulum gerekmez, özetten IP'ye dönülemez.
import { DurableObject } from 'cloudflare:workers';
import { AYAR } from './ayar.js';
import { pencere } from './ortak.js';

export class Sinir extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.s = ctx.storage.kv.get('s') || null; }
  anahtar() { let a = this.ctx.storage.kv.get('a'); if (!a) this.ctx.storage.kv.put('a', a = crypto.getRandomValues(new Uint8Array(32))); return a; }
  // Hak varsa 0, yoksa beklenecek saniye
  async dene(tur) {
    const kural = AYAR.ip[tur]; if (!kural) return 60;
    const yeni = !this.s; this.s ??= {};
    const bekle = pencere(this.s, tur, kural); if (bekle) return bekle;
    this.ctx.storage.kv.put('s', this.s);
    if (yeni) await this.ctx.storage.setAlarm(Date.now() + Math.max(...Object.values(AYAR.ip).map(k => k.sn)) * 1000);
    return 0;
  }
  async alarm() {
    const t = Date.now(), kalan = Object.entries(this.s || {}).filter(([ad, p]) => AYAR.ip[ad] && t - p[0] < AYAR.ip[ad].sn * 1000);
    if (!kalan.length) { this.s = null; await this.ctx.storage.deleteAll(); await this.ctx.storage.deleteAlarm(); return; }
    this.s = Object.fromEntries(kalan); await this.ctx.storage.setAlarm(Math.max(...kalan.map(([ad, p]) => p[0] + AYAR.ip[ad].sn * 1000)) + 1000);
  }
}
