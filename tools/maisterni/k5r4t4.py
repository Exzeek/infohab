import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,20,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    A=lambda *a:[C('[data-p="%s"]'%x) for x in a]
    N=lambda v,i=0:(g.vis('[data-num]'),q.locator('[data-num]').nth(i).fill(str(v)))
    A("repeat","step");R(1);N(9,0);N(30,1);g.shot("Ja");R(1);N(8,0);R(1);g.next()
    A("repeat","next");N(6);R(2);A("wait");R(2);g.shot("Jb");g.next()
    C('.ms-po button:has-text("Один раз")');R(3);C('.ms-po button:has-text("Один раз")');R(3);g.shot("Jc");C('.ms-po button:has-text("Туди")');R(3);g.next()
    R(4);C('.ms-kids [data-k]:has([data-str=say]) .ms-row');g.shot("Jd");C('.ms-kids button[aria-label="Прибрати"]');q.locator(".ms-ins.at").count() and (q.locator(".ms-scr > li:has(.ms-kids) > .ms-row .ms-bt").click(position={"x":8,"y":6}),C(".ms-out"));A("say");q.fill('.ms-scr [data-str=say]',"Фініш!");R(4);g.next()
    A("repeat","jump");C('.ms-out');A("repeat","next","wait");R(5);g.shot("Je");g.end("J")
