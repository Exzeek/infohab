import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,89,sys.argv[1]);q=g.p
    g.U("p3");g.R();g.U("p2");g.sh("a");g.R();g.U("p1");g.R();g.U("p0");g.R();g.U("p0","p2");g.R();g.N()
    g.R();g.S("r0","tab");g.S("r1","lan");g.sh("b");g.R();g.S("r0","lan");g.S("r1","upd");g.S("r2","web");g.S("r3","any");g.R();g.S("r3","all");g.R();g.N()
    g.R();g.V("l",20);g.sh("c");g.R();g.V("l",32);g.R();g.V("l",60);g.R();g.sh("d");g.N()
    g.K_("n1","n2","n3","n4");g.R();g.K_("rs","n0","n2","n4","n5");g.sh("e");g.R();g.K_("rs","f0","n2","n3","n4");g.sh("f");g.R();g.end("89")
