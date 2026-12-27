import sys,json,time
from playwright.sync_api import sync_playwright
B="https://urokinfo.com.ua";DEV={"tel":(360,654,1),"plan":(768,1024,1),"pk":(1366,768,0)};bad=[]
def ck(n,ok,x=""):
    print("CHECK","OK " if ok else "BAD",J,n,x,flush=True)
    if not ok: bad.append(n)
J=sys.argv[1];w,h,t=DEV[J];OUT=sys.argv[2];S="SNIH.state()"
with sync_playwright() as p:
    b=getattr(p,sys.argv[3]).launch()
    kw=dict(viewport={"width":w,"height":h},service_workers="block",locale="uk-UA",timezone_id="Europe/Kyiv")
    if t: kw.update(has_touch=True,is_mobile=True,device_scale_factor=2)
    c=b.new_context(**kw);c.add_init_script("try{localStorage.setItem('snih-hint','1')}catch(e){}");g=c.new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)))
    g.clock.install();g.goto(B+"/",wait_until="load");
    def ye():
        for i in range(60):
            g.clock.run_for(200);time.sleep(.25)
            if g.evaluate("!!(window.SNIH&&document.querySelector('.snL'))"): break
        print(J,"сніговик завантажився:",g.evaluate("!!window.SNIH"),g.url,flush=True)
    ye();g.clock.run_for(2500);seen=[];sy=g.evaluate("scrollY")
    def go(ms,stop=None):
        for i in range(ms//500):
            g.clock.run_for(500);s=g.evaluate(S)
            if not seen or seen[-1]!=s["on"]+"@"+str(round(s["ty"]+g.evaluate("scrollY"))): seen.append(s["on"]+"@"+str(round(s["ty"]+g.evaluate("scrollY"))))
            if stop and stop(s): return s
        return s
    s=go(150000,lambda s:s["wait"] and not s["run"]);print(J,"ряди:",seen,json.dumps(s,ensure_ascii=False)[:260])
    ck("пройшов видимі ряди й чекає",s["wait"]==1 and not s["run"] and len(seen)>(1 if J=="plan" else 0));ck("сторінка сама не гортається",g.evaluate("scrollY")==sy,g.evaluate("scrollY"));ck("стоїть у видимій частині",0<s["fy"]<h);g.screenshot(path=f"{OUT}/{J}-1-chekaie.png")
    n=len(seen);k=0
    for i in range(14):
        y0=g.evaluate("scrollY");g.evaluate("scrollBy(0,%d)"%(h*.45));y=g.evaluate("scrollY")
        if y==y0: break
        s=go(90000,lambda s:s["wait"] and not s["run"] or (s["st"]=="rest" and not s["run"]))
        if g.evaluate("scrollY")!=y: ck("гортання під час роботи",False,(y,g.evaluate("scrollY")))
        if i in(1,3): g.screenshot(path=f"{OUT}/{J}-2-hortaly{i}.png")
        if abs(s["fy"]-s["ty"])>1.6: ck("висить",False,json.dumps(s))
    print(J,"усі ряди:",len(seen),seen);ck("після гортання йде далі",len(seen)>n+2)
    tops=[int(x.rsplit("@",1)[1]) for x in seen];ck("лише вниз",all(q>p-3 for p,q in zip(tops,tops[1:])),tops);print(J,"кінець",json.dumps(s,ensure_ascii=False)[:200])
    # швидке гортання повз: наздоганяє у видиму частину
    # перенесли рукою нагору: далі йде звідти
    g.evaluate("scrollTo(0,0)");g.evaluate("SNIH.off();SNIH.on()");g.clock.run_for(9000)
    st=g.evaluate(S);tr=g.evaluate("(()=>{const r=document.querySelector('.codebox form button').getBoundingClientRect();return[r.left+r.width/2,r.top]})()")
    g.mouse.move(st["fx"],st["fy"]-26);g.mouse.down();g.mouse.move(st["fx"]+12,st["fy"]-30);g.clock.run_for(100);g.mouse.move(tr[0],tr[1]-30);g.clock.run_for(100);g.mouse.up();g.clock.run_for(1500);s=g.evaluate(S);ck("переніс рукою",s["on"].startswith("BUTTON"),s["on"]);seen.clear()
    g.screenshot(path=f"{OUT}/{J}-3-pislia-ruky.png");s=go(30000,lambda s:s["wait"] and not s["run"] or not s["on"].startswith("BUTTON"));y=g.evaluate("scrollBy(0,innerHeight*.5);scrollY");s=go(60000,lambda s:not s["on"].startswith("BUTTON"));go(1500);ck("не гортає після руки",y==g.evaluate("scrollY"));ck("далі йде звідти, де поставили",len(seen)>1 and s["ty"]>0,seen)
    # різко прогорнули далеко вниз і назад угору
    g.evaluate("scrollTo(0,2200)");s=go(20000);ck("наздогнав униз",0<s["fy"]<h and abs(s["fy"]-s["ty"])<2 or s["st"] not in("rest","go"),json.dumps(s)[:230]);g.screenshot(path=f"{OUT}/{J}-4-nazdohnav.png")
    g.evaluate("scrollTo(0,0)");s=go(20000);ck("угору не скаче, чекає внизу",s["ty"]>h and not s["run"],json.dumps(s)[:230])
    # фокус у полі
    q=g.evaluate(S);g.focus("#codeIn");g.clock.run_for(300);x=g.evaluate(S+".x");g.clock.run_for(4000);ck("поле в фокусі: стоїть",x==g.evaluate(S+".x"));g.evaluate("document.activeElement.blur()")
    g.evaluate("SNIH.off()");g.clock.run_for(1000);ck("❄ ховає",g.evaluate("!document.querySelector('.snL')||!document.querySelector('.snL').offsetWidth||getComputedStyle(document.querySelector('.snL')).display=='none'"));g.evaluate("SNIH.on()");g.clock.run_for(3000);ck("❄ вертає",g.evaluate("!!document.querySelector('.snL')"))
    g.emulate_media(reduced_motion="reduce");g.reload();ye();g.clock.run_for(4000);a=g.evaluate(S);g.clock.run_for(30000);z=g.evaluate(S);ck("менше руху: стоїть на місці",a["x"]==z["x"] and a["on"]==z["on"] and not z["run"],json.dumps(z)[:200])
    ck("без помилок і прокрутки вбік",not er and g.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")<=0,er);b.close()
print("BAD:",J,bad)
