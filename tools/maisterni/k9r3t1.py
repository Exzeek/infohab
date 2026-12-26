import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,131,sys.argv[1]);q=g.p
    [g.S("t%d"%i,v) for i,v in enumerate("akkkf")];g.sh("a");g.R();g.S("t2","g");g.R();g.S("t3","l");g.R();g.sh("b");g.N()
    g.R();g.V("s",40);g.F("m","000-00");g.R();g.F("m","(000) 000-00-00");g.R();g.F("d","Київ");g.R();g.F("r","> нуля");g.R();g.F("r",">0");g.R();g.sh("c");g.K_("q1");g.R();g.N()
    g.K_("k1");g.R();g.sh("d");g.K_("k0");g.R();g.R();g.K_("cc");g.R();g.K_("cd");g.sh("e");g.R();g.N()
    g.K_("fG0","fZ0");g.R();g.K_("cl","fG0","fZ1");g.R();g.sh("f");g.U("Z2","M0");g.sh("g");g.R();g.end("131")
