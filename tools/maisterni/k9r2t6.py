import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,130,sys.argv[1]);q=g.p
    g.R();g.V("t",93);g.R();g.V("s",27);g.R();g.sh("a");g.V("g",2);g.R();g.V("g",5);g.R();g.sh("b");g.N()
    g.R();g.sh("c");g.V("a",10);g.V("b",20);g.V("c",29);g.R();g.V("a",1);g.V("b",5);g.V("c",15);g.R();g.sh("d");g.N()
    g.R();g.sh("e");g.K_("q480");g.R();g.R();g.K_("ts");g.R();g.sh("f");g.K_("tp");g.R();g.N()
    for a in ("30","10","первинні","4Л2К","симетричне","IoT"):g.F("b",a);g.R()
    g.end("130")
