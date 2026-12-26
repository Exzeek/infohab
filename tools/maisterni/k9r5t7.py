import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,149,sys.argv[1]);q=g.p
    for a in ("фізична","скульптинг","сплайновий","UV","7","D","E"):g.F("b",a);g.R()
    g.N()
    g.K_("ec");g.R();g.sh("a");g.K_("ee");g.R();g.K_("ec");g.V("s",16);g.sh("b");g.R();g.V("s",240);g.R();g.sh("c");g.N()
    g.R();g.K_("tsun");g.V("z",1.5);g.R();g.sh("d");g.K_("tspot");g.V("z",5);g.R();g.sh("e");g.K_("tarea");g.V("z",5);g.R();g.K_("tpoint");g.V("z",4);g.R();g.N()
    g.R();g.V("r",.8);g.R();g.K_("ospo");g.V("m",1);g.V("r",.2);g.R();g.K_("ogla");g.V("t",1);g.V("r",0);g.R();g.K_("oneo");g.V("e",1);g.R();g.sh("f");g.N()
    g.R();g.V("f",1);g.V("a",-15);g.V("e",24);g.R();g.F("t","Кава, що оживає");g.K_("br","larea");g.R();g.sh("g");g.N()
    g.V("p",50);g.R();g.S("f","png");g.R();g.K_("a1");g.R();g.sh("h");g.V("p",200);g.S("f","png");g.R()
    g.end("149")
