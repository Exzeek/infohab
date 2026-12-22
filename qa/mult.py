import os,sys
from playwright.sync_api import sync_playwright
B=sys.argv[1];S=os.environ["SHOTS"]
GL=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--autoplay-policy=no-user-gesture-required"]
HERO="""()=>{const c=document.createElement('canvas');c.width=c.height=384;const x=c.getContext('2d');x.scale(.96,.96);x.lineWidth=8;x.lineJoin='round';x.strokeStyle='#222';const f=(p,c)=>{x.fillStyle=c;x.fill(p);x.stroke(p)};const P=()=>new Path2D();let p;
     p=P();p.ellipse(110,215,75,20,-.5,0,7);f(p,'#ffa94d');p=P();p.ellipse(290,215,75,20,.5,0,7);f(p,'#ffa94d');p=P();p.roundRect(145,290,36,95,16);f(p,'#4c6ef5');p=P();p.roundRect(219,290,36,95,16);f(p,'#4c6ef5');p=P();p.ellipse(200,240,68,75,0,0,7);f(p,'#ff6b6b');p=P();p.moveTo(140,70);p.lineTo(150,15);p.lineTo(185,50);p.closePath();f(p,'#ffa94d');p=P();p.moveTo(260,70);p.lineTo(250,15);p.lineTo(215,50);p.closePath();f(p,'#ffa94d');p=P();p.ellipse(200,110,78,68,0,0,7);f(p,'#ffa94d');
     x.fillStyle='#222';for(const a of[170,230]){x.beginPath();x.arc(a,105,11,0,7);x.fill()}x.beginPath();x.arc(200,125,22,.2,2.9);x.stroke();
     const D=__MS.D;D.heroes.push({id:900,name:'Котик',img:c.toDataURL()});__MS.addActor('hero',900)}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=GL);c=b.new_context(viewport={"width":1366,"height":860});pg=c.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.goto(B+"/seredovyshcha/multstudiia/?q=2",wait_until="load");pg.wait_for_function("()=>window.__MS&&window.__MS.D",timeout=30000);pg.wait_for_timeout(1500);pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    def can(n):
        u=pg.evaluate("()=>document.querySelector('#out').toDataURL('image/jpeg',.85)");import base64;open(f"{S}/{n}.jpg","wb").write(base64.b64decode(u.split(",")[1]))
    for k in("cat","fox","dragon","robot"): pg.evaluate("k=>__MS.addActor(k)",k)
    pg.evaluate(HERO);pg.wait_for_timeout(2500)
    pg.evaluate("()=>{const A=__MS.D.actors;[-3.6,-1.8,1.8,3.6,0].forEach((x,i)=>{A[i].x=x;A[i].z=i===4?1.2:0})}")
    J="()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))"
    def bg(k): pg.evaluate("k=>{document.querySelector('#bBg').click();document.querySelector(`#dlgB [data-k=\"${k}\"]`).click()}",k);pg.wait_for_timeout(1500);pg.evaluate(J)
    def lt(k): pg.evaluate("k=>{document.querySelector('#bBg').click();document.querySelector('#bLight').click();document.querySelector(`#dlgB [data-k=\"${k}\"]`).click()}",k);pg.wait_for_timeout(1500);pg.evaluate(J)
    for k in("meadow","sea","stage","city","space","winter","xroom"): bg(k);can("fon-"+k)
    bg("meadow");lt("evening");can("sv-vechir");lt("night");can("sv-nich");bg("sea");lt("morning");can("sv-ranok");bg("city");lt("night");can("sv-nich-misto");lt("day")
    pg.evaluate("()=>{document.querySelector('#bBg').click()}");pg.wait_for_timeout(500);pg.screenshot(path=f"{S}/menu-fon.jpg",type="jpeg",quality=70);pg.evaluate("()=>document.querySelector('#dlgX').click()")
    bg("meadow")
    pg.evaluate("()=>{const A=__MS.D.actors;A.forEach((a,i)=>{a.script=[{a:'say',t:'Привіт, друзі!'},{a:'say',t:'Гарна погода'}]});A[4].scale=1.4;document.querySelector('#spd').value=.5;document.querySelector('#bPlay').click()}");pg.wait_for_timeout(1800);can("hovoriat");pg.wait_for_timeout(700);can("hovoriat2");pg.evaluate("()=>__MS.stopPlay(false)")
    print("рівень",pg.evaluate("()=>performance.now()"),pg.evaluate("()=>__MS.rig(4)"))
    pg.evaluate("()=>{const A=__MS.D.actors;A.splice(0,4);A[0].x=0;A[0].z=2;A[0].scale=1.9;document.querySelector('#actors .ac').click()}")
    for a in(0,40,90,140,180):
        pg.evaluate("a=>{const r=document.querySelector('#rotS');r.value=a;r.dispatchEvent(new Event('input'))}",a);pg.wait_for_timeout(1500);can(f"heroi-{a}")
    pg.evaluate("a=>{const r=document.querySelector('#rotS');r.value=0;r.dispatchEvent(new Event('input'))}",0)
    for i,m in enumerate(("wave","walk","clap","nope","dance")):
        pg.evaluate("m=>{__MS.D.actors[0].script=[{a:m},{a:m}];document.querySelector('#spd').value=.5;document.querySelector('#bPlay').click()}",m);pg.wait_for_timeout(1300);can(f"rukh-{m}");pg.evaluate("()=>__MS.stopPlay(false)");pg.wait_for_timeout(200)
    # різні дитячі малюнки
    V={"kontur":"x.strokeStyle='#222';x.lineWidth=9;x.beginPath();x.arc(190,100,70,0,7);x.stroke();x.beginPath();x.ellipse(190,240,60,72,0,0,7);x.stroke();for(const[a,b,c,d]of[[135,215,60,150],[245,215,320,150],[165,308,150,375],[215,308,230,375]]){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}for(const a of[165,215]){x.beginPath();x.arc(a,90,6,0,7);x.stroke()}",
     "palychky":"x.strokeStyle='#e03131';x.lineWidth=12;x.lineCap='round';x.beginPath();x.arc(190,80,50,0,7);x.stroke();for(const[a,b,c,d]of[[190,130,190,260],[190,170,110,130],[190,170,270,130],[190,260,140,370],[190,260,240,370]]){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}",
     "chornyi":"x.fillStyle='#15161c';x.beginPath();x.ellipse(190,240,85,100,0,0,7);x.fill();x.beginPath();x.arc(190,110,70,0,7);x.fill();x.beginPath();x.moveTo(125,90);x.lineTo(130,20);x.lineTo(180,60);x.fill();x.beginPath();x.moveTo(255,90);x.lineTo(250,20);x.lineTo(200,60);x.fill();x.fillStyle='#ffe066';for(const a of[165,215]){x.beginPath();x.arc(a,105,11,0,7);x.fill()}x.fillRect(130,330,40,45);x.fillRect(210,330,40,45)",
     "mashyna":"x.fillStyle='#4c6ef5';x.strokeStyle='#222';x.lineWidth=7;x.beginPath();x.roundRect(20,200,340,100,30);x.fill();x.stroke();x.beginPath();x.moveTo(90,200);x.lineTo(130,130);x.lineTo(260,130);x.lineTo(300,200);x.closePath();x.fillStyle='#a5d8ff';x.fill();x.stroke();for(const a of[95,285]){x.fillStyle='#343a40';x.beginPath();x.arc(a,305,42,0,7);x.fill();x.stroke();x.fillStyle='#ced4da';x.beginPath();x.arc(a,305,17,0,7);x.fill()}"}
    pg.evaluate("V=>{const D=__MS.D;D.actors.length=0;let i=0;for(const k in V){const c=document.createElement('canvas');c.width=c.height=384;const x=c.getContext('2d');new Function('x',V[k])(x);const id=950+i;D.heroes.push({id,name:k,img:c.toDataURL()});__MS.addActor('hero',id);const a=D.actors[i];a.x=-3.6+i*2.4;a.z=1;a.scale=1.2;i++}}",V);pg.wait_for_timeout(3000);can("riznі-0")
    pg.evaluate("()=>__MS.D.actors.forEach(a=>a.yaw=.9)");pg.wait_for_timeout(2000);can("riznі-50");print([pg.evaluate("i=>{const r=__MS.rig(i);return[r.vol,!!r.armL,!!r.armR,!!r.neck]}",i) for i in range(4)])
    print("errs",errs);b.close()
