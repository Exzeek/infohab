import sys;sys.path.insert(0,"/home/claude/w")
from sc6 import *
with sync_playwright() as p:
    g=S6(p,48,sys.argv[1]);q=g.p;C=g.C;A,N,T,O,R=g.A,g.N,g.T,g.O,g.R
    R(1);g.rm(3);g.sel(1);A("ifc","putb");O("red",0);O("r",1);g.out();R(1);A("els","putb");g.shot("48a");R(1);g.next()
    R(2);g.rm(6);g.sel(5);A("ifc","putb");O("rot",2);O("k",3);g.out();A("els","putb");g.shot("48b");R(2);g.next()
    A("ifvg","fan");N(30);R(3);N(29);g.shot("48c");R(3);A("ifvl","heat");N(15);R(3);A("ifvg","fan");N(24);R(3);g.out();A("els","say");R(3);g.next()
    A("ask","ifn","say");T("Скільки спиш годин?",0);T("Ти молодець, відпочинок є",1);g.out();A("els","say");T("Лягай сьогодні раніше",2);g.shot("48d")
    def talk(a,b):
        g.vis(".ms-go");q.click(".ms-go")
        for v in (a,b):q.wait_for_selector('[data-f=ask]',timeout=12000);q.fill('[data-f=ask]',v);q.click('[data-a=ask]');q.wait_for_timeout(100)
        g.busy(20000);g.pr(4)
    talk("12","13");talk("12","6");g.end("48")
