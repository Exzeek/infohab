import sys,os,importlib.util
sys.argv=[sys.argv[0],sys.argv[1]]
sp=importlib.util.spec_from_file_location("rt","tools/ryukzak_test.py");m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
from playwright.sync_api import sync_playwright
HERO="""()=>{const c=document.querySelector('#drawCv'),x=c.getContext('2d');x.lineWidth=12;x.strokeStyle='#1b1e28';x.lineJoin='round';const E=(a,b,r,s,f)=>{x.beginPath();x.ellipse(a,b,r,s,0,0,7);x.fillStyle=f;x.fill();x.stroke()};const R=(a,b,w,h,f)=>{x.beginPath();x.roundRect(a,b,w,h,24);x.fillStyle=f;x.fill();x.stroke()};
 R(180,390,50,100,'#4c6ef5');R(282,390,50,100,'#4c6ef5');R(160,240,192,170,'#40c057');R(100,250,56,110,'#fab005');R(356,250,56,110,'#fab005');E(256,150,110,96,'#fab005');E(216,140,16,20,'#fff');E(296,140,16,20,'#fff');E(220,144,4,6,'#1b1e28');E(300,144,4,6,'#1b1e28');x.beginPath();x.arc(256,170,40,.3,2.8);x.stroke();x.beginPath();x.moveTo(256,54);x.lineTo(256,20);x.stroke();E(256,18,12,12,'#e03131')}"""
def hero(pg):
    pg.evaluate("document.querySelector('#bHero').click()");pg.wait_for_timeout(500);pg.evaluate(HERO);pg.evaluate("document.querySelector('#ok').click()");pg.wait_for_timeout(2500)
def go(t,name,land=False,scheme=None):
    pg=t.ctx.new_page()
    if scheme: pg.emulate_media(color_scheme=scheme)
    pg.goto(m.BASE+"/seredovyshcha/multstudiia/");pg.wait_for_function("()=>window.__MS&&window.__MS.D");pg.wait_for_timeout(1500)
    pg.evaluate("()=>{try{sessionStorage.setItem('pctip-x','1')}catch(e){};document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelectorAll('.pc-tip,#pcTip').forEach(d=>d.remove());document.querySelectorAll('body>div').forEach(d=>{if(/На комп.ютері/.test(d.textContent))d.remove()})}")
    pg.evaluate("()=>{document.querySelector('#bBg').click();document.querySelector('#dlgB [data-k=meadow]').click()}");hero(pg)
    pg.evaluate("()=>{const D=window.__MS.D;D.actors[0].x=-1;D.actors[0].z=1.5}")
    S=lambda n:(pg.wait_for_timeout(700),t.shot(pg,f"x-{name}-{n}"))
    if name=="pk":
        S("0");m.slide(pg,"#rotS",50);S("50");m.slide(pg,"#rotS",90);S("90");m.slide(pg,"#rotS",150);S("150");return pg
    pg.evaluate("document.querySelector('[data-ds=her]').click()");m.slide(pg,"#rotS",45);S("heroi")
    pg.evaluate("()=>{document.querySelector('[data-ds=an]').click();['floss','flip'].forEach(a=>document.querySelector('#pal [data-a='+a+']').click())}");S("anim")
    pg.evaluate("document.querySelector('[data-ds=sc]').click()");S("scena")
    pg.evaluate("document.querySelector('[data-ds=tsk]').click()");S("zavd")
    pg.evaluate("document.querySelector('#bRec').click()");S("vikno");pg.evaluate("document.querySelector('#rGo').click()");pg.wait_for_function("()=>document.querySelector('#hint').textContent.includes('Крути камеру')",timeout=30000);S("ziomka")
    return pg
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    for n,w,h,tc,sc in (("pk",1280,860,False,None),("tel",390,844,True,None),("mal",360,640,True,"dark"),("bik",844,390,True,None),("plan",1180,820,True,"dark")):
        t=m.T(b,w,h,tc)
        try: go(t,n,scheme=sc)
        except Exception as e: print("❌",n,str(e)[:300])
        if t.errs: print("JavaScript:",n,t.errs[:3])
        t.close()
    t=m.T(b,390,844,True);pg=t.page("/barvynka/");pg.wait_for_timeout(1500);pg.evaluate("document.querySelector('#mBlank').click()");pg.wait_for_timeout(1200);pg.evaluate("document.querySelector('[data-tool=line]').click()");pg.wait_for_timeout(500);t.shot(pg,"x-barv-tel");t.close()
    b.close()
