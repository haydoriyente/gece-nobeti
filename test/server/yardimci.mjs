// Gerçek sunucuyu (wrangler dev) açar ve gerçek HTTP/WebSocket ile konuşan sahte üyeler sağlar
import { spawn } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as uyu } from 'node:timers/promises';
import WebSocket from 'ws';
export { uyu };
export const KOK = resolve(import.meta.dirname, '../..');
const bosPort = () => new Promise((t, r) => { const s = createServer(); s.on('error', r); s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => t(port)); }); });
export const yapilandirma = () => JSON.parse(readFileSync(join(KOK, 'wrangler.jsonc'), 'utf8').replace(/^\s*\/\/.*$/gm, ''));

const acik = new Set(); process.on('exit', () => { for (const p of acik) try { process.kill(-p.pid, 'SIGKILL'); } catch { /* bitmiş */ } });
// gercek: true → depodaki wrangler.jsonc aynen; değilse test girişi + kısa süreler
export async function sunucu({ ayar = {}, gercek = false, kalici = null } = {}) {
  const dizin = mkdtempSync(join(tmpdir(), 'nobet-')), depo = kalici || join(dizin, 'depo'), port = await bosPort(); let conf;
  // Kopya üzerinde çalış: wrangler dev dosya değişince sunucuyu yeniden başlatır, test sürerken biri dosya kaydedebilir
  for (const y of ['public', 'server', 'test/server/giris.mjs', 'wrangler.jsonc']) cpSync(join(KOK, y), join(dizin, 'depo-kopya', y), { recursive: true }); conf = join(dizin, 'depo-kopya', 'wrangler.jsonc');
  if (!gercek) { const c = yapilandirma(); c.main = './test/server/giris.mjs'; c.vars = { AYAR: ayar }; writeFileSync(conf, JSON.stringify(c)); }
  const p = spawn(process.execPath, [join(KOK, 'node_modules/wrangler/bin/wrangler.js'), 'dev', '--local', '--config', conf, '--port', String(port), '--ip', '127.0.0.1', '--inspector-port', '0', '--persist-to', depo, '--show-interactive-dev-session=false', '--live-reload=false'],
    { cwd: join(dizin, 'depo-kopya'), detached: true, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, WRANGLER_SEND_METRICS: 'false', WRANGLER_HIDE_BANNER: 'true', CI: '1', NO_COLOR: '1' } });
  acik.add(p); const s = { url: `http://127.0.0.1:${port}`, port, log: '', kalici: depo }; for (const y of [p.stdout, p.stderr]) y.on('data', d => { s.log += d; });
  s.dur = async sakla => { if (p.exitCode === null && !p.signalCode) { const b = new Promise(r => p.once('exit', r)); try { process.kill(-p.pid, 'SIGTERM'); } catch { /* bitmiş */ } await Promise.race([b, uyu(3000)]); } try { process.kill(-p.pid, 'SIGKILL'); } catch { /* bitmiş */ } acik.delete(p); if (!sakla) rmSync(dizin, { recursive: true, force: true }); };
  s.say = async sifirla => (await fetch(s.url + '/api/_test' + (sifirla ? '?sifirla=1' : ''))).json();
  s.nesne = async (n, ad, is) => (await fetch(`${s.url}/api/_test?nesne=${n}&ad=${ad}&is=${is}`)).json();
  for (let n = 0; n < 240; n++) { if (p.exitCode !== null) break; try { const r = await fetch(s.url + '/api/health'); if (r.ok) return s; } catch { /* daha açılmadı */ } await uyu(250); }
  await s.dur(); throw new Error('sunucu açılmadı:\n' + s.log.slice(-3000));
}

export class Hat { // bir soket ve gelen kutusu
  constructor(url, cerez, origin) {
    this.gelen = []; this.hepsi = 0; this.sayi = {}; this.kapali = null; this.bayt = 0;
    const h = {}; if (cerez) h.cookie = cerez; if (origin) h.origin = origin;
    this.ws = new WebSocket(url.replace('http', 'ws'), { headers: h });
    this.acildi = new Promise((t, r) => { this.ws.on('open', t); this.ws.on('error', r); this.ws.on('unexpected-response', (q, y) => r(Object.assign(new Error('http ' + y.statusCode), { http: y.statusCode }))); }); this.acildi.catch(() => {});
    this.ws.on('message', d => { const s = String(d), m = JSON.parse(s); this.hepsi++; this.bayt += s.length; this.sayi[m.t] = (this.sayi[m.t] || 0) + 1; this.son = m; if (m.t === 'oda') this.oda = m; if (m.t === 'arkadas') this.ark = m; if (this.her) this.her(m); if (m.t !== 's') this.gelen.push(m); });
    this.kapandi = new Promise(t => this.ws.on('close', (kod, n) => { this.kapali = { kod, neden: String(n) }; t(this.kapali); }));
  }
  // Uyan ilk mesajı bekler, ondan öncekileri atar
  bekle(f, ms = 6000) {
    const ad = typeof f === 'string' ? f : f.toString().slice(0, 90), u = typeof f === 'string' ? m => m.t === f : f;
    return new Promise((t, r) => {
      const dene = () => { const i = this.gelen.findIndex(u); if (i < 0) return false; const m = this.gelen[i]; this.gelen.splice(0, i + 1); t(m); return true; };
      if (dene()) return; const z = setTimeout(() => { clearInterval(v); r(new Error(`beklenen gelmedi: ${ad}; son: ${JSON.stringify(this.son)?.slice(0, 300)} kapali: ${JSON.stringify(this.kapali)}`)); }, ms), v = setInterval(() => { if (dene()) { clearTimeout(z); clearInterval(v); } }, 10);
    });
  }
  yolla(m) { this.ws.send(typeof m === 'string' ? m : JSON.stringify(m)); return this; }
  kes() { this.ws.terminate(); } // ağ koptu: kapanış el sıkışması yok
  async kapat() { this.ws.close(1000); await this.kapandi; }
}

export class Kisi {
  constructor(s, ad = 'Test', av = 0) { this.s = s; this.ad = ad; this.av = av; this.cerez = null; }
  async api(yol, govde, { origin = this.s.url, method = govde === undefined ? 'GET' : 'POST', ham = false, ...h } = {}) {
    const basl = { ...h }; if (this.cerez) basl.cookie = this.cerez; if (origin && method !== 'GET') basl.origin = origin; if (govde !== undefined) basl['content-type'] = 'application/json';
    const r = await fetch(this.s.url + '/api/' + yol, { method, headers: basl, body: govde === undefined ? undefined : ham ? govde : JSON.stringify(govde), redirect: 'manual' });
    const c = r.headers.get('set-cookie'); if (c) { this.sonCerez = c; const v = c.split(';')[0]; this.cerez = v === 'nb=' ? null : v; }
    const j = await r.json().catch(() => null); return { kod: r.status, j, h: r.headers };
  }
  async kayit() { const r = await this.api('register', { name: this.ad, av: this.av }); if (!r.j?.me) throw new Error('kayıt olmadı ' + JSON.stringify(r)); this.me = r.j.me; this.id = r.j.me.id; this.kurtarma = r.j.kurtarma; return this; }
  hat(yol, origin = this.s.url) { return new Hat(this.s.url + yol, this.cerez, origin); }
  async sosyal() { this.sh = this.hat('/ws/me'); await this.sh.acildi; await this.sh.bekle('arkadas'); return this.sh; }
  async odaya(kod) { const h = this.oh = this.hat('/ws/room/' + kod); await h.acildi; await h.bekle(m => m.t === 'oda' || m.t === 'err' || m.t === 'atildin'); return h; }
  async odaAc(night = 0) { const r = await this.api('rooms', { night }); if (!r.j?.code) throw new Error('oda açılmadı ' + JSON.stringify(r)); return r.j.code; }
}
export const uyeler = (s, ...adlar) => Promise.all(adlar.map((a, i) => new Kisi(s, a, i % 5).kayit()));
export async function dostYap(a, b) { a.sh.yolla({ t: 'ekle', id: b.id }); await b.sh.bekle(m => m.t === 'arkadas' && m.istek.some(x => x.id === a.id)); b.sh.yolla({ t: 'kabul', id: a.id }); await Promise.all([a, b].map((x, i) => x.sh.bekle(m => m.t === 'arkadas' && m.list.some(y => y.id === [b, a][i].id && y.on)))); }
export async function olana(f, ms = 5000, ad = f.toString().slice(0, 80)) { const t = Date.now(); for (;;) { const v = await f(); if (v) return v; if (Date.now() - t > ms) throw new Error('olmadı: ' + ad); await uyu(40); } }
