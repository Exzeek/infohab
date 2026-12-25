/* 🏝️ Острови 2–4 класів → «Мій рюкзак».
   Наліпка й XP за пройдений острів (сторінку, залу), частина трофея року за весь розділ, золота частина за практичну розділу,
   свій герой з рюкзака на карті. Усе лише в браузері: localStorage "isl-r" {s:{"2-5":0..4}, p:{"2-1":{t,g,put}}, at:{2:5}}, "isl-h" — герой карти.
   Значення наліпки: 0 — взято кодом уроку, 1 — острів пройдено, 2..4 — ще й міні-боса здолано на 1..3 ⭐.
   Підключає site/islands-plus.js (карти й уроки), сторінка /skrynia/ і практичні роботи розділів. Дані збирає tools/ostrovy_dani.py. */
(function(){"use strict";if(window.OST)return;
var D=/*DANI*/{"2":{"u":"/a/N8nWk6s9qJxtMWec8NqHsV/","s":[["Інформація","💡",["Як я можу досліджувати світ навколо себе?","Як я сприймаю інформацію?","Якою буває інформація?","Як я можу перевірити правдивість інформації?","Чи правильно я обмінююсь інформацією?"],["🔍","👂","🖼️","✅","💬"]],["Пристрої","💻",["Якими інструментами я вмію користуватися?","Як я можу захистити себе під час роботи з комп’ютером?","Які пристрої я використовую для роботи з відео й зображеннями?","Які пристрої будуть корисними для роботи зі звуком?","Яким буває папір і пристрої для роботи з ним?","Як комп’ютер може допомогти під час обчислень?"],["🛠️","🛡️","📷","🎧","🖨️","🧮"]],["Об’єкти","🧸",["Які об’єкти я можу знайти у своєму оточенні?","Які дії я можу виконувати з об’єктами?","У яких середовищах перебувають різні об’єкти?","З якими об’єктами працює комп’ютер?","Якими бувають меню?"],["🍋","✋","🌊","🖱️","📋"]],["Малюнки й моделі","🎨",["Що таке графічний редактор?","Чи будь-який малюнок можна зафарбувати?","Як під час малювання використовують лінії?","Які інструменти можуть творити «дива» на комп’ютері?","Як створювати «аплікацію» на комп’ютері?","Як я можу використовувати геометричні фігури?","Як створювати орнаменти?","Як підписувати малюнки в графічному редакторі?","Як комп’ютер може допомогти досягти успіху?"],["🖌️","🖍️","〰️","✨","✂️","🔺","🌸","🔤","🏆"]],["Алгоритми","🧭",["Як план та інструкція впливають на виконання завдання?","Як скласти алгоритм?","Чи є виконавці в комп’ютерних програмах?","Як передбачити результат виконання алгоритму?","Як створити свого власного виконавця алгоритму?","Що таке фрагмент малюнка?","Як малювати в середовищі Скретч?","Як створювати алгоритми побудови малюнків у Скретч?","Як організувати виставку?"],["📝","🥪","🐢","🔮","🤖","🧩","🐱","📐","🖼️"]]],"st":[3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],"c":["2122","2123","2124","2125","2126","2127","2128","2129","2130","2131","2132","2133","2134","2135","2136","2137","2138","2139","2140","2141","2142","2143","2144","2145","2146","2147","2148","2149","2150","2151","2152","2153","2154","2155"]},"3":{"u":"/a/Uwp87XtSAtqkAf14gCRYmR/","s":[["Інформація","💡",["Чому інформація важлива для кожної людини?","Як передають повідомлення?","Де зберігають повідомлення і що таке код?","Як з'явився комп'ютер?"],["💡","📮","🔐","🧮"]],["Пристрої й файли","💻",["Які пристрої працюють з інформацією?","Як упорядкувати файли в папках?"],["🖨️","📁"]],["Інтернет","🌐",["Що таке комп'ютерна мережа та інтернет?","Для чого потрібен браузер?","Як шукати достовірну інформацію?"],["🔗","🧭","🔍"]],["Тексти","📄",["Як читати текстові документи на пристроях?","Що таке віртуальна бібліотека?","Що таке текстовий редактор?","Як вводити текст?","Як працювати з абзацами й фрагментами?","Як форматувати символи?","Як додати зображення і надрукувати документ?"],["📱","🏛️","📝","⌨️","✂️","🔠","🖨️"]],["Алгоритми й Скретч","🐱",["Що таке план, інструкція, команда?","Як подають алгоритми?","Як перевірити і виправити алгоритм?","Як змінювати вигляд спрайта?","Як малювати в Скретч?","Як рухається спрайт?","Що роблять команди Штамп і Очистити?","Як відтворювати звуки в Скретч?","Що таке умова припинення дії?"],["📝","🧭","🐞","👕","🖌️","🏃","🔁","🎵","🛑"]],["Презентації","🖼️",["Що таке комп'ютерна презентація?","Як редагувати презентацію?","Як додавати готові малюнки на слайд?","Що таке модель і таблиця?","Як підготувати виступ з презентацією?"],["🖼️","✏️","🎨","📊","🎤"]]],"st":[4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],"c":["3120","3121","3122","304","305","306","307","308","309","310","311","312","313","314","315","316","317","318","319","320","321","322","323","324","325","326","327","328","329","330"]},"4":{"u":"/a/6Y1an4szqVVtwZXv39sRtr/","s":[["Інформація та пристрої","💻",["Якими бувають комп'ютери?","Як працює цифровий пристрій?","Чи має комп'ютер пам'ять?","Як безпечно знаходити освітню інформацію в інтернеті?","Як зберегти інформацію з інтернету?","Чи завжди слід довіряти інформації з інтернету?","Як використовують інтернет для спілкування?"],["💻","🔁","💽","🔍","🖼️","⚖️","💬"]],["Об'єкти та моделі","🗂️",["Як створювати схеми класифікації об'єктів?","Які дії можна виконувати з об'єктами?","Як створюють моделі?","За якими етапами створюють інформаційну модель?","Як створювати моделі для об'єктів, які рухаються?","У якій програмі зручно працювати з таблицями?","Як побудувати математичну модель?","Як досліджувати об'єкти за допомогою створених моделей?"],["🌳","🧩","🌐","📶","🚀","📋","➗","🔬"]],["Алгоритми","🧭",["Які алгоритмічні структури є в алгоритмах?","Як описують алгоритми з повтореннями?","Як створювати анімації?","Як перевірити помилки в алгоритмі й обрати виграшну стратегію?","Як в алгоритмах використовувати команди розгалуження?","Як описати повне розгалуження в Скретч?","Як описати алгоритми з розгалуженням та повторенням?","Як створити проєкт?"],["🧱","🔁","🎞️","🏆","🔀","🐱","🧮","🚀"]],["Програмування роботів","🤖",["Як і навіщо створюють роботів?","Що таке Micro:Bit?","Що таке середовище програмування?","Як працювати з датчиками?","Як програмують повторення в середовищі програмування?","Як ідеї та вміння можуть допомогти людям?"],["🤖","🔲","🖥️","🌡️","🔂","💡"]]],"st":[4,4,4,4,4,4,4,4,4,4,5,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4],"c":["4116","4117","4118","4119","4120","4121","4122","4123","409","410","4124","411","412","4125","4126","4127","413","414","415","416","417","418","419","420","421","422","423","424","425"]}}/*END*/;
var Y={2:{key:"korabel",e:"🚢",n:"Корабель Піксика",of:"корабля",hero:"Піксика",one:"Острів",gen:"острова",next:"Наступний острів",many:["острів","острови","островів"],map:"Карта року"},
 3:{key:"raketa",e:"🚀",n:"Поштова ракета Тимка",of:"ракети",hero:"Тимка",one:"Сторінка",gen:"сторінки",next:"Наступна сторінка",many:["сторінка","сторінки","сторінок"],map:"Щоденник"},
 4:{key:"robotmuz",e:"🤖",n:"Робот-хранитель музею",of:"робота",hero:"Сортика",one:"Зала",gen:"зали",next:"Наступна зала",many:["зала","зали","зал"],map:"Музей"}};
var PN={"2-1":"Маяк","2-2":"Двигун","2-3":"Трюм","2-4":"Вітрила","2-5":"Штурвал","3-1":"Ніс ракети","3-2":"Двигун ракети","3-3":"Антена","3-4":"Відсік для листів","3-5":"Крила","3-6":"Ілюмінатор","4-1":"Голова робота","4-2":"Корпус робота","4-3":"Руки робота","4-4":"Серце-плата"};
var SN={"3-1":"Ніс","3-2":"Двигун","3-4":"Відсік","4-1":"Голова","4-2":"Корпус","4-3":"Руки"};
/* що золотить частину: практична розділу (prak-*) або набір середовища (env-*). Для «Презентацій» 3 класу практичної ще немає */
var GOLD={"2-1":{p:"p2-1",u:"/a/UMukCvheYSdxz776hdsp4J/"},"2-2":{p:"p2-2",u:"/a/J7MEDWw2vta8gcvd455pk7/"},"2-3":{p:"p2-3",u:"/a/26zgfkGV839B3YFvjc7jc1/"},"2-4":{p:"p2-4",u:"/a/TKiXtai8QNxRAqDAPvrF3g/"},"2-5":{v:"bdzhilka-k2",u:"/seredovyshcha/bdzhilka/?set=k2"},
 "3-1":{p:"p3-1",u:"/a/9LMp8ajuQraEZCVN68U2Ne/"},"3-2":{p:"p3-2",u:"/a/8jWbPrvyqYN4RHGDmHe4Yz/"},"3-3":{p:"p3-3",u:"/a/AxJ8X3rgCn7yg7hurMJZeX/"},"3-4":{p:"p3-4",t:6,u:"/a/RRJS4ETJXVhwemxVuFW67Z/"},"3-5":{p:"p3-5",u:"/a/JV16Gb1DGVQuGMUAmAwCrF/"},
 "4-1":{p:"p4-1",u:"/a/G19LV7t55Jme5YPqtJEdJu/"},"4-2":{p:"p4-2",u:"/a/ERJWHK36X5G1VDXo6FREne/"},"4-3":{p:"p4-3",u:"/a/UxKDeQtQjrkZBET1hkpDzi/"},"4-4":{v:"roboarena-a4",u:"/seredovyshcha/roboarena/?set=a4"}};
/* завдання саме цієї теми в середовищі */
var BJ=["🐝","Проведи бджілку","/seredovyshcha/bdzhilka/?set=k2"],KO=["🚀","Склади алгоритм","/kosmos/?k=3"];
var TASK={"2-6":["🖱️","Клацни й перетягни","/seredovyshcha/myshka-klaviatura/?set=mouse"],"2-17":["🖍️","Спробуй Барвинку","/barvynka/?set=r1"],"2-18":["🖍️","Розмалюй будиночок","/barvynka/?set=r2"],"2-24":["🖍️","Підпиши листівку","/barvynka/?set=r3"],"2-27":BJ,"2-28":BJ,"2-29":BJ,
 "3-6":["📁","Розклади файли","/seredovyshcha/providnyk/?set=k3"],"3-7":["📡","Підключи дім Тимка","/seredovyshcha/internet/?set=i3"],"3-13":["⌨️","Пальці й розділові знаки","/seredovyshcha/klaviatura/?set=k3"],"3-18":KO,"3-19":KO,
 "4-18":["🖍️","Намалюй героя й оживи","/barvynka/?set=4132"],"4-24":["🤖","Збери правила робота","/seredovyshcha/roboarena/?set=a4"]};
var MULT={"2-27":"m2","2-28":"m2","2-29":"m2","2-30":"m2","2-33":"m2","3-17":"m3","3-18":"m3","3-19":"m3","3-25":"m3","4-16":"m3","4-17":"m3","4-18":"m4","4-19":"m3","4-22":"m3","4-28":"m3"};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,TEL="(max-width:900px),(max-height:600px)";
var BASE=(location.pathname.match(/^\/Exzeek\/infohab\/[^/]+(?=\/)/)||[""])[0];
function H(u){return BASE+u}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function J(k,d){try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}}
function num(n,a){var m=n%10,h=n%100;return n+" "+(m===1&&h!==11?a[0]:m>=2&&m<=4&&(h<10||h>20)?a[1]:a[2])}
function st(){var o=J("isl-r",{});o.s=o.s||{};o.p=o.p||{};o.at=o.at||{};return o}
function sv(o){try{localStorage.setItem("isl-r",JSON.stringify(o))}catch(e){}}
var LD={};
function need(name,ok){if(ok())return Promise.resolve();return LD[name]||(LD[name]=new Promise(function(res,rej){var s=document.createElement("script");s.src="/site/"+name+".js";s.onload=function(){res()};s.onerror=function(){LD[name]=null;rej(new Error(name))};document.head.appendChild(s)}))}
var nXP=function(){return need("xp",function(){return window.XP})},nTR=function(){return need("trofei",function(){return window.TROF})},nSK=function(){return need("skrynia",function(){return window.SKR})},nQR=function(){return need("qrcode",function(){return window.qrcode})};

/* ---------- дані ---------- */
function secOf(k,n){var a=0,S=D[k].s;for(var i=0;i<S.length;i++){if(n<=a+S[i][2].length)return{i:i+1,from:a+1,to:a+S[i][2].length,j:n-a-1};a+=S[i][2].length}}
function secs(k){var a=0,o=st();return D[k].s.map(function(x,i){var id=k+"-"+(i+1),r={id:id,i:i+1,n:x[0],e:x[1],t:x[2],ic:x[3],from:a+1,to:a+x[2].length,all:x[2].length,got:0,p:o.p[id]||null,gold:GOLD[id]||null};for(var n=r.from;n<=r.to;n++)if(o.s[k+"-"+n]!=null)r.got++;a=r.to;return r})}
function have(k){var h={};secs(k).forEach(function(s){h[s.i]=s.p?s.p.g?2:1:0});return h}
function xpOf(v){return v?5+5*v:5}
function practDone(id){var g=GOLD[id];if(!g)return false;
 if(g.p){var s=J("prak-"+g.p,{});for(var i=1;i<=(g.t||5);i++)if(!s["t"+i])return false;return true}
 var r=J("env-"+g.v,{}).res;return!!(r&&r.tot&&r.n===r.tot)}

/* ---------- нагороди ---------- */
function add(list){var o=st(),xp=[],fresh=0;list.forEach(function(x){var id=x[0]+"-"+x[1],old=o.s[id];if(old!=null&&old>=x[2])return;if(old==null)fresh++;o.s[id]=x[2];xp.push(["ost:"+id,xpOf(x[2])])});
 if(!xp.length)return Promise.resolve({fresh:0,sum:0});sv(o);
 return nXP().then(function(){return{fresh:fresh,sum:XP.gainAll(xp,"ostrovy")}},function(){return{fresh:fresh,sum:0}})}
/* острови, пройдені на цьому пристрої (і до появи наліпок теж) */
function sync(){var L=[];[2,3,4].forEach(function(k){var B=J("u-badges-"+k,{});D[k].st.forEach(function(all,i){var t=(i<9?"0":"")+(i+1),s=J("g2:"+k+"-T"+t,{});if(Array.isArray(s.done)&&s.done.length>=all)L.push([k,i+1,1+Math.min(3,B[k+"-T"+t]||0)])})});return add(L)}
function png(svg){return new Promise(function(res,rej){var i=new Image();i.onload=function(){var c=document.createElement("canvas");c.width=i.naturalWidth||512;c.height=i.naturalHeight||512;c.getContext("2d").drawImage(i,0,0,c.width,c.height);res(c)};i.onerror=rej;i.src=TROF.src(svg)})}
/* частини, яких ще немає в рюкзаку або які щойно стали золотими */
function putAll(){var o=st(),ids=Object.keys(o.p).filter(function(id){return!o.p[id].put});if(!ids.length)return Promise.resolve();
 return nSK().then(function(){return SKR.list({kind:"item"})}).then(function(a){return ids.reduce(function(q,id){return q.then(function(){var k=+id[0],i=+id[2],g=o.p[id].g,ex=a.filter(function(r){return r.ost===id})[0];
  return png(TROF.partSvg(k,i,g)).then(function(c){return SKR.put({kind:"item",name:PN[id]+(g?" ✨":""),img:c,from:"ostrovy",origin:"reward",ost:id,id:ex&&ex.id})}).then(function(){var z=st();if(z.p[id]){z.p[id].put=1;sv(z)}})})},Promise.resolve())}).catch(function(){})}
var busy=null;
/* перевірити розділи: нові частини, позолота, трофей року → святкові вікна по черзі */
function rewards(){if(busy)return busy;var o=st(),nw=[],gd=[];
 [2,3,4].forEach(function(k){secs(k).forEach(function(s){if(s.got<s.all)return;var d=practDone(s.id);if(!s.p){o.p[s.id]={t:Date.now(),g:d?1:0};nw.push([k,s,d])}else if(d&&!s.p.g){o.p[s.id].g=1;delete o.p[s.id].put;gd.push([k,s])}})});
 var full=[2,3,4].filter(function(k){return D[k].s.every(function(_,i){return o.p[k+"-"+(i+1)]})&&!J("trofei",{})[Y[k].key]}),any=Object.keys(o.p).some(function(id){return!o.p[id].put});
 if(!nw.length&&!gd.length&&!full.length&&!any)return Promise.resolve(0);
 sv(o);
 busy=nTR().then(putAll).then(function(){var gl=gd.concat(nw.filter(function(x){return x[2]}));if(gl.length)return nXP().then(function(){XP.gainAll(gl.map(function(x){return["ostg:"+x[1].id,20]}),"ostrovy")},function(){})}).then(function(){
  var W=[],bag=["🎒 До рюкзака",H("/skrynia/#ostrovy")];
  if(nw.length>1){var ks=nw.map(function(x){return x[0]}).filter(function(k,i,a){return a.indexOf(k)===i});ks.forEach(function(k){var a=nw.filter(function(x){return x[0]===k});if(a.length===1)W.push(part(a[0]));else W.push({tag:"🎁 Скарби розділів",title:Y[k].n,text:"Уже зібрано частин: "+a.length+" ("+a.map(function(x){return PN[x[1].id].toLowerCase()}).join(", ")+").",img:TROF.src(TROF.yearSvg(k,have(k))),note:"Усі пройдені раніше розділи зараховано. Частини лежать у рюкзаку.",links:[bag]})})}
  else nw.forEach(function(x){W.push(part(x))});
  gd.forEach(function(x){W.push({tag:"✨ Золота частина",title:PN[x[1].id],text:"Практичну розділу «"+esc(x[1].n)+"» зроблено!",img:TROF.src(TROF.partSvg(x[0],x[1].i,1)),note:"У рюкзаку ця частина "+Y[x[0]].of+" тепер золота. +20 XP",links:[bag]})});
  function part(x){var s=x[1],G=s.gold;return{tag:x[2]?"✨ Золота частина":"🎁 Скарб розділу",title:PN[s.id],text:"Розділ «"+esc(s.n)+"» пройдено! Нова частина "+Y[x[0]].of+" уже в рюкзаку 🎒",img:TROF.src(TROF.partSvg(x[0],s.i,x[2])),note:x[2]?"Практичну вже зроблено, тому частина одразу золота.":G?"Зроби практичну розділу, і частина стане золотою.":"Візьми її в мультик чи гру, як будь-який предмет.",links:G&&!x[2]?[["🛠️ Практична розділу",H(G.u)]]:[bag]}}
  return W.reduce(function(q,w){return q.then(function(){return TROF.show(w)})},Promise.resolve())}).then(function(){
  return full.reduce(function(q,k){return q.then(function(){return TROF.award(Y[k].key,true)})},Promise.resolve())}).then(function(){busy=null;paint();return nw.length+gd.length},function(){busy=null;return 0});
 return busy}

/* ---------- наліпка: острів (2), поштова марка (3), музейний медальйон (4) ---------- */
var COL=[["#ffe066","#f59f00"],["#74c0fc","#1c7ed6"],["#ffa8a8","#e03131"],["#b197fc","#7048e8"],["#8ce99a","#2f9e44"],["#ffc078","#e8590c"]];
function sticker(k,n){var s=secOf(k,n),v=st().s[k+"-"+n],on=v!=null,c=COL[s.i-1],e=D[k].s[s.i-1][3][s.j],g="og"+k+"_"+n,b,f=on?"url(#"+g+")":"#eef1f7",ln=on?"#fff":"#aab2c5",w=on?7:3,ds=on?"":' stroke-dasharray="6 6"';
 if(k===2)b='<path d="M50 7C75 5 95 23 93 48S79 94 50 93 5 78 7 48 25 9 50 7z" fill="'+f+'" stroke="'+ln+'" stroke-width="'+w+'"'+ds+'/>'+(on?'<path d="M13 68q9-7 18 0t18 0 18 0 19 0Q78 90 50 90 22 90 13 68z" fill="#4dabf7" opacity=".85"/>':"");
 else if(k===3)b=(on?'<rect x="9" y="9" width="82" height="82" fill="#fff"/><rect x="9" y="9" width="82" height="82" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray=".1 10.25" stroke-linecap="round"/>':"")+'<rect x="15" y="15" width="70" height="70" rx="4" fill="'+f+'"'+(on?"":' stroke="'+ln+'" stroke-width="3"'+ds)+'/>'+(on?'<g fill="none" stroke="#1b1e28" stroke-opacity=".28" stroke-width="3"><path d="M58 20q8 5 24 1M58 27q8 5 24 1M58 34q8 5 24 1"/></g>':"");
 else b='<path d="M30 7h40l23 23v40L70 93H30L7 70V30z" fill="'+f+'" stroke="'+(on?"#ffd43b":ln)+'" stroke-width="'+(on?8:3)+'" stroke-linejoin="round"'+ds+'/>'+(on?'<path d="M32 14h36l18 18v36L68 86H32L14 68V32z" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>':"");
 var stars=on&&v>1?'<g>'+[0,1,2].map(function(i){return'<path transform="translate('+(33+i*17)+' 84)" d="M0-8l2.4 5 5.4.7-4 3.7 1 5.4L0 4.2l-4.8 2.6 1-5.4-4-3.7 5.4-.7z" fill="'+(i<v-1?"#ffd43b":"#fff")+'" stroke="#5c3c00" stroke-width="1.6"/>'}).join("")+'</g>':"";
 return'<svg class="ost-st'+(on?" on":"")+'" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs>'+b+'<text x="50" y="'+(on&&v>1?48:52)+'" text-anchor="middle" dominant-baseline="central" font-size="40"'+(on?"":' opacity=".35"')+' style="font-family:Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji,sans-serif'+(on?"":";filter:grayscale(1)")+'">'+e+'</text>'+stars+'</svg>'}

/* ---------- вигляд ---------- */
function css(){if(document.getElementById("ostCss"))return;var s=el("style");s.id="ostCss";s.textContent=
".ost-st{display:block;width:100%;height:auto;overflow:visible}.ost-st.on{filter:drop-shadow(0 3px 4px rgba(20,20,50,.35))}"+
/* фінал уроку */
"#ostFin{display:flex;flex-direction:column;gap:.35rem;align-items:center;width:min(66rem,100%);box-sizing:border-box;background:#fff;color:#1f2433;border:3px solid var(--c2,#fab005);border-radius:1.2rem;padding:.45rem 1rem;box-shadow:0 5px 0 #0001;text-align:left}"+
"#ostFin .r{display:flex;gap:1rem;align-items:center;width:100%}#ostFin .s{width:4.7rem;flex:none}#ostFin .m{flex:1;min-width:0;font:800 1.15rem/1.3 Nunito,system-ui,sans-serif}#ostFin .m small{display:block;font:700 .95rem/1.35 Nunito,system-ui,sans-serif;color:#434a5e}#ostFin .m b{color:#a14b00}"+
"#ostFin .pr{display:flex;gap:.6rem;align-items:center;margin-top:.35rem}#ostFin .pr i{flex:1;max-width:16rem;height:.8rem;border-radius:9px;background:#e6e9f2;overflow:hidden}#ostFin .pr i u{display:block;height:100%;background:linear-gradient(90deg,#69db7c,#2f9e44);transition:width 1s .6s}#ostFin .pr span{font:800 1rem Nunito,system-ui,sans-serif}"+
"#ostFin .pt{width:4.7rem;height:4.7rem;flex:none;object-fit:contain}#ostFin .pt.no{filter:grayscale(1) opacity(.35)}"+
"#ostFin .b{display:flex;gap:.6rem;flex-wrap:wrap;justify-content:center;align-items:center;width:100%}#ostFin .b a,#ostFin .b button{display:inline-flex;gap:.4rem;align-items:center;min-height:2.6rem;padding:.3rem 1rem;border-radius:999px;border:2px solid #c9cfdd;background:#fff;color:#1f2433;font:800 1rem/1.2 Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer}"+
"#ostFin .b .go1{background:#2f9e44;border-color:#2f9e44;color:#fff;font-size:1.15rem;min-height:2.9rem;padding:.3rem 1.5rem;box-shadow:0 4px 0 #1d6b2c}"+
(RM?"":"#ostFin .s{animation:ostFly 1s cubic-bezier(.2,1.4,.4,1)}@keyframes ostFly{from{transform:translate(12rem,14rem) scale(2.2) rotate(40deg);opacity:0}}")+
"@media "+TEL+"{#ostFin .b a,#ostFin .b button{min-height:3rem}#ostFin .r{gap:.6rem}#ostFin .s,#ostFin .pt{width:4.4rem}#ostFin .pt{height:4.4rem}#ostFin .b a,#ostFin .b button{flex:1 1 9rem;justify-content:center;text-align:center}#ostFin .b .go1{flex-basis:100%}}"+
/* карта */
".arch .ost-tr{flex:none;width:6.4rem;height:100%;max-height:7.4rem;border:0;border-radius:1rem;background:rgba(255,255,255,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.1rem;padding:.25rem;cursor:pointer;color:#1f2433;font:800 .85rem/1.15 Nunito,system-ui,sans-serif}.arch .ost-tr img{flex:1 1 0;min-height:0;height:0;max-width:92%;object-fit:contain}.arch .ost-tr.no img{filter:brightness(.35) opacity(.4)}.arch .ost-tr.ok{background:#fff;box-shadow:0 0 0 3px #ffd43b}.arch .ost-tr.gd{background:#fff9db;box-shadow:0 0 0 3px #ffd43b,0 0 18px #ffd43b}"+
"#ostBar{display:flex;gap:.5rem;align-items:center}#ostBar button{display:inline-flex;gap:.4rem;align-items:center;min-height:2.2rem;border-radius:999px;padding:.25rem .9rem;background:#fff;color:#1f2433;font:800 .95rem/1.1 Nunito,system-ui,sans-serif;border:0;cursor:pointer;box-shadow:0 2px 0 #0002}#ostBar img{height:1.7rem}"+
"#ostH{position:absolute;z-index:6;pointer-events:none;left:0;top:0;width:6rem;height:6.6rem;transition:transform 1.1s ease-in-out}#ostH img{position:absolute;left:0;bottom:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35))}"+
(RM?"":"#ostH.run img{animation:ostHop .37s ease-in-out infinite alternate}@keyframes ostHop{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-22%) rotate(4deg)}}#ostH:not(.run) img{animation:ostIdle 2.2s ease-in-out infinite;transform-origin:50% 100%}@keyframes ostIdle{50%{transform:scale(1.03,.97)}}")+
"@media "+TEL+"{.arch{position:relative}.arch .nm{padding-right:7.2rem}.arch .ost-tr{position:absolute;right:.4rem;top:.3rem;width:auto;height:2.5rem;flex-direction:row;padding:.15rem .6rem;gap:.35rem;border-radius:999px;font-size:.85rem}.arch .ost-tr img{flex:none;height:100%;max-width:2.4rem}.arch .isl{padding-top:.75rem!important}.arch .ost-tr em{display:none}#ostBar button{flex:1;justify-content:center;min-height:2.75rem}#ostH{width:3.1rem;height:3.6rem}}"+
".arch .ost-tr em{font-style:normal}"+
/* кнопка «Прочитати» не закриває назву острова */
"@media (min-width:901px) and (min-height:601px){#card{padding-left:11.8rem}#card>.emo:first-child{display:none}}@media "+TEL+"{#card .go{margin-left:3.2rem}}"+
/* вікна й полиця */
".ost-d{border:0;border-radius:22px;padding:0;width:min(780px,95vw);max-height:92vh;background:#fff;color:#1b1e28;box-shadow:0 20px 60px rgba(20,20,50,.45);font:17px/1.4 Nunito,system-ui,sans-serif}.ost-d::backdrop{background:rgba(20,18,40,.6)}.ost-d>div{padding:16px 18px 18px;overflow:auto;max-height:92vh;box-sizing:border-box}.ost-d h2{margin:0;font:800 22px/1.2 Unbounded,Nunito,system-ui,sans-serif;flex:1}.ost-hd{display:flex;gap:10px;align-items:center;margin-bottom:10px}.ost-x{border:0;background:#f1f0fb;color:#1b1e28;border-radius:12px;width:44px;height:44px;font:800 18px sans-serif;cursor:pointer}"+
".ost-code{display:flex;gap:18px;align-items:center;flex-wrap:wrap;justify-content:center;text-align:left}.ost-code svg{width:min(240px,60vw);height:auto;background:#fff;padding:8px;border-radius:12px}.ost-code b.ost-n{display:block;font:800 clamp(56px,12vw,96px)/1 Unbounded,Nunito,system-ui,sans-serif;letter-spacing:.04em;color:#5b3cc4}.ost-code ol{margin:8px 0;padding-left:22px;font-size:20px;max-width:300px}"+
".ost-p{display:grid;grid-template-columns:minmax(150px,230px) 1fr;gap:16px;align-items:start}.ost-y{text-align:center;font-weight:800;border-radius:18px;padding:10px;background:linear-gradient(#d0ebff,#a5d8ff);color:#1b1e28}.ost-y img{width:100%;height:auto;display:block}.ost-y span{display:block;margin-top:4px;font:800 16px/1.25 Unbounded,Nunito,system-ui,sans-serif}.ost-y small{font-size:15px}"+
".ost-l{display:grid;gap:8px}.ost-s{display:grid;grid-template-columns:64px 1fr;gap:4px 12px;align-items:center;border:2px solid #dfe3ee;border-radius:16px;padding:8px 10px;background:#fff;color:#1b1e28}.ost-s>img{width:64px;height:58px;object-fit:contain}.ost-s.no>img{filter:brightness(.35) opacity(.35)}.ost-s.ok{border-color:#ffd43b}.ost-s.gd{border-color:#f2b500;background:#fffbe6}.ost-s b{display:block;font-size:17px}.ost-s small{display:block;font-size:15px;color:#434a5e;font-weight:700}.ost-s a{color:#5b3cc4;font-weight:800}"+
".ost-g{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:6px;margin-top:4px}.ost-g a{display:block;text-align:center;text-decoration:none;color:#1b1e28;font:800 13px/1.1 Nunito,system-ui,sans-serif;border-radius:12px;padding:3px}.ost-g a:hover,.ost-g a:focus-visible{background:#efeafe;outline:2px solid #5b3cc4}"+
".ost-f{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.ost-f a,.ost-f button{display:inline-flex;align-items:center;min-height:46px;padding:8px 16px;border-radius:14px;border:2px solid #5b3cc4;background:#fff;color:#3d2a94;font:800 16px Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer}.ost-f .go1{background:#5b3cc4;color:#fff}"+
"@media (max-width:620px){.ost-p{grid-template-columns:1fr}.ost-y{display:grid;grid-template-columns:120px 1fr;align-items:center;text-align:left;gap:10px}.ost-y img{grid-row:1/3}}";
document.head.appendChild(s)}
function dlg(html,label){css();var d=el("dialog","ost-d","<div>"+html+"</div>");d.setAttribute("aria-label",label);document.body.appendChild(d);var bye=function(){try{d.close()}catch(e){}d.remove()};
 d.addEventListener("cancel",function(e){e.preventDefault();bye()});d.addEventListener("click",function(e){if(e.target===d||e.target.closest("[data-x]"))bye()});if(d.showModal)d.showModal();else d.setAttribute("open","");d.bye=bye;return d}

/* полиця трофея року: частини, чого бракує і де це взяти; stk — ще й наліпки (сторінка рюкзака) */
function panel(k,stk){css();var S=secs(k),n=S.filter(function(s){return s.p}).length,W=Y[k].many,h=have(k);
 return'<div class="ost-p"><div class="ost-y"><img src="'+TROF.src(TROF.yearSvg(k,h))+'" alt="'+Y[k].n+'"><span>'+Y[k].n+'</span><small>'+n+" з "+num(S.length,["частини","частин","частин"])+"</small></div><div class=\"ost-l\">"+S.map(function(s){var left=s.all-s.got;
  return'<div class="ost-s '+(s.p?s.p.g?"gd":"ok":"no")+'"><img src="'+TROF.src(TROF.partSvg(k,s.i,s.p&&s.p.g))+'" alt=""><div><b>'+PN[s.id]+(s.p&&s.p.g?" ✨":"")+'</b><small>'+esc(s.n)+": "+(left?s.got+" з "+num(s.all,[Y[k].gen,W[2],W[2]])+(left<=3?", ще "+left:""):s.p&&s.p.g?"золота частина твоя!":s.gold?'частина твоя! <a href="'+H(s.gold.u)+'">Зроби практичну</a>, і вона стане золотою':"частина твоя!")+"</small></div>"+
  (stk?'<div class="ost-g">'+s.t.map(function(t,j){var m=s.from+j;return'<a href="'+H(D[k].u+"t"+(m<10?"0":"")+m+".html")+'" title="'+esc(Y[k].one+" "+m+". "+t)+'" aria-label="'+esc(Y[k].one+" "+m+". "+t+(st().s[k+"-"+m]!=null?", наліпка є":", наліпки ще немає"))+'">'+sticker(k,m)+m+"</a>"}).join("")+"</div>":"")+"</div>"}).join("")+"</div></div>"}

/* ---------- фінал уроку ---------- */
function fin(f,k,n,won,stars){css();var s=secOf(k,n),S,id=k+"-"+n;if(!s)return Promise.resolve();var was=st().s[id];
 var o=st();o.at[k]=n;sv(o);
 return add([[k,n,won?1+stars:1]]).then(function(r){return nTR().then(function(){return r})}).then(function(r){S=secs(k)[s.i-1];var v=st().s[id],last=n===S.to,G=S.gold,T=TASK[id],M=MULT[id],end=n===D[k].c.length,w=el("div");w.id="ostFin";
  var main=T?[T[0]+" "+T[1],T[2]]:last&&G&&!practDone(S.id)?["🛠️ Практична розділу",G.u]:M?["🎬 Зніми мультик","/seredovyshcha/multstudiia/?set="+M]:null;
  var nx=end?null:[Y[k].next+" ▶",D[k].u+"t"+(n<9?"0":"")+(n+1)+".html"],bt='';
  if(main)bt+='<a class="go1" data-g="zavd" href="'+H(main[1])+'">'+main[0]+"</a>";
  if(nx)bt+='<a class="'+(main?"":"go1")+'" data-g="dali" href="'+H(nx[1])+'">'+nx[0]+"</a>";
  bt+='<a class="'+(!main&&!nx?"go1":"")+'" data-g="karta" href="'+H(D[k].u)+'">'+Y[k].e+" "+Y[k].map+"</a>";
  if(M&&T)bt+='<a href="'+H("/seredovyshcha/multstudiia/?set="+M)+'">🎬 Мультик</a>';
  bt+='<button type="button" data-kod>📱 Наліпка для учнів</button>';
  var prev=was!=null?100*(S.got)/S.all:100*(S.got-1)/S.all;
  w.innerHTML='<div class="r"><div class="s">'+sticker(k,n)+'</div><div class="m">'+(was==null?"Наліпка "+Y[k].gen+" "+n+" у рюкзаку!":"Наліпка "+Y[k].gen+" "+n+" вже у рюкзаку")+(r.sum?' <b>+'+r.sum+" XP</b>":"")+
   "<small>"+(won?stars===3?"Міні-боса здолано без жодної помилки!":"Міні-боса здолано! Повтори, щоб мати 3 зірки.":v>1?"Твій найкращий результат уже на наліпці.":"Здолай міні-боса, щоб на наліпці з'явилися зірки.")+"</small>"+
   '<div class="pr"><i><u style="width:'+prev+'%"></u></i><span>'+PN[S.id]+": "+S.got+" з "+S.all+'</span></div></div><img class="pt'+(S.got<S.all?" no":"")+'" src="'+TROF.src(TROF.partSvg(k,S.i,S.p&&S.p.g))+'" alt="'+PN[S.id]+'"></div><div class="b">'+bt+"</div>";
  var h1=f.querySelector("h1");if(h1&&h1.nextSibling)f.insertBefore(w,h1.nextSibling);else f.prepend(w);
  /* 🧭 одна кнопка «Далі» — наступний крок шляху учня (site/shliakh.js); карта й код лишаються поруч */
  need("shliakh",function(){return window.SHL}).then(function(){return SHL.island(k,n)}).then(function(x){if(!x||!w.isConnected)return;var B=w.querySelector(".b"),a;[].forEach.call(B.querySelectorAll("a:not([data-g=karta])"),function(z){z.remove()});a=el("a","go1","Далі: "+esc(x.t)+" →");a.href=H(x.u);a.setAttribute("data-g","shliakh");B.prepend(a);B.querySelector("[data-g=karta]").className=""}).catch(function(){});
  w.querySelector("[data-kod]").onclick=function(){pupil(k,n)};
  w.addEventListener("click",function(e){var a=e.target.closest("[data-g]");try{if(a&&window.goatcounter&&goatcounter.count)goatcounter.count({path:"ostriv-"+a.dataset.g,title:"Фінал острова: "+a.dataset.g,event:true})}catch(x){}});
  setTimeout(function(){w.querySelector(".pr u").style.width=100*S.got/S.all+"%"},50);
  setTimeout(rewards,RM?300:3200)}).catch(function(){})}
/* великий код і QR: учні забирають наліпку на свої пристрої */
function pupil(k,n){var c=D[k].c[n-1],d=dlg('<div class="ost-hd"><h2>📱 Забери наліпку у свій рюкзак</h2><button class="ost-x" data-x aria-label="Закрити">✕</button></div><div class="ost-code"><div><ol><li>Відкрий на своєму пристрої «Мій рюкзак»: <b>urokinfo.com.ua/skrynia</b></li><li>Натисни «🏝️ Острови» і введи код:</li></ol><b class="ost-n">'+c+'</b></div><div id="ostQ"></div></div>',"Код наліпки");
 nQR().then(function(){var q=qrcode(0,"M");q.addData((BASE?location.origin+BASE:"https://urokinfo.com.ua")+"/skrynia/?kod="+c);q.make();var x=d.querySelector("#ostQ");if(x)x.innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true})},function(){})}
/* код уроку в рюкзаку → {k,n,isNew,sum} або null */
function code(c){c=String(c||"").replace(/\D/g,"");var r=null;[2,3,4].forEach(function(k){var i=D[k].c.indexOf(c);if(i>=0)r={k:k,n:i+1}});if(!r)return Promise.resolve(null);r.isNew=st().s[r.k+"-"+r.n]==null;return add([[r.k,r.n,0]]).then(function(x){r.sum=x.sum;return r})}

/* ---------- карта року ---------- */
var MP=null;
function map(k){css();MP={k:k};var tel=matchMedia(TEL).matches,sea=document.getElementById("sea"),hd=document.querySelector("header"),bar=el("div");bar.id="ostBar";
 bar.innerHTML='<button type="button" id="ostT" title="Трофей року">'+Y[k].e+' <span></span></button><button type="button" id="ostHb" title="Поставити на карту свого героя">🧑‍🎨 Мій герой</button>';
 if(tel)document.querySelector("main").prepend(bar);else hd.insertBefore(bar,document.getElementById("mFs")||document.getElementById("yb"));
 document.getElementById("ostT").onclick=function(){year(k)};document.getElementById("ostHb").onclick=hero;
 sea.style.position="relative";
 return nTR().then(function(){[].forEach.call(sea.querySelectorAll(".arch"),function(a,i){var b=el("button","ost-tr");b.type="button";b.onclick=function(){year(k)};a.appendChild(b)});paint();var z=sea.querySelector('.il.sel');if(z)z.click();return sync()}).then(function(){paint();showHero(true);return new Promise(function(r){setTimeout(r,RM?0:900)})}).then(rewards).catch(function(){})}
/* освіжити карту: частини, лічильники, пройдені острови (наліпка лишається й тоді, коли урок почали «Ще раз») */
function paint(){if(!MP||!window.TROF)return;var k=MP.k,S=secs(k),o=st(),c=0,A=document.querySelectorAll("#sea .arch"),I=document.querySelectorAll("#sea .il");
 [].forEach.call(I,function(b,i){var v=o.s[k+"-"+(i+1)];if(v!=null&&!b.classList.contains("done")){b.classList.remove("open");b.classList.add("done")}if(b.classList.contains("done"))c++});
 var yi=document.getElementById("ybi"),yp=document.getElementById("ybp");if(yi&&yp){yi.style.width=100*c/I.length+"%";yp.textContent=c+" / "+I.length}
 S.forEach(function(s,i){var b=A[i]&&A[i].querySelector(".ost-tr");if(!b)return;b.className="ost-tr "+(s.p?s.p.g?"gd":"ok":"no");b.title=PN[s.id]+": "+s.got+" з "+s.all;b.setAttribute("aria-label",b.title);b.innerHTML='<img src="'+TROF.src(TROF.partSvg(k,s.i,s.p&&s.p.g))+'" alt=""><em>'+(SN[s.id]||PN[s.id])+"</em><span>"+(s.p?s.p.g?"✨":"✅":s.got+" / "+s.all)+"</span>"});
 var t=document.querySelector("#ostT span");if(t)t.textContent=S.filter(function(s){return s.p}).length+" з "+S.length}
function year(k){nTR().then(function(){var h=J("isl-h",null);var d=dlg('<div class="ost-hd"><h2>'+Y[k].e+" "+Y[k].n+'</h2><button class="ost-x" data-x aria-label="Закрити">✕</button></div>'+panel(k)+'<div class="ost-f"><a class="go1" href="'+H("/skrynia/?k="+k+"#ostrovy")+'">🎒 Мої наліпки</a>'+(h?'<button type="button" data-ph>Повернути '+Y[k].hero+" на карту</button>":"")+"</div>",Y[k].n);
 var b=d.querySelector("[data-ph]");if(b)b.onclick=function(){try{localStorage.setItem("isl-h","0")}catch(e){}d.bye();showHero()}})}
function hero(){nSK().then(function(){return SKR.pick({kinds:["hero"],title:"Хто мандруватиме картою?"})}).then(function(r){if(!r)return;try{localStorage.setItem("isl-h",JSON.stringify(r.id))}catch(e){}SKR.use(r.id,"ostrovy");showHero()}).catch(function(){})}
/* герой: вибраний на карті, інакше споряджений у рюкзаку; "0" — лишити провідника карти */
function showHero(walk){var raw=null;try{raw=localStorage.getItem("isl-h")}catch(e){}var id=raw==="0"?null:J("isl-h",null)||(J("inv-eq",{})||{}).hero,b=document.getElementById("bot"),h=document.getElementById("ostH"),hb=document.getElementById("ostHb");
 var off=function(){if(h)h.remove();MP.h=null;b.style.visibility="";hb.innerHTML="🧑‍🎨 Мій герой"};
 if(!id){off();return Promise.resolve()}
 return nSK().then(function(){return SKR.get(id)}).then(function(r){if(!r){off();return}if(!h){h=el("div",null,"<img alt=''>");h.id="ostH";document.getElementById("sea").appendChild(h)}
  h.querySelector("img").src=r.thumb;b.style.visibility="hidden";hb.innerHTML='<img src="'+r.thumb+'" alt=""> Змінити героя';MP.h=h;
  var o=st(),I=document.querySelectorAll("#sea .il"),to=[].slice.call(I).filter(function(x){return x.classList.contains("sel")})[0]||I[0],from=walk&&o.at[MP.k]?I[o.at[MP.k]-1]:null;
  if(from&&from!==to){place(from);setTimeout(function(){go(to)},700)}else place(to)},off)}
function place(x,anim){var h=MP&&MP.h;if(!h||!x)return;var R=document.getElementById("sea").getBoundingClientRect(),r=x.getBoundingClientRect(),w=h.offsetWidth,g=h.offsetHeight,tel=matchMedia(TEL).matches,X=r.right-R.left-(tel?w*.5:w*.12),Yy=r.bottom-R.top-g+(tel?6:4);X=Math.min(X,R.width-w);if(!anim)h.style.transition="none";h.style.transform="translate("+X+"px,"+Yy+"px)";if(!anim){void h.offsetWidth;h.style.transition=""}MP.at=x}
function go(x){var h=MP&&MP.h;if(!h||MP.at===x)return 0;if(RM){place(x);return 0}h.classList.add("run");place(x,true);clearTimeout(MP.t);MP.t=setTimeout(function(){h.classList.remove("run")},1150);return 1150}
/* клік по острову: герой біжить туди, потім урок відкривається. Повертає паузу в мс */
function enter(k,n,b){var o=st();o.at[k]=n;sv(o);return go(b)}
addEventListener("resize",function(){if(MP&&MP.h&&MP.at)place(MP.at)});

/* ---------- практична розділу: щойно всі завдання зроблено — частина золота ---------- */
function watchPract(){var id=Object.keys(GOLD).filter(function(i){return GOLD[i].p&&location.pathname.replace(/index\.html$/,"").slice(BASE.length)===GOLD[i].u})[0];if(!id)return;var was=practDone(id);
 if(was)rewards();else var t=setInterval(function(){if(!practDone(id))return;clearInterval(t);setTimeout(function(){rewards().then(function(n){if(!n&&!st().p[id]){css();var m=el("div",null,"✨ Практичну зроблено! Коли пройдеш усі "+Y[id[0]].many[1]+" розділу, частина «"+PN[id]+"» одразу буде золотою.");m.setAttribute("role","status");m.style.cssText="position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;width:min(92vw,520px);box-sizing:border-box;background:#fff;color:#1b1e28;border:3px solid #ffd43b;border-radius:18px;padding:12px 16px;font:800 17px/1.35 Nunito,system-ui,sans-serif;text-align:center;box-shadow:0 8px 24px #0005";document.body.appendChild(m);setTimeout(function(){m.remove()},8000)}})},1500)},1200)}

window.OST={data:D,years:Y,parts:PN,gold:GOLD,task:TASK,state:st,secs:secs,sticker:sticker,panel:panel,fin:fin,map:map,enter:enter,code:code,sync:sync,rewards:rewards,pupil:pupil,ready:nTR,num:num};
watchPract();
})();
