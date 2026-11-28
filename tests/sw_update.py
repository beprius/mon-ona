"""Comprova que, en publicar una versió nova amb GitHub Pages (que diu al navegador que guardi els fitxers 10 minuts),
el service worker nou agafa els fitxers nous i no els de la memòria cau del navegador.
Ús: python3 sw_update.py  (no cal cap servidor engegat; fa servir el port 8010)"""
import asyncio, sys, shutil, subprocess, os, re
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); SRC=os.path.dirname(HERE); FIXED_SW=True
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
D='/tmp/swtest/site'; shutil.rmtree(D, ignore_errors=True); shutil.copytree(SRC, D)
open(D+'/js/config.js','w').write("window.OM_CONFIG={supabaseUrl:'',supabaseAnonKey:''};")
css=open(D+'/css/main.css').read()
# versió "antiga": sense estils de base 10
i=css.index('/* ---------- Blocs de base 10'); open(D+'/css/main.css','w').write(css[:i])
sw=open(D+'/sw.js').read()
if not FIXED_SW: sw=sw.replace("c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))","c.addAll(ASSETS)")
open(D+'/sw.js','w').write(re.sub(r"om-v[\d.]+","om-vOLD",sw))
srv=subprocess.Popen(['python3',os.path.join(HERE,'gh_pages_server.py'),'8010',D])
async def main():
    async with async_playwright() as p:
        shutil.rmtree('/tmp/swtest/prof', ignore_errors=True)
        ctx=await p.chromium.launch_persistent_context('/tmp/swtest/prof', executable_path=CHROME)
        pg=ctx.pages[0]
        await pg.goto('http://localhost:8010/index.html'); await pg.wait_for_function('navigator.serviceWorker.controller', timeout=15000)
        await pg.reload(); await pg.wait_for_timeout(800)
        # publiquem la versió nova (CSS arreglat + VERSION nova)
        open(D+'/css/main.css','w').write(css); _t=open(D+'/sw.js').read(); open(D+'/sw.js','w').write(_t.replace("om-vOLD","om-vNEW"))
        for k in range(3):
            await pg.reload(); await pg.wait_for_timeout(2500)
        await ctx.close()
        ctx=await p.chromium.launch_persistent_context('/tmp/swtest/prof', executable_path=CHROME)
        pg=ctx.pages[0]
        for k in range(2):
            await pg.goto('http://localhost:8010/index.html'); await pg.wait_for_timeout(3000)
        has=await pg.evaluate("[...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.selectorText && r.selectorText.includes('.b10-bar')); } catch(e) { return false; } })")
        keys=await pg.evaluate("caches.keys()")
        print('caches', keys, '| CSS nou aplicat:', has); print('FAILS', 0 if has else 1)
        await ctx.close()
asyncio.run(main()); srv.terminate()
