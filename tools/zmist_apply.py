#!/usr/bin/env python3
"""Зміст уроків за ігровою біблією (правила 1, 3, 9). Ідемпотентний, запускає rebuild.sh.
data/zmist/chomu.json — {id сторінки: {kod, e:[«чому» до кожної вправи], h:[підказка «куди дивитися» після помилки], v:{№ вправи з 0: {№ варіанта з 1: [чому, підказка]}}, learned:[3], reflect}}.
data/zmist/opts.json  — разові правки варіантів відповідей (надто довгі хибні), вже внесені просто в текст сторінок.
data/zmist/pravky.json — [[id, було, стало]…] точкові правки фактів.
Дані лягають окремим <script id="ihZm"> одразу після window.L, рушій уроку показує їх сам."""
import datetime, glob, json, pathlib, re
R = pathlib.Path("/home/claude/infohab")
Z = R / "tools/data/zmist"
CH = json.loads((Z / "chomu.json").read_text(encoding="utf-8"))
FIX = json.loads((Z / "pravky.json").read_text(encoding="utf-8"))
OLD = re.compile(r'<script id="ihZm">.*?</script>', re.S)
# рушій: що замінити → на що
ENG = [
    ('(ex.e?" "+ex.e:"")', '(ex.e?" 💡 "+ex.e:"")'),
    ('fb.textContent="Ще не так. Спробуй ще раз!"+(st', 'fb.textContent="Ще не так."+(ex.hint?" 👀 "+ex.hint:" Спробуй ще раз!")+(st'),
    # новий варіант після помилки — підказка вже до нового питання
    ('{msg:"Ще не так. Ось новий варіант цього завдання — спробуй!"}', '{msg:"Ще не так. Ось новий варіант."+((ex0.v[st.vi]||{}).hint?" 👀 "+ex0.v[st.vi].hint:" Спробуй!")}'),
    ('fb.textContent="⏭ Завдання пропущено. Розбери його з учителем або повернись пізніше."', 'fb.textContent="⏭ Завдання пропущено. "+(ex.e?"💡 "+ex.e:"Розбери його з учителем або повернись пізніше.")'),
    ('fb.textContent="Ця пара не підходить. Спробуй іншу!"', 'fb.textContent="Ця пара не підходить."+(ex.hint?" 👀 "+ex.hint:" Спробуй іншу!")'),
    ('A.el("p",{},C.finale.text||""));', 'A.el("p",{},C.finale.text||""),...(window.IHFIN?IHFIN(C.finale):[]));'),
    # рейтинг на сайті не працює (потрібен був акаунт артефакту) і суперечить правилу 5 — картка лишається для скриптів, але прихована
    ('el("div",{class:"card"},\n        el("h2",{},"Рейтинг класу"),', 'el("div",{class:"card",hidden:true},\n        el("h2",{},"Рейтинг класу"),'),
    ('" Підіймайся в рейтингу класу!"', '" Вони допоможуть у місії."'),
]
# картки: старе правило «кожна помилка понад дві знімає бали» вже не діє (оцінку рахує site/otsinka.js)
ENG.append(('"📉 Менше помилок — вища оцінка."),el("span",{}," Кожна помилка понад дві знімає бали, а 3 хвилини з картками їх рятують.")', '"🃏 Спершу картки, потім вправи."),el("span",{}," 3 хвилини з картками допоможуть відповідати з першої спроби.")'))
# дата, коли зміст уроку перевірив учитель: {код: "РРРР-ММ-ДД"}; записуємо лише справжню перевірку, порожньо — рядка на сторінці немає
PER = json.loads((Z / "perevireno.json").read_text(encoding="utf-8"))
COD = {v.split("#")[0].strip("/").split("/")[-1]: k for k, v in json.loads((R / "site/codes.json").read_text(encoding="utf-8")).items() if re.match(r"^/?a/[A-Za-z0-9]{20,24}/?$", v.split("#")[0])}
for k, d in PER.items():
    assert k in COD.values() and datetime.date.fromisoformat(d) <= datetime.date.today(), f"perevireno.json: {k} {d}"
PM = re.compile(r'<meta name="zmist-perevireno"[^>]*>')
SET = ('(function(z){var L=window.L;(L.ex||[]).forEach(function(x,i){var P=function(y,p){if(p){if(!y.e)y.e=p[0];if(!y.hint)y.hint=p[1]}},b=[z.e[i],z.h[i]];if(x.v&&x.v.length)x.v.forEach(function(y,j){P(y,j?(z.v[i]||{})[j]:b)});else P(x,b)});'
       'var f=(L.mission||{}).finale;if(f){if(!f.learned)f.learned=z.learned;if(!f.reflect)f.reflect=z.reflect}})(')
n = bez = 0
for p in sorted(glob.glob(str(R / "a/*/index.html"))):
    i = p.split("/")[-2]
    s = o = open(p, encoding="utf-8").read()
    if 'id="exList"' not in s and 'exList' not in s:
        continue
    for a, b in ENG:
        s = s.replace(a, b)
    for f in FIX:
        if f[0] == i:
            s = s.replace(f[1], f[2])
    s = OLD.sub("", s)
    if i in CH:
        c = CH[i]
        m = re.search(r"^window\.L\s*=", s, re.M)
        k = s.find("</script>", m.start()) if m else -1
        if k < 0:
            bez += 1
        else:
            k += len("</script>")
            d = json.dumps({x: c[x] for x in ("e", "h", "v", "learned", "reflect")}, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
            s = s[:k] + '<script id="ihZm">' + SET + d + ")</script>" + s[k:]
    # зручний урок: шапка в рядок, вправи по одній (site/lesson-focus.js)
    LF = '<script src="/site/lesson-focus.js" defer></script>'
    if LF not in s and 'class:"tabs"' in s and "gx-hud{" not in s:
        s = s.replace('<script src="/site/app.js" defer></script>', '<script src="/site/app.js" defer></script>' + LF, 1)
    # спокійний екран уроку (site/spokii.js): усюди, де є зручний урок (вибір учителя 1.01.2027)
    SP = '<script src="/site/spokii.js" defer></script>'
    if SP not in s and LF in s:
        s = s.replace(LF, LF + SP, 1)
    s = PM.sub("", s)
    if COD.get(i) in PER:
        s = s.replace("</head>", '<meta name="zmist-perevireno" content="%s"></head>' % PER[COD[i]], 1)
    if s != o:
        open(p, "w", encoding="utf-8").write(s)
        n += 1
print(f"zmist_apply: оновлено сторінок {n}, уроків з «чому» {len(CH)}, без місця для даних {bez}")
