import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,31,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    def S(f,v):g.vis('[data-f=%s]'%f);q.select_option('[data-f=%s]'%f,v)
    g.shot("31a");R(1);C('.ms-po button >> nth=0');R(1)
    G_=["Горщик","Насінина","Стебло","Листочки","Підпис"]
    for i,k in enumerate(G_):
        for _ in range(6):
            L=[x.split(". ")[1] for x in q.locator('.pz-l li > span:first-child').all_inner_texts()];j=L.index(k)
            if j==i:break
            C('.pz-l li:nth-child(%d) [data-u]'%(j+1))
        if i==1:R(1)
    g.shot("31b");g.vis(".ms-go");q.click(".ms-go");q.wait_for_timeout(700);g.shot("31c");g.busy();g.pr(1);g.next()
    R(2);S("s0","after");S("s1","after");R(2);q.fill('[data-f=d2]',"1,5");R(2);S("s2","after");g.shot("31d");R(2);g.next()
    R(3);S("t0","push");C('[data-a=all]');R(3);C('[data-a=snd]');R(3);q.fill('[data-f=au]',"2");R(3);q.fill('[data-f=au]',"8");g.shot("31e");R(3);g.next()
    C('[data-a=hmara]');C('[data-a=sonce]');C('[data-a=zhuk]');R(4);C('[data-a=t]');C('[data-t=ed]');q.fill('[data-f=ed]',"Бульбик знайшов сонце");C('[data-v=ok]')
    for i in range(4):S("e%d"%i,"spin")
    g.shot("31f");R(4);S("e0","fly");S("e1","zoom");S("e3","fade");S("e2","fly");R(4);g.shot("31g");g.end("31")
