/* 🧭 Експедиція тижня (/ekspedytsiia/): одна історія на 3–4 середовища, щопонеділка інша, наприкінці трофей і щоденник.
   Зупинки зараховуються самі: дивимось, що з'явилося після старту в рюкзаку (SKR) і в журналі ігор (DANI). Нічого не надсилаємо.
   localStorage env-eksp = {v:1,cur:{k,w,t0,got:{номер:{t,id,n}},p:[адреси зупинок],end},log:[{k,w,t}]} — їде з рюкзаком, зникає з «Новим учнем».
   Нова історія — новий рядок у T (порядок = порядок тижнів). Поки експедиція триває, картка «✨ Що далі?» і меню 🎒 у середовищах ведуть назад сюди (site/skrynia.js). */
(function(){if(window.EKSP)return;
var KEY="env-eksp",MON=Date.UTC(2026,11,28),WK=6048e5;
var S=function(e,env,h,im,t,d,c){return{e:e,env:env,h:h,im:"/media/demo/"+im+".jpg",t:t,d:d,c:c}};
/* c — умова: {g:гра,n:скільки рядків журналу} або {k:[види],f:середовище,x:розширення}; z — місце свого звуку в грі */
var T=[
 {k:"ryba",e:"🐟",n:"Загадка Срібного озера",c:"#0b7285",st:"озера",
  p:"На Срібному озері риба клює як ніколи. Редакція «Біт-новин» шукає репортера, який розбереться, що там коїться. Схоже, це твоє завдання!",
  f:"Репортаж вийшов! Тепер усі знають, хто живе в Срібному озері, і знають це з твоїх чисел.",
  s:[S("👗","Ательє героя","/atelie/","atelie","Збери репортера в дорогу","Одягни героя для риболовлі й поклади його в рюкзак 🎒.",{k:["hero","frames"],f:"atelie"}),
   S("🎣","Рибалка","/rybalka/","rybalka","Злови 5 рибин","Кожна рибина потрапить у твій журнал: вага, швидкість друку й помилки.",{g:"ryb",n:5}),
   S("📊","ТаблиціЛаб","/seredovyshcha/tablytsi/?set=ihry_ryb","tablytsi","Покажи улов діаграмою","Твій улов уже в таблиці. Побудуй діаграму й натисни «🎒 Діаграму в рюкзак».",{k:["poster"],f:"tablytsi"}),
   S("🎬","МультСтудія 3D","/seredovyshcha/multstudiia/","multstudiia","Зніми репортаж","Постав репортера на сцену, діаграму зроби фоном («🌄 Сцена» → «Фон»), а героєві дай блоки «Помахати» й «Сказати».",{k:["film"],f:"multstudiia"})]},
 {k:"yarm",e:"🥕",n:"Ярмарок рекордів",c:"#2b8a3e",st:"ярмарку",
  p:"У суботу в місті ярмарок, а твоя ферма має місце в першому ряду. Лишилося виростити товар і довести покупцям, що він найкращий.",
  f:"Ярмарок удався! Черга стояла до твого прилавка, бо цифри на афіші справжні.",
  s:[S("🌱","Цифрова ферма","/ferma/","ferma","Збери 4 врожаї","Кожен зібраний лоток записується в журнал: вага й ціна.",{g:"ferma",n:4}),
   S("📊","ТаблиціЛаб","/seredovyshcha/tablytsi/?set=ihry_ferma","tablytsi","Порахуй виторг","Знайди найкращий лоток, побудуй діаграму й натисни «🎒 Діаграму в рюкзак».",{k:["poster"],f:"tablytsi"}),
   S("🪧","ДизайнЛаб","/seredovyshcha/dyzain/","dyzain","Зроби афішу ярмарку","Візьми діаграму з рюкзака, додай назву й ціни. Готову афішу поклади в рюкзак 🎒.",{k:["poster"],f:"dyzain"})]},
 {k:"hon",e:"🚲",n:"Нічна гонка",c:"#6741d9",st:"гонки",
  p:"Сьогодні вночі гонка, а диктор захрип. Тепер ти і гонщик, і голос змагань: запиши свій клич і виїжджай на старт.",
  f:"Фініш! Траса ще довго гудітиме твоїм голосом, а таблиця часу висить на видноті.",
  s:[S("🎙","МультСтудія 3D","/seredovyshcha/multstudiia/","multstudiia","Запиши свій клич","«🎙 Мої звуки» → запиши голос чи мелодію → 🎒 у рюкзак.",{k:["sound"],f:"multstudiia"}),
   S("🚲","Фрірайдер NY","/fririder/","fririder","Проїдь 4 рази зі своїм звуком","У гаражі відкрий «🎙 Звуки», постав свій запис і доїдь до фінішу 4 рази.",{g:"frid",n:4,z:"frid"}),
   S("📊","ТаблиціЛаб","/seredovyshcha/tablytsi/?set=ihry_frid","tablytsi","Склади таблицю часу","Знайди найшвидший заїзд, побудуй діаграму й натисни «🎒 Діаграму в рюкзак».",{k:["poster"],f:"tablytsi"}),
   S("🖥️","ПрезентаціяЛаб","/seredovyshcha/prezentatsiia/","prezentatsiia","Нагороди переможця","Два-три слайди: діаграма, найкращий час і слово переможця.",{k:["doc"],f:"prezentatsiia",x:".pptx"})]},
 {k:"kino",e:"🍿",n:"Прем'єра в місті",c:"#c2255c",st:"прем'єри",
  p:"У міському кінотеатрі вільний вечір. Потрібні герой, гра за мотивами фільму, сам фільм і афіша, щоб зала була повна.",
  f:"Зала повна! Фільм уже йде в кінотеатрі твого міста, а після нього всі грають у твою гру.",
  s:[S("🖍️","Барвинка","/barvynka/","barvynka","Намалюй зірку фільму","Придумай героя, якого ще ніхто не бачив, і поклади його в рюкзак 🎒.",{k:["hero"],f:"barvynka"}),
   S("🎮","ГраМайстерня 3D","/hramaisternia/","hramaisternia","Зроби гру про героя","Постав свого героя через «🎒 Мій герой», збудуй рівень і поклади гру в рюкзак.",{k:["game"],f:"hramaisternia"}),
   S("🎬","МультСтудія 3D","/seredovyshcha/multstudiia/","multstudiia","Зніми фільм","Герой на сцені, дві-три події й гучний фінал.",{k:["film"],f:"multstudiia"}),
   S("🪧","ДизайнЛаб","/seredovyshcha/dyzain/","dyzain","Намалюй афішу","Назва, герой і час показу. Готову афішу поклади в рюкзак 🎒.",{k:["poster"],f:"dyzain"})]}];
function get(){try{var o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&o.v===1){o.log=Array.isArray(o.log)?o.log:[];return o}}catch(e){}return{v:1,log:[]}}
function put(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(e){return false}}
var by=function(k){return T.filter(function(t){return t.k===k})[0]||null};
/* номер тижня від понеділка 28.12.2026 за місцевою датою учня */
function week(d){d=d||new Date();return Math.max(0,Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-MON)/WK))}
function plan(w){return T[Math.max(0,w)%T.length]}
function rows(g){try{var a=(JSON.parse(localStorage.getItem("env-dani")||"{}")||{})[g];return Array.isArray(a)?a:[]}catch(e){return[]}}
function own(g){try{return Object.keys((JSON.parse(localStorage.getItem("env-zvuk")||"{}")||{})[g]||{}).length>0}catch(e){return false}}
var kg=function(a){return String(Math.round(a.reduce(function(s,r){return s+(+r[2]||0)},0)*100)/100).replace(".",",")+" кг"};
/* стан зупинки: {ok,n,of,id,s} — s: чим закінчилась, словами */
function look(st,t0,L){var c=st.c;if(c.g){var a=rows(c.g).filter(function(r){return r[0]>=t0}),n=a.length,z=!c.z||own(c.z);
  return{ok:n>=c.n&&z,n:Math.min(n,c.n),of:c.n,nz:!z,s:c.g==="ryb"?"Улов: "+kg(a):c.g==="ferma"?"Урожай: "+kg(a):"Найкращий час: "+String(Math.min.apply(0,a.map(function(r){return+r[2]||999}))).replace(".",",")+" с"}}
 var r=L.filter(function(x){return c.k.indexOf(x.kind)>=0&&(x.from||x.open)===c.f&&x.t>=t0&&(!c.x||x.ext===c.x)&&!x.trophy})[0];return r?{ok:true,id:r.id,s:"«"+r.name+"»"}:{ok:false}}
var E={T:T,by:by,week:week,plan:plan,get:get,
 mon:function(w){return new Date(MON+w*WK)},
 start:function(k){var o=get(),t=by(k);o.cur={k:k,w:week(),t0:Date.now(),got:{},p:t.s.map(function(s){return s.h.split("?")[0]})};put(o);return o},
 /* перевірити зупинки → {o,t,st:[…],now:номер поточної або -1,fresh:[щойно зараховані],end:щойно завершено} */
 check:function(){var o=get(),c=o.cur,t=c&&by(c.k);if(!t)return Promise.resolve(null);
  return(window.SKR?SKR.list().catch(function(){return[]}):Promise.resolve([])).then(function(L){var fresh=[];o=get();c=o.cur;if(!c)return null;
   var st=t.s.map(function(s,i){var g=c.got[i],r=look(s,c.t0,L);if(!g&&r.ok){g=c.got[i]={t:Date.now(),id:r.id||"",n:r.s};fresh.push(i)}return g?{ok:true,id:g.id,s:g.n}:r}),
    now=st.findIndex(function(x){return!x.ok}),end=now<0&&!c.end;
   if(end){c.end=Date.now();o.log.push({k:c.k,w:c.w,t:c.end});o.log=o.log.slice(-60)}
   if(fresh.length||end)put(o);return{o:o,t:t,st:st,now:now,fresh:fresh,end:end}})},
 stamps:function(){var m={};get().log.forEach(function(x){m[x.k]=Math.max(m[x.k]||0,x.t)});return m},
 drop:function(){var o=get();delete o.cur;put(o)}};
window.EKSP=E})();
