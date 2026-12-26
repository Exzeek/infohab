import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,110,sys.argv[1]);q=g.p;f=g.f
    g.R();g.S("at","delay");g.R();g.S("bt","click");g.R();g.S("ba","go");g.R();g.S("ca","over");g.R();g.sh("a");g.S("dt","click");g.R();g.N()
    g.K_("g2","g1");g.R();g.sh("b");g.K_("gr1","g5","g0");g.R();g.K_("g3");g.R();g.F("v",9);g.R();g.F("v",10);g.sh("c");g.R();g.N()
    g.R();g.K_("Lt","up");g.V("ls",1);g.R();f("b",x=120,y=75);g.K_("Lk","fillf08c00");g.sh("d");g.R();g.N()
    g.R();f("k",x=80,y=35,w=160,h=50);g.V("rx",16);g.K_("fillf08c00");g.R();g.K_("Lt");g.F("vtxt","Записатися");f("t",x=160,y=66);g.V("size",18);g.K_("anmiddle","w900");g.R();g.S("font","Nunito");g.K_("fill18202f");g.sh("e");g.R();g.N()
    g.K_("p0","p2","p5","p3","p1","p4");g.R();g.sh("f");g.K_("pr0","pr2","pr5","pr3","pr1","pr4","p2","p0","p5","p3","p1","p4");g.R();g.N()
    for a in ("jpg","SVG","інтерліньяж","тригери","Безьє","технічна"):
        g.F("b",a);g.sh("g");g.R()
    g.end("110")
