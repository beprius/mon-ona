# (v2.11) Rastreig de les parades noves (added: '2.11'): 5 nivells × sessions de cada parada → 0 errors. OM_URL=... python3 plus_sweep.py
import asyncio, json
import os
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
JS = r"""
async () => {
  const out = { count: 0, fails: [], kinds: {}, modes: {} };
  const units = OM.curriculum.AREAS.flatMap(a => OM.curriculum.worlds[a].units.filter(u => u.kind === 'lesson'));
  units.splice(0, units.length, ...units.filter(u => u.added === '2.11')); if (window.SWEEP_ONLY) units.splice(0, units.length, ...units.filter(u => u.area === window.SWEEP_ONLY));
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
          if (new Set(htmls).size !== htmls.length && ex.mode !== 'patterns' && ex.mode !== 'audio') out.fails.push(tag+': duplicate option visuals '+JSON.stringify(vals));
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
        if (ex.kind === 'sort') { const keys = ex.bins.map(b => b.key); if (ex.mode !== 'share' && ex.items.some(it => !keys.includes(it.bin))) out.fails.push(tag+': item without bin'); if (ex.mode !== 'share' && keys.some(k => !ex.items.some(it => it.bin === k)) && ex.bins.length > 4) out.fails.push(tag+': empty bin'); if (ex.mode === 'share' && ex.items.length % ex.bins.length) out.fails.push(tag+': unequal share'); if (ex.items.length < 2) out.fails.push(tag+': few items'); }
        if (ex.kind === 'spot') { const ids = Array.from(ex.scene.matchAll(/class="[^"]*\bsp\b[^"]*" data-id="([^"]+)"/g)).map(m => m[1]); ex.targets.forEach(t => { if (!ids.includes(String(t))) out.fails.push(tag+': target not in scene '+t); }); }
        if (ex.kind === 'paint') { if (ex.target.length !== ex.w*ex.h) out.fails.push(tag+': bad paint size'); if (ex.target.some(v => v >= ex.palette.length)) out.fails.push(tag+': color out of palette'); if (ex.mode === 'mirror') { for (let y=0;y<ex.h;y++) for (let x=0;x<ex.w;x++) { const v = ex.target[y*ex.w+x]; if (ex.axis !== 'h' && v !== ex.target[y*ex.w+(ex.w-1-x)]) out.fails.push(tag+': not symmetric'); if (ex.axis !== 'v' && v !== ex.target[(ex.h-1-y)*ex.w+x]) out.fails.push(tag+': not symmetric h'); } if (ex.target.every((v,i) => ex.given[i])) out.fails.push(tag+': nothing to do'); } if (ex.given && ex.target.every((v,i) => ex.given[i] || v < 0)) out.fails.push(tag+': nothing to paint'); }
        if (ex.kind === 'sudoku') { const n = ex.n, g = ex.solution; for (let r=0;r<n;r++) { const row = new Set(g.slice(r*n, r*n+n)); const col = new Set(Array.from({length:n},(_,c)=>g[c*n+r])); if (row.size !== n || col.size !== n) out.fails.push(tag+': bad sudoku'); } if (ex.boxes) [[0,1,4,5],[2,3,6,7],[8,9,12,13],[10,11,14,15]].forEach(b => { if (new Set(b.map(i=>g[i])).size !== 4) out.fails.push(tag+': bad box'); }); if (ex.symbols.length !== n) out.fails.push(tag+': symbols'); }
        if (ex.kind === 'code') { let p = Object.assign({}, ex.start); const got = new Set(); const D = {up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}; for (const d of ex.solution) { p = {x:p.x+D[d][0], y:p.y+D[d][1]}; if (p.x<0||p.y<0||p.x>=ex.w||p.y>=ex.h||ex.walls.some(w=>w.x===p.x&&w.y===p.y)) { out.fails.push(tag+': solution hits wall'); break; } ex.gems.forEach((g,k)=>{ if (g.x===p.x&&g.y===p.y) got.add(k); }); } if (p.x!==ex.goal.x||p.y!==ex.goal.y||got.size!==ex.gems.length) out.fails.push(tag+': solution fails'); const blocks = ex.loops ? ex.solution.reduce((a,d)=>{const l=a[a.length-1]; if(l&&l.d===d&&l.n<3) l.n++; else a.push({d,n:1}); return a;},[]).length : ex.solution.length; if (blocks > ex.maxLen) out.fails.push(tag+': maxLen too small'); }
        if (ex.kind === 'route') { const pts = [ex.start].concat(ex.stops||[], [ex.goal]); const isW=(x,y)=>ex.walls.some(q=>q.x===x&&q.y===y); for (let k=0;k<pts.length-1;k++){ const seen=new Set([pts[k].x+','+pts[k].y]); const Q=[pts[k]]; let ok=false; while(Q.length){const q=Q.shift(); if(q.x===pts[k+1].x&&q.y===pts[k+1].y){ok=true;break;} [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const r={x:q.x+dx,y:q.y+dy}; const kk=r.x+','+r.y; if(r.x<0||r.y<0||r.x>=ex.w||r.y>=ex.h||isW(r.x,r.y)||seen.has(kk))return; seen.add(kk); Q.push(r);});} if(!ok) out.fails.push(tag+': route unreachable'); } if (isW(ex.start.x,ex.start.y)||isW(ex.goal.x,ex.goal.y)) out.fails.push(tag+': start/goal in wall'); }
        if (ex.kind === 'numline') { if ((ex.target - ex.min) % ex.step || ex.target < ex.min || ex.target > ex.max) out.fails.push(tag+': target not on line'); }
        if (ex.kind === 'peek') { if (!ex.options.some(o => o.value === ex.gone)) out.fails.push(tag+': gone not in options'); }
        if (ex.kind === 'pairs') { const lk = ex.left.map(x=>x.key).sort().join(), rk = ex.right.map(x=>x.key).sort().join(); if (lk !== rk) out.fails.push(tag+': pair keys'); }
        if (ex.kind === 'fit') { if (!ex.slots.length) out.fails.push(tag+': no slots'); }
        if (ex.kind === 'base10' && !(ex.target >= 1 && ex.target <= 99)) out.fails.push(tag+': base10 target');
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
        await pg.evaluate("OM.store.change(s => { s.profile.nameSet = true; s.profile.grade = s.profile.grade || 'i4'; s.profile.gradeSet = true; }, {now: true}); OM.ui.go('start')")
        await pg.wait_for_selector('#go')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**BROWSER)
        pg = await b.new_page(viewport={'width':1400,'height':900})
        errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(os.environ.get('OM_URL', 'http://localhost:8000/index.html'))
        if os.environ.get('SWEEP_ONLY'): await pg.evaluate("window.SWEEP_ONLY = '" + os.environ['SWEEP_ONLY'] + "'")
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
