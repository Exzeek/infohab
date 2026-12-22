"""Запуск після zapys.py zbirka. Виймає вбудовані записи зі сторінок уроків 2–4 класу й підключає /ozvuchka/<клас>/<тема>.js. Повторний запуск нічого не змінює."""
import re, glob, json, os, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = {"2": "N8nWk6s9qJxtMWec8NqHsV", "3": "Uwp87XtSAtqkAf14gCRYmR", "4": "6Y1an4szqVVtwZXv39sRtr"}
OLD = "const b=AUD[L[i]];\n    if(b){"
NEW = "const b=AUD[L[i]];\n    if(!b&&window.AUDwait>0){setTimeout(()=>play(i),120);return} /* записи ще завантажуються */\n    if(b){"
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
        if s != o: open(f, "w", encoding="utf8").write(s); n += 1
print("змінено сторінок:", n)
