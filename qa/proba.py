import os
from playwright.sync_api import sync_playwright
B="http://localhost:8766/x/y/z/"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);c=b.new_context(viewport={"width":1200,"height":800});pg=c.new_page();errs=[];bad=[]
    pg.on("pageerror",lambda e:errs.append(str(e)[:200]));pg.on("response",lambda r:bad.append((r.status,r.url)) if r.status>=400 and "localhost" in r.url else None)
    pg.goto(B+"pv.html");pg.wait_for_timeout(2500);print(pg.inner_text("#st"));pg.screenshot(path="/tmp/sh/pv.png")
    L=pg.evaluate("()=>[...document.querySelectorAll('main a')].map(a=>a.href)");print(L)
    for u in L:
        bad.clear();errs.clear();pg.goto(u+("?q=0" if "mult" in u else ""));pg.wait_for_timeout(5000);n=u.rstrip("/").split("/")[-1]
        print(n,pg.title(),"404:",bad[:6],"errs:",errs[:3]);pg.screenshot(path=f"/tmp/sh/pv-{n}.png")
        if n=="multstudiia":print("MS",pg.evaluate("()=>!!window.__MS&&!!window.BVCore"))
        if n=="prostir-3d":print("P3",pg.evaluate("()=>!!window.P3&&!!window.P3Hlyna&&!!window.BVCore"))
    b.close()
