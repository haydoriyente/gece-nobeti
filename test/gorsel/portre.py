"""Karakter görsellerini üretir: public/img/kar/*.webp. Kullanım: python3 test/gorsel/portre.py [cikti_klasoru] [--taslak]"""
import asyncio, base64, io, os, subprocess, sys, tempfile
from PIL import Image
from playwright.async_api import async_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
cik = next((a for a in sys.argv[1:] if not a.startswith('--')), os.path.join(KOK, 'public/img/kar')); os.makedirs(cik, exist_ok=True)
AD = ['mutlu', 'saskin', 'uyku', 'kizgin']

def kaydet(im, ad, sinir):
    for q in (88, 82, 76, 68, 60, 50):
        im.save(os.path.join(cik, ad), 'WEBP', quality=q, alpha_quality=90, method=6)
        if os.path.getsize(os.path.join(cik, ad)) <= sinir * 1024: break
    return os.path.getsize(os.path.join(cik, ad)) // 1024

async def main():
    with tempfile.TemporaryDirectory() as t:
        js = os.path.join(t, 'p.js'); subprocess.run([os.path.join(KOK, 'node_modules/.bin/esbuild'), os.path.join(KOK, 'test/gorsel/portre.js'), '--bundle', '--log-level=warning', '--outfile=' + js], check=True)
        async with async_playwright() as p:
            b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
            pg = await b.new_page(); pg.on('pageerror', lambda e: print('HATA', e))
            await pg.set_content('<canvas></canvas>'); await pg.add_script_tag(path=os.path.join(KOK, 'public/js/sim.js')); await pg.add_script_tag(path=js); await pg.wait_for_function('window.hazir')
            async def al(ifade): return Image.open(io.BytesIO(base64.b64decode((await pg.evaluate(ifade)).split(',')[1]))).convert('RGBA')
            print('ofke', kaydet((await al('ofke(1800)')).resize((900, 900), Image.LANCZOS), 'ofke.webp', 80), 'KB')
            if '--ofke' in sys.argv: await b.close(); return
            for i in range(6):
                for m in AD:
                    if '--taslak' in sys.argv and m not in ('mutlu',): continue
                    im = await al(f'portre({i},"{m}",1280)'); n = kaydet(im.resize((320, 320), Image.LANCZOS), f'{i}-{m}.webp', 24)
                    if m == 'mutlu': n2 = kaydet(im.resize((640, 640), Image.LANCZOS), f'{i}-mutlu@2x.webp', 45); print(i, m, n, 'KB, @2x', n2, 'KB')
            if '--kahraman' in sys.argv or '--taslak' not in sys.argv:
                if await pg.evaluate('!!window.kahraman'): print('kahraman', kaydet((await al('kahraman(2800,1600)')).resize((1400, 800), Image.LANCZOS), 'kahraman.webp', 150), 'KB')
            await b.close()
asyncio.run(main())
