import json,re,sys,time,urllib.request as u
from concurrent.futures import ThreadPoolExecutor as T
B="https://urokinfo.com.ua"
def g(p):
    for i in range(3):
        try:
            with u.urlopen(u.Request(B+p,headers={"User-Agent":"urokinfo-check","Cache-Control":"no-cache"}),timeout=20) as r: return r.status,r.read()
        except Exception as e: err=e; time.sleep(2)
    return 0,str(err).encode()
want=sys.argv[1]
for i in range(50):
    s,b=g("/sw.js?x=%d"%time.time()); v=re.search(r'const V="([^"]+)"',b.decode("utf8","ignore"))
    if v and v[1]==want: break
    time.sleep(8)
print("ПЕРЕВІРКА версія кешу:",v and v[1],"✅" if v and v[1]==want else "❌")
sw=b.decode("utf8"); ps=[]
for n in("CORE","ENV"): ps+=json.loads(re.search(n+r"=(\[[^\]]*\])",sw)[1])
ps=sorted(set(ps)); bad=[]
with T(12) as t:
    for p,(s,b) in zip(ps,t.map(g,ps)):
        if s!=200 or not b: bad.append((p,s,len(b)))
print("ПЕРЕВІРКА файлів:",len(ps),"порожніх чи недоступних:",len(bad),bad[:8],"❌" if bad else "✅")
s,b=g("/barvynka/app.js"); s2,b2=g("/barvynka/");print("ПЕРЕВІРКА кнопка в сторінці:","✅" if b"vFit" in b2 else "❌",len(b2));print("ПЕРЕВІРКА правка в app.js:","✅" if b'function settle()' in b else "❌",len(b))
