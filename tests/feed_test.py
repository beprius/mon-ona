"""(v2.29) «Dona la resposta bona al drac»: a cap pantalla el drac fa sortir l'enunciat o les opcions fora dels marges.
Ús: OM_URL=http://localhost:8001/index.html CHROME=/ruta/chrome python3 feed_test.py"""
import asyncio, os
from playwright.async_api import async_playwright
BROWSER = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {'channel': 'chrome'}
bad = []
async def run(p,w,h):
  b=await p.chromium.launch(**BROWSER);c=await b.new_context(viewport={'width':w,'height':h},has_touch=w<1400,is_mobile=w<900);pg=await c.new_page()
  await pg.goto(os.environ.get('OM_URL', 'http://localhost:8001/index.html'));await pg.wait_for_selector('#go, #kid-name')
  await pg.evaluate("OM.store.change(s=>{s.profile.nameSet=true;s.profile.grade='i4';s.profile.gradeSet=true;s.settings.autoInstructions=false;s.settings.unlockAll=true},{now:true});OM.speech.say=()=>Promise.resolve(true);OM.ui.startUnit(OM.curriculum.unit('m-count'))")
  await pg.wait_for_function("OM._dbg&&OM._dbg.ex")
  r=await pg.evaluate('''async()=>{const out=[];let n=0;const body=document.querySelector('.act-body');
   const draw=(ex)=>{body.innerHTML='';body.className='act-body kind-'+ex.kind+(ex.mode?' mode-'+ex.mode:'');const w=OM.widgets[ex.kind](ex,body,{answer(){},say(){}});
     const W=innerWidth;let m=document.documentElement.scrollWidth-W;body.querySelectorAll('*').forEach(e=>{const q=e.getBoundingClientRect();if(q.width>2&&q.right-W>m)m=q.right-W;if(q.width>2&&-q.left>m)m=-q.left});if(w.destroy)w.destroy();return Math.round(m)};
   for(const a of OM.curriculum.AREAS)for(const u of OM.curriculum.worlds[a].units){if(u.kind!=='lesson'||!OM.gen[u.gen])continue;OM.store.state.profile.grade=u.g||'i4';
    for(const L of [1,3,5]){let e;try{e=OM.gen[u.gen]({unit:u,concept:u.concept,area:a,level:L,used:new Set(),prevMode:null,index:0})}catch(x){continue}
     Object.assign(e,{concept:u.concept,area:a,level:L,srcUnit:u.id});const f=OM.variety.apply(e,'feed');if(!f)continue;n++;
     const m=draw(f);if(m>2){const m0=draw(Object.assign({},f,{prompt:Object.assign({},f.prompt,{html:f.prompt.html.replace(/<span class="feed-pet"[\\s\\S]*$/,'</div>')})}));out.push([u.id,L,m,m0])}}
    await new Promise(r=>setTimeout(r,0))}return [n,out]}''')
  print(w,h,'provats',r[0],'desborden',len(r[1]),'només pel drac',[x for x in r[1] if x[3]<=2][:40]); bad.extend(x for x in r[1] if x[3] <= 2); await b.close()
async def main():
  async with async_playwright() as p: await asyncio.gather(*[run(p,*v) for v in [(393,852),(852,393),(820,1180)]])
asyncio.run(main())
print('RESULTAT:', 'OK' if not bad else f'{len(bad)} problemes')
raise SystemExit(1 if bad else 0)
