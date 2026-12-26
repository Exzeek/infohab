from shot import *
class S8(G):
    def __init__(s,p,n,scr):
        super().__init__(p,n,scr);s.n=str(n);s.k=1
    def c(s,x):s.C('.ms '+x)
    def R(s,t=40000):s.vis(".ms-go");s.go(t);s.pr(s.k)
    def F(s,k,v):s.vis('.ms [data-f="%s"]'%k);s.p.fill('.ms [data-f="%s"]'%k,str(v))
    def S(s,k,v):s.vis('.ms [data-s="%s"]'%k);s.p.select_option('.ms [data-s="%s"]'%k,str(v))
    def V(s,k,v):s.vis('.ms [data-r="%s"]'%k);s.p.fill('.ms [data-r="%s"]'%k,str(v))
    def K_(s,*a):[s.c('[data-k="%s"]'%x) for x in a]
    def U(s,*a):[s.c('[data-u="%s"]'%x) for x in a]
    def B(s,*a):[(s.c(x),s.busy(),s.pr(s.k)) for x in a]
    def N(s):s.next();s.k+=1
    def sh(s,l):s.shot(s.n+l)
    def f(s,id,**a):
        s.K_("L"+id);[s.F("v"+k,v) for k,v in a.items()]
    def at(s,x,y,w=320,h=200):
        b=s.p.locator(".ms .vg svg").bounding_box();z=min(b["width"]/(w+12),b["height"]/(h+12));return b["x"]+b["width"]/2+(x-w/2)*z,b["y"]+b["height"]/2+(y-h/2)*z
    def dr(s,a,b,w=320,h=200):
        q=s.p;s.vis(".ms .vg svg");q.mouse.move(*s.at(*a,w,h));q.mouse.down();q.mouse.move(*s.at((a[0]+b[0])/2,(a[1]+b[1])/2,w,h));q.mouse.move(*s.at(*b,w,h),steps=3);q.mouse.up();q.wait_for_timeout(60)
    def X(s):return s.p.input_value(".ms [data-f=code]")
    def W(s,t):
        s.vis(".ms [data-f=code]");s.p.fill(".ms [data-f=code]",t);s.p.wait_for_timeout(120)
    def r(s,*a):
        x=s.X()
        for i in range(0,len(a),2):
            assert a[i] in x,(a[i],x);x=x.replace(a[i],a[i+1],1)
        s.W(x)
    def T3(s,x,y,z):
        "торкнутися точки 3D-світу"
        s.vis(".t9 canvas");s.still();q=s.p.evaluate("p=>{const c=document.querySelector('.t9 canvas'),r=c.getBoundingClientRect(),v=c._T.proj(p);return [r.left+v[0],r.top+v[1]]}",[x,y,z]);s.p.wait_for_timeout(40)
        (s.p.touchscreen.tap if s.scr in("plan","tel","mal","m412") else s.p.mouse.click)(*q);s.p.wait_for_timeout(60)
    def turn(s,dx,dy=0):
        s.vis(".t9 canvas");s.still();b=s.p.locator(".t9 canvas").bounding_box();x=b["x"]+b["width"]/2-dx/2;y=b["y"]+b["height"]/2-dy/2;m=s.p.mouse;m.move(x,y);m.down();m.move(x+dx/2,y+dy/2,steps=3);m.move(x+dx,y+dy,steps=3);m.up();s.p.wait_for_timeout(60)
