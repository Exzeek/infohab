import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,92,sys.argv[1]);q=g.p
    def row(*a):
        for i,v in enumerate(a):g.F("fx",v);i<4 and g.K_("nx")
        g.R()
    row("Орли","Вовки","3 голи","1","120");g.sh("a");g.c('[data-c="C2"]');g.F("fx","3");g.R();row("Леви","Соколи","2","2","85");g.c('[data-c="A3"]');row("Соколи","Леви","2","2","85");g.N()
    g.F("a","4E");g.R();g.F("a","e4");g.R();g.F("a","B1:B6");g.sh("b");g.R();g.F("a","В2:В6");g.R();g.F("a","A5:E5");g.R();g.F("a","C3:D4");g.R();g.N()
    g.K_("t");g.R();g.K_("t","m");g.U("C5");g.K_("m");g.pr(3);g.U("B2");g.K_("w");g.R();g.sh("c");g.U("C4");g.K_("n");g.R();g.F("nm","Тур 1");g.R();g.N()
    g.K_("b");g.pr(4);g.K_(*"aabxbabxabbb");g.sh("d");g.S("t","b");g.F("n",7);g.R();g.F("n",6);g.R();g.end("92")
