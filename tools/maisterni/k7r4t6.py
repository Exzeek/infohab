import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,77,sys.argv[1]);q=g.p
    X=lambda:q.input_value('.ms [data-f=code]')
    P=lambda t:g.c('.ms-pred .chip:text-is("%s")'%t)
    P("Швидкий");g.R();P("Середній");g.R();g.R();g.F("code",X().replace("500","50"));g.R();g.N()
    g.R();x=X();g.F("code",x+'elif energy <= 60:\n    print("Економ")\nelse:\n    print("Норма")\n');g.R();g.F("code",x+'elif energy < 60:\n    print("Економ")\nelse:\n    print("Норма")\n');g.sh("a");g.R();g.sh("b");g.N()
    x=X();g.F("code",x.replace("___","150",1).replace("___","random.randint(5, 25)",1));g.R();g.F("code",x.replace("___","random.randint(0, 300)",1).replace("___","random.randint(5, 25)",1));g.R();g.sh("c");x=X();g.F("code",x.replace("___","r > 15",1).replace("___","(255, 220, 0)",1));g.R();g.sh("d");g.N()
    x=X();g.F("code",x.replace("___","УВАГА: ЩИТ!",1).replace("___","(255, 80, 80)",1).replace("___","(100, 100)",1));g.R();g.F("code",X().replace("(100, 100)","(200, 150)"));g.R();g.sh("e");g.N()
    x=X();g.F("code",x.replace("___","True",1).replace("___","5",1));g.R();g.F("code",x.replace("___","event.key == pygame.K_RETURN",1).replace("___","5",1));g.R();g.sh("f");g.end("77")
