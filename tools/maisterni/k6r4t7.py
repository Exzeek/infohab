import sys;sys.path.insert(0,"/home/claude/w")
from sc7 import *
with sync_playwright() as p:
    g=S7(p,51,sys.argv[1],1);q=g.p;C=g.C;A,N,T,O=g.A,g.N,g.T,g.O
    g.bot(1,hold="ArrowRight");g.sel(1);A("ifk","chx");O("l",1);N(-10,1);g.bot(1);g.sel(1);A("edge");g.bot(1,shot="51a");g.next()
    g.sel(1);A("ift","chv");N(1,2);g.bot(2);A("rnd");g.bot(2);g.sel(1);g.out();A("setv");n=q.locator(".ms-scr li[data-k]").count()-1;g.sel(n);q.locator('.ms-scr li[data-k].on > .ms-row [aria-label="Вище"]').click();q.locator('.ms-scr li[data-k].on [data-num]').first.fill("0");g.shot("51b");g.bot(2);g.next()
    k=q.locator('.ms-scr li[data-k]').count()-1
    g.sel(k);A("chv","home");q.locator('.ms-scr [data-num]').last.fill("-1");q.locator('.ms-scr [data-opt]').last.select_option("життя");q.wait_for_timeout(650)
    g.bot(3,bad=1,shot="51c");g.sel(3);A("ifvg","win");q.locator('.ms-scr [data-num]').last.fill("4");q.wait_for_timeout(650);g.sel(3);A("ifvl","lose");q.locator('.ms-scr [data-num]').last.fill("1");q.locator('.ms-scr [data-opt]').last.select_option("життя");q.wait_for_timeout(300)
    for _ in range(4):
        g.bot(3)
        if q.query_selector(".ms-next"):break
    g.next();C('[data-g="h🤖"]');C('[data-g="i⭐"]');C('[data-g="e👻"]')
    for _ in range(4):
        g.bot(4,shot="51d")
        if q.query_selector(".ms-next"):break
    g.end("51")
