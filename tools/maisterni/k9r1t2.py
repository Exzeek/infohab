import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,122,sys.argv[1]);q=g.p
    g.K_("br");g.R();g.sh("a");g.K_("ba");g.R();g.K_("ba");g.R();g.K_("be");g.R();g.K_("br");g.R();g.N()
    g.R();g.S("g","y");g.R();g.S("r","220");g.R();g.S("l","13");g.sh("b");g.R();g.S("s","a");g.R();g.sh("c");g.N()
    g.F("t",400);g.R();g.S("sa","HIGH");g.S("sb","LOW");g.F("t",300);g.R();g.sh("d");g.F("t",900);g.R();g.F("t",400);g.R();g.N()
    g.R();g.V("v",1000);g.R();g.sh("e");g.R();g.V("v",500);g.R();g.sh("f");g.end("122")
