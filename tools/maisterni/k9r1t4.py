import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,124,sys.argv[1]);q=g.p
    g.sh("a");g.R();g.V("mh",-.5);g.R();g.V("md",60);g.R();g.V("ch",0);g.R();g.K_("b1");g.sh("b");g.R();g.N()
    g.R();g.sh("c");g.V("r",80);g.R();g.V("b",55);g.R();g.K_("sf");g.R();g.K_("ss");g.R();g.N()
    g.R();g.V("g",20);g.R();g.V("l",20);g.R();g.sh("d");g.V("h",60);g.R();g.N()
    g.K_("vmd");g.R();g.sh("e");g.K_("vwr");g.R();g.K_("vmh");g.R();g.sh("f");g.K_("vback");g.R();g.end("124")
