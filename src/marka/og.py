import asyncio,os
from playwright.async_api import async_playwright
from PIL import Image
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(); p=await b.new_page(viewport=dict(width=1200,height=630)); await p.goto('file:///home/claude/tmp-marka/og.html'); await p.wait_for_timeout(500); await p.screenshot(path='/home/claude/tmp-marka/og.png'); await b.close()
asyncio.run(m())
im=Image.open('/home/claude/tmp-marka/og.png').convert('RGB'); im.quantize(256,dither=Image.Dither.FLOYDSTEINBERG).save('/home/claude/tmp-marka/og-kucuk.png',optimize=True)
im.save('/home/claude/tmp-marka/og.jpg',quality=90,subsampling=0); print(os.path.getsize('/home/claude/tmp-marka/og-kucuk.png'),os.path.getsize('/home/claude/tmp-marka/og.jpg'))
