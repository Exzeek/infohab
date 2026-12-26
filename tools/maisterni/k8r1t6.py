import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,90,sys.argv[1]);q=g.p
    g.R();g.sh("a");g.V("h",120);g.V("g",4);g.R();g.V("g",2);g.V("h",100);g.V("r",30);g.R();g.sh("b");g.N()
    g.K_("tb");g.R();g.K_("tn");g.sh("c");g.R();g.K_("tn");g.R();g.K_("tr");g.R();g.K_("tb");g.sh("d");g.R();g.N()
    g.R();g.V("t",74);g.R();g.K_("cl");g.R();g.K_("ca");g.R();g.sh("e");g.S("f","2");g.R();g.N()
    g.K_("vvr","vnfc","vtr");g.R();g.K_("vvr","vrf");g.F("w","швидко");g.R();g.F("w","Тренер бачить пульс і міняє гравця вчасно");g.F("r","Дані про пульс бачить лише лікар команди");g.sh("f");g.R();g.end("90")
