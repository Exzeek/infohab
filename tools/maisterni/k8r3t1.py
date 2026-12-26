import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,100,sys.argv[1]);q=g.p
    X=lambda:q.input_value(".ms [data-f=code]")
    def c(s):g.F("code",s);g.R()
    def r(*a):
        s=X()
        for i in range(0,len(a),2):
            assert a[i] in s,(a[i],s);s=s.replace(a[i],a[i+1],1)
        c(s)
    P=lambda t:g.c(".ms-pred .chip:text-is(\"%s\")"%t)
    def t(a,b):g.F("a",a);g.F("b",b);g.R()
    t(2,1);t(16,1);t(15,3);g.sh("a");t(-1,2);t(2,2);g.N()
    g.F("n",4);g.R();g.F("n",3);g.sh("b");g.R();g.F("n",0);g.R();g.K_("mi");g.R();g.K_("mc");g.R();g.N()
    r("___","<","___","print");r("home <","home >");g.sh("c");r('господарі")\n\n','господарі")\nelif home == away:\n    print("Нічия")\n');g.N()
    r("___","1","___","15");r("< 1","< 0");g.sh("d");g.end("100")
