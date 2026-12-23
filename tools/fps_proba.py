from playwright.sync_api import sync_playwright
F="()=>new Promise(r=>{const a=[];let l=performance.now();const f=t=>{const n=performance.now();a.push(n-l);l=n;a.length<70?requestAnimationFrame(f):r(Math.round(a.slice(10).reduce((x,y)=>x+y,0)/60*10)/10)};requestAnimationFrame(f)})"
V={"як є":"1","без снігу":"document.getElementById('xmSnow').style.display='none'"}
with sync_playwright() as p:
    b=p.webkit.launch()
    for rd in (1,2):
        for n,js in V.items():
            c=b.new_context(viewport={"width":820,"height":1180},has_touch=True,is_mobile=True,service_workers="block",timezone_id="Europe/Kyiv");g=c.new_page();g.goto("http://localhost:8765/",wait_until="load");g.wait_for_function("window.SNIH&&document.querySelector('.snC')");g.evaluate("()=>{"+js+"}");g.wait_for_timeout(1500)
            print("FPS",rd,n,g.evaluate(F),"мс, сніговик",g.evaluate("SNIH.state().st+' '+SNIH.state().run"),flush=True);c.close()
