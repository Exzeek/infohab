import json,os
from playwright.sync_api import sync_playwright
B="https://urokinfo.com.ua"; os.makedirs("out",exist_ok=True)
P=[("golovna","/"),("k2","/a/N8nWk6s9qJxtMWec8NqHsV/"),("k3","/a/Uwp87XtSAtqkAf14gCRYmR/"),("k4","/a/6Y1an4szqVVtwZXv39sRtr/"),("riukzak","/skrynia/"),("dvobii","/infodvobii/"),("fortetsia","/fortetsia/"),("ferma","/ferma/"),("kosmos","/kosmos/"),("fririder","/fririder/")]
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=["--host-resolver-rules=MAP *.goatcounter.com ~NOTFOUND,MAP gc.zgo.at ~NOTFOUND,MAP *.firebasedatabase.app ~NOTFOUND,MAP script.google.com ~NOTFOUND,MAP api.web3forms.com ~NOTFOUND,MAP identitytoolkit.googleapis.com ~NOTFOUND,MAP securetoken.googleapis.com ~NOTFOUND","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    for lab,w,h,t in (("tel",390,844,True),("pk",1440,813,False)):
        c=b.new_context(viewport={"width":w,"height":h},has_touch=t,is_mobile=t); pg=c.new_page(); er=[]; em=[]; rs=[]
        pg.on("pageerror",lambda e:er.append(str(e)[:140])); pg.on("response",lambda r:rs.append(r))
        for n,u in P:
            for v in (1,2):
                er.clear(); rs.clear(); em=[]; cached=0
                pg.goto(B+u,wait_until="load",timeout=45000); pg.wait_for_timeout(3000)
                for r in list(rs):
                    if "urokinfo.com.ua" not in r.url or r.request.resource_type not in("document","script","stylesheet","fetch"): continue
                    if r.from_service_worker: cached+=1
                    try:
                        if r.status>=400 or (r.status==200 and len(r.body())==0): em.append((r.status,r.url))
                    except Exception: pass
                x=pg.evaluate("""()=>{const s=document.querySelector('section.uis'),m=document.querySelector('main'),k=document.querySelector('#bot');const R=e=>e&&e.getBoundingClientRect();return {txt:document.body.innerText.replace(/\\s+/g,'').length,sx:document.documentElement.scrollWidth-innerWidth,uis:s&&Math.round(R(s).top),mainB:m&&Math.round(R(m).bottom),ctl:!!navigator.serviceWorker.controller}}""")
                ok=not er and not em and x["txt"]>30 and x["sx"]<=8 and (n not in("k2","k3","k4") or x["uis"]>=x["mainB"]-2); bad+=not ok
                print("✅" if ok else "❌",lab,n,"відкриття",v,json.dumps(x),"з кешу:",cached,er[:2],em[:3],flush=True)
            pg.screenshot(path=f"out/{lab}-{n}.jpg",type="jpeg",quality=70,full_page=(n=="golovna" or n in("k2","k3","k4")))
        c.close()
    pg=b.new_page(); print("sw:",pg.request.get(B+"/sw.js").text().split('const V="')[1].split('"')[0])
    b.close()
print("погано:",bad); raise SystemExit(1 if bad else 0)
