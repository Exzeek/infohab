/* 🔆 Режим проектора: крупніше й контрастніше на всіх сторінках (вмикається кнопкою, пам'ятається на цьому пристрої). */
(function(){
if(window.UPROJ)return;
var R=document.documentElement,K="u-proj";
function get(){try{return localStorage.getItem(K)==="1"}catch(e){return false}}
function css(){if(document.getElementById("uPjCss"))return;var s=document.createElement("style");s.id="uPjCss";s.textContent=
"html.u-proj.u-proj{--muted:var(--ink)!important;--mut:var(--ink)!important;--line:color-mix(in srgb,var(--ink,#1b1e28) 45%,transparent)!important}"+
"html.u-proj body{zoom:1.15}"+
"html.u-proj :where(p,li,small,span,label,td,th,.muted,.mut,.lead,.sub,.msg){opacity:1!important}"+
"html.u-proj :where(button,a,input,select,textarea,.opt,.chip,.card,.btn){border-width:max(2px,1px)}"+
"html.u-proj *{text-shadow:none!important}"+
"html.u-proj :focus-visible{outline:4px solid #ffb020!important;outline-offset:2px}"+
"@media print{html.u-proj body{zoom:1}}";
(document.head||R).appendChild(s)}
function apply(on){css();R.classList.toggle("u-proj",on);document.querySelectorAll("[data-uproj]").forEach(function(b){b.setAttribute("aria-pressed",on?"true":"false");b.title=on?"Режим проектора: увімкнено (натисни, щоб вимкнути)":"Режим проектора: крупніше й контрастніше"})}
window.UPROJ={on:get,toggle:function(){var v=!get();try{localStorage.setItem(K,v?"1":"0")}catch(e){}apply(v)},sync:function(){apply(get())}};
apply(get());
})();
