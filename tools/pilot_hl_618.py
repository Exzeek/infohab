#!/usr/bin/env python3
"""Пілот для уроку 618 «Змінні»: драбинка підказок, вихідний квиток (пригадування), рубрика однієї точки, менше навантаження.
Ідемпотентний: повторний запуск нічого не змінює (маркер PILOT-HL)."""
import sys, re
P = sys.argv[1]
t = open(P, encoding="utf8").read()
if "PILOT-HL" in t:
    print("вже застосовано"); sys.exit(0)

def rep(old, new, count=1):
    global t
    n = t.count(old)
    if n != count:
        sys.exit(f"не знайдено ({n}): {old[:80]}")
    t = t.replace(old, new)

# ---------- 1. Навантаження: коротший сюжет (≤3 речення), без зайвої «трендової» вправи ----------
t = re.sub(r'story:"<b>Епізод 18\. Лічильник врожаю\.</b>[^"]*"',
  'story:"<b>Епізод 18. Лічильник врожаю.</b> Скільки моркви зібрано і скільки води лишилося в баку? Бульбику потрібна пам\'ять — <b>змінні</b>. Створи лічильники й стеж, як вони змінюються."', t, count=1)
t, n = re.subn(r',\n \{type:"choice",lv:2,trend:true,q:"Розширення Scratch Face Sensing[^\n]*\n\]', '\n]', t)
if n != 1: sys.exit("trend")

# ---------- 2. Драбинка підказок у кожній вправі (hl: питання-наводка → правило → схожий приклад) ----------
HL = [
 # 1 що таке змінна
 ('{type:"choice",lv:1,q:"Що таке змінна в Scratch?",o:["Іменоване місце для значення","Новий спрайт на сцені","Фон сцени з картинкою","Звук у бібліотеці звуків Scratch"],a:0,',
  'hl:["Що з переліченого може <b>пам\'ятати число</b>, яке змінюється під час гри, наприклад очки?","Пригадай картку «Змінна»: що в ній зберігається?","Відкинь варіанти про вигляд і звук: спрайт, фон і звук — це не пам\'ять для чисел."],'),
 ('{q:"Якого кольору блоки змінних у Scratch?",o:["Помаранчевого","Синього","Фіолетового","Темно-рожевого"],a:0}',
  None),
 ('{q:"Де створюють нову змінну?",o:["Змінні → Створити змінну","Вигляд → Костюми","Рух → Перемістити на 10 кроків","Звук → Записати"],a:0}',
  None),
 # 2 match
 ('{type:"match",lv:1,q:"З\'єднай блок із дією.",',
  'hl:["Почни з блоку, який ставить число <b>заново</b>. Яка дія з правого стовпчика про «почати»?","«задати» — записує нове число, «змінити на» — додає до того, що є, «показати/сховати» — про лічильник на сцені.","Від\'ємне число в «змінити на» означає <b>відняти</b>: «змінити на −2» забирає 2."],'),
 # 3 number
 ('{type:"number",lv:1,q:"задати морква значення 0 → повторити 5 → змінити морква на 2. Яке значення змінної морква?",a:10,',
  'hl:["З якого числа починає змінна і на скільки вона змінюється за <b>одне</b> повторення?","Правило: значення = початкове + крок × кількість повторень.","Схожий приклад: задати м 4 → повторити 3 → змінити м на 5. Рахуємо: 4 → 9 → 14 → 19. Зроби так само зі своїми числами."],'),
 # 4 chips
 ('{type:"chips",lv:2,q:"«задати … значення» чи «змінити … на»?",',
  'hl:["У кожному рядку спитай себе: число пишемо <b>заново</b> чи <b>додаємо</b> до того, що вже є?","«задати» — старе значення зникає. «змінити на» — до старого додають (або віднімають).","Приклад: «Почати урок з 0 оцінок» — це «задати». «Отримав ще одну оцінку» — це «змінити на 1»."],'),
 # 5 order
 ('{type:"order",lv:2,q:"Склади скрипт лічильника моркви.",',
  'hl:["Що має стояти першим, щоб скрипт узагалі запустився?","Порядок лічильника: старт → початкове значення → цикл → усередині циклу змінюємо → після циклу кажемо результат.","Блок із відступом лежить <b>усередині</b> циклу. «сказати» стоїть після циклу, інакше Бульбик говоритиме 6 разів."],'),
 # 6 choice (3 варіанти)
 ('{type:"choice",lv:2,q:"Гравець зіграв двічі, а лічильник показує 16 замість 8. Що забули?",',
  'hl:["Що стається зі значенням змінної, коли гру запускають <b>удруге</b>?","Пригадай картку «Початкове значення»: що треба зробити на старті гри?","Якщо гра рахує вдвічі більше, старе значення не прибрали. Який блок прибирає старе значення?"],'),
 ('{q:"Яка назва змінної найкраща?",',
  'hl:["Уяви, що відкрив чужий проєкт. З якої назви одразу зрозуміло, що рахує змінна?","Картка «Назва змінної»: назва має пояснювати зміст.","«x» чи «а1» нічого не кажуть, а занадто загальна назва плутає. Шукай назву, яка каже, <b>що саме</b> рахуємо."],'),
 ('{q:"Чим «для всіх спрайтів» відрізняється від «лише для цього спрайта»?",',
  'hl:["Подумай, <b>хто</b> може бачити й змінювати змінну.","Картки «Для всіх спрайтів» і «Лише для цього спрайта».","Слово «всіх» підказує, скільки спрайтів мають доступ до змінної."],'),
 # 7 input (3 варіанти)
 ('{type:"input",lv:2,q:"Як називається категорія блоків Scratch, де створюють змінні? (одне слово)",a:["змінні"],',
  'hl:["Згадай помаранчеву категорію в Scratch. Як вона підписана?","Картка «Створити змінну»: категорія … → Створити змінну.","Назва категорії збігається з темою сьогоднішнього уроку."],'),
 ('{q:"Яке значення має змінна після «задати бали значення 7» і «змінити бали на −2»? (число)",',
  'hl:["З якого числа почали і що зробив другий блок?","«змінити на» з мінусом — віднімає.","Схожий приклад: задати 10, змінити на −3 → 7. Порахуй своє."],'),
 ('{q:"Яким блоком додати до змінної 1: «… бали на 1»? (одне слово)",',
  'hl:["Який із двох блоків змінних <b>додає</b>, а не пише заново?","Картка «змінити … на»: додає число до значення.","Блок починається з того самого слова, що й «… морква на 1» у скрипті лічильника."],'),
 # 8 errors
 ('{type:"errors",lv:3,q:"Скрипт «Рахуємо врожай» має 3 помилки. Познач їх.",',
  'hl:["Перевір кожен рядок: чи робить блок те, що задумали в правому стовпчику?","Пригадай різницю «задати»/«змінити на» і як <b>показати значення</b> змінної (картка «Овальний блок змінної»).","Схожий приклад: у скрипті «Поливаємо грядки» рядок «повторити 5 → задати вода значення 1» — помилка, бо «задати» щоразу пише 1 заново, а не додає. Знайди у своїй таблиці такі самі рядки, де блок робить не те, що задумали."],'),
 # 9 number nested
 ('{type:"number",lv:3,q:"задати очки значення 0 → повторити 4 → (змінити очки на 3 → змінити очки на −1). Скільки очок?",a:8,',
  'hl:["Скільки разів виконається тіло циклу і що відбувається з очками за <b>одне</b> коло?","Обидва «змінити» стоять в одному циклі: за одне коло очки змінюються на 3 + (−1).","Схожий приклад: задати б 0 → повторити 2 → (змінити б на 5 → змінити б на −2). Одне коло: +3, два кола: 6. Порахуй так само своє."],'),
 ('{q:"задати x значення 1 → повторити 3 → задати x значення (x × 2). Яке значення x?",a:8}',
  None),
]
for old, hl in HL:
    if hl is None: continue
    if old.endswith(","):
        rep(old, old + hl)
    else:
        rep(old, old + hl)
# варіанти без власних підказок отримують свої
rep('{q:"Якого кольору блоки змінних у Scratch?",o:["Помаранчевого","Синього","Фіолетового","Темно-рожевого"],a:0}',
    '{q:"Якого кольору блоки змінних у Scratch?",o:["Помаранчевого","Синього","Фіолетового","Темно-рожевого"],a:0,hl:["Пригадай, як виглядає блок «задати … значення» у твоєму проєкті.","Картка «Помаранчеві блоки».","Колір той самий, що в лічильника моркви в майстерні."]}')
rep('{q:"Де створюють нову змінну?",o:["Змінні → Створити змінну","Вигляд → Костюми","Рух → Перемістити на 10 кроків","Звук → Записати"],a:0}',
    '{q:"Де створюють нову змінну?",o:["Змінні → Створити змінну","Вигляд → Костюми","Рух → Перемістити на 10 кроків","Звук → Записати"],a:0,hl:["У якій категорії лежать усі помаранчеві блоки?","Картка «Створити змінну».","Костюми, рух і звук — про вигляд і дії спрайта, а не про пам\'ять."]}')
rep('{q:"задати x значення 1 → повторити 3 → задати x значення (x × 2). Яке значення x?",a:8}',
    '{q:"задати x значення 1 → повторити 3 → задати x значення (x × 2). Яке значення x?",a:8,hl:["Що робить блок «задати x значення (x × 2)» з числом?","Кожне повторення x <b>подвоюється</b>.","Схожий приклад: x = 3, повторити 2 → 6 → 12. Почни з 1 і подвоюй 3 рази."]}')

# ---------- 3. Вихідний квиток і рубрика (дані) ----------
DATA = r'''
recall:[
 {type:"input",lv:1,q:"Допиши назву блоку: «______ морква значення 0» — щоб рахунок почався з нуля. (одне слово)",a:["задати"]},
 {type:"number",lv:2,q:"задати бали значення 10 → повторити 3 → змінити бали на −2. Скільки балів наприкінці?",a:4},
 {type:"fill",lv:3,q:"Збери лічильник життів: на старті кілька життів, у кожному колі гравець втрачає одне, а наприкінці життів 0. Впиши свої числа.",
  parts:["задати життя значення","повторити","змінити життя на"],ph:["?","?","?"],
  chk:v=>v[0]>0&&v[2]===-1&&v[0]+v[1]*v[2]===0,
  why:v=>v.some(isNaN)?"Впиши числа в усі три віконця.":(v[2]!==-1?"Гравець втрачає одне життя за коло: яким має бути крок?":(v[0]<=0?"На старті має бути хоча б одне життя.":"Перевір: "+v[0]+" + "+v[1]+" × ("+v[2]+") = "+(v[0]+v[1]*v[2])+", а має бути 0."))}],
rubric:{title:"Моя місія: самооцінка",crit:[
 "На старті лічильник отримує правильне початкове значення (блок «задати»).",
 "У циклі змінна змінюється на потрібний крок: плюс, коли додаємо, мінус, коли витрачаємо.",
 "Перед запуском я передбачив значення і перевірив його на моніторі змінної.",
 "З назв моїх змінних зрозуміло, що вони рахують."]},
'''
rep('\nmission:{tab:"Майстерня лічильників"', DATA + 'mission:{tab:"Майстерня лічильників"')

# ---------- 4. Рушій ----------
rep('Застряг? Натисни «💡 Слова-підказки».',
    'Застряг? Після спроби відкривай 🪜 драбинку підказок, по одній сходинці. Готової відповіді вона не дає.')

# вкладка «Результат»: вихідний квиток і рубрика перед оцінкою
rep('    el("section",{class:"panel",id:"p-res",hidden:true},\n      el("div",{class:"card"},\n        el("h2",{},"Мій результат"),',
    '    el("section",{class:"panel",id:"p-res",hidden:true},\n      /* PILOT-HL */ L.recall?el("div",{class:"card flat"},el("h2",{},"🧠 Вихідний квиток: пригадай без карток"),el("p",{class:"how"},"Три завдання від легкого до складного. На оцінку не впливають, дають XP. Спершу згадай сам, картки не відкривай."),el("div",{id:"rcList",class:"panel",style:"margin-top:0"})):null,\n      L.rubric?el("div",{class:"card flat",id:"rubCard"}):null,\n      el("div",{class:"card"},\n        el("h2",{},"Мій результат"),')

# buildTask: тип fill, драбинка підказок
rep('  card.append(body);\n  if(ex.hw){',
    '''  else if(ex.type==="fill"){ const ins=ex.parts.map((p,k)=>el("input",{type:"text",inputmode:"numeric",autocomplete:"off","aria-label":p,placeholder:(ex.ph&&ex.ph[k])||"?",class:"fillin"}));
    const vals=()=>ins.map(x=>parseFloat(String(x.value).replace(",",".").replace("−","-")));
    body.append(el("div",{class:"fillbox"},...ex.parts.map((p,k)=>el("label",{class:"fillrow"},el("span",{class:"blk-t"},p),ins[k]))));
    ins.forEach(x=>x.addEventListener("keydown",e=>{ if(e.key==="Enter") btn.click(); })); get=()=>ex.chk(vals()); card._why=()=>ex.why(vals()); }
  card.append(body);
  let hlBox=null; const RN=["Питання-наводка","Правило","Схожий приклад"];
  function drawHL(){ if(!ex.hl||opts.warm) return; if(!hlBox){ hlBox=el("div",{class:"hl"}); card.append(hlBox); } hlBox.innerHTML="";
    hlBox.append(el("div",{class:"hl-h"},"🪜 Драбинка підказок"));
    if(!st.tries&&!st.done&&!(st.h>0)){ hlBox.append(el("p",{class:"hl-note"},"Спершу спробуй сам. Перша сходинка відкриється після першої спроби.")); return; }
    const h=st.h||0;
    ex.hl.forEach((txt,k)=>{ if(k<h){ hlBox.append(el("div",{class:"hl-r open"},el("b",{},(k+1)+" · "+RN[k]),el("span",{html:txt}))); }
      else if(k===h&&!st.done){ const can=st.tries>=k+1; const b=el("button",{class:"hl-r btn-r",type:"button",disabled:!can},can?"Відкрити сходинку "+(k+1)+": "+RN[k]:"🔒 Сходинка "+(k+1)+" відкриється після ще однієї спроби");
        b.addEventListener("click",()=>{ st.h=(st.h||0)+1; drawHL(); const o=hlBox.querySelector(".hl-r.open:last-of-type"); fb.className="fb info"; fb.textContent="Що тобі підказала ця сходинка? Подумай і спробуй ще раз."; if(o) o.focus&&o.scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"}); });
        hlBox.append(b); } });
    if(h) hlBox.append(el("p",{class:"hl-note"},"Відкрито сходинок: "+h+" з 3. Підказки не знижують бали.")); }
  if(ex.hw&&!ex.hl){''')
rep('else { st.tries++; try{if(!opts.warm){',
    'else { st.tries++; try{if(!opts.warm&&!opts.recall){')
rep('fb.className="fb bad"; fb.textContent="Ще не так. Спробуй ще раз!"+(st.tries>=2&&ex.hw?" Натисни «💡 Слова-підказки».":""); showSteps(); skipIf(); } });',
    'fb.className="fb bad"; fb.textContent="Ще не так. "+(card._why?card._why():"Спробуй ще раз!")+(ex.hl&&!opts.warm?" Можна відкрити наступну сходинку 🪜.":(st.tries>=2&&ex.hw?" Натисни «💡 Слова-підказки».":"")); drawHL(); showSteps(); skipIf(); } });')
rep('function showSteps(){ if(!ex.steps||card.querySelector(".steps")',
    'function showSteps(){ if(!ex.steps||(ex.hl&&!opts.warm)||card.querySelector(".steps")')
rep('if(opts.msg&&!st.done){ fb.className="fb bad"; fb.textContent=opts.msg+(st.tries>=2&&ex.hw?" Натисни «💡 Слова-підказки».":""); }',
    'if(opts.msg&&!st.done){ fb.className="fb bad"; fb.textContent=opts.msg+(ex.hl?" Відкриті сходинки 🪜 лишаються.":(st.tries>=2&&ex.hw?" Натисни «💡 Слова-підказки».":"")); }\n  drawHL();')
# drawHL має стояти після кнопки й fb: переносимо hlBox під fb
rep('  card.append(el("div",{class:"actions"},btn),fb);',
    '  card.append(el("div",{class:"actions"},btn),fb); if(hlBox) card.append(hlBox);')
# кнопка «Перевірити» у recall — без пропуску
rep('function skipIf(){ if(st.done||st.tries<2',
    'function skipIf(){ if(opts.recall||st.done||st.tries<2')

# рендер квитка й рубрики
rep('function renderEx(){',
    '''const LVR={1:"🟢 Пригадай",2:"🟡 Застосуй",3:"🔴 Збудуй"};
function renderRecall(){ const box=$("#rcList"); if(!box||!L.recall) return; S.rc=S.rc||{}; box.innerHTML=""; L.recall.forEach((ex,i)=>{ const st=S.rc[i]||(S.rc[i]={tries:0,done:false,pts:0}); box.append(buildTask(Object.assign({},ex,{lv:null}),st,hud,{label:LVR[ex.lv]||("Пригадай "+(i+1)),seed:300+i,warm:true,recall:true})); }); }
function renderRubric(){ const c=$("#rubCard"); if(!c||!L.rubric) return; const R=L.rubric, ch=S.rub||(S.rub={}), C3=[["w","🔧 Ще доробляю"],["y","✅ Є"],["p","🚀 Понад"]];
  const sum=el("p",{class:"rub-sum","aria-live":"polite"}); const note=el("textarea",{rows:"2",maxlength:"200",placeholder:"Мій наступний крок або що я зробив понад норму (одне речення)","aria-label":"Мій наступний крок"});
  const upd=()=>{ const v=Object.values(ch), n=k=>v.filter(x=>x===k).length; sum.textContent=v.length<R.crit.length?"Оціни всі "+R.crit.length+" пункти: обрано "+v.length+".":"✅ Є: "+(n("y")+n("p"))+" з "+R.crit.length+(n("p")?" · 🚀 понад: "+n("p"):"")+(n("w")?" · 🔧 доробити: "+n("w"):"")+(n("w")&&!note.value.trim()?". Запиши нижче свій наступний крок.":""); };
  c.innerHTML=""; c.append(el("h2",{},"📋 "+R.title),el("p",{class:"how"},"Пройдися по кожному пункту чесно: це для тебе, на оцінку не впливає."));
  R.crit.forEach((t,i)=>{ const row=el("div",{class:"rub-row"},el("p",{class:"rub-t"},t)); const cs=el("div",{class:"chips",role:"group","aria-label":"Пункт "+(i+1)});
    C3.forEach(([k,lab])=>{ const b=el("button",{class:"chip",type:"button","aria-pressed":String(ch[i]===k)},lab); b.addEventListener("click",()=>{ ch[i]=k; cs.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",String(x===b))); upd(); }); cs.append(b); });
    row.append(cs); c.append(row); });
  note.addEventListener("input",upd); c.append(note,sum); upd(); }
function renderEx(){''')
rep('renderWarm(); renderEx(); renderCards(); showTab("warm"); hud();',
    'renderWarm(); renderEx(); renderCards(); renderRecall(); renderRubric(); showTab("warm"); hud();')
# у результаті: скільки сходинок відкрито
rep('  if(r.tooFast) rp.append(el("div",{class:"warnline"},"⚠ занадто швидко"));',
    '  if(r.tooFast) rp.append(el("div",{class:"warnline"},"⚠ занадто швидко"));\n  { const used=L.ex.map((e,i)=>S.ex[i]&&S.ex[i].h?"В"+(i+1)+" ("+S.ex[i].h+")":null).filter(Boolean); rp.append(el("div",{class:"hl-res"},used.length?"🪜 Підказки: "+used.join(", ")+". Наступного разу спробуй ці вправи без них.":"🪜 Жодної підказки, усе сам!")); }')

# ---------- 5. Стилі: читабельні шрифти, драбинка, квиток, рубрика ----------
CSS = '''
/* PILOT-HL */
.lvl,.pill,.stat small{font-size:14px}.eyebrow{font-size:13px}
.hl{border:2px dashed var(--class);border-radius:12px;padding:10px 12px;display:grid;gap:8px;background:var(--surface)}
.hl-h{font-weight:800;color:var(--ink);font-size:16px}
.hl-note{margin:0;color:var(--ink);font-size:15px;opacity:.85}
.hl-r{display:grid;gap:2px;border-radius:10px;padding:8px 12px;font-size:16px;line-height:1.45;color:var(--ink);text-align:left}
.hl-r.open{background:var(--surface-2);border-left:4px solid var(--class)}
.hl-r.open b{font-size:14px;color:var(--ink)}
.btn-r{font:inherit;font-weight:700;font-size:15px;border:2px solid var(--class);background:transparent;cursor:pointer}
.btn-r:disabled{border-color:var(--line);cursor:default;opacity:1;color:var(--ink)}
.hl-res{margin-top:6px;font-size:16px;font-weight:700;color:var(--ink)}
.fillbox{display:grid;gap:8px}.fillrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--surface-2);border-left:4px solid #ff8c1a;border-radius:10px;padding:8px 10px;font-weight:700;color:var(--ink)}
.fillin{width:90px!important;max-width:90px;font:inherit;font-weight:800;text-align:center}
.rub-row{display:grid;gap:6px;padding:10px 0;border-top:1px solid var(--line)}
.rub-t{margin:0;font-size:16px;font-weight:600;color:var(--ink)}
.rub-sum{margin:0;font-size:17px;font-weight:800;color:var(--ink)}
#rubCard textarea{font:inherit;font-size:16px;border:2px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--surface-2);color:var(--ink);width:100%;box-sizing:border-box}
'''
rep('</style></head><body><div id="app"></div>', CSS + '</style></head><body><div id="app"></div>')
open(P, "w", encoding="utf8").write(t)
print("ok")
