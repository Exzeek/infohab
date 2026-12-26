import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,109,sys.argv[1]);q=g.p
    f=g.f;drag=g.dr
    g.R();W=dict(logo=(200,180,96),menu=(20,70,80),log=(120,130,76),tab=(10,180,130),nov=(170,15,96),kon=(110,95,104),cop=(215,65,94))
    P=dict(nov=(170,100),logo=(10,15),menu=(120,15),log=(230,15),tab=(10,70),kon=(10,180),cop=(200,180))
    for k,(x,y) in P.items():w=W[k];drag((w[0]+w[2]/2,w[1]+14),(x+w[2]/2,y+14),320,220)
    g.sh("a");g.R();g.N()
    g.R();f("a",x=225,y=30,w=90,h=55);f("b",x=225,y=95,w=90,h=55);g.sh("b");g.R();g.R();f("k",x=90,y=120,w=140,h=50);g.K_("fill18202f");g.R();g.R()
    for i,k in enumerate("abcd"):f(k,x=10+80*i,y=40,w=60,h=80)
    g.R();g.N()
    f("s",x=20,y=10,w=280,h=30);f("k",x=20,y=50,w=200,h=130);f("m",x=245,y=50,w=55,h=130);f("p",x=20,y=190,w=280,h=30);g.sh("c");g.R();f("k",w=205);g.R();g.N()
    g.R();g.K_("t1");g.R();g.sh("d");g.K_("tc");g.sh("e");g.R();g.K_("tc");g.sh("g");g.K_("t2");g.R();g.N()
    g.R();f("l",x=20,y=10);f("m",x=170,y=10,w=130);f("n",x=20,y=50,w=130,h=90);f("t",x=170,y=50,w=130,h=90);f("k",x=95,y=155,w=130,h=35);f("p",x=20,y=205,w=280);g.R();g.K_("Lk","fille03131");g.sh("f");g.R();g.end("109")
