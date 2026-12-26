import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,11,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    g.shot("Ba");C("[data-x=a]");R(1);C("[data-x=c]");R(1);C("[data-x=b]");q.wait_for_timeout(400);g.shot("Bb");R(1)
    for d in "fks":C("[data-d=%s]"%d)
    R(1);g.shot("Bc");C("[data-d=f]");C("[data-d=s]");C("[data-d=f]");C("[data-d=s]");R(1);g.shot("Bd");g.next()
    g.put("own","fix");R(2)
    for x in "name perm own stop".split():g.put(x,"fix");R(2)
    g.shot("Be");g.next()
    def D(t):
        for k in t:C('[data-k="%s"]'%k)
    D("1429");R(3);g.shot("Bf");D("1469");R(3);D("2051");R(3);g.next()
    for c in "hi what hack who".split():C('[data-c=%s]'%c)
    R(4);C('[data-l=hack]');C('[data-l=what]');C('[data-l=who]')
    for c in "who what ask proof".split():C('[data-c=%s]'%c)
    R(4);C('[data-l=ask]');C('[data-c=ask]');g.shot("Bg");R(4);g.shot("Bh");g.end("B")
