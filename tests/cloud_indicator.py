"""Prova de l'indicador del núvol (barra de dalt) i de la pujada immediata en amagar l'app (v2.0.1).
Fa servir el client simulat de Supabase (supabase_mock.js), com cloud_test.py."""
import asyncio, os, shutil
from cloud_test import open_ctx, login, db, check, fails, CONFIG_OFF, HERE, URL, PROFILE
from playwright.async_api import async_playwright

HIDE = """(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
  document.dispatchEvent(new Event('visibilitychange')); })()"""
SHOW = """(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
  document.dispatchEvent(new Event('visibilitychange')); })()"""


async def pick_grade(pg):
    """v2.2: després del nom (o en entrar un infant sense curs) cal triar el curs."""
    await pg.wait_for_selector('.gradepick, .world-card')
    if await pg.locator('.gradepick').count():
        await pg.click('.gp-opt[data-g="i4"]'); await pg.click('#gp-go')
    await pg.wait_for_selector('.world-card')

async def stars_in_cloud(pg):
    d = await db(pg)
    cid = await pg.evaluate('OM.cloud.linkedChildId()')
    p = [x for x in d['progress'] if x['child_id'] == cid]
    return p[0]['state']['wallet']['stars'] if p else None

async def main():
    shutil.rmtree(PROFILE, ignore_errors=True)
    async with async_playwright() as p:
        ctx, pg, errs = await open_ctx(p, CONFIG_OFF)
        await pg.goto(URL); await pg.wait_for_selector('#kid-name')
        await pg.fill('#kid-name', 'Ona'); await pg.click('#go'); await pick_grade(pg)
        check('no indicator without Supabase', await pg.locator('#btn-cloud').is_hidden())
        await pg.evaluate("OM.store.change((s) => { s.wallet.stars = 3; }, { now: true, reason: 'prova' })")
        await ctx.close()

        ctx, pg, errs2 = await open_ctx(p); errs += errs2
        await pg.goto(URL)
        await login(pg, 'pares1@exemple.cat', 'clau1')
        await pg.click('.modal button:has-text("Sí, pujar-lo")')
        await pg.wait_for_selector('#go'); await pg.click('#go'); await pick_grade(pg)
        await pg.wait_for_timeout(500)
        check('indicator visible', await pg.locator('#btn-cloud').is_visible())
        check('indicator ok', await pg.get_attribute('#btn-cloud', 'data-state') == 'ok', await pg.get_attribute('#btn-cloud', 'data-state'))
        await pg.locator('#topbar').screenshot(path=os.path.join(HERE, 'cloud_indicator_ok.png'))

        # Canvi «lent» (8 s) i després l'app s'amaga: s'ha de pujar de seguida
        await pg.evaluate("OM.store.change((s) => { s.wallet.stars = 21; }); OM.store.storage.flush()")
        await pg.wait_for_timeout(900)
        check('slow change not yet pushed', await stars_in_cloud(pg) != 21)
        check('pending shown only after a while', await pg.get_attribute('#btn-cloud', 'data-state') == 'ok')
        await pg.wait_for_timeout(2200)
        check('pending shown', await pg.get_attribute('#btn-cloud', 'data-state') == 'pending')
        await pg.locator('#topbar').screenshot(path=os.path.join(HERE, 'cloud_indicator_pending.png'))
        await pg.evaluate(HIDE); await pg.wait_for_timeout(700)
        check('pushed right away when hidden', await stars_in_cloud(pg) == 21, str(await stars_in_cloud(pg)))
        await pg.evaluate(SHOW)

        # Error: sense servidor, indicador taronja
        await pg.evaluate("window.MOCK_OFFLINE = true; OM.store.change((s) => { s.wallet.stars = 22; }, { now: true, reason: 'activitat' })")
        await pg.wait_for_timeout(1800)
        check('error shown', await pg.get_attribute('#btn-cloud', 'data-state') == 'error', await pg.get_attribute('#btn-cloud', 'title'))
        await pg.locator('#topbar').screenshot(path=os.path.join(HERE, 'cloud_indicator_error.png'))
        await pg.click('#btn-cloud'); await pg.wait_for_timeout(1000)
        check('tap while failing -> warning toast', '⚠️' in await pg.inner_text('#toast'), await pg.inner_text('#toast'))

        # Torna el servidor: tocar el núvol ho puja
        await pg.evaluate("window.MOCK_OFFLINE = false")
        await pg.click('#btn-cloud'); await pg.wait_for_timeout(1000)
        check('tap syncs', await stars_in_cloud(pg) == 22)
        check('indicator back to ok', await pg.get_attribute('#btn-cloud', 'data-state') == 'ok')
        check('toast says saved', 'núvol' in (await pg.inner_text('#toast')).lower(), await pg.inner_text('#toast'))

        # A mig exercici, tocar el núvol no substitueix l'estat (només puja)
        await pg.evaluate("OM.ui.go('parents', { ok: true, tab: 'summary' })"); await pg.wait_for_timeout(300)
        await pg.evaluate("OM.store.change((s) => { s.wallet.stars = 23; })"); await pg.wait_for_timeout(700)
        await pg.click('#btn-cloud'); await pg.wait_for_timeout(1000)
        check('tap on other screens pushes', await stars_in_cloud(pg) == 23)
        await pg.evaluate("OM.ui.go('home')")
        for w, h in ((820, 1180), (390, 844)):
            await pg.set_viewport_size({'width': w, 'height': h}); await pg.wait_for_timeout(300)
            box = await pg.locator('#btn-cloud').bounding_box()
            check('indicator fits at %d px' % w, box and box['x'] + box['width'] <= w and box['width'] >= 30, str(box))
            lv = await pg.locator('#pill-level').bounding_box(); tl = await pg.locator('.tb-left').bounding_box()
            pr = await pg.locator('#btn-parents').bounding_box()
            check('parents button inside the bar at %d px' % w, pr['x'] + pr['width'] <= w, str(pr))
            sw = await pg.evaluate("(() => { const e = document.querySelector('#pill-level'); return e.scrollWidth <= e.clientWidth; })()")
            if w > 400: check('level pill text not clipped at %d px' % w, sw)   # a 390 px ja anava just abans del núvol (depèn de les xifres)
            check('level pill not overlapped at %d px' % w, lv['x'] >= tl['x'] + tl['width'] and lv['x'] + lv['width'] <= box['x'], str((tl, lv)))
            await pg.locator('#topbar').screenshot(path=os.path.join(HERE, 'cloud_indicator_%d.png' % w))
        check('no page errors', not errs, str(errs))
        await ctx.close()
    print('FAILS', len(fails), fails)

asyncio.run(main())
