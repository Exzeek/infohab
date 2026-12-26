import sys;sys.path.insert(0,"/home/claude/w")
from pyh import *
with sync_playwright() as p:
    g=S8(p,138,sys.argv[1]);h=H(g)
    g.R();g.sh("a");h.r("lower()","lower().strip()");h.r("strip()",'replace("!", "").strip()');h.r("___","9");h.r("[9]","[:9]");g.N()
    g.R();h.r("text.count","text.lower().count");h.r("___","split","___","len");g.sh("b");g.N()
    h.r("___","1","___",'"http"');g.sh("c");h.r(">= 1",">= 3");g.sh("d");g.N()
    h.r("___","8","___","-2:");h.r("* 8","* (len(phone) - 2)");g.sh("e");h.r("= login\n",'= login.replace(".", " ")\n');h.r('" ")\n','" ").title()\n');g.sh("f");g.end("138")
