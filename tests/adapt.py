import asyncio, json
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
        pg = await b.new_page()
        await pg.goto(os.environ.get('OM_URL', 'http://localhost:8000/index.html')); await pg.wait_for_selector('#go'); await skip_name(pg)
        r = await pg.evaluate("""() => {
          const A = OM.adaptive, out = {};
          const lv = []; for (let i = 0; i < 30; i++) { A.record('test.up', {errors:0}); lv.push(A.get('test.up').level); }
          out.up = lv.join(''); out.upP = A.get('test.up').p.toFixed(2); out.upStatus = A.status('test.up');
          const dn = []; for (let i = 0; i < 12; i++) { A.record('test.up', {errors:3, gaveUp: i%2==0}); dn.push(A.get('test.up').level); }
          out.down = dn.join(''); out.downStatus = A.status('test.up'); out.needs = A.get('test.up').needs;
          const mix = []; A.get('test.mix'); for (let i = 0; i < 40; i++) { A.record('test.mix', {errors: i%3===0 ? 1 : 0}); mix.push(A.get('test.mix').level); }
          out.mix = mix.join('');
          // Repetició espaiada
          const boxes = []; for (let i = 0; i < 6; i++) { A.srsRecord('en:t:cat', 1); const it = A.srs('en:t:cat'); boxes.push(it.box + '@+' + (it.due - OM.util.dayNumber())); }
          A.srsRecord('en:t:cat', 0); boxes.push('fail→' + A.srs('en:t:cat').box);
          out.srs = boxes.join(' ');
          // Ajust manual dels pares
          OM.store.state.settings.areaOffset.math = 2; A.get('math.add').level = 2; out.offset = A.difficulty('math.add', 'math'); OM.store.state.settings.areaOffset.math = 0;
          // Selecció d'elements: els pendents de repàs tenen prioritat
          const pool = ['a','b','c','d','e','f','g','h'];
          pool.forEach((k,i) => { const it = A.srs('x:'+k); it.seen = 1; it.box = 2; it.due = OM.util.dayNumber() + (i < 3 ? -2 : 5); });
          const picks = {}; for (let i = 0; i < 200; i++) A.pickItems(pool, k => 'x:'+k, 2).forEach(k => picks[k] = (picks[k]||0)+1);
          out.picks = picks;
          return out; }""")
        print(json.dumps(r, indent=1))
        await b.close()
asyncio.run(main())
