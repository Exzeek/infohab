import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,6,sys.argv[1]);q=g.p;C=g.C
    def url(*a):
        for x in a:g.put(x,"bar")
        r=g.go();g.pr(1)
    def clr():
        while q.locator(".nt-pc").count():C(".nt-pc")
    g.shot("6a");url("nasa",".gov");clr();url("http://","nasa",".gov");g.shot("6b");clr();url("https://","nasa",".gov");url("https://","www.","osvita",".ua");url("http://","misyac-padae",".xyz");g.shot("6c");g.next()
    def f(t):q.fill(".nt-u input",t);C("[data-a=go]")
    f("скажи мені будь ласка на якій відстані від нас знаходиться Місяць");g.pr(2);g.shot("6d");f("місяць відстань");g.pr(2);C("[data-d=dist]");g.busy();g.pr(2)
    f("Місяць упаде завтра");g.pr(2);f("«Місяць упаде завтра»");g.pr(2);g.shot("6e");C("[data-d=copy]");g.pr(2);C("[data-d=src]");g.busy();g.pr(2);f("місяць упаде фейк");g.pr(2);C("[data-d=fact]");g.busy();g.pr(2);g.next()
    for k,v in enumerate("nynny"):
        C("[data-f=a]");C("[data-f=d]")
        if k==0:g.shot("6f");C("[data-a=y]");g.pr(3)
        C("[data-a=%s]"%v);q.wait_for_timeout(80)
        if k==0:g.shot("6g")
        g.busy();g.pr(3)
    g.next();C("[data-f=m]");C("[data-f=s]");q.fill(".dk-po textarea, .ms-body textarea","Не бійтеся, Місяць тримається міцно вже мільярди років");g.go();g.pr(4);g.shot("6h");C("[data-f=s]");C("[data-f=g]");g.go();g.pr(4);g.shot("6i");g.end("6")
