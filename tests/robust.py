import asyncio, json
import os
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
from playwright.async_api import async_playwright
URL=os.environ.get('OM_URL', 'http://localhost:8000/index.html')
FAKE_VOICES = """
(() => {
  const voices = [
    {name:'Mónica', lang:'es-ES', localService:true, default:false, voiceURI:'es1'},
    {name:'Daniel', lang:'en-GB', localService:true, default:false, voiceURI:'gb1'},
    {name:'Albert', lang:'en-US', localService:true, default:false, voiceURI:'us0'},
    {name:'Fred', lang:'en-US', localService:true, default:false, voiceURI:'us00'},
    {name:'Samantha', lang:'en-US', localService:true, default:true, voiceURI:'us1'},
    {name:'Google US English', lang:'en-US', localService:false, default:false, voiceURI:'us2'},
    WITHCA
  ];
  window.__spoken = [];
  const synth = { speaking:false, pending:false, paused:false, onvoiceschanged:null,
    getVoices(){ return voices; }, cancel(){ }, pause(){}, resume(){},
    speak(u){ window.__spoken.push({text:u.text, lang:u.lang, voice:u.voice && u.voice.name}); setTimeout(()=>{ u.onend && u.onend({}); }, 5); } };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function(t){ this.text = t; this.lang=''; this.voice=null; this.rate=1; this.pitch=1; this.volume=1; };
})();
"""
async def speech_test(p, with_ca):
    b = await p.chromium.launch(**BROWSER)
    ctx = await b.new_context()
    await ctx.add_init_script(FAKE_VOICES.replace('WITHCA', "{name:'Montse', lang:'ca-ES', localService:true, default:false, voiceURI:'ca1'}" if with_ca else ''))
    pg = await ctx.new_page()
    await pg.goto(URL); await pg.wait_for_selector('#go'); await skip_name(pg)
    r = await pg.evaluate("""async () => { const st = OM.speech.status();
      window.__spoken = [];
      await OM.speech.say([{text:'Hola, Ona. Com estàs?', lang:'ca'}, {text:'apple', lang:'en'}]);
      return { st, spoken: window.__spoken }; }""")
    print('with_ca' if with_ca else 'no_ca', json.dumps(r, ensure_ascii=False))
    await b.close()

async def migration_test(p):
    b = await p.chromium.launch(**BROWSER)
    pg = await b.new_page()
    await pg.goto(URL); await pg.wait_for_selector('#go'); await skip_name(pg)
    # Estat antic v1 desat al mirall de localStorage (i IndexedDB buidat)
    await pg.evaluate("""async () => {
      const v1 = { schemaVersion: 1, profile: { name: 'Ona' }, stars: 42, coins: 17, level: 3, history: [{t: Date.now(), area:'read', unit:'r-vowels', kind:'lesson', n:6, first:5, hints:0, errors:1, stars:3, dur: 60000}], stats: { daily: { '2026-11-20': { ms: 600000, acts: 1, ex: 6, first: 5, hints: 0, errors: 1 } } }, progress: { read: { 'r-vowels': { stars: 3, plays: 2 } }, math: {}, en: {} } };
      const json = JSON.stringify(v1);
      await new Promise(r => { const req = indexedDB.open('el-mon-de-lona'); req.onsuccess = () => { const tx = req.result.transaction('kv','readwrite'); tx.objectStore('kv').clear(); tx.oncomplete = r; }; });
      localStorage.setItem('om:state', JSON.stringify({ key:'state', savedAt: Date.now()+5000, schemaVersion: 1, checksum: OM.util.hash(json), json }));
      localStorage.removeItem('om:state:prev');
      OM.store.storage.saveSync = () => false; OM.store.storage.saveNow = async () => false;
    }""")
    await pg.reload(); await pg.wait_for_selector('#go'); await skip_name(pg)
    r = await pg.evaluate("({ v: OM.store.state.schemaVersion, wallet: OM.store.state.wallet, ms: OM.store.state.stats.daily['2026-11-20'].ms, mig: OM.store.loadInfo.migrated, prog: OM.store.state.progress.read['r-vowels'], snaps: null })")
    snaps = await pg.evaluate("OM.store.storage.listSnapshots().then(l => l.map(x => x.reason))")
    print('MIGRATION', json.dumps(r), snaps)
    # Corrupció: dades il·legibles a localStorage i a IndexedDB → recuperació des d'una instantània
    await pg.evaluate("OM.store.change(s => { s.wallet.coins = 777; }, {now:true}).then(() => OM.store.snapshot('prova'))")
    await pg.wait_for_timeout(300)
    await pg.evaluate("""async () => {
      localStorage.setItem('om:state', '{"key":"state","json":"{garbage","checksum":"0"}'); localStorage.setItem('om:state:prev', 'nonsense');
      await new Promise(r => { const req = indexedDB.open('el-mon-de-lona'); req.onsuccess = () => { const tx = req.result.transaction('kv','readwrite'); tx.objectStore('kv').put({ key:'state', json:'{"broken":', checksum:'abc', savedAt: Date.now() }); tx.oncomplete = r; }; });
    }""")
    # Evitem que pagehide torni a escriure l'estat bo abans de recarregar
    await pg.evaluate("OM.store.storage.saveSync = () => false; OM.store.storage.saveNow = async () => false;")
    await pg.reload(); await pg.wait_for_selector('#go'); await skip_name(pg)
    r = await pg.evaluate("({ coins: OM.store.state.wallet.coins, src: OM.store.loadInfo.source, warn: OM.store.loadInfo.warnings, rec: OM.store.state.meta.recovered })")
    print('CORRUPTION', json.dumps(r, ensure_ascii=False))
    await b.close()

async def offline_test(p):
    b = await p.chromium.launch(**BROWSER)
    ctx = await b.new_context()
    pg = await ctx.new_page()
    await pg.goto(URL); await pg.wait_for_selector('#go'); await skip_name(pg)
    await pg.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.controller !== undefined && navigator.serviceWorker.ready", timeout=10000)
    await pg.evaluate("navigator.serviceWorker.ready")
    await pg.reload(); await pg.wait_for_selector('#go'); await skip_name(pg)
    ctrl = await pg.evaluate("!!navigator.serviceWorker.controller")
    await ctx.set_offline(True)
    await pg.reload(); await pg.wait_for_selector('#go', timeout=8000)
    await pg.keyboard.press('Enter'); await pg.wait_for_selector('.world-card')
    fonts = await pg.evaluate("Promise.all([document.fonts.load('600 20px Fredoka'), document.fonts.load('700 20px Andika')]).then(r => r.map(x => x.length))")
    print('OFFLINE OK, controlled:', ctrl, 'fonts:', fonts)
    await b.close()

async def skip_name(pg):
    # Primera execució: l'app demana el nom; les proves el donen per fet.
    if await pg.locator('#kid-name').count():
        await pg.evaluate("OM.store.change(s => { s.profile.nameSet = true; s.profile.grade = s.profile.grade || 'i4'; s.profile.gradeSet = true; }, {now: true}); OM.ui.go('start')")
        await pg.wait_for_selector('#go')

async def main():
    async with async_playwright() as p:
        await speech_test(p, True)
        await speech_test(p, False)
        await migration_test(p)
        await offline_test(p)
asyncio.run(main())
