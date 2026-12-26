import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,56,sys.argv[1]);q=g.p;C=lambda s:g.C('.ms '+s)
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    def F(k,v):g.vis('.ms [data-f="%s"]'%k);q.fill('.ms [data-f="%s"]'%k,v)
    V=lambda *a:[C('[data-v="%d"]'%x) for x in a]
    V(5);R(1);V(5);R(1);g.shot("56a");V(5,5,1,1,1);R(1);V(5,5);R(1);g.next()
    F("fx","5");R(2);F("fx","");C('[data-k="="]');C('[data-c=B2]');C('[data-k="+"]');q.locator('.ms [data-f=fx]').press_sequentially("2");C('[data-k=ok]');R(2);C('[data-c=B3]');C('[data-k=fd]');R(2);g.shot("56b");F("fx","6");R(2);F("fx","8");R(2);F("fx","=B8-B2");R(2);g.next()
    H=lambda a:(C('[data-a="%s"]'%a),g.busy(),g.pr(3))
    H("b1");H("b8");C('[data-t=gr]');H("d2");g.shot("56c");H("d4");C('[data-t=ta]');H("h1");C('[data-t=fo]');F("d","63");C('[data-t=go]');g.busy();g.pr(3);C('[data-t=ta]');g.shot("56d");H("w3");g.next()
    def P(k,v):g.vis('.ms [data-r=%s]'%k);q.fill('.ms [data-r=%s]'%k,str(v))
    R(4);P("l",12);P("t",24);R(4);P("w",300);g.shot("56e");R(4)
    g.end("56")
