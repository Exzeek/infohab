/* Сигналізація поломок: технічні помилки на сторінках сайту → Firebase (гілка err/).
   Що йде: тип помилки, текст помилки (до 200 символів), сторінка БЕЗ ?… і #… (тобто без кодів уроків),
   файл і рядок, браузер і ширина екрана. Без імен, кодів, cookies і ідентифікаторів пристрою.
   Не більше 3 повідомлень на сторінку; та сама помилка з того самого пристрою — раз на добу.
   Звіт збирає tools/err_digest.py (GitHub Actions) і пише автору в GitHub Issue.
   Підключають site/app.js, site/nav.js, seredovyshcha/kit.js, site/game_live.js.
   Перевірка локально: ?errtest=1 — нічого не надсилає, лише пише в window.__errLog. */
(function(){
if(window.__ihErr)return;window.__ihErr=1;
var DB="https://urokinfo-fb77b-default-rtdb.europe-west1.firebasedatabase.app/err.json";
var TEST=/[?&]errtest=1/.test(location.search);
var LIVE=/(^|\.)urokinfo\.com\.ua$/.test(location.hostname);
if(!LIVE&&!TEST)return;
window.__errLog=[];
var sent=0,MAX=3,seen={};
/* шум, на який учитель нічого не вдіє: розширення браузера, обірвана мережа в школі, сторонні скрипти */
/* «iabjs:…» (напр. browser_declutter): власні скрипти вбудованого браузера Instagram/Facebook, не наш код */
/* «Java object is gone» / «Java bridge method»: власний скрипт вбудованого браузера Facebook (Android) кличе свій міст до застосунку, коли той уже закрився; наш код тут ні до чого, сторінку це не ламає */
var NOISE=/^Script error\.?$|ResizeObserver loop|chrome-extension:|moz-extension:|safari-extension:|Failed to fetch|NetworkError|Load failed|network error|The operation was aborted|AbortError|Network request failed|gc\.zgo\.at|goatcounter|googletagmanager|Non-Error promise rejection|Java object is gone|Java bridge method|iabjs:|browser_declutter/i;
function clip(s,n){
  return String(s==null?"":s)
    .replace(/(https?:)?\/\/[^\s)'"]+/g,function(u){try{var x=new URL(u,location.href);return x.origin===location.origin?x.pathname:x.host}catch(e){return "url"}})
    .replace(/\s+/g," ").trim().slice(0,n);
}
function br(){
  var u=navigator.userAgent,m,b="інший";
  if((m=u.match(/YaBrowser\/(\d+)/)))b="Yandex "+m[1];
  else if((m=u.match(/Edg\/(\d+)/)))b="Edge "+m[1];
  else if((m=u.match(/OPR\/(\d+)/)))b="Opera "+m[1];
  else if((m=u.match(/SamsungBrowser\/(\d+)/)))b="Samsung "+m[1];
  else if((m=u.match(/Firefox\/(\d+)/)))b="Firefox "+m[1];
  else if((m=u.match(/Chrome\/(\d+)/)))b="Chrome "+m[1];
  else if((m=u.match(/Version\/(\d+)[\d.]* .*Safari/)))b="Safari "+m[1];
  var os=/Android/.test(u)?"Android":/iPhone|iPad|iPod/.test(u)?"iOS":/CrOS/.test(u)?"ChromeOS":/Windows/.test(u)?"Windows":/Mac OS/.test(u)?"macOS":/Linux/.test(u)?"Linux":"?";
  return (b+" · "+os).slice(0,40);
}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)}
function onceToday(fp){
  try{
    var d=new Date().toISOString().slice(0,10),k="ih-err-"+d,m=JSON.parse(localStorage.getItem(k)||"{}"),h=hash(fp);
    if(m[h])return false;m[h]=1;localStorage.setItem(k,JSON.stringify(m));
    for(var i=localStorage.length-1;i>=0;i--){var x=localStorage.key(i);if(x&&x.indexOf("ih-err-")===0&&x!==k)localStorage.removeItem(x)}
  }catch(e){}
  return true;
}
function send(kind,msg,src,line,col,stack){
  msg=clip(msg,200);
  if(!msg||NOISE.test(msg)||NOISE.test(String(src||""))||NOISE.test(String(stack||""))||sent>=MAX)return;
  /* 3D не створилось, але no3d.js уже показав учневі картку «Тут не вмикається 3D» з заміною: це не поломка сайту */
  if(window.IH3D&&/WebGL|webgl|context lost/.test(msg+" "+(stack||"")))return;
  var page=location.pathname.slice(0,120),fp=kind+"|"+msg+"|"+page;
  if(seen[fp])return;seen[fp]=1;
  var st=clip(String(stack||"").split("\n").slice(0,3).join(" | "),200);
  var row={k:kind,m:msg,p:page,s:clip(src,120),l:+line||0,c:+col||0,b:br(),w:Math.min(10000,Math.round(innerWidth||0))};
  if(st)row.st=st;
  window.__errLog.push(row);
  if(TEST||!onceToday(fp))return;
  sent++;
  row.ts={".sv":"timestamp"};
  try{fetch(DB,{method:"POST",body:JSON.stringify(row),keepalive:true}).catch(function(){})}catch(e){}
}
function onErr(e){
  var t=e.target;
  if(t&&t!==window&&t.tagName){ /* файл не завантажився: лише наші скрипти й стилі */
    var u=t.src||t.href||"";
    if((t.tagName==="SCRIPT"||t.tagName==="LINK")&&u){try{var x=new URL(u,location.href);if(x.origin!==location.origin)return;
      /* перепитати файл: якщо сервер віддав його нормально або мережа обірвана (телефон, шкільний Wi‑Fi, сторінку закрили) — це не поломка сайту.
         Пишемо лише коли сервер справді відповів помилкою (404/500) */
      fetch(x.href,{cache:"no-store"}).then(function(r){if(!r.ok)send("res","Не завантажився файл "+x.pathname+" ("+r.status+")",u,0,0,"")}).catch(function(){})}catch(e){}}
    return;
  }
  send("js",e.message||(e.error&&e.error.message)||"",e.filename,e.lineno,e.colno,e.error&&e.error.stack);
}
function onRej(e){
  var r=e.reason;if(r==null)return;
  send("promise",(r&&r.message)||String(r),"",0,0,r&&r.stack);
}
window.addEventListener("error",onErr,true);
window.addEventListener("unhandledrejection",onRej);
/* помилки, що сталися ще до завантаження цього файлу: їх зберіг буфер #ihEq у <head> (tools/err_apply.py) */
var early=window.__eq;window.__eq={length:99,push:function(){}};
if(early&&early.forEach)early.forEach(function(e){try{e.type==="unhandledrejection"?onRej(e):onErr(e)}catch(x){}});
/* сторінка відкрилась порожньою (як було з порожніми файлами під час викладення) або середовище стиснуте */
function emptyCheck(){
  if(document.hidden||document.getElementById("ih3d"))return; /* картка «Тут не вмикається 3D» — сторінка не порожня, учень бачить, що робити */
  /* середовище на kit.js не зібралось (kit.js не прийшов або впав): #app так і не отримав клас k-main */
  if(document.querySelector('script[src$="kit.js"]')&&document.getElementById("app")&&!document.querySelector(".k-main"))send("empty","Середовище не запустилося","",0,0,"");
  var km=document.querySelector(".k-main");
  if(km){var h=Math.round(km.getBoundingClientRect().height);if(h<120)send("empty","Середовище стиснуте до "+h+"px","",0,0,"")}
  var b=document.body;if(!b)return;
  var txt=(b.innerText||"").replace(/\s+/g,"").length;
  var pic=[].some.call(document.querySelectorAll("canvas,svg,img,video,iframe"),function(x){var r=x.getBoundingClientRect();return r.width>40&&r.height>40});
  if(txt<30&&!pic)send("empty","Сторінка відкрилась порожньою","",0,0,"");
}
function later(){setTimeout(emptyCheck,6000)}
if(document.readyState==="complete")later();else window.addEventListener("load",later);
})();
