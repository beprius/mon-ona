"""Prova de la sincronització amb Supabase fent servir una simulació del client (tests/supabase_mock.js).
Comprova: inici de sessió, pujar el progrés local com a infant nou, afegir infants, selector d'infant a l'inici,
pujada automàtica, baixada de la versió més nova, mode consulta (només lectura), administrador i esborrat."""
import asyncio, os, json, shutil
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
URL = os.environ.get('OM_URL', 'http://localhost:8000/index.html')
PROFILE = '/tmp/om-cloud-profile'
HERE = os.path.dirname(os.path.abspath(__file__))
MOCK = open(os.path.join(HERE, 'supabase_mock.js')).read()
CONFIG = "window.OM_CONFIG = { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'anon-test' };"
fails = []

def check(name, cond, extra=''):
    print(('OK   ' if cond else 'FAIL ') + name, extra)
    if not cond: fails.append(name)

async def db(pg):
    return await pg.evaluate("JSON.parse(localStorage.getItem('MOCKDB'))")

async def open_ctx(p):
    ctx = await p.chromium.launch_persistent_context(PROFILE, viewport={'width': 1512, 'height': 945}, **BROWSER)
    await ctx.add_init_script(MOCK + "\nwindow.OM_NO_SW = true;")
    await ctx.route('**/js/config.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=CONFIG))
    pg = ctx.pages[0]
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    return ctx, pg, errs

async def to_account(pg):
    await pg.evaluate("OM.ui.go('parents', { ok: true, tab: 'account' })")
    await pg.wait_for_selector('.ptabs')

async def main():
    shutil.rmtree(PROFILE, ignore_errors=True)
    async with async_playwright() as p:
        ctx, pg, errs = await open_ctx(p)
        await pg.goto(URL); await pg.wait_for_selector('#kid-name')
        check('cloud configured', await pg.evaluate('OM.cloud.configured'))
        await pg.fill('#kid-name', 'Ona'); await pg.click('#go'); await pg.wait_for_selector('.world-card')
        await pg.evaluate("OM.store.change((s) => { s.wallet.stars = 7; }, { now: true, reason: 'prova' })")
        # Inici de sessió amb contrasenya errònia
        await to_account(pg); await pg.wait_for_selector('#login')
        await pg.fill('#lg-email', 'pares1@exemple.cat'); await pg.fill('#lg-pass', 'malament'); await pg.click('#lg-go')
        await pg.wait_for_selector('.lg-err:not(.hidden)')
        check('wrong password message', 'contrasenya' in (await pg.inner_text('.lg-err')).lower(), await pg.inner_text('.lg-err'))
        await pg.fill('#lg-pass', 'clau1'); await pg.click('#lg-go')
        await pg.wait_for_selector('.modal button:has-text("Sí, pujar-lo")')
        await pg.screenshot(path=os.path.join(HERE, 'cloud_upload_offer.png'))
        await pg.click('.modal button:has-text("Sí, pujar-lo")')
        await pg.wait_for_selector('#addkid'); await pg.wait_for_timeout(500)
        d = await db(pg)
        ona = [c for c in d['children'] if c['name'] == 'Ona']
        check('local progress uploaded as new child', len(ona) == 1 and ona[0]['parent_id'] == 'u-parent1')
        prog = [x for x in d['progress'] if ona and x['child_id'] == ona[0]['id']]
        check('progress row with stars', bool(prog) and prog[0]['state']['wallet']['stars'] == 7)
        check('pin not uploaded', bool(prog) and 'pin' not in prog[0]['state']['settings'])
        check('linked locally', await pg.evaluate('OM.cloud.linkedChildId()') == (ona[0]['id'] if ona else None))
        # Afegir un infant
        await pg.fill('#ak-name', 'Pau'); await pg.select_option('#ak-g', 'm'); await pg.click('#addkid button[type=submit]')
        await pg.wait_for_selector('td:has-text("Pau")')
        await pg.screenshot(path=os.path.join(HERE, 'cloud_account.png'))
        d = await db(pg)
        check('child added', any(c['name'] == 'Pau' and c['gender'] == 'm' for c in d['children']))
        # Canvi de nom des del Perfil s'envia al núvol
        await pg.click('.ptab[data-t="settings"]'); await pg.wait_for_selector('#s-name')
        await pg.fill('#s-name', 'Ona R'); await pg.press('#s-name', 'Tab'); await pg.wait_for_timeout(600)
        d = await db(pg)
        check('profile rename synced', any(c['name'] == 'Ona R' for c in d['children']))
        await ctx.close()

        # Recàrrega: selector d'infant
        ctx, pg, errs2 = await open_ctx(p); errs += errs2
        await pg.goto(URL); await pg.wait_for_selector('.kp-kid')
        names = await pg.eval_on_selector_all('.kp-kid', 'els => els.map(e => e.textContent.trim())')
        check('picker shows both children', len(names) == 2 and any('Pau' in n for n in names), str(names))
        check('linked child highlighted', await pg.locator('.kp-kid.on').count() == 1 and 'Ona R' in await pg.text_content('.kp-kid.on'))
        await pg.screenshot(path=os.path.join(HERE, 'cloud_picker.png'))
        await pg.click('.kp-kid:has-text("Pau")'); await pg.wait_for_selector('.world-card'); await pg.wait_for_timeout(300)
        prof = await pg.evaluate('OM.store.state.profile')
        check('switched to Pau', prof['name'] == 'Pau' and prof['gender'] == 'm', str(prof))
        check('Pau starts fresh', await pg.evaluate('OM.store.state.wallet.stars') == 0)
        check('title updated', 'Pau' in await pg.title(), await pg.title())
        await pg.evaluate("OM.store.change((s) => { s.wallet.stars = 11; }, { now: true, reason: 'activitat' })")
        await pg.wait_for_timeout(1800)
        d = await db(pg)
        pau = [c for c in d['children'] if c['name'] == 'Pau'][0]
        pp = [x for x in d['progress'] if x['child_id'] == pau['id']]
        check('auto push after activity', bool(pp) and pp[0]['state']['wallet']['stars'] == 11)
        # Tornar a l'Ona: recupera el seu progrés
        await pg.evaluate("OM.ui.go('start')"); await pg.wait_for_selector('.kp-kid')
        await pg.click('.kp-kid:has-text("Ona")'); await pg.wait_for_selector('.world-card'); await pg.wait_for_timeout(300)
        check('back to Ona with her stars', await pg.evaluate('OM.store.state.wallet.stars') == 7)
        # La versió del núvol és més nova → es baixa
        await pg.evaluate("""(() => { const d = JSON.parse(localStorage.getItem('MOCKDB')); const id = OM.cloud.linkedChildId();
            const p = d.progress.find(x => x.child_id === id); p.state.wallet.stars = 99; p.saved_at = new Date(Date.now() + 60000).toISOString();
            localStorage.setItem('MOCKDB', JSON.stringify(d)); })()""")
        r = await pg.evaluate('OM.cloud.syncActive()')
        check('newer remote pulled', r == 'pulled' and await pg.evaluate('OM.store.state.wallet.stars') == 99, r)
        # Sense connexió: queda pendent i es puja en tornar
        await pg.evaluate("window.MOCK_OFFLINE = true; OM.store.change((s) => { s.wallet.stars = 100; }, { now: true, reason: 'activitat' })")
        await pg.wait_for_timeout(1700)
        check('offline -> error/pending status', await pg.evaluate('OM.cloud.status.state') in ('error', 'pending'), await pg.evaluate('JSON.stringify(OM.cloud.status)'))
        check('local still saved offline', await pg.evaluate('OM.store.state.wallet.stars') == 100)
        await pg.evaluate("window.MOCK_OFFLINE = false"); ok = await pg.evaluate('OM.cloud.flush()')
        d = await db(pg)
        check('pending pushed when back online', ok and [x for x in d['progress'] if x['child_id'] == ona[0]['id']][0]['state']['wallet']['stars'] == 100)
        # Mode consulta (pare/mare consulta en Pau)
        await to_account(pg); await pg.wait_for_selector('[data-view]')
        await pg.click('[data-view]'); await pg.wait_for_selector('.viewbanner')
        tabs = await pg.eval_on_selector_all('.ptab', 'els => els.map(e => e.dataset.t)')
        check('viewer tabs limited', tabs == ['summary', 'concepts', 'history', 'endview'], str(tabs))
        check('viewer shows Pau data', await pg.evaluate('OM.store.state.wallet.stars') == 11 and await pg.evaluate('OM.store.readOnly'))
        changed = await pg.evaluate("OM.store.change((s) => { s.wallet.stars = 5000; })")
        check('viewer cannot change', changed is False and await pg.evaluate('OM.store.state.wallet.stars') == 11)
        await pg.screenshot(path=os.path.join(HERE, 'cloud_viewer.png'))
        await pg.click('.ptab[data-t="endview"]'); await pg.wait_for_selector('#addkid')
        check('end view restores Ona', not await pg.evaluate('OM.store.readOnly') and await pg.evaluate('OM.store.state.wallet.stars') == 100)
        await pg.evaluate("OM.ui.go('parents', { ok: true, tab: 'account' })"); await pg.wait_for_selector('[data-view]')
        await pg.click('[data-view]'); await pg.wait_for_selector('.viewbanner')
        await pg.evaluate("OM.ui.go('home')")
        check('leaving panel ends view', not await pg.evaluate('OM.store.readOnly') and await pg.evaluate('OM.store.state.profile.name') == 'Ona R')
        # Esborrar en Pau
        await to_account(pg); await pg.wait_for_selector('[data-del]')
        n_before = len((await db(pg))['children'])
        await pg.click('tr:has-text("Pau") [data-del]'); await pg.wait_for_selector('#del-in')
        await pg.fill('#del-in', 'esborrar'); await pg.click('.modal button:has-text("Esborrar")'); await pg.wait_for_timeout(700)
        d = await db(pg)
        check('child deleted with confirmation', len(d['children']) == n_before - 1 and not any(c['name'] == 'Pau' for c in d['children']))
        # Tancar sessió i entrar com a administrador
        await pg.click('#ac-out'); await pg.click('.modal button:has-text("Tancar sessió")'); await pg.wait_for_selector('#login')
        check('local data kept after sign out', await pg.evaluate('OM.store.state.wallet.stars') == 100)
        await pg.evaluate("""(() => { const d = JSON.parse(localStorage.getItem('MOCKDB')); const s = OM.schema.defaultState();
            s.profile = { name: 'Martí', gender: 'm', nameSet: true }; s.wallet.stars = 42; d.progress.find(x => x.child_id === 'k-seed').state = s;
            localStorage.setItem('MOCKDB', JSON.stringify(d)); })()""")
        await pg.fill('#lg-email', 'admin@exemple.cat'); await pg.fill('#lg-pass', 'clauA'); await pg.click('#lg-go')
        await pg.wait_for_selector('#adm-load')
        # L'Ona continua al dispositiu però vinculada a la família 1: no es proposa pujar-la
        await pg.click('#adm-load'); await pg.wait_for_selector('[data-aview]')
        rows = await pg.eval_on_selector_all('#adm tbody tr', 'els => els.map(e => e.innerText)')
        check('admin sees all families', len(rows) == 2 and any('pares2' in r for r in rows) and any('pares1' in r for r in rows), str(rows))
        await pg.screenshot(path=os.path.join(HERE, 'cloud_admin.png'))
        await pg.click('tr:has-text("Martí") [data-aview]'); await pg.wait_for_selector('.viewbanner')
        check('admin views other family child', await pg.evaluate('OM.store.state.wallet.stars') == 42 and 'pares2' in await pg.inner_text('.viewbanner'))
        await pg.click('.ptab[data-t="endview"]'); await pg.wait_for_selector('#adm-load')
        d = await db(pg)
        check('admin did not modify others', [x for x in d['progress'] if x['child_id'] == 'k-seed'][0]['state']['wallet']['stars'] == 42)
        check('no page errors', not errs, str(errs))
        await ctx.close()
    print('FAILS', len(fails), fails)

if __name__ == '__main__':
    asyncio.run(main())
