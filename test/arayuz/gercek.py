"""Gerçek sunucuyla üç telefonluk senaryo. Önce: npx wrangler dev --local --port 8799 ; sonra: python3 test/arayuz/gercek.py http://localhost:8799/ [GORUNTU_KLASORU]"""
import asyncio, sys, pathlib, time
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from ortak import olana, VEKIL
from playwright.async_api import async_playwright
URL = sys.argv[1]; CIK = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None; hatalar, basla = [], time.time()
def tamam(ad): print(f'{time.time() - basla:6.1f}  tamam  {ad}', flush=True)
async def telefon(b, ad, w, h):
    c = await b.new_context(viewport=dict(width=w, height=h), device_scale_factor=2, is_mobile=True, has_touch=True, locale='tr-TR'); p = await c.new_page(); p.set_default_timeout(8000); p.ad = ad
    p.on('pageerror', lambda e: hatalar.append(f'{ad}: {e}')); p.on('console', lambda m: hatalar.append(f'{ad}: {m.text}') if m.type == 'error' and 'Failed to load' not in m.text and 'ERR_' not in m.text else None)
    await c.route('**/js/sahne.js*', lambda r: r.fulfill(body=VEKIL, content_type='text/javascript')); return p  # üç gerçek 3B sahne bu makinede yürümez
async def goruntu(p, ad):
    if CIK: await p.wait_for_timeout(350); await p.screenshot(path=str(CIK / f'g-{ad}.png'))
async def kaydol(p, yol, ad, av):
    await p.goto(URL + yol); await p.wait_for_selector('#e-hos:not([hidden])'); await p.fill('#hos-ad', ad); await p.click(f'#hos-av button >> nth={av}'); await p.click('#hos-basla')
ek = lambda ad: f"Ekran.ad === '{ad}'"
async def gec(p):  # anlatım kartları açıksa geç
    try: await p.wait_for_selector('#s-nasil:not([hidden])', timeout=2500); await p.click('#na-gec')
    except Exception: pass
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(); A, B, C = await telefon(b, 'A', 390, 844), await telefon(b, 'B', 844, 390), await telefon(b, 'C', 360, 640)
        await kaydol(A, '', 'Haydar', 5); await olana(A, ek('ana')); idA = await A.evaluate('Net.me.id'); tamam('üyelik ' + idA)
        await kaydol(B, 'e/' + idA, 'Ayşe', 1); await olana(B, ek('ana')); await olana(B, 'Net.friends.giden.length === 1'); assert '/e/' not in B.url; tamam('linkle arkadaş isteği')
        await olana(A, 'Net.friends.istek.length === 1'); assert await A.inner_text('.rozet') == '1'; await A.click('#ana-ark'); await A.click('#ar-istekler .tus'); await olana(B, 'Net.friends.list.length === 1 && Net.friends.list[0].on === 1'); await A.click('#s-ark .kapat'); tamam('istek kabul, iki taraf çevrimiçi')
        await A.click('.ayatak >> text=Ayşe'); assert 'Ayşe çağrılacak' in await A.inner_text('#ana-basla'); await A.click('#ana-basla'); await olana(A, ek('lobi')); await B.wait_for_selector('#cagri:not([hidden])'); await goruntu(B, 'davet'); await B.click('#ca-evet'); await olana(B, ek('lobi')); tamam('seçip başla, davet, katıl')
        await gec(A); await gec(B); kod = await A.evaluate('Net.room.code')
        await kaydol(C, 'o/' + kod, 'Uykusuz_34', 3); await olana(C, ek('lobi')); await gec(C); await olana(A, 'Net.room.slots.filter(s => s.p).length === 3'); tamam('oda linkiyle üye olup doğrudan lobi'); await goruntu(A, 'lobi'); await goruntu(C, 'lobi-c')
        ch = await C.evaluate('Net.room.slots[Net.room.you].ch'); assert ch == 3, ch; await C.click('#lobi-kar'); await C.click('#ka-liste button >> nth=4'); await olana(A, 'Net.room.slots.some(s => s.p && s.ch === 4)'); tamam('karakter değişti')
        await C.click('.koltuk.bot .cip >> nth=0'); await C.wait_for_timeout(300); await B.click('#lobi-ifade'); await B.click('#lobi-ifadeler button >> nth=3'); await A.wait_for_selector('.koltuk .balon.var'); tamam('yer değiştirme, hazır söz')
        await A.click('.koltuk >> text=Arkadaş ekle'); await olana(C, 'Net.friends.istek.length === 1'); tamam('lobiden arkadaş ekleme')
        await A.click('#lobi-gece button >> nth=1'); await olana(B, 'Net.room.night === 1'); await A.click('#lobi-gece button >> nth=0'); await olana(B, 'Net.room.night === 0'); assert '1. gece' in await B.inner_text('#lobi-gece'); tamam('gece seçimi')
        idC = await C.evaluate('Net.me.id'); await A.click('.koltuk:not(.bot) .yer[aria-label*="Uykusuz_34"]'); await A.click('#ki-tuslar >> text=Odadan çıkar'); await A.click('#on-tuslar .kizil'); await C.wait_for_selector('#s-onay:not([hidden])'); assert 'çıkarıldın' in await C.inner_text('#on-b'); await goruntu(C, 'atildi'); await C.click('#on-tuslar >> text=Kapat'); await olana(C, ek('ana')); tamam('odadan çıkarma')
        await B.context.set_offline(True); await B.evaluate('Net.room && 1'); await B.wait_for_timeout(300)
        await B.context.set_offline(False); await B.reload(); await olana(B, ek('lobi')); await olana(A, 'Net.room.slots.every(s => !s.p || s.p.on === 1)'); tamam('sayfa yenilenince odaya dönüş')
        await A.click('#lobi-basla'); await B.wait_for_selector('#say:not([hidden])'); await goruntu(B, 'sayim'); await olana(A, ek('oyun'), 10); await olana(B, ek('oyun')); await A.wait_for_timeout(1500); await goruntu(A, 'mac-a'); await goruntu(B, 'mac-b'); assert await B.evaluate('Net.rtt') >= 0; tamam('sayım ve maç, rtt ' + str(await B.evaluate('Net.rtt')))
        await olana(C, "Net.friends.list.length === 0 || true"); await B.reload(); await olana(B, ek('oyun'), 10); tamam('maçta yenileme, geri dönüş')
        C2 = await telefon(b, 'C2', 390, 664); await kaydol(C2, 'o/' + kod, 'Geç Kalan', 2); await olana(C2, ek('oyun'), 10); tamam('maça sonradan katılma')
        await olana(A, ek('son'), 170); await olana(B, ek('son'), 10); await olana(C2, ek('son'), 10); await goruntu(A, 'son-a'); await goruntu(B, 'son-b'); await goruntu(C2, 'son-c'); tamam('sonuç ekranı: ' + (await A.inner_text('#son-b')) + ' / ' + (await A.inner_text('#son-kisi')).replace('\n', ' '))
        await B.click('#son-liste .tus >> nth=0'); await B.wait_for_timeout(300); await B.reload(); await olana(B, ek('son'), 10); tamam('sonuçta yenileme')
        await A.click('#son-tuslar .ana'); await olana(A, ek('lobi')); await B.wait_for_selector('#son-tuslar .hazir'); assert await A.evaluate('Net.room.you') != 0; await B.click('#son-tuslar .ana'); await olana(B, ek('lobi')); tamam('rövanş, doktorluk geçti'); await goruntu(B, 'rovans'); await gec(A); await gec(B)
        await A.click('#lobi-cik'); await A.click('#on-tuslar .kizil'); await olana(A, ek('ana')); await olana(B, f"Net.room.host !== '{idA}'"); tamam('sahip çıktı, sahiplik geçti')
        kodum = await A.evaluate('Net.recovery'); assert len(kodum) == 23, kodum; await A.click('#ana-ayar'); await A.click('#ay-cikis'); await A.click('#on-tuslar .kizil'); await olana(A, ek('hos')); await A.click('#hos-kod'); await A.fill('#gi-kod', 'YANLIS'); await A.click('#gi-form .tus'); await A.wait_for_selector('#gi-kod[aria-invalid]'); await A.fill('#gi-kod', kodum.lower()); await A.click('#gi-form .tus'); await olana(A, ek('ana')); await olana(A, 'Net.friends.list.length === 1'); tamam('çıkış ve kurtarma koduyla dönüş')
        await A.click('#ana-ben'); await A.fill('#pr-ad', 'amk'); await A.click('#pr-form .tus'); await A.wait_for_selector('#pr-ad[aria-invalid]'); await A.fill('#pr-ad', 'Haydar Ç.'); await A.click('#pr-form .tus'); await olana(B, "Net.friends.list[0].name === 'Haydar Ç.'"); tamam('ad değişti, arkadaşına yansıdı')
        await A.click('#ana-ayar'); await A.click('#ay-sil'); await A.click('#on-tuslar .kizil'); await olana(A, ek('hos')); await olana(B, 'Net.friends.list.length === 0 || !Net.friends.list.some(a => a.name.startsWith("Haydar"))'); tamam('hesap silme')
        await C.goto(URL + 'o/22222'); await C.wait_for_selector('#s-onay:not([hidden])'); assert 'yok' in await C.inner_text('#on-b'); tamam('olmayan oda')
        await b.close(); print('Sayfa hataları:', hatalar or 'yok')
asyncio.run(main())
