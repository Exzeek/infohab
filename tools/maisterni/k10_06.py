from k10h import *
import math
with sync_playwright() as p:
    g=T(p,6,sys.argv[1])
    def draw(k,x=.5,y=.5,r=.35):
        g.vis('.ms [data-k="pad"]');b=g.p.locator('.ms [data-k="pad"]').bounding_box();m=g.p.mouse
        pt=lambda a,c:(b["x"]+b["width"]*(x+a*r),b["y"]+b["height"]*(y+c*r))
        L=[[(math.cos(i/14*6.283),math.sin(i/14*6.283)) for i in range(15)]] if k==0 else [[(-.9,-.9),(0,0),(.9,.9)],[(.9,-.9),(0,0),(-.9,.9)]] if k==1 else [[(-.9,-.9),(.9,-.9),(.9,.9),(-.9,.9),(-.9,-.9)]]
        for l in L:
            m.move(*pt(*l[0]));m.down();[m.move(*pt(*q),steps=3) for q in l[1:]];m.up()
    g.im();g.R();draw(0);g.im();g.K_("k0");draw(0,.48);g.K_("k0");draw(1);g.K_("k1");draw(1,.52);g.K_("k1");draw(2);g.K_("k2");draw(2,.5,.47);g.K_("k2");g.im();g.good();g.N()
    g.im();g.K_("y0");draw(0);g.im();g.R();g.K_("cl");draw(0,.2,.22,.13);g.im();g.good();g.N()
    g.im();g.K_("as");g.bad();g.im();g.K_("as","ac");g.bad();g.K_("ar");g.good();g.N()
    g.P("Папером, через темне тло");g.im();g.R();g.im();g.put(0,"z0");g.put(2,"z1");g.bad();g.put(4,"z2");g.im();g.good();g.N()
    g.im();g.K_("alt");g.K_("ml");a=re.search(r"(\d+) %",g.say()).group(1);g.K_("md");g.im();g.F("a",a);g.F("b","папір");g.F("c","більше");g.bad();g.F("c","камінь на різному тлі");g.good();g.fin()
