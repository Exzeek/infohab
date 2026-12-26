import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,27,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    R(1)
    for i,v in enumerate([24,18,15,6]):
        g.vis('[data-b="%d"]'%i);g.still();b=q.locator('[data-b="%d"]'%i).bounding_box();x=b["x"]+b["width"]/2;y=b["y"]+b["height"]-2-(b["height"]-3)*v/30
        q.mouse.move(x,b["y"]+b["height"]*.7);q.mouse.down();q.mouse.move(x,y+8);q.mouse.move(x,y,steps=3);q.mouse.up()
        for _ in range(30):
            t=int(q.locator('[data-b="%d"]'%i).get_attribute("aria-valuenow"))
            if t==v:break
            C('[data-%s="%d"]'%("p" if t<v else "m",i))
    g.shot("Qa");R(1);g.next()
    K=[["24","учні","купують","булочку"],["сік","беруть","18","учнів"],["Салат,","обрали","6","учнів,"]]
    for j,k in enumerate(K):
        n=q.locator(".ig-w button").count()
        if j==0:R(2)
        for i in range(n):
            if q.locator('.ig-w [data-w="%d"]'%i).inner_text() not in k:C('.ig-w [data-w="%d"]'%i)
        if j==0:g.shot("Qb");C('.ig-w [data-w="%d"]'%(n-1));R(2);C('.ig-w [data-w="%d"]'%(n-1))
        R(2)
    g.shot("Qc");g.next()
    C('[data-k=r]');C('[data-k=b]');R(3);C('[data-k=b]');C('[data-k=g]');g.shot("Qd");R(3);[C('[data-k=%s]'%k) for k in "rgb"];R(3);C('[data-k=c]');C('[data-k=m]');C('[data-k=y]');g.shot("Qe");R(3);C('[data-k=m]');R(3);C('[data-k=m]');C('[data-k=y]');R(3);g.next()
    C('[data-o=b0]');g.pr(4);C('[data-o=t]');g.shot("Qf");C('.ig-op [data-x="1"]');g.pr(4);C('[data-o=b2]');C('.ig-op [data-x="0"]');g.pr(4);C('[data-o=b2]');C('.ig-op [data-x="1"]');g.pr(4);C('[data-o=i3]');g.shot("Qg");C('.ig-op [data-x="0"]');g.pr(4);g.shot("Qh");g.next()
    R(5)
    for i,(a,b) in enumerate([("Шоколадне","12"),("Ванільне","7"),("Лимонне","4")]):q.fill('[data-f=n%d]'%i,a);q.fill('[data-f=v%d]'%i,b)
    g.vis('[data-f=t]');q.fill('[data-f=t]','Наше улюблене морозиво');R(5);g.shot("Qi");C('[data-s=k1]');q.wait_for_timeout(100);g.shot("Qj");C('[data-s=k2]');g.shot("Qk");q.fill('[data-f=t]','Шоколадне морозиво перемогло');R(5);g.shot("Ql");g.end("Q")
