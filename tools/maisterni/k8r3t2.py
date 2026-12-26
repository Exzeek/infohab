import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,101,sys.argv[1]);q=g.p
    X=lambda:q.input_value(".ms [data-f=code]")
    def c(s):g.F("code",s);g.R()
    def r(*a):
        s=X()
        for i in range(0,len(a),2):
            assert a[i] in s,(a[i],s);s=s.replace(a[i],a[i+1],1)
        c(s)
    P=lambda t:g.c(".ms-pred .chip:text-is(\"%s\")"%t)
    P("26");g.R();g.sh("a");r("[1:]","[0:1]");r("[0:1]","[:2]");r("goals.remove(1)\n","goals.remove(1)\ngoals.remove(1)\n");g.N()
    r("___","4","___","26");r("\n\n",'\nteams.append("Сокіл")\npoints.append(6)\n');r("4)\nprint","len(teams))\nprint",'Очок:", 26','Очок:", sum(points)');g.sh("b");g.N()
    r(":\n\n",":\np = [9, 8, 5]\n");r("p = [9, 8, 5]","p.append(9)\np.remove(2)\np.sort()\np.reverse()");r("p.sort()\np.reverse()","p.sort(reverse=True)");g.sh("c");g.N()
    r("___","1","___","0","___","3","___","1");r("table[1]","table[0]","table[3]","table[2]");r("\n\n","\ntable[2][1] += 3\n\n");r("+= 3\n",'+= 3\ntable.append(["Рисі", 5])\n');g.sh("d");g.end("101")
