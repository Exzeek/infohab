import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,14,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    m=lambda c:C('[data-m="%s"]'%c)
    t=lambda n:C('[data-tab="%s"]'%n)
    def mv(sel,dx,dy):
        g.still();g.vis(sel);g.still();b=q.locator(sel).first.bounding_box();x,y=b["x"]+b["width"]/2,b["y"]+b["height"]/2;q.mouse.move(x,y);q.mouse.down();q.mouse.move(x+dx/2,y+dy/2,steps=3);q.mouse.move(x+dx,y+dy,steps=3);q.mouse.up();q.wait_for_timeout(60)
    R(1);t("Вставлення");m("pic");g.shot("Ea");C("[data-f=mini]")
    for _ in range(10):m("bigger")
    R(1);m("pic");C("[data-f=kv]");mv("[data-h=e]",80,0);g.shot("Eb");R(1);m("pic");C("[data-f=kv]")
    pl=q.locator(".ly-pl").bounding_box();im=q.locator(".ly-i").bounding_box();mv("[data-h=c]",pl["width"]-im["width"],(pl["width"]-im["width"])*.6);R(1);g.shot("Ec");g.next()
    w=q.locator(".ly-i").bounding_box()["width"];h=q.locator(".ly-i").bounding_box()["height"]
    mv("[data-h=r]",-w*.4,0);g.shot("Ed");R(2);mv("[data-h=l]",w*.24,0);mv("[data-h=t]",0,h*.2);R(2);g.shot("Ee");C("[data-r='3']");g.pr(2);g.next()
    m("fr");g.shot("Ef");R(3);m("sq");R(3);m("sq");R(3);m("ti");g.shot("Eg");R(3);m("fr");R(3);m("be");g.shot("Eh");R(3);g.next()
    q.fill("[data-f=w]","Сил, натхнення і тихих перерв!");R(4);C('[data-o="З3"]');mv("[data-sh]",q.locator("[data-sh]").bounding_box()["width"]*.8,0);R(4);C('[data-o="К1"]');g.shot("Ei");R(4);g.end("E")
