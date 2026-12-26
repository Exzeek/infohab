import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,99,sys.argv[1]);q=g.p
    fx=lambda t,d=0:(g.F("fx",t),d and g.K_("fd"),g.R())
    fx("=A2*B2",1);g.sh("a");fx("2500");fx("=MAX(C2:C6)");fx("30");fx("15");fx("21");g.sh("b");g.N()
    g.R();g.S("Бp","s");g.R();g.S("Бk","v");g.R();g.K_(*["n+"]*5);g.R();g.sh("c");g.S("Бc","10");g.K_(*["n+"]*5);g.R();g.sh("d");g.N()
    fx("=C2/B2");fx("=SUM(C2:C5)");fx('=IF(C2=B2;"Аншлаг";"Є місця")',1);fx("=C2/C6",1);fx("=C2/$C$6",1);fx('=COUNTIF(C2:C5;">90")');g.sh("e");g.end("99")
