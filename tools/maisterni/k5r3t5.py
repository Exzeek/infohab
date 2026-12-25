import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,16,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    m=lambda c:C('[data-m="%s"]'%c)
    g.shot("Ga");C("[data-e=a]");g.shot("Gb");C('[data-o="порося"]');g.pr(1);C("[data-e=a]");C('[data-o="поразка"]');g.pr(1);C("[data-e=b]");C('[data-o="грали, а"]');C("[data-e=c]");C("[data-a=di]");g.pr(1);C("[data-e=d]");q.fill("[data-f=fx]","стадіоні");C("[data-a=fx]");g.pr(1);R(1);C("[data-e=e]");q.fill("[data-f=fx]","школі");C("[data-a=fx]");R(1);g.shot("Gc");g.next()
    q.fill("[data-f=f]","5-А");q.fill("[data-f=r]","5-Б");g.shot("Gd");R(2);q.fill("[data-f=f]","рис");q.fill("[data-f=r]","суп");R(2);g.shot("Ge");C("[data-a=wh]");R(2);g.next()
    q.fill("[data-f=c]","25");g.shot("Gf");R(3);q.fill("[data-f=p]","1-4");q.select_option("[data-f=o]","v");R(3);g.shot("Gg");q.fill("[data-f=c]","3");q.fill("[data-f=p]","6");R(3);q.select_option("[data-f=o]","h");R(3);g.next()
    R(4);C("[data-b=h]");q.select_option("[data-m=fs]","28");m("al-c");C("[data-b=p]");m("clr");C("[data-b=a]");m("shift");C("[data-b=c]");m("num");q.fill("[data-f=sg]","Юний редактор");g.shot("Gh");R(4);g.end("G")
