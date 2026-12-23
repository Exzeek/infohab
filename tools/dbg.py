import sys; sys.argv=["x","http://localhost:8765"]; sys.path.insert(0,"tools")
import ryukzak_test as R
from playwright.sync_api import sync_playwright
def go(b, vp, contents):
    t=R.T(b,w=820,h=1180,touch=True); R.loose(t,vp); pg=R.barv_blank(t); c=pg.context.new_cdp_session(pg)
    pg.evaluate("()=>{window.__l=[];new MutationObserver(()=>__l.push([Math.round(performance.now()),document.querySelector('meta[name=viewport]').content,visualViewport.scale])).observe(document.querySelector('meta[name=viewport]'),{attributes:true});visualViewport.addEventListener('resize',()=>__l.push([Math.round(performance.now()),'resize',visualViewport.scale]))}")
    c.send("Emulation.setPageScaleFactor",{"pageScaleFactor":1.8}); pg.wait_for_timeout(2500)
    print("DBG",vp,"|",pg.evaluate("()=>JSON.stringify([visualViewport.scale,document.documentElement.className,__l])"))
    for m in contents:
        pg.evaluate("m=>{document.querySelector('meta[name=viewport]').content=m}",m); pg.wait_for_timeout(700); print("DBG  ",m,"->",pg.evaluate("visualViewport.scale"))
    t.close()
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    go(b,"width=device-width,initial-scale=1",["width=device-width,initial-scale=1,maximum-scale=1","width=device-width,initial-scale=1.01,minimum-scale=1,maximum-scale=1.01","width=821,initial-scale=1,maximum-scale=1","width=device-width"])
    b.close()
