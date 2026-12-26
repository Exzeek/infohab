import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,91,sys.argv[1]);q=g.p
    g.K_("rnov");g.R();g.K_("rnov","rekr");g.R();g.K_("rpyl","rssd");g.R();g.K_("rbat");g.sh("a");g.R();g.K_("rpro");g.R();g.K_("rpro","rkon","rzdt");g.R();g.N()
    g.K_("so");g.K_("all");g.U("h12");g.R();g.K_("ss");g.U("h12");g.sh("b");g.R();g.N()
    g.R();g.S("p","n");g.R();g.S("c","v");g.R();g.sh("c");g.S("c","t");g.R();g.N()
    g.F("w","1010");g.R()
    for w in ["1100","4а2б","#0000ff","ram","3","nfc"]:g.F("w",w);g.R()
    g.sh("d");g.end("91")
