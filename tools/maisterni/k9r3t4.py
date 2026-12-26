import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,134,sys.argv[1]);q=g.p
    g.R();g.S("g","m");g.R();g.S("g","k");g.R();g.sh("a");g.S("s","n");g.R();g.N()
    g.K_("fsum");g.R();g.K_("favg");g.R();g.K_("lg");g.R();g.sh("b");g.K_("fcnt");g.R();g.K_("fmax","lg");g.R();g.N()
    g.R();g.sh("c");g.F("t","Робота бариста");g.R();g.K_("xid");g.R();g.K_("xb");g.R();g.F("cap","число");g.R();g.F("cap","Середня оцінка");g.R();g.sh("d");g.N()
    g.F("a","7");g.R();g.V("g",5);g.R();g.sh("e");g.F("a","8,0");g.R();g.end("134")
