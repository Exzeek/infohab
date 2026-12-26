#!/usr/bin/env python3
"""Збирає сторінки «Міст класів»: /misto/ (6), /misto/5/, /misto/7/, /misto/8/, /misto/9/.
Теми й коди бере з site/codes.json та даних уроків (window.L), назви споруд — з таблиці CITY нижче.
Запускати вручну, коли змінилися теми, проєкти чи назви: python3 tools/misto_build.py && bash tools/rebuild.sh
3D-споруди — у misto/k<клас>.js, спільне — misto/misto.js (рушій), ui.js (панель), dekor.js (прикраси)."""
import json, re, subprocess, base64, html
from pathlib import Path
R = Path("/home/claude/infohab")
CODES = json.load(open(R / "site/codes.json", encoding="utf-8"))
PF = "/a/F8CqbBk7kxnBzTjFpTHVuV/"
# n назва, s розділ, e емодзі, c колір, up золота версія, pr адреса проєкту, parts 8 частин
CITY = {
 5: dict(name="Містечко ЦифроДоп", sub="містечко ЦифроДоп", c=("#c2255c", "#f783ac", "#a51d4d"), he="🤖", hg="Біта", ex="Служба Біта", flag=dict(v="dia", a="#c2255c", b="#ffd43b", e="🤖"),
  desc="Комп'ютер-майстерня, порт Інтернету, друкарня, гральня Scratch і арт-студія",
  ranks=["Біт прокинувся", "Новачок служби", "Помічник Біта", "Майстер ЦифроДопу", "Старший майстер", "Легенда ЦифроДопу"], b=[
  ("Майстерня ПК", "Вивчаємо основи", "🖥️", "#c2255c", "Золота корона", "p5-1.html", "Стіл-фундамент|Системний блок|Великий монітор|Робочий стіл на екрані|Клавіатура-ґанок|Мишка|Шафа з папками|Шестерні налаштувань"),
  ("Порт Інтернету", "Користуємось інтернетом", "⚓", "#1098ad", "Золоті листи-пташки", "p5-2.html", "Причал|Підмурок маяка|Вежа маяка|Світло маяка|Поштова скринька|Корабель-браузер|Щит безпеки|Глобус сайтів"),
  ("Друкарня", "Створюємо документ", "📰", "#7048e8", "Золоте перо", "p5-3.html", "Основа|Корпус друкарні|Вікна й двері|Лоток із папером|Кольорові фарби|Стенд із розкладом|Велика літера «А»|Конвеєр газет"),
  ("Гральня Scratch", "Алгоритми та програми", "🧩", "#f08c00", "Золотий джойстик", "p5-4.html", "Сцена|Помаранчеві блоки|Сині блоки|Зелені блоки|Вежа циклу|Стрибунець|Олівець, що малює|Прапорець старту"),
  ("Арт-студія", "Створюємо зображення", "🎨", "#e64980", "Золота палітра", "p5-5.html", "Палітра-поміст|Стіни студії|Скляний дах|Великий мольберт|Тюбики фарб|Фоторамки|Пензлі-колони|Плакат")]),
 6: dict(name="Мікроферма Бульбика", sub="мікроферма", c=("#2f9e4f", "#5cc77a", "#1f6b38"), he="🐞", hg="Бульбика", ex="Команда Бульбика", flag=dict(v="hor", a="#2f9e44", b="#ffd43b", e="🐞"),
  desc="Студія, теплиця, вежа, майстерня й обсерваторія", ranks=None, b=None),
 7: dict(name="Кібербаза", sub="Кібербаза", c=("#364fc7", "#91a7ff", "#2f44ad"), he="🛰️", hg="Ади", ex="Екіпаж Ади", flag=dict(v="kolo", a="#1c7ed6", b="#ffd43b", e="🛰️"),
  desc="Космічна база з серверною, вебстудією, архівом, лабораторією коду й медіастудією",
  ranks=["Перша висадка", "Стажер бази", "Технік бази", "Інженер бази", "Капітан бази", "Легенда Кібербази"], b=[
  ("Серверна", "Мій цифровий простір", "🗄️", "#4c6ef5", "Золоте ядро мережі", "p7-1.html", "Платформа|Серверні шафи|Купол|Мережеві кабелі|Тарілка зв'язку|Сховище файлів|Силове поле|Робот-охоронець"),
  ("Вебстудія", "Візуальний контент", "🌐", "#15aabf", "Золота ракета релізу", "p7-2.html", "Платформа|Командний модуль|Вікно браузера|Меню сайту|Блоки контенту|Кран-конструктор|Антена публікації|ШІ-куля Ади"),
  ("Архів документів", "Дизайн документів", "📄", "#f59f00", "Золота печатка", "p7-3.html", "Платформа|Вежа архіву|Поверхи-сторінки|Колонтитули|Ліфт|Рукав злиття|Голограма документа|Капсули пошти"),
  ("Лабораторія коду", "Графічне програмування", "🐢", "#40c057", "Золота черепаха", "p7-4.html", "Платформа|Лабораторія|Екран коду|Черепашка-художниця|Кола й квадрати|Неонова спіраль|Гральний кубик|Мішень для тестів"),
  ("Медіастудія", "Медіадизайн", "🎥", "#e64980", "Золота кнопка Play", "p7-5.html", "Платформа|Павільйон|Велика камера|Мікрофон|Звукова хвиля|Галерея знімків|Прожектори|Кіноплівка")]),
 8: dict(name="Місто ліги", sub="місто ліги", c=("#e0661b", "#ffa366", "#a8480f"), he="🏀", hg="Дриблика", ex="Команда ліги", flag=dict(v="ver", a="#f08c00", b="#ffffff", e="🏀"),
  desc="Технічний центр, палац статистики, тренажерна коду, студія дизайну, медіацентр і арена",
  ranks=["Вихід на поле", "Новачок ліги", "Гравець ліги", "Гравець старту", "Капітан команди", "Чемпіон ліги", "Легенда ліги"], b=[
  ("Технічний центр", "Основи інформатики", "⚙️", "#e0661b", "Золотий чип", "/a/BrDBvPuVhVUPUd6RmXFzxx/", "Плата-фундамент|Процесор|Планки пам'яті|Вікна системи|Диск-сховище|Щит захисту|Дрон майбутнього|Сонячна станція"),
  ("Палац статистики", "Працюємо із числами", "📊", "#2f9e44", "Золотий стовпчик", "/a/TQzBoXVSGBVaXbfyJhQqih/", "Майданчик|Трибуна|Табло-таблиця|Стовпці чисел|Калькулятор|Брама «ТАК чи НІ»|Гірка-графік|Кругова діаграма"),
  ("Тренажерна коду", "Програмування", "💻", "#1c7ed6", "Золотий м'яч", "p8-3.html", "Паркет|Зал|Арковий дах|Баскетбольний щит|Екран print()|Розвилка if|Бігова доріжка|М'ячі-функції"),
  ("Студія дизайну", "Графічні інтерфейси", "✏️", "#7048e8", "Золоте перо", "p8-4.html", "Поміст|Скляний куб|Векторна крива|Фігури-примітиви|Літери «Аа»|Сітка макета|Великий олівець|Телефон-прототип"),
  ("Медіацентр", "Сайт і верстка", "🌍", "#e64980", "Золотий глобус", "p8-5.html", "Майданчик|Каркас із тегів|Поверхи сайту|Кольори CSS|Вебформа|Сервер хостингу|Лупа пошуку|Дерево версій"),
  ("Арена ліги", "Дизайн-мислення", "🏟️", "#f08c00", "Золотий салют", "p8-6.html", "Поле|Трибуни|Другий ярус|Прапори бренду|Щогли світла|Емблема ліги|Стікери ідей|Лампа ідей")]),
 9: dict(name="Кавове місто «Байт»", sub="кавове місто «Байт»", c=("#0f8a8a", "#4fd1c5", "#0b6a6a"), he="☕", hg="Мокко", ex="Команда Байта", flag=dict(v="tri", a="#1098ad", b="#ffffff", e="☕"),
  desc="Розумна кав'ярня, склад даних, бюро замовлень, офіс розробки й 3D-майстерня",
  ranks=["Перша чашка", "Стажер «Байта»", "Бариста даних", "Інженер кав'ярні", "Шеф розробки", "Легенда «Байта»"], b=[
  ("Розумна кав'ярня", "Життя з розумними пристроями", "☕", "#0f8a8a", "Золоте зерно", "p9-1.html", "Тераса|Стіни кав'ярні|Смугастий навіс|Велика кавомашина|Датчики|Плата-контролер|Робот-бариста|Столики надворі"),
  ("Склад даних", "Дані, інформація, безпека", "🫘", "#e8590c", "Золотий потік даних", "p9-2.html", "Майданчик|Перший силос|Другий силос|Третій силос|Конвеєр зерен|Двійковий код|Хмара даних|Читальня"),
  ("Бюро замовлень", "Упорядкування даних", "🗃️", "#7048e8", "Золотий ключ", "/a/Y35Bt6ZpwoMGTnu8nkpF13/", "Основа|Картотека|Таблиці-поверхи|Вікно замовлень|Лійка запитів|Друкар звітів|Зв'язки таблиць|Вагончики експорту"),
  ("Офіс розробки", "Програмні проєкти", "🧑‍💻", "#1c7ed6", "Золота зірка релізу", "p9-4.html", "Основа|Перший поверх|Другий поверх|Екран із кодом|Полиця бібліотек|Стовпчики сортування|Книга документації|Пастка для багів"),
  ("3D-майстерня", "3D-моделювання", "🧊", "#f08c00", "Золотий пончик", "p9-5.html", "Поміст|Рама 3D-принтера|Рухома каретка|Надрукована вежа|Куб, куля й конус|Лисиця з полігонів|Камера сцени|Світло рендера")]),
}
JS = "const fs=require('fs');const o={};for(const f of process.argv.slice(1)){const t=fs.readFileSync(f,'utf8');const m=t.match(/window\\.L\\s*=\\s*/);if(!m)continue;const s=t.slice(m.index),e=s.indexOf('</script>');global.window={};try{new Function('window',s.slice(0,e))(window)}catch(x){}const L=window.L||{};o[f.split('/').slice(-2)[0]]=[L.title,L.section,L.topic]}console.log(JSON.stringify(o))"
def lessons(k):
    it = [(c, u.split("/")[2]) for c, u in sorted(CODES.items()) if len(c) == 3 and c[0] == str(k) and u.startswith("/a/")]
    d = json.loads(subprocess.run(["node", "-e", JS] + [str(R / f"a/{i}/index.html") for _, i in it], capture_output=True, text=True, check=True).stdout)
    S = {}
    for c, i in it:
        if i not in d or not d[i][1]: raise SystemExit(f"немає даних уроку {c} {i}")
        t, s, n = d[i]; q = S.setdefault(int(s), {}).setdefault(int(n), {"c": c, "t": t, "i": []}); q["i"].append(i)
    return [[S[s][n] for n in sorted(S[s])] for s in sorted(S)]
def project(pr):
    u = pr if pr.startswith("/") else PF + pr
    f = R / (u.strip("/") + ("" if u.endswith(".html") else "/index.html"))
    P = json.loads(base64.b64decode(re.search(r'window\.P\s*=.*?atob\("([^"]+)"', f.read_text(encoding="utf-8"), re.S)[1]))
    n = sum(len(s["qs"]) for s in P["steps"])
    return P["id"], n, next(c for c, v in CODES.items() if v == u and len(c) == 4)
def city(k):
    q = CITY[k]
    if k == 6:  # перше місто: дані лишаються у самій сторінці
        o = json.loads(re.search(r"window\.CITY=(\{.*?\});</script>", (R / "misto/index.html").read_text(encoding="utf-8"), re.S)[1]); b, ranks = o["b"], o["ranks"]
    else:
        L = lessons(k); ranks = q["ranks"]; b = []
        assert len(L) == len(q["b"]) and len(ranks) == len(L) + 1, k
        for (n, s, e, c, up, pr, parts), les in zip(q["b"], L):
            parts = parts.split("|"); assert len(parts) == 8, n
            pid, tot, pc = project(pr); assert pid.startswith(f"G{k}-"), pid
            b.append({"n": n, "s": s, "e": e, "c": c, "parts": parts, "up": up, "pc": pc, "pid": [pid, tot], "les": les})
    return {"k": k, "name": q["name"], "he": q["he"], "hg": q["hg"], "ex": q["ex"], "cd": q["c"][2], "flag": q["flag"], "b": b, "ranks": ranks}
def page(k):
    q, Y = CITY[k], city(k); u = "/misto/" if k == 6 else f"/misto/{k}/"
    E = lambda s: html.escape(s, quote=True)
    ttl = f"Місто {k} класу: {q['sub']}, що росте від уроків"
    d = f"3D-місто {k} класу на urokinfo: кожна пройдена тема з інформатики додає споруду, а проєкт розділу робить її золотою. Без реєстрації."
    sw = "".join(f'<a href="{"/misto/" if c == 6 else f"/misto/{c}/"}"{" aria-current=page" if c == k else ""} aria-label="Місто {c} класу"><span>{CITY[c]["he"]}</span>{c} клас</a>' for c in CITY)
    data = json.dumps(Y, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'''<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(ttl)}</title><meta name="description" content="{E(d)}"><meta property="og:title" content="{E(ttl)}"><meta property="og:locale" content="uk_UA"><meta property="og:url" content="https://urokinfo.com.ua{u}"><meta property="og:image" content="https://urokinfo.com.ua/media/og/misto{k}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="https://urokinfo.com.ua{u}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site/fonts.css"><link rel="modulepreload" href="/site/vendor/three.module.min.js"><link rel="modulepreload" href="/misto/k{k}.js">
<style>:root{{--c0:{q["c"][0]};--c1:{q["c"][1]};--cd:{q["c"][2]}}}</style><link rel="stylesheet" href="/misto/misto.css"></head>
<body><main>
<div class="hd"><h1>🏰 Місто {k} класу: {q["sub"]}</h1><button type="button" id="wh"></button><span class="rk" id="rk"></span></div>
<div class="vw"><div id="v" role="group" aria-label="3D-місто"><div id="lbs"></div><div class="ct"><button type="button" id="bl" aria-label="Повернути ліворуч">↺</button><button type="button" id="br" aria-label="Повернути праворуч">↻</button><button type="button" id="zp" aria-label="Наблизити">＋</button><button type="button" id="zm" aria-label="Віддалити">－</button><button type="button" id="ba" aria-label="Показати все місто" hidden>⤢</button></div><button type="button" id="dm">👀 Яким воно стане</button><div id="nw" role="status" hidden></div></div>
<div class="ov"><button type="button" id="wa">🚶 Прогулятись</button><button type="button" id="fb">🚩 Прапор</button><button type="button" id="db">🎨 Прикрасити</button><button type="button" id="ph" aria-label="Листівка з містом">📸<span class="wd"> Листівка</span></button></div></div>
<div class="pn"><section class="cd" id="nx"></section><section class="cd" id="bd" aria-live="polite"></section>
<section class="cd"><h2>🗺️ Міста інших класів</h2><nav class="sw2" aria-label="Міста класів" style="margin-top:10px">{sw}</nav><div class="bx"><a href="/{k}-klas/">📘 Усі уроки {k} класу</a><a href="/skrynia/">🎒 Мій рюкзак</a></div>
<details><summary>⚙️ Ми почали не з першої теми</summary><p class="mut">Познач, до якої теми клас уже дійшов. Споруди за ці теми з'являться одразу.</p><select id="fr" aria-label="Клас уже пройшов теми до"></select></details>
<details><summary>🖥️ Місто гальмує?</summary><p class="mut">Легка графіка прибирає тіні, хвилі й траву. На слабкому комп'ютері вона вмикається сама.</p><div class="tb2"><button type="button" data-lt="0">✨ Гарна</button><button type="button" data-lt="1">🪶 Легка</button></div></details>
<details><summary>❓ Як росте місто</summary><p>Кожна пройдена тема (7 із 10 завдань і більше) додає споруді нові частини. Проєкт розділу робить її золотою. Монет і крамниці тут немає: будує лише навчання.</p><p>Де видно 🔧, район чекає на місію: зроби практику чи гру, і він оживе. А «Місто класу» росте від уроків і домашніх, які ви робите за кодом учителя. Імен у ньому немає.</p><p>Нові теми відкривають і прикраси: торкнись споруди та натисни «Прикрасити». Прапор можна змінити будь-коли.</p><p>Кнопка 🔊 вмикає звуки вулиці й мелодію, кожне окремо. У «Прикрасити» обери звук споруди або запиши свій: запис лишається тільки на цьому пристрої.</p><p>За одним комп'ютером можуть будувати кілька учнів: торкнись 👤 угорі й обери своє ім'я.</p><p>Місто живе в цьому браузері. Щоб забрати його додому, збережи файл у «Моєму рюкзаку».</p></details></section></div>
</main><dialog class="fl" id="fd" aria-labelledby="fh"></dialog>
<script>window.CITY={data};</script>
<script src="/site/bud.js"></script><script src="/site/shliakh.js"></script><script type="module" src="/misto/ui.js"></script><script src="/site/xp.js" defer></script><script src="/site/nav.js" defer></script></body></html>
'''
if __name__ == "__main__":
    P = {k: page(k) for k in CITY}
    for k, t in P.items():
        f = R / ("misto/index.html" if k == 6 else f"misto/{k}/index.html"); f.parent.mkdir(exist_ok=True); f.write_text(t, encoding="utf-8")
        Y = json.loads(re.search(r"window\.CITY=(\{.*?\});</script>", t, re.S)[1])
        print(k, len(t), [(b["pid"], b["pc"], len(b["les"])) for b in Y["b"]])
