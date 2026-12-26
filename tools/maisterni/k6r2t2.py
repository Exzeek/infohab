import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,36,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    C('[data-ic=cam]');g.pr(1);C('[data-w=cam] .x');C('[data-ic=web]');C('[data-r=w1]');g.shot("36a");q.wait_for_timeout(500);g.busy();q.wait_for_timeout(900);C('[data-w=web] .x');C('[data-ic=dev]');C('[data-r=q]');g.shot("36b");C('[data-w=pr] .x');C('[data-w=dev] .x');C('[data-ic=web]');C('[data-r=w3]');C('[data-r=d1]');g.pr(1);g.shot("36c");C('[data-r=d3]');g.busy();g.pr(1);C('[data-w=dev] .x');C('[data-ic=cam]');g.busy();g.pr(1);g.next()
    g.put("tab","sys");g.pr(2);g.put("tab","app");g.put("game","app");g.put("win","sys");R(2);g.put("vid","app");g.pr(2);C('[data-u=game]')
    for a,b in [("vid","app"),("drv","sys"),("av","sys"),("scr","tool")]:g.put(a,b)
    g.shot("36d");R(2);g.next()
    C('[data-b="Далі"]');C('[data-k=agr]');C('[data-b="Далі"]');C('[data-k=f]');C('[data-b="Далі"]');C('[data-b="Прийняти"]');q.wait_for_timeout(250);g.shot("36e");g.busy();g.pr(3)
    for off in ([1,2],[1,2]):
        C('[data-b="Далі"]');C('[data-k=agr]');C('[data-b="Далі"]');C('[data-k=c]');C('[data-b="Далі"]');[C('[data-k=c%d]'%i) for i in off];g.shot("36f");C('[data-b="Далі"]');C('[data-b="Відхилити"]');g.busy();g.pr(3)
    g.next();C('[data-l="0b"]');C('[data-l="1c"]');C('[data-l="2a"]');R(4);C('[data-l="2b"]');R(4);C('[data-l="1a"]');g.shot("36g");R(4);g.shot("36h");g.end("36")
