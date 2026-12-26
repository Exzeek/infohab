import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,83,sys.argv[1]);q=g.p
    g.sh("a");g.R();g.K_("rl");g.R();g.K_("fh");g.R();g.U(0);g.K_("re");g.sh("b");g.U(0,0,0);g.R();g.N()
    g.R();g.K_("r3:4");g.R();g.sh("c");[g.K_("mr") for _ in range(9)];g.R();g.S("cp","copy");g.sh("d");g.R();g.N()
    g.R();g.V("p",80);g.V("s",70);g.sh("e");g.R();g.V("s",0);g.V("c",140);g.R();g.V("b",240);g.V("c",140);g.V("s",255);g.sh("f");g.R();g.N()
    g.R();g.V("b",210);g.V("s",180);g.sh("g");g.R();g.V("b",110);g.R();g.S("cp","copy");g.R();g.F("n","baza_vechir");g.sh("h");g.R();g.end("83")
