import sys,json
from playwright.sync_api import sync_playwright
B="http://localhost:8765";J=sys.argv[1];bad=[]
def ck(n,ok,x=""):
    print("CHECK","OK " if ok else "BAD",J,n,x,flush=True)
    if not ok: bad.append(n)
DEV={"pk":(1280,900,"light",0,"chromium"),"pkt":(1440,900,"dark",0,"chromium"),"monitor":(1920,1080,"light",0,"chromium"),"tel":(390,844,"light",1,"chromium"),"tel360":(360,640,"dark",1,"chromium"),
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
        until(g,S+".st=='go'",6000);g.wait_for_timeout(1800);shot(g,"1");shot(g,"2-robota",band(g,w))
        o=g.evaluate("""()=>{const c=document.querySelector('.snC').getBoundingClientRect(),l=document.getElementById('lead').getBoundingClientRect(),R=document.documentElement;return{gap:Math.round(c.top-l.bottom),ov:R.scrollWidth-R.clientWidth,mt:document.querySelector('.doors').style.marginTop,pl:SNIH.state().pl}}""")
        ck("не заступає текст, нема прокрутки вбік",o["gap"]>=-1 and o["ov"]<=0,json.dumps(o))
        s0=g.evaluate(S+".snow")
        until(g,S+".st=='toss'",9000);g.wait_for_timeout(60);shot(g,"3-kydok",band(g,w))
        if o["pl"]>1 and w==1280:
            if until(g,S+".st=='jump'",30000): g.wait_for_timeout(250);shot(g,"4-strybok",band(g,w))
        ok=until(g,S+".st=='rest'",50000);g.wait_for_timeout(700);s1=g.evaluate(S);ck("прибрав і відпочиває",ok and s1["snow"]<s0*.35,f"{s0:.0f} -> {s1['snow']:.0f}")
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
            rq.clear();g.goto(B+u);g.wait_for_timeout(500);ck("нема на "+u,not any("snihovyk" in x for x in rq) and not g.evaluate("!!document.querySelector('.snC')"))
        g.goto(B+"/");until(g,"document.querySelector('.snC')&&"+S+".st=='go'",6000)
        g.click(".un .xs");g.wait_for_timeout(200);ck("❄ ховає",not g.evaluate("!!document.querySelector('.snC')") and g.evaluate("document.querySelector('.doors').style.marginTop")=="");shot(g,"vymkneno")
        g.reload();g.wait_for_timeout(900);ck("лишається схованим",not g.evaluate("!!document.querySelector('.snC')"))
        g.click(".un .xs");ck("❄ повертає",until(g,"document.querySelector('.snC')&&"+S+".st=='go'",6000))
        g.evaluate("scrollTo(0,1500)");g.wait_for_timeout(400);ck("не видно: не працює",not g.evaluate(S+".run"));g.evaluate("scrollTo(0,0)");g.wait_for_timeout(400);ck("видно: працює",g.evaluate(S+".run"))
        AL="""()=>{const D=document.querySelector(".doors"),k=[...D.children].filter(e=>e.matches(".codebox,.tdoor")&&e.offsetTop-D.children[0].offsetTop<4);return JSON.stringify(k.map(e=>[e.offsetLeft,e.offsetWidth]))==JSON.stringify(SNIH.state().box)}"""
        ck("сніг лежить рівно на картках",g.evaluate(AL))
        g.click("#unPj");g.wait_for_timeout(500);ck("проектор: сніг рівно на картках",g.evaluate(AL),json.dumps(g.evaluate(S+".box")));x=g.evaluate(S+".x");g.wait_for_timeout(500);ck("режим проектора: стоїть",x==g.evaluate(S+".x"));shot(g,"proektor");g.click("#unPj")
        g.wait_for_timeout(300);g.click("#tdAll");g.wait_for_timeout(900);ck("вигляд учителя: не працює",not g.evaluate(S+".run"));g.click("#m-s");g.evaluate("scrollTo(0,0)");g.wait_for_timeout(500);ck("назад до учня: працює",g.evaluate(S+".run"))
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
            c=b.new_context(viewport={"width":1366,"height":768},service_workers="block");g=c.new_page();cd=c.new_cdp_session(g);g.goto(B+"/");until(g,"window.SNIH&&"+S+".st=='go'",9000);cd.send("Emulation.setCPUThrottlingRate",{"rate":th});cd.send("Performance.enable")
            m=lambda:{x["name"]:x["value"] for x in cd.send("Performance.getMetrics")["metrics"]}
            a=m();g.wait_for_timeout(4000);z=m();on=(z["TaskDuration"]-a["TaskDuration"])/4;g.evaluate("SNIH.off()");g.wait_for_timeout(300);a=m();g.wait_for_timeout(4000);z=m();of=(z["TaskDuration"]-a["TaskDuration"])/4
            print("CHECK INFO процесор, сповільнення x%d: зі сніговиком %.0f%%, без нього %.0f%%"%(th,on*100,of*100));c.close()
        b.close()
print("BAD:",bad);sys.exit(1 if bad else 0)
