import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,86,sys.argv[1]);q=g.p
    g.S("c","b");g.S("r","d");g.S("d","b");g.S("a","a");g.R();g.S("r","c");g.sh("a");g.R();g.S("c","a");g.S("r","a");g.S("d","b");g.R();g.S("r","b");g.R();g.N()
    g.K_("d");g.pr(2)
    for k in "fdrfdra":g.K_(k);g.busy()
    g.sh("b")
    for k in "fdw":g.K_(k);g.busy()
    g.pr(2);g.N()
    for i,(o,a) in enumerate([("ВЗЯТИ",10),("ДОДАТИ",11),("ВІДНЯТИ",12),("ЗАПИСАТИ",10)]):g.S("o%d"%i,o);g.S("a%d"%i,a)
    g.R();g.S("a3",13);g.sh("c");g.R()
    for i,(o,a) in enumerate([("ВЗЯТИ",10),("ДОДАТИ",10),("ЗАПИСАТИ",13)]):g.S("o%d"%i,o);g.S("a%d"%i,a)
    g.R();g.N()
    for k,z in [("vid","s"),("win","s"),("tab","r"),("kop","h"),("br","r"),("ed","s")]:g.put(k,z)
    g.sh("d");g.R();g.U("ivid");g.put("vid","h");g.R();g.sh("e");g.end("86")
