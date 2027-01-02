import sys,re,json,subprocess
sys.path.insert(0,"/home/claude/w")
from mis10 import M
R="/home/claude/infohab/"
def idof(n):return re.search(r'a/([A-Za-z0-9]{18,})',open(R+"%03d/index.html"%n).read()).group(1)
IDS={n:idof(n) for n in range(1,21)}
def mission(n):
    t,ic,fm,ti,sc,files,intro,st,ft,fx,fs=M[n]
    return {"tab":t,"icon":ic,"format":fm,"title":ti,"scene":sc,"project":"Лабораторія «Нейрон»","blocks":{},"intro":intro,"stages":[dict({"type":"live","side":1,"run":r,"icon":i,"title":tt,"short":sh,"how":h,"btn":b,"first":f,"hint":hi},**({"pen":p} if p else {})) for r,i,tt,sh,h,b,f,hi,p in st],"finale":{"title":ft,"text":fx,"said":fs}}
if __name__=="__main__":
    for n in map(int,sys.argv[1:]):
        p="a/%s/index.html"%IDS[n];s=subprocess.run(["git","-C",R,"show","origin/main:"+p],capture_output=True,text=True).stdout
        js="\nmission:{" not in s
        if js:
            a=s.index("\nwindow.L={")+1;o,e=json.JSONDecoder().raw_decode(s[a+9:]);o["mission"]=mission(n);NEW="window.L="+json.dumps(o,ensure_ascii=False)+s[a+9+e:s.index("</script>",a+9+e)].rstrip()+"\n"
        else:a=s.index("\nmission:{")+1
        b=[m.start() for m in re.finditer(r"</script><script[^>]*>/\* [=]* ?(Універсальна місія|Місія|Рушій місії|window.MISSION)",s) if m.start()>a][0]
        c=[m.start() for m in re.finditer(r"</script><script[^>]*>/\* =+ ?Рушій уроку",s) if m.start()>=b][0]
        tags='</script>\n<!-- window.MISSION: жива майстерня -->\n<script src="/site/maisternia.js"></script>'+"".join(('<script src="/seredovyshcha/sheet-engine.js"></script>' if x=="ark" else '<script src="/site/piton.js"></script>' if x=="piton" else "")+'<script src="/site/maisternia-%s.js"></script>'%x for x in M[n][5])
        s=s[:a]+(NEW if js else "mission:"+json.dumps(mission(n),ensure_ascii=False,indent=1)+"\n};\n")+tags+s[c+len("</script>"):]
        open(R+p,"w").write(s);print(n,p,len(s))
