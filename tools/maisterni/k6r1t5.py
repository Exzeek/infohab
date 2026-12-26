import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,34,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    O=lambda i,t=None,v=None:(C('.dz-m [data-o=%s]'%i),t and C('.dz-b [data-t=%s]'%t),v and C('.dz-po [data-v="%s"]'%v))
    R(1);g.shot("34a");O("p","prop");R(1);g.shot("34b");O("n","note");R(1);q.fill('[data-f=v]','500');g.shot("34c");R(1);O("a","col","#c2255c");R(1);g.next()
    C('[data-k=D]');g.pr(2);q.wait_for_timeout(600);g.shot("34d")
    for k in ["F5","R","R","L","B","B","E"]:C('[data-k=%s]'%k);g.pr(2);(k=="B" and g.shot("34e"))
    g.next();R(3);[C('[data-m="0"]') for _ in range(2)];[C('[data-m="1"]') for _ in range(3)];[C('[data-m="3"]') for _ in range(2)];R(3);C('[data-p="4"]');C('[data-p="4"]');R(3);g.shot("34f");C('[data-p="2"]');R(3);g.next()
    R(4);[ (g.vis('[data-f=%s]'%k),q.fill('[data-f=%s]'%k,v)) for k,v in [("t","Чому я граю в баскетбол"),("a","Команда тримає разом і навчає довіряти"),("b","Рух додає сил"),("c","Перемога любить тренування"),("q","А що граєш ти?")]];C('[data-a=h2]');R(4);q.fill('[data-f=a]','Команда тримає разом');g.vis(".ms-go");q.click(".ms-go");q.wait_for_timeout(700);g.shot("34g");g.busy();g.pr(4);g.shot("34h");g.end("34")
