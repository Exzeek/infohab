#!/usr/bin/env python3
"""Картки на /seredovyshcha/: знімок екрана (media/demo/s/*.webp), відео за дотиком (media/demo/*.mp4), опис одним реченням,
одна кнопка «Відкрити», решта наборів і повний опис — під «Набори» й «Докладніше». Зверху фільтр за класом (ключ vse-k).
Запускати після env_index.py (той щоразу пише сирі картки). Ідемпотентно. Нове середовище: додати рядок у M і знімок."""
import os, re
R = "/home/claude/infohab/"
P = R + "seredovyshcha/index.html"
# шлях середовища → (файл медіа, опис одним реченням)
M = {
 "/seredovyshcha/kaviarnia/": ("kaviarnia", "Попрацюй стажером: афіша, кошторис і презентація для шкільної кав'ярні."),
 "/hramaisternia/": ("hramaisternia", "Збери свою 3D-гру: поле, вороги, монети й правила «КОЛИ — ТО»."),
 "/barvynka/": ("barvynka", "Розмальовуй, малюй і створюй власного героя для мультика."),
 "/atelie/": ("atelie", "Одягни героя й намалюй для нього тканину по клітинках."),
 "/prostir-3d/": ("prostir-3d", "Обведи форму, і вона стане об'ємною."),
 "/seredovyshcha/klaviatura/": ("klaviatura", "Навчися друкувати швидко й не дивитися на клавіші."),
 "/seredovyshcha/pk/": ("pk", "Вікна, меню «Пуск» і браузер на безпечному навчальному комп'ютері."),
 "/seredovyshcha/internet/": ("internet", "Подивися, як фото мандрує мережею маленькими пакетами."),
 "/seredovyshcha/roboarena/": ("roboarena", "Склади правила для робота й випусти його на 3D-арену."),
 "/seredovyshcha/fotolab/": ("fotolab", "3D-фотостудія й фоторепортаж: світло, кадр і те, як фото стає пікселями."),
 "/seredovyshcha/multstudiia/": ("multstudiia", "Зніми 3D-мультик зі своїм героєм, голосом і музикою."),
 "/seredovyshcha/prezentatsiia/": ("prezentatsiia", "Роби слайди, як у PowerPoint, і зберігай файл .pptx."),
 "/seredovyshcha/dyzain/": ("dyzain", "Плакат, інфографіка, колаж і допис для соцмережі."),
 "/seredovyshcha/zalizo/": ("zalizo", "Збери комп'ютер із деталей і перевір, чи він запуститься."),
 "/seredovyshcha/kibershchyt/": ("kibershchyt", "Лови шахрайські повідомлення й захищай свої акаунти."),
 "/seredovyshcha/rozum/": ("rozum", "Керуй розумним класом і навчай штучний інтелект."),
 "/seredovyshcha/merezha/": ("merezha", "Збери мережу: роутер, кабелі, Wi‑Fi й захист."),
 "/seredovyshcha/vektor/": ("vektor", "Малюй іконки й макети з фігур, що не втрачають чіткості."),
 "/seredovyshcha/kodstudiia/": ("kodstudiia", "Малюй, анімуй і створюй музику кодом JavaScript."),
 "/seredovyshcha/istoriialab/": ("istoriialab", "Напиши історію, де читач сам обирає, що буде далі."),
 "/seredovyshcha/tablytsi/": ("tablytsi", "Формули, діаграми й файли .xlsx, як в Excel."),
 "/seredovyshcha/dokument/": ("dokument", "Оформлюй тексти й зберігай .docx, як у Word."),
 "/seredovyshcha/bdzhilka/": ("bdzhilka", "Проведи бджілку до квітки: перші алгоритми зі стрілок."),
 "/seredovyshcha/myshka-klaviatura/": ("myshka", "Клацай, перетягуй і друкуй перші слова."),
 "/seredovyshcha/providnyk/": ("providnyk", "Наведи лад у папках і файлах."),
 "/seredovyshcha/poshta/": ("poshta", "Пиши листи, додавай файли й розпізнавай обман."),
 "/seredovyshcha/git/": ("git", "Зберігай версії коду справжніми командами git."),
 "/seredovyshcha/sortuvannia/": ("sortuvannia", "Впорядкуй числа сам і зрозумій, як це робить програма."),
}
CSS = """<style id="emCss">
main{grid-template-columns:repeat(auto-fill,minmax(310px,1fr))!important}article{gap:8px!important}article .em-t{color:var(--ink);font-size:17px;line-height:1.4}
.em-v{position:relative;display:block;width:calc(100% + 32px);margin:-10px -16px 2px;padding:0;border:0;aspect-ratio:16/9;background:#0002;overflow:hidden;cursor:pointer}.em-v img,.em-v video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.em-v .pl{position:absolute;left:10px;bottom:10px;padding:8px 14px;border-radius:999px;background:#101420d9;color:#fff;font:800 15px/1.2 Nunito,system-ui,sans-serif}.em-v.on .pl{opacity:0}.em-v:focus-visible{outline:4px solid var(--tc,var(--acc));outline-offset:-4px}div.em-v{cursor:default}
.em-o{display:block;text-align:center;padding:13px;border-radius:14px;background:color-mix(in srgb,var(--tc,#2b8a3e) 84%,#000);color:#fff;font-weight:800;font-size:17px;text-decoration:none;margin-top:auto}.em-o:hover{filter:brightness(1.12)}
.em-d summary{cursor:pointer;min-height:40px;display:flex;align-items:center;font-weight:800;color:var(--ink)}.em-d summary::before{content:"▸";margin-right:8px}.em-d[open] summary::before{content:"▾"}.em-d .sets{margin:0 0 6px}.sets b{font-size:14px!important}
.em-f{grid-column:1/-1;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;align-items:center;font-weight:800}.em-f button{flex:none;min-width:44px;min-height:44px;padding:8px 14px;border:2px solid var(--line);border-radius:999px;background:var(--s);color:var(--ink);font:800 16px Nunito,system-ui,sans-serif;cursor:pointer}.em-f button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}.em-h{display:none!important}
</style>"""
JS = """<script id="emJs">(function(){var A=[].slice.call(document.querySelectorAll("main article[data-k]")),F=document.querySelector(".em-f"),K="",calm=matchMedia("(prefers-reduced-motion: reduce)").matches,mouse=matchMedia("(hover:hover)").matches,cur=null;
try{K=localStorage.getItem("vse-k")||""}catch(e){}if(!/^[2-9]$/.test(K))K="";
function ap(){A.forEach(function(a){a.classList.toggle("em-h",!!K&&a.dataset.k.split(" ").indexOf(K)<0);a.querySelectorAll(".sets a[data-n]").forEach(function(x){x.classList.toggle("em-h",!!K&&x.dataset.n.split(" ").indexOf(K)<0)})});F.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.n===K)})}
F.onclick=function(e){var b=e.target.closest("button");if(!b)return;K=b.dataset.n;try{localStorage.setItem("vse-k",K||"all")}catch(x){}ap()};ap();
function stop(b){var v=b.querySelector("video");if(v){v.pause();v.remove()}b.classList.remove("on");b.setAttribute("aria-pressed","false");if(cur===b)cur=null}
function play(b){if(cur===b)return;if(cur)stop(cur);cur=b;var v=document.createElement("video");v.muted=v.loop=v.playsInline=true;v.setAttribute("playsinline","");v.src=b.dataset.v;v.onplaying=function(){b.classList.add("on")};v.onerror=function(){stop(b)};b.append(v);b.setAttribute("aria-pressed","true");var p=v.play();p&&p.catch(function(){stop(b)})}
document.querySelectorAll("button.em-v").forEach(function(b){var t=0;b.onclick=function(){cur===b&&!(mouse&&b._h)?stop(b):play(b)};if(mouse&&!calm){b.onmouseenter=function(){t=setTimeout(function(){b._h=1;play(b)},250)};b.onmouseleave=function(){clearTimeout(t);b._h=0;stop(b)}}});
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(L){L.forEach(function(x){if(!x.isIntersecting&&cur===x.target)stop(cur)})});document.querySelectorAll("button.em-v").forEach(function(b){o.observe(b)})}})()</script>"""
s = open(P, encoding="utf-8").read()
miss = []
def grades(t):
    out = set()
    for a, b in re.findall(r"(\d+)(?:\s*[–-]\s*(\d+))?", t):
        out |= set(range(int(a), int(b or a) + 1))
    return sorted(n for n in out if 2 <= n <= 11)
def card(m):
    a = m.group(0)
    if 'class="em-v' in a:
        return a
    links = re.findall(r'<a href="([^"]+)">(.*?)</a>', a, re.S)
    key = next((k for u, _ in links for k in M if u.startswith(k)), None)
    if not key:
        miss.append(re.sub("<[^>]+>", "", a)[:40]); return a
    f, t = M[key]
    p = re.search(r"<p>(.*?)</p>", a, re.S).group(1)
    sm = re.search(r"<small>(.*?)</small>", a, re.S).group(1)
    h2 = re.search(r"<h2>.*?</h2>", a, re.S).group(0)
    name = re.sub("<span>.*?</span>|<[^>]+>", "", h2)
    img = f'<img src="/media/demo/s/{f}.webp" width="640" height="360" loading="lazy" decoding="async" alt="{name.split(":")[0]}: знімок екрана">'
    vid = os.path.exists(R + f"media/demo/{f}.mp4")
    med = f'<button type="button" class="em-v" data-v="/media/demo/{f}.mp4" aria-pressed="false" aria-label="Подивитися відео: {name.split(":")[0]}">{img}<span class="pl" aria-hidden="true">▶ Як це працює</span></button>' if vid else f'<div class="em-v">{img}</div>'
    K = grades(re.sub("<[^>]+>", "", sm))
    li = []
    for u, x in links:
        b = re.search(r"<b>(.*?)</b>", x)
        g = grades(re.split("кл", b.group(1))[0]) if b and "кл" in b.group(1) else []
        K = sorted(set(K) | set(g))
        if u != key:
            li.append(f'<a href="{u}"' + (f' data-n="{" ".join(map(str, g))}"' if g else "") + f">{x}</a>")
    head = re.match(r"<article([^>]*)>", a).group(1)
    return (f'<article{head} data-k="{" ".join(map(str, K))}">{med}{h2}<p class="em-t">{t}</p><small>{sm}</small><a class="em-o" href="{key}">Відкрити</a>'
            + (f'<details class="em-d"><summary>Набори завдань і опис</summary><div class="sets">{"".join(li)}</div><p>{p}</p></details>' if li else f'<details class="em-d"><summary>Опис</summary><p>{p}</p></details>') + "</article>")
s = re.sub(r"<article.*?</article>", card, s, flags=re.S)
s = re.sub(r'<style id="emCss">.*?</style>|<script id="emJs">.*?</script>|<div class="em-f".*?</div>', "", s, flags=re.S)
F = '<div class="em-f" role="group" aria-label="Клас">Клас:' + "".join(f'<button type="button" data-n="{n}" aria-pressed="false">{n or "Усі"}</button>' for n in ["", 2, 3, 4, 5, 6, 7, 8, 9]) + "</div>"
s = s.replace("</head>", CSS + "</head>", 1).replace("<main>", "<main>" + F, 1).replace("</main>", "</main>" + JS, 1)
# <!--new--> має лишитися на початку main, інакше env_index його не знайде
open(P, "w", encoding="utf-8").write(s)
print("env_media: без медіа", miss)
