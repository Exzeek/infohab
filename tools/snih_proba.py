import sys,json
from playwright.sync_api import sync_playwright
B="https://urokinfo.com.ua";J=sys.argv[1];bad=[]
def ck(n,ok,x=""):
    print("CHECK","OK " if ok else "BAD",J,n,x,flush=True)
    if not ok: bad.append(n)
DEV={"pk":(1366,768,"light",0,"chromium"),"pkt":(1440,900,"dark",0,"chromium"),"monitor":(1920,1080,"light",0,"chromium"),"tel":(390,844,"light",1,"chromium"),"tel360":(360,640,"dark",1,"chromium"),
 "plan":(768,1024,"light",1,"chromium"),"plan2":(1024,768,"light",1,"chromium"),"iphone":(390,844,"light",1,"webkit"),"ipad":(820,1180,"light",1,"webkit"),"ff":(1280,720,"light",0,"firefox")}
S="SNIH.state()"
def shot(g,n,clip=None):
    kw={"path":f"/tmp/shots/{J}-{n}.jpg","type":"jpeg","quality":72}
    if clip: kw["clip"]=clip
    g.screenshot(**kw)
def band(g,w):
    b=g.locator(".snC").bounding_box();return {"x":0,"y":max(0,b["y"]-70),"width":w,"height":b["height"]+130}
def until(g,cond,ms=30000):
    try: g.wait_for_function(cond,timeout=ms);return True
    except Exception as e: return False
with sync_playwright() as p:
    if J in DEV:
        w,h,cs,t,eng=DEV[J];b=getattr(p,eng).launch()
        kw=dict(viewport={"width":w,"height":h},color_scheme=cs,has_touch=bool(t),device_scale_factor=2 if t else 1,service_workers="block",locale="uk-UA",timezone_id="Europe/Kyiv")
        if t and eng!="firefox": kw["is_mobile"]=True
        c=b.new_context(**kw);g=c.new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)))
        g.goto(B+"/",wait_until="load");ck("з'явився",until(g,"window.SNIH&&document.querySelector('.snC')",8000))
        until(g,S+".st=='hint'",9000);g.wait_for_timeout(500);shot(g,"0-pidkazka",band(g,w));until(g,S+".st=='go'",11000);g.wait_for_timeout(1800);shot(g,"1");shot(g,"2-robota",band(g,w))
        o=g.evaluate("""()=>{const c=document.querySelector('.snC').getBoundingClientRect(),l=document.getElementById('lead').getBoundingClientRect(),R=document.documentElement;return{gap:Math.round(c.top-l.bottom),ov:R.scrollWidth-R.clientWidth,mt:document.querySelector('.doors').style.marginTop,pl:SNIH.state().pl}}""")
        ck("не заступає текст, нема прокрутки вбік",o["gap"]>=-1 and o["ov"]<=0,json.dumps(o))
        s0=g.evaluate(S+".snow")
        until(g,S+".st=='toss'",9000);g.wait_for_timeout(60);shot(g,"3-kydok",band(g,w))
        if o["pl"]>1 and w==1366:
            if until(g,S+".st=='jump'",30000): g.wait_for_timeout(250);shot(g,"4-strybok",band(g,w))
        ok=until(g,S+".st=='rest'",50000);g.wait_for_timeout(700);s1=g.evaluate(S);ck("прибрав і відпочиває",ok and (s1["snow"]<s0*.35 or eng=="webkit" and s1["left"]==0),f"{s0:.0f} -> {s1['snow']:.0f}")
        shot(g,"5-vidpochynok",band(g,w))
        q=g.evaluate("""()=>{const r=document.querySelector('.snB').getBoundingClientRect(),l=document.getElementById('lead').getBoundingClientRect(),d=document.querySelector('.doors').getBoundingClientRect();return{t:document.querySelector('.snB').textContent,l:Math.round(r.left),r:Math.round(innerWidth-r.right),over:Math.round(l.bottom-r.top),card:Math.round(r.bottom-d.top)}}""")
        ck("бульбашка в межах екрана",q["l"]>=0 and q["r"]>=0 and q["over"]<=0 and q["card"]<=10,json.dumps(q,ensure_ascii=False))
        # підсипати сніг
        bx=g.locator(".snC").bounding_box();x=g.evaluate(S+".x");tx=bx["x"]+(bx["width"]*.8 if x<bx["width"]*.45 else bx["width"]*.16)
        if o["pl"]>1 and x>bx["width"]*.45: tx=bx["x"]+bx["width"]*.7 if x>bx["width"]*.8 else tx
        for i in range(4): (g.touchscreen.tap if t else g.mouse.click)(tx+i*7,bx["y"]+bx["height"]-22);g.wait_for_timeout(90)
        g.wait_for_timeout(330);shot(g,"6-pidsypaly",band(g,w))
        ck("іде прибирати підсипане",until(g,S+".st=='go'",5000));ck("прибрав підсипане",until(g,S+".st=='rest'",30000))
        g.wait_for_timeout(300);x=g.evaluate(S+".x");(g.touchscreen.tap if t else g.mouse.click)(bx["x"]+x,bx["y"]+bx["height"]-34);g.wait_for_timeout(260);ck("дотик до сніговика",g.evaluate(S+".st")=="tick");shot(g,"7-loskit",band(g,w))
        # код вводиться, сніговик стоїть
        g.fill("#codeIn","827");g.locator("#codeIn").focus();g.wait_for_timeout(200);a=g.evaluate(S+".x");g.wait_for_timeout(500);ck("стоїть, поки вводять код",a==g.evaluate(S+".x"))
        ck("без помилок",not er,str(er))
        b.close()
    elif J=="umovy":
        b=p.chromium.launch();mk=lambda **k:b.new_context(viewport={"width":1280,"height":800},service_workers="block",locale="uk-UA",timezone_id="Europe/Kyiv",**k)
        c=mk(reduced_motion="reduce");g=c.new_page();g.goto(B+"/");g.wait_for_timeout(1500);s=g.evaluate(S);a=g.evaluate("document.querySelector('.snC').toDataURL().length");shot(g,"menshe-ruhu");ck("менше руху: стоїть нерухомо",not s["run"] and s["st"]=="rest" and a>5000,json.dumps(s));c.close()
        c=mk();g=c.new_page();rq=[];g.on("request",lambda r:rq.append(r.url))
        for u in("/3-klas/","/3-klas/rozdil-1/","/pult/","/a/8YwUCGEUsPDQuNPqHhQejG/","/seredovyshcha/","/kontrol/" ,"/?season=off","/?season=unity"):
            rq.clear();g.goto(B+u);g.wait_for_timeout(400);ck("нема на "+u,not any("snihovyk" in x for x in rq) and not g.evaluate("!!document.querySelector('.snC')"))
        g.goto(B+"/");until(g,"document.querySelector('.snC')&&"+S+".st=='go'",12000)
        g.click(".un .xs");g.wait_for_timeout(200);ck("❄ ховає",not g.evaluate("!!document.querySelector('.snC')") and g.evaluate("document.querySelector('.doors').style.marginTop")=="");shot(g,"vymkneno")
        g.reload();g.wait_for_timeout(900);ck("лишається схованим",not g.evaluate("!!document.querySelector('.snC')"))
        g.click(".un .xs");ck("❄ повертає",until(g,"document.querySelector('.snC')&&"+S+".st=='go'",12000))
        g.evaluate("scrollTo(0,1500)");g.wait_for_timeout(400);ck("не видно: не працює",not g.evaluate(S+".run"));g.evaluate("scrollTo(0,0)");g.wait_for_timeout(400);ck("видно: працює",g.evaluate(S+".run"))
        AL="""()=>{const D=document.querySelector(".doors"),k=[...D.children].filter(e=>e.matches(".codebox,.tdoor")&&e.offsetTop-D.children[0].offsetTop<4).map(e=>e.getBoundingClientRect()),b=SNIH.state().box;return k.length==b.length&&k.every((r,i)=>Math.abs(r.left-b[i][0])<1.5&&Math.abs(r.width-b[i][1])<1.5)}"""
        ck("сніг лежить рівно на картках",g.evaluate(AL))
        g.click("#unPj");g.wait_for_timeout(500);ck("проектор: сніг рівно на картках",g.evaluate(AL),json.dumps(g.evaluate(S+".box")));x=g.evaluate(S+".x");g.wait_for_timeout(500);ck("режим проектора: стоїть",x==g.evaluate(S+".x"));shot(g,"proektor");g.click("#unPj")
        g.wait_for_timeout(300);g.click("#m-t");g.wait_for_timeout(900);ck("вигляд учителя: не працює",not g.evaluate(S+".run"));g.click("#m-s");g.evaluate("scrollTo(0,0)");g.wait_for_timeout(500);ck("назад до учня: працює",g.evaluate(S+".run"))
        g.set_viewport_size({"width":700,"height":800});g.wait_for_timeout(700);s=g.evaluate(S);ck("зміна ширини",s["pl"]==1 and g.evaluate(AL),json.dumps(s));shot(g,"pislia-zminy");
        g.set_viewport_size({"width":1280,"height":800});g.wait_for_timeout(400);g.add_style_tag(content=".doors{grid-template-columns:1fr 2fr!important;gap:40px!important}.codebox{border-radius:8px!important}");g.wait_for_timeout(500);ck("інша розкладка карток",g.evaluate(AL),json.dumps(g.evaluate(S+".box")));shot(g,"insha-rozkladka");c.close()
        b.close()
    elif J=="chas":
        b=p.chromium.launch();c=b.new_context(viewport={"width":390,"height":844},service_workers="block",timezone_id="Europe/Kyiv");g=c.new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)))
        g.clock.install();g.goto(B+"/");g.clock.run_for(3000);L=[]
        for i in range(14):
            g.clock.run_for(12000);s=g.evaluate(S);L.append((s["st"],s["left"],s["run"],round(s["snow"])));
            if not s["run"]: break
        ck("після кількох проходів зупиняється зовсім",not L[-1][2] and L[-1][1]<=0,str(L));ck("без помилок",not er,str(er));c.close()
        for th in(1,6):
            c=b.new_context(viewport={"width":1366,"height":768},service_workers="block");g=c.new_page();cd=c.new_cdp_session(g);g.goto(B+"/");until(g,"window.SNIH&&"+S+".st=='go'",12000);cd.send("Emulation.setCPUThrottlingRate",{"rate":th});cd.send("Performance.enable")
            m=lambda:{x["name"]:x["value"] for x in cd.send("Performance.getMetrics")["metrics"]}
            a=m();g.wait_for_timeout(4000);z=m();on=(z["TaskDuration"]-a["TaskDuration"])/4;g.evaluate("SNIH.off()");g.wait_for_timeout(300);a=m();g.wait_for_timeout(4000);z=m();of=(z["TaskDuration"]-a["TaskDuration"])/4
            print("CHECK INFO процесор, сповільнення x%d: зі сніговиком %.0f%%, без нього %.0f%%"%(th,on*100,of*100));c.close()
        b.close()
if J=="ab":
  import subprocess
  old=open("tools/snih_old.js",encoding="utf8").read()
  with sync_playwright() as p:
    b=p.webkit.launch();R={}
    for k in("new","wcC","wcL","cont","none","new","wcC","wcL","cont"):
        c=b.new_context(viewport={"width":820,"height":1180},is_mobile=True,has_touch=True,device_scale_factor=2,service_workers="block",timezone_id="Europe/Kyiv");c.add_init_script("try{localStorage.setItem('snih-hint','1')}catch(e){}");g=c.new_page()
        if k=="old": g.route("**/site/snihovyk.js*",lambda r:r.fulfill(body=old,content_type="text/javascript"))
        if k=="none": g.route("**/site/snihovyk.js*",lambda r:r.fulfill(body="window.SNIH={on(){},off(){}}",content_type="text/javascript"))
        g.goto(B+"/",wait_until="load");g.wait_for_timeout(1500)
        css={"wcC":".snC{will-change:transform}","wcL":".snL{will-change:transform}","cont":".snC{contain:strict;transform:translateZ(0)}"}.get(k)
        if css: g.add_style_tag(content=css)
        g.wait_for_timeout(2500)
        n=g.evaluate("()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<4000?requestAnimationFrame(f):r(n/4)};requestAnimationFrame(f)})");R.setdefault(k,[]).append(round(n,1));c.close()
    print("CHECK INFO iPad-емулятор, кадрів/с:",json.dumps(R));b.close()
DR={"dpk":(1366,768,0,"chromium"),"dplan":(768,1024,1,"chromium"),"dtel":(390,844,1,"chromium"),"dipad":(820,1180,0,"webkit"),"diph":(390,844,0,"webkit"),"dff":(1366,768,0,"firefox")}
if J in DR:
  with sync_playwright() as p:
    w,h,t,eng=DR[J];b=getattr(p,eng).launch();kw=dict(viewport={"width":w,"height":h},service_workers="block",locale="uk-UA",timezone_id="Europe/Kyiv")
    if t: kw.update(has_touch=True,is_mobile=True,device_scale_factor=2)
    elif eng=="webkit": kw.update(is_mobile=True,has_touch=True,device_scale_factor=2)
    c=b.new_context(**kw);c.add_init_script("try{localStorage.setItem('snih-hint','1')}catch(e){}");g=c.new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)));pg=[];c.on("page",lambda x:pg.append(x.url))
    g.goto(B+"/",wait_until="load");ck("з'явився",until(g,"window.SNIH&&document.querySelector('.snC')&&"+S+".st=='go'",12000));url=g.url
    FPS="()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<2500?requestAnimationFrame(f):r(Math.round(n/2.5))};requestAnimationFrame(f)})"
    a1=g.evaluate(FPS);g.evaluate("SNIH.off()");g.wait_for_timeout(300);a2=g.evaluate(FPS);g.evaluate("SNIH.on()");until(g,S+".st=='go'",12000);a3=g.evaluate(FPS);print("CHECK INFO кадрів/с",J,"зі сніговиком",a1,a3,"без",a2)
    cd=c.new_cdp_session(g) if t else None
    def ptr(kind,x=0,y=0):
        if t: cd.send("Input.dispatchTouchEvent",{"type":{"d":"touchStart","m":"touchMove","u":"touchEnd"}[kind],"touchPoints":[] if kind=="u" else [{"x":x,"y":y}]})
        elif kind=="d": g.mouse.move(x,y);g.mouse.down()
        elif kind=="m": g.mouse.move(x,y)
        else: g.mouse.up()
    TOP="e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height]}"
    navh=70 if w<=560 else 0
    def drag(sel,n,dy=-24,fx=.5,snap=False):
        st=g.evaluate(S);
        if st["fy"]<130 or st["fy"]>h-navh-10: g.evaluate("y=>scrollBy(0,y)",st["fy"]-h*.45);g.wait_for_timeout(500);st=g.evaluate(S)
        e=g.locator(sel).first.element_handle();x,y=st["fx"],st["fy"]-26;ptr("d",x,y);off=34 if t else 4
        for k in range(1,4): ptr("m",x+k*5,y-k*4)
        if g.evaluate(S+".st")!="held": ck("взяти: "+n,False,json.dumps(g.evaluate(S)))
        x+=15;y-=12;ddy=26-off+0
        for k in range(160):
            r=e.evaluate(TOP);
            if 150<r[1]<h-navh-90: break
            yy=h-navh-20 if r[1]>150 else 60
            ptr("m",x+(k%2),yy);x0,y=x,yy;g.wait_for_timeout(50)
        if k: ptr("m",x,h*.5);g.wait_for_timeout(250);y=h*.5
        r=e.evaluate(TOP);gx=r[0]+r[2]*fx;fd=26-off  # ноги = вказівник + 26 - off
        ty=r[1]+dy-fd
        for k in range(1,9): ptr("m",x+(gx-x)*k/8,y+(ty-y)*k/8);g.wait_for_timeout(16)
        g.wait_for_timeout(120)
        if snap: shot(g,"perenos-"+snap)
        ptr("u");ok=until(g,"!['held','fall','land'].includes("+S+".st)",6000);g.wait_for_timeout(120);s1=g.evaluate(S);same=e.evaluate("e=>e===SNIH.el()")
        ck("стає: "+n,ok and same and abs(s1["fy"]-s1["ty"])<1.6 and s1["snow"]>5,"" if same else s1["on"]+" "+json.dumps({k:s1[k] for k in("st","fx","fy","ty","snow")},ensure_ascii=False))
        if snap: g.wait_for_timeout(700);shot(g,"stav-"+snap)
        ck("посилання не відкрилось: "+n,g.url==url and not pg,g.url);return s1
    drag(".kls" if w>560 else ".doors .tdoor","обрати клас / Я вчитель")
    if w>560:
        drag(".kls a:nth-of-type(8)","маленька кнопка?") if False else None
    s1=drag(".codebox form button","кнопка «Перейти»",dy=-6);ck("прибрав кнопку",until(g,S+".st=='rest'",35000),json.dumps([g.evaluate(S),g.evaluate("document.activeElement.tagName+document.documentElement.className+document.hidden")],ensure_ascii=False))
    drag(".bugd","Баг дня",dy=-8)
    drag(".nov","новинки",snap="novynky")
    cls="#list .ovp:nth-child(3)" if w<=560 else "#list .ovc:nth-child(2)"
    drag(cls,"картка класу, відпустити посередині",dy=24 if w>560 else 20,snap="klas")
    ck("прибирає ряд",until(g,S+".snow<"+str(g.evaluate(S+".snow")*.75),30000),json.dumps([g.evaluate(S),g.evaluate("document.activeElement.tagName+document.documentElement.className+document.hidden")],ensure_ascii=False))
    # блок зник, зсунувся, змінилась ширина
    FL="Math.abs("+S+".fy-"+S+".ty)<1.6&&!['fall','land'].includes("+S+".st)"
    g.evaluate("SNIH.el().style.display='none'");g.wait_for_timeout(1500 if eng!='webkit' else 4500);ck("картку згорнули: стоїть на іншій",g.evaluate(FL+"&&SNIH.el().offsetWidth>0"),g.evaluate(S+".on"))
    g.evaluate("document.querySelector('.brand').style.paddingBottom='90px'");g.wait_for_timeout(700);ck("сторінка зсунулась: не висить",g.evaluate(FL),json.dumps(g.evaluate(S)))
    g.set_viewport_size({"width":w-60 if w>400 else 360,"height":h});g.wait_for_timeout(1500 if eng!='webkit' else 4500);ck("інша ширина: не висить",g.evaluate(FL),json.dumps(g.evaluate(S)))
    g.evaluate("location.hash='#k5'");g.wait_for_timeout(1500 if eng!='webkit' else 4500);ck("картки перемалювались: стоїть",g.evaluate(FL+"&&SNIH.el().isConnected"),g.evaluate(S+".on"));shot(g,"klas5")
    g.evaluate("location.hash=''");g.wait_for_timeout(1500 if eng!='webkit' else 4500);ck("назад: стоїть",g.evaluate(FL+"&&SNIH.el().isConnected"),g.evaluate(S+".on"))
    if t:
        # гортання пальцем повз сніговика й по снігу
        for nm,dx,dyy in(("повз сніговика",70,-30),("по снігу біля нього",60,-6)):
            st=g.evaluate(S);g.evaluate("y=>scrollBy(0,y)",st["fy"]-h*.5);g.wait_for_timeout(400);st=g.evaluate(S);x=st["fx"]+dx if st["fx"]+dx<w-12 else st["fx"]-dx;y=st["fy"]+dyy;a=g.evaluate("scrollY")
            ptr("d",x,y)
            for k in range(1,9): ptr("m",x,y-k*16);g.wait_for_timeout(16)
            ptr("u");g.wait_for_timeout(300);z=g.evaluate("scrollY");ck("гортається: "+nm,z-a>60 and g.evaluate(S+".st")!="held",f"{a:.0f}->{z:.0f}")
    g.evaluate("scrollTo(0,0)");g.evaluate("document.querySelector('.un .xs').click()");g.wait_for_timeout(200);ck("❄ ховає все",g.evaluate("!document.querySelector('.snL,.snK,.snF')"))
    g.evaluate("document.querySelector('.un .xs').click()");g.wait_for_timeout(900);ck("❄ повертає на картки",g.evaluate("SNIH.el()&&SNIH.el().matches('.codebox')"))
    ov=g.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth");ck("нема прокрутки вбік",ov<=0,ov);ck("без помилок",not er,str(er));b.close()
print("BAD:",bad);sys.exit(1 if bad else 0)
