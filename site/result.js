/* 🏆 «Результат місії»: продукт, який учень будує, видно на сторінці уроку й він росте з кожним етапом.
   Сцена читає стан місії (виконані етапи) і самі відповіді учня з DOM (розкладені картки, введені поля). */
(function(){
var LS=window.__LS,root=document.getElementById("mRoot");
if(!LS||!LS.api||!root||document.getElementById("resPanel"))return;
var L=LS.L,ST=(L&&L.mission&&L.mission.stages)||[],lid=(location.pathname.match(/^\/a\/([^\/]+)\//)||[])[1];
/* ---------- доступ до стану місії ---------- */
function cards(){var out=[];root.querySelectorAll(":scope > .card").forEach(function(c){var h=c.querySelector("h3");var m=h&&h.textContent.match(/Етап\s+(\d+)/);if(m)out[+m[1]-1]=c});return out}
function done(){var it=(LS.S&&LS.S.m&&LS.S.m.items)||[];return ST.map(function(s,i){return!!(it[i]&&it[i].done)})}
function placed(i){var c=cards()[i],o={};if(!c)return o;c.querySelectorAll(".bin").forEach(function(b,bi){b.querySelectorAll(".chip").forEach(function(ch){o[ch.textContent.trim()]=bi})});return o}
function fields(i){var c=cards()[i];if(!c)return[];return[].map.call(c.querySelectorAll("input,select"),function(x){return x.tagName==="SELECT"?(x.selectedIndex>=0&&x.value!==""?x.options[x.selectedIndex].text:""):x.value})}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* ---------- рендер pygame-операцій ---------- */
function css(c){return"rgb("+c[0]+","+c[1]+","+c[2]+")"}
function op(x,o){var t=o[0];if(t==="fill"){x.fillStyle=css(o[1]);x.fillRect(0,0,x.canvas.width,x.canvas.height);return}
 if(t==="text"||t==="img")return;var c=css(o[1]);x.fillStyle=c;x.strokeStyle=c;x.beginPath();
 var F=function(w){if(w>0){x.lineWidth=w;x.stroke()}else x.fill()};
 if(t==="line"){x.lineWidth=Math.max(1,o[4]);x.moveTo(o[2][0],o[2][1]);x.lineTo(o[3][0],o[3][1]);x.stroke()}
 else if(t==="lines"){x.lineWidth=Math.max(1,o[4]);o[3].forEach(function(p,k){k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});if(o[2])x.closePath();x.stroke()}
 else if(t==="rect"){var a=o[2],W=o[3];if(W>0){x.lineWidth=W;x.strokeRect(a[0]+W/2,a[1]+W/2,a[2]-W,a[3]-W)}else x.fillRect(a[0],a[1],a[2],a[3])}
 else if(t==="circle"){var W2=o[4];x.arc(o[2][0],o[2][1],W2>0?o[3]-W2/2:o[3],0,Math.PI*2);F(W2)}
 else if(t==="ellipse"){var e=o[2],W3=o[3];x.ellipse(e[0]+e[2]/2,e[1]+e[3]/2,Math.max(0,e[2]/2-(W3>0?W3/2:0)),Math.max(0,e[3]/2-(W3>0?W3/2:0)),0,0,Math.PI*2);F(W3)}
 else if(t==="polygon"){o[2].forEach(function(p,k){k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.closePath();F(o[3])}
 else if(t==="arc"){var r=o[2],W4=Math.max(1,o[5]);x.lineWidth=W4;x.ellipse(r[0]+r[2]/2,r[1]+r[3]/2,Math.max(0,r[2]/2-W4/2),Math.max(0,r[3]/2-W4/2),0,-o[3],-o[4],true);x.stroke()}}
/* ---------- сцени ---------- */
var SCN={};
/* малюнок кодом: деталі накладаються на одне полотно — справжня емблема */
SCN.pyComposite=function(D){var py=ST.map(function(s,i){return s.target?i:-1}).filter(function(i){return i>=0});
 var bg=null;py.forEach(function(i){var f=ST[i].target.ops.find(function(o){return o[0]==="fill"});if(f)bg=f[1]});
 var cv=document.createElement("canvas");cv.width=400;cv.height=300;var x=cv.getContext("2d");x.fillStyle=css(bg||[20,20,60]);x.fillRect(0,0,400,300);
 py.forEach(function(i){x.globalAlpha=D[i]?1:0.13;ST[i].target.ops.forEach(function(o){if(o[0]!=="fill")op(x,o)})});x.globalAlpha=1;
 var n=py.filter(function(i){return D[i]}).length;
 return{html:'<img alt="Емблема" style="width:100%;max-width:520px;border-radius:12px;display:block;margin:auto" src="'+cv.toDataURL()+'">',cap:n===py.length?"✨ Емблему повністю намальовано твоїм кодом!":"Деталей намальовано: "+n+" з "+py.length+". Бліді — ще попереду.",n:n,t:py.length,png:cv}};
/* альбом: кожен етап — окремий результат коду */
SCN.pyGallery=function(D){var py=ST.map(function(s,i){return s.target?i:-1}).filter(function(i){return i>=0});var h='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">';
 py.forEach(function(i){var r=ST[i].target,cv=document.createElement("canvas");cv.width=r.size[0];cv.height=r.size[1];var x=cv.getContext("2d");x.fillStyle="#000";x.fillRect(0,0,cv.width,cv.height);if(D[i])r.ops.forEach(function(o){op(x,o)});
  h+='<figure style="margin:0;text-align:center;font:700 11px var(--f-body,system-ui);color:var(--muted)"><img style="width:100%;border-radius:8px;'+(D[i]?"":"opacity:.25")+'" src="'+cv.toDataURL()+'">'+(D[i]?"✓ ":"🔒 ")+esc(ST[i].title)+'</figure>'});
 var n=py.filter(function(i){return D[i]}).length;return{html:h+"</div>",cap:"Твої програми: "+n+" з "+py.length,n:n,t:py.length}};
/* 7 клас, Т1: мережа Кібербази збирається з відповідей учня */
SCN.net7=function(D){var P=placed(0),F=fields(1);
 var DEV=[["Стаціонарний ПК монтажу відео","🖥️","ПК монтажу",90,70],["Ігрова консоль біля роутера","🎮","Консоль",90,200],["Ноутбук, який носять по школі","💻","Ноутбук",420,60],["Смартфон гостя","📱","Смартфон гостя",430,200],["Бездротові навушники","🎧","Навушники",30,120],["Бездротова миша з адаптером Bluetooth","🖱️","Миша",30,30],["Зовнішній SSD для архіву","💽","SSD",170,20],["Вебкамера до ПК","📷","Вебкамера",175,240]];
 var RX=260,RY=140,pc={x:90,y:70},s='<svg viewBox="0 0 520 300" style="width:100%;display:block"><rect x="4" y="4" width="512" height="292" rx="14" fill="var(--bg,#f1f3f5)" stroke="#adb5bd" stroke-width="3"/>';
 var ssid=(F[0]||"").trim(),sec=F[1]||"",guest=F[3]||"";
 /* лінії з'єднань — так, як розклав учень */
 DEV.forEach(function(d){var b=P[d[0]];if(b==null)return;var x=d[3],y=d[4];
  if(b===0)s+='<line x1="'+x+'" y1="'+y+'" x2="'+(D[2]?RX-70:RX)+'" y2="'+(D[2]?RY+40:RY)+'" stroke="#2b8a3e" stroke-width="5"/>';
  else if(b===1)s+='<line x1="'+x+'" y1="'+y+'" x2="'+RX+'" y2="'+RY+'" stroke="#1c7ed6" stroke-width="3" stroke-dasharray="7 7"/>';
  else if(b===2)s+='<line x1="'+x+'" y1="'+y+'" x2="'+pc.x+'" y2="'+pc.y+'" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="2 5"/>';
  else s+='<line x1="'+x+'" y1="'+y+'" x2="'+pc.x+'" y2="'+pc.y+'" stroke="#495057" stroke-width="3"/>'});
 if(D[2])s+='<line x1="'+(RX-70)+'" y1="'+(RY+40)+'" x2="'+RX+'" y2="'+RY+'" stroke="#2b8a3e" stroke-width="6"/><rect x="'+(RX-98)+'" y="'+(RY+28)+'" width="56" height="24" rx="5" fill="#343a40"/><text x="'+(RX-70)+'" y="'+(RY+45)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">комутатор</text>'+
  '<line x1="'+RX+'" y1="'+RY+'" x2="500" y2="280" stroke="#ae3ec9" stroke-width="5"/><text x="496" y="270" text-anchor="end" font-size="11" font-weight="800" fill="#ae3ec9">оптика → спортзал 300 м</text><text x="360" y="285" font-size="20">📺</text><text x="384" y="282" font-size="10" fill="#868e96">DLNA</text>';
 if(D[3])s+='<text x="470" y="140" font-size="22">📶</text><text x="466" y="160" font-size="10" font-weight="800" fill="#2b8a3e" text-anchor="middle">точка доступу</text>';
 /* роутер з налаштуваннями учня */
 s+='<circle cx="'+RX+'" cy="'+RY+'" r="30" fill="var(--surface,#fff)" stroke="'+(D[1]?"#2b8a3e":"#adb5bd")+'" stroke-width="4"/><text x="'+RX+'" y="'+(RY+10)+'" text-anchor="middle" font-size="28">📡</text>';
 s+='<text x="'+RX+'" y="'+(RY-38)+'" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">'+esc(ssid?"«"+ssid+"»":"Wi‑Fi без назви")+'</text>';
 if(sec)s+='<text x="'+RX+'" y="'+(RY+48)+'" text-anchor="middle" font-size="12" font-weight="800" fill="'+(sec==="WPA3"?"#2b8a3e":"#e03131")+'">'+(sec==="WPA3"?"🔒 WPA3":"⚠ "+esc(sec))+'</text>';
 if(/Окрема/.test(guest))s+='<text x="'+(RX+40)+'" y="'+(RY-8)+'" font-size="11" font-weight="800" fill="#1c7ed6">🧳 гостьова</text>';
 DEV.forEach(function(d){var b=P[d[0]],on=b!=null;s+='<g opacity="'+(on?1:.3)+'"><text x="'+d[3]+'" y="'+(d[4]+8)+'" text-anchor="middle" font-size="24">'+d[1]+'</text><text x="'+d[3]+'" y="'+(d[4]+24)+'" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">'+d[2]+'</text>'+(D[3]&&on?'<text x="'+(d[3]+14)+'" y="'+(d[4]-8)+'" font-size="12">✅</text>':"")+'</g>'});
 s+='<text x="14" y="290" font-size="10" fill="#868e96">— кабель   - - Wi‑Fi   ··· Bluetooth   — USB</text></svg>';
 var n=D.filter(Boolean).length;
 return{html:s,cap:["Розклади пристрої — на схемі з'являться з'єднання.","Під'єднання є! Тепер налаштуй роутер: назва й захист з'являться на схемі.","Роутер захищено. Розшир мережу — додадуться комутатор, оптика й DLNA.","Залишилась діагностика — і мережа запрацює.","🛰️ Мережа Кібербази працює — це твоя схема!"][Math.min(4,n)],n:n,t:ST.length}};
var REG={StakgYdFDukqyRr92hdEip:"net7",DR36AkuLTiPn18UNnDrivH:"pyComposite"};
var key=REG[lid]||(ST.some(function(s){return s.target&&s.target.ops})?"pyGallery":null);
if(!key)return;
/* ---------- панель ---------- */
var st=document.createElement("style");st.textContent="#resPanel{border:3px solid #fab005!important}#resPanel .rh{display:flex;justify-content:space-between;align-items:center;gap:8px}#resPanel .rh b{font:800 17px var(--f-display,system-ui)}#resPanel .rb{height:8px;border-radius:99px;background:var(--line);overflow:hidden}#resPanel .rb i{display:block;height:100%;background:#fab005;transition:width .4s}#resPanel .rc{font:700 14px var(--f-body,system-ui)}#resPanel.pop{animation:rpop .7s}@keyframes rpop{40%{transform:scale(1.02);box-shadow:0 0 0 8px #fab00555}}";document.head.appendChild(st);
var P=document.createElement("div");P.className="card";P.id="resPanel";root.parentNode.insertBefore(P,root);
var last=-1,timer=null;
function paint(){var D=done(),r=SCN[key](D);
 P.innerHTML='<div class="rh"><b>🏆 Твій результат</b><span class="rc">'+r.n+" / "+r.t+'</span></div><div class="rb"><i style="width:'+(100*r.n/Math.max(1,r.t))+'%"></i></div>'+r.html+'<div class="rc">'+r.cap+'</div>'+(r.png&&r.n===r.t?'<button type="button" class="btn ghost" id="resDl">⬇ Зберегти зображення</button>':"");
 var dl=document.getElementById("resDl");if(dl)dl.onclick=function(){var a=document.createElement("a");a.href=r.png.toDataURL("image/png");a.download="emblema.png";a.click()};
 if(last>=0&&r.n>last){P.classList.remove("pop");void P.offsetWidth;P.classList.add("pop")}last=r.n}
var orig=LS.api.report;LS.api.report=function(){var x=orig.apply(LS.api,arguments);clearTimeout(timer);timer=setTimeout(paint,250);return x};
new MutationObserver(function(){clearTimeout(timer);timer=setTimeout(paint,300)}).observe(root,{subtree:true,childList:true});
root.addEventListener("input",function(){clearTimeout(timer);timer=setTimeout(paint,300)});root.addEventListener("change",function(){clearTimeout(timer);timer=setTimeout(paint,200)});
paint();
})();
