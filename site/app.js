/* Для сторінок уроків і середовищ (без спільної шапки): кнопка повного екрана + офлайн-кеш */
(function(){
  if(document.querySelector("header.un")||window.self!==window.top)return;
  var has=[].some.call(document.querySelectorAll("button"),function(x){return x.id==="bFull"||/⛶/.test(x.textContent)});
  if(document.fullscreenEnabled&&!has&&!document.getElementById("uFs")){
    var b=document.createElement("button");b.id="uFs";b.type="button";b.textContent="⛶";b.title="Повний екран (Esc — вийти)";b.setAttribute("aria-label","Повний екран");
    b.style.cssText="position:fixed;left:0;top:40%;z-index:9998;width:32px;height:38px;border-radius:0 12px 12px 0;border:1px solid #0002;background:#ffffffd9;color:#1b1e28;font:700 20px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px #0002;opacity:.75";
    b.onmouseenter=function(){b.style.opacity=1};b.onmouseleave=function(){b.style.opacity=.75};
    b.onclick=function(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(function(){})};
    document.addEventListener("fullscreenchange",function(){b.textContent=document.fullscreenElement?"✕":"⛶"});
    var st=document.createElement("style");st.textContent="@media print{#uFs{display:none!important}}";document.head.appendChild(st);
    var kt=document.querySelector(".k-top .k-timer");if(kt){b.style.cssText="width:38px;height:34px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;font:700 18px/1 system-ui,sans-serif;cursor:pointer;margin-left:6px";kt.after(b)}else(document.body||document.documentElement).appendChild(b);
  }
  window.UFBgo=window.UFBgo||function(t){if(window.UFB)return UFB.open(t);var s=document.createElement("script");s.src="/site/feedback.js";s.onload=function(){UFB.open(t)};document.head.appendChild(s)};
  var fb=document.createElement("button");fb.id="uFb";fb.type="button";fb.textContent="💬";fb.title="Повідомити про помилку або ідею";fb.setAttribute("aria-label","Повідомити про помилку або ідею");fb.onclick=function(){UFBgo("bug")};
  var kt2=document.querySelector(".k-top .k-timer");
  if(kt2){fb.style.cssText="width:38px;height:34px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;font:700 17px/1 system-ui,sans-serif;cursor:pointer;margin-left:6px";(document.getElementById("uFs")||kt2).after(fb)}
  else{fb.style.cssText="position:fixed;left:0;top:calc(40% + 44px);z-index:9998;width:32px;height:38px;border-radius:0 12px 12px 0;border:1px solid #0002;background:#ffffffd9;font:700 19px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px #0002;opacity:.75";if(!document.getElementById("uFs"))fb.style.bottom="12px";(document.body||document.documentElement).appendChild(fb)}
  if("serviceWorker" in navigator&&!window.__ihUpd&&!document.querySelector('script[src^="/site/upd.js"]')){var ihU=document.createElement("script");ihU.src="/site/upd.js?v=2";ihU.defer=true;document.head.appendChild(ihU)}
})();

/* Кнопка «На головну» для сторінок уроків, завдань і ігор без спільної шапки */
(function(){var f=function(){if(window.self!==window.top||document.querySelector("header.un")||document.getElementById("uHome"))return;var p=location.pathname;if(p==="/"||p==="/index.html")return;
 /* пропускаємо лише якщо посилання на головну вже видно вгорі екрана */
 if([].some.call(document.querySelectorAll('a[href]'),function(a){var h=a.getAttribute("href");if(a.closest("section.uis"))return false;if(!(h==="/"||h==="/index.html"||/^https:\/\/urokinfo\.com\.ua\/?$/.test(h))||a.offsetParent===null)return false;var r=a.getBoundingClientRect();return r.top<120&&r.bottom>0&&getComputedStyle(a).position==="fixed"||r.top+scrollY<160}))return;
 var a=document.createElement("a");a.id="uHome";a.href="/";a.textContent="🏠";a.title="На головну сторінку";a.setAttribute("aria-label","На головну сторінку");
 var kt=document.querySelector(".k-top .k-timer");
 if(kt){a.style.cssText="display:inline-flex;align-items:center;justify-content:center;width:38px;height:34px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;font:700 17px/1 system-ui,sans-serif;text-decoration:none;margin-right:6px";kt.before(a)}
 else if(document.querySelector("#bVoice,#bMap,#bSnd")){var tb=document.querySelector("#bVoice,#bMap,#bSnd");a.textContent="🏠 Головна";a.style.cssText="display:inline-flex;align-items:center;gap:3px;padding:5px 11px;border-radius:999px;border:0;background:#fff;color:#1b1e28;font:800 14px/1.2 Nunito,system-ui,sans-serif;text-decoration:none;box-shadow:0 1px 4px #0003;margin-right:4px";tb.parentNode.insertBefore(a,tb)}
 else if((function(){var hd=document.querySelector("body>header,header.top,.topbar");if(!hd)return false;var r=hd.getBoundingClientRect();return r.top<6&&r.height>=30&&r.height<=130&&r.width>innerWidth*0.8})()){var hd=document.querySelector("body>header,header.top,.topbar");a.textContent=innerWidth<560?"🏠":"🏠 Головна";a.style.cssText="display:inline-flex;align-items:center;gap:3px;padding:5px 11px;border-radius:999px;border:0;background:#fff;color:#1b1e28;font:800 14px/1.2 Nunito,system-ui,sans-serif;text-decoration:none;box-shadow:0 1px 4px #0003;margin-right:8px;flex:none;vertical-align:middle";hd.insertBefore(a,hd.firstChild)}
 else if(!(function(){/* чи вільний лівий верхній кут: не перекриваємо кнопки й поля сторінки */var pts=[[14,14],[60,14],[110,14],[14,34],[110,34]];for(var i=0;i<pts.length;i++){var e=document.elementFromPoint(pts[i][0],pts[i][1]);if(e&&e.closest&&e.closest("a,button,input,select,textarea,canvas,[role=button],[onclick]"))return true}return false})()){
  a.textContent="🏠 На головну";a.style.cssText="position:fixed;left:10px;top:10px;z-index:9998;display:inline-flex;align-items:center;gap:4px;padding:7px 13px;border-radius:999px;border:1px solid #0002;background:#ffffffee;color:#1b1e28;font:800 14px/1 Nunito,system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 10px #0003;backdrop-filter:blur(4px)";
  var mq=function(){a.textContent=innerWidth<560?"🏠":"🏠 На головну";a.style.padding=innerWidth<560?"8px 10px":"7px 13px"};mq();addEventListener("resize",mq);
  /* якщо під кнопкою текст сторінки — відсуваємо сторінку вниз, щоб нічого не перекривати */
  var under=false,bw=innerWidth<560?50:150;[[14,18],[bw/2,18],[bw,18],[14,40],[bw,40]].forEach(function(q){var e=document.elementFromPoint(q[0],q[1]);if(e&&e!==document.body&&e!==document.documentElement&&(e.innerText||"").trim()&&e.children.length<4)under=true});
  var bs=getComputedStyle(document.body),locked=/hidden/.test(bs.overflow+getComputedStyle(document.documentElement).overflow);
  if(under&&!locked){document.body.style.paddingTop=(parseFloat(bs.paddingTop)||0)+46+"px";a.style.position="absolute"}
  (document.body||document.documentElement).appendChild(a)}
 else{a.style.cssText="position:fixed;left:0;top:calc(40% - 44px);z-index:9998;display:flex;align-items:center;justify-content:center;width:32px;height:38px;border-radius:0 12px 12px 0;border:1px solid #0002;background:#ffffffd9;color:#1b1e28;font:700 18px/1 system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 8px #0002;opacity:.75";a.onmouseenter=function(){a.style.opacity=1};a.onmouseleave=function(){a.style.opacity=.75};if(!document.getElementById("uFs"))a.style.top="40%";(document.body||document.documentElement).appendChild(a)}
 var st=document.createElement("style");st.textContent="@media print{#uHome{display:none!important}}html.kbd-open #uHome{visibility:hidden}";document.head.appendChild(st)};
 document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()})();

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
(function(){if(document.getElementById("impJs"))return;var s=document.createElement("script");s.id="impJs";s.src="/site/impact.js";s.defer=true;document.head.appendChild(s)})();
/* Ігрові механіки (словник-підказки, таємне голосування, Бульбик-чекпоінт) */
(function(){if(window.GG||document.getElementById("ggJs"))return;var s=document.createElement("script");s.id="ggJs";s.src="/site/gg.js?v=2";s.defer=true;document.head.appendChild(s)})();
(function(){if(!/^\/a\//.test(location.pathname)||document.getElementById("unxJs"))return;var s=document.createElement("script");s.id="unxJs";s.src="/site/next.js";s.defer=true;document.head.appendChild(s)})();
(function(){if(window.LIVE||document.getElementById("liveJs"))return;var s=document.createElement("script");s.id="liveJs";s.src="/site/live.js";s.defer=true;document.head.appendChild(s)})();

(function(){var h=location.hostname;if(window.__ugd||location.protocol==="file:"||/(^|\.)urokinfo\.com\.ua$|github\.io$|^localhost$|^127\./.test(h))return;window.__ugd=1;var f=function(){if(document.getElementById("ugd"))return;var b=document.createElement("a");b.id="ugd";b.href="https://urokinfo.com.ua"+location.pathname;b.textContent="Цей матеріал скопійовано з urokinfo.com.ua без дозволу — відкрити оригінал →";b.style.cssText="position:fixed;left:0;right:0;top:0;z-index:2147483647;background:#e03131;color:#fff;font:800 15px system-ui,sans-serif;padding:10px;text-align:center;text-decoration:none";document.body.appendChild(b)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f()})();

(function(){function load(){if(document.getElementById("spkJs")){window.USPEAK&&USPEAK.enable();return}var s=document.createElement("script");s.id="spkJs";s.src="/site/speak.js";s.onload=function(){window.USPEAK&&USPEAK.enable()};document.head.appendChild(s)}
window.USPEAK_LOAD=load;
function chk(){try{var L=[].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).map(function(x){try{return JSON.parse(x.textContent)}catch(e){return{}}});
  for(var i=0;i<L.length;i++){var lv=L[i].educationalLevel;if(lv&&lv.length&&lv.every(function(v){return/^[234] клас/.test(v)})){load();return}}}catch(e){}}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",chk):chk()})();

/* блок «Про цей матеріал» не повинен опинятися під ігровим полем (сторінки з position:absolute/fixed):
   якщо його перекрито — переносимо під поле або ховаємо на повноекранних іграх */
(function(){function fix(){var u=document.querySelector("section.uis");if(!u||u.dataset.fx)return;var s=u.querySelector("summary")||u;var r=s.getBoundingClientRect();if(!r.width)return;
  var x=r.left+Math.min(20,r.width/2),y=r.top+r.height/2;if(y<0||y>innerHeight){/* поза екраном — перевіряємо прокруткою не будемо, дивимося на перекриття за координатами документа */}
  var e=document.elementFromPoint(x,Math.max(1,Math.min(innerHeight-1,y)));if(!e||u.contains(e)||y<0||y>innerHeight)return;
  var c=e;while(c&&c!==document.body){var p=getComputedStyle(c).position;if(p==="absolute"||p==="fixed")break;c=c.parentElement}
  if(!c||c===document.body)return;u.dataset.fx=1;
  if(getComputedStyle(c).position==="fixed"){u.style.display="none";return}
  var b=c.getBoundingClientRect().bottom+scrollY;u.style.position="absolute";u.style.left="0";u.style.right="0";u.style.top=(b+16)+"px";u.style.zIndex="1"}
 if(document.readyState==="complete")setTimeout(fix,600);else addEventListener("load",function(){setTimeout(fix,600)})})();

/* 🛠 «Зроби сам»: справжнє середовище теми прямо в місії уроку (див. /site/zrobysam.js) */
(function(){if(!/^\/a\/[^\/]+\/$/.test(location.pathname)||window.self!==window.top)return;
 var ga=function(){if(document.getElementById("atS")||!document.querySelector("#mRoot,.q,.ticket"))return;var r=document.createElement("script");r.id="atS";r.src="/site/attn.js?v=3";document.body.appendChild(r)};var go=function(){if(!document.getElementById("mRoot")||document.getElementById("zsS"))return;var r=document.createElement("script");r.id="zsS";r.src="/site/result.js?v=9";document.body.appendChild(r)};
 if(document.readyState==="complete"){setTimeout(go,300);setTimeout(ga,200)}else addEventListener("load",function(){setTimeout(go,300);setTimeout(ga,200)})})();
/* 🔆 Режим проектора (site/proj.js): кнопка для сторінок без спільної шапки; у шапці кнопку додає nav.js */
(function(){if(window.self!==window.top||window.__upj)return;window.__upj=1;
function load(cb){if(window.UPROJ)return cb&&cb();var s=document.createElement("script");s.src="/site/proj.js";s.onload=function(){cb&&cb()};document.head.appendChild(s)}
var on=false;try{on=localStorage.getItem("u-proj")==="1"}catch(e){}if(on)load();
function add(){if(document.getElementById("uPj")||document.querySelector("header.un"))return;var b=document.createElement("button");b.id="uPj";b.type="button";b.setAttribute("data-uproj","");b.setAttribute("aria-pressed",on?"true":"false");b.textContent="🔆";b.title="Режим проектора: крупніше й контрастніше";b.setAttribute("aria-label","Режим проектора");
 b.style.cssText="position:fixed;left:0;top:calc(40% + 44px);z-index:9998;width:32px;height:38px;border-radius:0 12px 12px 0;border:1px solid #0002;background:#ffffffd9;color:#1b1e28;font:700 18px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px #0002;opacity:.75";
 b.onmouseenter=function(){b.style.opacity=1};b.onmouseleave=function(){b.style.opacity=.75};b.onclick=function(){load(function(){UPROJ.toggle()})};
 var st=document.createElement("style");st.textContent="@media print{#uPj{display:none!important}}";document.head.appendChild(st);var kt=document.querySelector(".k-top");if(kt){/* кнопки, що встигли стати збоку поверх робочої області, переносимо в шапку середовища */["uHome","uFs","uFb"].forEach(function(id){var e=document.getElementById(id);if(e&&e.style.position==="fixed"){e.style.cssText="display:inline-flex;align-items:center;justify-content:center;width:38px;height:34px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;font:700 17px/1 system-ui,sans-serif;text-decoration:none;cursor:pointer;margin-left:6px;flex:none;opacity:1";e.onmouseenter=e.onmouseleave=null;if(id==="uHome")e.textContent="🏠";kt.appendChild(e)}});b.style.cssText="width:38px;height:34px;border-radius:10px;border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;font:700 17px/1 system-ui,sans-serif;cursor:pointer;margin-left:6px;flex:none";kt.appendChild(b)}else document.body.appendChild(b);if(window.UPROJ)UPROJ.sync()}
function later(){setTimeout(add,400)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",later);else later()})();
/* ♿ контраст кнопок кольору класу (WCAG AA): у світлій темі фон трохи темніший, у темній — темний текст */
/* лише на сторінках з кольором класу (--class): у середовищах його немає, і правило ховало кнопки (напр. «＋ Правило» в РозумЛабі) */
(function(){if(document.getElementById("uA11y"))return;
var cv=function(e){try{return e&&getComputedStyle(e).getPropertyValue("--class").trim()}catch(x){return""}};
if(!cv(document.documentElement)&&!cv(document.body))return;
var B=".btn:not(.ghost):not(.g)";
var st=document.createElement("style");st.id="uA11y";st.textContent=
"@media (prefers-color-scheme:light){html:not([data-theme=dark]) nav.tabs button[aria-selected=true]{background:color-mix(in srgb,var(--class) 85%,#000)}html:not([data-theme=dark]) "+B+"{background:color-mix(in srgb,var(--class) 85%,#000)}html:not([data-theme=dark]) .fmt{color:color-mix(in srgb,var(--class) 75%,#000)}html:not([data-theme=dark]) .stat .big{color:color-mix(in srgb,var(--class) 65%,#000)}html:not([data-theme=dark]) .uis a{color:color-mix(in srgb,var(--u-c) 70%,#000)}}"+
"html[data-theme=light] nav.tabs button[aria-selected=true]{background:color-mix(in srgb,var(--class) 85%,#000)}html[data-theme=light] "+B+"{background:color-mix(in srgb,var(--class) 85%,#000)}html[data-theme=light] .fmt{color:color-mix(in srgb,var(--class) 75%,#000)}html[data-theme=light] .stat .big{color:color-mix(in srgb,var(--class) 65%,#000)}html[data-theme=light] .uis a{color:color-mix(in srgb,var(--u-c) 70%,#000)}"+
"@media (prefers-color-scheme:dark){html:not([data-theme=light]) :is("+B+",nav.tabs button[aria-selected=true]){color:#12141b}}html[data-theme=dark] :is("+B+",nav.tabs button[aria-selected=true]){color:#12141b}";
(document.head||document.documentElement).appendChild(st)})();

/* Плаваюча «📤 Надіслати вчителю» (#jFab) не перекриває форму надсилання: ховаємо її, поки #sendbox на екрані */
/* і не закриває плитки «Мій результат» (.stats): поки на екрані будь-що з них, кнопки не видно */
(function(){function go(){var f=document.getElementById("jFab"),s=document.getElementById("sendbox");if(!f||!s||!("IntersectionObserver" in window))return;
var on=new Set(),io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on.add(e.target);else on.delete(e.target)});var h=on.size>0;f.style.visibility=h?"hidden":"";f.setAttribute("aria-hidden",h?"true":"false")});
io.observe(s);document.querySelectorAll(".stats").forEach(function(x){io.observe(x)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();

/* Редактор CodeMirror для полів Python і окремі бонус-завдання (Sortable / Mermaid / Blockly) — вантажимо лише там, де вони є */
(function(){if(!/^\/a\/[^\/]+\/$/.test(location.pathname))return;
 function add(src){var s=document.createElement("script");s.src=src;s.defer=true;document.body.appendChild(s)}
 function go(){var h=document.documentElement.innerHTML;
  if(h.indexOf('class:"pyed"')>=0||h.indexOf("pyed")>=0&&document.querySelector("textarea.pyed")||h.indexOf('id="code" class="ed"')>=0)add("/site/cm-py.js?v=1");
  if(/\/a\/(Lt545dW26fMfAtE77xn2Zw|BthrPx2m7pB7yw56xBuZKz|1ezp2MoThUgCGzbrSCNRPf|HmaTwnuhJTRWrvV7fWCK9H|Np4ecwgvB8Y8UhuvHeDwjB)\//.test(location.pathname))add("/site/bonus.js?v=1");
  /* ігровий шар (трек Бульбика, серія, XP, «Пропустити» в кожній вправі) — для всіх уроків з розминкою/вправами */
  if(document.getElementById("warmList")||document.getElementById("exList"))add("/site/gx.js?v=1")}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();
/* сигналізація поломок: технічні помилки → автору (site/err.js) */
(function(){if(window.__ihErr||document.getElementById("errJs"))return;var s=document.createElement("script");s.id="errJs";s.src="/site/err.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();
/* 📱 бічні кнопки (🏠 ⛶ 🔆 🔊 💬) на вузькому екрані поза середовищами закривали кнопки уроку й ігор:
   ховаємо їх за одну маленьку ручку «⋮» знизу зліва; дотик — розгорнути, ще дотик або 6 с — згорнути */
(function(){if(window.__uDock)return;window.__uDock=1;
var mq=window.matchMedia&&matchMedia("(max-width:700px)"),open=false,tm=0,h=null;
function tabs(){return[].slice.call(document.body?document.body.children:[]).filter(function(e){return e.id!=="uDock"&&e.style&&e.style.position==="fixed"&&e.style.left==="0px"&&e.offsetWidth>0&&e.offsetWidth<=40||e.__uDk})}
function lay(){var t=tabs();if(!h)return;var sp=document.getElementById("uSpeak"),base=sp&&sp.offsetWidth?66:14;h.style.bottom="calc("+base+"px + env(safe-area-inset-bottom,0px))";if(!t.length){h.style.display="none";return}h.style.display="";
 t.forEach(function(e,i){if(!e.__uDk){e.__uDk=1;e.__uDd=e.style.display||""}e.style.top="auto";e.style.bottom="calc("+(base+50+i*44)+"px + env(safe-area-inset-bottom,0px))";e.style.display=open?e.__uDd:"none"});
 h.setAttribute("aria-expanded",open?"true":"false");h.textContent=open?"✕":"⋮"}
function tog(){open=!open;lay();clearTimeout(tm);if(open)tm=setTimeout(function(){open=false;lay()},6000)}
function go(){if(!mq||!mq.matches||document.querySelector(".k-top")||!document.body)return;
 h=document.createElement("button");h.id="uDock";h.type="button";h.setAttribute("aria-label","Додаткові кнопки: на головну, повний екран, проектор, озвучення, повідомити про помилку");
 h.style.cssText="position:fixed;left:0;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9999;width:26px;height:42px;border-radius:0 12px 12px 0;border:1px solid #0002;background:#ffffffe6;color:#1b1e28;font:800 18px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px #0002;opacity:.8";
 h.onclick=tog;document.body.appendChild(h);
 var st=document.createElement("style");st.textContent="@media print{#uDock{display:none!important}}@media (max-width:700px){#uSpeak{font-size:0!important;width:44px;height:44px;padding:0!important;display:inline-flex;align-items:center;justify-content:center;left:8px!important}#uSpeak::before{content:\"🔊\";font-size:20px;line-height:1}#uSpeak[aria-pressed=true]::before{content:\"👆\"}}";document.head.appendChild(st);
 var n=0,iv=setInterval(function(){lay();if(++n>12)clearInterval(iv)},600);lay()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(go,500)});else setTimeout(go,500)})();
/* 🔊 «Прочитати» у середовищах не висить поверх робочої області: кнопка стає в смугу «Завдання» (або в шапку) */
(function(){if(window.__uSpk)return;window.__uSpk=1;
var st=document.createElement("style");st.textContent=".k-side h2 #uSpeak,.k-top #uSpeak{position:static!important;width:34px!important;height:30px!important;padding:0!important;border-radius:10px!important;font-size:0!important;flex:none;margin:0 8px 0 0;box-shadow:none!important;display:inline-flex!important;align-items:center;justify-content:center;vertical-align:middle}.k-side h2 #uSpeak::before,.k-top #uSpeak::before{content:\"🔊\";font-size:16px;line-height:1}.k-side h2 #uSpeak[aria-pressed=true]::before,.k-top #uSpeak[aria-pressed=true]::before{content:\"👆\"}";
function mv(){var s=document.getElementById("uSpeak");if(!s)return false;if(s.__uMv)return true;var h=document.querySelector(".k-side h2 > span"),t=document.querySelector(".k-top");if(!h&&!t)return true;
 if(!st.parentNode)document.head.appendChild(st);s.__uMv=1;if(h)h.insertBefore(s,h.firstChild);else t.appendChild(s);return true}
function go(){var n=0,iv=setInterval(function(){if(mv()||++n>20)clearInterval(iv)},300);mv()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();

/* 💻 м'яка підказка «на комп'ютері ще зручніше» на телефоні (сторінки перелічено в pc-tip.js) */
(function(){try{if(window.__pcTipL)return;window.__pcTipL=1;var s=document.createElement("script");s.src="/site/pc-tip.js";s.defer=true;document.head.appendChild(s)}catch(e){}})();
