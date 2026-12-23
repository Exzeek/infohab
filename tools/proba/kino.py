# знімає ролики й постери 2D-ігор для вкладки «Ігри»: python kino.py [назва…]
import sys,os,json,time,subprocess,glob,shutil
from playwright.sync_api import sync_playwright as P
B="http://localhost:8765";O="/tmp/shots";W,H=1024,576
Q="/a/PQn3pcmqXVtVegiS7e1DX6/s5-1.html?g="
HIDE="""()=>{const r=/Прочитати|Надіслати|На головну/;const go=()=>{document.documentElement.classList.remove('ub-w');document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);if(s.position==='fixed'||s.position==='sticky'){const b=e.getBoundingClientRect();if(e.matches('header.un,.ux,#unFs,#unPj,#unSh,#uBar,#uDock,#uHome,#uFs,#uPj')||r.test(e.innerText||'')&&b.width<260||b.width&&b.width<60&&b.left<40)e.style.setProperty('visibility','hidden','important')}});const u=document.querySelector('#uBar,header.un');if(u)u.style.setProperty('display','none','important');document.body.style.setProperty('border-top','0','important')};go();setInterval(go,250)}"""
def cl(g,s,t=0,**k): g.locator(s).nth(t).click(timeout=4000,**k)
def tx(g,t): g.get_by_text(t,exact=False).locator("visible=true").first.click(timeout=4000)
def w(g,ms): g.wait_for_timeout(ms)
def right(g):  # правильна відповідь в іграх розділу
  g.evaluate("""()=>{const q=document.querySelector('#qbox .q').innerText.replace(/\\s+/g,' ').trim();const b=BANK.filter(x=>x.q.replace(/\\s+/g,' ').trim()===q);const o=[...document.querySelectorAll('#qbox .opt')];const e=o.find(x=>b.some(y=>y.o[0]===x.querySelector('span').textContent))||o[0];e.click()}""")
def start(g,md):
  g.evaluate("()=>{const L=BANK.filter(q=>q.o.length===4&&q.q.length<60&&q.o.every(o=>o.length<26));if(L.length>5)BANK.splice(0,BANK.length,...L)}")
  g.evaluate("()=>{S.time=0;S.snd=false}");cl(g,"#go");w(g,500)
def block(g):
  start(g,0);g.evaluate("()=>{}")
  for i in range(3):
    right(g);w(g,1150)
    k=[0,0,24,40][i];g.evaluate("k=>{}",k)
    c=g.locator(".bteam.on .cell")
    for t in (k,k+2,k+16,k+5,33,48,12):
      try:
        c.nth(t).hover(timeout=500);w(g,250);
        if g.locator(".cell.no").count():continue
        c.nth(t).click(timeout=500);break
      except Exception:break
    w(g,650)
def blockfull(g):
  block(g)
def run(g):
  g.evaluate("()=>{const L=BANK.filter(q=>q.o.length>=3&&q.q.length<48&&q.o.every(o=>o.length<18));if(L.length>5)BANK.splice(0,BANK.length,...L)}");g.evaluate("()=>{S.time=0;S.snd=false}");cl(g,"#go");w(g,300);cl(g,"#startRun");g.evaluate("()=>document.querySelector('#run').scrollIntoView({block:'center'})");w(g,600)
  for i in range(2):
    want=g.evaluate("""()=>{const q=document.querySelector('#rq').textContent.trim();const b=BANK.filter(x=>x.q.replace(/\\n/g,' ').trim()===q);const G=[...document.querySelectorAll('.gate:not(.ok):not(.bad)')].slice(-3);return G.findIndex(e=>b.some(y=>y.o[0]===e.textContent))}""")
    for k in ((want+1)%3,want):
      r=g.locator("#run").bounding_box();g.mouse.click(r["x"]+r["width"]*(k+.5)/3,r["y"]+r["height"]*.7);w(g,900)
    w(g,4300)
def ludo(g):
  start(g,2)
  for i in range(2):
    cl(g,"#roll");w(g,1100);right(g);w(g,2600)
def hole(g):
  start(g,3);cl(g,"#hs");
  for i in range(5):
    w(g,500);p=g.evaluate("""()=>{const q=document.querySelector('#hq').textContent.replace('Ковтай правильну відповідь: ','').trim();const b=BANK.filter(x=>x.q.replace(/\\n/g,' ').trim()===q);const e=[...document.querySelectorAll('.hobj:not(.gone)')].find(e=>b.some(y=>y.o[0]===e.textContent));if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}""")
    if p:g.mouse.move(p[0],p[1],steps=12)
    w(g,1000)
def basket(g):
  g.evaluate("()=>document.querySelector('#tA').scrollIntoView({block:'start'})")
  g.evaluate("()=>document.querySelector('#cfg').requestSubmit()");w(g,700)
  for l in (2,1):
    cl(g,f'.shot[data-l="{l}"]');w(g,900);g.evaluate("()=>{const b=document.querySelector('.opt[data-o=\"0\"]');b&&b.click()}");w(g,2200);cl(g,"#next");w(g,500)
def bytva(g):
  cl(g,"#start");w(g,900)
  for n in (7,14):
    g.evaluate("n=>{const b=[...document.querySelectorAll('main button:not([disabled]),#main button:not([disabled])')];(b[n]||b[0]).click()}",n);w(g,1500)
    for t in ("Далі","Показати питання","Відкрити"):
      try:g.get_by_text(t).first.click(timeout=250);w(g,600)
      except Exception:pass
    g.evaluate("()=>{try{const b=document.querySelector('.opt[data-o=\"'+Q.q.a+'\"]');b?b.click():document.querySelector('#giveup')&&document.querySelector('#giveup').click()}catch(e){}}");w(g,1500)
    g.evaluate("()=>{const b=document.querySelector('#nx');b&&b.click()}");w(g,700)
def ostriv(n):
  def f(g):
    w(g,300)
    for i in (1,2,n):
      g.locator(".il").nth(i).click(timeout=3000,force=True);w(g,1000)
    g.evaluate("()=>{const b=[...document.querySelectorAll('a,button')].find(e=>e.offsetParent&&/^(Вирушити|Увійти|Відкрити)/.test(e.innerText.trim()));b&&b.click()}")
    w(g,2000);g.evaluate(HIDE)
    g.evaluate("()=>{const b=[...document.querySelectorAll('main button')].filter(e=>e.offsetParent);const x=b.find(e=>/Почати|Поїхали|Вперед|Грати|Старт|Рушай/.test(e.innerText))||b[0];console.log(b.map(e=>e.innerText).join('|'));x&&x.click()}");w(g,1300)
    print(g.evaluate("()=>[...document.querySelectorAll('main button,main [onclick],main .node')].filter(e=>e.offsetParent).map(e=>e.className+':'+e.innerText.slice(0,20)).slice(0,12)"))
    g.evaluate("()=>{const b=[...document.querySelectorAll('#map button,#map .node,#map [role=button]')].filter(e=>e.offsetParent);b[0]&&b[0].click()}");w(g,3000)
  return f
def lystivka(g):
  g.evaluate("()=>[...document.querySelectorAll('canvas')].filter(e=>e.offsetParent&&e.width>50&&getComputedStyle(e).position!=='fixed')[0].scrollIntoView({block:'start'})");g.mouse.wheel(0,-20);w(g,400)
  p=g.evaluate("()=>[...document.querySelectorAll('canvas')].filter(e=>e.offsetParent&&e.width>50&&getComputedStyle(e).position!=='fixed').map(e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height]})")
  print(p);a,b=p[0],p[1];x,y=b[0]+b[2]/2,b[1]+b[3]/2
  g.mouse.move(x,y);g.mouse.down();w(g,300);g.mouse.move(x-(b[0]-a[0])+40,y-(b[1]-a[1])+20,steps=45);g.mouse.move(x-(b[0]-a[0]),y-(b[1]-a[1]),steps=30);w(g,300);g.mouse.up();w(g,3000)
def poshta(g):
  g.evaluate("()=>{const e=[...document.querySelectorAll('h2,h3')].find(x=>/Лист 1/.test(x.innerText));e&&e.scrollIntoView()}")
  for c in "ПРИВІТ":
    g.evaluate("c=>{const b=[...document.querySelectorAll('button')].find(e=>e.innerText.trim()===c);b&&b.click()}",c);w(g,900)
  w(g,1500)
def dj(g):
  g.evaluate("()=>{const e=[...document.querySelectorAll('h2,h3')].find(x=>/Трек 1/.test(x.innerText));e&&e.scrollIntoView()}")
  for c in ("Барабан","Оплески","Барабан","Оплески"):
    g.evaluate("c=>{const b=[...document.querySelectorAll('button')].find(e=>e.innerText.includes(c));b&&b.click()}",c);w(g,650)
  cl(g,"#pM");w(g,2500);cl(g,"#chk");w(g,1500)
def kozak(g):
  g.evaluate("()=>{const e=document.querySelector('#lvCard');e&&e.scrollIntoView()}")
  for c in ("S","S","E","E","E","E"):
    g.evaluate("c=>{const b=document.querySelector('#pal [data-p=\"'+c+'\"]');b&&b.click()}",c);w(g,300)
  cl(g,"#runBtn");g.evaluate("()=>{const e=document.querySelector('#lvCard canvas,#lvCard svg,#sea');e&&e.scrollIntoView({block:'center'})}");w(g,5000)
def bit(g):
  g.evaluate("()=>{const e=document.querySelector('#g1');e&&e.scrollIntoView({block:'center'})}")
  T=g.evaluate("()=>DATA.train.map(truth)")
  for i,t in enumerate(T):
    for _ in range(1 if t=="good" else 2):g.locator(".bcard").nth(i).click(timeout=2000);w(g,180)
    w(g,120)
  cl(g,"#chk1");w(g,2200)
def shyfr(g):
  g.evaluate("()=>{const e=[...document.querySelectorAll('h2,h3')].find(x=>/Замок 1/.test(x.innerText));e&&e.scrollIntoView()}")
  for i in range(5):cl(g,"#kPlus");w(g,900)
  w(g,1200)
def enihma(g):
  g.evaluate("()=>{const e=[...document.querySelectorAll('h2,h3')].find(x=>/Ротор/.test(x.innerText));e&&e.scrollIntoView()}")
  for c in "КАВАБАЙТ":
    g.evaluate("c=>{const b=[...document.querySelectorAll('button')].find(e=>e.innerText.trim()===c);b&&b.click()}",c);w(g,800)
def chysla(g):
  cl(g,".is",2);w(g,1000)
  for i in range(4):
    g.evaluate("""()=>{const m=/(\\d+)\\s*([+−-])\\s*(\\d+)\\s*=\\s*\\?/.exec(document.querySelector('#arena').innerText);const P=k=>{const b=[...document.querySelectorAll('.pad button')].find(e=>e.innerText===k);b&&b.click()};if(m){for(const c of String(m[2]==='+'?+m[1]+ +m[3]:m[1]-m[3]))P(c)}}""");w(g,500);g.evaluate("()=>{const o=document.querySelector('.pad .ok');o&&o.click()}");w(g,1700)
def zadachi(g):
  g.evaluate("()=>document.querySelector('.kz').scrollIntoView({block:'center'})")
  g.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(e=>/Середньо/.test(e.innerText));b&&b.click()}");w(g,500);g.evaluate("()=>document.querySelector('.kz').scrollIntoView({block:'center'})")
  for i in range(12):
    n=g.locator(".kz").count()
    if not n:break
    g.locator(".kz").nth(i%n).click(timeout=1500);w(g,450)
  w(g,800)
def quest(ans):
  def f(g):
    top="()=>{const a=document.querySelector('#app');scrollTo(0,a.getBoundingClientRect().top+scrollY-6)}"
    g.evaluate(top);w(g,1000);g.evaluate("()=>{const c=[...document.querySelectorAll('#app div,#app button')].find(e=>/^Рівень 1/.test(e.innerText.trim())&&e.offsetParent&&getComputedStyle(e).cursor==='pointer');c&&c.click()}");g.evaluate(top);w(g,1500)
    g.evaluate("()=>{const c=LEVELS[S.lvl].ch[S.ch];const t=c.opts[c.c];const b=[...document.querySelectorAll('#app button')].filter(e=>e.offsetParent&&e.innerText.trim().endsWith(t));b[0]&&b[0].click()}");w(g,1500)
    g.evaluate("()=>{const b=[...document.querySelectorAll('#app button')].find(e=>e.offsetParent&&/^(Далі|Продовж)/.test(e.innerText.trim()));b&&b.click()}");g.evaluate(top);w(g,900)
    for i in range(5):
      g.evaluate("()=>{const c=[...document.querySelectorAll('.chips .chip')].find(e=>e.offsetParent);c&&c.click()}");w(g,350)
      g.evaluate("()=>{const s=document.querySelector('.chips .chip.sel'),c=LEVELS[S.lvl].ch[S.ch];if(!s||c.type!=='sort')return;const it=c.items.find(x=>x[0]===s.textContent.trim());const B=document.querySelector('.buckets').children;(B[it?it[1]:0]).click()}");w(g,550)
  return f
def arena(g):
  g.evaluate("()=>{location.hash='host'}");w(g,500);cl(g,"#hDemo");w(g,300);cl(g,"#hStart");w(g,900);g.evaluate("()=>{const c=[...document.querySelectorAll('canvas')].filter(e=>e.offsetParent).sort((a,b)=>b.width*b.height-a.width*a.height)[0];c&&c.scrollIntoView({block:'center'})}");w(g,7500)
def zhyvo(g):
  cl(g,"#demo");w(g,1800)
  for i in range(3):
    g.evaluate("()=>{const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled);const x=b.find(e=>/Почати|Старт|Далі|Наступ|Показати|Завершити питання/.test(e.innerText));x&&x.click()}");w(g,2600)
COL={'lystivka','poshta-mykolaia','navchy-bita','bit-didzhei','kozak-ostriv','kvest-internet','kvest-chat','kvest-muzei','kvest-maisternia','enihma','shyfr','kozak-zadachi','ostrovy-chysel'}
A={"karta":("/a/N8nWk6s9qJxtMWec8NqHsV/",ostriv(16)),"tymko":("/a/Uwp87XtSAtqkAf14gCRYmR/",ostriv(5)),"sortyk":("/a/6Y1an4szqVVtwZXv39sRtr/",ostriv(5)),
"lystivka":("/a/9NgiAzZ4swZ3D9u8UfdPd8/#k2",lystivka),"poshta-mykolaia":("/a/JrnfPGAdu7wi8U8LnkxRiJ/#k2",poshta),"blok-blast":(Q+"block",block),"kiber-raner":(Q+"run",run),"ludo":(Q+"ludo",ludo),"chorna-dira":(Q+"hole",hole),
"basketbol":("/a/Ko62pQS9TpifYfRbfursyX/",basket),"infobytva":("/a/QpQ8oRcCfzF9yRqG3iGbZS/",bytva),"tymko-hra":("/a/CDxe2XfpBqWWN78VnFjgW3/",bytva),"sortyk-hra":("/a/EKnu9rSxpzMvysYqMCFCtN/",bytva),
"zhyva-hra":("/a/VjDGv7q5jjGhtFeWzPK32D/",zhyvo),"arena":("/a/GeqvcYxEHq62ZjZBHxosig/",arena),"navchy-bita":("/a/2iHKDvrRvPSquDAi9LJJPT/#k5",bit),"bit-didzhei":("/a/KGcjg64Hz91E476JsKeSFL/#k5",dj),"kozak-ostriv":("/a/XZ9PqyJQsi5kBzFTCrG62n/",kozak),
"kvest-internet":("/a/AEHKxTbVVW7wurqmuayKJL/",quest(0)),"kvest-chat":("/a/GkCKL4PoKc1ai3Dh3HVJ9Q/",quest(0)),"kvest-muzei":("/a/EjFs51WUKc9yWKeQjxNfoZ/",quest(0)),"kvest-maisternia":("/a/EoHKR6pGUCQ1SktmmAnHAe/",quest(0)),
"enihma":("/a/Prb9xLmqTaJArxXtTu51jU/",enihma),"shyfr":("/a/AaZVCjzwXjByfVxYQE1Cr5/",shyfr),"ostrovy-chysel":("/a/Tb7dHbEef3T3uL6YEEx9vX/",chysla),"kozak-zadachi":("/a/UGPrt7tNfMpJ5HJSh9ybCR/",zadachi)}
def one(n):
  W,H=(1280,720) if n in('karta','tymko','sortyk') else (768,432) if n in COL else (1024,576)
  u,f=A[n];d=f"{O}/_{n}"
  with P() as p:
    b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]);c=b.new_context(viewport={"width":W,"height":H},locale="uk-UA",timezone_id="Europe/Kiev",record_video_dir=d,record_video_size={"width":W,"height":H});g=c.new_page();t0=time.time();er=[]
    g.on("pageerror",lambda e:er.append(str(e)[:120]))
    g.goto(B+u,wait_until="load");w(g,1500);g.evaluate(HIDE);w(g,500);s=time.time()-t0;msg="ok"
    try:f(g)
    except Exception as e:msg="ERR "+str(e)[:260].replace("\n"," ")
    e=time.time()-t0;v=g.video.path();c.close();shutil.move(v,f"{O}/{n}.webm");b.close();shutil.rmtree(d,ignore_errors=True)
  json.dump({"s":round(s,2),"e":round(e,2)},open(f"{O}/{n}.json","w"));print("##",n,msg,round(s,1),round(e,1),er[:3],flush=True)
if __name__=="__main__":
  os.makedirs(O,exist_ok=True)
  if len(sys.argv)==2:one(sys.argv[1])
  else:
    L=(open("tools/proba/LIST").read().split() if os.path.exists("tools/proba/LIST") else []) or list(A);R=[]
    while L or R:
      R=[x for x in R if x.poll() is None]
      while L and len(R)<3:R.append(subprocess.Popen([sys.executable,__file__,L.pop(0)]))
      time.sleep(.3)
