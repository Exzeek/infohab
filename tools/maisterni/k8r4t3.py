import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,107,sys.argv[1]);q=g.p
    def f(id,**a):
        g.K_("L"+id);[g.F("v"+k,v) for k,v in a.items()]
    def at(x,y,w=320,h=200):
        b=q.locator(".ms .vg svg").bounding_box();s=min(b["width"]/(w+12),b["height"]/(h+12));return b["x"]+b["width"]/2+(x-w/2)*s,b["y"]+b["height"]/2+(y-h/2)*s
    def drag(a,b,w=320,h=200):
        g.vis(".ms .vg svg");q.mouse.move(*at(*a,w,h));q.mouse.down();q.mouse.move(*at((a[0]+b[0])/2,(a[1]+b[1])/2,w,h));q.mouse.move(*at(*b,w,h),steps=3);q.mouse.up();q.wait_for_timeout(60)
    g.K_("Ls","fill1c2a4a");g.R();g.K_("Ls","strokef08c00");g.V("sw",8);g.K_("Lb","fillf08c00","stroke18202f","Lr","fillffd43b");g.sh("a");g.R();g.N()
    f("s",x=60,y=10,w=200,h=180);g.V("rx",30);f("b",x=110,y=40,w=90,h=90);g.R();f("b",x=115);f("r",x=80,y=145,w=160,h=30);g.sh("b");g.R();g.N()
    g.R();g.K_("Lf","dn","dn","dn","dn");g.sh("c");g.K_("Ls","dn","dn","dn");g.K_("Lt","up","up");g.R();g.K_("Lb","dn");g.R();g.N()
    g.K_("ma","mb","mc","row");g.R();g.K_("mid");g.R();g.K_("dis");g.sh("d");g.R();g.N()
    g.K_("addrect");f("s1",x=40,y=20,w=160,h=160);g.K_("addell","addell","addtri");g.R();g.K_("addtext");g.F("vtxt","РИСІ");g.V("size",30);g.R()
    g.K_("Ls2","fillffd43b","Ls3","fill1c2a4a","Ls4","fillffd43b","Ls5","fillffffff","Ls1","fill1c2a4a");g.sh("e");g.R();g.end("107")
