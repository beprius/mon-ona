"""(v2.13.2) Arrossegament robust: la peça flotant no es queda mai enganxada (element mogut o esborrat a mig
arrossegament, multitoc, finestra sense focus, canvi de pantalla, deixar-la fora de la finestra) i arrossegar/tocar continua funcionant.
Ús: OM_URL=http://localhost:8001/index.html CHROME=/ruta/chrome python3 drag_stuck.py  → tots els comptadors de peces flotants a 0"""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = os.environ.get('OM_URL', 'http://localhost:8001/index.html')
SETUP = """() => {
  OM.store.change(s => { s.profile.nameSet = true; s.profile.grade = 'i4'; s.profile.gradeSet = true; s.settings.autoInstructions = false; }, {now: true});
  const root = document.createElement('div'); root.id='T'; root.style.cssText='position:fixed;inset:0;background:#fff;z-index:50;padding:20px';
  document.body.appendChild(root);
  const ex = { kind:'sort', prompt:{html:'x'}, items:[{html:'🍎',bin:'a'},{html:'🍌',bin:'b'},{html:'🍐',bin:'a'}], bins:[{key:'a',html:'A'},{key:'b',html:'B'}] };
  window._ans=[]; window._w = OM.widgets.sort(ex, root, {answer:(c)=>_ans.push(c), say(){}, sfx(){}});
}"""
async def ghosts(pg): return await pg.evaluate("document.querySelectorAll('.drag-ghost').length")
async def center(pg, sel, i=0):
    b = await pg.locator(sel).nth(i).bounding_box(); return b['x']+b['width']/2, b['y']+b['height']/2
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}))
        pg = await br.new_page(viewport={'width':1512,'height':945}, service_workers='block')
        await pg.add_init_script('window.rmT=()=>{const t=document.getElementById("T"); if(t) t.remove()}'); await pg.goto(URL); await pg.wait_for_timeout(5000)
        res = {}
        # 1) element mogut al DOM a mig arrossegament (com fan build/sort en re-renderitzar)
        await pg.evaluate(SETUP)
        x,y = await center(pg,'.sitem',0); await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(x+40,y+40, steps=5)
        await pg.evaluate("const e=document.querySelectorAll('.sitem')[0]; e.parentNode.appendChild(e)")
        await pg.mouse.move(x+80,y+80, steps=3); await pg.mouse.up(); await pg.wait_for_timeout(100)
        res['moure_dom'] = await ghosts(pg)
        # 2) segon dit (multitoc) mentre se n'arrossega un
        await pg.evaluate("document.querySelectorAll('.drag-ghost').forEach(g=>g.remove()); rmT()")
        await pg.evaluate(SETUP)
        cdp = await pg.context.new_cdp_session(pg)
        x,y = await center(pg,'.sitem',0); x2,y2 = await center(pg,'.sitem',1)
        tp = lambda pts: [{'x':a,'y':b,'id':k} for k,(a,b) in enumerate(pts)]
        await cdp.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':tp([(x,y)])})
        for d in range(1,6): await cdp.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':tp([(x+d*10,y+d*10)])})
        await cdp.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':tp([(x+50,y+50),(x2,y2)])})
        for d in range(1,6): await cdp.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':tp([(x+50+d*5,y+50),(x2+d*10,y2+d*10)])})
        await cdp.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})
        await pg.wait_for_timeout(150)
        res['multitoc'] = await ghosts(pg)
        # 3) canvi d'exercici a mig arrossegament (el component es destrueix)
        await pg.evaluate("document.querySelectorAll('.drag-ghost').forEach(g=>g.remove()); rmT()")
        await pg.evaluate(SETUP)
        x,y = await center(pg,'.sitem',0); await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(x+60,y+60, steps=5)
        await pg.evaluate("document.getElementById('T').innerHTML=''")
        await pg.mouse.move(x+90,y+90, steps=3); await pg.mouse.up(); await pg.wait_for_timeout(100)
        res['destruit'] = await ghosts(pg)
        await pg.evaluate("const T=document.getElementById('T'); const r=T.remove.bind(T); T.remove=function(){ window._rm=new Error().stack; r(); }; const o=Element.prototype.replaceChildren;")
        # 4) arrossegar i deixar normal: ha de funcionar
        await pg.evaluate("document.querySelectorAll('.drag-ghost').forEach(g=>g.remove()); rmT()")
        await pg.evaluate(SETUP)
        x,y = await center(pg,'.sitem',0); bx,by = await center(pg,'.sbin',0)
        await pg.evaluate("new MutationObserver(m=>m.forEach(r=>r.removedNodes.forEach(n=>{ if(n.id==='T') window._rm=new Error().stack+' '+(OM.ui.current&&Object.keys(OM.ui.current)) }))).observe(document.body,{childList:true})")
        await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(bx,by, steps=10); await pg.mouse.up(); await pg.wait_for_timeout(100)
        res['normal_ghost'] = await ghosts(pg)
        res['normal_placed'] = await pg.evaluate("!!document.querySelector('.sbin .sitem')")
        # 5) tocar (clic) i tocar caixa
        x,y = await center(pg,'.sort-pool .sitem',0)
        await pg.mouse.click(x,y); bx,by = await center(pg,'.sbin',1); await pg.mouse.click(bx,by); await pg.wait_for_timeout(100)
        res['clic_answers'] = await pg.evaluate("_ans.length + ':' + document.querySelectorAll('.sbin .sitem').length")
        # 6) tàctil normal
        await pg.evaluate("rmT()"); await pg.evaluate(SETUP)
        x,y = await center(pg,'.sitem',0); bx,by = await center(pg,'.sbin',0)
        await cdp.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':tp([(x,y)])})
        for d in range(1,11): await cdp.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':tp([(x+(bx-x)*d/10,y+(by-y)*d/10)])})
        await cdp.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]}); await pg.wait_for_timeout(150)
        res['tactil'] = (await ghosts(pg), await pg.evaluate("!!document.querySelector('.sbin .sitem')"))
        # 7) la pestanya/finestra perd el focus a mig arrossegament
        await pg.evaluate("rmT()"); await pg.evaluate(SETUP)
        x,y = await center(pg,'.sitem',0); await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(x+60,y+60, steps=5)
        await pg.evaluate("window.dispatchEvent(new Event('blur'))"); await pg.wait_for_timeout(50)
        res['blur'] = await ghosts(pg); await pg.mouse.up()
        # 8) es canvia de pantalla a mig arrossegament
        await pg.evaluate("rmT()"); await pg.evaluate(SETUP)
        x,y = await center(pg,'.sitem',0); await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(x+60,y+60, steps=5)
        await pg.evaluate("rmT(); OM.ui.go('home')"); await pg.wait_for_timeout(300)
        res['go_home'] = await ghosts(pg); await pg.mouse.up()
        # 9) moure a fora de la finestra i deixar-lo anar allà
        await pg.evaluate("rmT()"); await pg.evaluate(SETUP)
        x,y = await center(pg,'.sitem',0); await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(-50,-50, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(50)
        res['fora'] = await ghosts(pg)
        # 10) després de tot, un arrossegament normal encara funciona
        x,y = await center(pg,'.sort-pool .sitem',0); bx,by = await center(pg,'.sbin',0)
        await pg.mouse.move(x,y); await pg.mouse.down(); await pg.mouse.move(bx,by, steps=10); await pg.mouse.up(); await pg.wait_for_timeout(100)
        res['final'] = (await ghosts(pg), await pg.evaluate("document.querySelectorAll('.sbin .sitem').length"))
        print(res)
        await br.close()
        bad = [k for k, v in res.items() if k in ('moure_dom', 'multitoc', 'destruit', 'normal_ghost', 'blur', 'go_home', 'fora') and v]
        bad += [k for k, v in (('normal_placed', res['normal_placed']), ('tactil', res['tactil'] == (0, True)), ('final', res['final'] == (0, 1))) if not v]
        print('Problemes:', bad or 0)
        sys.exit(1 if bad else 0)
if __name__=="__main__": asyncio.run(main())
