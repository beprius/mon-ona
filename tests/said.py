import asyncio, os, json
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
URL = os.environ.get('OM_URL', 'http://localhost:8000/index.html')
async def skip_name(pg):
    # Primera execució: l'app demana el nom; les proves el donen per fet.
    if await pg.locator('#kid-name').count():
        await pg.evaluate("OM.store.change(s => { s.profile.nameSet = true; s.profile.grade = s.profile.grade || 'i4'; s.profile.gradeSet = true; }, {now: true}); OM.ui.go('start')")
        await pg.wait_for_selector('#go')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**BROWSER)
        pg = await b.new_page(viewport={'width':1512,'height':945})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_selector('#go'); await skip_name(pg)
        await pg.evaluate("OM.store.change(s => { s.settings.fumetLang = 'en'; }, {now:true})")
        await pg.evaluate("OM.speech._utter = (t, l) => { (window.__said = window.__said || []).push(l + ': ' + t); OM.bus.emit('speech:start', {text:t, lang:l}); return Promise.resolve(); }")
        await pg.keyboard.press('Enter'); await pg.wait_for_selector('.world-card'); await pg.wait_for_timeout(300)
        async def grab(js, wait=700):
            await pg.evaluate("window.__said = []"); await pg.evaluate(js); await pg.wait_for_timeout(wait); return await pg.evaluate("window.__said")
        print('home', await grab("OM.ui.go('home')"))
        print('map math', await grab("OM.ui.go('world', {area:'math'})"))
        print('locked', await grab("document.querySelector('.node.locked').click()"))
        print('m-clock', await grab("OM.adaptive.get('math.clock').level = 4; OM.ui.startUnit(OM.curriculum.unit('m-clock'))"))
        print('r-g2', await grab("OM.ui.startUnit(OM.curriculum.unit('r-g2'))"))
        print('r-story-1', await grab("OM.ui.startUnit(OM.curriculum.unit('r-story-1'))", 1200))
        print('shop', await grab("OM.ui.go('shop')"))
        print('balloons', await grab("OM.ui.startUnit(OM.curriculum.unit('m-balloons'))"))
        res = await grab("OM.ui.go('result', { res: { stars: 3, coins: 14, xp: 30, medals: [OM.rewards.MEDALS[0]], sticker: '🅰️', levelUp: 2 }, unit: OM.curriculum.unit('m-count') })")
        print('result', res)
        await pg.screenshot(path='en_result.png')
        print('errors', errs)
        await b.close()
asyncio.run(main())
