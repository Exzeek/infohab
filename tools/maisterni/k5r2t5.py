import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,10,sys.argv[1]);q=g.p;C=g.C
    def F(k,t):g.vis('[data-f="%s"]'%k);q.fill('[data-f="%s"]'%k,t)
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    g.shot("Aa")
    for f in "from date info hello rush link pay".split():C('[data-f=%s]'%f);g.pr(1)
    g.shot("Ab");C("[data-c=go]");g.pr(1);C("[data-c=del]");g.pr(1);g.next()
    for t in ["qwerty12","Kit7!","Kitlampasneh7","1234567"]:F("pw",t);R(2)
    g.shot("Ac");F("pw","Kit7-lampa-Sneh");R(2);g.shot("Ad");g.next()
    g.put("fw","shield");R(3);g.shot("Ae")
    for x in "av fw up fa bk".split():g.put(x,"shield");R(3)
    g.shot("Af");g.next()
    C('[data-g="0"]');g.busy();g.pr(4)
    for _ in range(3):C('[data-g="1"]');g.busy();g.pr(4)
    g.shot("Ag");F("own","Давай, живу на вул. Шевченка 5");C("[data-a=send]");g.pr(4);F("own","Ні, я не кажу, де живу, і не зустрічаюся з незнайомцями");C("[data-a=send]");g.busy();g.pr(4);g.shot("Ah");g.end("A")
