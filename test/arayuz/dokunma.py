"""Gerçek çoklu dokunmayla kontrol testleri (CDP Input.dispatchTouchEvent): python3 test/arayuz/dokunma.py [süz] [GORUNTU_KLASORU]"""
import asyncio, math, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from ortak import *
from playwright.async_api import async_playwright
ON = "for (const k of ['nb-nasil3-doc','nb-nasil3-kid','nb-kol']) localStorage.setItem(k,'1'); localStorage.setItem('nb-ben',JSON.stringify({id:'HAYDAR7',name:'Haydar',av:0}));"
SUZ = sys.argv[1] if len(sys.argv) > 1 else ''; CIK = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None; kalan, gecen_ = [], []
YATAY, DIK = (844, 390), (390, 844)

class El:
    """Ekrandaki parmaklar. CDP başlangıç ve harekette basılı bütün noktaları, kalkışta yalnız kalkanı ister."""
    def __init__(s, c): s.c, s.n = c, {}
    async def yolla(s, tur): await s.c.send('Input.dispatchTouchEvent', dict(type=tur, touchPoints=[dict(x=x, y=y, id=i, radiusX=8, radiusY=8, force=1) for i, (x, y) in s.n.items()]))
    async def bas(s, i, x, y): s.n[i] = (x, y); await s.yolla('touchStart')
    async def git(s, i, x, y, adim=4):
        x0, y0 = s.n[i]
        for k in range(1, adim + 1): s.n[i] = (x0 + (x - x0) * k / adim, y0 + (y - y0) * k / adim); await s.yolla('touchMove')
    async def kalk(s, i): x, y = s.n.pop(i); await s.c.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[dict(x=x, y=y, id=i)] if s.n else []))
    async def iptal(s): s.n = {}; await s.c.send('Input.dispatchTouchEvent', dict(type='touchCancel', touchPoints=[]))

# Karakteri kapıların kesiştiği boş noktaya koyar, ötekileri kıpırtısız bırakır
KUR = """(x) => { const S = Oyun.S; for (const k of S.kids) { k.stun = k.grace = k.pat = 1e6; k.x = 1180; k.y = 640; k.calm = 0; k.held = 0; } S.phone.next = S.tea.next = 1e9; S.cfg = { ...S.cfg, meds: [], dur: 1e6 }; S.noteCd = 1e9; S.doc.lungeCd = 0; S.doc.stun = 0; S.doc.rage = 0; S.doc.nerve = 0;
  const o = S.human === 'kid' ? S.kids[S.mi] : S.doc; o.x = 620; o.y = 416; o.stun = 0; if (S.human === 'kid') { S.doc.x = 60; S.doc.y = 660; S.doc.stun = 1e6; o.throwCd = o.dashCd = o.cryCd = o.trapCd = 0; } window.__say = {}; if (!S.__ev) { S.__ev = S.ev; S.ev = function (t, a) { __say[t] = (__say[t] || 0) + 1; return S.__ev.call(this, t, a); }; } }"""
YER = "(() => { const S = Oyun.S, o = S.human === 'kid' ? S.kids[S.mi] : S.doc; return { x: o.x, y: o.y, t: S.t }; })()"

async def ac(b, url, boy=YATAY, rol='doc', once=ON, kur=True):
    p = await sayfa(b, url, boy, dict(sunucu='yok'), once=once); await olana(p, "window.Ekran && Ekran.ad === 'ana'"); await p.click('#ana-tek')
    if rol == 'kid': await p.click('.rol >> nth=1')
    await p.click('.gece >> nth=0'); await olana(p, "Ekran.ad === 'oyun' && Oyun.S && Oyun.S.t > .05")
    if kur: await p.evaluate(KUR)
    return p, El(await p.context.new_cdp_session(p))
async def kayma(p, ms=260):  # bu sürede hangi yöne, tam hızın kaçta kaçıyla gitti
    a = await p.evaluate(YER); await p.wait_for_timeout(ms); b = await p.evaluate(YER); dt = max(.001, b['t'] - a['t']); dx, dy = b['x'] - a['x'], b['y'] - a['y']; return math.degrees(math.atan2(dy, dx)), math.hypot(dx, dy) / dt / (226 if await p.evaluate("Oyun.S.human === 'doc'") else 212), dx, dy
fark = lambda a, b: abs((a - b + 180) % 360 - 180)
async def yonde(p, aci, ad='', hiz=.8):
    a, h, dx, dy = await kayma(p); assert h >= hiz and fark(a, aci) < 15, f'{ad}: beklenen {aci}°, gelen {a:.0f}° hız {h:.2f}'; return h
async def durgun(p, ad=''): _, h, *_ = await kayma(p, 180); assert h < .05, f'{ad}: durmadı, hız {h:.2f}'
orta = "(() => { const r = document.querySelector('%s').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.width, r.height]; })()"
async def merkez(p, sec): return await p.evaluate(orta % sec)
yerine = "Object.assign(Oyun.S.human === 'kid' ? Oyun.S.kids[Oyun.S.mi] : Oyun.S.doc, { x: 620, y: 416 })"

async def on_iki_nokta(b, url):
    p, e = await ac(b, url); N = [(24, 60), (230, 90), (420, 130), (640, 70), (60, 200), (300, 210), (560, 200), (820, 210), (30, 370), (250, 340), (480, 350), (650, 330)]
    for i, (x, y) in enumerate(N):
        aci = (i * 45) % 360; await p.evaluate(yerine); await e.bas(1, x, y); await e.git(1, x + 27 * math.cos(math.radians(aci)), y + 27 * math.sin(math.radians(aci))); await p.wait_for_timeout(60); await yonde(p, aci, f'({x},{y})'); await e.kalk(1); await p.wait_for_timeout(330)
    await durgun(p, 'parmak kalkınca'); return p
async def olu_bolge(b, url):
    p, e = await ac(b, url); await e.bas(1, 600, 200); await e.git(1, 604, 201); await durgun(p, '4 px kıpırtı'); await e.git(1, 613, 200); await p.wait_for_timeout(60); await yonde(p, 0, '13 px', .5); await e.git(1, 625, 200); await p.wait_for_timeout(60); await yonde(p, 0, '25 px'); guc = "Math.hypot(Oyun.kol.x, Oyun.kol.y)"; assert await p.evaluate(guc) > .98
    await e.git(1, 760, 200); await p.evaluate(yerine); await e.git(1, 698, 200); await p.wait_for_timeout(140); await yonde(p, 180, 'uzaktan 62 px geri dönüş'); g_ = await p.evaluate(guc); assert g_ > .93, g_; return p  # merkez parmağın peşinden gelir
async def iki_parmak(b, url):
    p, e = await ac(b, url); x, y, *_ = await merkez(p, '.t.a'); await e.bas(1, 120, 300); await e.git(1, 120, 270); await p.evaluate('window.__bas = 0; const b_ = Ses.buzz; Ses.buzz = d => { if (d === 8) __bas++; b_(d); }')
    for i in range(10): await p.evaluate("Oyun.S.doc.lungeCd = 0; Oyun.S.doc.stun = 0; " + yerine); await e.bas(2, x + (i % 3 - 1) * 20, y + (i % 2) * 15); await p.wait_for_timeout(25); await e.kalk(2); await p.wait_for_timeout(70)
    n, l = await p.evaluate('[__bas, __say.lunge]'); assert n == 10 and l > 3, f'10 basışın {n} tanesi işledi'; await p.wait_for_timeout(500); await p.evaluate("Oyun.S.doc.stun = 0; Oyun.S.doc.lungeT = 0;" + yerine); await yonde(p, -90, 'basışlardan sonra yön'); return p
async def bes_parmakli_cocuk(b, url):  # yürürken dört tuşun dördü de
    p, e = await ac(b, url, rol='kid'); await e.bas(1, 400, 120); await e.git(1, 370, 120)
    for s, k in [('.t.a', 'throwCd'), ('.t.b', 'dashCd'), ('.t.c', 'trapCd'), ('.t.d', 'cryCd')]:
        await p.evaluate(yerine); x, y, *_ = await merkez(p, s); await e.bas(2, x, y); await p.wait_for_timeout(60); await e.kalk(2); await olana(p, f'Oyun.S.kids[Oyun.S.mi].{k} > 0.3', 2)
    await p.evaluate("const k = Oyun.S.kids[Oyun.S.mi]; k.cry = 0; k.dashT = 0; k.tired = 0;" + yerine); await yonde(p, 180, 'yürüyüş sürüyor'); return p
async def dinlenen(b, url):
    p, e = await ac(b, url); await e.bas(1, 90, 330); await p.wait_for_timeout(120); await e.bas(2, 600, 120); await e.git(2, 600, 150); await p.wait_for_timeout(60); await yonde(p, 90, 'dinlenen parmak varken'); await e.kalk(2); await p.wait_for_timeout(330); await durgun(p, 'ikinci kalkınca')
    await e.git(1, 120, 330); await p.evaluate(yerine); await yonde(p, 0, 'ilk parmak sürükler'); await e.bas(2, 600, 120); await p.wait_for_timeout(50); await yonde(p, 0, 'ikinci yalnız dokundu, yön değişmez'); await e.git(2, 600, 90); await p.evaluate(yerine); await yonde(p, -90, 'son sürükleyen kazanır'); await e.kalk(2); await p.evaluate(yerine); await p.wait_for_timeout(50); await yonde(p, 0, 'o kalkınca önceki sürer'); return p
async def kart(b, url):
    p, e = await ac(b, url); await e.bas(1, 200, 250); await e.git(1, 230, 250); await yonde(p, 0, 'karttan önce'); await p.evaluate("(() => { const S = Oyun.S, k = S.kids[0], d = S.doc; k.x = d.x + 30; k.y = d.y; k.grace = 0; k.stun = 0; })()"); await olana(p, "!document.getElementById('care').hidden", 3); await p.wait_for_timeout(320)
    if CIK: await p.screenshot(path=str(CIK / 'd-kart.png'))
    i = await p.evaluate('Oyun.S.doc.pick.opts.indexOf(Oyun.S.doc.pick.k.need)'); x, y, w, h = await merkez(p, f'#care .sec button:nth-child({i + 1})'); assert w >= 44 and h >= 44; await e.bas(2, x, y); await p.wait_for_timeout(40); await e.kalk(2); await olana(p, "document.getElementById('care').hidden", 3)
    await olana(p, '!Oyun.S.doc.ch', 4); await p.evaluate(yerine); await yonde(p, 0, 'kart kapanınca aynı parmak'); await e.kalk(1); await p.wait_for_timeout(330); await durgun(p); return p
async def dugmeden(b, url):
    p, e = await ac(b, url); x, y, *_ = await merkez(p, '.t.a'); await e.bas(1, x, y); await e.git(1, x - 40, y); await p.wait_for_timeout(60); await yonde(p, 180, 'Atıl üstünden sürükleme'); assert not await p.evaluate('__say.lunge'), 'sürüklerken atıldı'; await e.kalk(1); await p.wait_for_timeout(330)
    await e.bas(1, x, y); await p.wait_for_timeout(20); await e.kalk(1); await olana(p, '__say.lunge === 1', 2); await p.wait_for_timeout(900); await p.evaluate('Oyun.S.doc.lungeCd = 0; Oyun.S.doc.stun = 0'); await e.bas(1, x + 5, y); await olana(p, '__say.lunge === 2', 2); await e.kalk(1)  # kısa ve basılı tutarak
    x, y, *_ = await merkez(p, '[data-b=dur]'); await e.bas(1, x, y); await p.wait_for_timeout(30); await e.kalk(1); await olana(p, "Oyun.mode === 'mola'", 2); x, y, *_ = await merkez(p, '.h-perde .tuslar button'); await e.bas(1, x, y); await p.wait_for_timeout(30); await e.kalk(1); await olana(p, "Oyun.mode === 'oyna'", 2); return p
async def tampon(b, url):  # bekleme bitmeden 0,1 sn erken basılan tuş kaybolmaz
    p, e = await ac(b, url); x, y, *_ = await merkez(p, '.t.a'); await p.evaluate('Oyun.S.doc.lungeCd = .12'); await e.bas(1, x, y); await p.wait_for_timeout(15); await e.kalk(1); await olana(p, '__say.lunge === 1', 2); return p
async def dik(b, url):
    p, e = await ac(b, url, DIK)
    for (dx, dy), aci in [((0, 28), 0), ((-28, 0), 90), ((0, -28), 180), ((28, 0), -90)]:  # sahne 90° döner: telefonda aşağı = oyunda sağ
        for x, y in [(200, 150), (120, 640)]: await p.evaluate(yerine); await e.bas(1, x, y); await e.git(1, x + dx, y + dy); await p.wait_for_timeout(60); await yonde(p, aci, f'dik ({x},{y}) {dx},{dy}'); await e.kalk(1); await p.wait_for_timeout(330)
    x, y, *_ = await merkez(p, '.t.a'); assert y > 600 and x < 200, 'Atıl tuşu dönmüş sahnenin sağ altında değil'; await e.bas(1, x, y); await p.wait_for_timeout(20); await e.kalk(1); await olana(p, '__say.lunge === 1', 2); return p
async def cevirme(b, url):
    p, e = await ac(b, url, DIK); await e.bas(1, 200, 300); await e.git(1, 200, 330); await yonde(p, 0, 'dikken'); await p.set_viewport_size(dict(width=844, height=390)); await p.wait_for_timeout(200)
    if await p.evaluate('Oyun.parmak'): await durgun(p, 'çevirirken basılı kalan parmak koşturmaz')
    await e.git(1, 230, 330); await p.evaluate(yerine); await p.wait_for_timeout(60); await yonde(p, 0, 'aynı parmak yatayda'); await e.kalk(1); await p.wait_for_timeout(330); await durgun(p); await e.bas(1, 400, 200); await e.git(1, 400, 170); await p.evaluate(yerine); await yonde(p, -90, 'yeni parmak'); return p
async def iptal(b, url): p, e = await ac(b, url); await e.bas(1, 500, 200); await e.git(1, 530, 200); await yonde(p, 0); await e.iptal(); await p.wait_for_timeout(330); await durgun(p, 'pointercancel'); assert await p.evaluate('Oyun.parmak') == 0; await e.bas(1, 500, 200); await e.git(1, 470, 200); await p.wait_for_timeout(60); await yonde(p, 180, 'iptalden sonra'); return p
async def kenar(b, url):
    p, e = await ac(b, url)
    for x, y, dx, dy, aci in [(10, 200, -10, 0, 180), (834, 150, 9, 0, 0), (400, 381, 0, 8, 90)]: await p.evaluate(yerine); await e.bas(1, x, y); await e.git(1, x + dx, y + dy); await p.wait_for_timeout(60); await yonde(p, aci, f'kenar ({x},{y})'); await e.kalk(1); await p.wait_for_timeout(330)
    return p
async def fiske(b, url):  # ekranın sağında kısa çekişlerle oynayan oyuncu
    p, e = await ac(b, url); a = await p.evaluate(YER)
    for _ in range(4): await e.bas(1, 700, 160); await e.git(1, 655, 160, 3); await e.kalk(1); await p.wait_for_timeout(200)
    b_ = await p.evaluate(YER); assert a['x'] - b_['x'] > 100 and abs(b_['y'] - a['y']) < 12, (a, b_); await p.wait_for_timeout(330); await durgun(p); return p
async def cirpinma(b, url):  # doktor tutunca ekranın her yeri çırpınma tuşu
    p, e = await ac(b, url, rol='kid'); await p.evaluate("(() => { const S = Oyun.S, k = S.kids[S.mi]; S.doc.stun = 0; S.doc.x = k.x + 20; S.doc.y = k.y; S.doc.bot = false; k.grace = 0; })()"); await olana(p, "!document.getElementById('cirp').hidden", 3); await p.wait_for_timeout(100)
    for i in range(40):
        if await p.evaluate('__say.escape'): break
        await e.bas(1, 100 + i % 16 * 40, 120 + i % 3 * 60); await p.wait_for_timeout(20); await e.kalk(1); await p.wait_for_timeout(70)
    await olana(p, '__say.escape === 1', 3); return p
async def sol_el(b, url):
    p, e = await ac(b, url); assert await p.evaluate('Oyun.el()') == 'sag'; await p.evaluate("Oyun.el('sol')"); x, y, *_ = await merkez(p, '.t.a'); assert x < 200, x; await e.bas(1, 700, 200); await e.git(1, 730, 200); await e.bas(2, x, y); await p.wait_for_timeout(30); await e.kalk(2); await olana(p, '__say.lunge === 1', 2)
    if CIK: await p.screenshot(path=str(CIK / 'd-sol.png'))
    await e.kalk(1); await p.reload(); await olana(p, "window.Oyun && Ekran.ad === 'ana'"); assert await p.evaluate('Oyun.el()') == 'sol'; x, y, *_ = [0, 0]; await p.click('#ana-tek'); await p.click('.gece >> nth=0'); await olana(p, "Ekran.ad === 'oyun'"); assert (await merkez(p, '.t.a'))[0] < 200; return p
async def cevrimici(b, url):  # tahmin katmanıyla, ekranın sağından
    p = await sayfa(b, url, YATAY, {'sayimMs': 60}, once=ON); await olana(p, "Ekran.ad === 'ana'"); await p.click('#ana-basla'); await olana(p, "Ekran.ad === 'lobi'"); await p.click('#lobi-basla'); await olana(p, "Ekran.ad === 'oyun' && Oyun.client && Oyun.client.snaps.length", 8); e = El(await p.context.new_cdp_session(p)); await p.wait_for_timeout(300)
    a = await p.evaluate('[Oyun.S.doc.x, Oyun.S.doc.y]'); await e.bas(1, 640, 200); await e.git(1, 640, 230); await p.wait_for_timeout(450); c = await p.evaluate('[Oyun.S.doc.x, Oyun.S.doc.y]'); assert c[1] - a[1] > 40 and abs(c[0] - a[0]) < 25, (a, c)
    x, y, *_ = await merkez(p, '.t.a'); await e.bas(2, x, y); await p.wait_for_timeout(30); await e.kalk(2); await olana(p, "__m.giden.some(m => m.t === 'i' && m.f & 4)", 2); assert await p.evaluate("__m.giden.filter(m => m.t === 'i').at(-1).d") > 32; return p
async def ilk_oyun(b, url):  # hiç oynamamış kişi: gece ilk adımla başlar, tarif görünür, yürüyünce kaybolur
    p, e = await ac2(b, url); assert await p.is_visible('.h-rehber') and await p.evaluate('Oyun.S.t') == 0
    if CIK: await p.screenshot(path=str(CIK / 'd-ilk.png'))
    await e.bas(1, 600, 200); await e.git(1, 570, 200); await olana(p, 'Oyun.S.t > .3', 4); await olana(p, "document.querySelector('.h-rehber').hidden", 4); return p
async def ac2(b, url):
    p = await sayfa(b, url, YATAY, dict(sunucu='yok'), once=ON.replace(",'nb-kol'", '')); await olana(p, "window.Ekran && Ekran.ad === 'ana'"); await p.click('#ana-tek'); await p.click('.gece >> nth=0'); await olana(p, "Ekran.ad === 'oyun'"); await p.wait_for_timeout(500); return p, El(await p.context.new_cdp_session(p))
async def klavye(b, url):
    p, _ = await ac(b, url, (1280, 800)); await p.keyboard.down('KeyD'); await p.wait_for_timeout(60); await yonde(p, 0); await p.keyboard.up('KeyD'); await p.keyboard.press('ShiftLeft'); await olana(p, '__say.lunge === 1', 2); await p.keyboard.press('Escape'); await olana(p, "Oyun.mode === 'mola'", 2); await p.keyboard.press('Escape'); await olana(p, "Oyun.mode === 'oyna'", 2); return p
OLC = """() => { const S = [], gor = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width && r.height && c.visibility !== 'hidden' && !e.closest('[hidden]'); }, W = innerWidth, H = innerHeight;
 for (const e of document.querySelectorAll('#hud button')) { if (!gor(e)) continue; const r = e.getBoundingClientRect(); if (r.width < 43.5 || r.height < 43.5) S.push(`küçük ${e.className || e.id} ${r.width | 0}x${r.height | 0}`); if (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1) S.push('taşan ' + (e.className || e.id)); }
 for (const e of document.querySelectorAll('#hud *, #ust *')) if (gor(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 13) S.push('ufak yazı ' + (e.className || e.tagName)); return S; }"""
async def olculer(b, url):
    for boy in [(568, 320), (667, 331), YATAY, DIK, (932, 430)]:
        for rol in ('doc', 'kid'):
            p, _ = await ac(b, url, boy, rol, kur=False); d = await p.evaluate(OLC); await p.evaluate('Oyun.S.kids.forEach(k => { k.stun = 9 })'); s = await p.evaluate("(() => { const S = Oyun.S, q = S.spots[7], o = S.human === 'kid' ? S.kids[S.mi] : S.doc; if (S.human === 'doc') q.on = true; o.stun = 0; o.x = q.x; o.y = q.y; })()"); await olana(p, "!document.getElementById('act').hidden", 2); d += await p.evaluate(OLC)
            if rol == 'doc': await p.evaluate("(() => { const S = Oyun.S, k = S.kids[0]; k.x = S.doc.x + 30; k.y = S.doc.y; k.grace = 0; })()"); await olana(p, "!document.getElementById('care').hidden", 3); await p.wait_for_timeout(200); d += await p.evaluate(OLC)
            if CIK: await p.screenshot(path=str(CIK / f'd-{boy[0]}-{rol}.png'))
            await p.context.close(); assert not d, (boy, rol, d)
# Görünen gösterge dikdörtgenleri birbirine binmez (izin: 3 px, adlar ve simgeler dahil)
BIN = """() => { const A = [['üst', '.h-ust'], ['ileti', '.h-toast.on'], ['köşe', '.h-kare'], ['tuş', '.h-tus .t'], ['iş', '#act'], ['simge', '.u-im .u-ic'], ['balon', '.u-balon'], ['ad', '.u-ad span'], ['yazı', '.u-yazi b']], L = [];
 for (const [ad, s] of A) for (const e of document.querySelectorAll(s)) { const r = e.getBoundingClientRect(), c = getComputedStyle(e); let o = 1; for (let x = e; x && x.id !== 'oyun'; x = x.parentElement) o *= +getComputedStyle(x).opacity; if (r.width && c.visibility !== 'hidden' && o > .15 && !e.closest('[hidden]') && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight) L.push([ad, r.left, r.top, r.right, r.bottom, e.textContent.slice(0, 14)]); }
 const S = []; for (let i = 0; i < L.length; i++) for (let j = 0; j < i; j++) { const a = L[i], b = L[j], w = Math.min(a[3], b[3]) - Math.max(a[1], b[1]), h = Math.min(a[4], b[4]) - Math.max(a[2], b[2]); if (w > 3 && h > 3 && !(a[0] === b[0] && (a[0] === 'tuş' || a[0] === 'köşe')) && !(a[0] === 'yazı' || b[0] === 'yazı')) S.push(`${b[0]}(${b[5]}) x ${a[0]}(${a[5]}) ${w | 0}x${h | 0}`); } return [L.length, S]; }"""
async def binme(b, url):
    top, kotu, say = 0, {}, 0
    for boy, rol, el in [(YATAY, 'doc', 'sag'), (YATAY, 'kid', 'sol'), ((667, 331), 'kid', 'sag'), (DIK, 'doc', 'sag')]:
        p, _ = await ac(b, url, boy, rol, kur=False); await p.evaluate("(el) => { Oyun.el(el); const S = Oyun.S; S.t = 20; S.phone.ring = 14; S.tea.ready = true; [0, 1, 3, 5].forEach(i => { if (S.human === 'doc') S.spots[i].on = true; }); S.kids.forEach((k, i) => { k.name = ['Uykusuz_34', 'Ayşe', 'Terlikçi', 'Gece Kuşu', 'Mert'][i]; k.human = k !== S.kids[S.mi] || k.human; k.bot = true; }); S.med.on = true; S.med.left = 30; S.doc.tray = true; S.kids.forEach(k => k.med = 1); let n = 0; window.__z = setInterval(() => { const S = Oyun.S; if (!S) return; const k = [...S.kids, S.doc][n++ % (S.kids.length + 1)]; Ust.soyle(k, ['Bana bakmıyosun!', 'Yakalayamazsın!', 'Kaçııın!', 'Annemi isterim!', 'Ben bi şey yapmadım!'][n % 5], 1.6, n % 3); if (n % 4 === 0) Ust.yazi('PAT!', k.x, k.y, 84); }, 260); }", el)
        for _ in range(45): await p.wait_for_timeout(70); n, s = await p.evaluate(BIN); say += 1; top += n; [kotu.__setitem__(x, kotu.get(x, 0) + 1) for x in s]
        if CIK: await p.screenshot(path=str(CIK / f'd-binme-{boy[0]}-{rol}.png'))
        await p.context.close()
    print(f'        {say} kare, {top} öğe, {sum(kotu.values())} çakışma'); assert not kotu, dict(sorted(kotu.items(), key=lambda a: -a[1])[:8])
async def karanlik(b, url):  # elektrik kesikken görünmeyen çocuğun yeri doktora sızmaz
    p, _ = await ac(b, url); await p.evaluate("(() => { const S = Oyun.S; S.darkT = 9; S.darkAt = 1e9; const k = S.kids[0]; k.x = 762; k.y = 416; k.human = true; k.name = 'Gizli'; S.doc.fx = -1; S.doc.fy = 0; })()"); await olana(p, 'Oyun.S.kids[0].gizli', 3); await p.evaluate("Ust.soyle(Oyun.S.kids[0], 'Buradayım!', 2, 2)"); await p.wait_for_timeout(200)
    s = await p.evaluate("[...document.querySelectorAll('#ust>div')].filter(e => getComputedStyle(e).visibility !== 'hidden').map(e => e.textContent).join('|')"); assert 'Gizli' not in s and 'Buradayım' not in s, s; assert not await p.evaluate("document.querySelector('.t.a').classList.contains('sicak')"); return p
async def vurus(b, url):  # çarpınca kısa donma; azaltılmış harekette yok; parmak bırakılmaz
    OL = "() => new Promise(r => { const S = Oyun.S, k = S.kids[S.mi], D = []; let o = performance.now(), t = S.t; S.ev('hit', { x: k.x, y: k.y, who: k.id, kind: 0 }); let n = 0; const f = () => { const a = performance.now(); if (S.t === t) D.push(a - o); o = a; t = S.t; ++n < 30 ? requestAnimationFrame(f) : r(D.reduce((x, y) => x + y, 0)); }; requestAnimationFrame(f); })"
    p, e = await ac(b, url, rol='kid'); ms = await p.evaluate(OL); assert 15 < ms < 140, ms; await p.context.close(); p = await sayfa(b, url, YATAY, dict(sunucu='yok'), once=ON, reduced_motion='reduce'); await olana(p, "window.Ekran && Ekran.ad === 'ana'"); await p.click('#ana-tek'); await p.click('.rol >> nth=1'); await p.click('.gece >> nth=0'); await olana(p, "Ekran.ad === 'oyun' && Oyun.S.t > .05"); await p.evaluate(KUR); ms2 = await p.evaluate(OL); assert ms2 == 0, ms2; print(f'        donma {ms:.0f} ms, azaltılmış harekette {ms2:.0f} ms'); return p
async def maymun(b, url):  # 3 parmakla rastgele 25'er saniye: hata yok, takılı parmak yok
    import random; R = random.Random(5)
    for rol in ('doc', 'kid'):
        p, e = await ac(b, url, rol=rol, kur=False); son = asyncio.get_event_loop().time() + 25
        while asyncio.get_event_loop().time() < son and await p.evaluate("Ekran.ad === 'oyun'"):
            i = R.randint(1, 3); x, y = R.randint(5, 839), R.randint(60, 385)
            if i not in e.n: await e.bas(i, x, y)
            elif R.random() < .6: await e.git(i, x, y, 2)
            else: await e.kalk(i)
            await p.wait_for_timeout(R.randint(5, 60))
        for i in list(e.n): await e.kalk(i)
        await p.wait_for_timeout(400); assert await p.evaluate('Oyun.parmak') == 0 and await p.evaluate('Math.hypot(Oyun.kol.x, Oyun.kol.y)') == 0; h = [x for x in p.hatalar if x.startswith('HATA')]; assert not h, h; await p.context.close()
T = {'üst üste binme': binme, 'rastgele üç parmak': maymun, 'vuruş hissi': vurus, 'karanlıkta sızıntı yok': karanlik, '12 noktadan kol': on_iki_nokta, 'ölü bölge ve hız': olu_bolge, 'iki parmak, 10 basış': iki_parmak, 'çocuk: yürürken dört tuş': bes_parmakli_cocuk, 'dinlenen parmak, son parmak': dinlenen, 'kart açılıp kapanırken basılı parmak': kart, 'düğmeden sürükleme': dugmeden, 'erken basış': tampon, 'dik telefonda dört yön': dik, 'ekran çevirme': cevirme, 'pointercancel': iptal, 'ekran kenarı': kenar, 'fiske': fiske, 'çırpınma her yerde': cirpinma, 'sol el': sol_el, 'çevrimiçi': cevrimici, 'ilk oyun': ilk_oyun, 'klavye': klavye, 'dokunma hedefi ve yazı boyu': olculer}
async def main():
    if CIK: CIK.mkdir(parents=True, exist_ok=True)
    srv, url = yayinla()
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        for ad, f in T.items():
            if SUZ and SUZ not in ad: continue
            try:
                p = await f(b, url)
                if p: h = [x for x in p.hatalar if x.startswith('HATA')]; assert not h, h; await p.context.close()
                print('tamam ', ad, flush=True); gecen_.append(ad)
            except Exception as e:
                kalan.append(ad); print('KALDI ', ad, repr(e)[:500], flush=True)
                for c in b.contexts: await c.close()
        await b.close()
    srv.shutdown(); print(f'{len(gecen_)} geçti, {len(kalan)} kaldı', kalan or ''); sys.exit(bool(kalan))
if __name__ == '__main__': asyncio.run(main())
