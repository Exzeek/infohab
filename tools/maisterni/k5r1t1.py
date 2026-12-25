import sys;import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from shot import *
scr=sys.argv[1]
with sync_playwright() as p:
    g=G(p,1,scr);T=scr in("plan","tel","mal");mv=g.tap if T else g.drag
    I=lambda k:'.ms-it[data-id="%s"]'%k;Z=lambda k:'.ms-stage [data-dz="%s"]'%k
    g.shot("1a");print(g.go())
    mv(I("ram"),Z("cpu"));print(g.say())
    for k in["psu","cpu","ram","gpu","ssd"]:
        mv(I(k),Z(k));print(k,g.say()[:60],"|",g.go()[:90])
        if k=="cpu":g.shot("1b")
    g.shot("1c");mv(I("cool"),Z("cpu"));print(g.go());g.shot("1d");g.next()
    A=[("mic",0),("print",1),("touch",2),("usb",3),("cam",0)]
    mv(I("spk"),Z("port"));g.p.click(".zb-dir button >> nth=1");print(g.go())
    for n,(k,d) in enumerate(A):
        mv(I(k),Z("port"));g.p.click(".zb-dir button >> nth=%d"%d)
        if n==1:g.shot("1e")
        print(k,g.go(30000)[:110])
        if n==1:g.shot("1f")
    g.shot("1g");g.next();print(g.go());g.shot("1h")
    mv(I("gpu"),Z("gpu"));print(g.go());mv(I("ram"),Z("ram"));print(g.go());print(g.go());g.shot("1i");mv(I("cool"),Z("cpu"));print(g.go())
    mv(I("desk"),Z("place"));g.shot("1j");print(g.go())
    for k in["lap","serv","mono"]:
        mv(I(k),Z("place"));print(k,g.go()[:100])
        if k=="lap":g.shot("1k")
    print(g.info());g.next();g.p.wait_for_timeout(5000);g.p.wait_for_function("!document.querySelector('.ms-busy')",timeout=20000);g.shot("1z",True);print(g.info())
