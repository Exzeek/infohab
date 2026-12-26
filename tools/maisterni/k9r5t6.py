import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
def cm(g,*a):
    for x in a:g.F("cmd",x);g.K_("ent")
with sync_playwright() as p:
    g=S8(p,148,sys.argv[1]);q=g.p
    g.R();g.K_("tab","m1");g.T3(.8,-.8,1);g.sh("a");g.R();g.sh("b");g.K_("tab","m2");g.T3(0,-.95,1);g.R();g.K_("tab","m3");g.T3(0,0,1);g.R();g.sh("c");g.N()
    for a,b in ("01","12","23"):g.U("v"+a,"v"+b)
    g.R();[g.U("v"+a,"v"+b) for a,b in ("03","04","14","24","34")];g.sh("d");g.R();g.N()
    g.R();cm(g,"Tab","3","I 0.1","E 0.5");g.R();cm(g,"E -1.6");g.sh("e");cm(g,"Tab");g.R();cm(g,"Shift+A Тор");g.R();cm(g,"R X 90","G X 1");g.sh("f");g.R();cm(g,"Ctrl+2");g.R();g.sh("g");g.N()
    g.R();g.sh("h");g.K_("tt");g.V("n",12);g.R();g.sh("i");g.K_("tq");g.V("n",3);g.R();g.V("n",12);g.R();g.sh("j");g.N()
    g.T3(.62,-.93,-.2);g.sh("k");g.K_("tturn");g.R();g.T3(.62,-.93,-.2);g.K_("tfill");g.R();g.T3(0,0,.6);g.K_("tdiv");g.R();g.sh("l");g.turn(200);g.turn(110);g.sh("m");g.T3(-.2,1.04,.35);g.K_("tturn");g.R()
    g.end("148")
