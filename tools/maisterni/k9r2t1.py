import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,125,sys.argv[1]);q=g.p
    g.S("sw","t");g.S("sd","w");g.S("su","b");g.sh("a");g.R();g.S("sw","k");g.R();g.sh("b");g.N()
    g.F("a","45");g.R();g.K_("d3","d4","d3","d4","d1","d0");g.sh("c");g.F("a","9");g.R();g.N()
    g.K_("q0","q3","q1","q4","q2");g.R();g.sh("d");g.K_("qr0","qr3","qr1","qr4","qr2","q3","q1","q0","q4","q2");g.R();g.N()
    g.F("p","24");g.R();g.V("b",1);g.R();g.sh("e");g.V("a",19);g.F("p","19");g.R();g.F("p","24");g.R();g.N()
    g.K_("ac","bv");g.R();g.K_("as");g.R();g.K_("as","bm");g.R();g.sh("f");g.K_("ac");g.R();g.K_("ay","bt");g.R();g.N()
    g.V("a",9);g.F("w","досвід");g.R();g.V("b",24);g.R();g.F("w","знання");g.sh("g");g.R();g.end("125")
