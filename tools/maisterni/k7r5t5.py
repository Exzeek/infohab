import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,84,sys.argv[1]);q=g.p
    g.U("v1","v2","l2","g1","m1");g.sh("a");g.R();g.U("l2");g.R();g.U("l1");g.R();g.N()
    for i,k in enumerate(["pyt","kom","rez","rob","zak"]):g.put(k,"z%d"%i)
    g.sh("b");g.R();g.c('[data-dz=z2]');g.c('[data-dz=z3]');g.put("rob","z2");g.put("rez","z3");g.R();g.N()
    g.R();g.V("a",3);g.sh("c");g.R();g.V("b",9.5);g.R();g.sh("d");g.N()
    g.R();g.K_("d+","d+","d+");g.sh("e");g.R();g.R();g.K_("a9:16");g.R();g.S("q","1080");g.sh("f");g.R();g.N()
    g.K_("ckom","ckod","crob");g.R();g.K_("crez","czak");g.F("t","Наша Кібербаза");g.K_("ppush");g.V("m",40);g.sh("g");g.R();g.end("84")
