from playwright.sync_api import sync_playwright
B="https://urokinfo.com.ua/"
P={"prostir-3d/":"()=>!!window.P3&&!!window.P3Hlyna&&!!document.querySelector('#bTask')","barvynka/":"()=>!!(window.BVCore&&BVCore.heroMesh)","seredovyshcha/multstudiia/":"()=>{if(!window.__MS)return false;__MS.addActor('cat');return typeof __MS.q==='number'}","fririder/":"()=>!!document.querySelector('canvas')","rybalka/":"()=>!!window.__ryb&&document.querySelectorAll('.mode button').length===2","kosmos/":"()=>!!document.querySelector('canvas')","skrynia/":"()=>!!window.SKR"}
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    for nm,vp,mob in(("pk",{"width":1280,"height":800},False),("tel",{"width":390,"height":844},True)):
        c=b.new_context(viewport=vp,has_touch=mob,is_mobile=mob)
        for u,js in P.items():
            pg=c.new_page();e=[];bad=[];pg.on("pageerror",lambda x:e.append(str(x)[:160]));pg.on("response",lambda r:bad.append((r.status,r.url)) if r.status>=400 and "urokinfo" in r.url else None)
            try:
                pg.goto(B+u,wait_until="load",timeout=45000);pg.wait_for_timeout(5000);ok=pg.evaluate(js);pg.wait_for_timeout(1500);pg.screenshot(path=f"/tmp/sh/z-{nm}-{u.strip('/').split('/')[-1]}.jpg",type="jpeg",quality=70)
            except Exception as x: ok="ПОМИЛКА "+str(x)[:120]
            print("✅" if ok is True and not e and not bad else "❌",nm,u,ok,e[:2],bad[:3]);pg.close()
        c.close()
    b.close()
