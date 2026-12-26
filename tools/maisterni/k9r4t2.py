import sys;sys.path.insert(0,"/home/claude/w")
from pyh import *
with sync_playwright() as p:
    g=S8(p,137,sys.argv[1]);h=H(g)
    g.K_("ok");g.sh("a");g.K_("sw","sw","sw","ok","sw","ok");g.sh("b");g.R();g.N()
    g.K_("ab");g.R();g.sh("c");g.K_("az");g.R();g.K_("az");g.R();g.K_("ai");g.R();g.N()
    g.R();h.r("(sales)","(sales, reverse=True)");g.sh("d");g.R();h.r("reverse=True","key=lambda d: d[1], reverse=True");g.N()
    h.r("___","a[j] < a[j + 1]","___","a[j + 1]","___","a[j]");h.r("a[j] <","a[j] >");g.sh("e");g.R();h.r("a[j] = a[j + 1]\n            a[j + 1] = a[j]","a[j], a[j + 1] = a[j + 1], a[j]");g.end("137")
