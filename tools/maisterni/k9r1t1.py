import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,121,sys.argv[1]);q=g.p
    g.S("p0","t");g.S("p1","m");g.R();[g.S("p%d"%i,v) for i,v in enumerate("tlmdn")];g.sh("a");g.R();g.N()
    g.R();g.V("f",4);g.R();g.sh("b");g.V("l",40);g.R();g.S("a","al");g.R();g.N()
    g.R();g.V("t",4);g.sh("c");g.R();g.R();g.K_("mf");g.R();g.V("g",22);g.R();g.sh("d");g.N()
    g.R();g.K_("rro");g.R();g.V("s",30);g.R();g.sh("e");g.V("v",6);g.R();g.end("121")
