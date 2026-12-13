#!/usr/bin/env python3
"""Урок-квест 6 кл Р1 Т1 «Справа про зниклу презентацію» (G6-01Q).
Шаблон — сторінка 624 (новий рушій етапів), розминка/вправи/картки — з уроку 601 без змін.
Рушій доповнено: етап `safe` (сейф із кодом), смужка «Код сейфа», мапа станцій із Бульбиком,
брифінг-досьє, числове поле в `config`. Запуск: python3 tools/build_g6_01q.py
"""
import json, os, re, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NEW = "64SZxGV7eRipMZJuDjTJNj"
TPL = "2P6KH8dZH66RzTAPPyjDhy"   # 624
SRC = "4Mr3Y6HsAvQqmEue3qFSD8"   # 601
TITLE = "Справа про зниклу презентацію — інформатика 6 клас"

def read(p): return open(os.path.join(ROOT, p), encoding="utf-8").read()

tpl = read(f"a/{TPL}/index.html")
src = read(f"a/{SRC}/index.html")

def blocks(h): return [m for m in re.finditer(r"<script>([\s\S]*?)</script>", h)]
def L_of(h):
    js = next(m.group(1) for m in blocks(h) if "window.L=" in m.group(1))
    out = subprocess.run(["node", "-e", "global.window={};eval(require('fs').readFileSync(0,'utf8'));process.stdout.write(JSON.stringify(window.L))"],
                         input=js, capture_output=True, text=True, check=True).stdout
    return json.loads(out)

L601 = L_of(src)

# ---------------- дані уроку ----------------
mission = {
 "tab": "🕵️ Розслідування", "icon": "🕵️", "format": "квест-розслідування: 5 станцій → 5 цифр → сейф",
 "title": "Справа про зниклу презентацію",
 "intro": "Слайдоїд пробрався в комп'ютер і розсипав презентацію для ярмарку «Класний Врожай»! "
          "Агенція «Слайд-Розшук» і детектив Бульбик 🐞 беруться до справи. На кожній станції — брифінг і завдання; "
          "за кожну розкриту станцію отримаєте <b>цифру коду</b>. П'ять цифр відчинять сейф із врятованою презентацією.<br>"
          "<b>Командна гра:</b> 3–4 учні за комп'ютером; у полі імені під час надсилання впишіть назву команди.",
 "codeLen": 5,
 "stages": [
  {"type": "sort", "icon": "🧩", "title": "Розсипаний слайд", "tag": "структура слайда", "digit": 1,
   "how": "📁 Брифінг. Слайдоїд перемішав написи титульного слайда. Пам'ятай: головна думка — у заголовку, уточнення — у підзаголовку, деталі — в основному тексті, а підказки для доповідача — у нотатках (глядачі їх не бачать).",
   "bins": ["Заголовок", "Підзаголовок", "Основний текст", "Нотатки доповідача"],
   "items": [["Наша мікроферма", 0, "Коротка головна думка — це заголовок."],
             ["Як 6 клас вирощує зелень у класі", 1, "Уточнює заголовок — підзаголовок."],
             ["Горох, редиска, соняшник", 2, "Деталі — в основному тексті."],
             ["Зрізаємо паростки через 1–2 тижні", 2, "Факт для глядачів — основний текст."],
             ["Показати батькам лоток з паростками", 3, "Це нагадування собі — нотатки доповідача."],
             ["Не забути подякувати за насіння", 3, "Глядачам це не показують — нотатки."]],
   "hintWrong": "Хто це має побачити: усі глядачі чи лише доповідач? Це головна думка чи деталь?",
   "reward": "Цифра коду: 1 — одна думка на одному слайді"},
  {"type": "config", "icon": "🔎", "title": "Фоторобот шрифту", "tag": "оформлення тексту", "digit": 3,
   "win": "PowerPoint · Шрифт і кольори", "button": "Застосувати оформлення",
   "how": "📁 Брифінг. Слайд мають прочитати навіть з останньої парти. Свідки бачили: шрифт без засічок, великий заголовок, короткі речення, не більше 5 кольорів і не більше 3 шрифтів на всю презентацію.",
   "fields": [
    {"label": "Шрифт тексту", "opts": ["Без засічок, Montserrat", "Рукописний із завитками", "Готичний з візерунками"], "a": 0, "why": "з останньої парти найлегше читати шрифт без засічок"},
    {"label": "Розмір заголовка", "opts": ["40 пт", "12 пт", "9 пт"], "a": 0, "why": "заголовок має бути великим"},
    {"label": "Кольорів у презентації", "opts": ["До 5 кольорів", "12 кольорів", "Усі кольори веселки"], "a": 0, "why": "забагато кольорів відволікає"},
    {"label": "Текст на слайді", "opts": ["Короткі прості речення", "Уся доповідь слово в слово", "Один довгий абзац"], "a": 0, "why": "слайд — підказка, а не текст доповіді"},
    {"label": "Скільки шрифтів максимум?", "re": "^\\s*3\\s*$", "ph": "число", "num": True, "why": "у брифінгу є відповідь"}],
   "okText": "Фоторобот складено: текст читається з останньої парти!",
   "reward": "Цифра коду: 3 — не більше трьох шрифтів"},
  {"type": "input", "icon": "🖼️", "title": "Сплющене фото", "tag": "зображення на слайді", "digit": 4,
   "how": "📁 Брифінг. Фото ферми на слайді сплющене! Бічні маркери спотворюють пропорції, а кутові — зберігають. Брати можна лише фото з ліцензією Creative Commons і з підписом автора.",
   "qs": [
    {"q": "За які маркери тягнути фото, щоб воно не сплющилось?", "a": ["кутові", "кутові маркери", "за кутові", "кутових", "кутовi"], "hint": "Маркери бувають бічні й…", "e": "Так, кутові маркери зберігають пропорції."},
    {"q": "Скільки кутових маркерів має зображення? (числом)", "a": ["4", "чотири"], "hint": "Порахуй кути прямокутника.", "e": "Чотири кути — чотири кутові маркери."},
    {"q": "Як називається ліцензія, з якою можна брати фото? (латиницею)", "a": ["creative commons", "cc", "creativecommons"], "hint": "Дві англійські слова, перше — Creative…", "e": "Creative Commons — і обов'язково підпис автора."},
    {"q": "Яку клавішу тримати під час перетягування маркера, щоб центр фото не зсувався?", "a": ["ctrl", "control", "контрол", "ктрл", "ctl"], "hint": "Клавіша в лівому нижньому куті клавіатури.", "e": "Ctrl — зміна розміру від центру."}],
   "reward": "Цифра коду: 4 — стільки кутових маркерів"},
  {"type": "choose", "icon": "🎬", "title": "Репетиція показу", "tag": "режими й клавіші показу", "digit": 5, "caseLabel": "Репетиція",
   "how": "📁 Брифінг. Перед ярмарком — генеральна репетиція. F5 — показ з початку, Esc — вихід, пропуск або → — далі, Backspace або ← — назад. Сортувальник слайдів переставляє слайди, а користувацький показ відтворює лише слайди зі списку.",
   "cases": [
    {"q": "Почати показ з першого слайда.", "o": ["F5", "Esc", "Tab", "Delete"], "a": 0, "e": "F5 — показ з початку.", "hint": "Це функціональна клавіша."},
    {"q": "Показати попередній слайд.", "o": ["←", "→", "↑ двічі", "F5"], "a": 0, "e": "Стрілка ← (або Backspace) — назад.", "hint": "Назад — у який бік?"},
    {"q": "Вийти з показу до редагування.", "o": ["Esc", "F5", "Пропуск", "Ctrl"], "a": 0, "e": "Esc — вихід з показу.", "hint": "Клавіша «втекти»."},
    {"q": "Перетягнути слайд на інше місце.", "o": ["Сортувальник слайдів", "Сторінки нотаток", "Користувацький показ", "Показ з початку"], "a": 0, "e": "У сортувальнику видно всі слайди — їх легко переставляти.", "hint": "Режим, де всі слайди видно мініатюрами."},
    {"q": "Показати лише 3 слайди з 10.", "o": ["Користувацький показ", "Сортувальник слайдів", "Показ з початку", "Звичайний режим"], "a": 0, "e": "Користувацький показ відтворює лише вибрані слайди.", "hint": "Показ за власним списком."}],
   "reward": "Цифра коду: 5 — як клавіша F5"},
  {"type": "toggle", "icon": "🔦", "title": "Невидимий підпис", "tag": "колонтитули", "digit": 2,
   "win": "Вставлення → Колонтитули", "button": "Застосувати до всіх",
   "how": "📁 Брифінг. Колонтитули — верхня й нижня області слайда, їх видно на кожному слайді. Замовлення: номер на кожному слайді, внизу підпис «Автори: 6-А клас», без дати, а титульний слайд — чистий.",
   "rows": [
    {"label": "Дата й час", "need": False, "why": "дату в замовленні не просили"},
    {"label": "Номер слайда", "need": True, "why": "номер потрібен на кожному слайді"},
    {"label": "Нижній колонтитул «Автори: 6-А клас»", "need": True, "why": "підпис авторів — у нижньому колонтитулі"},
    {"label": "Не показувати на титульному слайді", "need": True, "why": "титульний має бути чистим"}],
   "okText": "Підпис проявився на всіх слайдах, крім титульного!",
   "reward": "Цифра коду: 2 — колонтитулів два: верхній і нижній"},
  {"type": "safe", "icon": "🔐", "title": "Сейф Слайдоїда", "tag": "фінал", "code": "MTM0NTI=",
   "how": "📁 Брифінг. Презентацію замкнено в сейфі. Введіть п'ять цифр зі смужки «Код сейфа» по порядку станцій. Три помилки поспіль — сейф блокується на 10 секунд.",
   "qs": [{"q": "Введіть код сейфа — 5 цифр зі станцій по порядку", "a": ["13452"], "hint": "Цифри видно в нагородах станцій."}],
   "reward": "Сейф відчинено!"}],
 "finale": {"title": "🔓 Сейф відчинено! Справу закрито",
            "text": "Презентацію врятовано: чіткі заголовки, великий шрифт, рівні фото, номери слайдів і підпис авторів. Слайдоїд утік у кошик. Наступна справа — оживити слайди переходами й анімацією (Тема 2)."}}

L = {
 "id": "G6-01Q", "grade": 6, "mod": "stages", "pageTitle": "Справа про зниклу презентацію",
 "title": "Цікава презентація", "section": 1, "topic": 1, "pages": L601.get("pages", "7–18"), "hero": "🕵️",
 "story": "<b>Квест-розслідування.</b> За тиждень — шкільний ярмарок «Класний Врожай», а Слайдоїд розсипав нашу презентацію про мікроферму. "
          "Агенція «Слайд-Розшук» і детектив Бульбик 🐞 проходять 5 станцій, збирають 5 цифр і відчиняють сейф. Спершу — розминка, вправи й картки-ключі.",
 "norm": {"ex": 12, "mission": 15},
 "warmIntro": L601["warmIntro"],
 "cardsWhy": "Кожна станція починається з брифінгу-досьє: заголовок і нотатки, шрифти й кольори, маркери фото й ліцензія, клавіші показу, колонтитули. Картки — твої докази для слідства.",
 "warm": L601["warm"], "ex": L601["ex"], "cards": L601["cards"], "mission": mission,
}
assert len(L["warm"]) == 3 and len(L["ex"]) == 10 and len(L["cards"]) == 13

# ---------------- доповнення рушія ----------------
ENGINE_SAFE = r''' safe(S,i,body,fb){ const code=atob(S.code), n=code.length; let val="", tries=0, streak=0, lockT=0;
  const disp=A.el("div",{class:"sf-disp","aria-live":"polite","aria-label":"Введений код"}), cells=[]; for(let q=0;q<n;q++){ const c=A.el("span",{class:"sf-c"},"•"); cells.push(c); disp.append(c); }
  const door=A.el("div",{class:"sf-door","aria-hidden":"true"},A.el("span",{class:"sf-wheel"},"⚙️"));
  const box=A.el("div",{class:"sf-box"},A.el("div",{class:"sf-in","aria-hidden":"true"},"📁"),door);
  const pad=A.el("div",{class:"sf-pad"}), lockMsg=A.el("div",{class:"muted sf-lock"});
  const draw=()=>cells.forEach((c,q)=>{ c.textContent=val[q]||"•"; c.classList.toggle("on",q<val.length); });
  const locked=()=>lockT>Date.now();
  const press=k=>{ if(items[i].done||A.frozen()||locked()) return; A.start();
    if(k==="⌫"){ val=val.slice(0,-1); draw(); return; }
    if(k==="go"){ if(val.length<n){ fb.className="fb info"; fb.textContent="Потрібно "+n+" цифр."; return; }
      if(val===code){ fb.className="fb ok"; fb.textContent="✓ Код правильний!"; box.classList.add("open"); pad.querySelectorAll("button").forEach(b=>b.disabled=true); A.floatAt(disp,"🔓"); setTimeout(()=>finish(i,tries===0?1:tries===1?0.6:0.3),A.reduced?100:900); return; }
      tries++; streak++; disp.classList.remove("shake"); void disp.offsetWidth; disp.classList.add("shake");
      miss(i,disp,"код "+val,fb); fb.textContent="Код не підходить. Звір цифри зі смужки «Код сейфа» — порядок станцій 1→5."; val=""; draw();
      if(streak>=3){ streak=0; lockT=Date.now()+10000; pad.classList.add("locked"); const tick=()=>{ const s=Math.ceil((lockT-Date.now())/1000); if(s>0){ lockMsg.textContent="🔒 Сейф заблоковано: зачекайте "+s+" с"; setTimeout(tick,250); } else { lockMsg.textContent=""; pad.classList.remove("locked"); } }; tick(); }
      return; }
    if(val.length<n){ val+=k; draw(); } };
  ["1","2","3","4","5","6","7","8","9","⌫","0","go"].forEach(k=>{ const b=A.el("button",{class:"sf-k"+(k==="go"?" go":""),type:"button","aria-label":k==="⌫"?"Стерти":k==="go"?"Відкрити":k},k==="go"?"Відкрити":k); b.addEventListener("click",()=>press(k)); pad.append(b); });
  document.addEventListener("keydown",e=>{ if(cards[i].hidden||items[i].done||e.target.closest&&e.target.closest("input,select,textarea")) return; const r=cards[i].getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return;
    if(/^[0-9]$/.test(e.key)) press(e.key); else if(e.key==="Backspace"){ e.preventDefault(); press("⌫"); } else if(e.key==="Enter") press("go"); });
  body.append(A.el("div",{class:"sf"},box,A.el("div",{class:"sf-side"},disp,pad,lockMsg))); },
'''

ENGINE_QUEST = r'''
/* ---------- квест: смужка «Код сейфа» і мапа станцій ---------- */
let QS=null;
function questUI(){ if(!C.codeLen) return; const st=C.stages, dig=st.filter(s=>s.digit!=null);
  const strip=A.el("div",{class:"q-strip",role:"status","aria-label":"Код сейфа"},A.el("b",{},"🔐 Код сейфа:"));
  const dc=dig.map(()=>{ const c=A.el("span",{class:"q-d"},"_"); strip.append(c); return c; });
  const map=A.el("div",{class:"q-map","aria-hidden":"true"}), nodes=[];
  st.forEach((s,k)=>{ if(k) map.append(A.el("i",{class:"q-ln"})); const nd=A.el("span",{class:"q-n"+(s.type==="safe"?" safe":"")},s.type==="safe"?"🔐":String(k+1)); nodes.push(nd); map.append(nd); });
  const bug=A.el("span",{class:"q-bug"},"🐞"); map.append(bug);
  const wrap=A.el("div",{class:"q-top"},strip,map); A.root.prepend(wrap);
  const top=()=>{ const t=document.querySelector("nav.tabs"); wrap.style.top=(t?t.offsetHeight:0)+"px"; }; top(); addEventListener("resize",top);
  QS={dig,dc,nodes,bug,map}; questDraw(); }
function questDraw(){ if(!QS) return; const cur=items.findIndex(x=>!x.done);
  QS.nodes.forEach((nd,k)=>{ nd.classList.toggle("done",items[k].done); nd.classList.toggle("cur",k===cur); });
  const at=QS.nodes[cur<0?QS.nodes.length-1:cur]; requestAnimationFrame(()=>{ QS.bug.style.left=(at.offsetLeft+at.offsetWidth/2)+"px"; }); }
function questDigit(i){ if(!QS) return; const S=C.stages[i], k=QS.dig.indexOf(S); if(k<0) return; const c=QS.dc[k]; if(c.textContent!=="_") return;
  c.textContent=String(S.digit); c.classList.add("on"); if(!A.reduced){ c.classList.remove("flip"); void c.offsetWidth; c.classList.add("flip"); } }
'''

QUEST_CSS = ("#mRoot>.card{scroll-margin-top:170px}.q-top{position:sticky;z-index:4;display:grid;gap:6px;margin:0 0 12px;padding:8px 10px;border-radius:14px;border:1px solid var(--line);background:color-mix(in srgb,var(--class) 8%,var(--surface));box-shadow:0 4px 14px #0000001a}"
 ".q-strip{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-weight:800}.q-d{display:inline-grid;place-items:center;width:30px;height:36px;border-radius:8px;border:2px dashed var(--line);background:var(--surface);color:var(--muted);font:800 20px var(--f-mono);perspective:200px}"
 ".q-d.on{border:2px solid var(--class);color:var(--class)}.q-d.flip{animation:qflip .6s ease}@keyframes qflip{0%{transform:rotateX(90deg)}60%{transform:rotateX(-20deg)}100%{transform:rotateX(0)}}"
 ".q-map{position:relative;display:flex;align-items:center;padding-top:20px}.q-ln{flex:1;height:3px;min-width:6px;background:var(--line);border-radius:2px}.q-n{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:2px solid var(--line);background:var(--surface);color:var(--muted);font-weight:800;font-size:13px}"
 ".q-n.done{background:var(--class);border-color:var(--class);color:#fff}.q-n.cur{border-color:var(--class);color:var(--class);animation:qpulse 1.4s ease-in-out infinite}.q-n.safe{font-size:14px}@keyframes qpulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--class) 45%,transparent)}50%{box-shadow:0 0 0 7px transparent}}"
 ".q-bug{position:absolute;top:0;left:14px;transform:translateX(-50%);font-size:18px;line-height:1;transition:left .6s ease}"
 ".how.dossier{position:relative;margin:0;padding:12px 14px 12px 16px;border-radius:4px 14px 14px 14px;border:1px solid color-mix(in srgb,var(--class) 35%,var(--line));border-left:6px solid var(--class);background:color-mix(in srgb,var(--class) 7%,var(--surface));color:var(--ink)}"
 ".sf{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:14px;align-items:center}@media (max-width:560px){.sf{grid-template-columns:1fr}}"
 ".sf-box{position:relative;aspect-ratio:1;max-width:220px;width:100%;justify-self:center;border-radius:16px;background:#2a2f3c;border:6px solid #596273;perspective:700px;overflow:hidden}.sf-in{position:absolute;inset:0;display:grid;place-items:center;font-size:64px;background:#fff3bf}"
 ".sf-door{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(135deg,#8a94a6,#5c6578);transform-origin:left center;transition:transform 1s ease}.sf-wheel{font-size:54px;transition:transform 1s ease}.sf-box.open .sf-door{transform:rotateY(-105deg)}.sf-box.open .sf-wheel{transform:rotate(180deg)}"
 ".sf-side{display:grid;gap:10px}.sf-disp{display:flex;gap:6px;justify-content:center}.sf-c{display:grid;place-items:center;width:42px;height:50px;border-radius:10px;border:2px solid var(--line);background:var(--surface-2);font:800 24px var(--f-mono);color:var(--muted)}.sf-c.on{border-color:var(--class);color:var(--ink)}"
 ".sf-pad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;max-width:280px;width:100%;justify-self:center}.sf-k{min-height:46px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-family:inherit;font-weight:800;font-size:20px;cursor:pointer}.sf-k:hover{border-color:var(--class)}.sf-k.go{grid-column:1/-1;background:var(--class);border-color:var(--class);color:#fff;font-size:17px}"
 ".sf-pad.locked{opacity:.5;pointer-events:none}.sf-lock{text-align:center;min-height:1.3em;font-weight:800}"
 "@media (prefers-reduced-motion:reduce){.q-d.flip,.q-n.cur{animation:none}.q-bug,.sf-door,.sf-wheel{transition:none}}")

def patch_engine(js):
    def rep(a, b, cnt=1):
        nonlocal js
        assert js.count(a) == cnt, (a[:60], js.count(a))
        js = js.replace(a, b)
    js = js.replace("/* Універсальна місія з етапів: sort · choose · config · order · toggle · input.",
                    "/* Універсальна місія з етапів: sort · choose · config · order · toggle · input · safe (квест із кодом).", 1)
    # finish: цифра коду + мапа
    rep('cards[i].append(A.el("div",{class:"fb ok",style:"font-size:18px"},"🔑 "+SR.reward));',
        'cards[i].append(A.el("div",{class:"fb ok",style:"font-size:18px"},"🔑 "+SR.reward)); questDigit(i); questDraw();')
    # без «пропустити» на сейфі
    rep('if(items[i].err>=2&&!items[i].done&&cards[i]', 'if(items[i].err>=2&&!items[i].done&&C.stages[i].type!=="safe"&&cards[i]')
    # числове поле в config
    rep('ctl=A.el("input",{type:"text",autocomplete:"off",placeholder:f.ph||"","aria-label":f.label});',
        'ctl=A.el("input",{type:f.num?"number":"text",inputmode:f.num?"numeric":null,autocomplete:"off",placeholder:f.ph||"","aria-label":f.label});')
    # новий тип
    rep('\n};\n\nfunction stageCard', ',\n' + ENGINE_SAFE.rstrip().rstrip(',') + '\n};\n' + ENGINE_QUEST + '\nfunction stageCard')
    # брифінг-досьє + запасний тип
    rep('S.how?A.el("p",{class:"how"},S.how):""', 'S.how?A.el("p",{class:/^📁/.test(S.how)?"how dossier":"how"},S.how):""')
    rep('T[S.type](S,i,body,fb); }', '(T[S.type]||(S.qs?T.input:T.choose))(S,i,body,fb); }')
    rep('input.cblank.bad[type=text]{border:2px solid #ff8787;color:#ffe066}', 'input.cblank.bad[type=text]{border:2px solid #ff8787;color:#ffe066}' + QUEST_CSS)
    rep('C.stages.forEach(stageCard); rep(); }', 'C.stages.forEach(stageCard); questUI(); rep(); }')
    return js

# ---------------- збирання сторінки ----------------
bl = blocks(tpl)
out = tpl
eng = next(m.group(1) for m in bl if "window.MISSION" in m.group(1))
dat = next(m.group(1) for m in bl if "window.L=" in m.group(1))
out = out.replace(eng, patch_engine(eng), 1)
out = out.replace(dat, "// title: Справа про зниклу презентацію\nwindow.L=" + json.dumps(L, ensure_ascii=False, separators=(",", ":")) + ";\n", 1)
old_t = "Інформація, дані, повідомлення — інформатика 6 клас"
out = out.replace(old_t, TITLE).replace(TPL, NEW)
assert "2P6KH8dZH66RzTAPPyjDhy" not in out
os.makedirs(os.path.join(ROOT, "a", NEW), exist_ok=True)
open(os.path.join(ROOT, "a", NEW, "index.html"), "w", encoding="utf-8").write(out)

arts_p = os.path.join(ROOT, "tools/data/site_arts.json")
arts = json.load(open(arts_p, encoding="utf-8"))
if NEW not in arts:
    arts[NEW] = {"t": "6 клас · Справа про зниклу презентацію: квест-розслідування", "u": "2026-12-13T12:00:00Z", "slug": ""}
    json.dump(arts, open(arts_p, "w", encoding="utf-8"), ensure_ascii=False)
print("ok a/%s/ (%d B)" % (NEW, len(out)))
