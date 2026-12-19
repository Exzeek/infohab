/* 💻 М'яка підказка для телефона: «працює й тут, а на комп'ютері ще зручніше» + надіслати собі посилання.
   Не перекриває сторінку: це звичайний рядок усередині блоку. Підключення:
   <script src="/site/pc-tip.js" data-in="#home .hc" data-t="Грається і на телефоні 👍"></script> */
(function(){try{
var me=document.currentScript;if(!me||window.__pcTip)return;window.__pcTip=1;
if(!(matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<820))return;
var sel=me.getAttribute("data-in")||"main",hi=me.getAttribute("data-t")||"Працює і на телефоні 👍";
function ev(n){try{window.goatcounter&&goatcounter.count({path:"pctip-"+n,title:"Підказка ПК: "+n,event:true})}catch(e){}}
function go(){var box=document.querySelector(sel);if(!box||document.getElementById("pcTip"))return;
 var p=document.createElement("p");p.id="pcTip";
 p.style.cssText="flex:1 1 100%;margin:12px auto 0;max-width:520px;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.14);font:700 14px/1.4 Nunito,system-ui,sans-serif;text-align:center;color:inherit";
 p.innerHTML=hi+" На комп'ютері чи великому екрані ще зручніше. <button type=\"button\" style=\"all:unset;cursor:pointer;text-decoration:underline;font-weight:800\">💻 Надіслати собі посилання</button>";
 box.appendChild(p);ev("show");
 p.querySelector("button").onclick=function(){var b=this,u=location.origin+location.pathname+"?utm_campaign=pctip";ev("open");
  if(navigator.share){navigator.share({title:document.title,text:"Відкрити на комп'ютері 👉",url:u}).then(function(){ev("share")}).catch(function(){})}
  else{try{navigator.clipboard.writeText(u).then(function(){b.textContent="✅ Посилання скопійовано";ev("copy")})}catch(e){}}}}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",go):go();
}catch(e){}})();
