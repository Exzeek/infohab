import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,9,sys.argv[1]);q=g.p;C=g.C
    def F(k,t):g.vis('[data-f="%s"]'%k);q.fill('[data-f="%s"]'%k,t)
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    g.shot("9a");F("fold","Нова папка");C('[data-a=mk]');g.pr(1);F("fold","Барабани");C('[data-a=mk]');g.pr(1);g.shot("9b")
    D=dict(hw="sch",win="bin",reh="clu",men="sch",sho="bin",dru="clu",trp="sch",cha="bin")
    C('[data-l=hw]');C('[data-dz=bin]');g.pr(1)
    for k,v in D.items():
        if k in("men","trp") and g.scr=="nout":g.drag('[data-l=%s]'%k,'[data-dz=%s]'%v)
        else:C('[data-l=%s]'%k);C('[data-dz=%s]'%v)
        g.pr(1)
        if k=="sho":g.shot("9c")
    C('[data-l=men]');g.pr(1);C('[data-l=trp]');g.pr(1);C('[data-l=hw]');C('[data-l=dru]');g.pr(1);g.shot("9d");g.next()
    def S(t):q.fill('.ib-h input',t);C('[data-a=go]');g.pr(2)
    C('[data-l="Котик"]');g.pr(2);S("соня");g.shot("9e");S("код шафка");C('[data-l="Шафка в роздягальні"]');F("ans","4037");C("[data-a=ok]");g.pr(2);F("ans","4073");C("[data-a=ok]");g.pr(2)
    S("екскурсія музей");C('[data-l="Екскурсія до музею"]');F("ans","85");C("[data-a=ok]");g.pr(2);S("кіно");C('[data-l="Квиток у кіно"]');g.shot("9f");F("ans","18:30");C("[data-a=ok]");g.pr(2);g.next()
    g.shot("9g");C('[data-k="5-11"]');F("name","Матч");C('[data-c=m]');R(3);C('[data-c=h]');R(3)
    C('[data-k="1-15"]');F("name","Репетиція");C('[data-c=d]');R(3);g.shot("9h");C('[data-k="2-15"]');R(3);g.shot("9i");g.end("9")
