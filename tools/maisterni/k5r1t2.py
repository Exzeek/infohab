import sys;import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from shot import *
scr=sys.argv[1]
with sync_playwright() as p:
    g=G(p,2,scr);q=g.p;C=g.C
    g.shot("2a");B=lambda t:C('.ms-bank .ms-p:has-text("%s")'%t)
    B("Запускається");B("кнопку");print(g.go());g.shot("2b")
    C('.ms-scr li button[aria-label="Прибрати"]');C('.ms-scr li button[aria-label="Прибрати"]')
    for t in["кнопку","BIOS","Запускається","екран входу"]:B(t)
    print(g.go());g.shot("2c");g.next()
    C(".pk-ic[data-ic=doc]");print(g.say());g.shot("2d");C(".pk-w[data-w=doc] .x")
    C(".pk-bar .st");g.shot("2e");C("[data-m=paint]");print(g.say());C(".pk-w[data-w=paint] .x")
    C(".pk-ic[data-ic=bin]");C("[data-f=key]");g.shot("2f");C(".pk-btn.pr");print(g.say())
    C('.pk-bar [aria-label="Пошук"]');q.keyboard.type("каль");g.shot("2g");C("[data-m=calc]");print(g.say());C(".pk-bar .tr");print(g.say());g.shot("2h");g.next()
    def pw(k):
        C(".pk-bar .st");C("[data-m=pw]");
        if k=="lock":g.shot("2i")
        C("[data-m=%s]"%k);q.wait_for_timeout(80);q.wait_for_function("!document.querySelector('.ms-busy')");q.wait_for_timeout(700);print(k,g.say())
    pw("off");q.wait_for_timeout(1000)
    for k in["sleep","lock","re"]:pw(k)
    g.shot("2j");g.next()
    q.wait_for_timeout(200);b=q.locator("canvas.sy-key").bounding_box();q.mouse.move(b["x"]+20,b["y"]+20);q.mouse.down()
    for x,y in[(80,60),(150,20),(200,70),(120,50)]:q.mouse.move(b["x"]+x,b["y"]+min(y,b["height"]-5),steps=4)
    q.mouse.up();g.shot("2k");C("[data-a=file]");g.shot("2l");C('[data-m="Зберегти як"]');C("[data-f=doc]");q.fill(".sy-dl input","мій ключ");g.shot("2m");C("[data-a=save]");print(g.say());g.shot("2n");g.next()
    g.shot("2o");C(".pk-w[data-w=ad] .x");C('.pk-w[data-w=map] .mx:not(.pk-w)');g.shot("2p");C('.pk-w[data-w=map] .m');C('.pk-w[data-w=txt] .m');C('.pk-w[data-w=mus] .x');print(g.say());C('.pk-w[data-w=mus] .m');q.wait_for_timeout(100);print(g.say());g.shot("2q")
    C(".sy-door");[C("[data-n='%s']"%n) for n in"407"];print(g.say());g.shot("2r");g.next();C(".sy-door");[C("[data-l=%s]"%n) for n in"ВОКНІ"];q.wait_for_timeout(900);g.shot("2s");[C("[data-l=%s]"%n) for n in"ВІКНО"];q.wait_for_timeout(1500);q.wait_for_function("!document.querySelector('.ms-busy')");g.shot("2t")
    pw("off");print(g.info());g.next();q.wait_for_timeout(600);q.wait_for_function("!document.querySelector('.ms-busy')");g.shot("2z",True);print(g.info())
