"""Озвучка уроків 2–4 класу голосом Microsoft Edge uk-UA-OstapNeural (вибір Євгена, 22.12.2026) з рівними паузами на розділових знаках.
Потрібно: pip install edge-tts numpy marisa-trie; ukrainian-word-stress (словник для vymova.py); ffmpeg.
  python3 zapys.py zapys phrases.json кеш/               — записати (повторний запуск дописує лише нове)
  python3 zapys.py zbirka phrases.json кеш/ ozvuchka/    — зібрати файли сайту
phrases.json: {клас:{тема:[фрази]}}.
Наголоси Остапу задати не можна: знак U+0301 ламає слово (читає «м'який знак»), тому «+» зі speech() тут прибираємо."""
import sys,os,re,json,base64,hashlib,subprocess,asyncio,ssl,collections
import numpy as np
from vymova import speech
VOICE="uk-UA-OstapNeural"; RATE="-5%"; SR=24000; H=120   # H: крок 5 мс
PAUSE={",":.34,"—":.45,":":.50,";":.50,"(":.34,")":.34,".":.85,"!":.85,"?":.85,"…":.85}
WORD=re.compile(r"[А-Яа-яІіЇїЄєҐґA-Za-z0-9'’]+(?:-[А-Яа-яІіЇїЄєҐґA-Za-z0-9'’]+)*")
def good(t): return not re.fullmatch(r"[a-z]+",t) and "#" not in t
# Написання лише для голосу: ці слова Остап інакше читає по літерах або ламає (Тимко → «Т-М-К-О»). Текст на сторінках не змінюємо.
OSTAP=[(r"\bТимк(?=о|а|у|ові|ом)","Тим-к"),(r"\bСортик","Сорт-ик"),(r"\b[Вв]індовс","Віндоус"),(r"\b[Кк]апс лок","Caps Lock"),(r"\b[Мм]ейккод","мейк код"),(r"\bЗ'їж","Зїж"),(r"\bз'їж","зїж"),(r"\bзап'ястку","запьястку")]
def spoken(t):
    s=re.sub(r"\s+"," ",speech(t).replace("+","").replace("–","—")).strip()
    for a,b in OSTAP: s=re.sub(a,b,s)
    return s
def key(t): return hashlib.sha1((VOICE+RATE+json.dumps(PAUSE)+spoken(t)).encode()).hexdigest()[:16]

def breaks(text,words):
    """[(кінець слова, початок наступного, пауза)] для місць із розділовим знаком"""
    pos=0; at=[]; low=text.lower()
    for o,d,w in words:
        k=low.find(w.lower(),pos)
        if k<0: at.append(None); continue
        at.append((k,k+len(w),o,o+d)); pos=k+len(w)
    out=[]
    for a,b in zip(at,at[1:]):
        if not a or not b: continue
        p=[PAUSE[c] for c in text[a[1]:b[0]] if c in PAUSE]
        if p: out.append((a[3],b[2],max(p)))
    return out
def shape(x,br):
    """Кожну паузу на розділовому знаку робить потрібної довжини; тишу на краях обрізає."""
    n=len(x)//H; e=np.abs(x[:n*H].reshape(n,H)).max(1); q=e<np.abs(x).max()*.02
    loud=np.flatnonzero(~q); first,last=max(loud[0]*H-960,0),min((loud[-1]+1)*H+2400,len(x))
    out=[]; p=first; fade=np.linspace(1,0,H,dtype=np.float32)
    for a,b,want in br:
        l,r=max(int((a-.15)*SR)//H,p//H),min(int((b+.15)*SR)//H,n)
        if r-l<2: continue
        best=(0,0); st=None
        for z in range(l,r+1):
            if z<r and q[z]: st=z if st is None else st
            elif st is not None:
                if z-st>best[1]-best[0]: best=(st,z)
                st=None
        if best[1]==best[0]: m=l+int(np.argmin(e[l:r])); best=(m,m)
        w=int(want*SR); have=(best[1]-best[0])*H; cut=best[0]*H+have//2
        seg=x[p:cut]
        if have>=w: seg=x[p:best[0]*H+w//2]; p=best[1]*H-(w-w//2); out.append(seg); continue
        seg=seg.copy()
        if len(seg)>H: seg[-H:]*=fade
        out+=[seg,np.zeros(w-have,np.float32)]; p=cut
    out.append(x[p:last]); y=np.concatenate(out); y[-H:]*=fade
    v=y[np.abs(y)>.01]; g=min(.11/max(float(np.sqrt((v**2).mean())),1e-4),.95/float(np.abs(y).max()))
    return y*g
def ff(args,data): return subprocess.run(["ffmpeg","-v","error",*args],input=data,capture_output=True,check=True).stdout
def finish(raw,words,text,f):
    x=np.frombuffer(ff(["-i","-","-f","f32le","-ar",str(SR),"-ac","1","-"],raw),np.float32)
    y=shape(x,breaks(text,words))
    b=ff(["-f","f32le","-ar",str(SR),"-ac","1","-i","-","-b:a","32k","-map_metadata","-1","-write_xing","0","-f","mp3","-"],y.astype(np.float32).tobytes())
    open(f+".tmp","wb").write(b); os.rename(f+".tmp",f)
async def record(P,out,limit=0):
    import edge_tts,edge_tts.communicate as C
    ca=os.path.expanduser("~/.ccr/ca-bundle.crt")
    if os.path.exists(ca): C._SSL_CTX=ssl.create_default_context(cafile=ca)
    todo={key(t):spoken(t) for g in P for L in P[g].values() for t in L if good(t)}
    todo=[(k,t) for k,t in todo.items() if not os.path.exists(f"{out}/{k}.mp3")]
    todo=todo[:limit] if limit else todo; fail=[]; sem=asyncio.Semaphore(8)
    async def one(k,t):
        async with sem:
            for a in range(5):
                try:
                    raw=b""; w=[]
                    async for c in edge_tts.Communicate(t,VOICE,rate=RATE,proxy=os.environ.get("HTTPS_PROXY"),boundary="WordBoundary").stream():
                        if c["type"]=="audio": raw+=c["data"]
                        else: w.append((c["offset"]/1e7,c["duration"]/1e7,c["text"]))
                    if not raw: raise ValueError("порожній запис")
                    await asyncio.to_thread(finish,raw,w,t,f"{out}/{k}.mp3"); return
                except Exception as e:
                    if a==4: fail.append((t,repr(e)[:150]))
                    await asyncio.sleep(1+2*a)
    await asyncio.gather(*(one(k,t) for k,t in todo)); print("записано",len(todo)-len(fail),"не вдалося",fail)
def build(P,out,site):   # фрази, що є в 3+ темах, лежать один раз у spilne.js
    for g in P:
        os.makedirs(f"{site}/{g}",exist_ok=True)
        cnt=collections.Counter(t for L in P[g].values() for t in set(L)); sp={t for t in cnt if cnt[t]>2}
        for tp,L in [*P[g].items(),("spilne",sorted(sp))]:
            d={t:base64.b64encode(open(f"{out}/{key(t)}.mp3","rb").read()).decode() for t in L if good(t) and (tp=="spilne" or t not in sp)}
            open(f"{site}/{g}/{tp}.js","w",encoding="utf8").write("Object.assign(window.AUD=window.AUD||{},"+json.dumps(d,ensure_ascii=False,separators=(",",":"))+");\n")
if __name__=="__main__":
    A=sys.argv[1:]; P=json.load(open(A[1],encoding="utf8"))
    if A[0]=="zbirka": build(P,A[2],A[3])
    else: os.makedirs(A[2],exist_ok=True); asyncio.run(record(P,A[2],int(A[3]) if len(A)>3 else 0))
