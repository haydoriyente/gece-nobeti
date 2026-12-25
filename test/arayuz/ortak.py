"""Arayüz testlerinin ortak parçası: public/ klasörünü sunucudaki kurallarla (CSP, /o/, /e/) yayınlar, sahte sunucuyu sayfaya koyar."""
import http.server, json, pathlib, re, threading, functools
KOK = pathlib.Path(__file__).resolve().parents[2]
PUB, TEST = KOK / 'public', pathlib.Path(__file__).resolve().parent
CSP = re.search(r'Content-Security-Policy: (.*)', (PUB / '_headers').read_text()).group(1) 

class Sunan(http.server.SimpleHTTPRequestHandler):
    csp = True
    def __init__(s, *a, **k): super().__init__(*a, directory=str(PUB), **k)
    def log_message(s, *a): pass
    def end_headers(s):
        if s.csp: s.send_header('Content-Security-Policy', CSP)
        s.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_GET(s):
        if re.match(r'^/(o|e)/\w+$', s.path):
            b = (PUB / 'index.html').read_text().replace('<head>', '<head><base href="/">', 1).encode()
            s.send_response(200); s.send_header('Content-Type', 'text/html; charset=utf-8'); s.send_header('Content-Length', str(len(b))); s.end_headers(); s.wfile.write(b); return
        super().do_GET()

def yayinla(port=0):
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), Sunan); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start(); return srv, f'http://127.0.0.1:{srv.server_port}/'

# Yazılımsal WebGL testleri kilitler: menü ve dokunma testleri çizmeyen bir vekille koşar, sahne=True gerçeğini yükler
VEKIL = """window.Sahne = (() => { let W = 844, H = 390; return { baslat: () => true, boyut(w, h) { W = w; H = h; }, kare() {}, olay() {}, isitma() {}, bilgi: () => ({ cagri: 0, ucgen: 0, ms: 0, kalite: 3, hazir: true }),
 ekran(x, y, h = 0) { const s = W / 1280, X = x * s, Y = (y - 400) * s * .85 + H / 2 - h * s * .7; return { x: X, y: Y, icinde: X >= 0 && X <= W && Y >= 0 && Y <= H }; } }; })();"""
ARK = [dict(id='AYSE234', name='Ayşe', av=1, on=1), dict(id='MERT567', name='Mert', av=2, on=1), dict(id='GECEKUS', name='Gece Kuşu', av=4, on=2), dict(id='SELN234', name='Selin', av=3, on=0), dict(id='TERLK22', name='Terlikçi', av=0, on=0)]

async def olana(p, kosul, sn=8):  # CSP metinden kod çalıştırmayı kapattığı için kendimiz yoklarız
    for _ in range(int(sn * 20)):
        if await p.evaluate(kosul): return
        await p.wait_for_timeout(50)
    raise TimeoutError(kosul)

async def sayfa(tarayici, url, boyut, ayar=None, yol='', once=None, sahne=False, **ek):
    w, h = boyut; dokun = w < 1000
    c = await tarayici.new_context(viewport=dict(width=w, height=h), device_scale_factor=2 if dokun else 1, is_mobile=dokun, has_touch=dokun, locale='tr-TR', **ek)
    if once: await c.add_init_script(once)
    await c.add_init_script('window.__ayar = ' + json.dumps(ayar or {}, ensure_ascii=False)); await c.add_init_script(path=str(TEST / 'mock.js'))
    p = await c.new_page(); p.set_default_timeout(4000); p.hatalar = []
    p.on('pageerror', lambda e: p.hatalar.append('HATA ' + str(e))); p.on('console', lambda m: p.hatalar.append(m.type + ' ' + m.text) if m.type in ('error', 'warning') else None)
    if not sahne: await c.route('**/js/sahne.js*', lambda r: r.fulfill(body=VEKIL, content_type='text/javascript'))
    await c.route('**/fonts.g*/**', lambda r: r.abort())
    await p.goto(url + yol); return p
