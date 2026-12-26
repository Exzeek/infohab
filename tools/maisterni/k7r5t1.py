import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,80,sys.argv[1]);q=g.p
    for a,b in [("tab","z0"),("cpu","z1"),("spk","z2"),("ssd","z3")]:g.put(a,b)
    g.sh("a");g.R();g.put("mic","z0");g.R();g.R();g.put("tab","z0");g.put("mon","z2");g.R();g.N()
    g.R();g.R();g.K_("unl");g.R();g.sh("b");g.K_("prv");g.R();g.N()
    g.R();g.K_("mc");g.R();g.K_("po");g.R();g.F("c","Музика: Ліна Мороз, CC BY");g.sh("c");g.R();g.N()
    g.K_("pl");g.busy();g.K_("deep");g.R();g.V("fr",7);g.sh("d");g.R();g.K_("deep");g.V("fr",4);g.R();g.K_("cheap");g.sh("e");g.R();g.K_("real");g.R();g.end("80")
