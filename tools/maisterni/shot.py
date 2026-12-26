import sys,json
from playwright.sync_api import sync_playwright
import re as _r
IDS={int(a):b for a,b in _r.findall(r'(\d+):\("(\w+)",\[',open("/home/claude/w/wire.py").read())}
SCR={"nout":(1366,768,0),"dark":(1366,768,0),"plan":(820,1180,1),"tel":(390,844,1),"mal":(360,654,1),"m412":(412,892,1)}
class G:
    def __init__(s,p,k,scr="nout",fast=4):
        W,H,T=SCR[scr];s.scr=scr
        s.b=p.chromium.launch(executable_path="/tmp/chromium",args=["--no-sandbox","--headless=shell","--disable-gpu"])
        c=s.b.new_context(viewport={"width":W,"height":H},has_touch=bool(T),color_scheme="dark" if scr=="dark" else "light");s.p=c.new_page();s.p.set_default_timeout(5000);s.err=[]
        c.route("**/*",lambda r:r.continue_() if "localhost" in r.request.url else r.abort())
        # учень, який уже проходив стару версію уроку: старі ключі лежать у браузері
        if T:c.add_init_script("""try{const k=%r;if(!localStorage.getItem('env-les-'+k)){const d={};for(let i=1;i<15;i++){d['v'+i]=1;d['m'+i]=1}localStorage.setItem('env-les-'+k,JSON.stringify({done:d,t:Date.now()-864e5*3,n:24,g:11}));localStorage.setItem('ui-hist','[]')}}catch(e){}"""%IDS[k])
        s.p.on("pageerror",lambda e:s.err.append(str(e)[:300]))
        s.p.goto("http://localhost:8765/a/%s/index.html"%IDS[k],wait_until="domcontentloaded");s.p.wait_for_timeout(900)
        s.p.evaluate("k=>{window.MAIST&&(MAIST.k=k)}",fast);s.p.click('nav.tabs button[data-t="mission"]');s.p.wait_for_timeout(500)
    def shot(s,n,full=False):s.p.screenshot(path="/home/claude/w/%s-%s.png"%(n,s.scr),full_page=full)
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
          else{const ac=document.querySelector('.ms-act'),bt=ac&&!ac.contains(e)&&getComputedStyle(ac).position=='sticky'?Math.min(innerHeight-70,ac.getBoundingClientRect().top):innerHeight-70;if(r.top<top)scrollBy(0,r.top-top-30);else if(r.bottom>bt)scrollBy(0,r.bottom-bt+20)}}""")
    def K(s,l,**k):l.tap(**k) if SCR[s.scr][2] else l.click(**k)
    def C(s,sel):s.still();s.vis(sel);s.still();s.K(s.p.locator(sel).first)
    def drag(s,sel,to):
        q=s.p;s.still();s.vis(sel);s.still();a=q.locator(sel).bounding_box();b=q.locator(to).bounding_box()
        q.mouse.move(a["x"]+a["width"]/2,a["y"]+a["height"]/2);q.mouse.down();q.mouse.move(b["x"]+b["width"]/2-20,b["y"]+b["height"]/2,steps=4);q.mouse.move(b["x"]+b["width"]/2,b["y"]+b["height"]/2,steps=2);q.mouse.up();q.wait_for_timeout(60)
    def tap(s,sel,to):
        s.vis(sel);s.still();s.K(s.p.locator(sel).first);s.K(s.p.locator(to).first,force=True);s.p.wait_for_timeout(60)
    def go(s,t=30000):
        s.p.click(".ms-go");s.p.wait_for_timeout(80);s.p.wait_for_function("!document.querySelector('.ms-busy')",timeout=t);return s.say()
    def busy(s,t=15000):s.p.wait_for_timeout(70);s.p.wait_for_function("!document.querySelector('.ms-busy')",timeout=t);s.p.wait_for_timeout(40)
    def mv(s,a,b):(s.tap if s.scr in("plan","tel","mal","m412") else s.drag)(a,b)
    def put(s,i,z):s.mv('.ms-it[data-id="%s"]'%i,'.ms-l [data-dz="%s"]'%z)
    def pr(s,k=""):s.p.wait_for_timeout(50);print(k,s.say().replace("\n"," "),("  !!! "+str(s.err)) if s.err else "")
    def end(s,k):
        print(s.info());s.next();s.busy();s.p.wait_for_timeout(300);s.shot(k+"z",True);print(s.info())
    def next(s):
        s.p.wait_for_selector(".ms-next");s.p.wait_for_timeout(650);s.still()
        r=s.p.evaluate("()=>{const n=document.querySelector('.ms-next'),r=n.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [!!e&&n.contains(e),Math.round(r.top),Math.round(r.bottom),innerHeight]}")
        if not r[0]:print("  !!! «Далі» не видно",r)
        s.p.click(".ms-next");s.p.wait_for_timeout(250)
    def info(s):
        d=s.p.evaluate("()=>{const m=__LS.S.m;return{score:m.score,err:m.errors,items:m.items.map(x=>x.code+':'+(x.done?1:0)+(x.skip?'s':'')+'/'+x.err).join(' '),w:document.documentElement.scrollWidth-innerWidth,ls:Object.keys(localStorage).filter(k=>/env-les/.test(k)).map(k=>localStorage[k]).join()}}")
        return json.dumps(d,ensure_ascii=False)+" ERR:"+str(s.err)
