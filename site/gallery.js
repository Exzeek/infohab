/* Галерея робіт учнів: кнопка «🖼 У галерею» для середовищ.
   Робота йде в Firebase gal/q (на перевірку) → учитель схвалює на /galereia/ → gal/p + gal/d. */
(function(){
if(window.GAL)return;
function need(){return new Promise(function(ok,no){if(window.LIVE)return ok(window.LIVE);
  var s=document.getElementById("liveJs");if(!s){s=document.createElement("script");s.id="liveJs";s.src="/site/live.js";document.head.appendChild(s)}
  var n=0,t=setInterval(function(){if(window.LIVE){clearInterval(t);ok(window.LIVE)}else if(++n>100){clearInterval(t);no(new Error("live"))}},100)})}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* зменшити картинку до JPEG */
function shrink(src,max,q,bg){return new Promise(function(ok){var done=function(im){var w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=Math.min(1,max/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);var x=c.getContext("2d");x.fillStyle=bg||"#ffffff";x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality="high";x.drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",q||.82))};
  if(typeof src!=="string")return done(src);var im=new Image();im.onload=function(){done(im)};im.onerror=function(){ok("")};im.src=src})}
var NAME=/^[A-ZА-ЯІЇЄҐ][a-zа-яіїєґ'ʼ’-]{1,19} [A-ZА-ЯІЇЄҐ]\.?$/;
var CSS=".gal-ov{position:fixed;inset:0;z-index:9999;background:#0b0d1acc;display:grid;place-items:center;padding:14px;font-family:Nunito,system-ui,sans-serif}"+
".gal-dl{background:#fff;color:#1b1e28;border-radius:22px;max-width:520px;width:100%;max-height:92vh;overflow:auto;padding:18px 18px 16px;box-shadow:0 30px 80px #0008;display:grid;gap:10px}"+
".gal-dl h2{margin:0;font:800 20px Unbounded,Nunito,sans-serif}.gal-dl .pv{width:100%;max-height:260px;object-fit:contain;border-radius:14px;background:#f1f3f5}"+
".gal-dl label{display:grid;gap:4px;font:800 14px Nunito,sans-serif}.gal-dl input{width:100%;min-width:0;font:700 16px Nunito,sans-serif;padding:9px 12px;border:2px solid #dee2e6;border-radius:12px}"+
".gal-dl input:focus{outline:none;border-color:#7048e8}.gal-dl .r{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.gal-dl .n{font-size:13px;color:#555;margin:0}"+
".gal-dl button{font:800 15px Nunito,sans-serif;border:0;border-radius:999px;padding:10px 18px;cursor:pointer;background:#f1f3f5;color:#1b1e28}.gal-dl button.go{background:linear-gradient(135deg,#7048e8,#e64980);color:#fff}"+
".gal-dl .er{color:#c92a2a;font-weight:800;font-size:14px;min-height:1em}.gal-dl a{color:#7048e8;font-weight:800}";
function dialog(o){var st=document.getElementById("galCss");if(!st){st=document.createElement("style");st.id="galCss";st.textContent=CSS;document.head.appendChild(st)}
  var who=ls("gal-who")||{},me=null;try{me=window.LIVE&&LIVE.me()}catch(e){}if(!who.by&&me&&NAME.test(me.name))who.by=me.name;
  var ov=document.createElement("div");ov.className="gal-ov";ov.innerHTML='<div class="gal-dl" role="dialog" aria-modal="true" aria-label="Надіслати в галерею"><h2>🖼 У галерею</h2>'+
   (o.img?'<img class="pv" alt="" src="'+(o.img.toDataURL?o.img.toDataURL("image/jpeg",.7):o.img)+'">':"")+
   '<label>Назва роботи<input id="gT" maxlength="40" value="'+esc(o.title||"")+'" placeholder="Напр.: Котик-космонавт"></label>'+
   '<div class="r" style="align-items:end"><label style="flex:1;min-width:180px">Ім\'я та перша літера прізвища<input id="gB" maxlength="24" value="'+esc(who.by||"")+'" placeholder="Марко К."></label>'+
   '<label style="width:110px">Клас<input id="gC" maxlength="5" value="'+esc(who.cls||"")+'" placeholder="5-А"></label></div>'+
   '<p class="n">Роботу побачать усі на сторінці «Галерея» після перевірки вчителем. Повне прізвище не пиши.'+(o.note?" "+esc(o.note):"")+'</p>'+
   '<div class="er" id="gE"></div><div class="r"><button class="go" id="gGo">🚀 Надіслати</button><button id="gX">Скасувати</button></div></div>';
  document.body.appendChild(ov);var $=function(s){return ov.querySelector(s)};
  var close=function(){ov.remove();document.removeEventListener("keydown",k)},k=function(e){if(e.key==="Escape")close()};document.addEventListener("keydown",k);
  $("#gX").onclick=close;ov.addEventListener("click",function(e){if(e.target===ov)close()});setTimeout(function(){$(o.title?"#gB":"#gT").focus()},50);
  $("#gGo").onclick=function(){var t=$("#gT").value.trim(),by=$("#gB").value.trim().replace(/\s+/g," "),cls=$("#gC").value.trim().toUpperCase().replace(/\s/g,"");
    if(t.length<2){$("#gE").textContent="Напиши назву роботи";return}
    if(!NAME.test(by)){$("#gE").textContent="Напиши ім'я з великої літери й першу літеру прізвища: «Марко К.»";return}
    if(!/^\d{1,2}(-?[А-ЯІЇЄҐA-Z])?$/.test(cls)){$("#gE").textContent="Клас — число й літера: 5-А";return}
    if(!/\.$/.test(by))by+=".";ls("gal-who",{by:by,cls:cls});$("#gGo").disabled=true;$("#gGo").textContent="⏳ Надсилаю…";$("#gE").textContent="";
    send(Object.assign({},o,{title:t,by:by,cls:cls})).then(function(id){
      ov.querySelector(".gal-dl").innerHTML='<h2>✅ Надіслано!</h2><p style="margin:0;font-size:16px">Учитель перегляне роботу «'+esc(t)+'», і вона з\'явиться в галереї для всіх.</p><div class="r"><a href="/galereia/" target="_blank" rel="noopener">🖼 Відкрити галерею</a><span style="flex:1"></span><button class="go" id="gOk">Добре</button></div>';
      ov.querySelector("#gOk").onclick=close;try{o.onSent&&o.onSent(id)}catch(e){}
    },function(e){$("#gGo").disabled=false;$("#gGo").textContent="🚀 Надіслати";
      $("#gE").textContent=e&&e.big?"Робота завелика для галереї — зменш кількість кадрів чи героїв.":e&&(e.status===401||e.status===403)?"Галерея ще не ввімкнена вчителем. Спробуй пізніше.":"Немає зв'язку з інтернетом. Спробуй ще раз."})}}
/* лист учителю одразу (Web3Forms, той самий ключ, що у site/feedback.js): лише про першу роботу в черзі, далі мовчить, доки вчитель її не розбере.
   Імені, класу й назви роботи в листі немає. Запасний шлях: .github/workflows/halereia.yml. */
var KIND={mult:"мультик",draw:"малюнок",barvynka:"малюнок із Барвинки",foto:"фото",pix:"піксель-арт",design:"дизайн",game:"гра"};
function tell(L,env){return L.api("gal/c?shallow=true").then(function(c){if(Object.keys(c||{}).length!==1)return;
  return fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"c0c99106-d9e3-4332-b4f3-8949459ad57e",
    subject:"urokinfo · 🖼 Нова робота в галереї",from_name:"urokinfo · Галерея",message:"Нова робота чекає на перевірку: "+(KIND[env]||"робота")+".\nВідкрити на учительському комп'ютері: https://urokinfo.com.ua/galereia/#perevirka\n\nПро наступні роботи листа не буде, доки черга не спорожніє."})})})}
function send(o){return need().then(function(L){return Promise.all([shrink(o.img,1400,.86,o.bg),shrink(o.img,480,.78,o.bg)]).then(function(im){
  var data=o.data==null?null:(typeof o.data==="string"?o.data:JSON.stringify(o.data));
  if(im[0].length>700000||(data&&data.length>900000)){var e=new Error("big");e.big=1;throw e}
  return L.token().then(function(a){var rec={env:o.env,en:o.envName||"",t:o.title,by:o.by,cls:o.cls,img:im[0],th:im[1],uid:a.uid,ts:{".sv":"timestamp"}};if(data)rec.data=data;if(o.w&&o.h){rec.w=o.w;rec.h=o.h}
    return L.api("gal/q","POST",rec)}).then(function(r){L.api("gal/c/"+r.name,"PUT",true).then(function(){return tell(L,o.env)}).catch(function(){});/* позначка «нова робота» без вмісту: лічильник і сповіщення вчителю */var mine=ls("gal-mine")||[];mine.unshift({id:r.name,t:o.title,env:o.env,at:Date.now()});ls("gal-mine",mine.slice(0,30));return r.name})})})}
/* кнопка: GAL.button(контейнер, ()=>({env,envName,title,img,data})) */
function button(where,get,label){var b=document.createElement("button");b.type="button";b.className=(where&&where.dataset&&where.dataset.galCls)||"tb";b.textContent=label||"🖼 У галерею";b.title="Показати роботу всім у галереї сайту";
  b.onclick=function(){Promise.resolve(get()).then(function(o){if(!o)return;dialog(o)})};if(where)where.appendChild(b);return b}
window.GAL={open:dialog,send:send,button:button,shrink:shrink,NAME:NAME};
/* середовища кладуть ініціалізацію в window.GALQ, поки скрипт вантажиться */
var q=window.GALQ||[];window.GALQ={push:function(f){try{f()}catch(e){}}};for(var i=0;i<q.length;i++)window.GALQ.push(q[i]);
})();
