import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,67,sys.argv[1]);q=g.p
    def a(u,k):g.U(u);g.K_(k);g.busy();g.pr(g.k)
    a("h","big");a("d","near");a("h","big");a("m","align");g.sh("a");a("b","same");g.N()
    g.R();g.sh("b")
    m=lambda x:g.c('.st-l [data-m="%s"], .ms [data-m="%s"]'%(x,x))
    b=lambda x:q.click('.wd-a [data-b=%s]'%x)
    m("f-t")
    for x in "a b h t s".split():b(x);m("clr");b(x)
    for x in "ab":b(x);m("al-r");b(x)
    g.R();b("h");m("al-c");b("h");b("t");m("al-j");m("ind");b("t");g.sh("c");g.R();g.N()
    g.K_("cur");g.R()
    for i,x in enumerate(["serif","sans","mono"]):g.K_(x);g.sh("def"[i]);g.R()
    g.N()
    g.F("h","Прив чел");g.F("t","Го знімати фільм разом з нами");g.F("e","бувай");g.R()
    g.F("h","Добрий день, колеги!");g.F("t","Пропонуємо зняти разом фільм про обидві школи у січні");g.F("e","Дякуємо, чекаємо на відповідь.");g.sh("g");g.R();g.end("67")
