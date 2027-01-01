/* Реєстрація service worker через Workbox Window (site/vendor/workbox, MIT) і тост «Сайт оновився».
   sw.js сам робить skipWaiting, тож нова версія береться одразу; тост лише пропонує перезавантажити сторінку,
   щоб скрипти на ній теж стали новими. Нічого не перезавантажує сам: учень може бути посеред завдання. */
(function(){"use strict";
 if(window.__ihUpd||!("serviceWorker" in navigator))return;window.__ihUpd=1;
 if(!(location.protocol==="https:"||location.hostname==="localhost"))return;
 function toast(){if(document.getElementById("ihUpd"))return;
  var st=document.createElement("style");st.textContent=
   "#ihUpd{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;display:flex;gap:6px;align-items:center;max-width:calc(100vw - 24px);"+
   "background:#fff;color:#18202f;border:2px solid #dfe4ee;box-shadow:0 3px 0 #dfe4ee;border-radius:14px;padding:5px 6px 5px 10px;font:800 14px/1.25 Nunito,system-ui,sans-serif}"+
   "#ihUpd button{font:800 14px Nunito,system-ui,sans-serif;border-radius:10px;padding:6px 10px;cursor:pointer;min-height:36px;min-width:36px}"+
   "#ihUpd .go{background:#2f5bea;color:#fff;border:0;box-shadow:0 3px 0 #1d3a9a}#ihUpd .x{background:#e9edf5;color:#18202f;border:0}"+
   "#ihUpd button:focus-visible{outline:3px solid #2f5bea;outline-offset:2px}"+
   "@media (max-width:560px){#ihUpd .u2{display:none}}"+
   "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) #ihUpd{background:#1a1f2a;color:#e8ecf4;border-color:#2b3242;box-shadow:0 4px 0 #2b3242}:root:not([data-theme=light]) #ihUpd .go{background:#7d9bff;color:#11141b;box-shadow:0 3px 0 #4a63c4}:root:not([data-theme=light]) #ihUpd .x{background:#232a38;color:#e8ecf4}}"+
   ":root[data-theme=dark] #ihUpd{background:#1a1f2a;color:#e8ecf4;border-color:#2b3242;box-shadow:0 4px 0 #2b3242}:root[data-theme=dark] #ihUpd .go{background:#7d9bff;color:#11141b}:root[data-theme=dark] #ihUpd .x{background:#232a38;color:#e8ecf4}";
  document.head.appendChild(st);
  var d=document.createElement("div");d.id="ihUpd";d.setAttribute("role","status");
  d.innerHTML='<span title="Сайт оновився. Оновіть сторінку, коли закінчите завдання.">🔄 Сайт оновився<span class="u2">: оновіть після завдання</span></span><button type="button" class="go">Оновити</button><button type="button" class="x" aria-label="Закрити">✕</button>';
  document.body.appendChild(d);
  d.querySelector(".go").onclick=function(){location.reload()};d.querySelector(".x").onclick=function(){d.remove()}}
 /* перший візит: сторінка завантажилась ще без service worker. Просимо її та її файли вдруге вже через нього (браузер бере їх зі свого кешу),
    тож урок, відкритий один раз, відкриється й без інтернету */
 function first(){setTimeout(function(){try{var U={};U[location.pathname+location.search]=1;performance.getEntriesByType("resource").forEach(function(r){var u=new URL(r.name);
   if(u.origin===location.origin&&/\.(js|css|json|png|jpe?g|webp|svg|gif|mp3|ogg|wav|m4a|woff2?|glb|wasm)$/i.test(u.pathname)&&!/^\/(media\/|sw\.js)/.test(u.pathname))U[u.pathname+u.search]=1});
   var L=Object.keys(U);(function go(){var u=L.shift();if(u)fetch(u).then(go,go)})()}catch(e){}},1500)}
 function plain(){navigator.serviceWorker.register("/sw.js").catch(function(){})}
 function go(){if(!window.workbox||!window.workbox.Workbox)return plain();
  var wb=new window.workbox.Workbox("/sw.js");
  /* isUpdate — сторінкою вже керувала попередня версія, тобто це справді оновлення, а не перший візит */
  wb.addEventListener("controlling",function(e){if(e.isUpdate)toast();else first()});
  wb.register().catch(function(){});
  window.__ihWb=wb}
 function start(){var s=document.createElement("script");s.src="/site/vendor/workbox/workbox-window.prod.umd.js";s.onload=go;s.onerror=plain;document.head.appendChild(s)}
 if(document.readyState==="complete")start();else addEventListener("load",start);
 window.__ihUpdToast=toast; /* для перевірки на скриншоті */
})();
