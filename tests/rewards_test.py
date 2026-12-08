"""Recompenses v2.12: el drac creix amb els nivells, cofres sorpresa (cada 3 activitats, repte del dia, pàgina de l'àlbum),
àlbum per mons i pàgines de 12 amb adhesius màgics, botiga amb objectes de nivell i de temporada; dades antigues i fusió.
Desa captures a tests/rewards_*.png (MacBook, iPad, iPhone vertical i horitzontal).
Ús: OM_URL=http://localhost:8001/index.html python3 rewards_test.py (app amb config.js buit)."""
import asyncio, os, re
from playwright.async_api import async_playwright
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
URL = os.environ.get('OM_URL', 'http://localhost:8001/index.html')
OUT = os.environ.get('SHOTS', os.path.dirname(os.path.abspath(__file__)))
fails = []
def check(name, cond, extra=''):
    print(('OK   ' if cond else 'FAIL ') + name, extra)
    if not cond: fails.append(name)

VOLER = re.compile(r"\b(vull|vols|vol|volem|voleu|volen|voler|vulgui|vulguis)\b", re.I)
FINISH = """(id) => { const u = OM.curriculum.unit(id); const res = OM.rewards.finish({ unit: u, area: u.area, kind: 'lesson', concept: u.concept, n: 6, first: 6 });
  OM.ui.go('result', { res, unit: u }); return res; }"""

async def shot(pg, name):
    await pg.screenshot(path=os.path.join(OUT, 'rewards_' + name + '.png'))

async def close_modal(pg):
    if await pg.locator('#overlay.on .modal-btns .btn.primary').count():
        await pg.click('#overlay.on .modal-btns .btn.primary'); await pg.wait_for_timeout(200)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**BROWSER)
        pg = await b.new_page(viewport={'width': 1512, 'height': 945})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        said = []
        await pg.goto(URL); await pg.wait_for_selector('#go, #kid-name')
        await pg.evaluate("""OM.store.change(s => { s.profile.name = 'Ona'; s.profile.nameSet = true; s.profile.grade = 'i4'; s.profile.gradeSet = true; }, { now: true });
          OM.bus.on('speech:start', d => (window._said = window._said || []).push(d.text)); OM.ui.go('home')""")
        await pg.wait_for_selector('.world-card')
        check('infant nou: etapa 0 (dragonet)', await pg.evaluate("OM.rewards.stage()") == 0 and await pg.locator('#mascot .stage-0').count() == 1)
        check('infant nou: cap cofre a l\'inici', await pg.locator('#chest-btn').count() == 0)

        # --- B. Cofres: cada 3 activitats ---
        math = await pg.evaluate("OM.curriculum.units('math').filter(u => u.g === 'i4').map(u => u.id)")
        r1 = await pg.evaluate(FINISH, math[0]); r2 = await pg.evaluate(FINISH, math[1])
        check('2 activitats: encara cap cofre', r1['chest'] == 0 and r2['chest'] == 0 and await pg.locator('#chest-btn').count() == 0)
        r3 = await pg.evaluate(FINISH, math[2]); await pg.wait_for_selector('#chest-btn')
        check('3a activitat: un cofre', r3['chest'] == 1 and await pg.evaluate("OM.store.state.chest.pending") == 1)
        await pg.wait_for_timeout(400); await shot(pg, 'result_chest_1512')
        # Obrir-lo: premi de diners (Math.random alt)
        await pg.evaluate("window._r = Math.random; Math.random = () => 0.9")
        await pg.click('#chest-btn'); await pg.wait_for_selector('.chest-open.show', timeout=4000)
        await pg.evaluate("Math.random = window._r")
        await pg.wait_for_timeout(300); await shot(pg, 'chest_coins_1512')
        st = await pg.evaluate("({ c: OM.store.state.chest, coins: OM.store.state.wallet.coins, m: !!OM.store.state.medals.chest1 })")
        check('cofre obert: pendent 0, obert 1, medalla', st['c']['pending'] == 0 and st['c']['opened'] == 1 and st['m'], str(st))
        await close_modal(pg)
        check('el botó del cofre desapareix', await pg.locator('#chest-btn').count() == 0)
        # Premi adhesiu màgic i objecte
        await pg.evaluate("OM.store.change(s => { s.chest.pending = 2; }, { now: true }); OM.ui.go('home')"); await pg.wait_for_selector('#chest-btn.home')
        await pg.wait_for_timeout(300); await shot(pg, 'home_chest_1512')
        check('inici: botó de 2 cofres', '2' in (await pg.inner_text('#chest-btn')))
        await pg.evaluate("window._r = Math.random; Math.random = () => 0.1")
        await pg.click('#chest-btn'); await pg.wait_for_selector('.chest-open.show'); await pg.evaluate("Math.random = window._r")
        await pg.wait_for_timeout(300); await shot(pg, 'chest_magic_1512')
        check('premi: adhesiu màgic', await pg.evaluate("Object.keys(OM.store.state.magic).length") == 1)
        await close_modal(pg)
        await pg.evaluate("window._r = Math.random; Math.random = () => 0.5")
        await pg.click('#chest-btn'); await pg.wait_for_selector('.chest-open.show'); await pg.evaluate("Math.random = window._r")
        await pg.wait_for_timeout(300); await shot(pg, 'chest_item_1512')
        it = await pg.evaluate("OM.store.state.inventory.owned.slice(3)")
        check('premi: objecte de la botiga', len(it) == 1, str(it))
        check('l\'objecte del cofre no dona la medalla de primera compra', not await pg.evaluate("!!OM.store.state.medals.shop"))
        await close_modal(pg)
        check('sense cofres, el botó de l\'inici desapareix', await pg.locator('#chest-btn').count() == 0)
        # Repte del dia: un cofre el primer cop del dia
        d1 = await pg.evaluate("() => OM.rewards.finish({ kind: 'daily', area: 'play', n: 6, first: 6 }).chest")
        await pg.evaluate("OM.store.change(s => { s.daily = { date: OM.util.dayKey(), done: true }; }, { now: true })")
        d2 = await pg.evaluate("() => OM.rewards.finish({ kind: 'daily', area: 'play', n: 6, first: 6 }).chest")
        n = await pg.evaluate("OM.store.state.chest.n")
        check('repte del dia: cofre el primer cop (i el comptador de 3 segueix)', d1 >= 1 and d2 == (1 if n % 3 == 0 else 0), f'{d1} {d2} n={n}')
        await pg.evaluate("OM.store.change(s => { s.chest.pending = 0; }, { now: true })")

        # --- C. Àlbum: pàgina completa ---
        pg0 = await pg.evaluate("OM.rewards.pages('math', 'i4')[0].units.map(u => u.id)")
        check('pàgines de 12', len(pg0) == 12, str(len(pg0)))
        await pg.evaluate("(ids) => OM.store.change(s => { ids.slice(0, 11).forEach(id => { s.stickers[id] = Date.now(); s.progress.math[id] = { stars: 3, best: 0, plays: 1 }; }); }, { now: true })", pg0)
        coins0 = await pg.evaluate("OM.store.state.wallet.coins")
        rp = await pg.evaluate(FINISH, pg0[11]); await pg.wait_for_selector('.rpage')
        coins1 = await pg.evaluate("OM.store.state.wallet.coins")
        check('pàgina completa: +20 monedes, cofre i registre', rp['page'] is not None and coins1 - coins0 == rp['coins'] + 20 and rp['chest'] >= 1 and await pg.evaluate("!!OM.store.state.album['math.i4.0']"))
        await pg.wait_for_timeout(300); await shot(pg, 'result_page_1512')
        rp2 = await pg.evaluate(FINISH, pg0[11])
        check('la mateixa pàgina no dona premi dos cops', rp2['page'] is None)
        await pg.evaluate("OM.ui.go('trophies', { world: 'math' })"); await pg.wait_for_selector('.alb-page')
        check('àlbum: pàgina plena marcada', await pg.locator('.alb-page.full').count() >= 1)
        check('àlbum: adhesius que falten en ombra', await pg.locator('.stk.ghost').count() > 0)
        check('àlbum: només els mons del curs + màgics', await pg.locator('.alb-tab').count() == await pg.evaluate("OM.curriculum.areas().length") + 1)
        await pg.wait_for_timeout(300); await shot(pg, 'album_1512')
        await pg.click('.alb-tab.magic'); await pg.wait_for_selector('.alb-page.magic')
        check('àlbum màgic: 30 caselles, 1 aconseguida', await pg.locator('.alb-page.magic .stk').count() == 30 and await pg.locator('.stk.got.magic').count() == 1)
        await shot(pg, 'album_magic_1512')
        await pg.click('.tr-tabs .tab[data-t="medals"]'); await pg.wait_for_selector('.medals')
        check('medalles: pestanya', await pg.locator('.medal').count() == await pg.evaluate("OM.rewards.MEDALS.length"))

        # --- F. Botiga ---
        await pg.evaluate("OM.store.change(s => { s.wallet.coins = 300; }, { now: true }); OM.ui.go('shop')"); await pg.wait_for_selector('.shopgrid')
        check('botiga: objectes per a nivells més alts (bloquejats)', await pg.locator('.shopitem.locked').count() > 0)
        before = await pg.evaluate("OM.store.state.wallet.coins")
        await pg.locator('.shopitem.locked').first.click(); await pg.wait_for_timeout(300)
        check('un objecte bloquejat no es compra', await pg.evaluate("OM.store.state.wallet.coins") == before and await pg.locator('#overlay.on').count() == 0)
        dec = await pg.evaluate("OM.shop.inSeason('nadal', new Date(2026, 11, 15)) && OM.shop.inSeason('nadal', new Date(2027, 0, 3)) && !OM.shop.inSeason('nadal', new Date(2027, 0, 20)) && OM.shop.inSeason('castanyada', new Date(2026, 9, 31)) && !OM.shop.inSeason('santjordi', new Date(2026, 4, 2))")
        check('dates de temporada', dec)
        is_dec = await pg.evaluate("OM.shop.inSeason('nadal')")
        if is_dec: check('al desembre surt la secció de Nadal', await pg.locator('.shop-sec.season').count() == 1)
        await pg.wait_for_timeout(300); await shot(pg, 'shop_1512')
        await pg.evaluate("OM.store.change(s => { s.wallet.xp = OM.rewards.xpForLevel(10); }, { now: true }); OM.ui.go('shop')"); await pg.wait_for_selector('.shopgrid')
        check('nivell 10: el color or ja es pot comprar', await pg.locator('.shopitem[data-id="color-gold"]:not(.locked)').count() == 1)

        # --- A. El drac creix ---
        await pg.evaluate("OM.store.change(s => { s.wallet.xp = OM.rewards.xpForLevel(7); s.inventory.pet.grown = 0; }, { now: true }); OM.ui.go('home')")
        await pg.wait_for_selector('.grow-modal', timeout=5000); await pg.wait_for_timeout(700); await shot(pg, 'grow_modal_1512')
        check('inici: celebració del creixement (etapa 2)', await pg.evaluate("OM.store.state.inventory.pet.grown") == 2 and await pg.locator('#mascot .stage-2').count() == 1)
        await close_modal(pg)
        await pg.evaluate("OM.ui.go('home')"); await pg.wait_for_timeout(1800)
        check('la celebració només surt un cop', await pg.locator('.grow-modal').count() == 0)
        await pg.evaluate("OM.store.change(s => { s.wallet.xp = OM.rewards.xpForLevel(11) - 5; }, { now: true })")
        await pg.evaluate(FINISH, math[3]); await pg.wait_for_selector('.rgrow')
        check('resultats: ha crescut a l\'etapa 3', await pg.evaluate("OM.store.state.inventory.pet.grown") == 3)
        await pg.wait_for_timeout(500); await shot(pg, 'result_grow_1512')
        await pg.evaluate("OM.ui.go('pet')"); await pg.wait_for_selector('.grow-path')
        check('pantalla del drac: camí de 5 etapes', await pg.locator('.grow-st').count() == 5 and await pg.locator('.grow-st.cur').count() == 1)
        await pg.wait_for_timeout(300); await shot(pg, 'pet_1512')
        await pg.evaluate("OM.store.change(s => { s.wallet.xp = OM.rewards.xpForLevel(16); s.inventory.owned.push('hat-santa', 'acc-guitar', 'color-galaxy'); s.inventory.pet.hat = 'hat-santa'; s.inventory.pet.acc = 'acc-guitar'; s.inventory.pet.color = 'color-galaxy'; }, { now: true }); OM.ui.go('pet')")
        await pg.wait_for_selector('.pet-stage .stage-4'); await pg.wait_for_timeout(1500); await close_modal(pg); await shot(pg, 'pet_legend_1512')
        check('etapa 4: aura i medalla de drac llegendari possible', await pg.locator('.pet-stage .m-aura').count() == 1)

        # --- Textos parlats: sense «voler» ---
        txt = await pg.evaluate("window._said || []")
        bad = [t for t in txt if VOLER.search(t or '')]
        check('textos parlats sense «voler» (' + str(len(txt)) + ')', not bad, str(bad[:4]))

        # --- Dades antigues i fusió ---
        old = await pg.evaluate("""() => { const s = OM.util.clone(OM.store.state); delete s.chest; delete s.album; delete s.magic; delete s.inventory.pet.grown;
          const m = OM.schema.sanitize(OM.schema.migrate(s).state); return { c: m.chest, a: m.album, g: m.inventory.pet.grown, mg: m.magic }; }""")
        check('estat antic: camps nous omplerts', old['c'] == {'n': 0, 'pending': 0, 'opened': 0} and old['a'] == {} and old['g'] == 0 and old['mg'] == {}, str(old))
        mg = await pg.evaluate("""() => { const base = OM.util.clone(OM.store.state); base.chest = { n: 10, pending: 1, opened: 2 }; base.album = {}; base.magic = {};
          const a = OM.util.clone(base), b = OM.util.clone(base);
          a.chest = { n: 13, pending: 0, opened: 4 }; a.magic = { mg1: 5 }; a.inventory.pet.grown = 2;
          b.chest = { n: 11, pending: 2, opened: 2 }; b.album = { 'math.i4.0': 7 }; b.magic = { mg2: 6 }; b.inventory.pet.grown = 3;
          const o = OM.merge(base, a, b); return { c: o.chest, a: Object.keys(o.album), m: Object.keys(o.magic).sort(), g: o.inventory.pet.grown }; }""")
        check('fusió: comptadors dels cofres sumats, àlbum i màgics units, creixement màxim',
              mg['c'] == {'n': 14, 'pending': 1, 'opened': 4} and mg['a'] == ['math.i4.0'] and mg['m'] == ['mg1', 'mg2'] and mg['g'] == 3, str(mg))

        # --- Mides de tauleta i mòbil ---
        for w, h, tag in [(1180, 820, '1180'), (820, 1180, '820'), (393, 852, '393'), (852, 393, '852h')]:
            await pg.set_viewport_size({'width': w, 'height': h})
            await pg.evaluate("OM.store.change(s => { s.chest.pending = 1; }, { now: true })")
            await pg.evaluate(FINISH, math[4]); await pg.wait_for_selector('#chest-btn'); await pg.wait_for_timeout(400)
            await shot(pg, 'result_' + tag)
            ok = await pg.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            await pg.click('#chest-btn'); await pg.wait_for_selector('.chest-open.show'); await pg.wait_for_timeout(300); await shot(pg, 'chest_' + tag)
            await close_modal(pg)
            for scr in ['home', 'trophies', 'shop', 'pet']:
                await pg.evaluate("(s) => OM.ui.go(s)", scr); await pg.wait_for_timeout(350)
                if tag in ('393', '852h') or scr != 'home': await shot(pg, scr + '_' + tag)
                o2 = await pg.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
                if not o2: print('  desborda:', scr, tag, await pg.evaluate("[...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 4).map(e => e.className.baseVal != null ? 'svg' : e.className)"))
                ok = ok and o2
            check('sense desbordament horitzontal a ' + tag, ok)
        check('sense errors de pàgina', not errs, str(errs[:3]))
        await b.close()
    print('FAILS', len(fails), fails)

if __name__ == '__main__':
    asyncio.run(main())
