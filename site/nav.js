/* Спільна шапка urokinfo: меню + поле коду. Підключення: <script src="/site/nav.js" defer></script> */
(function(){
  window.UFBgo=window.UFBgo||function(t){if(window.UFB)return UFB.open(t);var s=document.createElement("script");s.src="/site/feedback.js";s.onload=function(){UFB.open(t)};document.head.appendChild(s)};
  var P=location.pathname,css=document.createElement("style");
  css.textContent='.un{display:block;gap:0;position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--un-bg,#fff) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--un-line,#e3e6ee);font:600 15px/1.2 Nunito,system-ui,sans-serif}'+
  '.un>div{max-width:1200px;margin:0 auto;padding:8px 14px;display:flex;align-items:center;gap:6px}'+
  '.un .b{font:800 15px Unbounded,Nunito,system-ui,sans-serif;color:var(--un-ink,#1b1e28);text-decoration:none;margin-right:8px;white-space:nowrap}.un .b span{color:#c2255c}'+
  '.un nav{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0}.un nav::-webkit-scrollbar{display:none}'+
  '.un nav a{padding:8px 11px;border-radius:999px;color:var(--un-mut,#5c6375);text-decoration:none;white-space:nowrap}.un nav a:hover{color:var(--un-ink,#1b1e28);background:var(--un-hov,#eef0f6)}'+
  '.un nav a[aria-current]{color:var(--un-ink,#1b1e28);background:var(--un-hov,#eef0f6);font-weight:800}'+
  '.un .ux{flex:none;border:1px solid var(--un-line,#d6d9e3);background:var(--un-bg,#fff);color:var(--un-ink,#1b1e28);border-radius:10px;padding:6px 10px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer}.un .ux:hover{background:var(--un-hov,#eef0f6)}'+
  '.uf{border-top:1px solid var(--un-line,#e3e6ee);margin-top:30px;font:14px/1.6 Nunito,system-ui,sans-serif;color:var(--un-mut,#5c6375);background:var(--un-bg,#fff)}.uf>div{max-width:1200px;margin:0 auto;padding:18px 14px 26px;display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center}.uf a{color:inherit;font-weight:700}.uf .sp{flex:1}'+
  '@media print{.un,.uf{display:none!important}}'+
  '.un form{display:flex;gap:0;flex:none;position:relative}.un input{width:74px;padding:7px 9px;border:1px solid var(--un-line,#d6d9e3);border-right:0;border-radius:10px 0 0 10px;font:700 15px ui-monospace,Menlo,monospace;background:var(--un-bg,#fff);color:var(--un-ink,#1b1e28)}'+
  '.un button{border:1px solid #c2255c;background:#c2255c;color:#fff;border-radius:0 10px 10px 0;padding:7px 10px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer}'+
  '.un .m{position:absolute;right:0;top:110%;background:#1b1e28;color:#fff;font-size:13px;padding:6px 10px;border-radius:8px;white-space:nowrap;display:none}.un .m.on{display:block}'+
  '@media (prefers-color-scheme:dark){.un,.uf{--un-bg:#14161e;--un-ink:#eef0f5;--un-mut:#a3a9b8;--un-line:#2c3040;--un-hov:#232634}.un .b span{color:#f06595}}'+
  '.un .un-s{display:none}@media (max-width:560px){.un nav,.un #unFs,.un #unSh,.un #unInst{display:none}.un .b{margin-right:auto}.un>div{padding:8px 12px;gap:6px}.un form{flex:none}}'+
  '@media screen and (min-width:561px) and (max-width:1130px){.un .un-f{display:none}.un .un-s{display:inline}.un nav a{padding:8px 8px;order:3}.un nav a[href="/"],.un nav a[href="/vse/?t=game"]{order:1}.un nav a[href="/skrynia/"]{order:2}.un .b{margin-right:2px}}@media screen and (min-width:561px) and (max-width:900px){.un #unFs,.un #unSh{display:none}}@media screen and (min-width:561px) and (max-width:800px){.un nav a{padding:8px 6px}}'; /* планшет: «Рюкзак» одразу в шапці, а не за краєм */
  document.head.appendChild(css);
  var L=[["/","Уроки","Уроки",/^\/($|\d+-klas|10-11-klas|matematyka|chytannia)/],["/vse/?t=game","Ігри","Ігри",/^\/vse\/.*t=game|^\/(ferma|fortetsia|kosmos|rybalka|infobytva|hramaisternia|fririder|infodvobii|atelie)\//],["/seredovyshcha/","Середовища","Середов.",/^\/seredovyshcha\//],["/vse/","Усі матеріали","Усе",/^\/vse\/(?!.*t=game)/],["/galereia/","Галерея","Галерея",/^\/galereia\//],["/vchyteliu/","Кабінет учителя","Вчителю",/^\/(vchyteliu|provesty|kody|konstruktor|start|tyzhden|pult|zhurnal|ktp)\//],["/skrynia/","Мій рюкзак","Рюкзак",/^\/(progres|skrynia)\//]];
  var h=document.createElement("header");h.className="un";
  h.innerHTML='<div><a class="b" href="/">urok<span>info</span></a><nav aria-label="Головне меню">'+L.map(function(x){return '<a href="'+x[0]+'"'+(x[0]==="/vse/"?' class="un-wide"':'')+(x[3].test(P+location.search)?' aria-current="page"':'')+'><span class="un-f">'+x[1]+'</span><span class="un-s">'+x[2]+'</span></a>'}).join("")+
   '</nav><button type="button" class="ux" id="unInst" hidden title="Встановити як застосунок">⬇ Встановити</button><button type="button" class="ux" id="unSh" title="Поділитися сайтом" aria-label="Поділитися сайтом" aria-haspopup="dialog">📤</button><button type="button" class="ux" id="unPj" data-uproj aria-pressed="false" title="Режим проектора: крупніше й контрастніше" aria-label="Режим проектора">🔆</button><button type="button" class="ux" id="unFs" title="Повний екран (Esc — вийти)" aria-label="Повний екран">⛶</button><form role="search" aria-label="Перейти за кодом"><input inputmode="numeric" enterkeyhint="go" maxlength="5" placeholder="код" aria-label="Код уроку чи гри"><button type="submit">→</button><span class="m" role="status"></span></form></div>';
  document.body.insertBefore(h,document.body.firstChild);
  /* телефон: чотири кнопки внизу, решта розділів — під «Ще» */
  (function(){var Q=P+location.search,cs=document.createElement("style");
   cs.textContent='.unb,.unm{display:none}@media screen and (max-width:560px){body{padding-bottom:calc(66px + env(safe-area-inset-bottom))!important}'+
   '.unb{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;padding:4px 6px calc(4px + env(safe-area-inset-bottom));background:var(--un-bg,#fff);border-top:1px solid var(--un-line,#d6d9e3);font:700 13px/1.2 Nunito,system-ui,sans-serif}'+
   '.unb>*{flex:1 1 0;min-width:0;min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;border-radius:14px;background:none;color:var(--un-mut,#5c6375);text-decoration:none;font:inherit;cursor:pointer}.unb i{font-style:normal;font-size:21px;line-height:1.15}'+
   '.unb [aria-current],.unb [aria-expanded=true]{background:var(--un-hov,#eef0f6);color:var(--un-ink,#1b1e28);font-weight:800}'+
   '.unm.on{display:block;position:fixed;inset:0;z-index:59;background:#0007}.unm>div{position:absolute;left:0;right:0;bottom:0;max-height:82vh;overflow:auto;padding:16px 14px calc(76px + env(safe-area-inset-bottom));border-radius:22px 22px 0 0;background:var(--un-bg,#fff);display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
   '.unm a,.unm button{display:flex;align-items:center;gap:8px;min-height:52px;padding:8px 12px;border:1px solid var(--un-line,#d6d9e3);border-radius:14px;background:none;color:var(--un-ink,#1b1e28);font:700 15px/1.25 Nunito,system-ui,sans-serif;text-align:left;text-decoration:none}.unm [hidden]{display:none}.unm .w{grid-column:1/-1;background:#c2255c;border-color:#c2255c;color:#fff;font-weight:800}}'+
   '@media screen and (max-width:560px){#glFab,#toast,#hraT,#zalT,#s2pc{bottom:calc(76px + env(safe-area-inset-bottom))!important}}'+
   '@media (prefers-color-scheme:dark){.unb,.unm{--un-bg:#14161e;--un-ink:#eef0f5;--un-mut:#a3a9b8;--un-line:#2c3040;--un-hov:#232634}}@media print{.unb,.unm{display:none!important}}';
   document.head.appendChild(cs);
   var b=document.createElement("nav"),m=document.createElement("div");b.className="unb";b.setAttribute("aria-label","Меню внизу");m.className="unm";m.id="unM";
   b.innerHTML=[["/","📘","Уроки",0],["/vse/?t=game","🎮","Ігри",1],["/seredovyshcha/","🧪","Середовища",2]].map(function(x){return'<a href="'+x[0]+'"'+(L[x[3]][3].test(Q)?' aria-current="page"':'')+'><i aria-hidden="true">'+x[1]+'</i>'+x[2]+'</a>'}).join("")+'<button type="button" aria-expanded="false" aria-controls="unM"><i aria-hidden="true">☰</i>Ще</button>';
   m.innerHTML='<div role="dialog" aria-label="Інші розділи"><a class="w" href="/vchyteliu/">🧑‍🏫 Кабінет учителя</a><a href="/skrynia/">🎒 Мій рюкзак</a><a href="/ekspedytsiia/">🧭 Експедиція тижня</a><a href="/vse/">📚 Усі матеріали</a><a href="/galereia/">🖼️ Галерея</a><a href="/tyzhden/">📅 Мій тиждень</a><a href="/pult/">📡 Пульт уроку</a><a href="/kody/">🔢 Усі коди</a><button type="button" data-sh>📤 Поділитися</button><button type="button" data-in hidden>⬇ Встановити</button><a href="/yak-korystuvatysia/">❓ Як користуватися</a></div>';
   document.body.appendChild(m);document.body.appendChild(b);
   var k=b.querySelector("button"),op=function(o){m.classList.toggle("on",o);k.setAttribute("aria-expanded",o);if(o)m.querySelector("a").focus({preventScroll:true})};
   k.onclick=function(){op(!m.classList.contains("on"))};m.onclick=function(e){if(e.target===m)op(false);if(e.target.closest("[data-sh]")){op(false);h.querySelector("#unSh").click()}};
   document.addEventListener("keydown",function(e){if(e.key==="Escape"&&m.classList.contains("on")){op(false);k.focus()}})})();document.documentElement.classList.remove("ub-w"); /* .ub-w — місце під шапку, tools/bar_space.py */
  (function(){var d=new Date(),m=d.getMonth();if(m===11||m===0&&d.getDate()<=29||/[?&]season=/.test(location.search)){var z=document.createElement("script");z.src="/site/season.js?v=3";z.defer=true;document.head.appendChild(z)}})();
  var f=h.querySelector("form"),i=h.querySelector("input"),m=h.querySelector(".m"),C=null;
  function say(t){m.textContent=t;m.classList.add("on");setTimeout(function(){m.classList.remove("on")},2500)}
  f.onsubmit=function(e){e.preventDefault();var c=i.value.replace(/\D/g,"");if(c.length<3){say("У коді 3, 4 або 5 цифр");return}
    if(c.length===5){location.href="/klas/?c="+c;return}
    var go=function(){if(C[c])location.href=C[c];else say("Код "+c+" не знайдено")};
    if(C)go();else fetch("/site/codes.json").then(function(r){return r.json()}).then(function(j){C=j;go()}).catch(function(){location.href="/"+c+"/"})};

  /* 📤 поділитися сайтом: посилання, месенджери, QR на весь екран */
  (function(){var sb=h.querySelector("#unSh");if(!sb)return;
   var U="https://urokinfo.com.ua/",TX="Безкоштовні інтерактивні уроки інформатики для 2–11 класів: тренажери, ігри, Пульт уроку. Без реєстрації, збережені уроки працюють без інтернету.";
   sb.onclick=function(){
    if(navigator.share&&matchMedia("(pointer:coarse)").matches){navigator.share({title:"urokinfo.com.ua",text:TX,url:U}).catch(function(){});return}
    var old=document.getElementById("unShD");if(old){old.remove();return}
    var d=document.createElement("div");d.id="unShD";d.setAttribute("role","dialog");d.setAttribute("aria-label","Поділитися сайтом");
    d.style.cssText="position:fixed;top:58px;right:12px;z-index:10001;width:min(340px,calc(100vw - 24px));background:var(--surface,#fff);color:var(--ink,#1b1e28);border:1px solid var(--line,#d9dce6);border-radius:18px;box-shadow:0 16px 40px #0003;padding:14px;font:600 15px/1.4 Nunito,system-ui,sans-serif";
    var e=encodeURIComponent,bt="display:block;width:100%;text-align:left;margin:0 0 6px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#d9dce6);background:var(--bg,#f5f6fa);color:inherit;font:700 15px Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer";
    d.innerHTML='<b style="display:block;font-size:16px;margin-bottom:8px">📤 Поділитися сайтом</b>'+
     '<button type="button" id="shC" style="'+bt+'">🔗 Копіювати посилання</button>'+
     '<a target="_blank" rel="noopener" style="'+bt+'" href="https://t.me/share/url?url='+e(U)+'&text='+e(TX)+'">✈️ Telegram</a>'+
     '<a target="_blank" rel="noopener" style="'+bt+'" href="viber://forward?text='+e(TX+" "+U)+'">💬 Viber</a>'+
     '<a target="_blank" rel="noopener" style="'+bt+'" href="https://www.facebook.com/sharer/sharer.php?u='+e(U)+'">📘 Facebook</a>'+
     '<button type="button" id="shQ" style="'+bt+'">🔳 QR-код на весь екран</button>';
    document.body.appendChild(d);
    function close(ev){if(!d.contains(ev.target)&&ev.target!==sb){d.remove();document.removeEventListener("click",close,true)}}
    setTimeout(function(){document.addEventListener("click",close,true)},0);
    d.querySelector("#shC").onclick=function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(U):Promise.reject()).then(function(){b.textContent="✓ Скопійовано: urokinfo.com.ua"}).catch(function(){prompt("Скопіюйте посилання:",U)})};
    d.querySelector("#shQ").onclick=function(){d.remove();var o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:10002;background:#fff;color:#1b1e28;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vh;cursor:pointer;font-family:Unbounded,Nunito,system-ui,sans-serif";
     o.innerHTML='<img src="/site/qr-site.svg" alt="QR-код сайту" style="width:min(62vh,80vw);height:auto"><div style="font:800 clamp(28px,6vh,64px)/1.1 Unbounded,Nunito,sans-serif">urokinfo.com.ua</div><div style="font:600 18px Nunito,sans-serif;color:#5c6375">Натисніть будь-де, щоб закрити</div>';
     o.onclick=function(){o.remove()};document.addEventListener("keydown",function k(ev){if(ev.key==="Escape"){o.remove();document.removeEventListener("keydown",k)}});document.body.appendChild(o)}}})();
  /* режим проектора (site/proj.js) */
  (function(){var pb=h.querySelector("#unPj");function load(cb){if(window.UPROJ)return cb&&cb();var x=document.createElement("script");x.src="/site/proj.js";x.onload=function(){cb&&cb()};document.head.appendChild(x)}
   var on=false;try{on=localStorage.getItem("u-proj")==="1"}catch(e){}if(on)load(function(){UPROJ.sync()});
   if(pb)pb.onclick=function(){load(function(){UPROJ.toggle()})}})();
  /* повний екран */
  var fb=h.querySelector("#unFs");if(!document.fullscreenEnabled)fb.hidden=true;
  fb.onclick=function(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(function(){})};
  /* встановлення (PWA) */
  var ib=h.querySelector("#unInst"),dp=null;
  /* меню не вміщується поруч із «Встановити» — лишаємо від кнопки значок, щоб «Мій рюкзак» не обрізало */
  function fit(){if(ib.hidden)return;var nv=h.querySelector("nav");ib.textContent="⬇ Встановити";ib.setAttribute("aria-label","Встановити як застосунок");if(nv.scrollWidth>nv.clientWidth+1)ib.textContent="⬇"}
  addEventListener("resize",fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e;ib.hidden=false;fit();var q=document.querySelector('.unm [data-in]');if(q){q.hidden=false;q.onclick=function(){ib.click();q.hidden=true}}});
  ib.onclick=function(){if(!dp)return;dp.prompt();dp.userChoice.finally(function(){dp=null;ib.hidden=true})};
  addEventListener("appinstalled",function(){ib.hidden=true});
  if("serviceWorker" in navigator&&!window.__ihUpd&&!document.querySelector('script[src^="/site/upd.js"]')){var ihU=document.createElement("script");ihU.src="/site/upd.js?v=2";ihU.defer=true;document.head.appendChild(ihU)}
  /* футер */
  var d=new Date(document.lastModified),ft=document.createElement("footer");ft.className="uf";
  ft.innerHTML='<div><a href="/pro-proekt/">Про проєкт</a><a href="/spivpratsia/">🤝 Співпраця</a><a href="/spivpratsia/#pidtrymka">💛 Підтримати проєкт</a><a href="/yak-korystuvatysia/">Як користуватися</a><a href="/batkam/">Батькам</a><a href="/vchyteliu/">Кабінет учителя</a><a href="/start/">Старт за 5 хвилин</a><a href="/tyzhden/">Мій тиждень</a><a href="/konstruktor/">Конструктор уроку</a><a href="/vse/">Бібліотека</a><a href="/tema/">Теми</a><a href="/kody/">Усі коди</a><a href="/galereia/">Галерея робіт</a><a href="/dani/">Дані учнів</a><a href="#" onclick="UFBgo(\'bug\');return false">🐞 Повідомити про помилку</a><a href="#" onclick="UFBgo(\'idea\');return false">💡 Запропонувати ідею</a><a href="#" onclick="UFBgo(\'adult\');return false">👪 Відгук батьків</a><a href="#" onclick="UFBgo(\'teacher\');return false">🍎 Відгук учителя</a><span class="sp"></span><span>urokinfo.com.ua · оновлено '+(isNaN(d)?"":d.toLocaleDateString("uk-UA"))+'</span></div><div class="ufd" style="font-size:13px;margin-top:6px">© urokinfo.com.ua · Незалежний освітній проєкт, не є офіційним продуктом видавництв шкільних підручників. <a href="/pro-proekt/#prava">Авторські права</a></div>';
  document.body.appendChild(ft);
  /* соцмережі: посилання лише тут (порожня адреса — кнопку не показуємо) */
  var SO=[["ig","📸 Instagram","https://www.instagram.com/urokinfo/","#d6249f"],["tt","🎵 TikTok","https://www.tiktok.com/@urokinfo","#111"],["fb","📘 Facebook","https://www.facebook.com/urokinfo","#1466d6"],["th","🧵 Threads","https://www.threads.com/@urokinfo","#000"],["tg","✈️ Telegram","","#229ed9"],["yt","▶️ YouTube","","#ff0033"]].filter(function(x){return x[2]});
  window.USOC=SO;
  if(SO.length){
   var sb=function(w){return SO.map(function(x){return '<a class="usb" data-s="'+x[0]+'" data-w="'+w+'" href="'+x[2]+'" target="_blank" rel="noopener" style="--sc:'+x[3]+'">'+x[1]+'</a>'}).join("")};
   var sc=document.createElement("style");sc.textContent='.usb{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;background:var(--sc);color:#fff!important;font:800 15px Nunito,system-ui,sans-serif;text-decoration:none;white-space:nowrap}.usb:hover{filter:brightness(1.1)}.uf .ufs{padding-top:0;padding-bottom:6px}.uf .ufs .usb{padding:5px 12px;font-size:14px}'+
    '.usoc{background:linear-gradient(120deg,#5b3cc4,#7b5cf0);color:#fff;border-radius:24px;padding:24px;margin:34px 0 10px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px}.usoc[hidden]{display:none}.usoc h2{font:800 clamp(20px,3vw,26px)/1.2 Unbounded,sans-serif;margin:0 0 6px;color:#fff}.usoc h2 b{color:#ffd23f}.usoc p{margin:0;font-size:16px;opacity:.95}.usoc .ust{flex:1 1 320px}.usoc .usl{display:flex;flex-wrap:wrap;gap:8px}.usoc .usb{background:#fff;color:#1b1e28!important;padding:11px 18px;font-size:16px;box-shadow:0 6px 18px #0002}';
   document.head.appendChild(sc);
   var fr=document.createElement("div");fr.className="ufs";fr.innerHTML='<b>🔔 Підпишіться на urokinfo — нові уроки щотижня:</b>'+sb("foot");ft.insertBefore(fr,ft.lastChild);
   var hb=document.getElementById("usoc");if(hb){hb.querySelector(".usl").innerHTML=sb("home");hb.hidden=false}
   document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(".usb");if(!a)return;try{window.goatcounter&&goatcounter.count({path:"soc-"+a.dataset.s+"-"+a.dataset.w,title:"Соцмережі: "+a.dataset.s,event:true})}catch(_){}});
  }
})();
/* 💻 «Надіслати собі на комп'ютер» — для вчителів, які відкрили сайт з телефона */
(function(){try{
if(window.__s2pc)return;window.__s2pc=1;
var mob=matchMedia("(pointer:coarse)").matches&&innerWidth<820;if(!mob)return;
if(/^\/(a|klas|pult)\//.test(location.pathname))return;
if(sessionStorage.getItem("s2pc-x")||localStorage.getItem("s2pc-done"))return;
function ev(n){try{window.goatcounter&&goatcounter.count({path:"s2pc-"+n,title:"Надіслати на ПК: "+n,event:true})}catch(e){}}
function url(){return location.origin+location.pathname+"?utm_campaign=s2pc"}
function go(){var b=document.createElement("div");b.id="s2pc";
 b.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:9990;display:flex;align-items:center;gap:4px;background:#1b1e28;color:#fff;border-radius:999px;padding:4px 4px 4px 14px;box-shadow:0 6px 20px #0005;font:800 15px Nunito,system-ui,sans-serif;max-width:calc(100% - 24px)";
 b.innerHTML='<button type="button" class="s2-go" style="all:unset;cursor:pointer;padding:8px 4px;white-space:nowrap">💻 Надіслати собі на комп\'ютер</button><button type="button" class="s2-x" aria-label="Закрити" style="all:unset;cursor:pointer;padding:8px 12px;opacity:.7">✕</button>';
 document.body.appendChild(b);
 b.querySelector(".s2-x").onclick=function(){b.remove();try{sessionStorage.setItem("s2pc-x","1")}catch(e){}};
 b.querySelector(".s2-go").onclick=function(){ev("open");var u=url(),t="urokinfo — інтерактивні уроки інформатики: відкрити на комп'ютері";
  if(navigator.share){navigator.share({title:t,text:"Відкрити на комп'ютері перед уроком 👉",url:u}).then(function(){done();ev("share")}).catch(function(){})}else panel(u,t)}}
function done(){try{localStorage.setItem("s2pc-done","1")}catch(e){}var b=document.getElementById("s2pc");if(b)b.remove()}
function panel(u,t){var w=document.createElement("div");w.style.cssText="position:fixed;inset:0;z-index:9995;background:#0008;display:flex;align-items:flex-end;justify-content:center";
 var e=encodeURIComponent,L=[["✈️ Telegram","https://t.me/share/url?url="+e(u)+"&text="+e(t)],["💜 Viber","viber://forward?text="+e(t+" "+u)],["✉️ Пошта","mailto:?subject="+e(t)+"&body="+e(u)]];
 w.innerHTML='<div style="background:#fff;color:#1b1e28;border-radius:20px 20px 0 0;padding:18px;width:100%;max-width:520px;font:16px/1.45 Nunito,system-ui,sans-serif"><b style="font-size:18px">Надіслати посилання собі</b><p style="margin:4px 0 12px;color:#5c6375">Відкриєте на комп\'ютері в кабінеті — і одразу до уроку.</p>'+
  L.map(function(x){return '<a href="'+x[1]+'" target="_blank" rel="noopener" style="display:block;padding:12px 14px;margin:0 0 8px;border:2px solid #e3e6ee;border-radius:14px;color:#1b1e28;text-decoration:none;font-weight:800">'+x[0]+'</a>'}).join("")+
  '<button type="button" class="cp" style="width:100%;padding:12px;border:2px solid #e3e6ee;border-radius:14px;background:#fff;font:800 16px Nunito,sans-serif;color:#1b1e28">📋 Скопіювати посилання</button><p style="margin:10px 0 0;font-size:14px;color:#5c6375">Або просто наберіть на комп\'ютері <b>urokinfo.com.ua</b></p></div>';
 document.body.appendChild(w);w.onclick=function(x){if(x.target===w)w.remove()};
 [].forEach.call(w.querySelectorAll("a"),function(a){a.addEventListener("click",function(){ev("link");done();setTimeout(function(){w.remove()},300)})});
 w.querySelector(".cp").onclick=function(){var me=this;try{navigator.clipboard.writeText(u).then(function(){me.textContent="✅ Скопійовано";ev("copy");done();setTimeout(function(){w.remove()},900)})}catch(e){}}}
function tch(){var p=location.pathname;if(p==="/"||p==="/index.html"){var m=document.getElementById("m-t");return !!(m&&m.getAttribute("aria-pressed")==="true")}return /^\/(start|vchyteliu|tema|vse|kody|konstruktor|pro-proekt|[0-9]{1,2}-?[0-9]*-klas)\b/.test(p)}
function tryGo(){if(document.getElementById("s2pc"))return;if(tch())go()}
setTimeout(tryGo,2500);document.addEventListener("click",function(e){if(e.target&&e.target.id==="m-t")setTimeout(tryGo,1200)});
}catch(e){}})();
/* Екранна клавіатура на телефоні: тримаємо поле вводу видимим, ховаємо зайві панелі (клас html.kbd-open, змінна --kb) */
(function(){var vv=window.visualViewport;if(!vv||window.__kbdv)return;window.__kbdv=1;var R=document.documentElement,last=0;
function view(){var a=document.activeElement;if(!a||a===document.body)return;var t=a,st=getComputedStyle(a);
 if(st.opacity==="0"||a.offsetWidth<4||st.pointerEvents==="none")t=document.querySelector(".target,#tgt,.tgt,.typ,.xdoc,#area,.stage,main")||a;
 setTimeout(function(){try{t.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}},80)}
function fixed(on){var a=document.activeElement;if(on){[].forEach.call(document.querySelectorAll("body *"),function(el){if(el.offsetParent===null&&getComputedStyle(el).position!=="fixed")return;var st=getComputedStyle(el);if(st.position!=="fixed"||el.contains(a)||el.offsetHeight>innerHeight*.5)return;el.setAttribute("data-kbh",el.style.visibility||"");el.style.visibility="hidden"})}else{[].forEach.call(document.querySelectorAll("[data-kbh]"),function(el){el.style.visibility=el.getAttribute("data-kbh");el.removeAttribute("data-kbh")})}}
function upd(){var kb=Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop));R.style.setProperty("--kb",kb+"px");var open=kb>120&&matchMedia("(pointer:coarse)").matches;
 if(open!==R.classList.contains("kbd-open")){R.classList.toggle("kbd-open",open);fixed(open);if(open)view()}else if(open&&Math.abs(kb-last)>60)view();last=kb}
vv.addEventListener("resize",upd);vv.addEventListener("scroll",upd);document.addEventListener("focusin",function(){setTimeout(upd,350)});})();
/* Лічильник відвідувань GoatCounter: без cookies і без персональних даних. Вмикається, коли GC_ON=true. */
/* Події для аналітики (GoatCounter, без cookies і персональних даних) + журнал помилок JS */
(function(){if(window.UE)return;var Q=[],sent={};
 function flush(){if(!(window.goatcounter&&goatcounter.count))return false;while(Q.length){var x=Q.shift();try{goatcounter.count({path:x.p,title:x.t,event:true})}catch(e){}}return true}
 window.UE=function(name,title,once){if(!/urokinfo\.com\.ua$/.test(location.hostname))return;var k=name+"|"+(title||"");if(once!==false&&sent[k])return;sent[k]=1;Q.push({p:name,t:title||name});if(!flush()){var n=0,iv=setInterval(function(){if(flush()||++n>40)clearInterval(iv)},500)}};
 var ne=0;function err(m,src){if(ne>=3)return;m=String(m||"").slice(0,90);if(!m||/Script error|ResizeObserver|extension|chrome-extension|Java object is gone|Java bridge method/i.test(m+src))return;ne++;UE("err"+location.pathname,m)}
 addEventListener("error",function(e){if(e&&e.message)err(e.message,e.filename||"")});
 addEventListener("unhandledrejection",function(e){var r=e&&e.reason;if(r&&/db |auth |Failed to fetch|NetworkError|Load failed/i.test(String(r.message||r)))return;err("promise: "+(r&&r.message||r),"")});
 document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest(".skipb,.skipb2,.kskip,#kSubmit,a[href*=\"entry.1997531456\"]");if(!t)return;
  if(t.matches(".skipb,.skipb2"))UE("ev-skip-lesson",location.pathname,false);else if(t.matches(".kskip"))UE("ev-skip-env",location.pathname,false);else if(t.id==="kSubmit")UE("ev-env-submit",location.pathname);else UE("ev-send-teacher",location.pathname)},true);
})();
(function(){var GC_ON=true,GC="https://urokinfo.goatcounter.com/count";if(!GC_ON||window.__gc||!/urokinfo\.com\.ua$/.test(location.hostname))return;window.__gc=1;var s=document.createElement("script");s.async=true;s.src="//gc.zgo.at/count.js";s.setAttribute("data-goatcounter",GC);document.head.appendChild(s)})();
(function(){if(window.LIVE||document.getElementById("liveJs"))return;var s=document.createElement("script");s.id="liveJs";s.src="/site/live.js";s.defer=true;document.head.appendChild(s)})();

(function(){var h=location.hostname;if(window.__ugd||location.protocol==="file:"||/(^|\.)urokinfo\.com\.ua$|github\.io$|^localhost$|^127\./.test(h))return;window.__ugd=1;var f=function(){if(document.getElementById("ugd"))return;var b=document.createElement("a");b.id="ugd";b.href="https://urokinfo.com.ua"+location.pathname;b.textContent="Цей матеріал скопійовано з urokinfo.com.ua без дозволу — відкрити оригінал →";b.style.cssText="position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#e03131;color:#fff;font:800 15px system-ui,sans-serif;padding:10px;text-align:center;text-decoration:none";document.body.appendChild(b)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()})();
/* сигналізація поломок: технічні помилки → автору (site/err.js) */
(function(){if(window.__ihErr||document.getElementById("errJs"))return;var s=document.createElement("script");s.id="errJs";s.src="/site/err.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();
