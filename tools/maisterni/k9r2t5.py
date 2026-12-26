import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,129,sys.argv[1]);q=g.p
    g.R();g.K_("s1");g.sh("a");g.R();g.V("f",30);g.R();g.V("h",.1);g.R();g.V("h",.3);g.R();g.sh("b");g.N()
    g.R();g.F("p","kava2027go");g.R();g.S("u","y");g.R();g.sh("c");g.S("n","i");g.R();g.S("d","t");g.R();g.N()
    g.R();g.V("d",3);g.sh("d");g.R();g.K_("xl");g.R();g.sh("e");g.K_("xo");g.R();g.N()
    g.K_("b3");g.R();g.sh("f");g.K_("b2");g.R();g.R();g.V("t",3);g.R();g.sh("g");g.V("t",4);g.R();g.end("129")
