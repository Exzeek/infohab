import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,40,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    N=lambda a:C('[data-n=%s]'%a)
    def L(*e):
        for x in e:N(x[0]);N(x[1])
    L("wa");g.pr(1);L("ab","bs","cs","ds","sr","rw");R(1);g.shot("40a");L("ab","as");R(1);g.shot("40b");g.next()
    R(2);g.put("st","bd");g.put("da","hd");g.pr(2)
    for a,b in [("fr","hd"),("to","hd"),("nm","hd"),("da","bd"),("tr","tl")]:g.put(a,b)
    g.shot("40c");R(2);C('[data-k="3"]');g.pr(2);[C('[data-k="%d"]'%i) for i in (1,2,3,5)];g.pr(2);g.shot("40d");C('[data-r="4"]');g.busy();C('[data-k="4"]');C('[data-k="5"]');g.pr(2);g.next()
    N("dn");g.pr(3);N("f1");g.pr(3)
    for n in ["pr","dn","pr","f1","pr","me"]:N(n);g.busy();(n=="dn" and g.shot("40e"))
    g.pr(3);
    for n in ["pr","dn","pr","me"]:N(n);g.busy()
    g.pr(3);g.next()
    for v in ["8","3","24","1000","1024","3","10"]:g.vis('[data-f=n]');q.fill('[data-f=n]',v);C('[data-a=hit]');q.wait_for_timeout(60);g.busy();g.pr(4);(v=="1000" and g.shot("40f"))
    g.end("40")
