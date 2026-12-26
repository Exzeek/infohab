import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,43,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    C('[data-b=end]');g.pr(1)
    for k in ["mic","hand","mic","bg","scr"]:C('[data-b=%s]'%k);g.busy();g.pr(1);(k=="hand" and g.shot("43a"))
    C('[data-w=a]');g.pr(1);C('[data-w=g]');g.pr(1);g.shot("43b");C('[data-b=end]');g.busy();g.pr(1);g.next()
    F=lambda v:(g.vis('[data-f=m]'),q.fill('[data-f=m]',v),C('[data-k=send]'),q.wait_for_timeout(60),g.busy(),g.pr(2))
    F("120 грн");C('[data-c=ol]');F("40 грн");F("Вітаю! 120 грн");F("Ваш номер 17");g.shot("43c");C('[data-c=gr]');F("У суботу о 10:00");C('[data-k=up]');g.pr(2);C('[data-k=bk]');g.pr(2);g.next()
    for i,z in enumerate(["ok","ok","ok","no","ok","no"]):g.put("f%d"%i,z)
    g.shot("43d");R(3);C('[data-u="4"]');g.put("f4","no");R(3);C('[data-u="4"]');g.put("f4","ask");R(3);g.end("43")
