"""Sahte sunucuyla davranış testleri: python3 test/arayuz/islev.py"""
import asyncio, sys, pathlib, json, http.server, threading
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import ortak
from ortak import *
from playwright.async_api import async_playwright
NY = "localStorage.setItem('nb-nasil-doc','1');localStorage.setItem('nb-nasil-kid','1');"; UYE = NY + "if(!localStorage.getItem('nb-ben'))localStorage.setItem('nb-ben',JSON.stringify({id:'HAYDAR7',name:'Haydar',av:0}));"
ek = lambda ad: f"Ekran.ad === '{ad}'"; TEL = (390, 844); sorun = []
async def dene(b, url, ad, is_, ayar=None, yol='', once=UYE, boy=TEL, **ek_):
    p = await sayfa(b, url, boy, ayar, yol, once=once, **ek_)
    try: await is_(p); h = [x for x in p.hatalar if x.startswith('HATA') or 'Security Policy' in x]; print('tamam ' if not h else 'HATALI', ad, h or '', flush=True); sorun.extend(h)
    except Exception as e: sorun.append(ad); print('KALDI ', ad, repr(e)[:1500], p.hatalar[:3], flush=True); await p.screenshot(path=f'/tmp/kaldi-{ad[:12].replace(" ", "_")}.png')
    await p.context.close()
async def lobi(p): await olana(p, ek('ana')); await p.click('#ana-basla'); await olana(p, ek('lobi'))
async def main():
    srv, url = yayinla()
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        async def sunucusuz(p):
            await olana(p, ek('hos')); assert await p.is_hidden('#hos-kod'); await p.click('#hos-basla'); assert 'En az 2' in await p.inner_text('#hos-not'); await p.fill('#hos-ad', '<b>x'); await p.click('#hos-basla'); assert await p.get_attribute('#hos-ad', 'aria-invalid') == 'true'
            await p.fill('#hos-ad', '  Çay  Ocağı '); await p.click('#hos-basla'); await olana(p, ek('ana')); assert await p.inner_text('#ana-ben') == 'Çay Ocağı'
            await p.click('#ana-gonder'); assert 'henüz bağlı değil' in await p.inner_text('#on-yazi'); await p.click('#on-tuslar .tus'); await olana(p, ek('tek')); await p.click('.gece >> nth=1'); assert await p.inner_text('#na-b') == 'Yakala'
            await p.click('#na-ileri'); await p.click('#na-ileri'); await p.click('#na-ileri'); await olana(p, ek('oyun')); assert await p.evaluate("Oyun.mode === 'oyna' && !document.getElementById('oyun').hidden")
            await p.evaluate("() => { const S = Oyun.S; S.over = 'doc'; S.stars = 2; S.ev('over', { win: 'doc' }); }"); await olana(p, ek('son'), 8); assert await p.evaluate("JSON.parse(localStorage.getItem('nobet1')).doc1") == 2; assert await p.evaluate("document.getElementById('oyun').hidden"); await p.click('#son-tuslar .ana'); await olana(p, ek('oyun')); assert await p.evaluate('Oyun.S.night') == 2
            await p.evaluate("Oyun.stop(); Oyun.onExit()"); await olana(p, ek('tek')); await p.reload(); await olana(p, ek('ana')); assert await p.inner_text('#ana-ben') == 'Çay Ocağı'
        await dene(b, url, 'sunucusuz: giriş, tek başına, yıldız kaydı', sunucusuz, dict(sunucu='yok', me=None), once='')
        async def eski(p): await olana(p, ek('ana')); await p.click('#ana-tek'); assert await p.locator('.uc[aria-label="3 yıldız"]').count() == 1; await p.click('.rol >> nth=1'); assert await p.locator('.kazandi').count() == 1; await p.click('#tek-kar .avatar >> nth=3'); assert 'Fırtına' in await p.inner_text('#tek-kar p'); await p.click('.gece >> nth=0'); await olana(p, ek('oyun')); assert await p.evaluate('Oyun.S.kids[Oyun.S.mi].i') == 3
        await dene(b, url, 'eski yıldızlar okunuyor, çocuk karakteri', eski, once=UYE + "localStorage.setItem('nobet1',JSON.stringify({doc0:3,kid2:1}));")
        async def sonradan(p): await olana(p, ek('ana')); assert await p.evaluate('Net.me') is None; await p.evaluate("__m.A.sunucu = 'var'; Net.retry()"); await olana(p, 'Net.me && Net.me.name === "Yerel"'); assert await p.evaluate('Net.recovery')
        await dene(b, url, 'sunucu sonradan gelince üyelik açılır', sonradan, dict(sunucu='koptu', me=None), once=NY + "if(!localStorage.getItem('nb-ben'))localStorage.setItem('nb-ben',JSON.stringify({name:'Yerel',av:2}));")
        async def kopma(p):
            await lobi(p); await p.evaluate('__m.sunucu("koptu")'); await p.wait_for_selector('#serit:not([hidden])'); assert 'koptu' in await p.inner_text('#serit'); await p.wait_for_timeout(1500); await p.evaluate('__m.sunucu("var")'); await olana(p, "document.getElementById('serit').hidden", 12); assert await p.evaluate(ek('lobi')) and await p.evaluate('!Net.lost')
            await p.reload(); await olana(p, ek('lobi'), 8)
        await dene(b, url, 'kopma, geri dönüş, yenileme', kopma)
        async def uyuyan(p): # soket açık görünür ama ses gelmez
            await lobi(p); await p.evaluate("() => { const w = __m.odaWs; window.__eski = w; w.al = () => {}; Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }"); await p.wait_for_timeout(100); await p.evaluate("() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }"); await olana(p, '__m.odaWs !== __eski', 6); await olana(p, "Net.room && !document.getElementById('serit').textContent.includes('x')")
        await dene(b, url, 'telefon uyanınca ölü soket yenilenir', uyuyan)
        XSS = '<img src=x onerror=window.x=1>'
        async def xss(p):
            await olana(p, 'Net.friends.list.length === 1'); await p.evaluate("(n) => __m.davet({id:'AYSE234',name:n,av:1})", XSS); await p.wait_for_selector('#cagri:not([hidden])'); await p.click('#ca-hayir'); assert await p.evaluate("__m.giden.some(m => m.t === 'davetret')"); await p.click('#ana-ark'); await p.click('#s-ark .diger >> nth=0'); await p.wait_for_timeout(200); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await lobi(p); await p.evaluate("(n) => __m.katil({id:'YABANC2',name:n,av:1},2,1)", XSS); await p.wait_for_timeout(200); assert await p.evaluate('window.x') is None and await p.locator('#ekranlar img:not([src="img/logo.svg"]), #katman img, #cagri img').count() == 0
        await dene(b, url, 'başkasının adı HTML olarak basılmaz', xss, dict(list=[dict(id='AYSE234', name=XSS, av=1, on=0)], istek=[dict(id='ZEYNEP2', name=XSS, av=1)]))
        async def geri(p): await olana(p, ek('ana')); await p.click('#ana-ayar'); await p.click('#ay-profil'); await p.go_back(); assert await p.is_hidden('#s-profil') and await p.is_visible('#s-ayar'); await p.go_back(); assert await p.is_hidden('#s-ayar'); await p.click('#ana-tek'); await p.go_back(); await olana(p, ek('ana')); await lobi(p); await p.go_back(); await olana(p, ek('ana')); assert await p.evaluate('Net.room') is None
        await dene(b, url, 'Android geri tuşu', geri)
        async def klavye(p):
            await olana(p, ek('ana')); await p.focus('#ana-ayar'); await p.keyboard.press('Enter'); assert await p.evaluate("document.activeElement.id") == 'ay-b'; assert await p.evaluate("document.getElementById('ekranlar').inert"); await p.keyboard.press('Escape'); assert await p.evaluate("document.activeElement.id") == 'ana-ayar'; await p.focus('#ana-ben'); await p.keyboard.press('Enter'); await p.focus('#pr-av [aria-checked=true]'); await p.keyboard.press('ArrowRight'); assert await p.get_attribute('#pr-av button >> nth=1', 'aria-checked') == 'true'
        await dene(b, url, 'klavye ve odak', klavye, boy=(1280, 800))
        async def davet(p):
            await olana(p, ek('ana')); await p.click('#ana-gonder'); await olana(p, ek('lobi')); await p.wait_for_selector('#s-davet:not([hidden])'); u = await p.get_attribute('#da-wa', 'href'); assert u.startswith('https://wa.me/?text=') and '%2Fo%2FK7M2P' in u, u
            await p.click('#da-kopya'); assert (await p.evaluate('navigator.clipboard.readText()')).endswith('/o/K7M2P'); await p.click('#da-liste .tus >> nth=0'); assert await p.evaluate("__m.giden.filter(m => m.t === 'davet').length") == 1; assert await p.is_disabled('#da-liste .tus >> nth=0'); await p.evaluate("__m.davetret('AYSE234','Ayşe')"); await p.wait_for_timeout(100); assert 'şimdi gelemiyor' in await p.inner_text('#tost')
        await dene(b, url, 'arkadaşına gönder, link, tek tek çağırma', davet, dict(list=ARK), permissions=['clipboard-read', 'clipboard-write'])
        async def cagri(p): await olana(p, 'Net.me && __m.sosyal && __m.sosyal.readyState === 1'); await p.evaluate("__m.davet({id:'AYSE234',name:'Ayşe',av:1},'ZZZ22')"); await p.click('#ca-evet'); await olana(p, ek('lobi')); assert await p.evaluate('Net.room.code') == 'ZZZ22'; assert await p.is_visible('#lobi-bekle') and await p.is_hidden('#lobi-basla')
        await dene(b, url, 'gelen davetle katılma', cagri)
        async def baska(p): await lobi(p); await p.evaluate("__m.mesaj({t:'err',err:'baska'})"); await p.wait_for_selector('#s-onay:not([hidden])'); assert 'başka sekmede' in await p.inner_text('#on-b'); await p.click('#on-tuslar .tus'); await olana(p, ek('lobi'))
        await dene(b, url, 'başka sekme', baska)
        async def dolu(p): await p.wait_for_selector('#s-onay:not([hidden])'); assert await p.evaluate('Net.pending') is None; await p.click('#on-tuslar .tus >> nth=0'); await olana(p, ek('lobi')); assert await p.evaluate('Net.room.code') == 'K7M2P'
        await dene(b, url, 'dolu odadan yeni odaya', dolu, dict(odalar={'DDDD2': 'dolu'}), 'o/DDDD2')
        async def ekler(p): await olana(p, ek('ana')); await p.click('#ana-ark'); await p.fill('#ar-kod', 'https://x.workers.dev/e/zeynep2'); await p.click('#ar-form .tus'); await olana(p, "__m.giden.some(m => m.t === 'ekle' && m.id === 'ZEYNEP2')"); await p.fill('#ar-kod', 'abc'); await p.click('#ar-form .tus'); assert '7 karakter' in await p.inner_text('#ar-not'); await p.fill('#ar-kod', 'QQQQQQ2'); await p.click('#ar-form .tus'); await p.wait_for_timeout(200); assert 'bulunamadı' in await p.inner_text('#tost')
        await dene(b, url, 'kod ve linkle arkadaş ekleme', ekler)
        async def mac(p):
            await lobi(p); await p.click('#lobi-basla'); await p.wait_for_selector('#say:not([hidden])'); await olana(p, ek('oyun'), 8); assert await p.evaluate("__m.giden.some(m => m.t === 'durum' && m.on === 2)"); await p.evaluate("__m.davet({id:'AYSE234',name:'Ayşe',av:1})"); await p.wait_for_timeout(100); assert await p.is_hidden('#cagri'); await olana(p, ek('son'), 40); assert await p.locator('#son-liste li').count() == 5
            await p.evaluate("__m.oda.st='lobi'; __m.gonder()"); await p.wait_for_selector('#son-tuslar .hazir'); await p.click('#son-tuslar .ana'); await olana(p, ek('lobi'))
        await dene(b, url, 'çevrimiçi maç baştan sona, rövanş', mac, dict(hiz=12, sayimMs=150))
        # GitHub Pages: alt klasör, sunucu yok
        class Kok(http.server.SimpleHTTPRequestHandler):
            def __init__(s, *a, **k): super().__init__(*a, directory=str(KOK.parent), **k)
            def log_message(s, *a): pass
        g = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Kok); threading.Thread(target=g.serve_forever, daemon=True).start(); gurl = f'http://127.0.0.1:{g.server_port}/{KOK.name}/'
        c = await b.new_context(viewport=dict(width=844, height=390)); p = await c.new_page(); p.set_default_timeout(5000); await c.route('**/fonts.g*/**', lambda r: r.abort()); await p.goto(gurl); await p.wait_for_url('**/public/'); await olana(p, ek('hos')); await p.fill('#hos-ad', 'Pages'); await p.click('#hos-basla'); await olana(p, ek('ana')); assert await p.evaluate('Net.state') == 'yok'; print('tamam  GitHub Pages alt klasörü'); await c.close()
        # config.server doluysa ziyaretçi hedefiyle birlikte yönlenir (testte yerel adres kuralı kapatılır)
        c = await b.new_context(); p = await c.new_page(); cfg = (PUB / 'config.js').read_text().replace("server: ''", "server: 'https://oyun.test'").replace('if (yerel ||', 'if ('); await c.route('**/config.js*', lambda r: r.fulfill(body=cfg, content_type='text/javascript')); gitti = []
        async def yakala(r): gitti.append(r.request.url); await r.fulfill(body='tamam', content_type='text/html')
        await c.route('https://oyun.test/**', yakala); await c.route('**/fonts.g*/**', lambda r: r.abort()); await p.goto(gurl + 'public/?o=k7m2p'); await p.wait_for_timeout(500); assert gitti and gitti[0] == 'https://oyun.test/o/K7M2P', gitti; print('tamam  sunucuya yönlendirme', gitti[0]); await c.close(); g.shutdown()
        await b.close()
    srv.shutdown(); print('SORUN:' if sorun else 'Hepsi geçti', sorun or '')
asyncio.run(main())
