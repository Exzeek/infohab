# знімає ролики й постери 2D-ігор для вкладки «Ігри»: python kino.py [назва…]
import sys,os,json,time,subprocess,glob,shutil
from playwright.sync_api import sync_playwright as P
B="http://localhost:8765";O="/tmp/shots";W,H=1024,576
Q="/a/PQn3pcmqXVtVegiS7e1DX6/s5-1.html?g="
HIDE="""()=>{const r=/Прочитати|Надіслати|На головну/;const go=()=>{document.documentElement.classList.remove('ub-w');document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);if(s.position==='fixed'||s.position==='sticky'){const b=e.getBoundingClientRect();if(e.matches('header.un,.ux,#unFs,#unPj,#unSh')||r.test(e.innerText||'')&&b.width<260||b.width&&b.width<60&&b.left<40)e.style.setProperty('visibility','hidden','important')}});const u=document.querySelector('header.un');if(u)u.style.setProperty('display','none','important');document.body.style.setProperty('border-top','0','important')};go();setInterval(go,250)}"""
def cl(g,s,t=0,**k): g.locator(s).nth(t).click(timeout=4000,**k)
def tx(g,t): g.get_by_text(t,exact=False).locator("visible=true").first.click(timeout=4000)
def w(g,ms): g.wait_for_timeout(ms)
def right(g):  # правильна відповідь в іграх розділу
  g.evaluate("""()=>{const q=document.querySelector('#qbox .q').innerText.replace(/\\s+/g,' ').trim();const b=BANK.filter(x=>x.q.replace(/\\s+/g,' ').trim()===q);const o=[...document.querySelectorAll('#qbox .opt')];const e=o.find(x=>b.some(y=>y.o[0]===x.querySelector('span').textContent))||o[0];e.click()}""")
def start(g,md):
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
  start(g,1);cl(g,"#startRun");w(g,700)
  for i in range(2):
    g.evaluate("""()=>{const q=document.querySelector('#rq').textContent.trim();const b=BANK.filter(x=>x.q.replace(/\\n/g,' ').trim()===q);const G=[...document.querySelectorAll('.gate:not(.ok):not(.bad)')].slice(-3);const i=G.findIndex(e=>b.some(y=>y.o[0]===e.textContent));const me=document.querySelector('#me');window.__want=i}""")
    want=g.evaluate("window.__want")
    for k in (0,2,want if want>=0 else 1):
      r=g.locator("#run").bounding_box();g.mouse.click(r["x"]+r["width"]*(k+.5)/3,r["y"]+r["height"]*.7);w(g,650)
    w(g,3600)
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
    w(g,500)
    for i in (1,2,n):
      g.locator(".il").nth(i).click(timeout=3000);w(g,950)
    g.evaluate("()=>{const b=[...document.querySelectorAll('a,button')].find(e=>e.offsetParent&&/^(Вирушити|Увійти|Відкрити)/.test(e.innerText.trim()));b&&b.click()}")
    w(g,1800);g.evaluate(HIDE)
    g.evaluate("()=>{const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.closest('header'));(b.find(e=>/Почати|Поїхали|Вперед|Грати|Старт/.test(e.innerText))||b[0]).click()}");w(g,1500)
    g.evaluate("()=>{const b=[...document.querySelectorAll('#map button,#map .node,#map [role=button]')].filter(e=>e.offsetParent);b[0]&&b[0].click()}");w(g,2500)
  return f
def lystivka(g):
  g.evaluate("()=>document.querySelector('canvas').scrollIntoView({block:'center'})");w(g,400)
  p=g.evaluate("()=>{const c=[...document.querySelectorAll('canvas')].filter(e=>e.offsetParent&&e.width>50).map(e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height]});return c}")
  print(p);a,b=p[0],p[1];x,y=b[0]+b[2]/2,b[1]+b[3]/2
  g.mouse.move(x,y);g.mouse.down();w(g,300);g.mouse.move(x-(b[0]-a[0])+40,y-(b[1]-a[1])+20,steps=45);g.mouse.move(x-(b[0]-a[0]),y-(b[1]-a[1]),steps=30);w(g,300);g.mouse.up();w(g,3000)
def poshta(g):
  for c in "ПРСВІТ":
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
  g.evaluate("()=>{const e=[...document.querySelectorAll('h2,h3')].find(x=>/Етап 1/.test(x.innerText));e&&e.scrollIntoView()}")
  n=g.locator(".bcard").count()
  for i in range(n):
    g.locator(".bcard").nth(i).click(timeout=2000);w(g,220)
    if i%3==1:g.locator(".bcard").nth(i).click(timeout=2000);w(g,200)
  cl(g,"#chk1");w(g,1500)
def shyfr(g):
  g.evaluate("()=>{const e=[...document.querySelectorAll('h2,h3')].find(x=>/Замок 1/.test(x.innerText));e&&e.scrollIntoView()}")
  for i in range(5):cl(g,"#kPlus");w(g,900)
  w(g,1200)
def enihma(g):
  g.evaluate("()=>{const e=[...document.querySelectorAll('h2,h3')].find(x=>/Ротор/.test(x.innerText));e&&e.scrollIntoView()}")
  for c in "КАВАБАЙТ":
    g.evaluate("c=>{const b=[...document.querySelectorAll('button')].find(e=>e.innerText.trim()===c);b&&b.click()}",c);w(g,800)
def chysla(g):
  cl(g,".is",2);w(g,1200)
  for i in range(4):
    g.evaluate("()=>{const a=String(B.q.a);const b=[...document.querySelectorAll('#arena button')].find(e=>(e.getAttribute('aria-label')||e.innerText).trim()===a&&!e.closest('.pad'));if(b)return b.click();for(const c of a){const k=[...document.querySelectorAll('.pad button')].find(e=>e.innerText===c);k&&k.click()}const o=document.querySelector('.pad .ok');o&&o.click()}");w(g,1900)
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
    w(g,900);g.evaluate("()=>{const c=[...document.querySelectorAll('#app div,#app button')].find(e=>/^Рівень 1/.test(e.innerText.trim())&&e.offsetParent&&getComputedStyle(e).cursor==='pointer');c&&c.click()}");w(g,1500)
    for i in range(3):
      g.evaluate("()=>{try{const c=LEVELS[S.lvl].ch[S.ch];const t=c.type==='single'?c.opts[c.c]:null;const b=[...document.querySelectorAll('#app button')].filter(e=>e.offsetParent);const x=t&&b.find(e=>e.innerText.trim().endsWith(t));(x||b[1]).click()}catch(e){console.log(e)}}");w(g,1600)
      g.evaluate("()=>{const b=[...document.querySelectorAll('#app button')].find(e=>e.offsetParent&&/^(Далі|Продовж|Перевір)/.test(e.innerText.trim()));b&&b.click()}");w(g,1100)
  return f
def arena(g):
  g.evaluate("()=>{location.hash='host'}");w(g,500);cl(g,"#hDemo");w(g,300);cl(g,"#hStart");w(g,900);g.evaluate("()=>{const c=[...document.querySelectorAll('canvas')].filter(e=>e.offsetParent).sort((a,b)=>b.width*b.height-a.width*a.height)[0];c&&c.scrollIntoView({block:'center'})}");w(g,7500)
def zhyvo(g):
  cl(g,"#demo");w(g,1800)
  for i in range(3):
    g.evaluate("()=>{const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled);const x=b.find(e=>/Почати|Старт|Далі|Наступ|Показати/.test(e.innerText));x&&x.click()}");w(g,2600)
A={"karta":("/a/N8nWk6s9qJxtMWec8NqHsV/",ostriv(16)),"tymko":("/a/Uwp87XtSAtqkAf14gCRYmR/",ostriv(5)),"sortyk":("/a/6Y1an4szqVVtwZXv39sRtr/",ostriv(5)),
"lystivka":("/a/9NgiAzZ4swZ3D9u8UfdPd8/#k2",lystivka),"poshta-mykolaia":("/a/JrnfPGAdu7wi8U8LnkxRiJ/#k2",poshta),"blok-blast":(Q+"block",block),"kiber-raner":(Q+"run",run),"ludo":(Q+"ludo",ludo),"chorna-dira":(Q+"hole",hole),
"basketbol":("/a/Ko62pQS9TpifYfRbfursyX/",basket),"infobytva":("/a/QpQ8oRcCfzF9yRqG3iGbZS/",bytva),"tymko-hra":("/a/CDxe2XfpBqWWN78VnFjgW3/",bytva),"sortyk-hra":("/a/EKnu9rSxpzMvysYqMCFCtN/",bytva),
"zhyva-hra":("/a/VjDGv7q5jjGhtFeWzPK32D/",zhyvo),"arena":("/a/GeqvcYxEHq62ZjZBHxosig/",arena),"navchy-bita":("/a/2iHKDvrRvPSquDAi9LJJPT/#k5",bit),"bit-didzhei":("/a/KGcjg64Hz91E476JsKeSFL/#k5",dj),"kozak-ostriv":("/a/XZ9PqyJQsi5kBzFTCrG62n/",kozak),
"kvest-internet":("/a/AEHKxTbVVW7wurqmuayKJL/",quest(0)),"kvest-chat":("/a/GkCKL4PoKc1ai3Dh3HVJ9Q/",quest(0)),"kvest-muzei":("/a/EjFs51WUKc9yWKeQjxNfoZ/",quest(0)),"kvest-maisternia":("/a/EoHKR6pGUCQ1SktmmAnHAe/",quest(0)),
"enihma":("/a/Prb9xLmqTaJArxXtTu51jU/",enihma),"shyfr":("/a/AaZVCjzwXjByfVxYQE1Cr5/",shyfr),"ostrovy-chysel":("/a/Tb7dHbEef3T3uL6YEEx9vX/",chysla),"kozak-zadachi":("/a/UGPrt7tNfMpJ5HJSh9ybCR/",zadachi)}
def one(n):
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
