import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,104,sys.argv[1]);q=g.p
    X=lambda:q.input_value(".ms [data-f=code]")
    def c(s):g.F("code",s);g.R()
    def r(*a):
        s=X()
        for i in range(0,len(a),2):
            assert a[i] in s,(a[i],s);s=s.replace(a[i],a[i+1],1)
        c(s)
    P=lambda t:g.c(".ms-pred .chip:text-is(\"%s\")"%t)
    r("___","def","___","wins * 3","___","6","___","2");r("wins * 3","wins * 3 + draws");g.sh("a");g.N()
    g.R();r("rival)",'rival="суперник")');g.N()
    g.R();r("print(goals / games)","return goals / games");g.R();r("bonus(20)\n","extra = bonus(20)\n");g.sh("b");g.N()
    g.U(0,1,2,3,4,5);g.R();g.sh("c");g.K_("w3","out","w4","out","out","w5","out","out");g.sh("d");g.R()
    g.N()
    r("\n\n\n",'\n\ndef row(name, wins, draws):\n    return name\n');r("return name",'return f"{name}: {wins * 3 + draws}"');g.sh("e");g.end("104")
