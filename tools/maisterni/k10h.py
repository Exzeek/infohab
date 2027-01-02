import sys;sys.path.insert(0,"/home/claude/w")
import shot,re
from wire10 import IDS as I10
shot.IDS.update({200+k:v for k,v in I10.items()})
from sc8 import *
class T(S8):
    def __init__(s,p,n,scr):
        super().__init__(p,200+n,scr);s.n="%02d"%n;s.N0=n;s.a=0
    def shot(s,n,full=False):s.p.screenshot(path="/home/claude/w/s10/%s-%s.png"%(n,s.scr),full_page=full)
    def im(s):
        s.a+=1;s.shot("%s-%d%s"%(s.n,s.k,chr(96+s.a)));s.ov()
    def ov(s):
        r=s.p.evaluate("""()=>{const o=[];document.querySelectorAll('.ms-stage .xa *,.ms-stage .tb *').forEach(e=>{if(e.closest('svg')||e.closest('.xl')&&!e.classList.contains('xl'))return;const q=getComputedStyle(e);if(e.classList.contains('xl')){if(e.scrollWidth>e.clientWidth+2)o.push('вшир '+e.innerText.slice(0,30));return}if(e.scrollHeight>e.clientHeight+3&&e.clientHeight>0&&q.display!=='inline'&&q.overflow!=='visible')o.push(e.className+' '+e.scrollHeight+'>'+e.clientHeight+' '+e.innerText.slice(0,40))});const w=document.documentElement.scrollWidth-innerWidth;if(w>0)o.push('сторінка ширша на '+w);return o}""")
        if r:print("  ~~ не вміщається",s.k,r[:3])
    def fx(s,v):s.F("fx",v)
    def P(s,t):s.c('.ms-pred .chip:text-is("%s")'%t)
    def tx(s,d,v):s.F(d,v)
    def ck(s):
        for i in range(s.p.locator('.ms input[data-c]').count()):
            l=s.p.locator('.ms input[data-c]').nth(i)
            if not l.is_checked():l.check()
    def bad(s):
        """очікуємо невдачу"""
        s.R();assert not s.p.locator(".ms-next").count(),"мало не зарахуватись: "+s.say()
    def good(s):
        s.R();assert s.p.locator(".ms-say.ok").count(),"мало зарахуватись: "+s.say()
    def N(s):
        assert s.p.locator(".ms-next").count(),"етап не закрито: "+s.say();s.shot("%s-%dz"%(s.n,s.k));s.ov();s.a=0;super().N()
    def fin(s):
        assert s.p.locator(".ms-next").count(),"етап не закрито: "+s.say();s.shot("%s-%dz"%(s.n,s.k));print(s.info());s.next();s.busy(25000);s.p.wait_for_timeout(300);s.shot(s.n+"-fin",True);r=s.info();print(r);assert s.p.evaluate("__LS.S.m.items.every(x=>x.done&&!x.skip)")
        if s.err:print("!!! помилки",s.err)
        print("ГОТОВО",s.N0,s.scr)
