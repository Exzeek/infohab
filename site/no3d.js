/* Однакова картка «Тут не вмикається 3D» для всіх 3D-середовищ і запасний шлях без 3D.
   Підключення (звичайний скрипт, у <head> чи до скриптів середовища):
     <script src="/site/no3d.js" data-mode="block" data-what="зняти мультфільм"
             data-alt="/barvynka/" data-alt-t="🎨 Намалювати й оживити героя в Барвинці"></script>
   data-mode:
     block  — без 3D середовище не працює: картка на весь екран і кнопки, куди йти далі;
     soft   — у середовища є проста 2D-версія: невелика смужка внизу, що відкрито 2D;
     inline — сама нічого не показує, лише дає IH3D.card() для 3D-вікон усередині сторінки (Барвинка).
   window.IH3D: ok — браузер уміє WebGL; fail(why) — сторінка каже, що 3D не стартувало;
   card(box,{what,alt,altT,close}) — та сама картка всередині блоку.
   Помилки «WebGL» з будь-якого скрипту сторінки теж вмикають картку (так буває,
   коли пробний WebGL є, а three.js створити сцену не може: Issue #8). */
(function(){
if(window.IH3D)return;
var me=document.currentScript||{},D=(me.dataset||{});
var MODE=D.mode||"block",WHAT=D.what||"працювати тут",ALT=D.alt||"",ALTT=D.altT||"";
var TEST=(location.search.match(/[?&]no3d=([a-z]+)/)||[])[1]; /* ?no3d=1 — показати картку для перевірки */
function probe(){if(TEST)return false;try{var c=document.createElement("canvas"),g=c.getContext("webgl2")||c.getContext("webgl")||c.getContext("experimental-webgl");
  if(!g)return false;var x=g.getExtension&&g.getExtension("WEBGL_lose_context");if(x)x.loseContext();return true}catch(e){return false}}
var OK=probe(),shown=false;
var CSS=".ih3d{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;background:radial-gradient(circle at 20% 10%,#5b30c9 0,#2a1f5c 45%,#151827 100%);font:600 16px/1.45 var(--f-body,Nunito,system-ui,sans-serif)}"+
".ih3d.in{position:absolute;z-index:5;border-radius:inherit}"+
".ih3d-c{background:#fff;color:#1b1e28;border-radius:20px;padding:20px 22px 18px;max-width:520px;width:100%;box-shadow:0 6px 0 #1b1e2833,0 18px 40px #0008;border-top:8px solid #7048e8}"+
".ih3d-c h2{margin:0 0 8px;font:800 22px/1.25 var(--f-display,Unbounded,system-ui,sans-serif);color:#4a22b8}"+
".ih3d-c p{margin:0 0 10px}.ih3d-c details{margin:4px 0 14px;background:#f3f0ff;border-radius:12px;padding:8px 12px}"+
".ih3d-c summary{cursor:pointer;font-weight:800;color:#4a22b8}.ih3d-c ol{margin:8px 0 2px;padding-left:22px}.ih3d-c li{margin:3px 0}"+
".ih3d-b{display:flex;flex-wrap:wrap;gap:8px}.ih3d-b a,.ih3d-b button{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:10px 14px;border-radius:14px;border:2px solid #1b1e28;background:#fff;color:#1b1e28;font:800 15px/1.2 var(--f-body,Nunito,system-ui,sans-serif);text-decoration:none;cursor:pointer;box-shadow:0 4px 0 #1b1e28;text-align:center}"+
".ih3d-b .m{background:#7048e8;border-color:#3b1f99;color:#fff;box-shadow:0 4px 0 #3b1f99;flex-basis:100%}"+
".ih3d-b a:active,.ih3d-b button:active{transform:translateY(3px);box-shadow:0 1px 0 #1b1e28}"+
".ih3d-b a:focus-visible,.ih3d-b button:focus-visible{outline:3px solid #fcc419;outline-offset:2px}"+
".ih3d-s{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147482000;margin:0 auto;max-width:640px;display:flex;align-items:center;gap:10px;padding:10px 12px 10px 14px;border-radius:14px;background:#1b1e28;color:#fff;box-shadow:0 4px 0 #000a;font:700 15px/1.35 var(--f-body,Nunito,system-ui,sans-serif)}"+
".ih3d-s span{flex:1}.ih3d-s a{color:#ffd43b;font-weight:800}.ih3d-s button{flex:none;width:40px;height:40px;border-radius:10px;border:0;background:#ffffff22;color:#fff;font:800 18px/1 system-ui;cursor:pointer}"+
"#nogl,.no3d:not(.ih3d){display:none!important}"+
"@media (max-width:520px){.ih3d{padding:10px;font-size:15px}.ih3d-c{padding:16px 14px 14px}.ih3d-c h2{font-size:18px}.ih3d-b a,.ih3d-b button{font-size:14px}}";
function css(){if(document.getElementById("ih3dCss"))return;var s=document.createElement("style");s.id="ih3dCss";s.textContent=CSS;(document.head||document.documentElement).appendChild(s)}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var HOW='<details><summary>Як увімкнути 3D на цьому комп\'ютері</summary><ol>'+
 '<li>Відкрий сайт у Chrome або Edge.</li>'+
 '<li>Налаштування → Система → увімкни «Використовувати апаратне прискорення» і перезапусти браузер.</li>'+
 '<li>Не вийшло? Спробуй телефон, планшет чи інший комп\'ютер: там 3D зазвичай працює.</li></ol></details>';
function html(o){
  var alt=o.alt?'<a class="m" href="'+esc(o.alt)+'">'+esc(o.altT||"Відкрити версію без 3D")+'</a>':"";
  var cl=o.close?'<button type="button" data-ih3d-x>'+esc(o.close)+'</button>':'<a href="/seredovyshcha/">📚 Інші середовища</a><button type="button" data-ih3d-r>🔄 Ще раз</button>';
  return '<div class="ih3d-c" role="alertdialog" aria-labelledby="ih3dT" aria-describedby="ih3dP"><h2 id="ih3dT">🧊 Тут не вмикається 3D</h2>'+
   '<p id="ih3dP">Цей браузер або комп\'ютер не показує 3D-графіку, тому '+esc(o.what||WHAT)+' тут не вийде.'+(o.alt?' Але є заміна без 3D:':'')+'</p>'+
   (o.alt?'':HOW)+'<div class="ih3d-b">'+alt+cl+'</div>'+(o.alt?HOW.replace("<details>",'<details style="margin:14px 0 0">'):"")+'</div>';
}
function wire(el,onClose){
  el.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-ih3d-r],[data-ih3d-x]");if(!t)return;
    if(t.hasAttribute("data-ih3d-r"))location.reload();else if(onClose)onClose();});
}
function block(){
  if(shown)return;shown=true;css();
  var put=function(){var o=document.createElement("div");o.className="ih3d";o.id="ih3d";o.innerHTML=html({alt:ALT,altT:ALTT});wire(o);
    document.body.appendChild(o);document.documentElement.style.overflow="hidden";
    var f=o.querySelector("a,button");if(f)try{f.focus({preventScroll:true})}catch(e){}};
  if(document.body)put();else document.addEventListener("DOMContentLoaded",put);
}
function soft(){
  if(shown)return;shown=true;try{if(sessionStorage.getItem("ih3d-soft:"+location.pathname))return}catch(e){}
  css();var put=function(){var o=document.createElement("div");o.className="ih3d-s";o.setAttribute("role","status");
    o.innerHTML='<span>🧊 3D тут не вмикається, тож відкрито просту 2D-версію. Усе працює так само, лише без об\'ємної картинки. <a href="#" data-ih3d-h>Як увімкнути 3D</a></span><button type="button" aria-label="Закрити" data-ih3d-c>✕</button>';
    o.addEventListener("click",function(e){var t=e.target;
      if(t.hasAttribute("data-ih3d-c")){o.remove();try{sessionStorage.setItem("ih3d-soft:"+location.pathname,"1")}catch(_){}}
      else if(t.hasAttribute("data-ih3d-h")){e.preventDefault();var w=document.createElement("div");w.className="ih3d";
        w.innerHTML=html({what:"побачити об\'ємну картинку",close:"Зрозуміло"}).replace("<details>","<details open>");wire(w,function(){w.remove()});document.body.appendChild(w)}});
    document.body.appendChild(o)};
  if(document.body)put();else document.addEventListener("DOMContentLoaded",put);
}
function fail(){OK=false;if(MODE==="block")block();else if(MODE==="soft")soft()}
window.IH3D={get ok(){return OK},fail:fail,
  card:function(box,o){if(!box)return;css();o=o||{};var w=document.createElement("div");w.className="ih3d in";w.innerHTML=html(o);
    wire(w,o.onClose||function(){var x=document.querySelector("#dlg [data-x]");if(x)x.click();else w.remove()});
    if(getComputedStyle(box).position==="static")box.style.position="relative";box.style.minHeight=box.style.minHeight||"340px";box.innerHTML="";box.appendChild(w)}};
var RX=/WebGL|webgl|WEBGL|THREE\.WebGLRenderer|GL_INVALID|context lost/;
window.addEventListener("error",function(e){if(RX.test(String(e&&e.message||"")))fail()});
window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;if(RX.test(String(r&&r.message||r||"")))fail()});
if(!OK)fail();
})();
