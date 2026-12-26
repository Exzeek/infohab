import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,65,sys.argv[1]);q=g.p
    u=lambda *a:[(g.c('[data-u="%s"]'%x),q.wait_for_timeout(120),g.pr(g.k)) for x in a]
    u("p","u","h","a");g.sh("a");u("d","c");g.N()
    b=lambda *a:g.B(*['[data-k=%s]'%x for x in a]);b("go");g.U(0);g.R();b("c","go","m","go");g.sh("b");g.U(0);g.R();g.U(1);g.R();g.N()
    g.U(0,1,2);g.R();g.U(1,3);g.R();g.F("c0","Олена Сніг");g.R();g.F("c0","Олена Сніг, CC BY");g.F("c3","Том Рей, CC BY-NC");g.sh("c");g.R();g.N()
    g.F("t","ШОК! Пінгвіна не було");g.F("f","Фото зробили давно зовсім не тут");g.R();g.F("t","Пінгвін у Дніпрі: це фейк");g.R();g.F("f","Фото зроблено 2019 року в полярній експедиції");g.R();g.K_("o","x");g.sh("d");g.R();g.K_("x");g.R();g.end("65")
