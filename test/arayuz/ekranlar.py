"""Her ekranın görüntüsünü dört boyda alır: python3 test/arayuz/ekranlar.py CIKIS_KLASORU [ekran,ekran] [boy,boy]"""
import asyncio, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from ortak import *
from playwright.async_api import async_playwright
BOY = {'390': (390, 844), '360': (360, 640), 'yatay': (844, 390), 'genis': (1280, 800)}
NASIL_YOK = "localStorage.setItem('nb-nasil2-doc','1');localStorage.setItem('nb-nasil2-kid','1');"
UYE = NASIL_YOK + "localStorage.setItem('nb-ben',JSON.stringify({id:'HAYDAR7',name:'Haydar',av:0}));localStorage.setItem('nb-kod','HAYDA-R7K2M-9PQRT-XYZ34');localStorage.setItem('nobet1',JSON.stringify({doc0:3,doc1:1,kid0:1}));"
DOLU = dict(list=ARK, istek=[dict(id='ZEYNEP2', name='Zeynep', av=5)])
async def lobi(p, kisi=True):
    await p.click('#ana-basla'); await p.wait_for_selector('#e-lobi:not([hidden])')
    if kisi: await p.evaluate("""() => { __m.katil({id:'AYSE234',name:'Ayşe',av:1}, 2, 1); __m.katil({id:'YABANC2',name:'Uykusuz_34',av:4}, 3, 4); }"""); await p.wait_for_timeout(150)
async def bekle(p, ms=250): await p.wait_for_timeout(ms)
async def t_hos(p): pass
async def t_ana(p): await p.click('#ana-yatak')
async def t_ana_secili(p): await p.click('.ayatak >> text=Ayşe'); await p.click('.ayatak >> text=Mert')
async def t_kod(p): await p.click('#ana-kod'); await p.fill('#ko-kod', 'K7')
async def t_ayar(p): await p.click('#ana-ayar')
async def t_ark(p): await p.click('#ana-ark')
async def t_kisi(p): await p.click('.ayatak >> text=Selin')
async def t_profil(p): await p.click('#ana-ben')
async def t_kurtar(p): await p.click('#ana-ayar'); await p.click('#ay-kurtar')
async def t_sil(p): await p.click('#ana-ayar'); await p.click('#ay-sil')
async def t_tek(p): await p.click('#ana-tek')
async def t_tekkid(p): await p.click('#ana-tek'); await p.click('.rol:nth-child(2)')
async def t_lobi(p): await lobi(p); await p.evaluate("__m.ifade(2, 0)")
async def t_lobi_bos(p): await lobi(p, False)
async def t_lobi_konuk(p): await lobi(p); await p.evaluate("__m.ben(4); __m.sahip('AYSE234'); __m.katil({id:'MERT567',name:'Mert',av:2,on:0}, 0)")
async def t_ifade(p): await lobi(p); await p.click('#lobi-ifade')
async def t_davet(p): await lobi(p, False); await p.click('#lobi-paylas'); await p.click('#da-liste .tus >> nth=0')
async def t_karakter(p): await lobi(p); await p.evaluate("__m.ben(4)"); await bekle(p); await p.click('#lobi-kar')
async def t_kovma(p): await lobi(p); await p.click('.koltuk:nth-child(4) .yer')
async def t_cagri(p): await p.evaluate("__m.davet({id:'AYSE234',name:'Ayşe',av:1})"); await bekle(p, 600)
async def t_sayim(p): await lobi(p); await p.click('#lobi-basla'); await bekle(p, 1500)
async def t_kopuk(p): await lobi(p); await p.evaluate("__m.sunucu('koptu')"); await bekle(p, 200)
async def t_odadolu(p): await p.wait_for_selector('#s-onay:not([hidden])')
async def t_sonuc(p): await p.wait_for_selector('#e-son:not([hidden])', timeout=60000); await bekle(p, 400)
async def t_nasil1(p): await p.click('#ana-ayar'); await p.click('#ay-nasil'); await p.click('#on-tuslar >> text=Doktor')
async def t_nasil2(p): await t_nasil1(p); await p.click('#na-ileri')
async def t_nasil3(p): await t_nasil2(p); await p.click('#na-ileri')
async def t_nasilk(p): await p.click('#ana-ayar'); await p.click('#ay-nasil'); await p.click('#on-tuslar >> text=Çocuk')
async def t_nasilk3(p): await t_nasilk(p); await p.click('#na-ileri'); await p.click('#na-ileri')
SONUC = """(o) => { const P = (kim,ch,name,human,puan,st) => ({kim,ch,name,human,puan,st}); const r = {win:o.win,night:o.night||0,online:!!o.online,stars:o.stars||0,score:1240,chaos:40,me:o.me,tip:o.tip||'',players:[P('doc',5,o.online?'Haydar':'Doktor',o.me==='doc'||o.online,1450,{calm:11,first:7,fix:6,rage:2,med:3}),P('k0',0,'Roket',false,420,{prank:3,hit:2}),P('k1',1,o.online?'Ayşe':'Pamuk',!!o.online,880,{prank:4,hit:5,trap:2,free:1}),P('k2',2,o.online?'Uykusuz_34':'Zıpır',!!o.online,610,{prank:2,esc:3,cry:5}),P('k3',3,'Fırtına',false,90,{})],yildiz:o.win==='doc'?{kim:'doc',unvan:'Nöbetin kahramanı',neden:'11 çocuğu yatağına yolladı'}:{kim:'k1',unvan:'Terlik şampiyonu',neden:'doktoru 5 kez vurdu'}}; Oyun.stop(); Oyun.onEnd(r); }"""
async def tek_son(p, o): await p.click('#ana-tek'); await p.click('.gece >> nth=0'); await bekle(p, 400); await p.evaluate(SONUC, o); await bekle(p, 300)
async def t_son_tek(p): await tek_son(p, dict(win='doc', me='doc', stars=2))
async def t_son_kayip(p): await tek_son(p, dict(win='kids', me='doc', tip='Açık kalan TV, zil ve sebil kaosu sürekli büyütür.'))
async def t_son_oda(p):
    await lobi(p); await p.evaluate("() => { __m.oda.slots[3].ch = 2; __m.A.sayimMs = 60; __m.sayim(); }"); await olana(p, "Ekran.ad === 'oyun'", 8); await bekle(p, 300)
    await p.evaluate("() => { __m.oda.st='son'; __m.gonder(); }"); o = SONUC.replace('Oyun.onEnd(r)', 'r.slots = JSON.parse(JSON.stringify(__m.oda.slots)); Oyun.onEnd(r)'); await p.evaluate(o, dict(win='kids', me='doc', online=1)); await bekle(p, 300)
async def t_surum(p): await p.evaluate("__m.A.v = 2; Net.retry()"); await bekle(p, 300)
E = {  # ad: (yol, ayar, ön ayar, adım)
 'hos': ('', dict(me=None), '', t_hos), 'hos-davet': ('o/K7M2P', dict(me=None), '', t_hos), 'ana': ('', DOLU, UYE, t_ana), 'ana-secili': ('', DOLU, UYE, t_ana_secili), 'ana-bos': ('', {}, UYE, t_hos), 'ana-sunucusuz': ('', dict(sunucu='yok'), UYE, t_hos), 'ana-koptu': ('', dict(sunucu='koptu'), UYE, t_hos),
 'kod': ('', {}, UYE, t_kod), 'ayar': ('', {}, UYE, t_ayar), 'ark': ('', DOLU, UYE, t_ark), 'kisi': ('', DOLU, UYE, t_kisi), 'profil': ('', {}, UYE, t_profil), 'kurtar': ('', {}, UYE, t_kurtar), 'sil': ('', {}, UYE, t_sil), 'tek': ('', {}, UYE, t_tek), 'tek-cocuk': ('', {}, UYE, t_tekkid),
 'lobi': ('', DOLU, UYE, t_lobi), 'lobi-bos': ('', DOLU, UYE, t_lobi_bos), 'lobi-konuk': ('', DOLU, UYE, t_lobi_konuk), 'ifade': ('', DOLU, UYE, t_ifade), 'davet': ('', DOLU, UYE, t_davet), 'karakter': ('', DOLU, UYE, t_karakter), 'kovma': ('', DOLU, UYE, t_kovma), 'cagri': ('', DOLU, UYE, t_cagri), 'sayim': ('', DOLU, UYE, t_sayim), 'kopuk': ('', DOLU, UYE, t_kopuk),
 'oda-dolu': ('o/DDDD2', dict(odalar={'DDDD2': 'dolu'}), UYE, t_odadolu), 'atildin': ('o/AAAA2', dict(odalar={'AAAA2': 'atildin'}), UYE, t_odadolu), 'nasil-1': ('', {}, UYE, t_nasil1), 'nasil-2': ('', {}, UYE, t_nasil2), 'nasil-3': ('', {}, UYE, t_nasil3), 'nasil-c1': ('', {}, UYE, t_nasilk), 'nasil-c3': ('', {}, UYE, t_nasilk3),
 'son-tek': ('', {}, UYE, t_son_tek), 'son-kayip': ('', {}, UYE, t_son_kayip), 'son-oda': ('', DOLU, UYE, t_son_oda), 'surum': ('', DOLU, UYE, t_surum),
}
# Sığmayan, küçük kalan ya da ekrandan taşan öğeleri bulur
DENETLE = """() => { const S = [], W = innerWidth, gor = e => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.closest('[hidden]') && !e.closest('[inert]') && getComputedStyle(e).visibility !== 'hidden'; }, ad = e => e.id || e.className || e.textContent.slice(0, 20);
 for (const e of document.querySelectorAll('button,a,input')) { if (!gor(e) || e.closest('#oyun')) continue; const r = e.getBoundingClientRect(); if (r.height < 43.5 || r.width < 43.5) S.push(`küçük ${ad(e)} ${r.width | 0}x${r.height | 0}`); if ((r.left < -1 || r.right > W + 1) && !e.closest('.yataklar')) S.push(`taşan ${ad(e)}`); if (e.scrollWidth > e.clientWidth + 1 && !/INPUT/.test(e.tagName) && !e.matches('.ben,.ayatak,.yer,.kare')) S.push(`sığmayan ${ad(e)} ${e.scrollWidth}>${e.clientWidth}`); if (e.matches('input') && parseFloat(getComputedStyle(e).fontSize) < 16) S.push('küçük yazı ' + ad(e)); }
 for (const e of document.querySelectorAll('#ekranlar *,#katman *')) { if (!gor(e) || !e.childNodes.length || ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) continue; if (parseFloat(getComputedStyle(e).fontSize) < 13) S.push('ufak yazı ' + ad(e)); }
 const k = document.querySelector('.ekran:not([hidden])'); if (k) { if (k.scrollWidth > k.clientWidth) S.push('yatay kayma'); if (k.scrollHeight > k.clientHeight + 1) S.push(`dikey kayma ${k.scrollHeight}>${k.clientHeight}`); } const s = document.querySelector('.servis'); if (s && gor(s) && s.scrollHeight > s.clientHeight + 1) S.push(`servis kayıyor ${s.scrollHeight}>${s.clientHeight}`); return S; }"""
async def main():
    cik = pathlib.Path(sys.argv[1]); cik.mkdir(parents=True, exist_ok=True); ekran = sys.argv[2].split(',') if len(sys.argv) > 2 and sys.argv[2] != '-' else list(E); boylar = sys.argv[3].split(',') if len(sys.argv) > 3 else list(BOY); srv, url = yayinla()
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        for ad in ekran:
            yol, ayar, on, adim = E[ad]
            for by in boylar:
                p = await sayfa(b, url, BOY[by], ayar, yol, once=on)
                try:
                    await olana(p, "window.Ekran && Ekran.ad !== 'yukle'", 8); await bekle(p, 200); await adim(p); await bekle(p, 450); d = await p.evaluate(DENETLE)
                except Exception as e: d = ['PATLADI ' + str(e).split('\n')[0]]
                await p.screenshot(path=str(cik / f'{ad}-{by}.png')); h = [x for x in p.hatalar if 'ERR_FAILED' not in x and 'Failed to load' not in x]
                if d or h: print(ad, by, d, h[:4])
                await p.context.close()
        await b.close()
    srv.shutdown()
asyncio.run(main())
