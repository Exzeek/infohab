import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,41,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    F=lambda k,v:(g.vis('[data-f=%s]'%k),q.fill('[data-f=%s]'%k,v))
    F("n","Мій блог");C('[data-c=a1]');R(1);C('[data-c=t0]');R(1);F("n","Горох і компанія");R(1);C('[data-c=a0]');g.shot("41a");R(1);g.next()
    R(2);[C('[data-s="%d"]'%i) for i in (1,3,2)];g.shot("41b");R(2);C('[data-s="5"]');R(2);C('[data-s="2"]');R(2);g.next()
    C('[data-w="0"]');g.pr(3);R(3)
    for i,v in [(3,"маленька"),(3,"маленька,"),(6,"справжній!"),(9,"виріс"),(13,"Приходьте")]:C('[data-w="%d"]'%i);F("w",v);(v=="виріс" and g.shot("41c"));C('[data-a=ok]');g.pr(3)
    C('[data-p="1"]');R(3);C('[data-p="0"]');R(3);g.shot("41d");g.next()
    C('[data-a=del]');g.pr(4);F("r","Дуже скоро виросте");C('[data-a=re]');g.pr(4);F("r","Редиска росте близько семи днів");C('[data-a=re]');q.wait_for_timeout(200);g.shot("41e");g.busy();g.pr(4);C('[data-a=del]');g.busy();g.pr(4);C('[data-a=del]');g.busy();g.pr(4);C('[data-a=rep]');g.busy();g.pr(4);F("r","Дякуємо, вже виправили!");C('[data-a=re]');g.busy();g.pr(4);g.shot("41f");g.end("41")
