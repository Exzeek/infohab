import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,106,sys.argv[1]);q=g.p
    def f(id,**a):
        g.K_("L"+id);[g.F("v"+k,v) for k,v in a.items()]
    def at(x,y,w=320,h=200):
        b=q.locator(".ms .vg svg").bounding_box();s=min(b["width"]/(w+12),b["height"]/(h+12));return b["x"]+b["width"]/2+(x-w/2)*s,b["y"]+b["height"]/2+(y-h/2)*s
    def drag(a,b,w=320,h=200):
        g.vis(".ms .vg svg");q.mouse.move(*at(*a,w,h));q.mouse.down();q.mouse.move(*at((a[0]+b[0])/2,(a[1]+b[1])/2,w,h));q.mouse.move(*at(*b,w,h),steps=3);q.mouse.up();q.wait_for_timeout(60)
    g.R();g.V("z",10);q.wait_for_timeout(300);g.sh("a");g.R();g.K_("kv");g.R();g.R();g.K_("kr");g.R();g.N()
    g.R();g.K_("fgif");g.sh("b");g.R();g.K_("fjpg");g.sh("c");g.R();g.K_("fpng");g.R();g.K_("fjpg");g.R();g.K_("ftif");g.R();g.N()
    f("l",x=40,y=160,x2=260,y2=40);g.R();drag((154,34),(40,160));g.sh("d");f("b",x=26,y=146);f("k",x=246,y=44);g.R();g.N()
    g.R();drag((90,150),(130,80));g.R();drag((130,80),(160,20));g.sh("e");g.R();g.N()
    g.R();drag((260,150),(250,120));drag((60,150),(70,120));drag((60,30),(60,30));g.K_("na");drag((160,30),(160,14));drag((250,120),(250,120));g.K_("na");drag((160,120),(160,186));g.sh("f");g.R();g.N()
    g.F("w","круг");g.R();g.F("w","крива");g.R();g.end("106")
