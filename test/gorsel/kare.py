"""Örnek bir sahnenin tek karesini çeker. Kullanım: python3 test/gorsel/kare.py <sahne> <cikti.png> [genislik yukseklik] [--vitrin] [--gen=N] [--yer=x,y]
Sahne adları: test/gorsel/sahneler.js (sakin yogun kizgin tuzak ilac karanlik kosu yataklar oyunodasi durum1 durum2 bos ...)"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
a = [q for q in sys.argv[1:] if not q.startswith('--')]; ek = dict(q[2:].split('=') if '=' in q else (q[2:], '1') for q in sys.argv[1:] if q.startswith('--'))
W, H = (int(a[2]), int(a[3])) if len(a) > 3 else (844, 390)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=2); pg.on('pageerror', lambda e: print('HATA', e)); pg.on('console', lambda m: m.type == 'error' and print('HATA', m.text[:600]))
        await pg.set_content('<body style="margin:0;background:#000"><canvas></canvas>')
        for f in ('public/js/sim.js', 'public/js/sahne.js', 'test/gorsel/sahneler.js'): await pg.add_script_tag(path=os.path.join(KOK, f))
        o = {'dpr': 2}
        if 'vitrin' in ek: o['mod'] = 'vitrin'
        if 'gen' in ek: o['gen'] = float(ek['gen'])
        if 'yer' in ek: x, y = ek['yer'].split(','); o['izle'] = {'x': float(x), 'y': float(y)}
        print(await pg.evaluate(f'sahneCiz("{a[0]}", {json.dumps(o)})')); await pg.screenshot(path=a[1]); await b.close()
asyncio.run(main())
