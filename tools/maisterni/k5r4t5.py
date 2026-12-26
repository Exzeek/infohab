import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,21,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    A=lambda *a:[C('[data-p="%s"]'%x) for x in a]
    N=lambda v,i=0:(g.vis('[data-num]'),q.locator('[data-num]').nth(i).fill(str(v)))
    C('[data-o=К4]');C('[data-o=Г1]');R(1);C('[data-e="1"]');C('[data-o=П1]');C('[data-o=Х1]');C('[data-o=Л1]');g.shot("Ka");R(1);g.next()
    g.shot("Kb");R(2);C('[data-a=del0]');C('[data-a=addd]');C('[data-a=dup0]');C('[data-a=addr]');R(2);C('[data-a=bg]');g.shot("Kc");R(2);g.next()
    A("repeat","next");N(8);R(3);A("wait");R(3);g.shot("Kd");g.next()
    A("say","jump");g.vis(".ms-go");q.click(".ms-go");q.wait_for_timeout(1200);g.shot("Ke");g.K(q.locator('[data-s=d]'),force=True) if False else q.locator('[data-s=d] ellipse >> nth=1').click();g.busy();g.pr(4);g.next()
    q.fill('[data-f=t]',"Танцюють усі!");R(5);C('[data-a=more]');C('[data-l="3"]');R(5);g.shot("Kf");g.end("K")
