import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,126,sys.argv[1]);q=g.p
    g.K_("so","si");g.R();g.K_("si","sz");g.R();g.K_("sz","sd","sa");g.R();g.sh("a");g.N()
    g.R();g.sh("b");g.S("o","1");g.R();g.K_("qo");g.R();g.S("w","g");g.R();g.V("d",5);g.R();g.sh("c");g.N()
    g.K_("c2","c3");g.R();g.K_("c3","c4");g.R();g.sh("d");g.K_("c6","c8");g.R();g.N()
    g.F("p","78");g.K_("vb");g.R();g.F("p","52");g.R();g.V("n",1);g.R();g.S("c","b");g.R();g.sh("e");g.K_("va");g.R();g.end("126")
