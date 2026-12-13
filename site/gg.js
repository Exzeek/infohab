/* Ігрові механіки «Інфо-хаб» (перша хвиля, тест).
   Ідеї механік — з бази GameGene; код, тексти й малюнки — власні.
   GG.hist      — розподіл класу замість рейтингу (без імен);
   GG.deduce    — пакетна перевірка здогадок: «3 з 5 правильні», без підказки, які саме;
   GG.respawn   — Бульбик повертає до чекпоінта з підказкою, прогрес зберігається;
   GG.telegraph — табличка «що зараз зробить бос»;
   GG.glossary  — словник-підказки з термінами всередині підказок;
   GG.solutions — облік різних розв'язків одного завдання;
   GG.vote      — таємне голосування на живому уроці (учнівський бік).
   Правила: XP не знімаємо, таймерів у задачах на думання нема, звук вимкнено, зважаємо на reduced-motion. */
(function(){
if(window.GG)return;
var RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
var BUB='<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#3d2b1f" d="M9 13c2-8 20-8 22 0z"/><rect fill="#3d2b1f" x="6" y="12" width="28" height="3" rx="1.5"/><circle cx="20" cy="17" r="6" fill="#222"/><circle cx="17.5" cy="16.5" r="1.6" fill="#fff"/><circle cx="22.5" cy="16.5" r="1.6" fill="#fff"/><ellipse cx="20" cy="28" rx="11" ry="10" fill="#e03131"/><path d="M20 19v19" stroke="#222" stroke-width="1.6"/><circle cx="15" cy="25" r="2.2" fill="#222"/><circle cx="25" cy="25" r="2.2" fill="#222"/><circle cx="15.5" cy="32" r="1.8" fill="#222"/><circle cx="24.5" cy="32" r="1.8" fill="#222"/></svg>';
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
/* готові іконки: game-icons.net (CC BY 3.0, Lorc і Delapouite) — фарбуються під тему; Fluent Emoji (MIT, Microsoft). Автори: /avtory-hrafiky/ */
function ic(n,t){return'<span class="gg-ic" aria-hidden="true" style="--u:url(/site/img/gi/'+n+'.svg)'+(t?";"+t:"")+'"></span>'}
function fl(n,sz){return'<img class="gg-fl" src="/site/img/fluent/'+n+'.svg" alt="" width="'+(sz||28)+'" height="'+(sz||28)+'" loading="lazy" decoding="async">'}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}

/* ---------- стилі (світла й темна тема, 400px без горизонтальної прокрутки) ---------- */
function css(){if(document.getElementById("ggCss"))return;var s=document.createElement("style");s.id="ggCss";s.textContent=
".gg{--g-bg:#fff;--g-ink:#1c1d2b;--g-mut:#5a5d72;--g-line:#e2e3ee;--g-acc:#5b3cc4;--g-ok:#15803d;--g-okb:#e6f7ec;--g-bad:#b91c1c;--g-badb:#fdecec;--g-warn:#8a5a00;--g-warnb:#fff4d6;"+
"font:16px/1.45 Nunito,system-ui,sans-serif;color:var(--g-ink);box-sizing:border-box}"+
"@media (prefers-color-scheme:dark){.gg{--g-bg:#1c1d29;--g-ink:#ececf4;--g-mut:#b3b6c9;--g-line:#343648;--g-acc:#b3a0ff;--g-ok:#5ee08a;--g-okb:#123321;--g-bad:#ff8a8a;--g-badb:#3a1618;--g-warn:#ffd27a;--g-warnb:#352a10}}"+
".gg *{box-sizing:border-box}.gg h3,.gg h4{font-family:Unbounded,Nunito,system-ui,sans-serif;margin:0 0 8px;line-height:1.25}"+
".gg-card{background:var(--g-bg);border:1px solid var(--g-line);border-radius:18px;padding:14px;max-width:100%}"+
".gg-btn{font:800 15px Nunito,system-ui,sans-serif;border-radius:12px;border:1px solid var(--g-line);background:var(--g-bg);color:var(--g-ink);padding:9px 14px;cursor:pointer;min-height:42px}"+
".gg-btn.pr{background:var(--g-acc);border-color:var(--g-acc);color:#fff}@media (prefers-color-scheme:dark){.gg-btn.pr{color:#14102b}}"+
".gg-btn:focus-visible,.gg-term:focus-visible{outline:3px solid var(--g-acc);outline-offset:2px}"+
".gg-res{margin-top:10px;padding:10px 12px;border-radius:12px;font-weight:700}.gg-res.ok{background:var(--g-okb);color:var(--g-ok)}.gg-res.bad{background:var(--g-warnb);color:var(--g-warn)}"+
".gg-res span{display:block;font-weight:600;color:var(--g-ink);margin-top:2px}"+
/* гістограма */
".gg-hist{display:grid;gap:6px}.gg-hrow{display:grid;grid-template-columns:minmax(70px,30%) 1fr 34px;gap:8px;align-items:center;font-size:14.5px}"+
".gg-hbar{height:22px;border-radius:7px;background:var(--g-line);overflow:hidden}.gg-hbar i{display:block;height:100%;border-radius:7px;background:var(--g-acc);transition:width .5s}"+
".gg-hrow.me .gg-hbar i{background:#f59f00}.gg-hrow b{text-align:right;font-variant-numeric:tabular-nums}.gg-hcap{color:var(--g-mut);font-size:14px;margin-top:6px}"+
/* здогадки */
".gg-ded,.gg-ov .gg-card.gg-ded{text-align:left}.gg-ded .slot{display:grid;grid-template-columns:1fr;gap:4px;margin:8px 0}.gg-ded label{font-weight:700}"+
".gg-ded select{font:600 15px Nunito,system-ui,sans-serif;padding:8px;border-radius:10px;border:2px solid var(--g-line);background:var(--g-bg);color:var(--g-ink);width:100%;max-width:100%}"+
".gg-ded select.ok{border-color:var(--g-ok)}.gg-ded .dots{display:flex;gap:6px;margin-top:8px}.gg-ded .dots i{width:16px;height:16px;border-radius:50%;background:var(--g-line)}.gg-ded .dots i.on{background:var(--g-ok)}"+
/* бульбик */
".gg-ov{position:fixed;inset:0;z-index:100001;background:#0009;display:grid;place-items:center;padding:12px}"+
".gg-ov .gg-card{width:min(440px,100%);box-shadow:0 18px 50px #0007;text-align:center}.gg-bub{width:84px;height:84px;margin:0 auto 4px}"+
".gg-bub svg{width:100%;height:100%}.gg-ov .gg-card.anim .gg-bub{animation:ggHop .9s ease-out}@keyframes ggHop{0%{transform:translateY(-40px) scale(.6);opacity:0}60%{transform:translateY(4px)}100%{transform:none;opacity:1}}"+
".gg-hint{background:var(--g-warnb);color:var(--g-ink);border-radius:12px;padding:10px;text-align:left;margin:10px 0}.gg-keep{color:var(--g-ok);font-weight:800;font-size:14.5px}"+
/* бос */
".gg-tel{display:flex;gap:10px;align-items:flex-start;background:#2b1d4a;color:#fff;border:2px solid #ffd43b;border-radius:14px;padding:10px 12px;font:600 15px/1.35 Nunito,system-ui,sans-serif;max-width:100%}"+
".gg-tel b{color:#ffd43b;display:block;font-weight:900}.gg-tel .ic{font-size:26px;line-height:1}"+
/* словник */
".gg-term{border-bottom:2px dotted currentColor;cursor:help;background:none;border-top:0;border-left:0;border-right:0;padding:0;font:inherit;color:inherit;text-align:inherit}"+
".gg-tip{position:absolute;z-index:100000;width:min(320px,calc(100vw - 16px));text-align:left;box-shadow:0 10px 30px #0004}.gg-tip .gg-card{padding:12px}"+
".gg-tip h4{font-size:15px;margin:0 0 4px;color:var(--g-acc)}.gg-tip p{margin:0;font-size:15px}.gg-tip .x{float:right;border:0;background:none;color:var(--g-mut);font-size:18px;cursor:pointer;min-width:32px;min-height:32px}"+
".gg-tip .bc{font-size:12.5px;color:var(--g-mut);margin-bottom:4px}"+
/* голосування */
".gg-vote .opts{display:grid;gap:8px;margin-top:10px}.gg-vote .opts .gg-btn{text-align:left}.gg-vote .opts .gg-btn.sel{outline:3px solid var(--g-acc)}"+
".gg-chip{display:inline-flex;align-items:center;gap:6px;border:2px dashed var(--g-acc);color:var(--g-acc);background:transparent;border-radius:99px;padding:6px 12px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer}"+
".gg-chip[aria-pressed=true]{border-style:solid;background:var(--g-acc);color:#fff}@media (prefers-color-scheme:dark){.gg-chip[aria-pressed=true]{color:#14102b}}"+
".gg-ic{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em;margin-right:6px;background:var(--g-acc);-webkit-mask:var(--u) center/contain no-repeat;mask:var(--u) center/contain no-repeat}.gg-fl{vertical-align:middle}"+
"@media (prefers-reduced-motion:reduce){.gg *{animation:none!important;transition:none!important}}";
document.head.appendChild(s)}

/* ---------- 1. Розподіл класу (замість рейтингу) ----------
   hist(box,{bins:[["0–20%",n],…], cap:"…", me:index, title:"…"}) */
function hist(box,o){css();o=o||{};var B=o.bins||[],mx=Math.max.apply(null,B.map(function(b){return b[1]}).concat([1])),tot=B.reduce(function(s,b){return s+b[1]},0);
  box.classList.add("gg");
  box.innerHTML=(o.title?"<h4>"+ic("histogram")+esc(o.title)+"</h4>":"")+'<div class="gg-hist" role="img" aria-label="'+esc((o.title||"Розподіл")+": "+B.map(function(b){return b[0]+" — "+b[1]}).join(", "))+'">'+
   B.map(function(b,i){return'<div class="gg-hrow'+(o.me===i?" me":"")+'"><span>'+esc(b[0])+(o.me===i?" ← ти":"")+'</span><div class="gg-hbar"><i style="width:'+Math.round(100*b[1]/mx)+'%"></i></div><b>'+b[1]+"</b></div>"}).join("")+"</div>"+
   (o.cap?'<div class="gg-hcap">'+esc(o.cap)+"</div>":"")+(tot?"":'<div class="gg-hcap">Ще немає даних.</div>');
  return box}
/* розкласти числа 0..1 у 5 кошиків */
function bins5(vals){var L=["0–20%","21–40%","41–60%","61–80%","81–100%"],C=[0,0,0,0,0];vals.forEach(function(v){v=Math.max(0,Math.min(1,+v||0));C[v<=0?0:Math.min(4,Math.ceil(v*5)-1)]++});return L.map(function(l,i){return[l,C[i]]})}

/* ---------- 2. Пакетна перевірка здогадок ----------
   deduce(box,{title, story, slots:[{q:"Хто…?", opts:[…], a:"…"}], done(fn), why:"…"}) */
function deduce(box,o){css();box.classList.add("gg","gg-ded","gg-card");var tries=0,S=o.slots;
  box.innerHTML=(o.title?"<h3>"+ic("sherlock-holmes")+esc(o.title)+"</h3>":"")+(o.story?"<p>"+esc(o.story)+"</p>":"")+
   S.map(function(s,i){return'<div class="slot"><label for="ggd'+i+'">'+esc(s.q)+'</label><select id="ggd'+i+'"><option value="">— обери —</option>'+s.opts.map(function(x){return"<option>"+esc(x)+"</option>"}).join("")+"</select></div>"}).join("")+
   '<button type="button" class="gg-btn pr">🔎 Перевірити всі здогадки разом</button><div class="dots" aria-hidden="true">'+S.map(function(){return"<i></i>"}).join("")+'</div><div class="gg-out" aria-live="polite"></div>';
  var sels=[].slice.call(box.querySelectorAll("select")),out=box.querySelector(".gg-out"),dots=[].slice.call(box.querySelectorAll(".dots i"));
  sels.forEach(function(x){x.onchange=function(){x.classList.remove("ok")}});
  box.querySelector("button").onclick=function(){
    if(sels.some(function(x){return!x.value})){out.innerHTML='<div class="gg-res bad">Заповни всі '+S.length+' здогадки — перевіряємо лише разом.<span>Так ти думаєш про всю картину, а не вгадуєш по одній.</span></div>';return}
    tries++;var ok=sels.map(function(x,i){return x.value===S[i].a}),n=ok.filter(Boolean).length;
    dots.forEach(function(d,i){d.className=i<n?"on":""});
    if(n===S.length){sels.forEach(function(x){x.classList.add("ok");x.disabled=true});out.innerHTML='<div class="gg-res ok">✅ Усі '+n+" здогадки правильні!<span>"+esc(o.why||"Ти зібрав докази в одну картину.")+"</span></div>";o.done&&o.done({tries:tries});return}
    /* помилка стає підказкою: після 2-ї спроби показуємо, які саме вже правильні */
    if(tries>=2)sels.forEach(function(x,i){if(ok[i]){x.classList.add("ok")}});
    out.innerHTML='<div class="gg-res bad">🤔 Правильних: '+n+" з "+S.length+".<span>"+(tries>=2?"Зелена рамка — те, що вже правильно. Зміни решту.":"Не кажу, які саме, — перевір докази ще раз і зміни одну-дві здогадки.")+(tries>=3&&o.hint?" 💡 "+esc(o.hint):"")+"</span></div>"};
  /* результат не ховається під плаваючою кнопкою внизу екрана */
  box.querySelector("button").addEventListener("click",function(){setTimeout(function(){var r=out.firstChild;if(r&&r.scrollIntoView)r.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},30)});
  return box}

/* ---------- 3. Бульбик: повернення до чекпоінта ----------
   respawn({title, where, hint, keep, go:"Продовжити", onGo}) */
function respawn(o){css();var ov=el("div","gg gg-ov");ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
  ov.innerHTML='<div class="gg-card'+(RM?"":" anim")+'"><div class="gg-bub" style="position:relative">'+BUB+'<span style="position:absolute;right:-14px;bottom:-4px">'+fl("hammer-and-wrench",34)+'</span></div><h3>'+esc(o.title||"Не біда! Бульбик поруч")+"</h3><p>"+esc(o.where||"Повертаю тебе до останнього чекпоінта.")+"</p>"+
   (o.hint?'<div class="gg-hint" style="display:flex;gap:8px;align-items:flex-start">'+fl("light-bulb",26)+"<span>"+esc(o.hint)+"</span></div>":"")+'<p class="gg-keep">'+ic("flying-flag","background:var(--g-ok)")+esc(o.keep||"Усе, що ти вже зробив, збережено. XP не знімаю.")+'</p><button type="button" class="gg-btn pr">'+esc(o.go||"▶ Продовжити з чекпоінта")+"</button></div>";
  document.body.appendChild(ov);var b=ov.querySelector("button");setTimeout(function(){b.focus()},60);
  b.onclick=function(){ov.remove();o.onGo&&o.onGo()};return ov}

/* ---------- 4. Телеграф боса ----------
   telegraph(box,{ic:"🕵️", t:"Наступний хід", d:"…"}) */
function telegraph(box,o){css();box.classList.add("gg");box.innerHTML='<div class="gg-tel" role="status"><span class="ic" aria-hidden="true">'+esc(o.ic||"⚡")+'</span><div><b>'+esc(o.t||"Бос готує хід")+"</b>"+esc(o.d||"")+"</div></div>";return box}

/* ---------- 5. Облік різних розв'язків ---------- */
function solutions(key,sig){var A=ls("gg-sol-"+key)||[];var isNew=A.indexOf(sig)<0;if(isNew){A.push(sig);ls("gg-sol-"+key,A.slice(-20))}return{n:A.length,isNew:isNew}}

/* ---------- 6. Словник ---------- */
var G={
 "алгоритм":["алгоритм[а-яіїєґ']*","Точна послідовність кроків, яка веде до результату. Якщо записати його мовою, зрозумілою комп'ютеру, вийде програма."],
 "програма":["програм[аиуоіою][а-яіїєґ']*","Алгоритм, записаний мовою програмування, щоб його виконав комп'ютер або виконавець."],
 "виконавець":["виконав[ецяиюцемі][а-яіїєґ']*","Той, хто виконує команди алгоритму: людина, робот, ровер чи комп'ютер. У нього є система команд."],
 "система команд":["систем[аиуою] команд","Набір команд, які виконавець розуміє. Команди поза цим набором він не виконає."],
 "цикл":["цикл[а-яіїєґ']*","Повторення команд кілька разів. Буває з лічильником («повтори 4 рази») і з умовою («поки шлях вільний»)."],
 "умова":["умов[аиуоіою][а-яіїєґ']*","Питання, на яке можна відповісти «так» або «ні». Від відповіді залежить, яку гілку алгоритму виконати."],
 "розгалуження":["розгалуженн[яюі][а-яіїєґ']*","Місце в алгоритмі, де виконавець перевіряє умову й обирає одну з гілок."],
 "змінна":["змінн[аиуоіою][а-яіїєґ']*","Іменована «коробочка» в пам'яті програми. У ній зберігається значення, яке можна змінювати."],
 "налагодження":["налагоджен[а-яіїєґ']*","Пошук і виправлення помилок у програмі: запускаєш, дивишся, де пішло не так, змінюєш один крок."],
 "файл":["файл[а-яіїєґ']*","Іменована частина даних на диску: текст, малюнок, програма. Має ім'я і розширення."],
 "розширення":["розширенн[яюі][а-яіїєґ']*","Частина імені файлу після крапки, наприклад .docx чи .png. Підказує, яка програма відкриє файл."],
 "папка":["пап[кц][аиуоіою][а-яіїєґ']*","Місце, де зберігаються файли та інші папки. Допомагає впорядкувати дані."],
 "браузер":["браузер[а-яіїєґ']*","Програма для перегляду вебсторінок: вона завантажує сторінку за адресою й показує її."],
 "URL":["URL|url-адрес[аиуою]","Адреса сторінки в Інтернеті. Перед першою «/» стоїть домен — за ним видно, чий це сайт."],
 "домен":["домен[а-яіїєґ']*","Ім'я сайту в адресі, наприклад urokinfo.com.ua. Шахраї підробляють його, змінивши одну літеру."],
 "фішинг":["фішинг[а-яіїєґ']*","Шахрайство, коли лист чи сайт маскується під справжній, щоб виманити пароль або код."],
 "пароль":["парол[ьяюіем][а-яіїєґ']*","Секретне слово для входу в обліковий запис. Надійний пароль довгий і ніде не повторюється."],
 "двофакторна автентифікація":["двофакторн[а-яіїєґ']* автентифікаці[а-яіїєґ']*","Вхід у два кроки: пароль плюс код з телефона. Навіть знаючи пароль, зловмисник не увійде."],
 "персональні дані":["персональн[а-яіїєґ']* дан[а-яіїєґ']*","Відомості, за якими можна впізнати людину: ім'я, адреса, телефон, фото, номер школи."],
 "Інтернет":["Інтернет[а-яіїєґ']*","Всесвітня мережа комп'ютерних мереж. Через неї передаються сторінки, листи й відео."],
 "мережа":["мереж[аіуею][а-яіїєґ']*","Кілька пристроїв, з'єднаних між собою, щоб обмінюватися даними."],
 "сервер":["сервер[а-яіїєґ']*","Комп'ютер, який зберігає сайти чи файли й надсилає їх іншим пристроям у мережі."],
 "пікселі":["піксел[ьіяюем][а-яіїєґ']*","Найменші цятки, з яких складається растровий малюнок на екрані."],
 "растрове зображення":["растров[а-яіїєґ']* зображенн[а-яіїєґ']*","Малюнок із пікселів. Якщо дуже збільшити — стане «квадратиками»."],
 "векторне зображення":["векторн[а-яіїєґ']* зображенн[а-яіїєґ']*","Малюнок із фігур і ліній, описаних формулами. Збільшується без втрати якості."],
 "презентація":["презентаці[а-яіїєґ']*","Набір слайдів, які супроводжують виступ: малюнки, короткі тези, схеми."],
 "слайд":["слайд[а-яіїєґ']*","Одна «сторінка» презентації."],
 "таблиця":["таблиц[а-яіїєґ']*","Дані, впорядковані в рядки й стовпці. На їх перетині — клітинки."],
 "клітинка":["клітин[кц][а-яіїєґ']*","Перетин рядка й стовпця таблиці. Має адресу, наприклад B3."],
 "формула":["формул[аиуоіою][а-яіїєґ']*","Вираз у клітинці, що починається зі знака «=» і рахує значення з інших клітинок."],
 "процесор":["процесор[а-яіїєґ']*","«Мозок» комп'ютера: виконує команди програм, дуже швидко одну за одною."],
 "оперативна пам'ять":["оперативн[а-яіїєґ']* пам'ят[ьі]","Швидка пам'ять, у якій тримаються відкриті програми й файли, поки комп'ютер увімкнено."],
 "штучний інтелект":["штучн[а-яіїєґ']* інтелект[а-яіїєґ']*","Програми, які навчаються на прикладах і вміють розпізнавати, складати текст чи малюнки. Можуть помилятися — перевіряй."],
 "діпфейк":["діпфейк[а-яіїєґ']*","Підроблене відео чи голос, створене штучним інтелектом так, ніби це справжня людина."],
 "кібербулінг":["кібербулінг[а-яіїєґ']*","Цькування в Інтернеті: образи, погрози, глузування в чатах чи коментарях."]
};
var tip=null;
function closeTip(){if(tip){tip.remove();tip=null}}
function linkify(text,skip){/* терміни всередині підказки теж клікабельні */var out=esc(text);
  Object.keys(G).forEach(function(k){if(k===skip)return;var re=new RegExp("(^|[^а-яіїєґa-z'])("+G[k][0]+")","i");
    out=out.replace(re,function(m,a,b){return a+'<button type="button" class="gg-term" data-gg="'+esc(k)+'">'+b+"</button>"})});return out}
function openTip(btn,trail){css();var k=btn.getAttribute("data-gg"),g=G[k];if(!g)return;trail=(trail||[]).concat([k]);closeTip();
  tip=el("div","gg gg-tip");tip.setAttribute("role","dialog");tip.setAttribute("aria-label","Словник: "+k);
  tip.innerHTML='<div class="gg-card"><button type="button" class="x" aria-label="Закрити">✕</button>'+(trail.length>1?'<div class="bc">📖 '+trail.map(esc).join(" → ")+"</div>":"")+"<h4>📖 "+esc(k)+"</h4><p>"+linkify(g[1],k)+"</p></div>";
  document.body.appendChild(tip);var r=btn.getBoundingClientRect(),w=tip.offsetWidth,x=Math.max(8,Math.min(innerWidth-w-8,r.left+scrollX)),y=r.bottom+scrollY+6;tip.style.left=x+"px";tip.style.top=y+"px";
  tip.querySelector(".x").onclick=function(){closeTip();btn.focus()};
  [].forEach.call(tip.querySelectorAll(".gg-term"),function(b){b.onclick=function(e){e.stopPropagation();openTip(b,trail)}});
  var x0=tip.querySelector(".x");setTimeout(function(){x0.focus()},30)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".gg-term");if(b&&!(tip&&tip.contains(b))){e.preventDefault();openTip(b);return}if(tip&&!tip.contains(e.target))closeTip()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeTip()});
/* позначити перше входження кожного терміна в тексті уроку */
/* велика літера посеред речення — це ім'я (напр. «Слайдоїд»), а не термін */
function capOk(t,i,s){var c=s.charAt(0);if(c===c.toLowerCase())return true;var pre=t.slice(0,i).replace(/[\s«"„(]+$/,"");return !pre||/[.!?…:]$/.test(pre)}
function glossary(root){css();root=root||document.getElementById("app")||document.querySelector("#mission,main article,main")||null;if(!root||root.__gg)return;root.__gg=1;
  var used={},nodes=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p||!n.nodeValue.trim())return 2;
    /* питання, варіанти відповідей і картки-визначення не чіпаємо: підказка не має видавати відповідь */
    if(p.closest("a,button,code,pre,input,textarea,select,label,h1,h2,h3,h4,script,style,svg,.gg,[contenteditable],.k-top,nav,footer,.q,.qhead,.opts,.flash,.fc,.match,.seq,.bins,.chips,.ticket,table.err,#rankBody,#warmList .card:not(.flat),#exList .card:not(.flat),form,[role=radiogroup],[role=listbox]"))return 2;
    return p.closest(".story,.how,.why,.theory,.card.flat,article,figcaption")&&p.closest("p,li,dd,figcaption,blockquote,.story,.why-topic,.why-steps")?1:2}});
  while(w.nextNode())nodes.push(w.currentNode);
  var keys=Object.keys(G);
  while(nodes.length){var n=nodes.shift(),t=n.nodeValue,hit=null;
    keys.forEach(function(k){if(used[k])return;var re=new RegExp("(^|[^а-яіїєґa-zА-ЯІЇЄҐ'])("+G[k][0]+")(?![а-яіїєґ])","gi"),m;
      while((m=re.exec(t))){var i=m.index+m[1].length;if(capOk(t,i,m[2])){if(!hit||i<hit.i)hit={k:k,i:i,s:m[2]};break}}});
    if(!hit)continue;used[hit.k]=1;var b=document.createElement("button");b.type="button";b.className="gg-term";b.setAttribute("data-gg",hit.k);b.title="Що таке «"+hit.k+"»?";b.textContent=hit.s;
    var after=n.splitText(hit.i);after.nodeValue=after.nodeValue.slice(hit.s.length);n.parentNode.insertBefore(b,after);if(after.nodeValue.trim())nodes.unshift(after)}
  return Object.keys(used).length}

/* ---------- 7. Таємне голосування (учень) ----------
   Учитель на /pult/ відкриває meta.vote={id,q,o:[…],open:1,rv:0}. Учень голосує, відповідь бачить лише після «Відкрити всім». */
var VT=null,VID="";
function voteLoop(){var L=window.LIVE&&LIVE.me&&LIVE.me();if(!L||/^\/(pult|klas)\//.test(location.pathname))return;
  if(document.hidden)return;
  LIVE.api("s/"+L.code+"/meta/vote").then(function(v){if(!v||!v.id){if(VT){VT.remove();VT=null}return}showVote(L,v)}).catch(function(){})}
function showVote(L,v){css();var mine=ls("gg-vote-"+v.id);
  if(VT&&VT.dataset.id===v.id&&VT.dataset.rv===String(!!v.rv)&&VT.dataset.on===String(!!v.open))return;
  if(VT)VT.remove();VT=el("div","gg gg-ov gg-vote");VT.dataset.id=v.id;VT.dataset.rv=String(!!v.rv);VT.dataset.on=String(!!v.open);
  var O=v.o||[],AB="АБВГ";
  if(v.rv){var tot=0,C=O.map(function(_,i){var c=+((v.res||{})[i]||0);tot+=c;return c});
    VT.innerHTML='<div class="gg-card" style="text-align:left"><h3>📊 Відповіді класу</h3><p>'+esc(v.q)+'</p><div class="gg-hb"></div>'+(v.a!=null&&v.a!==""?'<div class="gg-res ok">Правильна відповідь: '+AB[+v.a]+") "+esc(O[+v.a])+"</div>":"")+'<button type="button" class="gg-btn pr" style="margin-top:10px">Зрозуміло</button></div>';
    hist(VT.querySelector(".gg-hb"),{bins:O.map(function(x,i){return[AB[i]+") "+x,C[i]]}),me:mine==null?undefined:+mine,cap:"Проголосували: "+tot+". Імен ніхто не бачить."});
  } else if(v.open&&mine==null){
    VT.innerHTML='<div class="gg-card" style="text-align:left"><h3>'+ic("crystal-ball")+'Таємне голосування</h3><p>'+esc(v.q)+'</p><div class="opts">'+O.map(function(x,i){return'<button type="button" class="gg-btn" data-i="'+i+'">'+AB[i]+") "+esc(x)+"</button>"}).join("")+'</div><p style="font-size:14px;margin:10px 0 0">Ніхто не бачить, що ти обрав. Відповіді класу відкриються всім разом.</p></div>';
  } else {VT.innerHTML='<div class="gg-card"><div class="gg-bub">'+BUB+'</div><h3>Голос прийнято 🤫</h3><p>Чекаємо решту класу. Учитель відкриє відповіді для всіх разом.</p><button type="button" class="gg-btn">Сховати</button></div>'}
  document.body.appendChild(VT);
  VT.onclick=function(e){var b=e.target.closest("button");if(!b)return;
    if(b.dataset.i!=null){var i=+b.dataset.i;ls("gg-vote-"+v.id,i);LIVE.token().then(function(a){return LIVE.api("s/"+L.code+"/st/"+a.uid,"PATCH",{vt:{id:v.id,a:i}})}).catch(function(){});VT.dataset.on="";showVote(L,v);return}
    VT.remove();VT=null;VT={remove:function(){},dataset:{id:v.id,rv:String(!!v.rv),on:String(!!v.open)}}}}
function vote(){if(window.__ggVote)return;window.__ggVote=1;setInterval(voteLoop,7000);setTimeout(voteLoop,1500)}


/* ---------- 8. Перевірка документа за списком ----------
   checkdoc({title, intro, docs:[{kind:"mail"|"site", from, addr, subj, body, link:[видно,справжнє], att, rules:[["Правило", порушено?, "чому"]] , bad:bool, why}], done})
   Учень звіряє документ зі списком правил, позначає порушення й виносить вердикт. Помилка стає підказкою, XP не знімаємо. */
function checkdoc(o){css();var i=0,score=0,ov=el("div","gg gg-ov");ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");document.body.appendChild(ov);
  function doc(d){var lk=d.link?'<p style="margin:6px 0">🔗 <u>'+esc(d.link[0])+"</u></p>":"";
    return'<div style="border:1px solid var(--g-line);border-radius:12px;padding:10px;margin:8px 0;text-align:left;background:color-mix(in srgb,var(--g-bg) 92%,var(--g-acc))">'+
     (d.kind==="site"?'<div style="font:600 13.5px JetBrains Mono,monospace;color:var(--g-mut);word-break:break-all">🌐 '+esc(d.addr)+"</div><b>"+esc(d.subj||"")+"</b>":
      '<div style="font-size:14px;color:var(--g-mut)">Від: <b style="color:var(--g-ink)">'+esc(d.from)+'</b> <span style="font-family:JetBrains Mono,monospace;word-break:break-all">&lt;'+esc(d.addr)+"&gt;</span></div><b>"+esc(d.subj||"")+"</b>")+
     '<p style="margin:6px 0">'+esc(d.body)+"</p>"+lk+(d.att?'<p style="margin:6px 0">📎 '+esc(d.att)+"</p>":"")+"</div>"}
  function show(){var d=o.docs[i];
    ov.innerHTML='<div class="gg-card" style="text-align:left;max-height:92vh;overflow:auto"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><h3 style="margin:0">'+ic("magnifying-glass")+esc(String(o.title||"Перевір за списком").replace(/^🔍\s*/,""))+'</h3><span style="font-weight:800;color:var(--g-mut)">'+(i+1)+" з "+o.docs.length+"</span></div>"+
     (i===0&&o.intro?'<p style="margin:6px 0 0">'+esc(o.intro)+"</p>":"")+doc(d)+
     '<b>📋 Список перевірки — познач, що порушено:</b><div class="gg-rules" style="display:grid;gap:6px;margin:6px 0">'+d.rules.map(function(r,j){return'<label style="display:flex;gap:8px;align-items:flex-start;padding:6px 8px;border:1px solid var(--g-line);border-radius:10px;cursor:pointer"><input type="checkbox" data-j="'+j+'" style="width:20px;height:20px;flex:none;margin-top:2px"><span>'+esc(r[0])+"</span></label>"}).join("")+"</div>"+
     '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="gg-btn" data-v="ok">✅ Справжній</button><button type="button" class="gg-btn" data-v="bad">🛡️ Шахрайський</button><button type="button" class="gg-btn" data-v="close" style="margin-left:auto">Закрити</button></div><div class="gg-out" aria-live="polite"></div></div>';
    var box=ov.querySelector(".gg-card");box.querySelector("[data-v=close]").onclick=function(){ov.remove()};
    [].forEach.call(box.querySelectorAll("[data-v=ok],[data-v=bad]"),function(b){b.onclick=function(){judge(d,b.dataset.v==="bad",box)}});
    setTimeout(function(){var c=box.querySelector("input");c&&c.focus()},50)}
  function judge(d,saysBad,box){var C=[].map.call(box.querySelectorAll(".gg-rules input"),function(x){return x.checked}),miss=[],extra=[];
    d.rules.forEach(function(r,j){if(r[1]&&!C[j])miss.push(r);if(!r[1]&&C[j])extra.push(r)});
    var right=saysBad===!!d.bad,full=right&&!miss.length&&!extra.length;if(full)score++;
    [].forEach.call(box.querySelectorAll(".gg-rules label"),function(lb,j){var r=d.rules[j];lb.style.borderColor=r[1]?"var(--g-bad)":"var(--g-line)";lb.insertAdjacentHTML("beforeend",'<small style="display:block;margin-left:auto;flex:1 0 100%;color:'+(r[1]?"var(--g-bad)":"var(--g-mut)")+'">'+(r[1]?"⚠️ Порушено: ":"✔ Гаразд: ")+esc(r[2])+"</small>");lb.style.flexWrap="wrap";lb.querySelector("input").disabled=true});
    [].forEach.call(box.querySelectorAll("[data-v=ok],[data-v=bad]"),function(b){b.disabled=true});
    box.querySelector(".gg-out").innerHTML='<div class="gg-res '+(right?"ok":"bad")+'">'+(right?(full?"✅ Влучно! Вердикт і всі позначки правильні.":"✅ Вердикт правильний."):"🤔 Вердикт не той — це "+(d.bad?"шахрайський":"справжній")+" документ.")+
     "<span>"+esc(d.why||"")+(miss.length?" Пропущено: "+miss.map(function(r){return"«"+r[0]+"»"}).join(", ")+".":"")+(extra.length?" Зайва позначка: "+extra.map(function(r){return"«"+r[0]+"»"}).join(", ")+" — тут усе гаразд.":"")+"</span></div>"+
     '<button type="button" class="gg-btn pr" style="margin-top:10px">'+(i<o.docs.length-1?"Наступний ▶":"Підсумок")+"</button>";
    box.querySelector(".gg-out button").onclick=function(){i++;if(i<o.docs.length)show();else fin()};box.querySelector(".gg-out button").focus()}
  function fin(){ov.innerHTML='<div class="gg-card"><div class="gg-bub" style="position:relative">'+BUB+'<span style="position:absolute;right:-14px;bottom:-4px">'+fl(score===o.docs.length?"party-popper":"thinking-face",34)+'</span></div><h3>Перевірку завершено</h3><p>Повністю правильно: <b>'+score+" з "+o.docs.length+"</b>.</p><p>"+(score===o.docs.length?"Ти справжній інспектор! 🕵️":"Помилки — це підказки: тепер ти знаєш, на що дивитись першим.")+'</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button type="button" class="gg-btn" data-a="again">🔁 Ще раз</button><button type="button" class="gg-btn pr" data-a="x">Готово</button></div></div>';
    ov.querySelector("[data-a=again]").onclick=function(){i=0;score=0;show()};ov.querySelector("[data-a=x]").onclick=function(){ov.remove()};o.done&&o.done({score:score,total:o.docs.length})}
  show();return ov}

window.GG={ic:ic,fl:fl,hist:hist,checkdoc:checkdoc,bins5:bins5,deduce:deduce,respawn:respawn,telegraph:telegraph,solutions:solutions,glossary:glossary,terms:G,vote:vote,css:css,esc:esc,BUB:BUB};

/* автозапуск: словник на сторінках уроків, голосування — коли учень на живому уроці */
function auto(){try{if(document.getElementById("warmList")||document.getElementById("exList")||document.querySelector("main article"))glossary()}catch(e){}
  try{if(window.LIVE&&LIVE.me&&LIVE.me())vote();else setTimeout(function(){if(window.LIVE&&LIVE.me&&LIVE.me())vote()},3000)}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",auto);else auto();
})();
