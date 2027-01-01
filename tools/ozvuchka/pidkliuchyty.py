"""Запуск після zapys.py zbirka. Виймає вбудовані записи зі сторінок уроків 2–4 класу й підключає /ozvuchka/<клас>/<тема>.js. Повторний запуск нічого не змінює."""
import re, glob, json, os, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = {"2": "N8nWk6s9qJxtMWec8NqHsV", "3": "Uwp87XtSAtqkAf14gCRYmR", "4": "6Y1an4szqVVtwZXv39sRtr"}
OLD = "const b=AUD[L[i]];\n    if(b){"
NEW = "const b=AUD[L[i]];\n    if(!b&&window.AUDwait>0){setTimeout(()=>play(i),120);return} /* записи ще завантажуються */\n    if(b){"
TTS = [("else{speakTTS(L[i],force);}", "else{speakTTS(L[i],force,()=>{window.__spGap=Date.now();setTimeout(()=>play(i+1),250)});}"),
       ("function speakTTS(t,force){\n  if(!('speechSynthesis' in window))return; if(!ukVoice){ if(force) fact('На цьому комп’ютері немає українського голосу. Спробуйте браузер Edge.'); return; }",
        "function speakTTS(t,force,nx){\n  if(!('speechSynthesis' in window)){nx&&nx();return} if(!ukVoice){ if(force) fact('На цьому комп’ютері немає українського голосу. Спробуйте браузер Edge.'); nx&&nx(); return; }"),
       ("u.rate=.92; u.pitch=1.1; speechSynthesis.speak(u);\n}", "u.rate=.92; u.pitch=1.1; if(nx)u.onend=nx; speechSynthesis.speak(u);\n}")]
n = 0
for g, d in D.items():
    for f in sorted(glob.glob(f"{ROOT}/a/{d}/t*.html")):
        tp = os.path.basename(f)[:-5]; js = f"{ROOT}/ozvuchka/{g}/{tp}.js"
        if not os.path.exists(js): print("немає запису", g, tp); continue
        s = o = open(f, encoding="utf8").read()
        i = s.find("window.AUD = {")
        if i > 0:
            _, e = json.JSONDecoder().raw_decode(s, s.index("{", i))
            s = s[:i] + "window.AUD={};window.AUDwait=2;setTimeout(function(){window.AUDwait=0},8000);" + s[e + (s[e] == ";"):]
        tags = "".join(f'<script class="ozv" src="/ozvuchka/{g}/{x}.js?v={hashlib.sha1(open(f"{ROOT}/ozvuchka/{g}/{x}.js", "rb").read()).hexdigest()[:8]}" async onload="window.AUDwait--" onerror="window.AUDwait--"></script>' for x in ("spilne", tp))
        if 'class="ozv"' in s: s = re.sub(r'(<script class="ozv".*?</script>)+', tags, s)
        else:
            k = s.index("window.AUDwait=2"); k = s.index("</script>", k) + 9; s = s[:k] + "\n" + tags + s[k:]
        if NEW not in s: assert s.count(OLD) == 1, f; s = s.replace(OLD, NEW)
        # фраза без запису: читає голос пристрою, і після нього звучить наступна (досі після такої фрази все замовкало)
        for x, y in TTS: s = s.replace(x, y)
        if s != o: open(f, "w", encoding="utf8").write(s); n += 1
print("змінено сторінок:", n)
