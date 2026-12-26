import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,132,sys.argv[1]);q=g.p
    g.R();g.K_("fi","fn","fd","fk","fp");g.R();g.sh("a");g.K_("fs");g.R();g.N()
    g.K_("q4","q2","q3","q1","q0");g.R();g.sh("b");g.K_("qr4","qr2","qr3","qr1","qr0","q2","q4","q3","q1","q0");g.R();g.sh("c");g.N()
    [g.S("e%d"%i,v) for i,v in enumerate("tnca")];g.R();g.sh("d");g.S("e0","l");g.R();g.N()
    g.F("n","Оля");g.S("d","Какао");g.R();g.K_("k+");g.R();g.sh("e");g.F("n","Ігор");g.S("d","Чай");g.R();g.K_("t1");g.R();g.F("n","яна");g.S("d","Смузі");g.K_("k+","k+","t1");g.R();g.K_("x0");g.sh("f");g.R();g.K_("x1");g.R();g.end("132")
