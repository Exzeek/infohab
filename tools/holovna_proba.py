import sys,json
from playwright.sync_api import sync_playwright
J=sys.argv[1];bad=[]
DEV={"pk":(1366,768,"light",0,"chromium"),"pkt":(1536,864,"dark",0,"chromium"),"monitor":(1920,1080,"light",0,"chromium"),"tel":(390,844,"light",1,"chromium"),"tel360":(360,640,"dark",1,"chromium"),
 "plan":(768,1024,"light",1,"chromium"),"plan2":(1024,768,"light",1,"chromium"),"iphone":(390,844,"light",1,"webkit"),"ipad":(820,1180,"light",1,"webkit"),"ff":(1366,768,"light",0,"firefox")}
if J not in DEV: sys.exit(0)
def ck(n,ok,x=""):
    print("HOL","OK " if ok else "BAD",J,n,x,flush=True)
    if not ok: bad.append(n)
w,h,cs,t,eng=DEV[J];pc=w>720
with sync_playwright() as p:
    b=getattr(p,eng).launch()
    kw=dict(viewport={"width":w,"height":h},color_scheme=cs,has_touch=bool(t),service_workers="block",locale="uk-UA",timezone_id="Europe/Kyiv")
    if t: kw["is_mobile"]=True
    g=b.new_context(**kw).new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)))
    g.goto("http://localhost:8765/",wait_until="load");g.wait_for_timeout(2500)
    B="(s)=>{const e=document.querySelector(s);if(!e||!e.offsetWidth)return null;const r=e.getBoundingClientRect();return{x:r.left,y:r.top+scrollY,w:r.width,h:r.height}}"
    box=lambda s:g.evaluate(B,s)
    ov=lambda:g.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    ck("не ширше за екран",ov()<=0,ov())
    ck("сніг за текстом",g.evaluate("(()=>{const s=document.getElementById('xmSnow'),z=getComputedStyle(s).zIndex;return z=='-1'||z=='0'&&document.body.firstElementChild===s&&getComputedStyle(document.querySelector('.wrap')).position=='relative'})()"))
    d=box(".doors")
    if w>=1024 and h>=768 and not t: ck("обидва входи без прокрутки",d["y"]+d["h"]<=h,round(d["y"]+d["h"]))
    n,v,x,c=box("#nov"),box("#nov .nvv"),box("#nov .nvt"),box("#nov .nvc")
    if pc:
        ck("відео більше половини блоку",v["w"]/n["w"]>.5,round(v["w"]/n["w"],2));ck("стрілки під текстом",c["y"]>=x["y"]+x["h"]-1 and c["x"]>=v["x"]+v["w"])
        hs=[]
        for i in range(6):
            g.evaluate("i=>document.querySelectorAll('#nvD button')[i].click()",i);g.wait_for_timeout(100);hs.append(round(box("#nov")["h"]))
        ck("блок не стрибає",max(hs)-min(hs)<=1,hs)
    g.evaluate("document.querySelector('#nov').scrollIntoView({block:'center'})");g.click("#nvD button >> nth=1");g.wait_for_timeout(2500)
    q=g.evaluate("(()=>{const v=document.querySelector('#nov video');return[v.currentTime,v.error&&v.error.code,v.getAttribute('src')]})()");ck("відео грає (без кодека в хмарі — код 4)",q[0]>0 or q[1]==4,q)
    a=g.inner_text("#nvN");g.click("#nvX");ck("стрілка гортає",g.inner_text("#nvN")!=a)
    g.screenshot(path=f"/tmp/shots/{J}-h1.jpg",type="jpeg",quality=70)
    du=g.evaluate("(()=>{const N=[...document.querySelectorAll('#nvL .nvi>a')].map(a=>a.getAttribute('href'));const V=[...document.querySelectorAll('#demo .dmc')].filter(c=>c.offsetWidth);return[V.length,V.filter(c=>N.includes(c.getAttribute('href'))).length]})()")
    ck("демо без повторів" if pc else "демо на телефоні як було",du==[8,0] if pc else du[0]==3,du)
    if pc:
        o=g.evaluate("[...document.querySelectorAll('.ov .ovc')].map(e=>Math.round(e.offsetHeight))");ck("картки класів рівні",len(o)==12 and max(o)-min(o)<=1,o[:1]+[len(o)])
        cl=g.evaluate("[...document.querySelectorAll('.ov .ovc *')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!='inline'&&!e.closest('svg')).map(e=>e.className+':'+e.textContent.slice(0,30))");ck("текст у картках не обрізаний",not cl,cl[:4])
        g.evaluate("document.querySelector('.ov').scrollIntoView()");g.wait_for_timeout(300);g.screenshot(path=f"/tmp/shots/{J}-h2.jpg",type="jpeg",quality=70)
        g.click(".ov .ovc:nth-child(4) button:nth-child(2)");g.wait_for_timeout(300);ck("«Усі» відкриває клас",g.evaluate("location.hash")=="#k5",g.evaluate("location.hash"))
        g.evaluate("st.k='all';location.hash='';render()")
    g.evaluate("setMode('t')");g.wait_for_timeout(500);g.evaluate("scrollTo(0,0)");g.wait_for_timeout(200)
    T,n=box("#tpan"),box("#nov");ck("вчитель: інструменти над новинками",T["y"]+T["h"]<n["y"],[round(T["y"]),round(n["y"])]);ck("вчитель: не ширше за екран",ov()<=0,ov())
    g.screenshot(path=f"/tmp/shots/{J}-h3.jpg",type="jpeg",quality=70)
    g.evaluate("setMode('s')");g.wait_for_timeout(300);ck("назад до учня: інструменти сховані",box("#tpan") is None and box(".doors") is not None)
    ck("без помилок",not er,er[:3]);b.close()
sys.exit(1 if bad else 0)
