import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,70,sys.argv[1]);q=g.p
    g.R();g.K_("l");g.R();g.K_("n");g.sh("a");g.R();g.K_("e");g.R();g.N()
    def c(k,v):g.c('.ark [data-c=%s]'%k);g.F("fx",v)
    g.R();g.sh("b");c("A3","Олег");c("C3","7-Б");c("B4","Шановний");c("A5","Соня");g.R();c("A7","Ада");c("B7","Шановна");c("C7","7-Б");g.R();g.sh("c");g.N()
    for a,b in dict(f2="a",t1="b",f3="c",f4="d").items():g.put(a,b)
    g.sh("d");g.R();g.put("f1","b");g.K_("R","R");g.sh("e");g.R();g.N()
    g.R();g.U(1);g.sh("f");g.R();g.R();g.K_("mr");g.U(1);g.F("fr","4");g.F("to","6");g.R();g.K_("ma");g.S("fl","7-Б");g.R();g.U(1);g.sh("g");g.R();g.end("70")
