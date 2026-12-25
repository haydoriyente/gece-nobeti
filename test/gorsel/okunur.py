"""SANAT.md bölüm 8 ölçümü. Her sahne iki kez çizilir: normal ve kimlik (yalnız karakterler, ayrı kırmızı tonda).
Kullanım: python3 test/gorsel/okunur.py [cikti_klasoru] [sahne ...]"""
import asyncio, base64, io, json, os, sys
import numpy as np
from PIL import Image, ImageFilter
from playwright.async_api import async_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
arg = sys.argv[1:]; cik = arg[0] if arg else '/tmp/okunur'; os.makedirs(cik, exist_ok=True)
SAHNE = arg[1:] or ['sakin', 'yogun', 'kizgin', 'tuzak', 'ilac', 'karanlik']
AD = {37: 'Roket', 71: 'Pamuk', 103: 'Zıpır', 139: 'Fırtına', 173: 'Bıcır', 211: 'Doktor'}
W, H = 844, 390
# yaramazlık ışığı olmayan oda içi zemin parçaları (sim birimi): eşyasız, önündeki duvarın kapatmadığı dikdörtgenler
ODA = {'yatak1': (60, 250, 320, 312), 'istasyon': (430, 250, 800, 312), 'oyun': (880, 275, 1080, 312), 'koridor': (180, 372, 1100, 440), 'yatak2': (60, 500, 180, 560), 'tv': (440, 500, 690, 600), 'yemek': (880, 500, 940, 660)}

def lab_L(rgb):
    c = rgb.astype(np.float64) / 255; c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4); y = c @ np.array([.2126, .7152, .0722])
    return np.where(y > .008856, 116 * np.cbrt(y) - 16, 903.3 * y)
def sis(m, r):  # genişletme
    im = Image.fromarray((m * 255).astype(np.uint8)); return np.asarray(im.filter(ImageFilter.MaxFilter(2 * r + 1))) > 0
def kor(rgb):  # kırmızı-yeşil renk körlüğü (döteranopi, Viénot 1999)
    c = (rgb / 255.) ** 2.2; M = np.array([[.29275, .70725, 0], [.29275, .70725, 0], [-.02234, .02234, 1]]); return (np.clip(c @ M.T, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)

async def main():
    rapor, tamam = {}, True
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': W, 'height': H}); pg.on('pageerror', lambda e: print('HATA', e)); pg.on('console', lambda m: m.type == 'error' and print('HATA', m.text[:600]))
        await pg.set_content('<body style="margin:0;background:#000"><canvas></canvas>')
        for f in ('public/js/sim.js', 'public/js/sahne.js', 'test/gorsel/sahneler.js'): await pg.add_script_tag(path=os.path.join(KOK, f))
        async def foto(): return np.asarray(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
        for ad in SAHNE:
            await pg.evaluate('Sahne._ic&&(Sahne._ic.kimlik(false))'); bilgi = await pg.evaluate(f'sahneCiz("{ad}")'); im = await foto()
            isikli = await pg.evaluate(f'''(()=>{{const L=Sahne._ic.D.yar.L; return Object.values(L).filter(o=>o.ac>.05).map(o=>[o.l.x,o.l.y,o.l.r])}})()''')
            odalar = await pg.evaluate('o=>Object.fromEntries(Object.entries(o).map(([k,[a,b,c,d]])=>[k,[[a,b],[c,b],[c,d],[a,d]].map(q=>{const e=Sahne.ekran(q[0],q[1],0);return [e.x,e.y]})]))', ODA)
            await pg.evaluate('Sahne._ic.kimlik(true)'); await pg.evaluate(f'sahneCiz("{ad}")'); kim = await foto(); await pg.evaluate('Sahne._ic.kimlik(false)')
            Image.fromarray(im).save(f'{cik}/{ad}.png'); L = lab_L(im); r = kim[..., 0].astype(int); hepsi = (r > 8) & (kim[..., 1] < 40); hepsiG = sis(hepsi, 2); esya = sis(kim[..., 1] > 40, 5)
            gri = np.asarray(Image.fromarray(im).convert('L').filter(ImageFilter.BoxBlur(4))); Image.fromarray(gri).save(f'{cik}/{ad}-gri9.png'); Image.fromarray(kor(im)).save(f'{cik}/{ad}-renkkoru.png')
            k = {}; Lb = lab_L(np.repeat(gri[..., None], 3, 2))
            for v, isim in AD.items():
                m = (r == v) & (kim[..., 1] == 0) & (kim[..., 2] == 0)
                if m.sum() < 120: continue
                ys, xs = np.nonzero(m); kenar = xs.min() <= 1 or xs.max() >= W - 2 or ys.min() <= 1 or ys.max() >= H - 2
                cev = sis(m, 24) & ~hepsiG; fark = L[m].mean() - L[cev].mean(); dok = v == 211
                hsv = np.asarray(Image.fromarray(im).convert('HSV'))[..., 1] / 255.
                k[isim] = dict(L=round(float(L[m].mean()), 1), cevre=round(float(L[cev].mean()), 1), fark=round(float(fark), 1), bulanik=round(float(Lb[m].mean() - Lb[cev].mean()), 1), boy=round((ys.max() - ys.min() + 1) / H * 100, 1), S=round(float(hsv[m].mean()), 2), kesik=bool(kenar))
            sat = np.asarray(Image.fromarray(im).convert('HSV'))[..., 1] / 255.; S = float(sat[~hepsiG].mean())
            zem = {}
            if not isikli and ad != 'karanlik':
                for o, q in odalar.items():
                    x0, x1 = max(0, int(min(a[0] for a in q))), min(W, int(max(a[0] for a in q))); y0, y1 = max(0, int(min(a[1] for a in q))), min(H, int(max(a[1] for a in q)))
                    if x1 - x0 < 24 or y1 - y0 < 12: continue
                    a = L[y0:y1, x0:x1][~(sis(hepsi, 12) | esya)[y0:y1, x0:x1]]; zem[o] = [round(float(a.mean()), 1), round(float(a.std()), 1)]
            rapor[ad] = dict(karakter=k, doygunluk=round(S, 3), zemin=zem, cagri=bilgi['cagri'], ucgen=bilgi['ucgen'], isikli=len(isikli))
            alt = (12, 20) if isikli else (18, 28); kot = []
            for isim, q in k.items():
                if q['kesik']: continue
                if q['fark'] < (alt[1] if isim == 'Doktor' else alt[0]): kot.append(f"{isim} fark {q['fark']}")
                if isim != 'Doktor' and q['boy'] < 14 and ad not in ('ilac',): kot.append(f"{isim} boy %{q['boy']}")
                if abs(q['bulanik']) < 6: kot.append(f"{isim} bulanıkta silik {q['bulanik']}")
            if S > .45: kot.append(f'doygunluk {S:.2f}')
            kot += [f'zemin {o} std {v[1]}' for o, v in zem.items() if v[1] > 7]
            if bilgi['cagri'] > 120: kot.append('çağrı'); 
            if bilgi['ucgen'] > 90000: kot.append(f"üçgen {bilgi['ucgen']}")
            tamam &= not kot; print(f"\n== {ad}: doygunluk {S:.2f}, çağrı {bilgi['cagri']}, üçgen {bilgi['ucgen']}  {'TAMAM' if not kot else 'EKSİK: ' + ', '.join(kot)}")
            for isim, q in k.items(): print(f"   {isim:8} L {q['L']:5} çevre {q['cevre']:5} fark {q['fark']:5} bulanık {q['bulanik']:5} boy %{q['boy']} S {q['S']}{' (kenarda)' if q['kesik'] else ''}")
            if zem: print('   zemin L ort/std:', zem)
        await b.close()
    json.dump(rapor, open(f'{cik}/rapor.json', 'w'), ensure_ascii=False, indent=1); print('\nSONUÇ:', 'TAMAM' if tamam else 'EKSİK VAR')
asyncio.run(main())
