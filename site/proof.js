/* 🛡 Справжній результат: оцінку бере з рушія уроку (рядок «Надіслати вчителю»), а не з екрана.
   1) Зберігає результат у localStorage `ih-proof` з підписом — після оновлення сторінки він лишається.
   2) Показує код перевірки: hash(сіль | сторінка | ім'я | оцінка). Пульт рахує той самий код зі своїх даних,
      сторінка /perevirka/ — з коду уроку, імені й коду. Змінене в панелі розробника число код не змінює.
   3) Якщо оцінку на екрані (#rGrade, #kGrade) змінили вручну — повертає справжню й позначає спробу.
   Повністю захистити код у браузері неможливо: мета — щоб підробку було видно вчителю.
   Підключає site/live.js; у Пульті й на /perevirka/ працює лише IHPROOF.code(). */
(function(){
if(window.IHPROOF)return;
var SALT="urokinfo·ih-proof·2026",AB="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
function h53(s,seed){var h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return 4294967296*(2097151&h2)+(h1>>>0)}
function b32(n,k){var s="";for(var i=0;i<k;i++){s+=AB.charAt(n%32);n=Math.floor(n/32)}return s}
/* ім'я — як у журналі: без регістру, крапок, пробілів і апострофів */
function nm(s){return String(s||"").toLowerCase().replace(/[’ʼ`'".\s]+/g,"").replace(/ё/g,"е")}
/* сторінка: лише шлях, без ?… і #… */
function pk(u){var p=String(u||"");try{p=new URL(p,location.origin).pathname}catch(e){p=p.split("?")[0].split("#")[0]}return p.replace(/index\.html$/,"").replace(/\/?$/,"/")}
function code(path,name,g){g=parseInt(g,10);if(!(g>=1&&g<=12))return"";return b32(h53(SALT+"|"+pk(path)+"|"+nm(name)+"|"+g,7),4)}
/* перевірка коду: яка оцінка йому відповідає (або 0) */
function check(path,name,c){c=String(c||"").toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/O/g,"0").replace(/I/g,"1");for(var g=1;g<=12;g++)if(code(path,name,g)===c)return g;return 0}
window.IHPROOF={code:code,check:check,norm:nm,page:pk};
if(!/^\/(a|kontrolna|seredovyshcha|kosmos|fortetsia|ferma|rybalka|hramaisternia)\//.test(location.pathname))return;

var SK="ih-proof",PAGE=pk(location.pathname),FN=null,tries=0,SEEN={},DOM={},OUT=null,LASTGP=null,writing=0,ROWG={};
function load(){try{var D=JSON.parse(localStorage.getItem(SK)||"{}");return D&&typeof D==="object"?D:{}}catch(e){return{}}}
function store(D){try{var K=Object.keys(D);if(K.length>80){K.sort(function(a,b){return last(D[b])-last(D[a])});K.slice(80).forEach(function(k){delete D[k]})}localStorage.setItem(SK,JSON.stringify(D))}catch(e){}}
function last(a){return(a&&a.length&&a[a.length-1].ts)||0}
function sig(k,r){return b32(h53(SALT+"#"+k+"#"+[r.at,r.g,r.sc,r.e,r.T,r.f,r.n,r.tf,r.dom||0,r.out||0].join("~"),11),6)}
function valid(k,r){return r&&r.s===sig(k,r)}
function find(){if(typeof window.__urow==="function")return window.__urow;if(window.KIT&&typeof KIT.line==="function")return KIT.line;
  for(var k in window){try{var f=window[k];if(typeof f==="function"&&f.length<=3&&!/^on|^__/.test(k)){var src=Function.prototype.toString.call(f);if(src.indexOf('"v1"')>-1&&/join\(["']\|["']\)/.test(src)){var r=f("·","·");if(typeof r==="string"&&r.indexOf("v1|")===0)return f}}}catch(e){}}return null}
function who(){try{var L=window.LIVE&&LIVE.me();if(L&&L.name)return L.name}catch(e){}
  var j=document.getElementById("jName");if(j&&j.value&&j.value.trim())return j.value.trim().slice(0,40);
  try{var w=JSON.parse(localStorage.getItem("env-who")||"null");if(w&&w.n)return String(w.n).slice(0,40)}catch(e){}return""}
function row(){if(!FN&&tries<25){tries++;FN=find()}if(!FN)return null;try{var r=FN("·","·");return typeof r==="string"&&r.indexOf("v1|")===0?r:null}catch(e){return null}}
function parse(r){var f=String(r).split("|");if(f.length<15)return null;var g=parseInt(f[7],10);
  /* оцінка без жодної дії (0 з N, 0 помилок, не завершено) — ще не результат */
  var fin=/^завершено/.test(f[14]||""),n0=parseFloat(String(f[8]||"").replace(",","."))||0,x=String(f[15]||""),act=fin||n0>0||(parseInt(f[10],10)||0)>0||/:\d+(?![нп\d])/.test(x);
  return{t:String(f[2]||"").slice(0,80),at:String(f[5]||"1").slice(0,6),g:g>=1&&g<=12&&act?g:null,sc:String(f[8]||"").slice(0,20),e:parseInt(f[10],10)||0,T:String(f[11]||"").slice(0,16),f:fin?1:0}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function tm(ts){if(!ts)return"";var d=new Date(ts),t=d.toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"});
  return new Date().toDateString()===d.toDateString()?"сьогодні о "+t:d.toLocaleDateString("uk-UA",{day:"numeric",month:"long"})+" о "+t}

/* ---------- стан: читаємо рушій, оновлюємо запис ---------- */
var CUR=null,KEY=null;
IHPROOF.paint=function(){paint()};
IHPROOF.state=function(){return{fn:!!FN,cur:CUR&&CUR.rec,row:CUR&&CUR.p}};
function tick(){var r=row(),p=r&&parse(r);if(!p){paint();return}
  KEY=PAGE+"#"+p.t;var D=load(),A=(D[KEY]=(D[KEY]||[]).filter(function(x){return x&&typeof x==="object"})),now=Date.now();
  var rec=null;for(var i=0;i<A.length;i++)if(A[i].at===p.at&&valid(KEY,A[i]))rec=A[i];
  if(p.g!=null){
    (ROWG[p.at]=ROWG[p.at]||{})[p.g]=1;
    /* та сама спроба, вже завершена, а оцінка інша, ніж була до відкриття сторінки → змінено поза уроком;
       у рушії уроку (__LS) зафіксована оцінка не змінюється взагалі → будь-яка зміна після «Завершити» — підробка */
    var LOCK=!!(window.__LS&&__LS.S);
    if(rec&&(!SEEN[p.at]||LOCK)&&rec.f&&p.f&&rec.g!==p.g&&!rec.out){rec.out=p.g;OUT={was:rec.g,now:p.g};rec.s=sig(KEY,rec)}
    SEEN[p.at]=1;
    if(!rec){rec={at:p.at,t0:now};A.push(rec)}
    if(!rec.out){rec.g=p.g;rec.sc=p.sc;rec.e=p.e;rec.T=p.T;if(p.f&&!rec.tf)rec.tf=now;rec.f=p.f}
    else OUT={was:rec.g,now:p.g};
    var n=who();if(n||!rec.n)rec.n=n;rec.c=code(PAGE,rec.n,rec.g);rec.ts=now;rec.dom=Math.max(rec.dom||0,DOM[p.at]||0);rec.s=sig(KEY,rec);
    while(A.length>8)A.shift();store(D);
    /* живий урок: поточна оцінка йде в Пульт і до завершення (поле gp) */
    if(window.LIVE&&LIVE.me&&LIVE.me()&&LASTGP!==rec.g){LASTGP=rec.g;try{LIVE.report({gp:rec.g})}catch(e){}}
  }else SEEN[p.at]=1;
  CUR={p:p,rec:p.g!=null?rec:null};guard();paint()}

/* ---------- оцінку на екрані змінили вручну ---------- */
var GEL=["rGrade","kGrade"];
var GOB=[];
function watchG(){GEL.forEach(function(id){var el=document.getElementById(id);if(!el||el.__ihg)return;el.__ihg=1;try{var o=new MutationObserver(function(){if(!writing)guard()});o.observe(el,{childList:true,subtree:true,characterData:true});GOB.push(o)}catch(e){}})}
function guard(){watchG();var c=CUR&&CUR.rec;if(!c||!c.f||c.out)return;
  GEL.forEach(function(id){var el=document.getElementById(id);if(!el)return;var t=el.textContent.trim();if(!t||t==="—"||t===String(c.g))return;
    /* число, яке рушій сам показував у цій спробі (застарілий екран), — не підробка */
    var tn=parseInt(t,10);if(String(tn)===t&&ROWG[c.at]&&ROWG[c.at][tn])return;
    DOM[c.at]=(DOM[c.at]||0)+1;writing++;el.textContent=String(c.g);GOB.forEach(function(o){o.takeRecords()});writing--;
    var D=load(),A=D[KEY]||[];A.forEach(function(x){if(x.at===c.at&&valid(KEY,x)){x.dom=DOM[c.at];x.s=sig(KEY,x)}});store(D);c.dom=DOM[c.at];c.s=sig(KEY,c);
    flash("⚠ Оцінку на екрані змінили вручну. Повернуто справжню: "+c.g+" з 12.")})}
function flash(t){var d=document.getElementById("ihpT");if(d)d.remove();d=document.createElement("div");d.id="ihpT";d.setAttribute("role","alert");d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},7000)}

/* ---------- картка «Справжній результат» ---------- */
var CSS=".ihp{--p-bg:var(--surface,#fff);--p-ink:var(--ink,#18202f);--p-mut:var(--muted,#5b6578);--p-line:var(--line,#dfe4ee);background:var(--p-bg);color:var(--p-ink);border:2px solid var(--p-line);border-left:6px solid #2b8a3e;border-radius:16px;padding:12px 16px;margin:12px 0;font:16px/1.5 var(--f-body,Nunito),system-ui,sans-serif;text-align:left}"+
 ".ihp h4{margin:0 0 6px;font:800 17px/1.3 var(--f-display,Unbounded),Nunito,system-ui,sans-serif;color:var(--p-ink)}.ihp p{margin:4px 0;color:var(--p-ink)}.ihp .m{color:var(--p-mut);font-size:15px}"+
 ".ihp .g{font:900 26px/1 var(--f-display,Unbounded),system-ui,sans-serif}.ihp .c{display:inline-block;font:800 20px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.14em;padding:2px 10px;border-radius:10px;border:2px dashed #2b8a3e;margin-left:4px;color:var(--p-ink);background:transparent}"+
 ".ihp .w{background:#fff3bf;color:#5c3c00;border-radius:10px;padding:6px 10px;margin:6px 0;font-weight:800}.ihp .bad{background:#ffe3e3;color:#7d1414}"+
 ".ihp details{margin-top:6px}.ihp summary{cursor:pointer;font-weight:800;color:var(--p-ink)}.ihp li{margin:3px 0}.ihp ul{margin:6px 0;padding-left:20px}.ihp a{color:inherit;font-weight:800}"+
 ".ihp.ihp-top{margin:10px auto;max-width:min(980px,calc(100% - 24px));border-left-color:#1c7ed6}.ihp.ihp{padding:12px 16px!important;box-sizing:border-box}"+
 "#ihpT{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:100002;background:#c92a2a;color:#fff;border-radius:16px;padding:12px 18px;font:800 17px/1.4 Nunito,system-ui,sans-serif;box-shadow:0 10px 30px #0005;max-width:calc(100vw - 24px);text-align:center}"+
 ".k-res>.ihp.ihp{padding:8px 12px!important;margin:4px 0 0;font-size:14px;border-width:1px 1px 1px 4px;border-radius:12px}.k-res>.ihp summary{font-weight:700;font-size:14px}.k-res>.ihp h4{font-size:15px;margin-top:8px}.k-res>.ihp .m{font-size:14px}"+
 "@media (max-width:640px){.ihp.ihp{padding:10px 12px 10px 14px!important;font-size:15px}.ihp .g{font-size:22px}.ihp .c{font-size:18px}}";
function css(){if(document.getElementById("ihpCss"))return;var s=document.createElement("style");s.id="ihpCss";s.textContent=CSS;document.head.appendChild(s)}
function times(n){var m=n%10,h=n%100;return n+(m===1&&h!==11?" раз":m>=2&&m<=4&&(h<12||h>14)?" рази":" разів")}
function recLine(r){return"оцінка <b>"+r.g+" з 12</b>"+(r.sc?" · виконано "+esc(r.sc):"")+" · помилок "+(r.e||0)+(r.f?" · завершено "+tm(r.tf):" · не завершено, "+tm(r.ts))+(r.c?" · код <b>"+esc(r.c)+"</b>":"")}
function others(){var D=load(),A=(KEY&&D[KEY])||[],cur=CUR&&CUR.rec;
  if(!KEY){var best=null;Object.keys(D).forEach(function(k){if(k.indexOf(PAGE+"#")===0&&(!best||last(D[k])>last(D[best])))best=k});if(best){A=D[best];KEY0=best}}
  var k=KEY||KEY0,ok=[],bad=0;A.forEach(function(r){if(cur&&r.at===cur.at)return;if(valid(k,r))ok.push(r);else bad++});ok.sort(function(a,b){return(b.ts||0)-(a.ts||0)});return{ok:ok,bad:bad}}
var KEY0=null;
function hint(){return'<p class="m">Учителю: оновіть сторінку (F5) — справжня оцінка й код лишаться, а число, змінене в панелі розробника, зникне. Код можна звірити в Пульті або на <a href="/perevirka/" target="_blank" rel="noopener">urokinfo.com.ua/perevirka</a>.</p>'}
function cardHtml(){var c=CUR&&CUR.rec,o=others(),h="";
  if(c){h+='<h4>🛡 Справжній результат · спроба '+esc(c.at)+'</h4>';
    if(c.out)h+='<div class="w bad">⚠ Оцінку цієї спроби змінили вручну: було '+c.g+', стало '+c.out+'. Дійсна — '+c.g+'.</div>';
    if(c.dom)h+='<div class="w">⚠ Під час цієї спроби оцінку на екрані змінювали вручну ('+times(c.dom)+'). Повернуто справжню.</div>';
    h+='<p><span class="g">'+c.g+'</span> <span class="m">з 12</span>'+(c.c?' · код перевірки <span class="c">'+esc(c.c)+'</span>':"")+'</p>';
    h+='<p class="m">'+(c.sc?"виконано "+esc(c.sc)+" · ":"")+"помилок "+(c.e||0)+(c.f?" · завершено "+tm(c.tf):" · урок ще триває")+(c.n?" · для: "+esc(c.n):" · впиши ім'я, щоб код був лише твоїм")+'</p>'}
  else if(o.ok.length){var r=o.ok[0];h+='<h4>📌 '+(r.n?"Збережений результат: "+esc(r.n):"Твій збережений результат у цьому уроці")+'</h4><p><span class="g">'+r.g+'</span> <span class="m">з 12</span>'+(r.c?' · код перевірки <span class="c">'+esc(r.c)+'</span>':"")+'</p><p class="m">спроба '+esc(r.at)+(r.sc?" · виконано "+esc(r.sc):"")+" · помилок "+(r.e||0)+(r.f?" · завершено "+tm(r.tf):" · не завершено, "+tm(r.ts))+(r.n?" · для: "+esc(r.n):"")+'</p>';
    if(r.out)h+='<div class="w bad">⚠ Оцінку цієї спроби змінювали вручну (було '+r.g+', стало '+r.out+'). Дійсна — '+r.g+'.</div>';
    if(r.dom)h+='<div class="w">⚠ Під час цієї спроби оцінку на екрані змінювали вручну.</div>';
    o.ok=o.ok.slice(1)}
  else if(!o.bad)return"";
  else h+='<h4>📌 Збережений результат у цьому уроці</h4>';
  if(o.bad)h+='<div class="w bad">⚠ '+o.bad+' збережен'+(o.bad===1?"ий запис змінено":"і записи змінено")+' вручну — '+(o.bad===1?"він недійсний":"вони недійсні")+'.</div>';
  if(o.ok.length)h+='<details><summary>Інші спроби ('+o.ok.length+')</summary><ul>'+o.ok.map(function(r){return"<li>Спроба "+esc(r.at)+": "+recLine(r)+(r.dom||r.out?" · ⚠ змінювали вручну":"")+"</li>"}).join("")+"</ul></details>";
  h+=hint();
  /* середовища: учневі — оцінка й «Надіслати», перевірка для вчителя згорнута в один рядок; якщо щось змінювали вручну — розгорнута */
  if(c&&document.getElementById("kGrade"))return'<details'+(c.out||c.dom||o.bad?' open=""':"")+'><summary>🛡 Для вчителя: '+c.g+' з 12'+(c.c?' · код перевірки <b>'+esc(c.c)+'</b>':"")+'</summary>'+h+'</details>';
  return h}
function anchor(){var a=document.getElementById("sendbox");if(a)return a;var k=document.getElementById("kGrade");if(k){var c=k.closest("section,.card,.k-res,div");if(c)return c}
  var l=document.querySelector('a[href*="entry.1997531456"],#jSend');if(l){var p=l.closest(".card,section,.box,div");if(p)return p}return null}
function top(){return document.querySelector("#app .wrap > header, #app header, main > header, header.top")}
var SRC={},OBS={};
/* розгорнутий чи згорнутий <details> — не зміна вмісту */
function same(el){var f=function(s){return String(s||"").replace(/<details open="">/g,"<details>")};return f(el.innerHTML)===f(el.__ihp)}
function put(id,html,where,cls){var el=document.getElementById(id);
  if(!html){if(el)el.remove();return}
  if(!el){el=document.createElement("section");el.id=id;el.className="ihp"+(cls?" "+cls:"");el.setAttribute("aria-live","polite");
    try{OBS[id]=new MutationObserver(function(){if(!same(el)){el.innerHTML=SRC[id];el.__ihp=el.innerHTML;OBS[id].takeRecords()}});OBS[id].observe(el,{childList:true,subtree:true,characterData:true,attributes:true})}catch(e){}}
  if(where.place(el)===false)return;
  if(SRC[id]!==html||!same(el)){SRC[id]=html;el.innerHTML=html;el.__ihp=el.innerHTML;if(OBS[id])OBS[id].takeRecords()}}
function paint(){if(!document.body)return;css();var html=cardHtml(),a=anchor();
  /* у зоні результату — повна картка */
  put("ihProof",a&&CUR&&CUR.rec?html:"",{place:function(el){var kr=document.getElementById("kRes");if(kr&&kr.contains(a)){if(kr.lastElementChild!==el)kr.appendChild(el);return}if(el.parentNode!==a.parentNode||el.nextSibling!==a)a.parentNode.insertBefore(el,a)}});
  /* після оновлення сторінки: якщо в цій спробі ще нічого не зроблено, а результат збережено — показуємо його вгорі */
  var c=CUR&&CUR.rec,o=(!c&&html)?html:"",t=top();
  /* гра на весь екран (game_live.js, без шапки): картці над грою нема місця — старий результат показуємо у вікні «📤 Вчителю» */
  if(window.GL&&!t){var w=document.querySelector(".glbx");put("ihProofTop",w?o:"",{place:function(el){if(w.lastElementChild!==el)w.appendChild(el)}},"ihp-top");return}
  put("ihProofTop",o,{place:function(el){if(t){if(el.previousSibling!==t)t.parentNode.insertBefore(el,t.nextSibling)}else if(!a){var m=document.querySelector("main")||document.body;var h=document.querySelector("#uBar,header.un");/* під шапкою сайту, а не над нею */if(h&&h.parentNode===m){if(el.previousSibling!==h)m.insertBefore(el,h.nextSibling)}else if(el.parentNode!==m)m.insertBefore(el,m.firstChild)}else return false}},"ihp-top")}
function start(){tick();setInterval(function(){if(!document.hidden)tick()},2500);
  addEventListener("pagehide",function(){try{tick()}catch(e){}})}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){setTimeout(start,600)}):setTimeout(start,600);
})();
