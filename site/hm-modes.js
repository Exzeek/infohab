/* ГраМайстерня — одна майстерня ігор з залами: 3D-конструктор, Танкодром, Склад-сервер, катапульта (Matter.js), гра кодом (KAPLAY).
   Смужка залів ставиться під шапку сторінки; у вбудованому вигляді (.emb) схована. */
(function(){
"use strict";
if(window.__hmModes)return;window.__hmModes=1;
var M=[["/hramaisternia/","🧱","3D-конструктор","4–9 кл"],["/hramaisternia/tankodrom/","🛡","Танкодром «Біт»","5–7 кл"],["/hramaisternia/sklad/","🗄","Склад-сервер","4–7 кл"],["/seredovyshcha/fizlab/","🎯","Катапульта","5–6 кл"],["/seredovyshcha/hralab/","⌨️","Гра кодом","8–9 кл"]];
var css=".hm-modes{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;max-width:1280px;margin:4px auto 6px;padding:0 16px;font:600 14px/1.3 var(--f-body,system-ui,sans-serif)}"+
".hm-modes b{margin-right:4px;white-space:nowrap}"+
".hm-modes a{display:inline-flex;gap:6px;align-items:center;padding:6px 12px;border-radius:999px;border:2px solid #6d3fd6;color:inherit;text-decoration:none;min-height:36px}"+
".hm-modes a small{font-weight:600;opacity:.85}"+
".hm-modes a:hover{background:rgba(109,63,214,.12)}"+
".hm-modes a:focus-visible{outline:3px solid #6d3fd6;outline-offset:2px}"+
".hm-modes a[aria-current=page]{background:#6d3fd6;color:#fff}"+
"@media (max-width:760px){.hm-modes{width:100%;box-sizing:border-box;flex-wrap:nowrap;overflow-x:auto;padding:0 10px;scrollbar-width:none}.hm-modes b,.hm-modes a small{display:none}.hm-modes a{flex:none;min-height:40px;white-space:nowrap}}"+
".emb .hm-modes{display:none!important}";
function place(){
 var h=document.querySelector("header.k-top,header.top");if(!h)return false;
 if(document.querySelector(".hm-modes"))return true;
 var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 var p=location.pathname,n=document.createElement("nav");n.className="hm-modes";n.setAttribute("aria-label","Зали ГраМайстерні");
 n.innerHTML="<b>🎮 ГраМайстерня:</b>"+M.map(function(m){return'<a href="'+m[0]+'"'+(p===m[0]?' aria-current="page"':"")+"><span aria-hidden=\"true\">"+m[1]+"</span>"+m[2]+" <small>· "+m[3]+"</small></a>"}).join("");
 var km=document.querySelector(".k-main");if(km)km.prepend(n);else h.insertAdjacentElement("afterend",n);var c=n.querySelector("[aria-current]");if(c&&n.scrollWidth>n.clientWidth)n.scrollLeft=c.offsetLeft-n.offsetLeft-20;return true}
var tries=0;(function go(){if(place()||++tries>40)return;setTimeout(go,100)})();
})();
