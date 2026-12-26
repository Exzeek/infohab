import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,78,sys.argv[1]);q=g.p
    X=lambda:q.input_value('.ms [data-f=code]')
    P=lambda t:g.c('.ms-pred .chip:text-is("%s")'%t)
    P("Синтаксична помилка");g.R();P("Помилка виконання");g.sh("a");g.R();P("Синтаксична помилка");g.R();g.N()
    g.R()
    for a,b in [("inpyt","input"),("level >= 3","level >= 3:"),("“Входь, ”",'"Входь, "'),('\nprint("Стій")','\n    print("Стій")')]:g.F("code",X().replace(a,b));g.R()
    g.sh("b");g.N()
    g.R();g.sh("c");g.F("code",X().replace("print(total // count)",'if count == 0:\n    print("Немає даних")\nelse:\n    print(total // count)'));g.R();g.N()
    g.R();g.F("code",X().replace("range(n)","range(1, n + 1)"));g.R();g.sh("d");g.N()
    g.R();g.F("code",X().replace("(150, 200)","(200, 150)"));g.R();g.F("code",X().replace("100, 20","101, 20"));g.R();g.R();g.F("code",X().replace("side * side","side * 4 + 1"));g.sh("e");g.R();g.end("78")
