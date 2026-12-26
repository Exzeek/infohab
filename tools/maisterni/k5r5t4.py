import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,28,sys.argv[1],1);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    A=lambda *a:[C('[data-a="%s"]'%x) for x in a]
    A("c+");R(1);A("r+");R(1);A("c+","c+","r+");g.shot("Ra");R(1);g.shot("Rb");A("c+","c+","c+","r+","r+");R(1) if 0 else None;A("r-") if 0 else None
    g.shot("Rc");R(1);A("c-");R(1);g.next()
    for i,x in enumerate(["klas","klas2","namet","palets"]):g.put(x,i)
    g.shot("Rd");R(2);C('.ms-l [data-dz="3"]');g.put("ozero",3);R(2);C('.ms-l [data-dz="1"]');g.put("vohnyshche",1);R(2);g.shot("Re");g.next()
    R(3);g.shot("Rf")
    def mv(i,dx,dy):
        g.still();b=q.locator('.kz-g [data-i="%d"]'%i).bounding_box();x=b["x"]+b["width"]/2;y=b["y"]+b["height"]/2;q.mouse.move(x,y);q.mouse.down();q.mouse.move(x+b["width"]*dx/2,y+b["height"]*dy/2);q.mouse.move(x+b["width"]*dx,y+b["height"]*dy);q.mouse.up()
    mv(0,0,.7);R(3);mv(1,.45,.7);mv(2,-.95,-.4);mv(3,-.5,-.5);R(3);g.shot("Rg");g.next()
    T=lambda a,b:(C('.kz-g [data-i="%d"]'%a),C('.kz-g [data-i="%d"]'%b))
    R(4);T(0,4);T(1,5);T(2,5);T(3,4) if 0 else None;g.shot("Rh");R(4)
    order=["hora","namet","ozero","riukzak","klas","vohnyshche"];N={"намет":"namet","вогнище":"vohnyshche","озеро":"ozero","гора":"hora","весь клас":"klas","рюкзак":"riukzak"}
    for i in range(6):
        cur=[N[q.locator('.kz-g [data-i="%d"]'%j).get_attribute("aria-label")] for j in range(6)]
        if cur[i]!=order[i]:T(i,cur.index(order[i]))
    R(4);g.shot("Ri");g.next()
    R(5);C('[data-s=l1]');C('[data-s=p0]');C('[data-s=p3]');C('[data-s=p0]');C('[data-s=b2]');C('[data-s=g2]');g.vis('[data-f=t]');q.fill('[data-f=t]','Похід 5-А класу');R(5);g.shot("Rj");C('.kz-g [data-i="3"]') if 0 else C('.kz-g [data-i="2"]');C('[data-s=p1]');R(5);g.shot("Rk")
    g.end("R")
