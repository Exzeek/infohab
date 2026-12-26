import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,33,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    R(1);g.shot("33a");C('[data-k=pie]');R(1);C('[data-k=col]');R(1);C('[data-k=line]');g.shot("33b");R(1);C('[data-k=line]');R(1);C('[data-k=col]');R(1);g.next()
    g.shot("33c");R(2);q.fill('[data-f=mn]','0');R(2);q.select_option('[data-f=un]','1');R(2);q.select_option('[data-f=tt]','1');g.shot("33d");R(2);g.next()
    R(3);[q.fill('[data-f=v%d]'%i,v) for i,v in enumerate(["300","500","20","400"])];R(3);q.fill('[data-f=v2]','200');R(3);q.fill('[data-f=t]','1400');g.shot("33e");R(3);g.next()
    R(4);W=["Замочити","Посіяти","Поливати","Зібрати","Залишити"]
    for i,w in enumerate(W):
        L=q.locator('.dg-n').all_inner_texts();j=[w in x for x in L].index(True)
        if j!=i:C('.dg-n[data-i="%d"]'%i);C('.dg-n[data-i="%d"]'%j)
    g.shot("33f");R(4);R(4);[q.fill('[data-f=c%d]'%i,v) for i,v in enumerate(["Море гріється","Пара летить","Хмара росте","Дощ падає"])];g.shot("33g");R(4);g.end("33")
