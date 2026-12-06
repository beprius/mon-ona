import asyncio, os, json
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
URL = os.environ.get('OM_URL', 'http://localhost:8000/index.html')
JS = r"""(lang) => {
  OM.store.state.settings.fumetLang = lang;
  const caTexts = {}, enTexts = {}, errs = [];
  const units = OM.curriculum.AREAS.flatMap(a => OM.curriculum.worlds[a].units.filter(u => u.kind === 'lesson'));
  units.forEach(u => { for (let L = 1; L <= 5; L++) { OM.adaptive.get(u.concept).level = L; const s = new OM.Session(u);
    for (let i = 0; i < 12; i++) { let ex; try { ex = s.next(); s.i = 0; } catch (e) { errs.push(u.id + ' ' + e.message); continue; }
      const all = [].concat(ex.say || [], ex.hint || [], ex.praise || [], (ex.options || []).flatMap(o => o.say || []));
      all.forEach(it => { if (!it || !it.text) return; const bag = it.lang === 'en' ? enTexts : caTexts; const k = u.area + ':' + it.text.replace(/\d+/g, '#').slice(0, 60); bag[k] = (bag[k] || 0) + 1; });
    } } });
  const pick = (bag, area) => Object.keys(bag).filter(k => k.startsWith(area + ':'));
  return { errs, caMath: pick(caTexts, 'math').slice(0, 15), caRead: pick(caTexts, 'read').filter(k => k.split(':')[1].split(' ').length > 2).slice(0, 25), caEn: pick(caTexts, 'en').slice(0, 15),
           caLogic: pick(caTexts, 'logic').slice(0, 15), enLogic: pick(enTexts, 'logic').slice(0, 8), enMathCount: pick(enTexts, 'math').length, enReadCount: pick(enTexts, 'read').length, enMathSample: pick(enTexts, 'math').slice(0, 6), enReadSample: pick(enTexts, 'read').slice(0, 8) };
}"""
async def skip_name(pg):
    # Primera execució: l'app demana el nom; les proves el donen per fet.
    if await pg.locator('#kid-name').count():
        await pg.evaluate("OM.store.change(s => { s.profile.nameSet = true; s.profile.grade = s.profile.grade || 'i4'; s.profile.gradeSet = true; }, {now: true}); OM.ui.go('start')")
        await pg.wait_for_selector('#go')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**BROWSER)
        pg = await b.new_page()
        await pg.goto(URL); await pg.wait_for_selector('#go'); await skip_name(pg)
        for lang in ['en', 'ca']:
            r = await pg.evaluate(JS, lang)
            print('=====', lang); print(json.dumps(r, ensure_ascii=False, indent=0))
        await b.close()
asyncio.run(main())
