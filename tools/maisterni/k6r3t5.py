import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,44,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    g.shot("44a");R(1);[C('[data-z=%s]'%i) for i in ("num","car","cat","ill","bdg")];g.pr(1);R(1);C('[data-z=cat]');C('[data-z=bdg]');g.shot("44b");R(1);C('[data-t=geo]');R(1);g.next()
    F=lambda k,v:(g.vis('[data-f=%s]'%k),q.fill('[data-f=%s]'%k,v))
    def Sn(v):F("r",v);C('[data-a=send]');q.wait_for_timeout(60);g.busy();g.pr(2)
    Sn("САМІ ВИ ГІРШІ ЗА ВСІХ!!");Sn("Ну і нехай буде так");F("r","Дякуємо! Запрошуємо в гості порівняти разом");C('[data-a=send]');q.wait_for_timeout(500);g.shot("44c");g.busy();g.pr(2);Sn("Дякуємо, перевіримо це разом із вчителькою");Sn("Ой не пишіть більше таке");C('[data-a=stop]');g.busy();g.pr(2);g.next()
    F("m","Я викладаю твоє фото");C('[data-a=send]');g.pr(3);F("m","Ілля, можна викласти це фото?");C('[data-a=send]');g.busy();g.shot("44d");C('[data-a=class]');g.pr(3);C('[data-a=del]');g.busy();g.pr(3);C('[data-a=pub]');g.busy();g.pr(3);C('[data-a=ask]');g.busy();F("a","Ганна Коваль");F("l","kukhnia-hanny.example");g.shot("44e");C('[data-a=pub]');g.busy();g.pr(3);g.next()
    for i in range(6):C('[data-l="%d"]'%i);C('[data-r="%d"]'%{4:5,5:4}.get(i,i))
    g.shot("44f");R(4);
    for i in (4,5):C('[data-l="%d"]'%i);C('[data-r="%d"]'%i)
    R(4);g.shot("44g");g.end("44")
