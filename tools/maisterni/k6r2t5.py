import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,39,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    S=lambda k,v:(g.vis('[data-s=%s]'%k),q.select_option('[data-s=%s]'%k,v))
    N=lambda i,v:(g.vis('[data-n="%d"]'%i),q.fill('[data-n="%d"]'%i,v))
    N(0,"30");N(1,"40");N(2,"26");R(1);S("s0","hum");R(1);N(0,"40");S("s1","light");N(1,"30");S("d1","lamp");S("s2","temp");S("d2","fan");R(1);S("g2",">");g.vis(".ms-go");q.click(".ms-go");q.wait_for_timeout(500);g.shot("39a");g.busy();g.pr(1);g.next()
    R(2);q.fill('[data-f=p]','Harbuz77kota');R(2);C('[data-t=up]');g.busy();C('[data-t=cam]');R(2);C('[data-t=bat]');g.shot("39b");R(2);g.next()
    R(3);[C('[data-a=r]') for _ in range(4)];g.pr(3);g.shot("39c");R(3);C('[data-a=p]');C('[data-a=p]');[C('[data-a=r]') for _ in range(2)];C('[data-a=d]');g.shot("39d");R(3);C('[data-t=sg]');R(3);S("who","two");R(3);S("kp","wk");R(3);g.shot("39e");g.next()
    g.put("cof","sn");g.pr(4);g.shot("39f")
    for a,b in [("drv","pr"),("lic","vd"),("acc","cl"),("dat","sn"),("rul","fn"),("trn","mk")]:g.put(a,b);g.pr(4)
    g.shot("39g");g.end("39")
