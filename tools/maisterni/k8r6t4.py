import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,120,sys.argv[1]);q=g.p
    g.K_("q0","q1","q2");g.R();g.sh("a");g.K_("q1","q4");g.R();g.N()
    g.S("w","us");g.S("h","st");g.S("c","bo");g.R();g.S("w","p5");g.sh("b");g.R();g.S("w","gr");g.S("h","fo");g.S("c","kl");g.R();g.S("h","zp");g.R();g.N()
    g.K_("fzp","fap");g.R();g.K_("fap","fan");g.R();g.sh("c");g.K_("fml");g.R();g.sh("d");g.N()
    g.F("n",30);g.R();g.F("n","2,5");g.R();g.F("n",40);g.R();g.F("n",80);g.R();g.sh("e");g.F("n",22);g.R();g.N()
    for a in ("з логотипа","з розмови з людьми","брендбук","чорний","прототип","місія"):g.F("b",a);g.R()
    g.sh("f");g.end("120")
