import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,53,sys.argv[1]);q=g.p;C=lambda s:g.C('.ms '+s)
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    def S(k,v):g.vis('.ms [data-s="%d"]'%k);q.select_option('.ms [data-s="%d"]'%k,str(v))
    I=lambda *a:[C('[data-i="%d"]'%x) for x in a]
    I(3,4);S(0,1);S(1,1);R(1);I(5);R(1);g.shot("53a");S(1,0);R(1);I(1,4,6);S(0,2);S(1,1);R(1);I(4,5);S(0,1);S(1,0);R(1);g.next()
    C('[data-l="0"]');R(2);C('[data-l="0"]');R(2);C('[data-l="1"]');R(2);g.shot("53b");C('[data-f=pol]');g.busy();g.pr(2);C('[data-f=dzv]');g.busy();g.pr(2);R(2);g.vis('[data-f=c]');q.fill('[data-f=c]','101');C('[data-l="0"]');C('[data-l="2"]');g.shot("53c");R(2);g.next()
    C('[data-p="0"]');g.pr(3)
    for a,P in ((0,1),(1,1),(0,0),(1,1),(2,2)):
        C('[data-p="%d"]'%P)
        if a==2:C('[data-o="0"]');g.busy();g.pr(3);g.shot("53d")
        C('[data-o="%d"]'%a);g.busy();g.pr(3)
    g.next()
    for k,v in zip(["pol","vik","lam","dzv","zbr"],["0001","0010","0100","0001","1000"]):g.vis('input[data-f=%s]'%k);q.fill('input[data-f=%s]'%k,v)
    for m in ["pol","lam","zbr"]:C('[data-m=%s]'%m)
    R(4);q.fill('input[data-f=dzv]','1111');g.shot("53e");R(4);g.end("53")
