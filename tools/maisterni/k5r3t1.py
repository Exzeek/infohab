import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,12,sys.argv[1]);q=g.p;C=g.C
    def F(k,t):g.vis('[data-f="%s"]'%k);q.fill('[data-f="%s"]'%k,t)
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    m=lambda c:C('[data-m="%s"]'%c)
    g.shot("Ca");R(1);m("save");g.shot("Cb");F("nm","Афіша ярмарку");q.select_option('[data-f=ty]',"png");C("[data-a=sv]");R(1);g.shot("Cc");m("save");q.select_option('[data-f=ty]',"docx");C("[data-a=sv]");R(1);m("save");q.select_option('[data-f=ty]',"pdf");C("[data-a=sv]");R(1);g.next()
    R(2);C("[data-b=h]");q.select_option('[data-m=fs]',"36");R(2);C("[data-b=h]");m("b");m("al-c");g.shot("Cd");R(2);g.shot("Ce");g.next()
    F("my","кекс із гарбузом");C("[data-a=add]");C("[data-b=a]");m("shift");C("[data-b=m]");m("bul");g.shot("Cf");R(3);C("[data-b=a]");m("shift");C("[data-b=m]");m("num");R(3);g.shot("Cg");g.next()
    if g.scr=="nout":q.keyboard.press("Control+a");g.pr(4);q.keyboard.press("Control+l");g.pr(4);q.keyboard.press("Control+j");g.pr(4);q.keyboard.press("Control+e");q.keyboard.press("Control+s");g.pr(4);C('[data-k=ctrl]');C('[data-k=n]');g.pr(4)
    else:
        C('[data-k=a]');g.pr(4)
        for k in "awjesn":C('[data-k=ctrl]');C('[data-k=%s]'%k);q.wait_for_timeout(1000 if k=="w" else 0);g.pr(4)
    g.shot("Ch");g.end("C")
