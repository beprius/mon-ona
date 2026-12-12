"""(v2.13.2) El cel d'estrelles: botó «Tornar» al lloc d'on s'ha vingut (Trofeus amb la mateixa pestanya, la casa)
i el contenidor ja no hereta l'estil .sky del minijoc dels globus (alçada fixa i retallat).
Ús: OM_URL=http://localhost:8001/index.html CHROME=/ruta/chrome python3 sky_back.py  → Problemes: 0"""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = os.environ.get('OM_URL', 'http://localhost:8001/index.html')
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
async def main():
    bad = []
    async with async_playwright() as p:
        br = await p.chromium.launch(**BROWSER)
        for w, h in [(1512, 945), (393, 852)]:
            pg = await br.new_page(viewport={'width': w, 'height': h})
            await pg.goto(URL); await pg.wait_for_timeout(4000)   # el service worker pot recarregar la primera vegada
            await pg.evaluate("OM.store.change(s => { s.profile.nameSet = true; s.profile.grade = 'i4'; s.profile.gradeSet = true; s.settings.autoInstructions = false; }, {now: true}); OM.ui.go('trophies')")
            await pg.wait_for_timeout(400)
            await pg.click('.tr-tabs [data-t=medals]'); await pg.wait_for_timeout(200)
            await pg.click('.tr-tabs [data-t=sky]'); await pg.wait_for_timeout(400)
            st = await pg.evaluate("[OM.ui.currentName, getComputedStyle(document.querySelector('.starsky')).overflow]")
            if st != ['sky', 'visible']: bad.append((w, 'sky', st))
            await pg.click('.sky-back'); await pg.wait_for_timeout(300)
            st = await pg.evaluate("[OM.ui.currentName, document.querySelector('.tr-tabs .tab.on') && document.querySelector('.tr-tabs .tab.on').dataset.t]")
            if st != ['trophies', 'medals']: bad.append((w, 'trofeus', st))
            await pg.evaluate("OM.ui.go('house')"); await pg.wait_for_timeout(300)
            await pg.click('#to-sky'); await pg.wait_for_timeout(300)
            await pg.click('.sky-back'); await pg.wait_for_timeout(300)
            st = await pg.evaluate("OM.ui.currentName")
            if st != 'house': bad.append((w, 'casa', st))
        await br.close()
    print('Problemes:', bad or 0)
    sys.exit(1 if bad else 0)
asyncio.run(main())
