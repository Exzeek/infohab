import sys,importlib.util
sys.argv=[sys.argv[0],sys.argv[1]]
sp=importlib.util.spec_from_file_location("rt","tools/ryukzak_test.py");m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
from playwright.sync_api import sync_playwright
P=lambda pg:[m.px(pg,"#cPaint",*q)[:4] for q in [(.28,.5),(.72,.5),(.5,.2),(.06,.08)]]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);print("ver",b.version)
    for rm in (None,"reduce"):
        t=m.T(b);pg=m.barv_blank(t)
        if rm: pg.emulate_media(reduced_motion=rm);pg.reload();pg.wait_for_timeout(2500);pg.click("#mBlank");pg.wait_for_timeout(1200)
        pg.evaluate("""()=>{const x=document.querySelector('#cPaint').getContext('2d');window.LOG=[];for(const f of['clearRect','putImageData','drawImage']){const o=x[f];x[f]=function(...a){const q=()=>[...this.getImageData(Math.round(1440*.28),540,1,1).data].join();const n=LOG.length;o.apply(this,a);LOG.push(f+' '+a.filter(v=>typeof v==='number').map(Math.round).join(',')+' gco='+this.globalCompositeOperation+' → '+q())}}}""")
        for fx,fy,r in ((.28,.5,.13),(.72,.5,.13),(.5,.2,.09)): m.ring(pg,"line",fx,fy,r)
        pg.wait_for_timeout(800)
        for fx,fy,c in ((.28,.5,m.RED),(.72,.5,m.YEL),(.5,.2,m.GRN)):
            m.fill(pg,fx,fy,c);print("DBG",rm,(fx,fy),P(pg))
        L=pg.evaluate("LOG");print("DBG log",len(L));[print("DBG  ",x) for i,x in enumerate(L) if i<3 or x.split("→")[1]!=L[i-1].split("→")[1]]
        t.close()
    b.close()
