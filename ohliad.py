import sys,base64,io
from PIL import Image,ImageChops,ImageStat
from playwright.sync_api import sync_playwright
B="http://localhost:8765"
with sync_playwright() as p:
    b=getattr(p,sys.argv[1]).launch()
    for u,w,h in [("/a/A5F7QdrJfhdMaaFkBNdjRb/",820,1180),("/barvynka/",820,1180),("/seredovyshcha/dokument/",1180,820),("/stezhka/",390,760),("/prostir-3d/",1180,820),("/seredovyshcha/tablytsi/?set=t1",1180,820)]:
        c=b.new_context(viewport={"width":w,"height":h},service_workers="block");g=c.new_page()
        try:
            g.goto(B+u,wait_until="load");g.wait_for_timeout(2500);g.evaluate("()=>{if(!window.LIVE)window.LIVE={token:()=>Promise.resolve({uid:'u'}),me:()=>null,badge(){}}}");g.add_script_tag(url=B+"/site/ekran.js")
            r=g.evaluate("EKR.snap(false).then(()=>EKR.snap(false)).catch(e=>({err:String(e)}))")
            if r.get("err"): print(u,"ПОМИЛКА",r["err"]);continue
            a=Image.open(io.BytesIO(base64.b64decode(r["u"].split(",")[1]))).convert("RGB");s=Image.open(io.BytesIO(g.screenshot())).convert("RGB").resize(a.size)
            print(u,r["u"][:22],"мс",r["ms"],"КБ",len(r["u"])//1024,"різниця зі справжнім",round(sum(ImageStat.Stat(ImageChops.difference(a,s)).mean)/3,1),"розкид",round(sum(ImageStat.Stat(a).stddev)/3,1))
            m=Image.new("RGB",(a.width*2,a.height));m.paste(s,(0,0));m.paste(a,(a.width,0));f=io.BytesIO();m.save(f,"JPEG",quality=30);print("IMG",u,base64.b64encode(f.getvalue()).decode())
        except Exception as e: print(u,"ERR",str(e)[:200])
        g.evaluate("()=>{}") ;d=g.evaluate("()=>{EKR.meta({pz:5});const x=document.getElementById('ekrP'),r=x&&x.getBoundingClientRect();return x&&[r.width,r.height,innerWidth,innerHeight,document.elementFromPoint(20,20).closest('#ekrP')!==null]}");print("пауза",d);c.close()
