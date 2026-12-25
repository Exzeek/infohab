"""Спільне для проходження живих майстерень «як учень». Сервер: python3 -m http.server 8765 у корені; браузер: CHROMIUM=<шлях>."""
import os
import sys,json
from playwright.sync_api import sync_playwright
IDS={1:"TxvzcRe3CvzHG8BNdVc2M2",2:"L39rrBToq3ReSEwSr593La",3:"9qjcf86eP6ssmSreEP6vrw",4:"T5ykmtB7Cb1jrj612NPwMg",5:"Wfs6EofehKzvuFArqwKDiK"}
SCR={"nout":(1366,768,0),"dark":(1366,768,0),"plan":(820,1180,1),"tel":(390,844,1),"mal":(360,654,1)}
class G:
    def __init__(s,p,k,scr="nout",fast=4):
        W,H,T=SCR[scr];s.scr=scr
        s.b=p.chromium.launch(executable_path=os.environ.get("CHROMIUM","/tmp/chromium"),args=["--no-sandbox","--headless=shell","--disable-gpu"])
        c=s.b.new_context(viewport={"width":W,"height":H},has_touch=bool(T),color_scheme="dark" if scr=="dark" else "light");s.p=c.new_page();s.p.set_default_timeout(5000);s.err=[]
        c.route("**/*",lambda r:r.continue_() if "localhost" in r.request.url else r.abort())
        s.p.on("pageerror",lambda e:s.err.append(str(e)[:300]))
        s.p.goto("http://localhost:8765/a/%s/index.html"%IDS[k],wait_until="domcontentloaded");s.p.wait_for_timeout(900)
        s.p.evaluate("k=>{window.MAIST&&(MAIST.k=k)}",fast);s.p.click('nav.tabs button[data-t="mission"]');s.p.wait_for_timeout(500)
    def shot(s,n,full=False):s.p.screenshot(path=os.path.join(os.environ.get("OUT","/tmp"),"%s-%s.png"%(n,s.scr)),full_page=full)
    def say(s):return s.p.inner_text(".ms-say")
    def still(s):
        y=None
        for _ in range(25):
            z=s.p.evaluate("scrollY")
            if z==y:break
            y=z;s.p.wait_for_timeout(90)
    def vis(s,sel):
        e=s.p.locator(sel).first;e.wait_for(state="attached",timeout=4000)
        e.evaluate("""e=>{const R=e.closest('.fy-r,.pk-b,.fy-l');if(R){const a=e.getBoundingClientRect(),b=R.getBoundingClientRect();if(a.bottom>b.bottom)R.scrollTop+=a.bottom-b.bottom+4;else if(a.top<b.top)R.scrollTop-=b.top-a.top+4}const r=e.getBoundingClientRect(),n=document.querySelector('nav.tabs').getBoundingClientRect(),L=document.querySelector('.ms-l').getBoundingClientRect(),inn=!!e.closest('.ms-l');const st=getComputedStyle(document.querySelector('nav.tabs')).position=='sticky';const top=inn?(st?n.bottom:0):innerWidth<=860?L.bottom:60;
          if(inn){if(r.top<top||r.bottom>innerHeight)scrollBy(0,document.querySelector('.ms').getBoundingClientRect().top-(st?n.height+6:8))}
          else if(r.top<top||r.bottom>innerHeight-70)scrollBy(0,r.bottom-innerHeight+90)}""")
    def C(s,sel):s.still();s.vis(sel);s.still();s.p.locator(sel).first.click()
    def drag(s,sel,to):
        q=s.p;s.still();s.vis(sel);s.still();a=q.locator(sel).bounding_box();b=q.locator(to).bounding_box()
        q.mouse.move(a["x"]+a["width"]/2,a["y"]+a["height"]/2);q.mouse.down();q.mouse.move(b["x"]+b["width"]/2-20,b["y"]+b["height"]/2,steps=4);q.mouse.move(b["x"]+b["width"]/2,b["y"]+b["height"]/2,steps=2);q.mouse.up();q.wait_for_timeout(60)
    def tap(s,sel,to):
        s.vis(sel);s.still();s.p.click(sel);s.p.locator(to).first.click(force=True);s.p.wait_for_timeout(60)
    def go(s,t=15000):
        s.p.click(".ms-go");s.p.wait_for_timeout(80);s.p.wait_for_function("!document.querySelector('.ms-busy')",timeout=t);return s.say()
    def next(s):
        s.p.wait_for_selector(".ms-next");s.p.wait_for_timeout(650);s.still()
        r=s.p.evaluate("()=>{const n=document.querySelector('.ms-next'),r=n.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [!!e&&n.contains(e),Math.round(r.top),Math.round(r.bottom),innerHeight]}")
        if not r[0]:print("  !!! «Далі» не видно",r)
        s.p.click(".ms-next");s.p.wait_for_timeout(250)
    def info(s):
        d=s.p.evaluate("()=>{const m=__LS.S.m;return{score:m.score,err:m.errors,items:m.items.map(x=>x.code+':'+(x.done?1:0)+(x.skip?'s':'')+'/'+x.err).join(' '),w:document.documentElement.scrollWidth-innerWidth,ls:Object.keys(localStorage).filter(k=>/env-les/.test(k)).map(k=>localStorage[k]).join()}}")
        return json.dumps(d,ensure_ascii=False)+" ERR:"+str(s.err)
