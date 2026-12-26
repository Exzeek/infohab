import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,59,sys.argv[1]);q=g.p
    b=lambda *a:g.B(*['[data-k=%s]'%x for x in a])
    g.put("d","nb");b("cop");g.put("d","sv");g.pr(1);g.put("d","nb");b("cop","ej");g.sh("a");g.put("d","sv");b("pas");g.N()
    g.U(0,1,2);g.R();g.U(1,3);g.sh("b");g.R();g.N()
    g.R();g.U(0);g.R();g.sh("c");g.U(1);g.R();g.U(2);g.R();g.N()
    g.U(4);g.R();g.U(2);g.R();g.U(3);g.R();g.sh("d");g.U(2);g.R();g.N()
    g.R();g.U(1,2,2,3);g.sh("e");g.R();g.N()
    g.F("w","марха");g.R();g.F("w","Хмара");g.R();g.end("59")
