"""Claus de repàs (v2.0.4).
Fins a la v2.0.3, els exercicis que fan servir `items` per a fitxes del component (sort, peek...) desaven al repàs
la clau «[object Object]». Aquesta prova comprova:
1. Totes les parades, a tots els nivells: després de registrar els exercicis, cap clau de `state.srs` és «[object ...]»
   i totes són text; les claus bones (anglès, lectura) es continuen desant.
2. Una còpia de seguretat amb la clau corrupta s'importa sense la clau i sense perdre res més (srs, mastery, history, wallet).
3. En tornar a obrir l'app amb un estat desat que té la clau corrupta, la neteja es fa també en carregar.
Ús: OM_URL=http://localhost:8001/index.html python3 srs_keys.py   (app sense Supabase)"""
import asyncio, os
from playwright.async_api import async_playwright
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
URL = os.environ.get('OM_URL', 'http://localhost:8001/index.html')
fails = []
def check(name, cond, extra=''):
    print(('OK   ' if cond else 'FAIL ') + name, extra)
    if not cond: fails.append(name)

SWEEP = r"""
() => {
  OM.speech.say = () => Promise.resolve(true);
  OM.store.state.srs = {};
  const units = OM.curriculum.AREAS.flatMap(a => OM.curriculum.worlds[a].units.filter(u => u.kind === 'lesson'));
  let n = 0, objItems = 0;
  for (const u of units) for (let L = 1; L <= 5; L++) {
    OM.store.state.mastery[u.concept] = Object.assign(OM.adaptive.get(u.concept), { level: L });
    const sess = new OM.Session(u);
    for (let i = 0; i < 4; i++) {
      let ex; try { ex = sess.next(); sess.i = 0; } catch (e) { continue; }
      if (Array.isArray(ex.items) && ex.items.some(k => typeof k !== 'string')) objItems++;
      sess.record(ex, { errors: 0, hints: 0 }); n++;
    }
  }
  const keys = Object.keys(OM.store.state.srs);
  return { n, objItems, keys: keys.length, bad: keys.filter(k => /^\[object /.test(k) || k === 'undefined' || k === 'null'),
           en: keys.filter(k => k.startsWith('en:')).length, ca: keys.filter(k => k.startsWith('ca:')).length };
}"""


async def pick_grade(pg):
    """v2.2: després del nom (o en entrar un infant sense curs) cal triar el curs."""
    await pg.wait_for_selector('.gradepick, .world-card')
    if await pg.locator('.gradepick').count():
        await pg.click('.gp-opt[data-g="i4"]'); await pg.click('#gp-go')
    await pg.wait_for_selector('.world-card')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**BROWSER)
        pg = await b.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_selector('#kid-name')
        await pg.fill('#kid-name', 'Ona'); await pg.click('#go'); await pick_grade(pg)
        check('versió 2.0.4 o posterior', await pg.evaluate("OM.VERSION.split('.').map(Number).reduce((a, x) => a * 100 + x, 0)") >= 20004)

        r = await pg.evaluate(SWEEP)
        print('   ', r)
        check('hi ha exercicis amb fitxes-objecte a `items` (el cas que fallava)', r['objItems'] > 0)
        check('cap clau «[object ...]» al repàs', not r['bad'], r['bad'])
        check('es desen claus de repàs d\'anglès i de lectura', r['en'] > 0 and r['ca'] > 0)

        # 2. Importació d'una còpia amb la clau corrupta
        res = await pg.evaluate(r"""() => {
          const st = OM.util.clone(OM.store.state);
          st.srs['[object Object]'] = { box: 7, due: 99999, seen: 187, ok: 110 };
          st.srs['en:cat'] = { box: 3, due: 1, seen: 5, ok: 4 };
          st.wallet.stars = 77; st.history.push({ t: Date.now(), area: 'logic', unit: 'x', n: 6 });
          const before = { srs: Object.keys(st.srs).length, mastery: Object.keys(st.mastery).length, history: st.history.length };
          const { state } = OM.store.storage.parseBackup(OM.store.storage.exportBackup(st));
          return { before, srs: Object.keys(state.srs).length, mastery: Object.keys(state.mastery).length, history: state.history.length,
                   bad: '[object Object]' in state.srs, cat: state.srs['en:cat'], stars: state.wallet.stars };
        }""")
        check('importar: s\'esborra la clau corrupta', not res['bad'])
        check('importar: la resta del repàs es conserva', res['srs'] == res['before']['srs'] - 1 and res['cat'] and res['cat']['ok'] == 4, res)
        check('importar: mastery, history i estrelles intactes', res['mastery'] == res['before']['mastery'] and res['history'] == res['before']['history'] and res['stars'] == 77)

        # 3. Estat desat amb la clau corrupta (com el de l'Ona) → recarregar
        await pg.evaluate("""OM.store.change((s) => { s.srs['[object Object]'] = { box: 7, due: 99999, seen: 187, ok: 110 }; s.wallet.stars = 55; }, { now: true, reason: 'prova' })""")
        await pg.wait_for_timeout(600)
        check('l\'estat desat té la clau abans de recarregar', await pg.evaluate("'[object Object]' in OM.store.state.srs"))
        await pg.reload(); await pg.wait_for_function('window.OM && OM.store && OM.store.state')
        await pg.wait_for_timeout(500)
        check('en carregar, la clau corrupta ja no hi és', not await pg.evaluate("'[object Object]' in OM.store.state.srs"))
        check('en carregar, el progrés es conserva', await pg.evaluate('OM.store.state.wallet.stars') == 55)
        check('sense errors JS', not errs, errs)
        await b.close()
    print('\n' + ('TOT CORRECTE' if not fails else 'FALLADES: %d' % len(fails)))
    raise SystemExit(1 if fails else 0)

asyncio.run(main())
