import os,sys,json
from playwright.sync_api import sync_playwright
B=sys.argv[1];S=os.environ["SHOTS"]
GL=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]
def run(p,name,w,h,touch):
    b=p.chromium.launch(args=GL);c=b.new_context(viewport={"width":w,"height":h},has_touch=touch,is_mobile=touch,accept_downloads=True,device_scale_factor=1)
    pg=c.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]));pg.on("console",lambda m:errs.append("C "+m.text[:160]) if m.type=="error" else None)
    sh=lambda n:pg.screenshot(path=f"{S}/{name}-{n}.jpg",type="jpeg",quality=70)
    def st(): return pg.evaluate("()=>P3.strokes.map(o=>({k:o.userData.shape||(o.userData.solid?'solid':o.userData.arr?'line':o.userData.hero?'hero':'?'),p:o.position.toArray().map(v=>+v.toFixed(2)),s:+o.scale.x.toFixed(2),host:!!o.userData.host}))")
    pg.goto(B+"/prostir-3d/",wait_until="load");pg.wait_for_function("()=>window.P3",timeout=30000);pg.wait_for_timeout(1200);sh("00-start")
    box=pg.locator("#sp3").bounding_box();print(name,"stage",box)
    X=lambda u:box["x"]+box["width"]*u;Y=lambda v:box["y"]+box["height"]*v
    def drag(a,z,n=12):
        pg.mouse.move(X(a[0]),Y(a[1]));pg.mouse.down()
        for i in range(1,n+1): pg.mouse.move(X(a[0]+(z[0]-a[0])*i/n),Y(a[1]+(z[1]-a[1])*i/n))
        pg.mouse.up();pg.wait_for_timeout(250)
    def btn(s): pg.evaluate("s=>document.querySelector(s).click()",s);pg.wait_for_timeout(700)
    drag((.3,.7),(.7,.7));print("line",st())
    btn("[data-sm=shape]");btn("[data-sh=box]");pg.mouse.click(X(.5),Y(.5));pg.wait_for_timeout(300);print("box",st());sh("01-kubyk")
    btn("[data-sh=sphere]");pg.mouse.click(X(.5),Y(.3));pg.wait_for_timeout(300)
    btn("[data-sm=solid]");btn("[data-out=star]");pg.mouse.click(X(.75),Y(.35));pg.wait_for_timeout(400);print("star",st());sh("02-zirka")
    btn("[data-sm=move]");drag((.5,.5),(.35,.45));print("moved",st());sh("03-vybrano")
    drag((.9,.85),(.6,.75));print("rot",pg.evaluate("()=>[P3.rx,P3.ry]"));sh("04-povorot")
    btn("[data-sm=draw]");btn("[data-pl=grow]")
    btn("[data-sm=erase]");pg.mouse.click(X(.35),Y(.45));pg.wait_for_timeout(300);print("erase",st())
    btn("#bUndo");print("undo",st())
    # два пальці
    if touch:
        cd=c.new_cdp_session(pg);btn("[data-sm=draw]");btn("[data-pl=front]");n0=len(st());z0=pg.evaluate("()=>P3.cam.position.z")
        P=lambda a,q:[{"x":X(a[0]),"y":Y(a[1]),"id":0},{"x":X(q[0]),"y":Y(q[1]),"id":1}]
        cd.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":P((.45,.5),(.55,.5))})
        for i in range(8): cd.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":P((.45-.03*i,.5),(.55+.03*i,.5))});pg.wait_for_timeout(30)
        cd.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]});pg.wait_for_timeout(400)
        print("pinch: було деталей",n0,"стало",len(st()),"зум",z0,"→",pg.evaluate("()=>P3.cam.position.z"));sh("05-shchypok")
    pg.wait_for_timeout(900);n=len(st());pg.reload(wait_until="load");pg.wait_for_function("()=>window.P3");pg.wait_for_timeout(1200);print("reload",n,"→",len(st()));sh("06-pislia-perezavantazhennia")
    # герой
    pg.evaluate("""()=>{const c=document.createElement('canvas');c.width=c.height=400;const x=c.getContext('2d');x.lineWidth=8;x.lineJoin='round';x.strokeStyle='#222';const f=(p,c)=>{x.fillStyle=c;x.fill(p);x.stroke(p)};const P=()=>new Path2D();let p;
     p=P();p.ellipse(110,215,75,20,-.5,0,7);f(p,'#ffa94d');p=P();p.ellipse(290,215,75,20,.5,0,7);f(p,'#ffa94d');p=P();p.roundRect(145,290,36,95,16);f(p,'#4c6ef5');p=P();p.roundRect(219,290,36,95,16);f(p,'#4c6ef5');p=P();p.ellipse(200,240,68,75,0,0,7);f(p,'#ff6b6b');p=P();p.moveTo(140,70);p.lineTo(150,15);p.lineTo(185,50);p.closePath();f(p,'#ffa94d');p=P();p.moveTo(260,70);p.lineTo(250,15);p.lineTo(215,50);p.closePath();f(p,'#ffa94d');p=P();p.ellipse(200,110,78,68,0,0,7);f(p,'#ffa94d');
     x.fillStyle='#222';for(const a of[170,230]){x.beginPath();x.arc(a,105,11,0,7);x.fill()}x.beginPath();x.arc(200,125,22,.2,2.9);x.stroke();return P3.clear&&P3.addHero(c,'Котик')}""")
    pg.wait_for_timeout(700)
    pg.evaluate("()=>{P3.strokes.filter(o=>!o.userData.hero).forEach(o=>o.visible=false)}")
    for q,a in(("lyts",[0,0]),("bik",[0,1.0]),("zboku",[0,1.5])):
        pg.evaluate("a=>{P3.tr=null;P3.rx=a[0];P3.ry=a[1]}",a);pg.wait_for_timeout(500);sh("07-heroi-"+q)
    pg.wait_for_timeout(800);n=len(st());pg.reload(wait_until="load");pg.wait_for_function("()=>window.P3");pg.wait_for_timeout(1500);print("reload hero",n,"→",len(st()))
    if touch:
        pg.evaluate("()=>scrollTo(0,9999)");pg.wait_for_timeout(300);sh("08-panel-nyz")
    print("errs",errs);b.close()
with sync_playwright() as p:
    for a in(("pk",1366,768,False),("tel",390,844,True)):
        try: run(p,*a)
        except Exception as e: print("FAIL",a[0],str(e)[:600])
