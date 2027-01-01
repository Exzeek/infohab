/* Пульт: вкладка «🖥 Екрани» — картинки сторінок, на яких працюють учні, пауза «⏸ Увага» і «▶ Завдання всім».
   Працює поверх глобальних CODE, META, ST, SEEN, HIDE, T, rows, setMeta, esc з pult/index.html. Бік учня — site/ekran.js.
   Поки вкладка відкрита, раз на хвилину міняємо meta.sc: учні шлють картинки лише доти. meta.fo — чию картинку відкрито великою.
   Картинки лежать тут у PIC, а не в ST: у Журнал, CSV і таблицю вони не потрапляють. */
(function(){
var live=document.getElementById("live");if(!live)return;
var PIC={},GOT={},ON=false,FO=null,FLT="",beat=null,t0=0,PZ=0,pzT=null,big=null,EL={},PMAX=300000;
var css=document.createElement("style");css.textContent=
"main.ek>a,main.ek>p,main.ek>#tourB,main.ek>#tyT{display:none!important}#live.ek>*:not(#ekT):not(#ekP):not(#ekZ){display:none!important}"+
"#ekT{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap;border-bottom:4px solid var(--acc)}#ekT .tb{display:flex;gap:6px}#ekT .tb button{border-radius:14px 14px 0 0;border-bottom:0;font-size:17px;padding:10px 18px;background:var(--line);margin:0}#ekT .tb button[aria-selected=true]{background:var(--acc);border-color:var(--acc);color:#fff}"+
"#ekT .ac{display:flex;gap:8px;padding-bottom:8px}#ekA{background:#ffb020;border-color:#d98a00;color:#2a1a00}"+
"#ekZ{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#ffb020;color:#2a1a00;border-radius:16px;padding:12px 16px;font-weight:800;font-size:17px}#ekZ button{background:#2a1a00;color:#fff;border-color:#2a1a00}"+
"#ekP{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}#ekC{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#ekC button{border-radius:999px}#ekC button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}#ekC .mut{margin-left:auto;font-size:14px}"+
"#ekG{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}"+
".ekc{display:block;width:100%;padding:0;text-align:left;background:var(--s);border:2px solid var(--line);border-radius:16px;overflow:hidden;position:relative;box-shadow:0 4px 0 var(--line)}.ekc:focus-visible{outline:3px solid var(--acc);outline-offset:2px}.ekc.w{border-color:#e8590c;box-shadow:0 4px 0 #e8590c}.ekc.z{opacity:.6}"+
".ekc .i{position:relative;display:grid;place-items:center;aspect-ratio:16/9;background:var(--line);overflow:hidden}.ekc .i img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}.ekc .i img.p{object-fit:cover;object-position:50% 30%}.ekc .i span{font:700 14px/1.35 Nunito,sans-serif;color:var(--ink);text-align:center;padding:8px 12px;overflow-wrap:anywhere}.ekc .i span b{display:block;font-size:34px;line-height:1.2}"+
".ekc .n{display:flex;justify-content:space-between;gap:8px;padding:8px 12px 2px;font:800 17px/1.3 Nunito,sans-serif}.ekc .n span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ekc .n small{color:var(--mut);font-size:14px;white-space:nowrap}.ekc .bar{margin:4px 12px 12px;height:8px}"+
".ekb{position:absolute;left:8px;top:8px;max-width:calc(100% - 16px);background:#c2410c;color:#fff;border-radius:999px;padding:3px 11px;font:800 14px/1.4 Nunito,sans-serif}.ekb.k{background:#276b2b}.ekb.g{background:#495057}"+
"#ekB{border:0;padding:0;margin:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:var(--bg);color:var(--ink)}#ekB[open]{display:flex;flex-direction:column}#ekB .h{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 14px;flex-wrap:wrap}#ekB .h b{font:800 20px/1.2 Nunito,sans-serif}#ekB .h .r{display:flex;gap:8px}#ekB .v{flex:1;min-height:0;display:grid;place-items:center;padding:0 10px 10px}#ekB .v img{max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain}#ekB .v span{font:800 20px/1.4 Nunito,sans-serif;text-align:center}"+
"#ekB.s{background:#000}#ekB.s .h{position:absolute;right:0;top:0;padding:8px;z-index:2}#ekB.s .h>b,#ekB.s #ekS{display:none}#ekB.s #ekX{opacity:.75}#ekB.s .v{padding:0}"+
"#ekL{border:0;border-radius:18px;padding:18px;width:min(520px,calc(100vw - 24px));background:var(--s);color:var(--ink)}#ekL ol{list-style:none;margin:12px 0;padding:0;display:grid;gap:8px}#ekL ol button{width:100%;justify-content:flex-start;text-align:left}#ekL ol button[aria-current=true]{border-color:var(--acc)}"+
"@media (max-width:560px){#ekT .tb{width:100%}#ekT .tb button{flex:1;justify-content:center;padding:10px 6px;font-size:16px}#ekT .ac{order:-1;width:100%}#ekT .ac button{flex:1;justify-content:center}#ekC .mut{margin-left:0;width:100%}}";
document.head.appendChild(css);
function E(t,id,h){var e=document.createElement(t);if(id)e.id=id;if(h)e.innerHTML=h;return e}
var tabs=E("div","ekT",'<div class="tb" role="tablist" aria-label="Вигляд уроку"><button type="button" role="tab" id="ek0" aria-selected="true">📋 Прогрес</button><button type="button" role="tab" id="ek1" aria-selected="false" aria-controls="ekP">🖥 Екрани</button></div><div class="ac"><button type="button" id="ekA" title="Закрити сторінки urokinfo в усіх учнів, щоб слухали вас">⏸ Увага</button><button type="button" id="ekV">▶ Завдання всім</button></div>');
var zb=E("div","ekZ",'<span role="status"></span><button type="button">▶ Зняти паузу</button>');zb.hidden=true;zb.style.display="none";
var pan=E("section","ekP",'<div id="ekC"></div><div id="ekG"></div><p class="mut" style="margin:0"><a href="/dani/#ekrany" target="_blank" rel="noopener">Що видно, а що ні: пояснення для батьків</a></p>');pan.hidden=true;pan.style.display="none";pan.setAttribute("aria-label","Екрани учнів");
live.prepend(tabs,zb,pan);
var $=function(s){return document.querySelector(s)};
function patch(o){return LIVE.api("s/"+CODE+"/meta","PATCH",o)}
function hw(){return !!META.hw}
function tab(v){ON=v&&!hw();$("#ek0").setAttribute("aria-selected",String(!ON));$("#ek1").setAttribute("aria-selected",String(ON));live.classList.toggle("ek",ON);live.parentNode.classList.toggle("ek",ON);pan.hidden=!ON;pan.style.display=ON?"":"none";
 try{sessionStorage.setItem("pult-ek",ON?"1":"0")}catch(e){}
 if(ON){t0=Date.now();pulse();draw()}else{clearInterval(beat);beat=null;if(CODE&&!hw())patch({sc:null,fo:null}).catch(function(){});PIC={};GOT={};Object.keys(EL).forEach(function(k){EL[k].u=null})}}
/* сховану вкладку Пульта не підтримуємо: за 2,5 хвилини учні самі перестають слати картинки */
function pulse(){clearInterval(beat);var f=function(){if(CODE&&ON&&!document.hidden)patch({sc:Date.now()}).catch(function(){})};f();beat=setInterval(f,60000)}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&ON&&CODE)pulse()});
$("#ek0").onclick=function(){tab(false)};$("#ek1").onclick=function(){tab(true)};
tabs.querySelector(".tb").onkeydown=function(e){if(e.key==="ArrowRight"||e.key==="ArrowLeft"){var b=e.key==="ArrowRight"?$("#ek1"):$("#ek0");b.focus();b.click()}};
/* ---------- пауза ---------- */
function pz(at,push){PZ=at;clearInterval(pzT);var on=!!at;zb.hidden=!on;zb.style.display=on?"":"none";$("#ekA").disabled=on;
 if(push){META.pz=at||undefined;patch({pz:at||null}).catch(function(){if(at){pz(0);alert("Немає зв'язку з сервером. Паузу не ввімкнено.")}else alert("Немає зв'язку з сервером. Пауза в учнів зніметься сама.")})}
 if(on){var f=function(){var l=PZ+PMAX-Date.now();if(l<=0)return pz(0,true);var s=Math.ceil(l/1000);zb.firstChild.textContent="⏸ Пауза в усіх учнів. Зніметься сама через "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};f();pzT=setInterval(f,1000)}}
$("#ekA").onclick=function(){if(CODE&&!PZ)pz(Date.now(),true)};zb.lastChild.onclick=function(){pz(0,true)};
/* ---------- завдання всім: та сама дія, що «▶ всім» у списку ---------- */
$("#ekV").onclick=function(){var d=E("dialog","ekL"),L=T(),any=L.some(function(t){return t.url});
 d.innerHTML='<b style="font-size:19px">▶ Відкрити завдання в усіх</b>'+(any?'<ol>'+L.map(function(t,i){return t.url?'<li><button type="button" data-i="'+i+'"'+(META.cur===i?' aria-current="true"':"")+'>'+(i+1)+". "+esc(t.title)+(META.cur===i?" · відкрито":"")+'</button></li>':""}).join("")+"</ol>":'<p>Завдань ще немає. Додайте їх на вкладці «Прогрес».</p>')+'<button type="button" class="x">Закрити</button>';
 document.body.appendChild(d);d.addEventListener("close",function(){d.remove()});d.onclick=function(e){var b=e.target.closest("button");if(e.target===d||b&&b.className==="x")return d.close();if(b){setMeta({cur:+b.dataset.i});d.close()}};d.showModal()};
/* ---------- картки ---------- */
function mins(ms){return Math.max(1,Math.round(ms/60000))+" хв"}
function state(r){
 if(r.off)return{k:"off",o:9,c:"g",t:"урок закрито"};
 if(r.h||!r.on)return{k:"out",o:0,c:"",w:1,t:"не на сторінці "+mins(Date.now()-Math.min(r.h||Infinity,SEEN[r.id]||Date.now(),Date.now()))};
 if(r.p>=.999&&T().length)return{k:"ok",o:3,c:"k",t:"✅ готово"};
 if(r.idl>=5)return{k:"idle",o:1,c:"",w:1,t:"без дій "+r.idl+" хв"};
 return{k:"",o:2}}
function hole(r,s){if(s.k==="out")return"<b>🚪</b>картинки немає";if(s.k==="off")return"<b>👋</b>";var p=PIC[r.id],nm=esc(String(r.env||r.pg||"").slice(0,60));
 if(p==="-"||Date.now()-Math.max(t0,GOT[r.id+"j"]||0)>45000)return"<b>📄</b>"+nm;return"<b>⏳</b>"+(nm||"картинка готується")}
function list(R){R=(R||rows()).slice().sort(function(a,b){return String(a.n).localeCompare(b.n,"uk")});R.forEach(function(r,i){r.nm=HIDE?"Учень "+(i+1):String(r.n);r.s=state(r)});return R}
function draw(R0){if(!CODE)return;var h=hw();tabs.style.display=h?"none":"";if(h&&ON)tab(false);if(!ON)return;
 var R=list(R0),A=R.filter(function(r){return r.s.k==="idle"}),O=R.filter(function(r){return r.s.k==="out"});if(FLT==="idle"&&!A.length||FLT==="out"&&!O.length)FLT="";
 var ch='<button type="button" data-f="" aria-pressed="'+(!FLT)+'">Усі '+R.length+'</button>'+(A.length?'<button type="button" data-f="idle" aria-pressed="'+(FLT==="idle")+'">😕 Без дій '+A.length+'</button>':"")+(O.length?'<button type="button" data-f="out" aria-pressed="'+(FLT==="out")+'">🚪 Не на сторінці '+O.length+'</button>':"")+'<span class="mut">Код уроку <b>'+CODE+'</b> · учні бачать, що ви дивитесь</span>';
 var C=$("#ekC");if(C.__h!==ch){var fc=document.activeElement&&document.activeElement.dataset&&C.contains(document.activeElement)?document.activeElement.dataset.f:null;C.innerHTML=ch;C.__h=ch;if(fc!=null){var fb=C.querySelector('[data-f="'+fc+'"]');fb&&fb.focus()}}
 var V=(FLT==="idle"?A:FLT==="out"?O:R).slice().sort(function(a,b){return a.s.o-b.s.o}),G=$("#ekG"),keepIds={};
 if(!V.length){G.innerHTML='<div class="card empty" style="grid-column:1/-1">Поки нікого. Покажіть учням код <b>'+CODE+'</b>, і тут з\'являться їхні екрани.</div>';EL={};G.__o="";return}
 if(!Object.keys(EL).length)G.innerHTML="";
 V.forEach(function(r){keepIds[r.id]=1;var e=EL[r.id];if(!e){e=EL[r.id]=E("button");e.type="button";e.className="ekc";e.dataset.id=r.id;e.innerHTML='<div class="i"></div><div class="n"><span></span><small></small></div><div class="bar"><i></i></div>';}
  e.className="ekc"+(r.s.w?" w":"")+(r.s.k==="off"?" z":"");var q=e.children,pc=Math.round(100*r.p);
  q[1].firstChild.textContent=r.nm;q[1].lastChild.textContent=r.ti>=0?"завд. "+(r.ti+1):"";q[2].firstChild.style.width=pc+"%";
  var b=e.querySelector(".ekb");if(r.s.t){if(!b){b=E("div");e.appendChild(b)}b.className="ekb "+r.s.c;b.textContent=r.s.t}else if(b)b.remove();
  e.setAttribute("aria-label",r.nm+(r.s.t?", "+r.s.t:"")+", зроблено "+pc+"%. Відкрити екран");pic(r,e)});
 Object.keys(EL).forEach(function(k){if(!keepIds[k]){EL[k].remove();delete EL[k]}});
 var o=V.map(function(r){return r.id}).join();if(G.__o!==o){G.__o=o;V.forEach(function(r,i){if(G.children[i]!==EL[r.id])G.insertBefore(EL[r.id],G.children[i]||null)})}
 if(big&&FO)bigDraw(R.find(function(r){return r.id===FO}))}
function good(u){return typeof u==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(u)}
function pic(r,e){var u=(r.s.k===""||r.s.k==="ok"||r.s.k==="idle")&&good(PIC[r.id])?PIC[r.id]:null,i=e.children[0];
 if(u){if(e.u!==u){e.u=u;var m=i.querySelector("img");if(!m){i.innerHTML='<img alt="">';m=i.firstChild;m.onload=function(){m.className=m.naturalHeight>m.naturalWidth?"p":""}}m.src=u}}else{e.u=null;var h="<span>"+hole(r,r.s)+"</span>";if(i.__h!==h||i.querySelector("img")){i.innerHTML=h}i.__h=h}}
$("#ekC").onclick=function(e){var b=e.target.closest("[data-f]");if(b){FLT=b.dataset.f;draw()}};
$("#ekG").onclick=function(e){var c=e.target.closest(".ekc");if(c)open(c.dataset.id)};
/* ---------- велика картка й показ на проєктор ---------- */
function open(id){FO=id;patch({fo:id}).catch(function(){});big=E("dialog","ekB",'<div class="h"><b></b><div class="r"><button type="button" id="ekS" class="p">📺 Показати класу</button><button type="button" id="ekX" aria-label="Закрити">✕</button></div></div><div class="v"></div>');
 document.body.appendChild(big);var me=big;
 $("#ekS").onclick=function(){me.classList.add("s");try{me.requestFullscreen&&me.requestFullscreen().catch(function(){})}catch(e){}$("#ekX").focus()};
 $("#ekX").onclick=function(){back()};me.addEventListener("cancel",function(e){e.preventDefault();back()});
 me.addEventListener("close",function(){me.remove();if(big===me)big=null;if(FO===id){FO=null;if(CODE)patch({fo:null}).catch(function(){})}});
 function back(){if(me.classList.contains("s")){me.classList.remove("s");if(document.fullscreenElement)document.exitFullscreen().catch(function(){})}else me.close()}
 me.showModal();draw()}
document.addEventListener("fullscreenchange",function(){if(!document.fullscreenElement&&big)big.classList.remove("s")});
function bigDraw(r){if(!r){big.close();return}big.querySelector(".h b").textContent=r.nm+(r.s.t?" · "+r.s.t:"");var v=big.querySelector(".v"),u=r.s.k!=="out"&&r.s.k!=="off"&&good(PIC[r.id])?PIC[r.id]:null;
 if(u){var m=v.querySelector("img");if(!m){v.innerHTML='<img alt="Екран учня">';m=v.firstChild}if(m.__u!==u){m.__u=u;m.src=u}}else v.innerHTML="<span>"+hole(r,r.s)+"</span>"}
/* ---------- зв'язок із Пультом ---------- */
function set(id,u){if(u)PIC[id]=u;else delete PIC[id];GOT[id]=Date.now();if(!ON)return;var e=EL[id],s=ST[id];if(!e||!s)return;var r=list().find(function(x){return x.id===id});if(r){pic(r,e);if(big&&FO===id)bigDraw(r)}}
/* подія потоку st: картинку забираємо собі; true — решті Пульта перемальовуватись не треба */
function ev(type,p,data){
 if(!p.length){if(type==="put"){PIC={};}if(data)Object.keys(data).forEach(function(k){var v=data[k];if(v&&typeof v==="object"&&"scr" in v){PIC[k]=v.scr;delete v.scr}});return false}
 if(p.length===1){if(!data){delete PIC[p[0]];return false}if(type==="put")GOT[p[0]+"j"]=Date.now();if(typeof data==="object"&&"scr" in data){set(p[0],data.scr);delete data.scr}return false}
 if(p[1]==="scr"){SEEN[p[0]]=Date.now();set(p[0],data);return true}return false}
function start(){var h=hw();EL={};$("#ekG").innerHTML="";PIC={};GOT={};FLT="";PZ=0;tabs.style.display=h?"none":"";pz(0);
 if(!h&&META.pz){if(Date.now()-META.pz<PMAX&&META.pz<=Date.now()+5000)pz(META.pz);else patch({pz:null}).catch(function(){})}
 var v=false;try{v=sessionStorage.getItem("pult-ek")==="1"}catch(e){}if(v&&!h)tab(true);else{ON=false;live.classList.remove("ek");live.parentNode.classList.remove("ek");pan.hidden=true;pan.style.display="none";$("#ek0").setAttribute("aria-selected","true");$("#ek1").setAttribute("aria-selected","false")}}
function end(){clearInterval(beat);clearInterval(pzT);PIC={};EL={};ON=false;PZ=0;live.classList.remove("ek");live.parentNode.classList.remove("ek");if(big)big.close();try{sessionStorage.removeItem("pult-ek")}catch(e){}}
window.EKP={ev:ev,draw:draw,start:start,end:end,tab:tab};
if(typeof CODE!=="undefined"&&CODE)start();
})();
