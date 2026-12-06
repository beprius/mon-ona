import asyncio
import os
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
async def skip_name(pg):
    # Primera execució: l'app demana el nom; les proves el donen per fet.
    if await pg.locator('#kid-name').count():
        await pg.evaluate("OM.store.change(s => { s.profile.nameSet = true; s.profile.grade = s.profile.grade || 'i4'; s.profile.gradeSet = true; }, {now: true}); OM.ui.go('start')")
        await pg.wait_for_selector('#go')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**BROWSER)
        ctx = await b.new_context(viewport={'width':1512,'height':945}, accept_downloads=True)
        pg = await ctx.new_page()
        errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(os.environ.get('OM_URL', 'http://localhost:8000/index.html')); await pg.wait_for_selector('#go'); await skip_name(pg); await pg.keyboard.press('Enter'); await pg.wait_for_selector('.world-card')
        # Simulem un mes d'ús amb dades sintètiques per veure els gràfics
        await pg.evaluate("""() => {
          const s = OM.store.state; const U = OM.util;
          for (let d = 40; d >= 0; d--) { if (Math.random() < .3) continue; const k = U.dayKey(Date.now() - d*864e5); s.stats.daily[k] = { ms: { en: Math.random()*6e5, math: Math.random()*6e5, read: Math.random()*6e5, play: Math.random()*2e5 }, acts: 3, ex: 20, first: 10 + Math.floor(Math.random()*10), hints: 3, errors: 4 };
            ['read','math','en'].forEach(a => { const u = OM.U = U.pick(OM.curriculum.worlds[a].units.filter(x=>x.kind==='lesson')); s.history.push({ t: Date.now()-d*864e5, area: a, unit: u.id, kind: 'lesson', concept: u.concept, dur: 300000, n: 7, first: 5, hints: 1, errors: 2, stars: 2, lv: 2 }); const m = OM.adaptive.get(u.concept); for (let i=0;i<5;i++) OM.adaptive.record(u.concept, { errors: Math.random()<.3?1:0 }); s.progress[a][u.id] = { stars: 2, plays: 1 }; }); }
          OM.store.storage.saveNow(s);
        }""")
        # Entrada amb PIN real
        await pg.click('#btn-parents')
        await pg.wait_for_selector('#pin-in'); await pg.wait_for_timeout(150)
        await pg.keyboard.type('1234'); await pg.keyboard.press('Enter')
        await pg.wait_for_selector('.ptabs')
        for t in ['summary','concepts','history','settings','voices','backup','about']:
            await pg.click(f'.ptab[data-t="{t}"]'); await pg.wait_for_timeout(400)
            await pg.screenshot(path=f'p_{t}.png', full_page=(t=='summary'))
        # Exportació
        await pg.click('.ptab[data-t="backup"]'); await pg.wait_for_timeout(300)
        async with pg.expect_download() as dl:
            await pg.click('#b-exp')
        d = await dl.value; await d.save_as('/tmp/backup.json'); print('downloaded', d.suggested_filename)
        await pg.wait_for_timeout(300)
        if await pg.locator('#overlay.on').count(): await pg.click('#overlay .btn.primary')
        async with pg.expect_download() as dl:
            await pg.click('#b-csv')
        d = await dl.value; await d.save_as('/tmp/stats.csv'); print('csv', d.suggested_filename)
        await pg.wait_for_timeout(300)
        if await pg.locator('#overlay.on').count(): await pg.click('#overlay .btn.primary')
        # Reset amb confirmació i després importació de la còpia
        before = await pg.evaluate("OM.store.state.history.length")
        await pg.click('#b-reset'); await pg.fill('#reset-in', 'esborrar'); await pg.click('#overlay .btn.danger'); await pg.wait_for_timeout(600)
        after_reset = await pg.evaluate("OM.store.state.history.length")
        await pg.set_input_files('#b-file', '/tmp/backup.json'); await pg.wait_for_selector('#overlay.on'); await pg.click('#overlay .btn.primary'); await pg.wait_for_timeout(800)
        after_import = await pg.evaluate("OM.store.state.history.length")
        print('history before/reset/import', before, after_reset, after_import)
        snaps = await pg.evaluate("OM.store.storage.listSnapshots().then(l => l.map(x => x.reason))")
        print('snapshots', snaps)
        # Fitxer invàlid
        open('/tmp/bad.json','w').write('{"hola": 1}')
        await pg.set_input_files('#b-file', '/tmp/bad.json'); await pg.wait_for_selector('#overlay.on'); print('bad import msg:', await pg.inner_text('#overlay .modal-body')); await pg.click('#overlay .btn')
        # PIN incorrecte
        await pg.click('.ptab.exit'); await pg.click('#btn-parents'); await pg.wait_for_selector('#pin-in'); await pg.wait_for_timeout(150); await pg.keyboard.type('9999'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        print('wrong pin screen:', await pg.evaluate("document.body.dataset.screen"))
        print('errors', errs)
        await b.close()
asyncio.run(main())
