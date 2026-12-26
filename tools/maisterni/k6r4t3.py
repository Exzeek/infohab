import sys;sys.path.insert(0,"/home/claude/w")
from sc6 import *
with sync_playwright() as p:
    g=S6(p,47,sys.argv[1]);q=g.p;C=g.C;A,N,T,O,R=g.A,g.N,g.T,g.O,g.R
    R(1);g.sel(1);A("chv");N(1,2);R(1);g.sel(1);g.out();A("setv");N(0,3);R(1);
    for _ in range(1):g.sel(5);q.locator('.ms-scr li[data-k]').nth(5).locator('> .ms-row [aria-label="Вище"]').click()
    A("sayv");g.shot("47a");R(1);g.next()
    g.sel(2);A("chv");N(-3,3);R(2);g.rm(2);A("uvl","cell","water","chv");N(3,1);N(-3,3);R(2);g.sel(2);g.out();A("sayv");R(2);g.shot("47b");g.next()
    R(3);g.rm(2);g.sel(1);g.out();A("setv");g.shot("47c")
    k=q.locator('.ms-scr li[data-k]').count()
    for i in range(k):
        t=q.locator('.ms-scr li[data-k]').nth(i).inner_text()
        if t.strip().startswith("задати"):
            for _ in range(2):
                g.sel(i) if _==0 else None;q.locator('.ms-scr li[data-k].on > .ms-row [aria-label="Вище"]').click()
            break
    q.locator('.ms-scr li[data-k].on [data-num]').first.fill("0");R(3)
    R(3);g.rm(1);A('setv');q.wait_for_timeout(100);n=q.locator('.ms-scr > li[data-k]').count();q.locator('.ms-scr > li[data-k]').nth(n-1).locator('> .ms-row .ms-bt').click(position={'x':8,'y':6});q.wait_for_timeout(80)
    for _ in range(3):
        try:q.locator('.ms-scr li[data-k].on > .ms-row [aria-label="Вище"]').click(timeout=800)
        except Exception:break
    q.locator('.ms-scr li[data-k].on [data-num]').first.fill("0");R(3)
    N(-1,3);R(3);g.next()
    q.fill('[data-f=n]','врожай')
    def P_(k,b,v):
        w=q.locator('.ms-body:has(> .ms-bank)').nth(k);w.locator('[data-p=%s]'%b).click();w.locator('[data-num]').last.fill(str(v))
    P_(0,"setv",0);P_(1,"chv",5);P_(2,"chv",5);R(4);q.locator('.ms-body:has(> .ms-bank)').nth(2).locator('[data-num]').last.fill("-5");g.shot("47d")
    g.vis(".ms-go");q.click(".ms-go");
    for i in range(130):
        if not q.query_selector('.ms-busy'):break
        q.evaluate("()=>{const e=document.querySelector('.sk [data-g=c]');if(e&&parseFloat(e.style.top)>18)e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))}");q.wait_for_timeout(120)
        if i==20:g.shot("47e")
    g.busy(40000);g.pr(4);g.end("47")
