/* 💻 М'яка підказка для телефона: «працює й тут, а на комп'ютері ще зручніше» + надіслати собі посилання.
   Нічого не блокує. Два способи:
   1) рядок усередині блоку: <script src="/site/pc-tip.js" data-in="#home .hc" data-t="Грається і на телефоні 👍"></script>
   2) без data-in — коротка смужка зверху на ігрових сторінках після першого дотику, коли інших вікон немає (сама ховається, раз за сеанс).
      Її підвантажують site/app.js і site/live.js. */
(function(){try{
var me=document.currentScript;if(!me||window.__pcTip)return;
if(!(matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<820))return;
var sel=me.getAttribute("data-in"),hi=me.getAttribute("data-t")||"Працює і на телефоні 👍",P=location.pathname;
if(!sel){if(!/^\/(seredovyshcha|kosmos|ferma|fortetsia|infodvobii|rybalka|hramaisternia|prostir-3d|barvynka|rozmalovky|bah-dnia|infobytva|kvesty|galereia)(\/|$)/.test(P))return;
 try{if(sessionStorage.getItem("pctip-x"))return}catch(e){}}
window.__pcTip=1;
function ev(n){try{window.goatcounter&&goatcounter.count({path:"pctip-"+n,title:"Підказка ПК: "+n,event:true})}catch(e){}}
function send(b){var u=location.origin+P+"?utm_campaign=pctip";ev("open");
 if(navigator.share){navigator.share({title:document.title,text:"Відкрити на комп'ютері 👉",url:u}).then(function(){ev("share")}).catch(function(){})}
 else{try{navigator.clipboard.writeText(u).then(function(){b.textContent="✅ Посилання скопійовано";ev("copy")})}catch(e){}}}
var BTN="<button type=\"button\" class=\"pc-go\" style=\"all:unset;cursor:pointer;text-decoration:underline;font-weight:800\">💻 Надіслати собі посилання</button>";
function inline(){var box=document.querySelector(sel);if(!box||document.getElementById("pcTip"))return;
 var p=document.createElement("p");p.id="pcTip";
 p.style.cssText="flex:1 1 100%;margin:12px auto 0;max-width:520px;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.14);font:700 14px/1.4 Nunito,system-ui,sans-serif;text-align:center;color:inherit";
 p.innerHTML=hi+" На комп'ютері чи великому екрані ще зручніше. "+BTN;
 box.appendChild(p);ev("show");p.querySelector(".pc-go").onclick=function(){send(this)}}
/* у середовищах — рядок у панелі «Завдання», а не плаваюча смужка: 9 секунд вона закривала екранні клавіші, кошик, кнопки (26.12) */
function panel(){var s=document.querySelector(".k-side");if(!s||document.getElementById("pcTip"))return!!s;var p=document.createElement("p");p.id="pcTip";
 p.style.cssText="margin:0;padding:8px 14px 12px;font:700 14px/1.4 Nunito,system-ui,sans-serif;text-align:center;color:var(--muted)";p.innerHTML=hi+" На комп'ютері ще зручніше. "+BTN;s.appendChild(p);ev("show");p.querySelector(".pc-go").onclick=function(){send(this)};return true}
function toast(){if(panel()||document.getElementById("pcTip"))return;var t=0,d=document.createElement("div");d.id="pcTip";d.setAttribute("role","status");
 d.style.cssText="position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9989;width:max-content;max-width:calc(100% - 20px);box-sizing:border-box;display:flex;align-items:center;gap:6px;background:#1b1e28;color:#fff;border-radius:16px;padding:8px 6px 8px 14px;box-shadow:0 6px 20px #0005;font:700 14px/1.35 Nunito,system-ui,sans-serif;transition:opacity .4s";
 d.innerHTML="<span>"+hi+" На комп'ютері ще зручніше. "+BTN+"</span><button type=\"button\" class=\"pc-x\" aria-label=\"Закрити\" style=\"all:unset;cursor:pointer;padding:6px 10px;opacity:.7\">✕</button>";
 document.body.appendChild(d);ev("show");try{sessionStorage.setItem("pctip-x","1")}catch(e){}
 function hide(){clearTimeout(t);d.style.opacity="0";setTimeout(function(){d.remove()},450)}
 d.querySelector(".pc-x").onclick=hide;d.querySelector(".pc-go").onclick=function(){clearTimeout(t);send(this);t=setTimeout(hide,4000)};
 t=setTimeout(hide,9000)}
/* смужка чекає, доки учень почне працювати (перший дотик) і на екрані не лишиться інших вікон: не два вікна одразу */
function busy(){return!!document.querySelector("dialog[open],.ih-bub,.driver-popover")}
function later(){addEventListener("pointerdown",function(){var n=0,iv=setInterval(function(){if(busy()){n=0;return}if(++n>=3){clearInterval(iv);toast()}},1000)},{once:true,capture:true,passive:true})}
var go=sel?inline:later;
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go();
}catch(e){}})();
