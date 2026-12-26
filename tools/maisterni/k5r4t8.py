import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,24,sys.argv[1],1);q=g.p;C=g.C
    def R(n,t=40000):g.vis(".ms-go");g.go(t);g.pr(n)
    A=lambda *a:[C('[data-p="%s"]'%x) for x in a]
    N=lambda v,i=0:(g.vis('.ms-scr [data-num]'),q.locator('.ms-scr [data-num]').nth(i).fill(str(v)))
    A("ever","step");N(40);R(1);A("bounce");R(1);g.shot("Na");g.next()
    sc=q.locator('.ms-body .ms-body')
    q.locator('[data-opt=key]').nth(0).select_option("r");q.locator('[data-opt=key]').nth(1).select_option("l")
    q.locator('[data-p=step]').nth(0).click();q.locator('[data-p=step]').nth(1).click();N(30,0);N(30,1)
    def drive():
        g.vis(".ms-go");q.click(".ms-go");q.wait_for_selector(".sk-kb")
        for k in ["r"]*9+["l"]*16:
            if not q.query_selector(".sk-kb"):break
            try:q.locator('.sk-kb [data-k=%s]'%k).dispatch_event("pointerdown");q.locator('.sk-kb [data-k=%s]'%k).dispatch_event("pointerup")
            except Exception:break
            q.wait_for_timeout(110)
        g.shot("Nb");g.busy();g.pr(2)
    drive();N(-30,1);drive();g.next()
    R(3);A("flag");R(3);N(5);R(3);N(90,2) if q.locator('.ms-scr [data-num]').count()>2 else None;R(3);q.locator('[data-opt=lap]').select_option(">");R(3);g.shot("Nc");g.next()
    C('[data-g=m14]');C('[data-g=c2]');q.fill('[data-f=w]',"Сир врятовано!");g.shot("Nd")
    for _ in range(4):
        g.vis(".ms-go");q.click(".ms-go");q.wait_for_selector(".sk-kb")
        q.evaluate("""()=>{const go=(k,t)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true}));let last='';window.__b=setInterval(()=>{const S=MISSION._.sc,T=document.querySelectorAll('.sk [data-s]');const x=n=>{const e=document.querySelector('.sk [data-s='+n+']');return e?+e.getAttribute('transform').match(/\\(([-\\d.]+)/)[1]:null};const m=x('m'),c=x('ch');if(c==null)return;const k=c>m?'ArrowRight':'ArrowLeft';if(k!==last){last&&go(last,'keyup');go(k,'keydown');last=k}},30)}""")
        q.wait_for_timeout(1500);g.shot("Ne");g.busy(70000);q.evaluate("clearInterval(window.__b)");g.pr(4)
        if q.query_selector(".ms-next"):break
    g.end("N")
