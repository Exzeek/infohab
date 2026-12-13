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
 "codeLen": 5, "caseNo": "6-01",
 "stages": [
  {"type": "sort", "art": "slide", "icon": "🧩", "title": "Розсипаний слайд", "tag": "структура слайда", "digit": 1,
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
  {"type": "config", "art": "font", "icon": "🔎", "title": "Фоторобот шрифту", "tag": "оформлення тексту", "digit": 3,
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
  {"type": "input", "art": "photo", "icon": "🖼️", "title": "Сплющене фото", "tag": "зображення на слайді", "digit": 4,
   "how": "📁 Брифінг. Фото ферми на слайді сплющене! Бічні маркери спотворюють пропорції, а кутові — зберігають. Брати можна лише фото з ліцензією Creative Commons і з підписом автора.",
   "qs": [
    {"q": "За які маркери тягнути фото, щоб воно не сплющилось?", "a": ["кутові", "кутові маркери", "за кутові", "кутових", "кутовi"], "hint": "Маркери бувають бічні й…", "e": "Так, кутові маркери зберігають пропорції."},
    {"q": "Скільки кутових маркерів має зображення? (числом)", "a": ["4", "чотири"], "hint": "Порахуй кути прямокутника.", "e": "Чотири кути — чотири кутові маркери."},
    {"q": "Як називається ліцензія, з якою можна брати фото? (латиницею)", "a": ["creative commons", "cc", "creativecommons"], "hint": "Дві англійські слова, перше — Creative…", "e": "Creative Commons — і обов'язково підпис автора."},
    {"q": "Яку клавішу тримати під час перетягування маркера, щоб центр фото не зсувався?", "a": ["ctrl", "control", "контрол", "ктрл", "ctl"], "hint": "Клавіша в лівому нижньому куті клавіатури.", "e": "Ctrl — зміна розміру від центру."}],
   "reward": "Цифра коду: 4 — стільки кутових маркерів"},
  {"type": "choose", "art": "show", "icon": "🎬", "title": "Репетиція показу", "tag": "режими й клавіші показу", "digit": 5, "caseLabel": "Репетиція",
   "how": "📁 Брифінг. Перед ярмарком — генеральна репетиція. F5 — показ з початку, Esc — вихід, пропуск або → — далі, Backspace або ← — назад. Сортувальник слайдів переставляє слайди, а користувацький показ відтворює лише слайди зі списку.",
   "cases": [
    {"q": "Почати показ з першого слайда.", "o": ["F5", "Esc", "Tab", "Delete"], "a": 0, "e": "F5 — показ з початку.", "hint": "Це функціональна клавіша."},
    {"q": "Показати попередній слайд.", "o": ["←", "→", "↑ двічі", "F5"], "a": 0, "e": "Стрілка ← (або Backspace) — назад.", "hint": "Назад — у який бік?"},
    {"q": "Вийти з показу до редагування.", "o": ["Esc", "F5", "Пропуск", "Ctrl"], "a": 0, "e": "Esc — вихід з показу.", "hint": "Клавіша «втекти»."},
    {"q": "Перетягнути слайд на інше місце.", "o": ["Сортувальник слайдів", "Сторінки нотаток", "Користувацький показ", "Показ з початку"], "a": 0, "e": "У сортувальнику видно всі слайди — їх легко переставляти.", "hint": "Режим, де всі слайди видно мініатюрами."},
    {"q": "Показати лише 3 слайди з 10.", "o": ["Користувацький показ", "Сортувальник слайдів", "Показ з початку", "Звичайний режим"], "a": 0, "e": "Користувацький показ відтворює лише вибрані слайди.", "hint": "Показ за власним списком."}],
   "reward": "Цифра коду: 5 — як клавіша F5"},
  {"type": "toggle", "art": "footer", "icon": "🔦", "title": "Невидимий підпис", "tag": "колонтитули", "digit": 2,
   "win": "Вставлення → Колонтитули", "button": "Застосувати до всіх",
   "how": "📁 Брифінг. Колонтитули — верхня й нижня області слайда, їх видно на кожному слайді. Замовлення: номер на кожному слайді, внизу підпис «Автори: 6-А клас», без дати, а титульний слайд — чистий.",
   "rows": [
    {"label": "Дата й час", "need": False, "why": "дату в замовленні не просили"},
    {"label": "Номер слайда", "need": True, "why": "номер потрібен на кожному слайді"},
    {"label": "Нижній колонтитул «Автори: 6-А клас»", "need": True, "why": "підпис авторів — у нижньому колонтитулі"},
    {"label": "Не показувати на титульному слайді", "need": True, "why": "титульний має бути чистим"}],
   "okText": "Підпис проявився на всіх слайдах, крім титульного!",
   "reward": "Цифра коду: 2 — колонтитулів два: верхній і нижній"},
  {"type": "safe", "art": "safe", "icon": "🔐", "title": "Сейф Слайдоїда", "tag": "фінал", "code": "MTM0NTI=",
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
  const door=A.el("div",{class:"sf-door","aria-hidden":"true",html:'<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="6" fill="#8a94a6"/><rect x="10" y="10" width="80" height="80" rx="4" fill="none" stroke="#5c6578" stroke-width="2"/><g class="sf-dial"><circle cx="50" cy="50" r="22" fill="#c5ccd8" stroke="#3b4252" stroke-width="4"/><path d="M50 30v10M50 60v10M30 50h10M60 50h10" stroke="#3b4252" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#3b4252"/></g><rect x="82" y="40" width="6" height="20" rx="2" fill="#3b4252"/><rect x="2" y="18" width="5" height="14" rx="2" fill="#3b4252"/><rect x="2" y="68" width="5" height="14" rx="2" fill="#3b4252"/></svg>'});
  const box=A.el("div",{class:"sf-box"},A.el("div",{class:"sf-in","aria-hidden":"true",html:'<svg viewBox="0 0 100 80"><path d="M6 14h30l8 8h50v52H6z" fill="#f59f00"/><rect x="20" y="10" width="60" height="44" rx="4" fill="#fff" stroke="#5c6578" stroke-width="2"/><rect x="28" y="18" width="34" height="6" rx="2" fill="#2f9e44"/><rect x="28" y="30" width="44" height="4" rx="2" fill="#adb5bd"/><rect x="28" y="38" width="36" height="4" rx="2" fill="#adb5bd"/><path d="M4 30h92l-6 46H10z" fill="#fcc419"/></svg>'}),door);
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
const BUG='<svg viewBox="0 0 40 40" class="ar" aria-hidden="true"><path class="hat" d="M9 13c2-8 20-8 22 0z"/><rect class="hat" x="6" y="12" width="28" height="3" rx="1.5"/><circle cx="20" cy="17" r="6" fill="#222"/><circle cx="17.5" cy="16.5" r="1.6" fill="#fff"/><circle cx="22.5" cy="16.5" r="1.6" fill="#fff"/><ellipse cx="20" cy="28" rx="11" ry="10" fill="#e03131"/><path d="M20 19v19" stroke="#222" stroke-width="1.6"/><circle cx="15" cy="25" r="2.2" fill="#222"/><circle cx="25" cy="25" r="2.2" fill="#222"/><circle cx="15.5" cy="32" r="1.8" fill="#222"/><circle cx="24.5" cy="32" r="1.8" fill="#222"/></svg>';
const ART={
 slide:'<svg viewBox="0 0 160 110" class="ar"><rect class="s o" x="16" y="12" width="128" height="84" rx="7"/><g class="fly"><rect class="c" x="30" y="24" width="72" height="11" rx="3" transform="rotate(-9 66 30)"/><rect class="m" x="44" y="46" width="58" height="6" rx="3" transform="rotate(7 73 49)"/><rect class="l" x="30" y="62" width="66" height="5" rx="2.5" transform="rotate(-4 63 64)"/><rect class="l" x="34" y="74" width="50" height="5" rx="2.5" transform="rotate(5 59 76)"/></g><g transform="rotate(10 124 72)"><rect x="106" y="56" width="34" height="32" rx="3" fill="#ffd43b"/><rect x="111" y="64" width="22" height="3" fill="#8f6b00"/><rect x="111" y="71" width="16" height="3" fill="#8f6b00"/></g><text x="118" y="38" class="c t">?</text></svg>',
 font:'<svg viewBox="0 0 160 110" class="ar"><rect class="s o" x="14" y="12" width="132" height="84" rx="7"/><text x="30" y="70" class="k t" style="font-size:46px">Aa</text><circle cx="104" cy="50" r="22" class="st" style="stroke-width:5"/><circle cx="104" cy="50" r="18" class="c" opacity=".15"/><path d="M120 66l16 16" class="st" style="stroke-width:7;stroke-linecap:round"/><g><circle cx="30" cy="86" r="4" fill="#e03131"/><circle cx="42" cy="86" r="4" fill="#ffd43b"/><circle cx="54" cy="86" r="4" class="c"/><circle cx="66" cy="86" r="4" fill="#4c6ef5"/><circle cx="78" cy="86" r="4" class="m"/></g></svg>',
 photo:'<svg viewBox="0 0 160 110" class="ar"><rect class="s o" x="12" y="10" width="136" height="90" rx="7"/><rect x="34" y="40" width="92" height="34" rx="2" fill="#a5d8ff"/><ellipse cx="104" cy="48" rx="9" ry="4" fill="#ffd43b"/><path d="M34 74l22-16 16 10 18-14 36 20z" class="c"/><rect x="34" y="40" width="92" height="34" fill="none" stroke="#4c6ef5" stroke-width="1.5" stroke-dasharray="4 3"/><g class="c"><rect x="30" y="36" width="8" height="8" rx="1.5"/><rect x="122" y="36" width="8" height="8" rx="1.5"/><rect x="30" y="70" width="8" height="8" rx="1.5"/><rect x="122" y="70" width="8" height="8" rx="1.5"/></g><g fill="#e03131"><circle cx="34" cy="57" r="3.5"/><circle cx="126" cy="57" r="3.5"/><circle cx="80" cy="40" r="3.5"/><circle cx="80" cy="74" r="3.5"/></g><text x="64" y="30" class="m t" style="font-size:13px">CC BY</text></svg>',
 show:'<svg viewBox="0 0 160 110" class="ar"><rect class="o s" x="22" y="10" width="116" height="64" rx="6"/><path d="M80 74v14M62 96l18-8 18 8" class="st" style="stroke-width:4;stroke-linecap:round"/><path d="M70 28v28l24-14z" class="c"/><g><rect x="8" y="80" width="34" height="24" rx="5" class="k"/><text x="25" y="97" class="t" fill="var(--surface)" style="font-size:12px" text-anchor="middle">F5</text><rect x="118" y="80" width="34" height="24" rx="5" class="m"/><text x="135" y="97" class="t" fill="var(--surface)" style="font-size:12px" text-anchor="middle">Esc</text></g></svg>',
 footer:'<svg viewBox="0 0 160 110" class="ar"><rect class="s o" x="16" y="8" width="128" height="94" rx="7"/><rect x="22" y="14" width="116" height="10" rx="3" fill="none" class="dash"/><rect class="m" x="32" y="34" width="70" height="9" rx="3"/><rect class="l" x="32" y="50" width="90" height="5" rx="2.5"/><rect class="l" x="32" y="60" width="76" height="5" rx="2.5"/><rect x="22" y="80" width="116" height="16" rx="3" class="c" opacity=".2"/><text x="30" y="92" class="k t" style="font-size:10px">Автори: 6-А клас</text><circle cx="126" cy="88" r="7" class="c"/><text x="126" y="92" class="t" fill="#fff" style="font-size:10px" text-anchor="middle">2</text></svg>',
 safe:'<svg viewBox="0 0 160 110" class="ar"><rect x="38" y="8" width="84" height="88" rx="8" fill="#596273"/><rect x="46" y="16" width="68" height="72" rx="5" fill="#8a94a6"/><circle cx="80" cy="52" r="18" fill="#c5ccd8" stroke="#3b4252" stroke-width="3"/><path d="M80 38v8M80 58v8M66 52h8M86 52h8" stroke="#3b4252" stroke-width="3" stroke-linecap="round"/><rect x="104" y="44" width="6" height="16" rx="2" fill="#3b4252"/><rect x="46" y="96" width="12" height="8" fill="#3b4252"/><rect x="102" y="96" width="12" height="8" fill="#3b4252"/></svg>'
};
const BANNER='<svg viewBox="0 0 360 120" class="ar" role="img" aria-label="Слайдоїд тікає з частинами слайдів, детектив Бульбик іде слідом"><rect x="0" y="0" width="360" height="120" rx="14" class="c" opacity=".1"/><g class="ban-v"><rect x="40" y="26" width="74" height="56" rx="8" fill="#7048e8"/><circle cx="62" cy="48" r="7" fill="#fff"/><circle cx="92" cy="48" r="7" fill="#fff"/><circle cx="64" cy="49" r="3" fill="#222"/><circle cx="90" cy="49" r="3" fill="#222"/><path d="M54 38l14 5M100 38l-14 5" stroke="#222" stroke-width="3" stroke-linecap="round"/><path d="M60 66h34l-4 6-4-6-5 6-4-6-4 6-4-6-5 6z" fill="#fff"/><path d="M48 82l-6 14M106 82l6 14" stroke="#7048e8" stroke-width="6" stroke-linecap="round"/></g><g class="ban-p"><rect x="134" y="20" width="26" height="8" rx="3" class="c" transform="rotate(-20 147 24)"/><rect x="150" y="52" width="22" height="6" rx="3" class="m" transform="rotate(15 161 55)"/><rect x="132" y="84" width="24" height="6" rx="3" fill="#ffd43b" transform="rotate(-8 144 87)"/></g><path d="M186 96c20-6 40 6 60 0s30-6 44 0" class="dash" fill="none"/><g transform="translate(258 18) scale(2.1)">'+BUG.replace(/<\/?svg[^>]*>/g,"")+'</g><g transform="translate(300 64)"><circle cx="0" cy="0" r="11" class="st" style="stroke-width:3.5"/><path d="M8 8l10 10" class="st" style="stroke-width:5;stroke-linecap:round"/></g></svg>';
let QS=null;
function questUI(){ if(!C.codeLen) return; const st=C.stages, dig=st.filter(s=>s.digit!=null);
  const strip=A.el("div",{class:"q-strip",role:"status","aria-label":"Код сейфа"},A.el("b",{},"🔐 Код сейфа:"));
  const dc=dig.map(()=>{ const c=A.el("span",{class:"q-d"},"_"); strip.append(c); return c; });
  const map=A.el("div",{class:"q-map","aria-hidden":"true"}), nodes=[];
  st.forEach((s,k)=>{ if(k) map.append(A.el("i",{class:"q-ln"})); const nd=A.el("span",{class:"q-n"+(s.type==="safe"?" safe":"")},s.type==="safe"?"🔐":String(k+1)); nodes.push(nd); map.append(nd); });
  const bug=A.el("span",{class:"q-bug",html:BUG}); map.append(bug);
  const wrap=A.el("div",{class:"q-top"},strip,map); A.root.prepend(wrap); A.root.prepend(A.el("div",{class:"q-ban"},A.el("div",{class:"ban-tx"},"Справа № "+(C.caseNo||"1")+" · агенція «Слайд-Розшук»"),A.el("div",{html:BANNER})));
  const top=()=>{ const t=document.querySelector("nav.tabs"); wrap.style.top=(t?t.offsetHeight:0)+"px"; }; top(); addEventListener("resize",top);
  QS={dig,dc,nodes,bug,map}; questDraw(); }
function dossier(S,i){ const last=i===C.stages.length-1, txt=S.how.replace(/^📁\s*Брифінг\.?\s*/,"");
  const ev=ART[S.art]?A.el("figure",{class:"dos-ev"},A.el("div",{html:ART[S.art]}),A.el("figcaption",{},"Доказ № "+(i+1))):"";
  return A.el("div",{class:"dos"},A.el("div",{class:"dos-tab"},"📁 СПРАВА · "+(last?"ФІНАЛ":"СТАНЦІЯ "+(i+1))),A.el("span",{class:"dos-stamp","aria-hidden":"true"},"ТАЄМНО"),
    A.el("div",{class:ev?"dos-in":""},ev,A.el("p",{class:"how dossier"},A.el("b",{},"Брифінг. "),txt))); }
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
 "@media (prefers-reduced-motion:reduce){.q-d.flip,.q-n.cur{animation:none}.q-bug,.sf-door,.sf-wheel{transition:none}}"
 ".ar{display:block;width:100%;height:auto}.ar .c{fill:var(--class)}.ar .s{fill:var(--surface)}.ar .l{fill:var(--line)}.ar .m{fill:var(--muted)}.ar .k{fill:var(--ink)}.ar .o{stroke:var(--line);stroke-width:2}.ar .st{fill:none;stroke:var(--ink)}.ar .t{font:800 22px var(--f-head,inherit)}.ar .dash{stroke:var(--muted);stroke-width:2;stroke-dasharray:5 4;fill:none}.ar .hat{fill:#8c6d46}.q-ban{position:relative;margin:0 0 10px;border-radius:14px;overflow:hidden}.q-ban .ban-tx{position:absolute;left:12px;top:8px;font:900 12px/1.2 var(--f-mono);letter-spacing:.12em;color:var(--class);text-transform:uppercase}.ban-v{animation:qrun 3s ease-in-out infinite;transform-box:fill-box}.ban-p{animation:qfly 3s ease-in-out infinite;transform-box:fill-box}@keyframes qrun{0%,100%{transform:translateX(0)}50%{transform:translateX(-8px)}}@keyframes qfly{0%,100%{transform:translate(0,0)}50%{transform:translate(6px,-4px)}}.q-bug{width:24px;height:24px}.q-bug svg{width:24px;height:24px}.dos{position:relative;border-radius:4px 14px 14px 14px;border:1px solid color-mix(in srgb,var(--class) 35%,var(--line));background:color-mix(in srgb,var(--class) 7%,var(--surface));padding:30px 12px 12px;margin-top:10px}.dos-tab{position:absolute;left:-1px;top:-12px;padding:4px 12px;border-radius:10px 10px 0 0;background:var(--class);color:#fff;font:800 11px/1.3 var(--f-mono);letter-spacing:.1em}.dos-in{display:grid;grid-template-columns:118px minmax(0,1fr);gap:12px;align-items:start}@media (max-width:420px){.dos-in{grid-template-columns:96px minmax(0,1fr);gap:10px}}.dos-ev{position:relative;margin:4px 0 0;padding:6px 6px 4px;background:var(--surface);border-radius:4px;box-shadow:0 4px 12px #0000002e;transform:rotate(-3deg)}.dos-ev::before{content:\"\";position:absolute;left:50%;top:-8px;width:44px;height:14px;transform:translateX(-50%) rotate(4deg);background:color-mix(in srgb,#ffd43b 70%,transparent);border-radius:2px}.dos-ev figcaption{font:700 10px/1.2 var(--f-mono);text-align:center;color:var(--muted);margin-top:3px}.dos .how.dossier{border:0;background:none;padding:0;border-radius:0}.dos-stamp{position:absolute;right:10px;top:6px;padding:1px 8px;border:2px solid var(--bad);color:var(--bad);border-radius:6px;font:900 11px/1.4 var(--f-mono);letter-spacing:.12em;transform:rotate(6deg);opacity:.8}.sf-door svg,.sf-in svg{width:100%;height:100%}.sf-in{background:radial-gradient(circle,#fff3bf,#ffd43b)}.sf-in svg{padding:14%;box-sizing:border-box}.sf-dial{transform-box:fill-box;transform-origin:center;transition:transform 1s ease}.sf-box.open .sf-dial{transform:rotate(270deg)}.sf-box.open .sf-door{transform:rotateY(-105deg)}@media (prefers-reduced-motion:reduce){.ban-v,.ban-p{animation:none}.sf-dial{transition:none}}")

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
    rep('S.how?A.el("p",{class:"how"},S.how):""', 'S.how?(/^📁/.test(S.how)?dossier(S,i):A.el("p",{class:"how"},S.how)):""')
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
