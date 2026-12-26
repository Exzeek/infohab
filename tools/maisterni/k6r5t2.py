import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,54,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    def F(k,v):g.vis('[data-f="%s"]'%k);q.fill('[data-f="%s"]'%k,v)
    for i in "0123":C('[data-w="%s"]'%i);g.busy()
    F(1,"720");F(2,"750");F(3,"410");R(1);g.shot("54a");F(1,"520");R(1);g.next()
    F("fx","650");C('[data-k=ok]');R(2);F("fx","");C('[data-k="="]');C('[data-k="SUM("]');C('[data-c=B2]');C('[data-k=":"]');C('[data-c=B6]');g.shot("54b");C('[data-k=")"]');R(2)
    C('[data-c=B7]');C('[data-k=fr]');R(2);F("fx","=max(b2:b6");R(2);F("fx","=B2+C2");C('[data-k=ok]');R(2);C('[data-c=D2]');C('[data-k=fd]');g.shot("54c");R(2);g.next()
    F("s","крес");C('[data-u="1"]');g.busy();g.pr(3);C('[data-u="0"]');g.busy();g.pr(3);F("s","ціни");C('[data-t=st]');g.shot("54d");C('[data-u="3"]');g.busy();g.pr(3);F("s","полун");C('[data-u="6"]');g.busy();g.pr(3);C('[data-t=no]');g.busy();g.pr(3);g.next()
    for i,z in enumerate(["pc","pc2","fl"]):g.put("c%d"%i,z)
    R(4);C('[data-dz=pc]');C('[data-dz=pc2]');g.put("c0","cl");g.put("c1","dm");R(4);g.shot("54e");C('[data-t=au]');R(4);g.end("54")
