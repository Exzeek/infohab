import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
import re as _r
re_=lambda t:_r.search(r": (\d+)",t).group(1)
with sync_playwright() as p:
    g=G(p,42,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    C('[data-e=a2]');C('[data-e=f3]');g.pr(1);[C('[data-e=f%d]'%i) for i in (0,1)];g.shot("42a");R(1);[C('[data-e=f%d]'%i) for i in (2,4,5)];R(1);g.next()
    R(2);C('[data-o=po1]');R(2);C('[data-o=ge1]');R(2);C('[data-o=ph1]');g.shot("42b");R(2);C('[data-o=tg1]');R(2);g.next()
    C('[data-a=ans]');q.wait_for_timeout(300);g.shot("42c");g.busy();g.pr(3)
    for a in ["look","rep","rep","tell","rep","look","call"]:C('[data-a=%s]'%a);g.busy();g.pr(3)
    g.next();C('[data-a=stop]');g.pr(4)
    for _ in range(14):
        k=q.inner_text('.sc-po i');C('[data-a=%s]'%("like" if k in "🌱🏀" else "hide"))
        if int(re_(q.inner_text('.sc-tp')))>=60:break
    g.shot("42d");C('[data-a=stop]');g.busy();g.pr(4);g.end("42")
