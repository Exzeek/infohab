import sys,json
from playwright.sync_api import sync_playwright
import re as _r
IDS={int(a):b for a,b in _r.findall(r'(\d+):\("(\w+)",\[',open("/home/claude/w/wire.py").read())}
SCR={"nout":(1366,768,0),"dark":(1366,768,0),"plan":(820,1180,1),"tel":(390,844,1),"mal":(360,654,1),"m412":(412,892,1)}
PRE="""e=>{if(!(innerWidth<=860||innerHeight<=500)||!e.closest('.ms-r')||e.closest('.ms-act'))return;const st=e.closest('.ms-strip');if(st){const r=e.getBoundingClientRect(),q=st.getBoundingClientRect();if(r.left<q.left)st.scrollLeft-=q.left-r.left+4;else if(r.right>q.right)st.scrollLeft+=Math.min(r.right-q.right+4,r.left-q.left-4)}
 const land=innerHeight<=500&&innerWidth>=560,l=document.querySelector('.ms-l').getBoundingClientRect(),t=land?0:Math.max(0,l.bottom),b=Math.min(innerHeight,...[...document.querySelectorAll('.ms-bank,.ms-act')].filter(n=>!n.contains(e)&&n.offsetParent&&getComputedStyle(n).position==='sticky').map(n=>n.getBoundingClientRect().top)),r=e.getBoundingClientRect();if(r.top<t||r.bottom>b)scrollBy(0,r.height>b-t?r.top-t-4:(r.top+r.bottom)/2-(t+b)/2)}"""
from playwright.sync_api import Locator as _L,Page as _P
def _pre(l):
    try:l.evaluate(PRE,timeout=4000)
    except Exception:pass
def _w(n):
    f=getattr(_L,n)
    def g(s,*a,**k):_pre(s.first if n!="fill" else s);return f(s,*a,**k)
    setattr(_L,n,g)
for _n in("click","tap","fill"):_w(_n)
def _wp(n):
    f=getattr(_P,n)
    def g(s,sel,*a,**k):_pre(s.locator(sel).first);return f(s,sel,*a,**k)
    setattr(_P,n,g)
for _n in("click","tap","fill"):_wp(_n)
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
        if e.evaluate("e=>{const t=e.closest('.ms-strip');if(!t||getComputedStyle(t).display==='contents')return 0;const r=e.getBoundingClientRect(),q=t.getBoundingClientRect();if(r.left<q.left)t.scrollLeft-=q.left-r.left+4;else if(r.right>q.right)t.scrollLeft+=Math.min(r.right-q.right+4,r.left-q.left-4);return 0}"):return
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
    # де блок .on: [ключ контейнера, місце серед сусідів]
    def _at(s):return s.p.evaluate("()=>{const l=document.querySelector('.ms-scr li[data-k].on');if(!l)return null;return [l.parentNode.dataset.o||'0',[...l.parentNode.children].filter(x=>x.dataset.k).indexOf(l)]}")
    def up(s):
        """↑ на вибраному блоці: на комп'ютері перестрибує цикл, на телефоні проходить крізь нього"""
        a=s._at()
        for _ in range(16):
            s.p.locator('.ms-scr li[data-k].on > .ms-row [aria-label="Вище"]').click();s.p.wait_for_timeout(60);b=s._at()
            if b==[a[0],a[1]-1] or b==a:return
    def first(s,t):
        """вибрати останній блок з текстом t і підняти під «коли …»"""
        q=s.p;j=q.evaluate("t=>{const a=[...document.querySelectorAll('.ms-scr li[data-k]')];return a.map((e,i)=>[e.querySelector(':scope>.ms-row .ms-bt').innerText.trim().startsWith(t),i]).filter(x=>x[0]).pop()[1]}",t)
        if not q.locator('.ms-scr li[data-k]').nth(j).evaluate("e=>e.classList.contains('on')"):q.locator('.ms-scr li[data-k]').nth(j).locator('> .ms-row .ms-bt').click(position={"x":8,"y":6});q.wait_for_timeout(80)
        for _ in range(16):
            if s._at()==['0',1]:return
            q.locator('.ms-scr li[data-k].on > .ms-row [aria-label="Вище"]').click();q.wait_for_timeout(60)
    def off(s):
        """зняти вибір: далі блок лягає в кінець"""
        l=s.p.locator('.ms-scr li[data-k].on > .ms-row .ms-bt')
        if l.count():l.click(position={"x":8,"y":6});s.p.wait_for_timeout(80)
    def row(s,i,n):
        """кнопка n («Прибрати», «Нижче»…) i-го рядка; на телефоні спершу вибрати рядок"""
        l=s.p.locator('.ms-scr li[data-k]').nth(i);b=l.locator('> .ms-row [aria-label="%s"]'%n)
        if not b.count():l.locator('> .ms-row .ms-bt').click(position={"x":8,"y":6});s.p.wait_for_timeout(80)
        b.click();s.p.wait_for_timeout(60)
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
