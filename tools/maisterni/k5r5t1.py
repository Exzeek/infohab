import sys;sys.path.insert(0,"/home/claude/w")
from shot import *
with sync_playwright() as p:
    g=G(p,25,sys.argv[1]);q=g.p;C=g.C
    def R(n):g.vis(".ms-go");g.go();g.pr(n)
    C('[data-id=kit]');C('[data-z=Більше]');C('[data-z=Більше]');C('[data-z=Більше]');g.shot("Oa")
    g.put("zirka",0);g.pr(1)
    for a,b in [("kit",0),("logo",1),("tan",0),("zirka",1),("selfi",0),("lyst",1)]:g.put(a,b);g.pr(1)
    g.shot("Ob");g.next()
    for i in [9,10,13,14,16,23,18,25,34,43,44,37,30]:
        q.locator('.fm-px [data-i="%d"]'%i).click(force=True) if g.scr=="nout" else q.locator('.fm-px [data-i="%d"]'%i).tap(force=True)
        if i==25:C('[data-c="4"]')
    R(2);q.fill('[data-f=n]','16');R(2);C('.ms-po button >> nth=0');R(2);q.fill('[data-f=n]','64');g.shot("Oc");g.vis(".ms-go");q.click(".ms-go");q.wait_for_timeout(1500);g.shot("Od");g.busy();g.pr(2);g.next()
    q.fill('[data-f=w]','500');R(3);g.shot("Oe");q.fill('[data-f=h]','500');R(3)
    b=q.locator('.fm-fr').bounding_box();q.mouse.move(b["x"]+b["width"]/2,b["y"]+b["height"]/2);q.mouse.down();q.mouse.move(b["x"]-250,b["y"]+40,steps=6);q.mouse.up();q.fill('[data-f=w]','50');q.fill('[data-f=h]','50');R(3);g.shot("Of");q.fill('[data-f=w]','500');q.fill('[data-f=h]','500');R(3);g.shot("Og");g.next()
    for i,(w,o) in enumerate([("PNG","SVG"),("PNG","GIF"),("PNG","JPEG"),("GIF","TIFF")]):
        C('[data-v=%s]'%w);R(4);g.shot("Oh%d"%i);C('[data-v=%s]'%o);R(4)
    g.shot("Oi");g.next()
    C('[data-a=kolo]');C('[data-t=plus]');C('[data-t=plus]');C('[data-t=plus]');C('[data-a=zirka]');C('[data-t=col]');g.shot("Oj");C('[data-v="#f59f00"]');C('[data-a=t]');C('[data-t=ed]');q.fill('[data-f=ed]','5-А');R(5);g.shot("Ok")
    if not q.query_selector(".ms-next"):
        C('[data-o] >> nth=2');C('[data-t=col]');C('[data-v="#ffffff"]');R(5)
    g.shot("Ol");g.end("O")
