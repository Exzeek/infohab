import sys;sys.path.insert(0,"/home/claude/w")
from pyh import *
with sync_playwright() as p:
    g=S8(p,139,sys.argv[1]);h=H(g)
    h.r("___","choice","___","randint");h.r("menu =","import random\nmenu =");g.sh("a");g.R();h.r("\n\n","\nrandom.shuffle(guests)\n");g.N()
    h.r("___","statistics","___","avg");h.r("чек:\", avg","чек:\", math.ceil(avg)");g.sh("b");g.R();h.r("print(mean","print(median");g.N()
    h.r("___","days","___","sales","___","Продажі за тиждень");h.c(h.X()+"plt.show()\n");g.sh("c");g.N()
    def T(s):g.F("cmd",s);g.R()
    T("python main.py");T("pip install -r requirements.txt");g.F("req","matplotlib\n");T("pip list");T("pip install -r requirements.txt");g.sh("d");T("python main.py");g.sh("e");g.end("139")
