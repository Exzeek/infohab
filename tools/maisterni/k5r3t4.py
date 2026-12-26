import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,15,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    m=lambda c:C('[data-m="%s"]'%c)
    t=lambda n:C('[data-tab="%s"]'%n)
    R(1);t("Вставлення");m("tab");g.shot("Fa");C('[data-g="6-5"]');q.wait_for_timeout(500);R(1);m("tab");C('[data-g="7-6"]');q.wait_for_timeout(500);R(1);g.shot("Fb");g.next()
    g.shot("Fc");R(2);C('[data-c="0-6"]');m("cx");R(2);C('[data-c="6-1"]');m("rb");C('[data-c="7-2"]');q.fill("[data-f=cell]","Шахи");g.shot("Fd");R(2);m("au");R(2);g.shot("Fe");g.next()
    m("hd3");R(3);t("Макет");m("c");q.fill("[data-f=fav]","Борщ");R(3);q.fill("[data-f=fav]","Інформ");R(3);t("Конструктор таблиць");m("ze");g.shot("Ff");R(3);g.end("F")
