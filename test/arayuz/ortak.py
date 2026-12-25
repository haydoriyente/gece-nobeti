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

# Çizim dosyası henüz portrait içermiyorsa yer tutucu kafa
YEDEK = """
;Ciz.portrait ||= (c, av, o = {}) => { const K = [['#5b2c1a','#f6c9a0'],['#f0b43c','#fbdcc0'],['#2a1a16','#d99c6c'],['#c2481f','#fbd9bd'],['#3b2620','#eab88c'],['#4a2718','#f3c7a2']][av], g = c.getContext('2d'), s = c.width / 100; g.scale(s, s);
 const E = (x, y, r, q, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, r, q, 0, 0, 7); g.fill(); }; E(50, 92, 30, 22, ['#ff8a4c','#ff8fb4','#45b7e8','#7ccb5a','#a47be8','#fff'][av]); E(50, 48, 37, 36, K[0]); E(50, 55, 32, 29, K[1]);
 for (const x of [38, 62]) { if (o.mood === 'uyku') { g.fillStyle = '#33203a'; g.fillRect(x - 6, 54, 12, 3); } else E(x, 54, 5, 6, '#33203a'); } g.strokeStyle = '#33203a'; g.lineWidth = 3; g.beginPath(); g.arc(50, 64, 8, .2, 2.9); g.stroke(); };
{ const e = Ciz.svg; Ciz.svg = n => { const s = e(n); return s.includes('undefined') ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>' : s; }; }
"""
ARK = [dict(id='AYSE234', name='Ayşe', av=1, on=1), dict(id='MERT567', name='Mert', av=2, on=1), dict(id='GECEKUS', name='Gece Kuşu', av=4, on=2), dict(id='SELN234', name='Selin', av=3, on=0), dict(id='TERLK22', name='Terlikçi', av=0, on=0)]

async def olana(p, kosul, sn=8):  # CSP metinden kod çalıştırmayı kapattığı için kendimiz yoklarız
    for _ in range(int(sn * 20)):
        if await p.evaluate(kosul): return
        await p.wait_for_timeout(50)
    raise TimeoutError(kosul)

async def sayfa(tarayici, url, boyut, ayar=None, yol='', once=None, **ek):
    w, h = boyut; dokun = w < 1000
    c = await tarayici.new_context(viewport=dict(width=w, height=h), device_scale_factor=2 if dokun else 1, is_mobile=dokun, has_touch=dokun, locale='tr-TR', **ek)
    if once: await c.add_init_script(once)
    await c.add_init_script('window.__ayar = ' + json.dumps(ayar or {}, ensure_ascii=False)); await c.add_init_script(path=str(TEST / 'mock.js'))
    p = await c.new_page(); p.set_default_timeout(4000); p.hatalar = []
    p.on('pageerror', lambda e: p.hatalar.append('HATA ' + str(e))); p.on('console', lambda m: p.hatalar.append(m.type + ' ' + m.text) if m.type in ('error', 'warning') else None)
    d = (PUB / 'js/draw.js').read_text()
    if 'portrait' not in d: await c.route('**/js/draw.js*', lambda r: r.fulfill(body=d + YEDEK, content_type='text/javascript'))
    await c.route('**/fonts.g*/**', lambda r: r.abort())
    await p.goto(url + yol); return p
