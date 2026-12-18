/* Офісні середовища на телефоні (ДокументЛаб, ТаблиціЛаб): стрічка в один рядок, її можна сховати,
   аркуш видно одразу, а курсор під час друку не ховається під стрічку чи клавіатуру. На комп'ютері нічого не змінює. */
(function(){
if(window.__officeM)return;window.__officeM=1;
/* телефон, планшет і телефон у лежачому положенні (18.12: на планшеті й у лежачому телефоні стрічка розтягувалась на пів екрана) */
var Q="(max-width:700px),(pointer:coarse) and (max-width:1100px),(max-height:500px)";
var MQ=matchMedia(Q);
var css="@media (max-width:700px){.fbar button .t{display:none}}@media "+Q+"{"+
 ".stick{box-shadow:0 3px 10px #0000001a}"+
 ".fbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px;padding:5px 8px}"+
 ".fbar>*{flex:none}.fbar .sp{flex:1 0 4px}.fbar input.fname{width:118px;font-size:14px;padding:4px 6px}"+
 ".fbar button{min-width:38px;height:36px;padding:4px 8px;display:inline-flex;align-items:center;justify-content:center;gap:4px}"+
 ".rtabs{padding:0 4px;scrollbar-width:none;align-items:stretch}.rtabs button{padding:7px 10px;font-size:13px}"+
 ".rib{flex-wrap:nowrap;overflow-x:auto;min-height:0;padding:6px 8px;gap:4px;scrollbar-width:none;overscroll-behavior-x:contain}"+
 ".rib .grp{flex:none;flex-wrap:nowrap;padding-right:6px}.rib .gl,.rib .grp>span[style*=flex-basis]{display:none}"+
 ".rib button,.rib select{height:38px;min-width:38px}.rib select.font{width:116px}"+
 ".fbar::-webkit-scrollbar,.rtabs::-webkit-scrollbar,.rib::-webkit-scrollbar{display:none}"+
 ".stick.om-col .rib{display:none!important}"+
 ".om-tog{display:inline-flex!important}"+
 "html.kbd-open .stick .fbar,html.kbd-open .stick .rtabs{display:none}"+
 "}"+
 ".om-tog{display:none;margin-left:auto;position:sticky;right:0;align-items:center;gap:4px;border:0!important;border-left:1px solid var(--line)!important;background:var(--surface)!important;color:var(--acc)!important;padding:6px 10px!important;font:800 13px var(--f-body)!important;white-space:nowrap;cursor:pointer}"+
 ".om-tog svg{transition:transform .2s}.stick.om-col .om-tog svg{transform:rotate(180deg)}";
var st=document.createElement("style");st.id="omCss";st.textContent=css;document.head.appendChild(st);

function init(){
 var stick=document.querySelector(".stick"),tabs=stick&&stick.querySelector(".rtabs");if(!stick||!tabs)return;
 /* кнопка «сховати / показати стрічку» праворуч у рядку вкладок (лише на телефоні) */
 var tg=document.createElement("button");tg.type="button";tg.className="om-tog";tg.setAttribute("aria-expanded","true");
 tg.innerHTML='<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 8l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Сховати</span>';
 function set(col){stick.classList.toggle("om-col",col);tg.setAttribute("aria-expanded",String(!col));tg.lastChild.textContent=col?"Інструменти":"Сховати";tg.title=col?"Показати панель інструментів":"Сховати панель інструментів, щоб бачити більше аркуша";try{localStorage.setItem("om-col",col?"1":"")}catch(e){}}
 tg.onclick=function(e){e.stopPropagation();set(!stick.classList.contains("om-col"))};
 tabs.appendChild(tg);
 /* натиск на вкладку, коли стрічку сховано, знову її показує */
 tabs.addEventListener("click",function(e){var b=e.target.closest("button");if(b&&b!==tg&&stick.classList.contains("om-col"))set(false)},true);
 try{if(MQ.matches&&localStorage.getItem("om-col")==="1")set(true)}catch(e){}
}

/* курсор завжди між стрічкою й клавіатурою */
var main=null,raf=0;
function caretRect(){var s=getSelection();if(!s||!s.rangeCount)return null;var n=s.focusNode,el=n&&(n.nodeType===1?n:n.parentElement);
 if(!el||!el.isContentEditable)return null;var r=s.getRangeAt(0).cloneRange();r.collapse(false);var b=r.getBoundingClientRect();
 if(!b.height){var rs=r.getClientRects();b=rs.length?rs[0]:null}
 if(!b||!b.height){var e2=(n.nodeType===1?n:el).getBoundingClientRect();b={top:e2.top,bottom:Math.min(e2.bottom,e2.top+28)}}
 return b}
function keep(){raf=0;if(!MQ.matches)return;main=main||document.querySelector(".k-main");if(!main)return;var b=caretRect();if(!b)return;
 var stick=document.querySelector(".stick"),top=(stick?stick.getBoundingClientRect().bottom:main.getBoundingClientRect().top)+10;
 var vv=window.visualViewport,bot=(vv?vv.offsetTop+vv.height:innerHeight)-12;
 [document.querySelector(".k-side"),document.querySelector(".k-main .status")].forEach(function(x){if(!x||!x.offsetHeight)return;var t=x.getBoundingClientRect().top;if(t>top+80&&t<bot)bot=t-8});
 if(b.bottom>bot)main.scrollTop+=Math.ceil(b.bottom-bot);else if(b.top<top)main.scrollTop-=Math.ceil(top-b.top)}
function soon(d){if(d){setTimeout(keep,d);return}if(!raf)raf=requestAnimationFrame(keep)}
document.addEventListener("selectionchange",function(){soon()});
document.addEventListener("input",function(){soon()},true);
if(window.visualViewport)visualViewport.addEventListener("resize",function(){soon(120);soon(650)});
document.addEventListener("focusin",function(e){if(e.target&&e.target.isContentEditable)soon(700)});

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
