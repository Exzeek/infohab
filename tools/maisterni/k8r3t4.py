import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,103,sys.argv[1]);q=g.p
    X=lambda:q.input_value(".ms [data-f=code]")
    def c(s):g.F("code",s);g.R()
    def r(*a):
        s=X()
        for i in range(0,len(a),2):
            assert a[i] in s,(a[i],s);s=s.replace(a[i],a[i+1],1)
        c(s)
    P=lambda t:g.c(".ms-pred .chip:text-is(\"%s\")"%t)
    g.R();g.sh("a");r('>= 10:\n    print("Бронза")','>= 18:\n    print("Золото")','elif w >= 18:\n    print("Золото")','elif w >= 10:\n    print("Бронза")');g.N()
    r("___",'age >= 13 or doc == "так"');r('age >= 13 or doc == "так"','13 <= age <= 15 and doc == "так"');g.sh("b");g.N()
    g.U(0,1,2,3,4,5);g.R();g.sh("c");g.K_("w5","out","out");g.R();g.N()
    r("___","money > 100");r("money > 100","money < 100");r("    \n\n","    if our[i] >= they[i]:\n        wins += 1\n\n");r(">=",">");g.sh("d");g.end("103")
