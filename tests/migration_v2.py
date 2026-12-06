"""Compatibilitat amb la versió anterior (v1.6.x → v2.0).
1. Amb la versió antiga (carpeta OLD_DIR) es crea un progrés com el de l'Ona: les 25 parades del món dels números
   fetes, parades d'altres mons, estrelles, monedes, compres, drac personalitzat, veus i configuració.
2. S'exporta la còpia de seguretat JSON.
3. Es publica la versió nova al mateix lloc (mateix origen) i s'obre amb el mateix navegador.
4. Es comprova que no s'ha perdut res i que les 25 parades continuen fetes, i que la següent és la 26.
5. S'importa la còpia JSON antiga en un navegador net amb la versió nova i es torna a comprovar.
Ús: OLD_DIR=/camí/a/la/versió/antiga NEW_DIR=/camí/a/la/nova python3 migration_v2.py"""
import asyncio, os, shutil, subprocess, json, time
from playwright.async_api import async_playwright
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
OLD = os.environ['OLD_DIR']; NEW = os.environ['NEW_DIR']
SITE = '/tmp/om-mig-site'; PORT = 8020; PROF = '/tmp/om-mig-prof'; PROF2 = '/tmp/om-mig-prof2'
URL = 'http://localhost:%d/index.html' % PORT
fails = []
def check(name, cond, extra=''):
    print(('OK   ' if cond else 'FAIL ') + name, extra)
    if not cond: fails.append(name)

def publish(src):
    shutil.rmtree(SITE, ignore_errors=True); shutil.copytree(src, SITE, ignore=shutil.ignore_patterns('tests', '__pycache__'))
    open(SITE + '/js/config.js', 'w').write("window.OM_CONFIG = { supabaseUrl: '', supabaseAnonKey: '' };")

SNAP = """() => { const s = OM.store.state; return { version: OM.VERSION, schema: s.schemaVersion, name: s.profile.name, stars: s.wallet.stars, coins: s.wallet.coins, xp: s.wallet.xp,
  math: Object.keys(s.progress.math).length, mathIds: Object.keys(s.progress.math).sort(), read: Object.keys(s.progress.read).length, en: Object.keys(s.progress.en).length, logic: Object.keys(s.progress.logic || {}).length,
  history: s.history.length, medals: Object.keys(s.medals).length, stickers: Object.keys(s.stickers).length, owned: s.inventory.owned.slice().sort(), pet: s.inventory.pet, house: s.inventory.house.items.length,
  voiceCa: s.settings.voiceCa, voiceEn: s.settings.voiceEn, rateCa: s.settings.rateCa, pin: s.settings.pin, fumetLang: s.settings.fumetLang, letterCase: s.settings.letterCase, maxDaily: s.settings.maxDailyMinutes,
  masteryMath: Object.keys(s.mastery).filter(k => k.startsWith('math.')).length, days: Object.keys(s.stats.daily).length }; }"""

async def main():
    srv = None
    try:
        publish(OLD)
        srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=SITE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        time.sleep(1)
        shutil.rmtree(PROF, ignore_errors=True); shutil.rmtree(PROF2, ignore_errors=True)
        async with async_playwright() as p:
            ctx = await p.chromium.launch_persistent_context(PROF, **BROWSER)
            pg = ctx.pages[0]
            await pg.goto(URL); await pg.wait_for_selector('#kid-name')
            await pg.fill('#kid-name', 'Ona'); await pg.click('#go'); await pg.wait_for_selector('.world-card')
            await pg.evaluate("""() => {
              const C = OM.curriculum;
              C.worlds.math.units.forEach((u, i) => OM.rewards.finish({ unit: u, area: 'math', kind: u.kind, concept: u.concept, n: 7, first: 5 + (i % 3), hints: i % 2, errors: 1, dur: 300000, level: 2 + (i % 3) }));
              C.worlds.read.units.slice(0, 9).forEach((u) => OM.rewards.finish({ unit: u, area: 'read', kind: u.kind, concept: u.concept, n: 6, first: 5, hints: 0, errors: 1, dur: 200000, level: 2 }));
              C.worlds.en.units.slice(0, 6).forEach((u) => OM.rewards.finish({ unit: u, area: 'en', kind: u.kind, concept: u.concept, n: 6, first: 6, hints: 0, errors: 0, dur: 200000, level: 2 }));
              ['math.count', 'math.add', 'math.tens'].forEach((k) => { const m = OM.adaptive.get(k); m.level = 4; m.p = 0.8; m.n = 30; });
              OM.store.change((s) => { s.settings.voiceCa = 'Montse'; s.settings.voiceEn = 'Samantha'; s.settings.rateCa = 0.85; s.settings.pin = '4321'; s.settings.pinChanged = true;
                s.settings.fumetLang = 'ca'; s.settings.letterCase = 'upper'; s.settings.maxDailyMinutes = 45;
                s.inventory.owned.push('hat-crown', 'acc-wand', 'color-blue'); s.inventory.pet.hat = 'hat-crown'; s.inventory.pet.color = 'color-blue'; s.inventory.pet.name = 'Fumet';
                s.inventory.house.items.push({ id: 'furn-bed', x: 20, y: 30 }); s.wallet.coins += 40; }, { now: true, reason: 'prova' });
            }""")
            await pg.wait_for_timeout(800)
            before = await pg.evaluate(SNAP)
            backup = await pg.evaluate("OM.store.storage.exportBackup(OM.store.state)")
            print('ABANS', json.dumps({k: before[k] for k in ('version', 'math', 'read', 'en', 'stars', 'coins', 'history')}))
            check('old version has completed math stops', before['math'] > 0, str(before['math']))
            await ctx.close()

            # Publicació de la versió nova al mateix lloc.
            publish(NEW)
            ctx = await p.chromium.launch_persistent_context(PROF, **BROWSER)
            pg = ctx.pages[0]
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            # Simulem que ja han passat els 10 minuts que GitHub Pages deixa els fitxers a la memòria cau del navegador.
            cdp = await ctx.new_cdp_session(pg); await cdp.send('Network.clearBrowserCache')
            await pg.goto(URL)
            # El navegador encara té la versió antiga a la memòria cau: el service worker nou s'instal·la
            # i l'app es recarrega sola quan s'activa (sense que ningú faci res).
            for _ in range(40):
                await pg.wait_for_timeout(500)
                try:
                    v = await pg.evaluate("window.OM && OM.VERSION")
                except Exception:
                    v = None
                if v and v != before['version']: break
            await pg.wait_for_selector('#go, #kid-name')
            check('auto-reloaded into the new version', await pg.evaluate("OM.VERSION") != before['version'], await pg.evaluate("OM.VERSION"))
            check('no name prompt after update', await pg.locator('#kid-name').count() == 0)
            after = await pg.evaluate(SNAP)
            print('DESPRÉS', json.dumps({k: after[k] for k in ('version', 'math', 'read', 'en', 'logic', 'stars', 'coins', 'history')}))
            check('new version running', after['version'] != before['version'], after['version'])
            for k in ('name', 'stars', 'coins', 'xp', 'math', 'mathIds', 'read', 'en', 'history', 'medals', 'stickers', 'owned', 'house', 'voiceCa', 'voiceEn', 'rateCa', 'pin', 'fumetLang', 'letterCase', 'maxDaily', 'masteryMath', 'days'):
                check('kept ' + k, after[k] == before[k], '' if after[k] == before[k] else str((before[k], after[k])))
            check('pet kept (name updated to Marrac)', after['pet']['hat'] == 'hat-crown' and after['pet']['color'] == 'color-blue' and after['pet']['name'] == 'Marrac', str(after['pet']))
            check('logic progress area created', await pg.evaluate("typeof OM.store.state.progress.logic === 'object'"))
            # v2.1: s'han inserit parades d'I4 darrere de parades ja jugades (ids nous, cap id antic canviat).
            # Les 25 parades antigues continuen fetes; la següent és la primera parada nova i la 26 antiga segueix oberta.
            info = await pg.evaluate("""() => { const C = OM.curriculum; const u = C.worlds.math.units; const NEW = ['m-add10', 'm-sub10', 'm-addsub10']; const old = u.filter(x => !NEW.includes(x.id)); return { total: u.length, oldTotal: old.length, done: u.filter(x => C.unitProgress(x).plays).length, first25: old.slice(0, 25).every(x => C.unitProgress(x).plays > 0), next: C.nextUnit('math').id, unlocked26: C.isUnlocked(C.unit('m-count100')), locked27: !C.isUnlocked(C.unit('m-skip')), newChain: C.isUnlocked(C.unit('m-add10')) && !C.isUnlocked(C.unit('m-sub10')) }; }""")
            check('math world has 50 old stops (+ new ones)', info['oldTotal'] == 50 and info['total'] >= 50, str(info))
            check('old completed stops still completed', info['first25'] and info['done'] == before['math'], str(info))
            v20 = before['math'] == 25   # OLD_DIR = v2.0.x (abans de les parades d'I4 de la 2.1)
            if v20:
                check('next stop is the first new I4 stop (m-add10)', info['next'] == 'm-add10', info['next'])
                check('old stop 26 unlocked, 27 locked', info['unlocked26'] and info['locked27'])
                check('new stops open one after another', info['newChain'], str(info))
            # v2.2: l'infant que ja jugava ha de triar el curs (una sola vegada) abans d'anar als mons.
            check('v2.2: course not chosen yet after update', await pg.evaluate("OM.store.state.profile.gradeSet") is False)
            # El service worker nou s'activa i l'app es pot recarregar sola a la pantalla d'inici: esperem que s'estabilitzi.
            await pg.wait_for_timeout(3500); await pg.wait_for_selector('#go')
            await pg.click('#go'); await pg.wait_for_selector('.gradepick')
            check('v2.2: course screen shown once to an existing child', True)
            await pg.click('.gp-opt[data-g="i4"]'); await pg.click('#gp-go'); await pg.wait_for_selector('.world-card')
            await pg.evaluate("OM.ui.go('world', { area: 'math' })"); await pg.wait_for_timeout(500)
            done_nodes = await pg.locator('.node.done').count()
            vis_done = await pg.evaluate("OM.curriculum.units('math').filter(u => OM.curriculum.unitProgress(u).plays).length")
            check('map (I4) shows every completed visible stop as done', done_nodes == vis_done and vis_done > 0, str((done_nodes, vis_done)))
            check('no completed stop lost after choosing the course', await pg.evaluate("Object.keys(OM.store.state.progress.math).length") == before['math'])
            check('no page errors after update', not errs, str(errs))
            await ctx.close()

            # Importació de la còpia JSON antiga en un navegador net.
            ctx = await p.chromium.launch_persistent_context(PROF2, **BROWSER)
            pg = ctx.pages[0]
            await pg.goto(URL); await pg.wait_for_selector('#kid-name')
            res = await pg.evaluate("async (txt) => { const r = OM.store.storage.parseBackup(txt); await OM.store.replace(r.state, 'importació'); return { warnings: r.warnings }; }", backup)
            imp = await pg.evaluate(SNAP)
            for k in ('stars', 'coins', 'math', 'read', 'en', 'history', 'owned', 'voiceCa', 'pin'):
                check('import kept ' + k, imp[k] == before[k], '' if imp[k] == before[k] else str((before[k], imp[k])))
            check('import: 25 math stops completed', await pg.evaluate("OM.curriculum.worlds.math.units.filter(u => !['m-add10', 'm-sub10', 'm-addsub10'].includes(u.id)).slice(0, 25).every(u => OM.curriculum.unitProgress(u).plays > 0)"))
            await ctx.close()
    finally:
        if srv: srv.terminate()
    print('FAILS', len(fails), fails)

if __name__ == '__main__':
    asyncio.run(main())
