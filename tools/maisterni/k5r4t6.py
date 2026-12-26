import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,22,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    A=lambda *a:[C('[data-p="%s"]'%x) for x in a]
    N=lambda v,i=0:(g.vis('[data-num]'),q.locator('[data-num]').nth(i).fill(str(v)))
    cat=lambda c:C('[data-cat=%s]'%c)
    R(1);C('[data-x=vi]');g.pr(1);C('[data-x=pe]');g.shot("La");cat("ctl");A("repeat");cat("pen");A("down");cat("mot");A("step");R(1);cat("pen");A("up");cat("mot");A("step");N(6,0);N(30,1);N(20,2);R(1);g.shot("Lb");g.next()
    A("down","repeat","step","turnr");N(4,0);N(100,1);N(80,2);R(2);g.shot("Lc");N(90,2);R(2);g.next()
    C('.ms-po button >> nth=1');R(3);g.shot("Ld");N(120,2);R(3);g.next()
    A("down","repeat","step","turnr");N(6,0);N(60,1);N(60,2);R(4);g.shot("Le");A("down","repeat","step","turnr");N(8,0);N(70,1);N(45,2);R(4);g.next()
    A("down","repeat","step","turnr");R(5);N(8,0);N(45,2);A("repeat","step","turnr");N(5,3);N(60,4);N(72,5);R(5);C('.ms-out');A("col");q.locator('.ms-scr [data-opt=col]').first.select_option("c");R(5);C('.ms-kids [data-k] .ms-row');A("col") if False else None;q.locator('.ms-kids .ms-kids > li .ms-bt').last.click(position={"x":4,"y":8});A("col");q.locator('.ms-scr [data-opt=col]').first.select_option("g");R(5);g.shot("Lf")
    print(g.info());g.end("L")
