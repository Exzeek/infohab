import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,118,sys.argv[1]);q=g.p;f=g.f
    g.R();g.S("a","#1c2a4a");g.S("b","#f08c00");g.R();g.K_("t1");g.R();g.V("sw",7);g.sh("a");g.R();g.N()
    g.K_("w4");g.R();g.U("w2");g.sh("b");g.R();g.U("w1","w3");g.R();g.K_("w4","w6");g.R();g.K_("w6","w8");g.sh("c");g.R();g.N()
    g.R();g.K_("La");g.S("font","Unbounded");g.V("size",26);g.K_("Lb");g.S("font","Nunito");g.V("size",17);g.R();g.K_("Lc");g.S("font","Comic Sans MS, cursive");g.sh("d");g.R();g.N()
    g.R();[g.S("p%d"%i,v) for i,v in enumerate("31256")];g.R();g.V("h",17);g.R();g.sh("e");g.N()
    g.F("n",60);g.R();g.F("n",15);g.R();g.F("n",5);g.R();g.F("n",75);g.R();g.sh("f");g.end("118")
