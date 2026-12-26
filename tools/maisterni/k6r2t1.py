import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,35,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    g.shot("35a");R(1);g.put("prog","soil");g.pr(1)
    for a,b in [("psu","plug"),("mk","ctrl"),("dat","soil"),("lamp","top"),("pump","tank")]:g.put(a,b)
    g.shot("35b");R(1);g.put("game","mem");g.put("prog","mem");g.put("rozk","mem");R(1);g.put("app","tab");g.shot("35c");R(1);g.next()
    R(2);[C('[data-w="%dR"]'%i) for i in range(3)];R(2);C('[data-w="1R"]');g.shot("35d");R(2);[C('[data-w="%dH"]'%i) for i in range(3)];R(2);g.next()
    R(3);g.shot("35e");C('.ms-scr .ms-num');q.fill('.ms-scr .ms-num','40');R(3)
    C('[data-p=pwt]');C('[data-p=pof]');C('[data-p=pms]');q.fill('.ms-scr [data-k]:has(> .ms-row .ms-bt) .ms-kids li:nth-child(2) .ms-num','3');R(3);q.fill('.ms-scr .ms-str','Полито, бувай');R(3);g.shot("35f");g.next()
    C('[data-c=pham]');C('[data-c=stemp]');C('[data-c=dlamp]');C('[data-c="g>"]');q.fill('[data-f=n]','26');q.fill('[data-f=m]','Вмикаю вітерець');g.shot("35g");R(4);C('[data-c=dfan]');R(4);g.shot("35h");g.end("35")
