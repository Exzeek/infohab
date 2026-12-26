import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,37,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    for i,z in enumerate(["cl","cl","cl","nb","cl","cl"]):g.put("f%d"%i,z)
    g.shot("37a");R(1);C('[data-u="3"]');g.put("f3","cl");R(1);C('[data-u="5"]');g.put("f5","no");R(1);C('[data-u="4"]');g.put("f4","my");R(1);g.shot("37b");g.next()
    S=lambda i,v:(g.vis('[data-s="%d"]'%i),q.select_option('[data-s="%d"]'%i,v))
    R(2);S(0,"e");R(2);S(1,"c");S(2,"e");R(2);g.shot("37c");S(2,"v");R(2);S(3,"n");R(2);g.next()
    C('[data-r="1"]');g.pr(3);C('[data-v="2"]');g.shot("37d");C('[data-r="1"]');g.pr(3);C('[data-v="3"]');C('[data-r="1"]');g.busy();g.pr(3);C('[data-r="2"]');g.pr(3);q.fill('[data-f=a]','Оля');q.fill('[data-f=b]','200');g.shot("37e");C('[data-r="2"]');g.busy();g.pr(3);g.next()
    R(4);C('[data-x="0"]');g.pr(4);g.shot("37f");C('[data-x="2"]');C('[data-x="4"]');R(4);q.fill('[data-f=p]','ferma2026');R(4);q.fill('[data-f=p]','Kavun-7-Tanciuje');R(4);C('[data-t="2"]');g.shot("37g");R(4);g.shot("37h");g.end("37")
