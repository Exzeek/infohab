import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,150,sys.argv[1]);q=g.p
    g.sh("a");g.K_("pz","pp","po","po","po","pn");g.R();g.sh("b");g.K_("t4","pn");g.R();g.sh("c");g.N()
    g.R();g.V("s",28);g.R();g.S("f","a");g.R();g.S("c","w");g.sh("d");g.R();g.V("n",2);g.R();g.sh("e");g.N()
    g.R();g.V("w",150);g.R();g.K_("k1");g.V("w",120);g.R();g.sh("f");g.F("l","Creative Commons");g.R();g.N()
    g.K_("k1");g.R();g.K_("bk","k0","k1","k1","k1","k2","k3");g.R();g.K_("bk","bk","bk","k2","k3");g.sh("g");g.R();g.N()
    g.R();g.K_("cd","cn","cf");g.R();g.F("x","Паростки");g.R();g.K_("ct");g.R();g.sh("h");g.N()
    g.F("s","12345");g.R();g.F("s","13452");g.R();g.sh("i")
    g.end("150")
