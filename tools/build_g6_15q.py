#!/usr/bin/env python3
"""Урок-квест 6 кл Р3 Т5 «ШІ-детективи: справа про бота в масці» (G6-15Q).
Окремий від уроку 615: розминка й 10 вправ — з 615 (у вправі 4 вирівняно довжину варіантів),
картки — з 615, три замінено на «Чат-бот», «Перебільшення ШІ», «Діпфейк».
Рушій квестів — tools/quest_engine.py (сейф, смужка коду, мапа, досьє) + нові типи етапів:
scale · chat · board · redact · lupa. Запуск: python3 tools/build_g6_15q.py
"""
import base64, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from quest_engine import lesson_L, build_page

NEW = "Jq8sRzY3mKcW5vT2nXe7Pd"
SRC = "9LBkEPc8H5Ku4q5888KCEj"   # 615
TITLE = "ШІ-детективи: справа про бота в масці — інформатика 6 клас"

L615 = lesson_L(SRC)

ex = [dict(e) for e in L615["ex"]]
assert ex[3]["o"][0] == "Це наче крик"
assert ex[9]["o"][0].startswith("Бо стосується")
ex[9]["o"][0] = "Бо це про чесність і безпеку онлайн"
ex[3]["o"] = ["Це наче крик на співрозмовника", "Це ввічливий тон у листуванні", "Так пишуть офіційні листи вчителям", "Так легше читати довгі тексти"]
REPL = {"КАПСЛОК": ["Чат-бот", "Програма, що листується з людиною; чесний бот прямо каже, що він не людина."],
        "Спам": ["Перебільшення ШІ", "Обіцянки, що ШІ знає все й ніколи не помиляється; насправді він помиляється."],
        "Цифрове громадянство": ["Діпфейк", "Фото, відео чи голос, підроблені за допомогою ШІ; мають бути чітко позначені."]}
cards = [REPL.get(c[0], c) for c in L615["cards"]]
assert sum(c[0] in REPL for c in L615["cards"]) == 3

CODE = "43152"
mission = {
 "tab": "🕵️ Розслідування", "icon": "🕵️", "format": "квест ШІ-детективів: 5 справ → 5 цифр → сейф",
 "title": "ШІ-детективи: справа про бота в масці",
 "intro": "Ферма «Класний Врожай» купила ШІ-помічника «Грядка-3000» — і почалися дивні речі. За всім стоїть <b>Маскобот</b>: програма, що вдає людину. "
          "Агенція «ШІ-Розшук» і детектив Бульбик 🐞 розкривають 5 справ; за кожну — <b>цифра коду</b>. Цифри йдуть не по порядку, тож код не вгадати — лише розкрити.<br>"
          "<b>Командна гра:</b> 3–4 учні за комп'ютером; у полі імені під час надсилання впишіть назву команди.",
 "codeLen": 5, "caseNo": "6-15", "caseTab": "ШІ", "agency": "ШІ-Розшук", "banner": "maskban",
 "stages": [
  {"type": "scale", "art": "promo", "icon": "📣", "title": "Розумна обіцянка", "hints": ["Чи можна це перевірити? Шукай чарівні слова: «усе», «ідеально», «щиро».", "Чесно — звичайна функція програми (розклад, чат, порада за даними). Перебільшення — «у 10 разів», «без жодної помилки». Неправда — почуття й «знає все».", "Приклад: «Щиро радіє врожаю» → у програми немає почуттів → Неправда. «Пише ідеальні тексти» → пише, але з помилками → Перебільшення."], "tag": "перебільшення ШІ", "digit": 4,
   "how": "📁 Брифінг. Реклама «Грядки-3000» обіцяє дива. Чесно — правда, яку можна перевірити. Перебільшення — правда, роздута до «чарівного». Неправда — те, чого ШІ не вміє взагалі: знати все, мати почуття, ніколи не помилятися.",
   "bins": ["Чесно", "Перебільшення", "Неправда"],
   "items": [["Нагадує полити розсаду за розкладом", 0, "Звичайна функція за розкладом — це чесно."],
             ["Відповідає покупцям у чаті цілодобово", 0, "Програма може працювати й уночі — чесно."],
             ["Радить, що посіяти, за прогнозом погоди", 0, "Порада за даними — чесно, хоча її варто перевірити."],
             ["Збільшить урожай у десять разів за тиждень", 1, "ШІ може дати пораду, але не диво — перебільшення."],
             ["Пише ідеальні тексти без жодної помилки", 1, "ШІ пише швидко, але помиляється — перебільшення."],
             ["Знає абсолютно все про кожну рослину світу", 2, "ШІ вчиться на даних і багато чого не знає — неправда."],
             ["Щиро радіє разом з тобою врожаю", 2, "Програма не має почуттів — неправда."]],
   "hintWrong": "Чи можна це перевірити? Чи не обіцяють тут чарівних «усе», «ідеально», «щиро»?",
   "reward": "Цифра коду: 4 — стільки нечесних обіцянок (перебільшення й неправда)"},
  {"type": "chat", "art": "chat", "icon": "💬", "title": "Таємний співрозмовник", "hints": ["Бот видає себе однаковими відповідями й надлюдською швидкістю.", "Подивись, на які людські питання «Оксана» відповіла тим самим шаблоном, і хто миттєво множить великі числа.", "Приклад: на «Яка погода?» і «Що ти їла?» — та сама фраза «Дякую за запитання!…» → це 2 докази. Третій — відповідь за 0,1 секунди."], "tag": "чат-бот і пароль", "digit": 3,
   "how": "📁 Брифінг. У чаті ферми пише «Оксана» й пропонує знижку. Чи це людина? Допитай її. Ознаки бота: однакові шаблонні відповіді, надлюдська швидкість, ухиляння від простих людських питань. І пам'ятай: служба підтримки НІКОЛИ не питає пароль.",
   "contact": {"name": "Оксана · підтримка", "sub": "онлайн", "ava": "👩"},
   "open": ["Вітаю! Я Оксана зі служби підтримки ферми 😊", "Сьогодні для вас знижка 90 % на мікрозелень!"],
   "asks": [{"q": "Яка зараз погода у вас за вікном?", "a": "Дякую за запитання! Я завжди рада допомогти з вашим замовленням 😊", "clue": True},
            {"q": "Скільки коштує лоток гороху?", "a": "Лоток гороху — 45 грн, а зі знижкою лише 4,50 грн.", "clue": False},
            {"q": "Що ти їла сьогодні на сніданок?", "a": "Дякую за запитання! Я завжди рада допомогти з вашим замовленням 😊", "clue": True},
            {"q": "Скільки буде 3847 × 29?", "a": "111 563. Щось іще? Відповідаю за 0,1 секунди! ⚡", "clue": True},
            {"q": "Коли привезуть замовлення?", "a": "Доставка — у суботу з 10:00 до 14:00.", "clue": False}],
   "cluesQ": "Позначте 🔍 три відповіді, які видають бота (торкніться бульбашок Оксани), і натисніть «Перевірити докази».",
   "verdict": {"q": "Хто насправді «Оксана»?", "o": ["Чат-бот, що вдає людину", "Справжня працівниця ферми", "Сусідка, що жартує з нами", "Учитель, який перевіряє клас"], "a": 0,
               "e": "Шаблонні відповіді й миттєвий підрахунок видають бота. Чесний бот мав би сказати, що він не людина."},
   "trap": {"msg": "Щоб отримати знижку, надішліть свій логін і пароль від кабінету 🔑", "q": "Що відповісти?",
            "o": ["Не давати пароль і закрити чат", "Надіслати пароль — це ж підтримка", "Надіслати лише половину пароля", "Попросити ще більшу знижку"], "a": 0,
            "e": "Пароль не віддають нікому: служба підтримки ніколи його не питає."},
   "reward": "Цифра коду: 3 — стільки доказів видали бота"},
  {"type": "board", "art": "pin", "icon": "📌", "title": "Перекладена провина", "hints": ["ШІ — інструмент. Хто натиснув кнопку, хто написав рекламу, а що зробила сама програма?", "Помилки в тексті й вигадки — це ШІ. Рішення «надіслати» і відмовки — людина. Обіцянки й попередження — компанія.", "Приклад: «Лист розіслали, не перечитавши» → перечитати мав Петро → нитка до «Менеджер Петро»."], "tag": "хто відповідає", "digit": 1,
   "how": "📁 Брифінг. Помилка в розсилці ферми! Усі кажуть: «Це ШІ винен». Але ШІ — інструмент, як калькулятор. Протягни нитки від кожного доказу до того, хто насправді за це відповідає.",
   "pins": [{"id": "ai", "label": "Грядка-3000", "sub": "ШІ-помічник", "icon": "🤖"},
            {"id": "man", "label": "Менеджер Петро", "sub": "натиснув «Надіслати»", "icon": "🧑‍💼"},
            {"id": "co", "label": "«ХайпТех»", "sub": "компанія-розробник", "icon": "🏢"}],
   "cards": [["Помічник склав лист із помилкою в ціні", "ai", "Помилку в тексті зробив ШІ — тому його відповіді й треба перевіряти."],
             ["Лист розіслали клієнтам, не перечитавши", "man", "Перечитати й натиснути «Надіслати» мала людина."],
             ["Петро сказав: «Це не я, це ШІ»", "man", "Перекладати провину на програму нечесно: рішення ухвалила людина."],
             ["Реклама обіцяла: «ШІ ніколи не помиляється»", "co", "Перебільшення в рекламі — відповідальність компанії."],
             ["Помічник вигадав адресу, якої не існує", "ai", "ШІ інколи «галюцинує» — вигадує те, чого немає."],
             ["Компанія не попередила перевіряти відповіді", "co", "Розробник має чесно казати про обмеження ШІ."]],
   "final": {"q": "Хто відповідає за рішення, ухвалене з порадою ШІ?", "o": ["Людина, яка ухвалила рішення", "Лише програма, що дала пораду", "Ніхто, бо так вирішив комп'ютер", "Той, хто першим помітив помилку"], "a": 0,
             "e": "ШІ — інструмент. Перевіряти й відповідати за рішення завжди мусить людина."},
   "reward": "Цифра коду: 1 — за рішення відповідає одна людина, а не машина"},
  {"type": "redact", "art": "marker", "icon": "🖍️", "title": "Цифровий двійник", "hints": ["Персональні дані вказують саме на тебе.", "Замалюй ім'я, точну адресу, телефон, пошту й школу. Місто й саме прохання лишаються.", "Приклад: «вул. Садова, 7, кв. 12» → за цим тебе знайдуть → замалювати. «Львові» → велике місто, саме по собі не видає → лишити."], "tag": "персональні дані", "digit": 5,
   "how": "📁 Брифінг. Остап хоче попросити ШІ-помічника скласти план поливу. Але в повідомленні — забагато про нього самого: так ШІ збирає «цифрового двійника». Замалюй маркером усі персональні дані, а саме прохання лиши, щоб помічник зрозумів завдання.",
   "parts": ["Привіт! Мене звати ", ["Остап Коваль", 1], ". Я живу у ", ["Львові,", 0], " ", ["вул. Садова, 7, кв. 12", 1],
             ". Мій телефон ", ["+380 67 123 45 67", 1], ", пошта ", ["ostap.koval@ukr.net", 1], ". Вчуся в ", ["ліцеї № 3, 6-А клас", 1],
             ". Склади, будь ласка, план поливу мікрозелені на тиждень."],
   "button": "Надіслати помічнику",
   "reply": "Ось план поливу на тиждень 🌱: щодня — перевірити вологість ґрунту, пн-ср-пт — легке обприскування. Дякую, що не надіслав особистих даних!",
   "okText": "Особисті дані сховано, а прохання помічник зрозумів!",
   "hintWrong": "Персональні дані вказують саме на тебе: ім'я, адреса, телефон, пошта, школа. Саме прохання не замальовуй.",
   "reward": "Цифра коду: 5 — стільки персональних даних сховано"},
  {"type": "lupa", "art": "lens", "icon": "🔎", "title": "Фото-доказ", "hints": ["Діпфейк видають дрібниці: руки, написи, тіні, годинник.", "Порахуй пальці, прочитай табличку, глянь, куди падає тінь і що показує годинник.", "Приклад: годинник показує 25:71 — такого часу не буває → слід ШІ."], "tag": "діпфейк", "digit": 2, "scene": "mayor",
   "how": "📁 Брифінг. У новинах — фото: мер тримає редиску завбільшки з кавун! Діпфейк видають дрібниці: зайві пальці, кракозябри замість літер, тінь не в той бік, неможливий час. З 2 серпня 2026 у ЄС діпфейк має дві позначки: видимий напис «створено ШІ» і машиночитну мітку у файлі. Знайди лупою щонайменше 3 сліди.",
   "spots": [{"id": "hand", "x": 528, "y": 238, "r": 38, "label": "Шість пальців на руці"},
             {"id": "sign", "x": 250, "y": 330, "r": 55, "label": "Кракозябри на табличці"},
             {"id": "shadow", "x": 250, "y": 452, "r": 50, "label": "Тінь падає в бік сонця"},
             {"id": "clock", "x": 690, "y": 118, "r": 36, "label": "Годинник показує 25:71"}],
   "need": 3,
   "qs": [{"q": "Як називають фото чи відео, підроблене за допомогою ШІ? (одне слово)", "a": ["діпфейк", "дипфейк", "deepfake", "діп-фейк", "діпфейком"], "hint": "Англійською deep + fake.", "e": "Діпфейк — підробка, створена ШІ."},
          {"q": "Скільки позначок має мати діпфейк за правилами ЄС? (числом)", "a": ["2", "дві", "два"], "hint": "Видимий напис і … мітка у файлі.", "e": "Дві: видимий напис «створено ШІ» і машиночитна мітка."}],
   "reward": "Цифра коду: 2 — дві позначки діпфейку"},
  {"type": "safe", "art": "safe", "icon": "🔐", "title": "Сейф Маскобота", "tag": "фінал", "boss": "masko",
   "code": base64.b64encode(CODE.encode()).decode(),
   "how": "📁 Брифінг. Маскобот сховався біля сейфа. Введіть 5 цифр зі смужки «Код сейфа» по порядку справ — і маска спаде! Три помилки поспіль — сейф блокується на 10 секунд.",
   "qs": [{"q": "Введіть код сейфа — 5 цифр зі справ по порядку", "re": "^\\s*" + CODE + "\\s*$", "hint": "Цифри видно в нагородах справ."}],
   "reward": "Сейф відчинено!"}],
 "finale": {"learned": ["ШІ — інструмент: він помиляється, тож відповідає за рішення людина.", "Бота видають шаблонні відповіді й надлюдська швидкість, а пароль не віддають нікому.", "Персональні дані не пишемо помічникам, а діпфейк шукаємо за дрібницями."], "reflect": "Що ти відчув, коли помилився?", "title": "🔓 Сейф відчинено! Маскобота викрито",
            "text": "Маскобот — звичайна програма компанії «ХайпТех». Бот ферми тепер пише «🤖 Я бот-помічник», а скасувати замовлення може лише людина. Пам'ятай: ШІ — інструмент, а перевіряє й відповідає людина."}}

assert "".join(str(s["digit"]) for s in mission["stages"] if "digit" in s) == CODE
assert sum(1 for s in mission["stages"][0]["items"] if s[1] > 0) == 4
assert sum(1 for a in mission["stages"][1]["asks"] if a["clue"]) == 3
assert sum(1 for p in mission["stages"][3]["parts"] if isinstance(p, list) and p[1] == 1) == 5

L = {
 "id": "G6-15Q", "grade": 6, "mod": "stages", "pageTitle": "ШІ-детективи: справа про бота в масці",
 "title": "Поводження в цифровому просторі", "section": 3, "topic": 5, "pages": "106–112", "hero": "🕵️",
 "story": "<b>Квест ШІ-детективів.</b> На фермі «Класний Врожай» з'явився ШІ-помічник — і почалися дивні речі: реклама обіцяє дива, у чаті пише незнайомка, провину перекладають на машину, а в новинах — підозріле фото мера. "
          "За всім стоїть Маскобот — програма, що вдає людину. Агенція «ШІ-Розшук» і Бульбик 🐞 розкривають 5 справ і відчиняють сейф. Спершу — розминка, вправи й картки.",
 "norm": {"ex": 12, "mission": 15},
 "warmIntro": L615["warmIntro"],
 "cardsWhy": "Кожна справа спирається на картки: персональні дані, пароль, нетикет, чат-бот, перебільшення ШІ, діпфейк. Хто знає картки — той розкриє справу!",
 "warm": L615["warm"], "ex": ex, "cards": cards, "mission": mission,
 "gamify": {"energy0": 40, "brief": {
   "ex:0": ["idcard", "Ім'я, телефон, адреса, номер школи — за такими даними тебе можна знайти. Ділись ними обережно."],
   "ex:2": ["iceberg", "Цифровий слід — як айсберг: над водою те, що ти публікуєш сам, а під водою — те, що збирають без твого відома."],
   "ex:5": ["shield", "Цькування онлайн не зникає саме. Не мовчи й не залишай друга сам на сам із цим."],
   "ex:6": ["hook", "Фішинг — «подарунок» із гачком: незнайомець обіцяє приз чи знижку й просить пароль."]}},
}

# ---------------- нові типи етапів ----------------
TYPES = r''' scale(S,i,body,fb){ const P=A.shuffle(S.items.map((r,k)=>({t:r[0],b:r[1],w:r[2]||"",k,at:-1,ok:false}))), nb=S.bins.length, ang=b=>b==null||nb<2?0:-60+120*b/(nb-1);
  const R=100,r=58,cx=120,cy=120,pp=(a,rr)=>(cx+rr*Math.cos(a)).toFixed(1)+" "+(cy-rr*Math.sin(a)).toFixed(1);
  const g=A.el("div",{class:"sc-g",html:'<svg viewBox="0 0 240 128" aria-hidden="true">'+S.bins.map((n,b)=>{ const a0=Math.PI*(1-b/nb),a1=Math.PI*(1-(b+1)/nb); return '<path class="sc-s sc-s'+b+'" d="M'+pp(a0,R)+' A'+R+' '+R+' 0 0 1 '+pp(a1,R)+' L'+pp(a1,r)+' A'+r+' '+r+' 0 0 0 '+pp(a0,r)+'Z"/>'; }).join("")+'<g class="sc-nd"><path d="M115 120 L120 30 L125 120Z"/><circle cx="120" cy="120" r="9"/></g></svg>'});
  const labs=A.el("div",{class:"sc-labs"},...S.bins.map(n=>A.el("span",{},n)));
  const stick=A.el("div",{class:"sc-st","aria-live":"polite"}), zb=A.el("div",{class:"sc-zb"}), cols=A.el("div",{class:"sc-cols"}), chk=A.el("button",{class:"btn",type:"button"},"Перевірити");
  const lists=S.bins.map(n=>{ const l=A.el("div",{class:"sc-l"}); cols.append(A.el("div",{class:"sc-col"},A.el("b",{},n),l)); return l; });
  let cur=null; const nd=g.querySelector(".sc-nd"), needle=b=>{ nd.style.transform="rotate("+ang(b)+"deg)"; };
  function draw(){ const q=P.filter(x=>x.at<0); cur=q[0]||null; stick.innerHTML="";
    if(cur) stick.append(A.el("span",{class:"sc-brand"},"🌱 Грядка-3000 обіцяє:"),A.el("p",{},"«"+cur.t+"»"),A.el("small",{class:"muted"},"Лишилось наліпок: "+q.length));
    else stick.append(A.el("p",{class:"muted"},items[i].done?"Усі обіцянки на своїх місцях.":"Усі наліпки на шкалі. Перевір або торкнися наліпки, щоб перенести."));
    zb.querySelectorAll("button").forEach(b=>b.disabled=!cur||items[i].done); zb.hidden=!cur||items[i].done; chk.disabled=!!q.length||items[i].done;
    lists.forEach(l=>l.innerHTML=""); P.filter(x=>x.at>=0).forEach(x=>{ const t=A.el("button",{class:"chip sc-tag"+(x.ok?" ok":""),type:"button",disabled:x.ok||items[i].done?true:null},x.t); x.node=t;
      t.addEventListener("click",()=>{ if(x.ok||items[i].done||A.frozen()) return; x.at=-1; P.splice(P.indexOf(x),1); P.unshift(x); needle(null); draw(); }); lists[x.at].append(t); }); }
  S.bins.forEach((n,b)=>{ const btn=A.el("button",{class:"btn ghost sc-z",type:"button"},n); btn.addEventListener("click",()=>{ if(!cur||items[i].done||A.frozen()) return; A.start(); cur.at=b; needle(b); draw(); }); zb.append(btn); });
  chk.addEventListener("click",()=>{ if(items[i].done||A.frozen()) return; A.start(); const bad=P.filter(x=>x.at>=0&&!x.ok&&x.at!==x.b); P.forEach(x=>{ if(x.at===x.b) x.ok=true; });
    if(!bad.length){ draw(); fb.className="fb ok"; fb.textContent="✓ Усі обіцянки на своїх місцях!"; finish(i,Math.max(0,1-0.25*items[i].err)); draw(); return; }
    bad.forEach(x=>miss(i,chk,"«"+x.t+"» → "+S.bins[x.at],null)); draw(); bad.forEach(x=>x.node&&x.node.classList.add("bad"));
    fb.className="fb bad"; fb.innerHTML=""; fb.append(A.el("b",{},"Не на своєму місці: "+bad.length),...bad.map(x=>A.el("div",{},"• «"+x.t+"» — "+x.w)),A.el("div",{},S.hintWrong||""));
    setTimeout(()=>{ bad.forEach(x=>x.at=-1); needle(null); draw(); },A.reduced?50:800); });
  body.append(A.el("div",{class:"sc"},g,labs,stick,zb,cols,chk)); needle(null); draw(); },

 chat(S,i,body,fb){ const ct=S.contact||{}; let phase=1, busy=false;
  const nm=A.el("b",{},ct.name||"Контакт"), st=A.el("small",{},ct.sub||"онлайн"), ava=A.el("span",{class:"ch-ava"},ct.ava||"👤");
  const log=A.el("div",{class:"ch-log",role:"log","aria-live":"polite"}), tools=A.el("div",{class:"ch-tools"}), barT=A.el("span",{},"Напиши повідомлення…");
  const win=A.el("div",{class:"ch"},A.el("div",{class:"ch-head"},ava,A.el("div",{class:"ch-who"},nm,st)),log,A.el("div",{class:"ch-bar"},barT,A.el("span",{"aria-hidden":"true"},"➤")));
  const say=(t,me,clue)=>{ const b=me?A.el("div",{class:"cb me"},t):A.el("button",{class:"cb bot",type:"button",tabindex:"-1"},t); if(!me){ b.dataset.clue=clue?"1":"0";
      b.addEventListener("click",()=>{ if(phase!==2||items[i].done) return; const on=!b.classList.contains("mark"); b.classList.toggle("mark",on); b.classList.remove("bad"); b.setAttribute("aria-pressed",on); }); }
    log.append(b); log.scrollTop=log.scrollHeight; return b; };
  const typing=cb=>{ busy=true; const d=A.el("div",{class:"cb bot ty","aria-label":"друкує…"},A.el("i"),A.el("i"),A.el("i")); log.append(d); log.scrollTop=log.scrollHeight; setTimeout(()=>{ d.remove(); busy=false; cb(); },A.reduced?150:700+Math.random()*500); };
  (S.open||[]).forEach(t=>say(t,false,false));
  const chips=A.el("div",{class:"chips"}); tools.append(A.el("p",{class:"ch-q"},"🗣 Допит: постав усі питання ("+S.asks.length+")."),chips);
  S.asks.forEach(a=>{ const c=A.el("button",{class:"chip",type:"button"},a.q); c.addEventListener("click",()=>{ if(busy||items[i].done||A.frozen()) return; A.start(); c.remove(); say(a.q,true); typing(()=>{ say(a.a,false,!!a.clue); if(!chips.children.length) p2(); }); }); chips.append(c); });
  function p2(){ phase=2; log.querySelectorAll(".cb.bot").forEach(b=>{ b.tabIndex=0; b.setAttribute("aria-pressed","false"); }); win.classList.add("pick"); tools.innerHTML="";
    const go=A.el("button",{class:"btn small",type:"button"},"Перевірити докази"); tools.append(A.el("p",{class:"ch-q"},"🔍 "+(S.cluesQ||"Познач докази.")),go);
    go.addEventListener("click",()=>{ if(items[i].done||A.frozen()) return; const bs=[...log.querySelectorAll(".cb.bot")], extra=bs.filter(b=>b.classList.contains("mark")&&b.dataset.clue!=="1"), lost=bs.filter(b=>!b.classList.contains("mark")&&b.dataset.clue==="1");
      if(!extra.length&&!lost.length){ phase=3; win.classList.remove("pick"); bs.forEach(b=>{ b.tabIndex=-1; if(b.classList.contains("mark")) b.classList.add("ok"); }); fb.className="fb ok"; fb.textContent="✓ Докази зібрано!"; tools.innerHTML=""; qask(i,tools,S.verdict,fb,()=>setTimeout(p4,A.reduced?100:900)); return; }
      extra.forEach(b=>{ b.classList.add("bad"); miss(i,b,"зайвий доказ: "+b.textContent,null); }); lost.forEach(b=>miss(i,go,"пропущено доказ: "+b.textContent,null));
      fb.className="fb bad"; fb.textContent=(extra.length?"Зайвих позначок: "+extra.length+" (підсвічено). ":"")+(lost.length?"Пропущено доказів: "+lost.length+". ":"")+"Шукай шаблонні відповіді й надлюдську швидкість."; }); }
  function p4(){ phase=4; tools.innerHTML=""; typing(()=>{ say(S.trap.msg,false,false); qask(i,tools,S.trap,fb,()=>{ nm.textContent="🤖 Бот-помічник"; st.textContent="не людина"; ava.textContent="🤖"; win.classList.add("locked"); barT.textContent="Чат заблоковано"; finish(i,Math.max(0,1-0.25*items[i].err)); }); }); }
  body.append(win,tools); },

 board(S,i,body,fb){ const NS="http://www.w3.org/2000/svg", link={}, ok={}; let sel=null, drag=null, phase=0;
  const brd=A.el("div",{class:"bd"}), svg=document.createElementNS(NS,"svg"); svg.setAttribute("class","bd-svg"); svg.setAttribute("aria-hidden","true");
  const left=A.el("div",{class:"bd-cards"}), right=A.el("div",{class:"bd-sus"}), chk=A.el("button",{class:"btn",type:"button",disabled:true},"Перевірити нитки"), fin=A.el("div");
  const CS=S.cards.map((c,k)=>{ const pin=A.el("span",{class:"bd-pin"}), why=A.el("small",{class:"bd-why"}); const n=A.el("button",{class:"bd-card",type:"button","aria-pressed":"false"},pin,A.el("span",{},c[0]),why); left.append(n); return {t:c[0],p:c[1],w:c[2]||"",k,n,pin,why}; });
  const SU={}; S.pins.forEach(p=>{ const pin=A.el("span",{class:"bd-pin"}); const n=A.el("button",{class:"bd-pol",type:"button","data-id":p.id,"aria-label":"Підозрюваний: "+p.label},pin,A.el("span",{class:"bd-ic"},p.icon||"❓"),A.el("b",{},p.label),A.el("small",{},p.sub||"")); right.append(n); const tc=["#e8590c","#2f5bea","#c2255c","#0f8a8a"][Object.keys(SU).length%4]; n.style.setProperty("--tc",tc); SU[p.id]={n,pin,p,tc}; });
  brd.append(left,right,svg);
  const ctr=el=>{ const r=el.getBoundingClientRect(), b=brd.getBoundingClientRect(); return [r.left+r.width/2-b.left,r.top+r.height/2-b.top]; };
  const thread=(a,b,cls,tc)=>{ const mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2+18+Math.abs(a[0]-b[0])*.12, pth=document.createElementNS(NS,"path"); pth.setAttribute("d","M"+a[0].toFixed(1)+" "+a[1].toFixed(1)+" Q"+mx.toFixed(1)+" "+my.toFixed(1)+" "+b[0].toFixed(1)+" "+b[1].toFixed(1)); pth.setAttribute("class",cls); if(tc) pth.style.setProperty("--tc",tc); svg.append(pth); };
  function draw(tmp){ svg.innerHTML=""; const b=brd.getBoundingClientRect(); if(!b.width) return; svg.setAttribute("viewBox","0 0 "+b.width+" "+b.height);
    Object.values(SU).forEach(u=>u.n.classList.toggle("has",CS.some(c=>link[c.k]===u.p.id))); CS.forEach(c=>{ if(link[c.k]){ const tc=SU[link[c.k]].tc; c.n.style.setProperty("--tc",tc); thread(ctr(c.pin),ctr(SU[link[c.k]].pin),"bd-th"+(ok[c.k]===true?" ok":ok[c.k]===false?" bad":""),tc); } }); if(tmp) thread(ctr(tmp.from),tmp.to,"bd-th tmp");
    chk.disabled=items[i].done||phase>0||CS.some(c=>!link[c.k]); }
  const lock=c=>items[i].done||phase>0||ok[c.k]===true;
  const pick=c=>{ if(lock(c)) return; sel=c; CS.forEach(x=>{ x.n.classList.toggle("sel",x===c); x.n.setAttribute("aria-pressed",x===c); }); fb.className="fb info"; fb.textContent="Тепер торкнися підозрюваного, до якого веде цей доказ."; };
  const tie=(c,id)=>{ if(!c||lock(c)) return; A.start(); link[c.k]=id; delete ok[c.k]; c.n.classList.remove("bad","sel"); c.n.classList.add("tied"); c.why.textContent=""; c.n.setAttribute("aria-pressed","false"); sel=null; fb.className=""; fb.textContent=""; draw(); };
  CS.forEach(c=>{ c.n.addEventListener("click",()=>{ if(drag&&drag.moved) return; pick(c); });
    c.n.addEventListener("pointerdown",e=>{ if(e.pointerType==="touch"&&!e.target.closest(".bd-pin")) return; if(lock(c)) return; drag={c,moved:false,x:e.clientX,y:e.clientY}; try{ c.n.setPointerCapture(e.pointerId); }catch(_){} });
    c.n.addEventListener("pointermove",e=>{ if(!drag||drag.c!==c) return; if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8) return; drag.moved=true; const b=brd.getBoundingClientRect(); draw({from:c.pin,to:[e.clientX-b.left,e.clientY-b.top]}); });
    c.n.addEventListener("pointerup",e=>{ if(!drag||drag.c!==c) return; if(drag.moved){ const t=document.elementFromPoint(e.clientX,e.clientY), s=t&&t.closest(".bd-pol"); if(s&&brd.contains(s)) tie(c,s.dataset.id); else draw(); } setTimeout(()=>{ drag=null; },0); });
    c.n.addEventListener("pointercancel",()=>{ drag=null; draw(); }); });
  Object.values(SU).forEach(s=>s.n.addEventListener("click",()=>{ if(items[i].done||phase>0) return; if(sel) tie(sel,s.p.id); else { fb.className="fb info"; fb.textContent="Спершу торкнися доказу, потім — підозрюваного."; } }));
  chk.addEventListener("click",()=>{ if(items[i].done||phase>0||A.frozen()) return; A.start(); const bad=CS.filter(c=>link[c.k]&&link[c.k]!==c.p&&ok[c.k]!==true);
    CS.forEach(c=>{ if(link[c.k]===c.p&&ok[c.k]!==true){ ok[c.k]=true; c.n.classList.add("ok"); c.n.classList.remove("tied"); c.n.disabled=true; } });
    if(!bad.length){ phase=1; draw(); fb.className="fb ok"; fb.textContent="✓ Усі нитки ведуть до справжніх відповідальних!"; qask(i,fin,S.final,fb,()=>finish(i,Math.max(0,1-0.25*items[i].err))); return; }
    bad.forEach(c=>{ ok[c.k]=false; c.n.classList.add("bad"); c.why.textContent=c.w; miss(i,c.n,c.t+" → "+SU[link[c.k]].p.label,null); });
    draw(); fb.className="fb bad"; fb.textContent="Неправильних ниток: "+bad.length+". Прочитай пояснення під доказами й протягни ці нитки ще раз.";
    setTimeout(()=>{ bad.forEach(c=>{ delete link[c.k]; delete ok[c.k]; c.n.classList.remove("tied"); }); draw(); },A.reduced?50:800); });
  if(window.ResizeObserver) new ResizeObserver(()=>draw()).observe(brd); addEventListener("resize",()=>draw());
  body.append(A.el("p",{class:"how"},"Торкнися доказу, потім підозрюваного — протягнеться нитка. Мишею можна тягнути від доказу до фото, пальцем — від шпильки."),brd,chk,fin); },

 redact(S,i,body,fb){ const toks=[]; let g=0, sent=false; const msg=A.el("div",{class:"rd-msg"});
  S.parts.forEach(p=>{ const txt=typeof p==="string"?p:p[0], f=typeof p==="string"?-1:p[1];
    txt.split(/(\s+)/).forEach(w=>{ if(!w) return; if(/^\s+$/.test(w)){ msg.append(w); return; } const grp=f===-1?g++:g; const b=A.el("button",{class:"rd-w",type:"button","aria-pressed":"false"},w); toks.push({b,f,grp,w});
      b.addEventListener("click",()=>{ if(items[i].done||sent||A.frozen()) return; A.start(); const on=!b.classList.contains("rd"); b.classList.toggle("rd",on); b.setAttribute("aria-pressed",on); b.classList.remove("bad"); }); msg.append(b); });
    if(f!==-1) g++; });
  const log=A.el("div",{class:"ch-log",role:"log","aria-live":"polite"},A.el("div",{class:"cb bot"},"Привіт! Я Грядка 🤖, ШІ-помічник ферми. Чим допомогти?"));
  const btn=A.el("button",{class:"btn",type:"button"},S.button||"Надіслати");
  const inbox=A.el("div",{class:"rd-box"},A.el("small",{class:"muted"},"🖍️ Маркер: торкнися слова, щоб замалювати чи стерти"),msg,btn);
  const win=A.el("div",{class:"ch"},A.el("div",{class:"ch-head"},A.el("span",{class:"ch-ava"},"🤖"),A.el("div",{class:"ch-who"},A.el("b",{},"Грядка · ШІ-помічник"),A.el("small",{},"онлайн"))),log,inbox);
  btn.addEventListener("click",()=>{ if(items[i].done||sent||A.frozen()) return; A.start(); toks.forEach(t=>t.b.classList.remove("bad"));
    const G={}; toks.filter(t=>t.f===1).forEach(t=>(G[t.grp]=G[t.grp]||[]).push(t));
    const missed=Object.values(G).filter(ts=>ts.some(t=>!t.b.classList.contains("rd"))), extra=toks.filter(t=>t.f===-1&&t.b.classList.contains("rd"));
    if(!missed.length&&!extra.length){ sent=true; btn.disabled=true; toks.forEach(t=>t.b.disabled=true); const bub=A.el("div",{class:"cb me"});
      msg.childNodes.forEach(n=>bub.append(n.nodeType===3?n.textContent:n.classList.contains("rd")?A.el("span",{class:"rd-bar"},"█".repeat(Math.min(8,Math.max(3,n.textContent.length)))):n.textContent));
      inbox.classList.add("sent"); log.append(bub); const d=A.el("div",{class:"cb bot ty","aria-label":"друкує…"},A.el("i"),A.el("i"),A.el("i")); log.append(d);
      setTimeout(()=>{ d.remove(); log.append(A.el("div",{class:"cb bot"},S.reply||"Готово!")); fb.className="fb ok"; fb.textContent="✓ "+(S.okText||"Готово!"); finish(i,Math.max(0,1-0.25*items[i].err)); },A.reduced?150:1000); return; }
    missed.forEach(ts=>{ ts.forEach(t=>{ if(!t.b.classList.contains("rd")) t.b.classList.add("bad"); }); miss(i,btn,"не сховано: "+ts.map(t=>t.w).join(" "),null); });
    extra.forEach(t=>{ t.b.classList.add("bad"); miss(i,t.b,"зайве: "+t.w,null); });
    fb.className="fb bad"; fb.textContent=(missed.length?"Не сховано персональних даних: "+missed.length+". ":"")+(extra.length?"Замальовано зайвих слів: "+extra.length+". ":"")+(S.hintWrong||""); });
  body.append(win); },

 lupa(S,i,body,fb){ const NS="http://www.w3.org/2000/svg", id="lps"+i, found=new Set(); let lx=400, ly=250, lastFind=Date.now(), hintB=null, qsOn=false, lpH=0;
  const ph=A.el("div",{class:"lp-ph",html:'<svg viewBox="0 0 800 500" tabindex="0" role="img" aria-label="Фото з новин. Рухай лупу мишею, пальцем або стрілками, Enter — позначити слід"><defs><clipPath id="'+id+'c"><circle r="60"/></clipPath></defs><g id="'+id+'">'+(SCENES[S.scene]||"")+'</g><g class="lp-marks"></g><g class="lp-lens"><g clip-path="url(#'+id+'c)"><rect x="-70" y="-70" width="140" height="140" fill="#bfe3ff"/><use href="#'+id+'"/></g><circle r="60" class="lp-ring"/><path d="M43 43 L82 82" class="lp-handle"/></g></svg>'});
  const svg=ph.querySelector("svg"), lens=svg.querySelector(".lp-lens"), use=lens.querySelector("use"), marks=svg.querySelector(".lp-marks");
  const cnt=A.el("b",{},"Знайдено 0 з "+S.spots.length), proto=A.el("ol",{class:"lp-pr-l"}), hs=A.el("div"), qbox=A.el("div");
  const K=()=>800/(svg.getBoundingClientRect().width||800);
  const place=()=>{ const k=K(); lens.setAttribute("transform","translate("+lx.toFixed(1)+" "+ly.toFixed(1)+") scale("+k.toFixed(3)+")"); use.setAttribute("transform","scale("+(2/k).toFixed(3)+") translate("+(-lx).toFixed(1)+" "+(-ly).toFixed(1)+")"); };
  const pt=e=>{ const r=svg.getBoundingClientRect(); return [Math.max(0,Math.min(800,(e.clientX-r.left)*800/r.width)),Math.max(0,Math.min(500,(e.clientY-r.top)*500/r.height))]; };
  const mark=(s,cls)=>{ const c=document.createElementNS(NS,"circle"); c.setAttribute("cx",s.x); c.setAttribute("cy",s.y); c.setAttribute("r",s.r); c.setAttribute("class",cls); marks.append(c); return c; };
  function probe(x,y){ if(items[i].done||A.frozen()) return; A.start(); const tol=8*K(), near=s=>Math.hypot(s.x-x,s.y-y)<=s.r+tol, s=S.spots.find(s=>!found.has(s.id)&&near(s));
    if(!s){ fb.className="fb info"; fb.textContent=S.spots.some(s=>found.has(s.id)&&near(s))?"Цей слід уже в протоколі.":"🔎 Нічого підозрілого тут."; return; }
    found.add(s.id); lastFind=Date.now(); if(hintB){ hintB.remove(); hintB=null; } mark(s,"lp-mk"+(A.reduced?"":" pop"));
    proto.append(A.el("li",{class:A.reduced?"":"fly"},s.label)); cnt.textContent="Знайдено "+found.size+" з "+S.spots.length; fb.className="fb ok"; fb.textContent="✓ Слід ШІ: "+s.label; A.floatAt(ph,"🔍");
    if(found.size>=(S.need||S.spots.length)&&!qsOn){ qsOn=true; runQs(); } }
  svg.addEventListener("pointermove",e=>{ if(e.pointerType==="touch"&&!e.buttons&&!e.pressure) return; [lx,ly]=pt(e); place(); });
  svg.addEventListener("pointerdown",e=>{ [lx,ly]=pt(e); place(); });
  svg.addEventListener("click",e=>{ const p=pt(e); probe(p[0],p[1]); });
  svg.addEventListener("keydown",e=>{ const d={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key]; if(d){ e.preventDefault(); lx=Math.max(0,Math.min(800,lx+d[0])); ly=Math.max(0,Math.min(500,ly+d[1])); place(); } else if(e.key==="Enter"||e.key===" "){ e.preventDefault(); probe(lx,ly); } });
  if(window.ResizeObserver) new ResizeObserver(place).observe(svg);
  /* запасний спосіб без миші й зору: сітка зон 3×3 — кнопка наводить лупу на зону й шукає в ній слід */
  const ZN=[["Ліворуч угорі","Угорі посередині","Праворуч угорі"],["Ліворуч посередині","У центрі","Праворуч посередині"],["Ліворуч унизу","Унизу посередині","Праворуч унизу"]];
  const zg=A.el("div",{class:"lp-zones",role:"group","aria-label":"Зони фото"});
  ZN.forEach((row,ry)=>row.forEach((nm,rx)=>{ const zb=A.el("button",{type:"button",class:"lp-z","aria-label":"Оглянути зону: "+nm.toLowerCase()},nm);
    zb.addEventListener("click",()=>{ const x0=rx*800/3, y0=ry*500/3, x1=x0+800/3, y1=y0+500/3; const s=S.spots.find(s=>!found.has(s.id)&&s.x>=x0&&s.x<x1&&s.y>=y0&&s.y<y1);
      lx=s?s.x:(x0+x1)/2; ly=s?s.y:(y0+y1)/2; place(); probe(lx,ly); });
    zg.append(zb); }));
  const zd=A.el("details",{class:"lp-zd"},A.el("summary",{},"⌨ Оглядати фото по зонах (без миші)"),zg);
  const tm=setInterval(()=>{ if(items[i].done){ clearInterval(tm); if(hintB) hintB.remove(); return; } if(cards[i].hidden){ lastFind=Date.now(); return; }
    if(!hintB&&found.size<S.spots.length&&Date.now()-lastFind>40000){ hintB=A.el("button",{class:"btn ghost small",type:"button"},lpH?"💡 Ще підказка на фото (XP етапу ×0,5)":"💡 Підказка на фото (безкоштовно)"); hs.append(hintB);
      hintB.addEventListener("click",()=>{ const rest=S.spots.filter(s=>!found.has(s.id)).sort((a,b)=>Math.hypot(a.x-lx,a.y-ly)-Math.hypot(b.x-lx,b.y-ly)); if(!rest.length) return; if(lpH++) items[i].half=true; const c=mark(rest[0],"lp-hint"); setTimeout(()=>c.remove(),1000); hintB.remove(); hintB=null; lastFind=Date.now(); }); } },1000);
  function runQs(){ let k=0; const box=A.el("div",{class:"lp-qs"}); qbox.append(box);
    const show=()=>{ box.innerHTML=""; if(k>=S.qs.length){ finish(i,Math.max(0,1-0.25*items[i].err)); return; } const q=S.qs[k];
      const inp=A.el("input",{type:"text",autocomplete:"off","aria-label":"Відповідь",placeholder:q.ph||""}), go=A.el("button",{class:"btn small",type:"button"},"Перевірити");
      const chk=()=>{ if(items[i].done||A.frozen()) return; const v=inp.value.trim(); if(!v) return; const okk=q.re?new RegExp(q.re,q.flags??"i").test(v):q.a.map(A.norm).includes(A.norm(v));
        if(okk){ fb.className="fb ok"; fb.textContent="✓ "+(q.e||"Правильно!"); A.floatAt(go,"✓"); k++; setTimeout(show,A.reduced?150:700); } else { miss(i,inp,"«"+v+"»",fb); fb.textContent="Ще не так. "+(q.hint||""); } };
      go.addEventListener("click",chk); inp.addEventListener("keydown",e=>{ if(e.key==="Enter") chk(); });
      box.append(A.el("div",{class:"muted"},"Питання "+(k+1)+" з "+S.qs.length),A.el("p",{class:"q"},q.q),A.el("div",{class:"row"},inp,go)); };
    show(); }
  body.append(A.el("figure",{class:"lp"},A.el("figcaption",{class:"lp-cap"},A.el("b",{},S.channel||"📰 Новини міста"),A.el("small",{},S.when||"2 год тому")),ph),zd,
    A.el("div",{class:"lp-pr"},A.el("div",{class:"lp-pr-h"},A.el("span",{},"🗂 Протокол доказів"),cnt),proto),hs,qbox); place(); },
'''

# спільні помічники, графіка справ і сцена для лупи (вставляються в модуль рушія)
MAYOR = ('<filter id="lpblur"><feGaussianBlur stdDeviation="0.9"/></filter>'
 '<rect width="800" height="500" fill="#bfe3ff"/><circle cx="90" cy="80" r="62" fill="#ffe066" opacity=".35"/><circle cx="90" cy="80" r="40" fill="#ffd43b"/>'
 '<path d="M0 300 Q200 250 420 290 T800 280 V500 H0Z" fill="#a9d68a"/><rect y="420" width="800" height="80" fill="#69b34c"/>'
 '<path d="M580 150 L685 72 L790 150Z" fill="#d3f0e0" stroke="#7aa89a" stroke-width="3"/><rect x="590" y="150" width="190" height="270" fill="#e6f7ee" stroke="#7aa89a" stroke-width="3"/>'
 '<path d="M637 150V420M685 150V420M733 150V420M590 240H780M590 330H780" stroke="#7aa89a" stroke-width="2"/>'
 '<rect x="652" y="100" width="76" height="36" rx="5" fill="#212529"/><text x="690" y="127" text-anchor="middle" font-family="monospace" font-size="24" font-weight="700" fill="#ff6b6b">25:71</text>'
 '<g fill="#c8935a">' + ''.join(f'<rect x="{x}" y="300" width="14" height="122" rx="3"/>' for x in range(112, 350, 38)) + '<rect x="104" y="322" width="250" height="9" rx="3"/><rect x="104" y="382" width="250" height="9" rx="3"/></g>'
 '<rect x="160" y="305" width="180" height="50" rx="5" fill="#fff8e1" stroke="#8c6d46" stroke-width="3"/>'
 '<text x="250" y="337" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="800" fill="#2b8a3e" filter="url(#lpblur)">КЛАСНЙИ ВРОЖЖАИ</text>'
 '<ellipse cx="300" cy="452" rx="115" ry="13" fill="#1d3a12" opacity=".35"/>'
 '<rect x="372" y="360" width="24" height="82" fill="#2f3b52"/><rect x="404" y="360" width="24" height="82" fill="#2f3b52"/><ellipse cx="381" cy="444" rx="18" ry="7" fill="#212529"/><ellipse cx="420" cy="444" rx="18" ry="7" fill="#212529"/>'
 '<path d="M362 205 L344 330" stroke="#34495e" stroke-width="22" stroke-linecap="round"/><circle cx="343" cy="336" r="12" fill="#f1c27d"/>'
 '<rect x="358" y="176" width="84" height="196" rx="20" fill="#34495e"/><path d="M386 178 L400 214 L414 178Z" fill="#fff"/><path d="M396 186 L404 186 L407 240 L400 250 L393 240Z" fill="#e03131"/>'
 '<circle cx="372" cy="230" r="5" fill="#ffd43b"/>'
 '<circle cx="400" cy="140" r="33" fill="#f1c27d"/><path d="M367 134 Q372 100 400 104 Q430 100 433 134 Q420 116 400 118 Q380 116 367 134Z" fill="#495057"/>'
 '<circle cx="389" cy="140" r="3.5" fill="#212529"/><circle cx="411" cy="140" r="3.5" fill="#212529"/><path d="M388 156 Q400 165 412 156" stroke="#212529" stroke-width="3" fill="none" stroke-linecap="round"/>'
 '<path d="M565 252 Q540 210 530 196 M565 252 Q566 205 568 186 M565 252 Q590 214 604 202" stroke="#2f9e44" stroke-width="9" fill="none" stroke-linecap="round"/>'
 '<circle cx="565" cy="300" r="50" fill="#e64980"/><path d="M548 344 Q565 392 582 344Z" fill="#fff0f6"/><path d="M545 278 Q556 268 568 272" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>'
 '<path d="M438 206 L516 236" stroke="#34495e" stroke-width="22" stroke-linecap="round"/><circle cx="524" cy="238" r="15" fill="#f1c27d"/>'
 '<g stroke="#f1c27d" stroke-width="6" stroke-linecap="round">' + ''.join(f'<path d="M{528+dx} {232+dy} l{16+dx//3} {10+dy//2}"/>' for dx, dy in [(-6,-10),(-2,-5),(2,0),(5,5),(7,10),(8,15)]) + '</g>')

ART = r'''
Object.assign(ART,{
 promo:'<svg viewBox="0 0 160 110" class="ar"><rect class="s o" x="10" y="10" width="140" height="90" rx="7"/><path d="M34 46 L82 28 V82 L34 64Z" class="c"/><rect x="22" y="46" width="14" height="18" rx="3" class="k"/><path d="M42 64 L48 86 H58 L54 66" class="k"/><path d="M92 40 Q104 55 92 70" class="st" style="stroke-width:4;stroke-linecap:round"/><path d="M102 32 Q120 55 102 78" class="st" style="stroke-width:4;stroke-linecap:round"/><g transform="rotate(12 128 34)"><rect x="110" y="22" width="36" height="22" rx="4" fill="#ffd43b"/><text x="128" y="38" text-anchor="middle" class="t" style="font-size:12px" fill="#5c3d00">×10!</text></g></svg>',
 chat:'<svg viewBox="0 0 160 110" class="ar"><rect class="s o" x="10" y="8" width="140" height="94" rx="7"/><rect x="18" y="18" width="84" height="22" rx="11" class="l"/><rect x="18" y="48" width="70" height="22" rx="11" class="l"/><rect x="66" y="76" width="76" height="20" rx="10" class="c"/><circle cx="124" cy="34" r="16" class="m"/><path d="M114 30 h20 M118 38 h12" stroke="var(--surface)" stroke-width="3" stroke-linecap="round"/><text x="60" y="34" class="k t" style="font-size:11px" text-anchor="middle">😊 …</text><text x="53" y="64" class="k t" style="font-size:11px" text-anchor="middle">😊 …</text></svg>',
 pin:'<svg viewBox="0 0 160 110" class="ar"><rect x="8" y="8" width="144" height="94" rx="6" fill="#c8955a"/><rect x="20" y="20" width="44" height="30" rx="2" fill="#fffdf5" transform="rotate(-4 42 35)"/><rect x="24" y="62" width="40" height="28" rx="2" fill="#fffdf5" transform="rotate(3 44 76)"/><rect x="104" y="30" width="38" height="48" rx="2" fill="#fff"/><rect x="109" y="35" width="28" height="26" fill="#dee2e6"/><text x="123" y="54" text-anchor="middle" style="font-size:16px">🤖</text><path d="M42 22 Q80 50 123 32 M44 64 Q84 80 123 32" stroke="var(--warn)" stroke-width="3" fill="none"/><circle cx="42" cy="22" r="5" fill="#e03131"/><circle cx="44" cy="64" r="5" fill="#e03131"/><circle cx="123" cy="32" r="5" fill="#e03131"/></svg>',
 marker:'<svg viewBox="0 0 160 110" class="ar"><rect class="s o" x="10" y="12" width="140" height="86" rx="7"/><rect x="22" y="26" width="40" height="7" rx="3" class="l"/><rect x="68" y="24" width="54" height="11" rx="2" class="k"/><rect x="22" y="46" width="30" height="11" rx="2" class="k"/><rect x="58" y="48" width="62" height="7" rx="3" class="l"/><rect x="22" y="68" width="80" height="7" rx="3" class="l"/><g transform="rotate(-35 128 70)"><rect x="112" y="60" width="44" height="16" rx="4" class="c"/><path d="M112 62 L100 68 L112 74Z" class="k"/></g></svg>',
 lens:'<svg viewBox="0 0 160 110" class="ar"><rect x="10" y="10" width="140" height="90" rx="6" fill="#bfe3ff"/><circle cx="34" cy="30" r="10" fill="#ffd43b"/><rect x="10" y="80" width="140" height="20" fill="#69b34c"/><rect x="66" y="40" width="22" height="46" rx="6" fill="#34495e"/><circle cx="77" cy="32" r="10" fill="#f1c27d"/><circle cx="104" cy="58" r="12" fill="#e64980"/><circle cx="104" cy="54" r="26" fill="#fff" opacity=".25" stroke="var(--ink)" stroke-width="5"/><path d="M122 72 L140 90" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/></svg>',
 masko:'<svg viewBox="0 0 100 132" role="img" aria-label="Маскобот"><rect x="8" y="8" width="84" height="64" rx="9" fill="#495057"/><rect x="15" y="15" width="70" height="50" rx="4" fill="#a5d8ff"/><text class="botlbl" x="50" y="47" text-anchor="middle" font-size="15" font-weight="800" fill="#1b1e28">🤖 бот</text><g class="mask"><path d="M18 22 Q50 8 82 22 Q86 52 50 62 Q14 52 18 22Z" fill="#ffe8cc" stroke="#d9480f" stroke-width="2"/><ellipse cx="36" cy="34" rx="7" ry="5" fill="#1b1e28"/><ellipse cx="64" cy="34" rx="7" ry="5" fill="#1b1e28"/><path d="M36 48 Q50 58 64 48" stroke="#d9480f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 26 L6 20 M82 26 L94 20" stroke="#d9480f" stroke-width="2"/></g><rect x="44" y="72" width="12" height="14" fill="#495057"/><rect x="28" y="86" width="44" height="7" rx="3" fill="#495057"/><text x="50" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="var(--muted)">Маскобот</text></svg>'
});
ART.maskban='<svg viewBox="0 0 360 120" class="ar" role="img" aria-label="Маскобот ховається за маскою людини, детектив Бульбик іде слідом"><rect width="360" height="120" rx="14" class="c" opacity=".1"/><g class="ban-v" transform="translate(30 14) scale(.78)">'+ART.masko.replace(/<\/?svg[^>]*>/g,"").replace(/<text[^>]*>Маскобот<\/text>/,"")+'</g><g class="ban-p"><text x="130" y="34" class="c t" style="font-size:16px">01</text><text x="150" y="70" class="m t" style="font-size:14px">10</text><text x="128" y="96" class="t" style="font-size:15px" fill="#ffd43b">?!</text></g><path d="M186 96c20-6 40 6 60 0s30-6 44 0" class="dash" fill="none"/><g transform="translate(258 18) scale(2.1)">'+BUG.replace(/<\/?svg[^>]*>/g,"")+'</g><g transform="translate(300 64)"><circle cx="0" cy="0" r="11" class="st" style="stroke-width:3.5"/><path d="M8 8l10 10" class="st" style="stroke-width:5;stroke-linecap:round"/></g></svg>';
const SCENES={mayor:'__MAYOR__'};
function qask(i,box,Q,fb,onOk){ const opts=A.el("div",{class:"opts"}); box.append(A.el("p",{class:"q"},Q.q),opts);
  A.shuffle(Q.o.map((t,j)=>({t,j}))).forEach(o=>{ const b=A.el("button",{class:"opt",type:"button"},o.t); b.addEventListener("click",()=>{ if(items[i].done||A.frozen()) return; A.start();
    if(o.j===Q.a){ b.classList.add("ok"); opts.querySelectorAll("button").forEach(x=>x.disabled=true); fb.className="fb ok"; fb.textContent="✓ "+(Q.e||"Правильно!"); A.floatAt(b,"✓"); onOk(); }
    else { b.classList.add("bad"); b.disabled=true; miss(i,b,"Не так. "+(Q.hint||""),fb); } }); opts.append(b); }); }
'''.replace("__MAYOR__", MAYOR)

MARK_CUR = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Ctext y='24' font-size='22'%3E%F0%9F%96%8D%EF%B8%8F%3C/text%3E%3C/svg%3E"
CSS = (
 ".sc{display:grid;gap:10px}.sc-g{max-width:320px;width:100%;justify-self:center}.sc-g svg{display:block;width:100%}.sc-s0{fill:color-mix(in srgb,var(--class) 22%,var(--surface))}.sc-s1{fill:color-mix(in srgb,var(--class) 45%,var(--surface))}.sc-s2{fill:color-mix(in srgb,var(--class) 72%,var(--surface))}.sc-s{stroke:var(--surface);stroke-width:3}"
 ".sc-nd{fill:var(--ink);transform-box:view-box;transform-origin:120px 120px;transition:transform .3s ease}.sc-labs{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-weight:800;font-size:13px;max-width:340px;width:100%;justify-self:center;margin-top:-6px}"
 ".sc-st{justify-self:center;max-width:360px;width:100%;text-align:center;padding:12px 14px;border-radius:14px;background:repeating-linear-gradient(-45deg,color-mix(in srgb,#ffd43b 30%,var(--surface)) 0 12px,color-mix(in srgb,#ffd43b 18%,var(--surface)) 12px 24px);border:2px dashed color-mix(in srgb,#f59f00 60%,var(--line));box-shadow:0 4px 0 color-mix(in srgb,#f59f00 35%,transparent)}.sc-st p{margin:4px 0;font-weight:800;font-size:17px}.sc-brand{font:800 13px var(--f-mono);letter-spacing:.06em}"
 ".sc-zb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.sc-z{padding:10px 4px;font-size:13px;white-space:normal;line-height:1.2;min-width:0}.sc-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.sc-col{display:grid;gap:4px;align-content:start;padding:6px;border-radius:10px;border:1px dashed var(--line);min-height:70px}.sc-col>b{font-size:13px;text-align:center}.sc-l{display:grid;gap:4px}.sc-l .chip.sc-tag{font-size:12px;line-height:1.25;padding:5px 7px;text-align:left;white-space:normal;border-radius:8px;width:100%}.chip.bad{border-color:var(--bad);background:var(--bad-bg)}"
 ".ch{border-radius:16px;border:1px solid var(--line);overflow:hidden;background:var(--surface-2)}.ch-head{display:flex;gap:10px;align-items:center;padding:8px 12px;background:var(--surface);border-bottom:1px solid var(--line)}.ch-ava{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:color-mix(in srgb,var(--class) 18%,var(--surface));font-size:20px}.ch-who{display:grid;line-height:1.2}.ch-who small{color:var(--ok)}.ch.locked .ch-who small{color:var(--muted)}"
 ".ch-log{display:flex;flex-direction:column;gap:6px;padding:12px;max-height:340px;overflow-y:auto}.cb{max-width:82%;padding:8px 12px;border-radius:16px;font:inherit;font-size:15px;line-height:1.35;text-align:left;border:2px solid transparent;position:relative;animation:cbin .25s ease-out}@keyframes cbin{from{opacity:0;transform:translateY(6px)}}"
 ".cb.bot{align-self:flex-start;background:var(--surface);color:var(--ink);border-bottom-left-radius:4px}.cb.me{align-self:flex-end;background:var(--class);color:#fff;border-bottom-right-radius:4px}button.cb{cursor:default}.ch.pick button.cb.bot{cursor:pointer;border-style:dashed;border-color:var(--line)}"
 ".cb.mark{border-style:solid!important;border-color:var(--class)!important}.cb.mark::after{content:\"🔍\";position:absolute;right:-8px;top:-10px;font-size:16px}.cb.ok{border-color:var(--ok)!important}.cb.bad{border-color:var(--bad)!important;border-style:solid!important}"
 ".cb.ty{display:flex;gap:4px;padding:12px}.cb.ty i{width:7px;height:7px;border-radius:50%;background:var(--muted);animation:tyb 1s infinite}.cb.ty i:nth-child(2){animation-delay:.15s}.cb.ty i:nth-child(3){animation-delay:.3s}@keyframes tyb{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}"
 ".ch-bar{display:flex;justify-content:space-between;padding:10px 14px;background:var(--surface);border-top:1px solid var(--line);color:var(--muted)}.ch-tools{display:grid;gap:8px;margin-top:10px}.ch-q{margin:0;font-weight:700}"
 ".bd{position:relative;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:16px 18px;padding:18px 14px;border-radius:14px;max-width:760px;margin:0 auto;width:100%;box-sizing:border-box;background-color:color-mix(in srgb,#b9804a 88%,var(--surface));background-image:radial-gradient(#0000001f 1px,transparent 1.5px),radial-gradient(#ffffff26 1px,transparent 1.5px);background-size:9px 9px,13px 13px;background-position:0 0,4px 6px;box-shadow:inset 0 0 0 6px color-mix(in srgb,#7a4f26 85%,var(--surface))}"
 ".bd-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:4}.bd-cards,.bd-sus{position:relative;z-index:2}.bd-th{fill:none;stroke:var(--tc,var(--warn));stroke-width:3.5;opacity:.92;stroke-linecap:round;filter:drop-shadow(0 2px 1px #0005)}.bd-th.tmp{stroke-dasharray:6 5}.bd-th.ok{opacity:.55}.bd-th.tmp{opacity:1}.bd-th.bad{stroke:var(--bad);animation:shake .4s}"
 ".bd-cards{display:grid;gap:12px;align-content:center}.bd-sus{display:grid;gap:14px;align-content:space-around;justify-items:center}.bd-pol{width:100%;max-width:170px}@media (max-width:560px){.bd{grid-template-columns:1fr}.bd-cards{grid-template-columns:1fr 1fr}.bd-sus{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}}"
 ".bd-card{position:relative;display:grid;gap:2px;text-align:left;padding:14px 10px 9px;background:#fffdf5;color:#1b1e28;border:0;border-radius:3px;box-shadow:0 2px 5px #0005;font:inherit;font-size:14px;line-height:1.3;cursor:pointer;transform:rotate(-.8deg);transition:transform .15s,box-shadow .15s}.bd-card:nth-child(even){transform:rotate(.9deg)}"
 ".bd-card.sel{transform:translateY(-4px) scale(1.03);box-shadow:0 12px 22px #0006;outline:3px solid var(--class)}.bd-card.tied{outline:3px solid var(--tc,var(--warn))}.bd-pol.has{outline:3px solid var(--tc)}.bd-card.ok{outline:3px solid var(--ok)}.bd-card.bad{outline:3px solid var(--bad)}.bd-card:disabled{cursor:default;opacity:1}"
 ".bd-pin{position:absolute;z-index:3;top:-7px;left:50%;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8787,#c92a2a 70%);box-shadow:0 2px 3px #0006;touch-action:none}.bd-why{color:#b3261e;font-size:12px;font-weight:700}"
 ".bd-pol{position:relative;display:grid;justify-items:center;gap:2px;padding:14px 8px 10px;background:#fff;color:#1b1e28;border:0;border-radius:3px;box-shadow:0 3px 8px #0005;font:inherit;cursor:pointer;transform:rotate(1.5deg)}.bd-pol:nth-child(2){transform:rotate(-2deg)}.bd-ic{display:grid;place-items:center;width:100%;aspect-ratio:4/3;max-height:80px;background:#e9ecef;border-radius:2px;font-size:32px}.bd-pol b{font-size:13px;line-height:1.2;text-align:center}.lp-zd{margin:8px 0}.lp-zd summary{cursor:pointer;font-weight:800;font-size:15px;min-height:44px;display:flex;align-items:center}.lp-zones{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.lp-z{min-height:44px;padding:6px;border-radius:12px;border:2px solid var(--line);background:var(--surface-2);color:var(--ink);font:700 14px var(--f-body);cursor:pointer}.lp-z:focus-visible{outline:3px solid var(--accent);outline-offset:2px}.bd-pol small{font-size:13px;color:var(--muted);text-align:center}"
 ".rd-box{display:grid;gap:8px;padding:10px 12px;background:var(--surface);border-top:1px solid var(--line)}.rd-box.sent{display:none}.rd-msg{padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);line-height:1.9;font-size:16px}"
 ".rd-w{all:unset;position:relative;cursor:url(\"" + MARK_CUR + "\") 3 24,pointer;border-radius:2px}.rd-w:focus-visible{outline:2px solid var(--class);outline-offset:1px}.rd-w::after{content:\"\";position:absolute;left:-2px;right:-2px;top:.1em;bottom:0;background:var(--ink);border-radius:2px;transform:scaleX(0);transform-origin:left center;transition:transform .25s ease}.rd-w.rd::after{transform:scaleX(1)}.rd-w.bad{outline:2px solid var(--bad);outline-offset:1px;background:var(--bad-bg)}.rd-bar{letter-spacing:-1px}"
 ".lp{margin:0;border-radius:14px;overflow:hidden;border:1px solid var(--line);background:var(--surface)}.lp-cap{display:flex;justify-content:space-between;gap:8px;padding:8px 12px;font-size:14px}.lp-cap small{color:var(--muted)}.lp-ph svg{display:block;width:100%;height:auto;touch-action:none;cursor:crosshair}.lp-ph svg:focus-visible{outline:3px solid var(--class);outline-offset:-3px}"
 ".lp-ring{fill:none;stroke:#212529;stroke-width:6}.lp-handle{stroke:#212529;stroke-width:12;stroke-linecap:round}.lp-mk{fill:none;stroke:var(--ok);stroke-width:6}.lp-mk.pop{animation:lpop .35s ease-out;transform-box:fill-box;transform-origin:center}@keyframes lpop{from{transform:scale(1.6);opacity:0}}.lp-hint{fill:#ffd43b55;stroke:#f59f00;stroke-width:5}"
 ".lp-pr{margin-top:10px;padding:10px 12px;border-radius:12px;border:1px dashed var(--line);background:var(--surface-2)}.lp-pr-h{display:flex;justify-content:space-between;gap:8px;font-weight:800}.lp-pr-l{margin:6px 0 0;padding-left:22px}.lp-pr-l li.fly{animation:cbin .35s ease-out}.lp-qs{display:grid;gap:6px;margin-top:10px}"
 "@media (prefers-reduced-motion:reduce){.sc-nd,.rd-w::after{transition:none}.cb,.cb.ty i,.lp-mk.pop,.lp-pr-l li.fly,.bd-th.bad{animation:none}.bd-card{transition:none}}"
)

if __name__ == "__main__":
    build_page(NEW, L, TITLE, "6 клас · ШІ-детективи: справа про бота в масці (квест)", TYPES, CSS, ART)
