import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,144,sys.argv[1]);q=g.p
    g.R();g.sh("a")
    for i,(x,y) in enumerate([(-1.25,-1),(1.25,-1),(1.25,1),(-1.25,1)]):g.K_("n%d"%i);g.V("x",x);g.V("y",y)
    g.R();g.sh("b");g.N()
    g.R();g.sh("c");[g.V("p%d"%i,v) for i,v in enumerate([2.5,3,3.5,3.5,3.5])];g.R();g.sh("d");g.N()
    g.R();g.V("s",40);g.K_("lpol");g.R();g.K_("lmap");g.R();g.sh("e");g.N()
    g.K_("bout");g.T3(0,-1.1,-.1);g.K_("bin");g.T3(-.45,-1,.55);g.T3(.45,-1,.55);g.sh("f");g.K_("o1","o0","o2");g.R();g.K_("or1","or0","or2","o2","o1","o0");g.R();g.K_("or2","or1","or0","o2","o0","o1");g.R();g.sh("g");g.N()
    for t in ("У правої","Твердотіла","Зависне"):
        g.R();g.c('.chip:has-text("%s")'%t);g.R()
    g.sh("h");g.N()
    for w in ("ребро","вершина","ребро","грань","сітка"):g.F("w",w);g.R();g.sh("i")
    g.end("144")
