import asyncio, json
import os
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
JS = r"""
async () => {
  const out = { count: 0, fails: [], kinds: {}, modes: {} };
  const units = ['read','math','en'].flatMap(a => OM.curriculum.worlds[a].units.filter(u => u.kind === 'lesson'));
  const host = document.createElement('div'); host.style.cssText='position:absolute;left:-5000px;top:0;width:1200px'; document.body.appendChild(host);
  OM.speech.say = () => Promise.resolve(true);
  for (const u of units) {
    for (let L = 1; L <= 5; L++) {
      OM.store.state.mastery[u.concept] = Object.assign(OM.adaptive.get(u.concept), { level: L });
      const sess = new OM.Session(u);
      for (let i = 0; i < 14; i++) {
        let ex;
        try { ex = sess.next(); sess.i = 0; } catch (e) { out.fails.push(u.id+' L'+L+' gen: '+e.message); continue; }
        out.count++;
        out.kinds[ex.kind] = (out.kinds[ex.kind]||0)+1;
        if (ex.mode) out.modes[u.gen+':'+ex.mode] = 1;
        const tag = u.id+' L'+L+' '+ex.kind+(ex.mode?'/'+ex.mode:'');
        if (!OM.widgets[ex.kind]) { out.fails.push(tag+': no widget'); continue; }
        if (!ex.say || !ex.say.length) out.fails.push(tag+': no say');
        if (ex.kind === 'choice') {
          const vals = ex.options.map(o => String(o.value));
          if (!vals.includes(String(ex.answer))) out.fails.push(tag+': answer not in options '+JSON.stringify([ex.answer, vals]));
          if (new Set(vals).size !== vals.length) out.fails.push(tag+': duplicate option values '+JSON.stringify(vals));
          if (ex.options.length < 2) out.fails.push(tag+': <2 options');
          const htmls = ex.options.map(o => o.html);
          if (new Set(htmls).size !== htmls.length && ex.mode !== 'patterns') out.fails.push(tag+': duplicate option visuals '+JSON.stringify(vals));
          const keys = ex.options.map(o => o.key).filter(Boolean);
          if (new Set(keys.map(k=>k.toUpperCase())).size !== keys.length) out.fails.push(tag+': duplicate keys');
        }
        if (ex.kind === 'build') {
          const a = ex.target.slice().map(String).sort().join('|'), t = ex.tiles.slice().map(String).sort();
          const tt = t.slice(); let ok = true;
          ex.target.forEach(x => { const i = tt.indexOf(String(x)); if (i < 0) ok = false; else tt.splice(i,1); });
          if (!ok) out.fails.push(tag+': tiles missing target '+JSON.stringify([ex.target, ex.tiles]));
        }
        if (ex.kind === 'type' && !String(ex.answer).trim()) out.fails.push(tag+': empty answer');
        if (ex.kind === 'tap' && !(ex.target > 0)) out.fails.push(tag+': bad target');
        if (ex.kind === 'coins') {
          // ¿Es pot pagar exactament amb les monedes disponibles?
          const vals = ex.coins.map(c=>c.v); const can = new Array(ex.price+1).fill(false); can[0]=true;
          for (let s=1;s<=ex.price;s++) can[s] = vals.some(v => v<=s && can[s-v]);
          if (!can[ex.price]) out.fails.push(tag+': unpayable '+ex.price+' '+vals);
        }
        if (ex.kind === 'arrows') { if (!ex.steps.length) out.fails.push(tag+': no steps'); }
        if (ex.kind === 'keyfind' && !/^[A-ZÇ]$/.test(ex.key)) out.fails.push(tag+': bad key '+ex.key);
        try { host.innerHTML=''; const w = OM.widgets[ex.kind](ex, host, { answer(){}, say(){}, sfx(){} }); if (w.hint) { w.hint(1); w.hint(2); w.hint(3); } if (w.reveal) w.reveal(); }
        catch (e) { out.fails.push(tag+': render '+e.message+' '+(e.stack||'').split('\n')[1]); }
        const txt = JSON.stringify(ex);
        if (/undefined|NaN/.test(txt.replace(/"undefined"/g,''))) out.fails.push(tag+': undefined/NaN in '+txt.slice(0,300));
      }
    }
  }
  host.remove();
  return out;
}
"""
async def skip_name(pg):
    # Primera execució: l'app demana el nom; les proves el donen per fet.
    if await pg.locator('#kid-name').count():
        await pg.evaluate("OM.store.change(s => { s.profile.nameSet = true; }, {now: true}); OM.ui.go('start')")
        await pg.wait_for_selector('#go')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**BROWSER)
        pg = await b.new_page(viewport={'width':1400,'height':900})
        errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(os.environ.get('OM_URL', 'http://localhost:8000/index.html'))
        await pg.wait_for_selector('#go'); await skip_name(pg)
        r = await pg.evaluate(JS)
        print('exercises:', r['count'], 'kinds:', r['kinds'])
        print('modes:', sorted(r['modes'].keys()))
        fails = r['fails']
        uniq = {}
        for f in fails:
            k = f.split(':')[0].rsplit(' ',1)[0] + ':' + f.split(':',1)[1][:60]
            uniq.setdefault(f.split(': ',1)[1][:70], []).append(f.split(':')[0])
        print('FAILS', len(fails))
        for k,v in list(uniq.items())[:60]: print(len(v), k, '|', v[:3])
        print('pageerrors', errs[:5])
        await b.close()
asyncio.run(main())
