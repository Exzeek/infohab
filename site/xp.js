/* XP і значки urokinfo — спільний шар для середовищ (kit.js), 3D-ігор (game_live.js), «Мого прогресу» й Пульта.
   Лише в цьому браузері (localStorage "ih-xp"), без акаунтів. Антиклікер: XP за ключ дається один раз —
   повтор того самого набору чи рівня додає лише різницю до кращого результату, а «занадто швидко» не дає нічого.
   У живому уроці шле в Пульт XP за цей урок (xp), загальний XP (xpa) і кількість значків (bd). */
(function(){
 if(window.XP)return;
 var K="ih-xp";
 function ld(){try{return JSON.parse(localStorage.getItem(K)||"null")||{}}catch(e){return{}}}
 function sv(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
 function day(t){var d=new Date(t||Date.now());return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
 /* рівні: скільки XP треба для кожного наступного */
 var LV=[0,40,100,180,280,400,550,730,940,1180,1450,1750,2100,2500,3000];
 function level(t){var i=0;while(i<LV.length-1&&t>=LV[i+1])i++;return{n:i+1,from:LV[i],to:LV[i+1]||null}}
 /* звання учня: 8 сходинок на 15 рівнів, від Новачка до Експерта (lv — з якого рівня звання) */
 var RANKS=[{lv:1,e:"🌱",n:"Новачок"},{lv:2,e:"📘",n:"Стажер"},{lv:4,e:"🧩",n:"Логік"},{lv:6,e:"💻",n:"Кодер"},
  {lv:8,e:"🛠️",n:"Інженер"},{lv:10,e:"🧠",n:"Архітектор"},{lv:12,e:"🚀",n:"Майстер"},{lv:14,e:"🏆",n:"Експерт"}];
 function rank(t){var n=level(t||0).n,i=0;while(i<RANKS.length-1&&n>=RANKS[i+1].lv)i++;var R=RANKS[i],N=RANKS[i+1];
  return{i:i,e:R.e,n:R.n,next:N?{e:N.e,n:N.n,lv:N.lv,xp:LV[N.lv-1]}:null}}
 /* серія — ТИЖНІ з роботою, не дні (інформатика 1–2 рази на тиждень): тиждень без роботи «заморожується»
    не частіше 1 разу на 4 тижні, а тижні канікул серію не рвуть */
 function mon(t){var d=new Date(t);d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
 function hol(d){var m=d.getMonth()+1,x=d.getDate();return m>=6&&m<=8||m===12&&x>=22||m===1&&x<=12||m===10&&x>=25||m===11&&x<=3||m===3&&x>=22&&x<=31}
 function streak(o){var W={};(o.days||[]).forEach(function(x){W[+mon(Date.parse(x+"T12:00:00"))]=1});var ks=Object.keys(W).map(Number).sort();if(!ks.length)return 0;
  var s=1,best=1,lastFreeze=-1e9,k=0;for(var i=1;i<ks.length;i++){var gap=Math.round((ks[i]-ks[i-1])/6048e5),ok=gap===1;
   if(!ok){var idle=0;for(var j=1;j<gap;j++){var dd=new Date(ks[i-1]+j*6048e5);if(!hol(dd))idle++}
    if(idle===0)ok=true;else if(idle===1&&i-lastFreeze>=4){ok=true;lastFreeze=i}}
   s=ok?s+1:1;if(s>best)best=s}return best}
 var S=function(o,id){return(o.src||{})[id]||0};
 var BADGES=[
  {id:"start",e:"🌱",n:"Перший крок",d:"Отримай перші XP",t:function(o){return(o.t||0)>0}},
  {id:"xp100",e:"💯",n:"Сотня",d:"Набери 100 XP",t:function(o){return(o.t||0)>=100}},
  {id:"xp500",e:"🚀",n:"Ракета",d:"Набери 500 XP",t:function(o){return(o.t||0)>=500}},
  {id:"xp1000",e:"👑",n:"Тисячник",d:"Набери 1000 XP",t:function(o){return(o.t||0)>=1000}},
  {id:"explorer",e:"🧭",n:"Дослідник",d:"Отримай XP у 5 різних середовищах чи іграх",t:function(o){return Object.keys(o.src||{}).length>=5}},
  {id:"perfect",e:"💎",n:"Без помилок",d:"Пройди набір чи рівень на ⭐⭐⭐ без жодної помилки",t:function(o){return!!(o.f&&o.f.perfect)}},
  {id:"fix",e:"🛠️",n:"Сам виправив",d:"Знайди свою помилку й виправ її без пропусків і підказок",t:function(o){return!!(o.f&&o.f.fix)}},
  {id:"streak3",e:"🔥",n:"Три тижні поспіль",d:"Працюй на сайті 3 тижні поспіль (1 пропущений тиждень на місяць і канікули не рахуються)",t:function(o){return streak(o)>=3}},
  {id:"kosmos",e:"🛰️",n:"Диспетчер Марса",d:"100 XP у Космодиспетчері",t:function(o){return S(o,"kosmos")>=100}},
  {id:"fortetsia",e:"🛡️",n:"Кібер-страж",d:"100 XP у Кібер-фортеці",t:function(o){return S(o,"fortetsia")>=100}},
  {id:"ferma",e:"🌾",n:"Агроном",d:"100 XP на Цифровій фермі",t:function(o){return S(o,"ferma")>=100}},
  {id:"rybalka",e:"🎣",n:"Рибалка",d:"60 XP у Рибалці",t:function(o){return S(o,"rybalka")>=60}},
  {id:"bug5",e:"🐞",n:"Мисливець на баги",d:"Розв'яжи 5 «Багів дня»",t:function(o){return Object.keys(o.k||{}).filter(function(k){return k.indexOf("bug:")===0}).length>=5}},
  {id:"week",e:"🗓️",n:"Виклик тижня",d:"Виконай виклик тижня",t:function(o){return Object.keys(o.wk||{}).length>0}},
  {id:"git",e:"🌿",n:"Хранитель версій",d:"60 XP у Git-тренажері: коміти, гілки, злиття",t:function(o){return S(o,"git")>=60}},
  {id:"cyber",e:"🔐",n:"Кібер-щит",d:"80 XP разом у КіберЩиті й Пошті: фішинг, паролі, 2FA",t:function(o){return S(o,"kibershchyt")+S(o,"poshta")>=80}},
  {id:"office",e:"🗂️",n:"Офісний профі",d:"XP у всіх трьох: документи, таблиці, презентації",t:function(o){return S(o,"dokument")>0&&S(o,"tablytsi")>0&&S(o,"prezentatsiia")>0}},
  {id:"net",e:"📡",n:"Мережевик",d:"XP і в ІнтернетЛабі, і в МережаЛабі",t:function(o){return S(o,"internet")>0&&S(o,"merezha")>0}},
  {id:"hra",e:"🎮",n:"Геймдизайнер",d:"Створи гру в ГраМайстерні на 10+ балів чек-листа й пройди її сам",t:function(o){return!!(o.f&&o.f.hra)}},
  {id:"bait",e:"☕",n:"Стажер «Байту»",d:"Пройди гілку кампанії «Стажер у кав'ярні «Байт»»",t:function(o){return!!(o.f&&o.f.bait)}}
 ];
 /* 🗓 Виклик тижня: один на тиждень для всіх (за номером тижня), бонус +50 XP і значок */
 var WEEK=[
  {e:"🚀",t:"Набери 60 XP у Космодиспетчері",src:"kosmos",need:60,u:"/kosmos/"},
  {e:"🛡️",t:"Набери 60 XP у Кібер-фортеці",src:"fortetsia",need:60,u:"/fortetsia/"},
  {e:"📶",t:"Збудуй Wi‑Fi без мертвих зон: 40 XP в ІнтернетЛабі",src:"internet",need:40,u:"/seredovyshcha/internet/?set=i7"},
  {e:"🎣",t:"Злови рибу на 40 XP у Рибалці",src:"rybalka",need:40,u:"/rybalka/"},
  {e:"🌱",t:"Набери 50 XP на Цифровій фермі",src:"ferma",need:50,u:"/ferma/"},
  {e:"🧭",t:"Отримай XP у 3 різних середовищах чи іграх",src:"*3",need:3,u:"/seredovyshcha/"},
  {e:"⭐",t:"Набери 150 XP за тиждень — будь-де",src:"*",need:150,u:"/seredovyshcha/"}];
 function wk(t){var d=new Date(t||Date.now());d.setHours(0,0,0,0);d.setDate(d.getDate()+3-(d.getDay()+6)%7);var y=new Date(d.getFullYear(),0,4);return d.getFullYear()+"-"+(1+Math.round(((d-y)/864e5-3+(y.getDay()+6)%7)/7))}
 function week(o){var id=wk(),n=+id.split("-")[1],W=WEEK[n%WEEK.length],mon=new Date();mon.setHours(0,0,0,0);mon.setDate(mon.getDate()-(mon.getDay()+6)%7);
  var L=(o.log||[]).filter(function(x){return x[0]>=+mon&&x[2]!=="week"}),have=W.src==="*3"?Object.keys(L.reduce(function(a,x){if(x[2])a[x[2]]=1;return a},{})).length:L.reduce(function(s,x){return W.src==="*"||x[2]===W.src?s+x[1]:s},0);
  return{id:id,e:W.e,t:W.t,u:W.u,need:W.need,have:Math.min(have,W.need),done:!!(o.wk&&o.wk[id])}}
 function check(o){o.b=o.b||{};var nw=[];BADGES.forEach(function(b){if(!o.b[b.id]&&b.t(o)){o.b[b.id]=Date.now();nw.push(b)}});return nw}
 /* XP за урок: усе, що отримано після входу в живий урок */
 function lessonXP(o){var L=null;try{L=JSON.parse(localStorage.getItem("live")||"null")}catch(e){}if(!L||!L.at)return null;
  return(o.log||[]).reduce(function(s,x){return x[0]>=L.at?s+x[1]:s},0)}
 function report(o){try{if(window.LIVE&&LIVE.report){var lx=lessonXP(o);if(lx!==null)LIVE.report({xp:lx,xpa:o.t||0,bd:Object.keys(o.b||{}).length})}}catch(e){}}
 /* ---- спливне «+20 XP» ---- */
 var css=".ihxp{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(20px);z-index:100001;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none;opacity:0;transition:.35s}"+
  ".ihxp.on{opacity:1;transform:translateX(-50%) translateY(0)}.ihxp div{background:#18202f;color:#fff;border-radius:999px;padding:8px 16px;font:800 15px Nunito,system-ui,sans-serif;box-shadow:0 8px 24px #0005;white-space:nowrap}"+
  ".ihxp{width:max-content;max-width:92vw}.ihxp div.ihb{white-space:normal;max-width:min(92vw,460px);box-sizing:border-box;border-radius:18px;text-align:center;line-height:1.35}.ihxp b{color:#ffb020}.ihxp .ihb{background:#fff;color:#18202f;border:3px solid #ffb020}.ihxp .ihb b.ihr{color:#8a4b00}@media (prefers-reduced-motion:reduce){.ihxp{transition:none}}";
 var tEl=null,tTm=null;
 function toast(add,nb,ru){if(!document.body)return;if(!document.getElementById("ihxpCss")){var s=document.createElement("style");s.id="ihxpCss";s.textContent=css;document.head.appendChild(s)}
  if(!tEl){tEl=document.createElement("div");tEl.className="ihxp";tEl.setAttribute("role","status");tEl.setAttribute("aria-live","polite");document.body.appendChild(tEl)}
  var o=ld(),L=level(o.t||0);
  var R=rank(o.t||0);
  tEl.innerHTML=(add?'<div><b>+'+add+' XP</b> · рівень '+L.n+' · '+R.e+' '+R.n+'</div>':"")+(ru?'<div class="ihb">🎖️ Нове звання: '+R.e+' <b class="ihr">'+R.n+'</b>!</div>':"")+nb.map(function(b){return'<div class="ihb">🏅 Новий значок: '+b.e+" "+b.n+"</div>"}).join("");
  requestAnimationFrame(function(){tEl.classList.add("on")});clearTimeout(tTm);tTm=setTimeout(function(){tEl.classList.remove("on")},nb.length||ru?4200:2400)}
 function toastMsg(t){toast(0,[]);if(tEl){tEl.innerHTML='<div class="ihb">'+t+'</div>';tEl.classList.add("on");clearTimeout(tTm);tTm=setTimeout(function(){tEl.classList.remove("on")},3800)}}
 /* 🧭 шлях учня (site/shliakh.js): кожна здача й перемога — подія. Рушій вантажимо лише тому, хто вже обрав клас чи вчиться за спільним ПК */
 function way(key,amt,src){try{var x={key:key,amt:amt,src:src||""};if(window.SHL)return SHL.on(x);if(!localStorage.getItem("env-shl")&&!localStorage.getItem("mb-list"))return;
  if(window.__shlQ)return void __shlQ.push(x);window.__shlQ=[x];var s=document.createElement("script"),b=(location.pathname.match(/^\/Exzeek\/infohab\/[^/]+(?=\/)/)||[""])[0];s.src=b+"/site/shliakh.js";document.head.appendChild(s)}catch(e){}}
 function commit(o,key,amt,src,flags,quiet){o.k=o.k||{};var had=o.k[key]||0,r0=rank(o.t||0).i;amt=Math.max(0,Math.round(amt));if(src!=="week")setTimeout(way,60,key,amt,src);
  var add=amt>had?amt-had:0;if(add){o.k[key]=amt;o.t=(o.t||0)+add;o.src=o.src||{};if(src)o.src[src]=(o.src[src]||0)+add;
   o.log=(o.log||[]).concat([[Date.now(),add,src||""]]).slice(-300);var dd=day();o.days=o.days||[];if(o.days.indexOf(dd)<0)o.days=o.days.concat([dd]).slice(-120)}
  if(add&&src!=="week"){var w=week(o);if(!w.done&&w.have>=w.need){o.wk=o.wk||{};o.wk[w.id]=Date.now();o.t+=50;add+=50;o.log=o.log.concat([[Date.now(),50,"week"]]);setTimeout(function(){toastMsg("🗓️ Виклик тижня виконано! +50 XP")},2600)}}
  if(flags){o.f=o.f||{};Object.keys(flags).forEach(function(f){if(flags[f])o.f[f]=1})}
  var nb=check(o),ru=rank(o.t||0).i>r0;sv(o);if(quiet){quiet.nb=quiet.nb.concat(nb);quiet.ru=quiet.ru||ru}else if(add||nb.length)toast(add,nb,ru);if(add||nb.length)report(o);return add}
 window.XP={
  /* найкращий результат за ключем: XP = amt, повтор додає лише приріст */
  gain:function(key,amt,src,flags){var r=commit(ld(),key,amt,src,flags);/* пройдено рівень чи набір: site/vidhuk.js може спитати «як тобі?» */try{window.dispatchEvent(new CustomEvent("ih-done",{detail:{key:key,src:src||""}}))}catch(e){}return r},
  /* кілька нагород разом (острови, пройдені раніше): [[ключ, xp]…], одне спільне «+N XP» */
  gainAll:function(list,src){var q={nb:[],ru:false},sum=0;list.forEach(function(x){sum+=commit(ld(),x[0],x[1],src,null,q)});if(sum||q.nb.length)toast(sum,q.nb,q.ru);return sum},
 /* лічильник із денною стелею (Рибалка): +step до cap за день */
  bump:function(key,step,cap,src){var o=ld(),k=key+":"+day();o.k=o.k||{};return commit(o,k,Math.min(cap,(o.k[k]||0)+step),src)},
  get:ld,level:level,rank:rank,ranks:RANKS,week:function(){return week(ld())},badges:BADGES,streak:function(){return streak(ld())},lesson:function(){return lessonXP(ld())},
  report:function(){report(ld())}
 };
 /* ігрова біблія п.12: пропущений тиждень нічого не «спалює». Після перерви ≥ 7 днів — один раз за тиждень —
    вітаємо й показуємо, що нового (виклик тижня), а не «серію втрачено» */
 function back(o){var d=(o.days||[]).slice().sort(),last=d[d.length-1];if(!last)return null;var gap=Math.floor((Date.now()-Date.parse(last+"T12:00:00"))/864e5);
  if(gap<7||o.bk===wk())return null;return{days:gap,best:streak(o),w:week(o)}}
 window.XP.back=function(){return back(ld())};
 /* перенесення прогресу на інший пристрій: прогрес з іншого браузера ДОДАЄТЬСЯ до цього (кращий результат за кожним ключем), нічого не стирає */
 window.XP.merge=function(m){if(!m||typeof m!=="object")return 0;var o=ld(),add=0;o.k=o.k||{};
  Object.keys(m.k||{}).forEach(function(key){var v=+m.k[key]||0,h=o.k[key]||0;if(v>h){add+=v-h;o.k[key]=v}});
  o.wk=o.wk||{};Object.keys(m.wk||{}).forEach(function(w){if(!o.wk[w]){o.wk[w]=m.wk[w];add+=50}});
  o.t=(o.t||0)+add;o.src=o.src||{};Object.keys(m.src||{}).forEach(function(x){o.src[x]=Math.max(o.src[x]||0,+m.src[x]||0)});
  o.f=o.f||{};Object.keys(m.f||{}).forEach(function(x){o.f[x]=1});
  o.days=Array.from(new Set((o.days||[]).concat(Array.isArray(m.days)?m.days.filter(function(d){return/^\d{4}-\d\d-\d\d$/.test(d)}):[]))).sort().slice(-120);
  o.log=(o.log||[]).concat(Array.isArray(m.log)?m.log.filter(Array.isArray):[]).sort(function(a,b){return a[0]-b[0]}).slice(-300);
  o.b=o.b||{};Object.keys(m.b||{}).forEach(function(x){if(!o.b[x])o.b[x]=m.b[x]});check(o);sv(o);report(o);return add};
 setTimeout(function(){var o=ld(),b=back(o);if(!b||!document.body)return;o.bk=wk();sv(o);
  toastMsg("👋 З поверненням! Нічого не згоріло"+(b.best>1?" — найдовша серія "+b.best+" тиж. збережена":"")+". Нове цього тижня: "+b.w.e+" "+b.w.t+" (+50 XP)");if(tEl){clearTimeout(tTm);tTm=setTimeout(function(){tEl.classList.remove("on")},7000)}},1200);
 /* у живому уроці — одразу показати Пульту, скільки вже є */
 setTimeout(function(){report(ld())},1500);
})();
/* 💬 відгук учня на паузі (site/vidhuk.js) */
(function(){if(window.__vh||document.getElementById("vhJs"))return;var s=document.createElement("script"),b=(location.pathname.match(/^\/Exzeek\/infohab\/[^/]+(?=\/)/)||[""])[0];s.id="vhJs";s.src=b+"/site/vidhuk.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();
