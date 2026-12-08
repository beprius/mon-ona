"""Sincronització segura entre dos dispositius (v2.10.1).
Reprodueix l'error de la 2.10.0: el dispositiu B s'havia vinculat a l'infant abans, el dispositiu A hi juga ahir,
i avui s'obre B. Abans, B pujava la seva còpia (sense la partida d'A) i el núvol perdia el dia d'ahir.
Ara B ha de baixar i fusionar abans de pujar res; després juga, i en obrir A tot queda sumat als dos.
També prova OM.merge directament (amb i sense base, idempotència) i que l'inici espera el núvol.
Fa servir tests/supabase_mock.js: cada dispositiu és un perfil de navegador diferent i la «base de dades»
del mock es copia d'un a l'altre (com si fos el servidor compartit)."""
import asyncio, os, json, shutil, datetime
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
URL = os.environ.get('OM_URL', 'http://localhost:8000/index.html')
HERE = os.path.dirname(os.path.abspath(__file__))
MOCK = open(os.path.join(HERE, 'supabase_mock.js')).read()
CONFIG_ON = "window.OM_CONFIG = { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'anon-test' };"
fails = []
server = {'db': None}   # MOCKDB compartida entre dispositius

def check(name, cond, extra=''):
    print(('OK   ' if cond else 'FAIL ') + name, extra)
    if not cond: fails.append(name)

TODAY = datetime.datetime.now().replace(hour=10, minute=0, second=0, microsecond=0)
YESTERDAY = TODAY - datetime.timedelta(days=1)

async def device(p, name, when):
    prof = '/tmp/om-sync-' + name
    ctx = await p.chromium.launch_persistent_context(prof, viewport={'width': 1512, 'height': 945}, **BROWSER)
    await ctx.clock.install(time=when)
    init = MOCK + "\nwindow.OM_NO_SW = true;"
    if server['db']:
        init = "localStorage.setItem('MOCKDB', " + json.dumps(json.dumps(server['db'])) + ");\n" + init
    await ctx.add_init_script(init)
    await ctx.route('**/js/config.js*', lambda r: r.fulfill(status=200, content_type='application/javascript', body=CONFIG_ON))
    pg = ctx.pages[0]
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    return ctx, pg, errs

async def close(ctx, pg):
    """Tanca el dispositiu i desa la «base de dades» compartida."""
    await pg.wait_for_timeout(1500)
    server['db'] = await pg.evaluate("JSON.parse(localStorage.getItem('MOCKDB'))")
    # A la recàrrega següent no s'ha de tornar a injectar la MOCKDB vella d'aquest perfil: ho fa l'init script
    await ctx.close()

async def to_play(pg):
    """Passa la pantalla d'inici (i la del curs si cal) fins al mapa."""
    await pg.wait_for_selector('#go:not([disabled]), #loginform, #kid-name')
    if await pg.locator('#loginform').count():
        await pg.fill('#lg-email', 'pares1@exemple.cat'); await pg.fill('#lg-pass', 'clau1'); await pg.click('#lg-go')
        await pg.wait_for_selector('#go:not([disabled]), #kid-name')
    if await pg.locator('#kid-name').count():
        await pg.fill('#kid-name', 'Jordi'); await pg.click('.nb-opt[data-g="m"]'); await pg.click('#go')
    else:
        await pg.click('#go')
    await pg.wait_for_selector('.gradepick, .world-card')
    if await pg.locator('.gradepick').count():
        await pg.click('.gp-opt[data-g="i4"]'); await pg.click('#gp-go')
    await pg.wait_for_selector('.world-card')

PLAY = """async (k) => {
  for (let i = 0; i < k; i++) {
    const u = OM.curriculum.units('math')[i];
    OM.store.addTime('math', 4 * 60e3);
    OM.rewards.finish({ area: 'math', unit: u, kind: 'choice', concept: u.concept, n: 6, first: 5, dur: 240000 });
  }
}"""

async def cloud_state(pg):
    d = await pg.evaluate("JSON.parse(localStorage.getItem('MOCKDB'))")
    kid = [c for c in d['children'] if c['name'] == 'Jordi'][0]
    return [x for x in d['progress'] if x['child_id'] == kid['id']][0]['state']

def summary(st, day):
    ms = sum(st['stats']['daily'].get(day, {}).get('ms', {}).values()) if day in st['stats']['daily'] else 0
    return {'acts': len(st['history']), 'days': len(st['meta']['days']), 'min': round(ms / 60000)}

async def main():
    for n in ('A', 'B'): shutil.rmtree('/tmp/om-sync-' + n, ignore_errors=True)
    yk, tk = YESTERDAY.strftime('%Y-%m-%d'), TODAY.strftime('%Y-%m-%d')
    async with async_playwright() as p:
        allerrs = []
        # 0) Fa dos dies: el dispositiu B entra al compte i crea el Jordi (no hi juga)
        ctx, pg, e = await device(p, 'B', YESTERDAY - datetime.timedelta(days=1)); allerrs += e
        await pg.goto(URL); await to_play(pg)
        await close(ctx, pg)

        # 1) Ahir: el dispositiu A entra i el Jordi hi fa 3 activitats
        ctx, pg, e = await device(p, 'A', YESTERDAY.replace(hour=18)); allerrs += e
        await pg.goto(URL); await to_play(pg)
        await pg.evaluate(PLAY, 3)
        await pg.wait_for_timeout(1800)
        st = await cloud_state(pg)
        check('A: yesterday uploaded (and the day counted)', summary(st, yk)['acts'] == 3 and yk in st['meta']['days'], summary(st, yk))
        await close(ctx, pg)

        # 2) Avui: s'obre B (que no sabia res de la partida d'A). Abans trepitjava el núvol.
        ctx, pg, e = await device(p, 'B', TODAY); allerrs += e
        await pg.goto(URL); await pg.wait_for_selector('#go:not([disabled])'); await pg.wait_for_timeout(800)
        loc = await pg.evaluate('OM.store.state')
        check('B: start pulls yesterday from the cloud', len(loc['history']) == 3 and yk in loc['meta']['days'], summary(loc, yk))
        st = await cloud_state(pg)
        check('B: cloud keeps yesterday after opening B', summary(st, yk)['acts'] == 3 and yk in st['stats']['daily'], summary(st, yk))
        await to_play(pg)
        await pg.evaluate(PLAY, 2)
        await pg.wait_for_timeout(1800)
        st = await cloud_state(pg)
        s = summary(st, tk)
        check('B: cloud has both days after playing today', s['acts'] == 5 and s['days'] >= 2 and s['min'] == 8 and summary(st, yk)['min'] == 12, s)
        await close(ctx, pg)

        # 3) Avui més tard s'obre A (amb la còpia d'ahir): ha de fusionar, no trepitjar
        ctx, pg, e = await device(p, 'A', TODAY.replace(hour=17)); allerrs += e
        await pg.goto(URL); await pg.wait_for_selector('#go:not([disabled])'); await pg.wait_for_timeout(800)
        loc = await pg.evaluate('OM.store.state')
        check('A: gets today from B', len(loc['history']) == 5, summary(loc, tk))
        st = await cloud_state(pg)
        check('A: cloud still has 5 activities', len(st['history']) == 5, summary(st, tk))
        # Tots dos han jugat sense connectar-se entre ells: A juga 1 i el núvol (B) n'ha rebut 1 més mentrestant
        await pg.evaluate("""(() => { const d = JSON.parse(localStorage.getItem('MOCKDB')); const id = OM.cloud.linkedChildId();
            const p = d.progress.find(x => x.child_id === id); const h = p.state.history; const t = Date.now() - 1000;
            h.push(Object.assign({}, h[h.length - 1], { t })); p.state.wallet.stars += 3;
            const dk = OM.util.dayKey(); p.state.stats.daily[dk].acts += 1; p.state.stats.daily[dk].ms.math += 60000;
            p.saved_at = new Date(t).toISOString(); localStorage.setItem('MOCKDB', JSON.stringify(d)); })()""")
        stars0 = await pg.evaluate('OM.store.state.wallet.stars')
        cloudStars0 = (await cloud_state(pg))['wallet']['stars']
        await to_play(pg)
        await pg.evaluate(PLAY, 1)
        await pg.wait_for_timeout(1800)
        await pg.evaluate("OM.ui.go('home')"); await pg.wait_for_timeout(1500)
        st = await cloud_state(pg)
        loc = await pg.evaluate('OM.store.state')
        gained = loc['wallet']['stars'] - stars0  # estrelles de l'activitat d'A (+ les 3 del núvol)
        check('conflict: both new activities kept', len(st['history']) == 7 and len(loc['history']) == 7, (len(st['history']), len(loc['history'])))
        check('conflict: stars are added, not overwritten', st['wallet']['stars'] == loc['wallet']['stars'] and st['wallet']['stars'] > cloudStars0, (st['wallet']['stars'], cloudStars0, gained))
        check('conflict: today time = 8 + 1 + 4 min', summary(st, tk)['min'] == 13, summary(st, tk))

        # 4) La pantalla d'inici no deixa jugar mentre es comprova el núvol
        await pg.evaluate("OM.cloud.checking = true; OM.ui.go('start')")
        await pg.wait_for_selector('#go')
        check('start waits for the cloud check', await pg.locator('#go[disabled]').count() == 1 and 'moment' in (await pg.text_content('#go')))
        await pg.evaluate("OM.cloud.checking = false; OM.bus.emit('cloud', OM.cloud.status)")
        await pg.wait_for_selector('#go:not([disabled])')
        check('start enables play after the check', 'Juguem' in (await pg.text_content('#go')))

        # 5) OM.merge directament
        r = await pg.evaluate("""(() => {
          const S = OM.schema, M = OM.merge;
          const act = (t, u) => ({ t, area: 'math', unit: u, kind: 'choice', concept: '', dur: 1, n: 6, first: 5, hints: 0, errors: 0, stars: 3, lv: 1 });
          const day = (min, acts) => ({ ms: { math: min * 60000 }, acts, ex: acts * 6, first: acts * 5, hints: 0, errors: 0 });
          const base = S.defaultState(); base.history = [act(1, 'u1')]; base.stats.daily['2026-12-01'] = day(4, 1); base.wallet.stars = 3;
          base.progress.math.u1 = { stars: 3, best: 0, plays: 1 }; base.meta.days = ['2026-12-01'];
          const a = JSON.parse(JSON.stringify(base)), b = JSON.parse(JSON.stringify(base));
          a.history.push(act(5, 'u1')); a.stats.daily['2026-12-01'].ms.math += 120000; a.stats.daily['2026-12-01'].acts++; a.wallet.stars += 2; a.progress.math.u1.plays++;
          b.history.push(act(7, 'u2')); b.stats.daily['2026-12-02'] = day(5, 1); b.wallet.stars += 3; b.progress.math.u1.plays += 2; b.meta.days.push('2026-12-02');
          b.settings.letterCase = 'upper';
          const m = M(base, a, b);
          const noBase = M(null, { ...S.defaultState(), history: [act(1, 'u1')], stats: { daily: { '2026-12-01': day(4, 1) } }, meta: { ...S.defaultState().meta, days: ['2026-12-01'] } },
                               { ...S.defaultState(), history: [act(9, 'u2')], stats: { daily: { '2026-12-02': day(6, 2) } }, meta: { ...S.defaultState().meta, days: ['2026-12-02'] } });
          return {
            hist: m.history.map((h) => h.t), d1: m.stats.daily['2026-12-01'].ms.math / 60000, acts1: m.stats.daily['2026-12-01'].acts, d2: m.stats.daily['2026-12-02'].ms.math / 60000,
            stars: m.wallet.stars, plays: m.progress.math.u1.plays, days: m.meta.days, lc: m.settings.letterCase,
            idem: M.equal(M(base, base, b), Object.assign({}, b, { cloud: base.cloud, updatedAt: M(base, base, b).updatedAt, createdAt: M(base, base, b).createdAt, schemaVersion: base.schemaVersion, appVersion: base.appVersion })),
            idem2: M.equal(M(base, a, a).history, a.history) && M(base, a, a).wallet.stars === a.wallet.stars,
            nb: { hist: noBase.history.length, days: noBase.meta.days.length, d1: noBase.stats.daily['2026-12-01'].ms.math / 60000, d2: noBase.stats.daily['2026-12-02'].ms.math / 60000 },
          };
        })()""")
        check('merge: history union', r['hist'] == [1, 5, 7], r['hist'])
        check('merge: time per day adds both increments', r['d1'] == 6 and r['acts1'] == 2 and r['d2'] == 5, r)
        check('merge: stars and plays add both increments', r['stars'] == 8 and r['plays'] == 4, (r['stars'], r['plays']))
        check('merge: days union', r['days'] == ['2026-12-01', '2026-12-02'], r['days'])
        check('merge: changed setting kept', r['lc'] == 'upper', r['lc'])
        check('merge: idempotent (unchanged local -> remote)', r['idem'])
        check('merge: same copy twice changes nothing', r['idem2'])
        check('merge without base: disjoint days exact', r['nb'] == {'hist': 2, 'days': 2, 'd1': 4, 'd2': 6}, r['nb'])
        await ctx.close()
        check('no page errors', not allerrs, allerrs[:3])
    print('FAILS', len(fails), fails)

asyncio.run(main())
