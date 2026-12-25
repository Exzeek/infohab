/* Окремі 3D-ігри (Космодиспетчер, Кібер-фортеця, Цифрова ферма, Рибалка) → Пульт і журнал.
   Гра викликає GL.init(...) при старті й зміні класу, GL.lv(...) після кожної спроби рівня
   (Рибалка — GL.cnt(...)). Модуль рахує прогрес цього сеансу (sessionStorage: спільний ПК
   не змішує учнів), шле його наживо через LIVE.report і дає «📤 Вчителю» з рядком v1|…
   у тому ж форматі, що й kit.js середовищ. Коди рівнів: Р1…Рn; «н» — пробував, але не пройшов. */
(function(){
 if(window.GL)return;
 var FORM="https://docs.google.com/forms/d/e/1FAIpQLSeaDGNzqpEMjZyDt4WUwg3k3FAhGGW4pG1E8IcOk8b4LQsBVw/viewform?usp=pp_url&entry.1997531456=";
 var C=null,S=null,tm=null;
 function key(){return "gl-"+C.id+"-"+C.k}
 function ss(k,v){try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k)||"null");sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
 function clean(v){return String(v==null?"":v).replace(/[|\n\r~,:]/g," ").replace(/\s+/g," ").trim()||"—"}
 function hm(ms){var s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+" хв "+String(s%60).padStart(2,"0")+" с"}
 function load(){S=ss(key())||{t0:Date.now(),lv:{}};if(!S.lv)S.lv={}}
 function save(){ss(key(),S)}
 /* оцінка: як у середовищ — частка пройденого, поправка на якість (зірки чи влучність) */
 function calc(){
  if(C.calc){var o=C.calc();return{d:o.d||0,t:o.t||1,e:o.e||0,g:o.g==null?null:o.g,x:o.x||"",w:o.w||"",q:o.q||""}}
  if(C.mode==="fish"){var c=S.c||{},ok=c.ok||0,bad=c.bad||0,acc=ok+bad?ok/(ok+bad):1,n=c.fish||0,kb=S.kb||{};
   var ks=Object.keys(kb).sort(function(a,b){return kb[b]-kb[a]}).slice(0,8);
   return{d:n,t:C.total,e:bad+(c.lost||0),g:n?Math.max(1,Math.min(12,Math.round(12*Math.min(1,n/C.total)*(0.7+0.3*acc)))):null,
    x:ks.map(function(k){return clean(k)+":"+kb[k]}).join(","),w:ks.map(function(k){return "⌨~"+clean(k)+"~"+kb[k]}).join("|"),q:"влучність "+Math.round(100*acc)+"% · зірвалось "+(c.lost||0)}}
  var t=C.total,d=0,st=0,e=0,X=[],W=[];
  /* x — лише рівні, які учень пробував (щоб «Найважчі» в Пульті не забивали ще не відкриті рівні); d і t Пульт бере з report */
  for(var i=0;i<t;i++){var L=S.lv[i];if(!L)continue;
   if(L.ok){d++;st+=L.s||1}e+=L.e||0;X.push("Р"+(i+1)+":"+(L.e||0)+(L.ok?"":"н"));
   Object.keys(L.w||{}).forEach(function(w){W.push("Р"+(i+1)+"~"+clean(w)+"~"+L.w[w])})}
  var avg=d?st/d:0,g=d?Math.max(1,Math.min(12,Math.round(12*(d/t)*(0.7+0.1*avg)))):null;
  return{d:d,t:t,e:e,g:g,x:X.join(","),w:W.slice(0,12).join("|"),q:d?"⭐ "+st+" з "+3*d:""}}
 function now(){clearTimeout(tm);if(!C||!window.LIVE||!LIVE.report)return;var r=calc();
  var o={env:C.title,set:C.set,d:r.d,t:r.t,g:r.d>=r.t?r.g:null,e:r.e,x:r.x||null,w:r.w||null,m:Math.floor((Date.now()-S.t0)/60000)};if(C.mode==="fish")o.fi=r.d;LIVE.report(o)}
 function push(){clearTimeout(tm);tm=setTimeout(now,400)}
 function row(name,cls,fin){var r=calc();
  return["v1",C.k||"—",C.title+" · "+C.set,clean(cls),clean(name),1,"гра",r.g||"—",r.d+" з "+r.t+(r.q?" · "+r.q:""),r.t?Math.round(100*r.d/r.t):0,r.e,hm(Date.now()-S.t0),"—","",fin||r.d>=r.t?"завершено":"не завершено",r.x||"—"].join("|")}
 window.__urow=function(n,c){return C?row(n,c):null};
 /* ---- кнопка й вікно «Надіслати вчителю» ---- */
 var css=".glfab{position:fixed;left:12px;top:calc(env(safe-area-inset-top,0px) + 60px);z-index:6;border:0;border-radius:999px;padding:9px 14px;font:800 14px Nunito,system-ui,sans-serif;color:#18202f;background:#ffb020;box-shadow:0 4px 12px #0003;cursor:pointer;opacity:.95}"+
  ".glfab:focus-visible{outline:3px solid #fff;outline-offset:2px}.glov{position:fixed;inset:0;z-index:1000;background:#0008;display:grid;place-items:center;padding:16px}"+
  ".glbx{background:#fff;color:#18202f;border-radius:20px;max-width:420px;width:100%;max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;padding:20px 20px 16px;font:16px/1.45 Nunito,system-ui,sans-serif;box-shadow:0 20px 60px #0006}"+
  ".glbx h2{margin:0 0 8px;font:800 21px Unbounded,Nunito,sans-serif}.glbx .gls{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}"+
  ".glbx .gls div{background:#f4f6fb;border-radius:12px;padding:8px;text-align:center;font-size:13px;color:#5b6578}.glbx .gls b{display:block;font-size:20px;color:#18202f}"+
  ".glbx label{display:block;font-weight:700;font-size:14px;margin-top:8px}.glbx input{width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid #dfe4ee;border-radius:10px;font:inherit}"+
  ".glbx .glr{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}.glbx button{border:0;border-radius:12px;padding:10px 16px;font:800 15px Nunito,sans-serif;cursor:pointer;background:#e9edf5;color:#18202f}"+
  ".glbx .glgo{background:#2f5bea;color:#fff}.glbx small{color:#5b6578}@media(max-width:600px){.glfab{padding:7px 11px;font-size:13px}}";
 function ui(){if(document.getElementById("glFab"))return;var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  var b=document.createElement("button");b.type="button";b.id="glFab";b.className="glfab";b.textContent="📤 Вчителю";b.title="Надіслати результат учителю";b.onclick=open;document.body.appendChild(b)}
 function open(){if(!C)return;var r=calc(),L=null;try{L=JSON.parse(localStorage.getItem("live")||"null")}catch(e){}
  var nm="";try{nm=localStorage.getItem("gl-name")||""}catch(e){}if(L&&L.name)nm=L.name;
  var ov=document.createElement("div");ov.className="glov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","Надіслати вчителю");
  ov.innerHTML='<div class="glbx"><h2>📤 Надіслати вчителю</h2><small>'+C.title+' · '+C.set+' · за цей сеанс</small><div class="gls"><div><b>'+r.d+' з '+r.t+'</b>'+(C.unit||"рівнів")+'</div><div><b>'+r.e+'</b>помилок</div><div><b>'+(r.g||"—")+'</b>оцінка</div></div>'+
   (r.q?'<small>'+r.q+'</small>':'')+'<div class="f"><label for="jName">Ім\'я та перша літера прізвища</label><input id="jName" autocomplete="off" maxlength="40" value="'+nm.replace(/"/g,"&quot;")+'"><label for="jCls">Клас</label><input id="jCls" autocomplete="off" maxlength="12" placeholder="'+(C.k||5)+'-А"></div>'+
   '<div class="glr"><button type="button" data-x>Закрити</button><button type="button" class="glgo" data-go>📤 Надіслати</button></div></div>';
  document.body.appendChild(ov);try{window.IHPROOF&&IHPROOF.paint&&IHPROOF.paint()}catch(e){}var inp=ov.querySelector("#jName");setTimeout(function(){inp.focus()},50);
  function close(){ov.remove();document.removeEventListener("keydown",esc)}function esc(e){if(e.key==="Escape")close()}document.addEventListener("keydown",esc);
  ov.onclick=function(e){if(e.target===ov||e.target.closest("[data-x]"))close();else if(e.target.closest("[data-go]")){var n=inp.value.trim();if(n.length<2){inp.focus();inp.style.borderColor="#e03131";return}
   try{localStorage.setItem("gl-name",n)}catch(x){}var c=ov.querySelector("#jCls").value.trim();window.open(FORM+encodeURIComponent(row(n,c)),"_blank","noopener");now();close()}}}
 window.GL={
  /* o: {id, title, k (клас), set (назва набору), total (кількість рівнів), unit} */
  init:function(o){C=o;load();ui();push()},
  /* рівень i (з 0): ok — пройдено, s — зірки 1–3, e — помилок за спробу (без e: невдача = 1), why — причина, w — {причина: скільки} */
  lv:function(i,o){if(!C)return;var L=S.lv[i]||(S.lv[i]={ok:false,s:0,e:0,w:{}});L.e+=o.e!=null?o.e:(o.ok?0:1);
   if(o.ok){L.ok=true;L.s=Math.max(L.s||0,o.s||1);window.XP&&XP.gain("game:"+C.id+":"+C.k+":"+i,10*L.s,C.id,{perfect:L.s===3&&!(o.e>0)})}if(o.why){L.w[o.why]=(L.w[o.why]||0)+1}if(o.w)Object.keys(o.w).forEach(function(k){L.w[k]=(L.w[k]||0)+o.w[k]});save();push()},
  /* лічильники (Рибалка, mode:"fish"): fish — спіймано, lost — зірвалось, ok/bad — натискання; key — клавіша з помилкою */
  cnt:function(f,n,key){if(!C)return;var c=S.c||(S.c={});c[f]=(c[f]||0)+(n||1);if(key){var kb=S.kb||(S.kb={});kb[key]=(kb[key]||0)+1}if(f==="fish"&&window.XP)XP.bump("game:"+C.id+":fish",4,40,C.id);save();push()},
  /* ping — переслати стан у Пульт (для ігор зі своєю оцінкою C.calc, напр. ГраМайстерня) */
  ping:function(){if(C)push()},
  open:open,calc:function(){return C?calc():null},row:row
 };
})();
/* сигналізація поломок: технічні помилки → автору (site/err.js) */
(function(){if(window.__ihErr||document.getElementById("errJs"))return;var s=document.createElement("script");s.id="errJs";s.src="/site/err.js";s.async=true;(document.head||document.documentElement).appendChild(s)})();
