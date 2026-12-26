import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,128,sys.argv[1]);q=g.p
    g.sh("a");[g.S("p%d"%i,v) for i,v in enumerate("tmmtrm")];g.R();g.S("p2","r");g.R();g.N()
    g.R();g.V("n",12);g.R();g.sh("b");g.K_("a1");g.R();g.sh("c");g.N()
    g.K_("sl");g.R();g.sh("d");g.K_("sm");g.R();g.K_("sd");g.R();g.V("p",29);g.sh("e");g.R();g.K_("sm");g.R();g.K_("sd");g.R();g.N()
    g.R();g.V("n",2);g.R();g.V("n",10);g.sh("f");g.R();g.K_("hn","hp","ha");g.R();g.sh("g");g.K_("hc","hg");g.R();g.K_("hg");g.R();g.end("128")
