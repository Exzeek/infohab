import asyncio,sys,glob
from playwright.async_api import async_playwright
B='https://urokinfo.com.ua';R='seredovyshcha/'
P=sorted(f.split('/')[-2] for f in glob.glob(R+'*/index.html') if 'kit.js' in open(f).read())
async def one(b,sem,w,h,u):
  async with sem:
    c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if w<700 else 1,has_touch=w<1000,is_mobile=w<1000,service_workers='block',locale='uk-UA')
    g=await c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:80]))
    try:
      await g.goto(f'{B}/seredovyshcha/{u}/?set=',wait_until='domcontentloaded',timeout=60000);await g.wait_for_timeout(2500)
      await g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelectorAll('.tour,.bt-ov').forEach(x=>x.remove())")
      await g.screenshot(path=f'out/{w}_{u}.png')
      r=await g.evaluate("()=>{const r=document.querySelector('#kSkrB').getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [Math.round(r.left),Math.round(r.right),e&&(e.id||e.className)]}")
      if w<1000: await g.touchscreen.tap((r[0]+r[1])/2,await g.evaluate("(()=>{const r=document.querySelector('#kSkrB').getBoundingClientRect();return r.y+r.height/2})()"))
      else: await g.click('#kSkrB')
      await g.wait_for_timeout(1500)
      d=await g.evaluate("()=>{const d=[...document.querySelectorAll('.skr-dlg,dialog[open]')].find(x=>x.getBoundingClientRect().height>50);if(!d)return null;const r=d.getBoundingClientRect();return [Math.round(r.left),Math.round(r.right),d.innerText.slice(0,40).replace(/\\n/g,' ')]}")
      await g.screenshot(path=f'out/{w}_{u}_bag.png')
      print(w,u,r,d,er[:2],flush=True)
      if not(r[0]>=0 and r[1]<=w and r[2]=='kSkrB' and d and 'рюкзак' in d[2]) or er:BAD.append((w,u))
    except Exception as e:print(w,u,'ERR',str(e)[:160],flush=True);BAD.append((w,u))
    await c.close()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--headless=new'])
    s=asyncio.Semaphore(4)
    J=[(360,654,u) for u in P]+[(w,h,u) for w,h in((393,760),(320,568),(740,360),(800,1100),(1366,768)) for u in('multstudiia','roboarena','fotolab')]
    await asyncio.gather(*[one(b,s,*j) for j in J])
BAD=[]
import os;os.makedirs('out',exist_ok=True)
asyncio.run(main())
print('ПРОБЛЕМ',len(BAD),BAD);sys.exit(bool(BAD))
