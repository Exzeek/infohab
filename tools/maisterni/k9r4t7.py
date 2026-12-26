import sys;sys.path.insert(0,"/home/claude/w")
from pyh import *
with sync_playwright() as p:
    g=S8(p,142,sys.argv[1]);h=H(g)
    for v in ("5","11","10","0"):g.F("v",v);g.R()
    g.sh("a");g.F("v","дві");g.R();g.N()
    g.R();h.c(h.X()+"assert total([20, 20]) == 40\n");g.sh("b");h.c(h.X()+"assert total([]) == 0\n");g.N()
    g.R();g.sh("c");h.r("s = c","s = s + c");h.r("n = 1","n = 0");g.R();h.r("    return","    if len(checks) == 0:\n        return 0\n    return");g.N()
    for a in ("2","тйаБ","8","5","8","2"):g.F("b",a);g.R()
    g.N();g.R();g.sh("d");h.r("s = sum(prices) * 0.9","s = sum(prices)");h.r("sum(prices)\n","sum(prices)\n    if school:\n        s = s * 0.9\n");g.sh("e");g.end("142")
