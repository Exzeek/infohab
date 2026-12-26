import sys;sys.path.insert(0,"/home/claude/w")
from sc7 import *
with sync_playwright() as p:
    g=S7(p,52,sys.argv[1],2);q=g.p;C=g.C;A,N,T,O,R=g.A,g.N,g.T,g.O,g.R
    R(1);g.rm(1);A("setv");n=q.locator('.ms-scr li[data-k]').count()-1;g.sel(n);q.locator('.ms-scr li[data-k].on > .ms-row [aria-label="Вище"]').click();q.locator('.ms-scr li[data-k].on [data-num]').first.fill("0");R(1)
    g.sel(2);A("edge");g.shot("52a");R(1);
    k=[i for i in range(q.locator('.ms-scr li[data-k]').count()) if "те саме" in q.locator('.ms-scr li[data-k]').nth(i).inner_text()][-1]
    g.sel(k);q.locator('.ms-scr li[data-k].on > .ms-row [aria-label="Прибрати"]').click();g.sel(k-2);A("rnd");R(1)
    R(1);g.sel(2);A("ifvl","lose");q.locator('.ms-scr [data-num]').last.fill("1");R(1);g.next()
    R(2);A("uvl","chv");N(1,1);N(-1,2);R(2);A("wait");N(1,3);R(2);g.sel(2);g.out();A("say");g.shot("52b");R(2);g.next()
    R(3);O("dry");g.shot("52c");R(3);N(2);R(3);N(1,3);R(3);N(60,1);R(3);g.next()
    for a in ["bggym","h🚀","i💎","two","gold"]:C('[data-g="%s"]'%a)
    for _ in range(5):
        g.bot(4,shot="52d")
        if q.query_selector(".ms-next"):break
    g.end("52")
