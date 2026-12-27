/* «Екрани класу», бік учня. Підвантажує site/live.js, лише коли вчитель відкрив у Пульті вкладку «Екрани» або натиснув «Увага».
   Картинка: наша сторінка, перемальована самим браузером (копія DOM → SVG → JPEG). Дозвіл не потрібен, бо інших вкладок,
   програм, камери чи звуку код не бачить. Паролі замінено крапками. На сервері лежить лише остання картинка (s/КОД/st/uid/scr),
   зникає, коли вчитель закриває вкладку «Екрани» або завершує урок. У домашньому не працює.
   meta.sc — позначка «вчитель дивиться», міняється раз на хвилину; без змін 150 с вважається вимкненою.
   meta.fo — uid учня, чию картинку вчитель відкрив великою. meta.pz — пауза; знімається сама через 5 хвилин.
   Час рахуємо лише годинником цього пристрою: на шкільних ПК він часто збитий. */
(function(){
if(window.EKR||window.top!==window||!window.LIVE)return;
var LEASE=150000,PAUSE=300000,on=false,focus=false,fails=0,broken=false,last="",lastPic="",sent=false,tm=null,busy=false,down=false,uid="",paused=false,pzT=null,CSSC=null,URLS={},CV=new WeakMap(),T=window.EKR_T||{};
function ss(k,v){try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k)||"null");sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
/* коли це значення вперше побачили на цьому пристрої */
function since(k,v){var o=ss(k);if(!o||o.v!==v){o={v:v,at:Date.now()};ss(k,o)}return Date.now()-o.at}
function quiet(){return /^\/(klas|pult)\//.test(location.pathname)}
function meta(m){var hw=!!(m&&m.hw);
  pause(!!(m&&m.pz&&!hw&&since("ekr-pz",m.pz)<PAUSE));
  var a=!!(m&&m.sc&&!hw&&since("ekr-sc",m.sc)<LEASE)&&!quiet(),f=a&&!!uid&&m.fo===uid,was=on,wf=focus;on=a;focus=f;
  if(a!==was){if(a){if(!uid)LIVE.token().then(function(t){uid=t.uid});plan((T.first||500)+Math.random()*(T.jit||3000))}else stop();LIVE.badge&&LIVE.badge(a&&!ss("ekr-said"));if(a)ss("ekr-said",1)}
  else if(f&&!wf)plan(100)}
function stop(){clearTimeout(tm);tm=null;last="";lastPic="";if(!sent)return;sent=false;var L=LIVE.me();if(L&&uid)LIVE.api("s/"+L.code+"/st/"+uid+"/scr","PUT",null).catch(function(){})}
function plan(ms){clearTimeout(tm);if(on&&!broken)tm=setTimeout(go,ms)}
/* print=silent: інакше база повертає картинку назад, і трафік подвоюється */
/* що важча сторінка, то рідше знімаємо: слабкий ПК не має гальмувати */
function pause4(c){var b=focus?6000:(T.every||20000),k=c>1000?6:c>300?3:1;return b*k}
["pointerdown","touchstart"].forEach(function(e){addEventListener(e,function(){down=true},{capture:true,passive:true})});
["pointerup","pointercancel","touchend","touchcancel"].forEach(function(e){addEventListener(e,function(){down=false},{capture:true,passive:true})});
function go(){var L=LIVE.me();if(!on||!L)return;if(busy||document.hidden||paused)return plan(3000);if(down)return plan(1500);
  busy=true;var big=focus;
  snap(big).then(function(r){busy=false;fails=0;EKR.cost=r.ms;plan(pause4(r.ms));if(!on||r.u===last)return;
    return LIVE.api("s/"+L.code+"/st/"+uid+"/scr?print=silent","PUT",r.u).then(function(){sent=true;last=lastPic=r.u;if(!on)stop()})})
  .catch(function(e){busy=false;if(e&&(e.status===401||e.status===403)){on=false;clearTimeout(tm);return}
    if(e&&e.status===undefined&&++fails>=3&&navigator.onLine!==false&&!/fetch|network/i.test(String(e))){broken=true;sent=true;LIVE.api("s/"+L.code+"/st/"+uid+"/scr","PUT","-").catch(function(){});LIVE.badge&&LIVE.badge();return}
    plan(15000)})}
addEventListener("visibilitychange",function(){if(!document.hidden&&on)plan(1200)});

/* ---------- картинка сторінки ---------- */
function mk(w,h){var c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c}
/* кадр одразу після малювання гри: інакше 3D-полотно вже порожнє */
function afterFrame(f){return new Promise(function(ok){var d=false,g=function(){if(d)return;d=true;try{ok(f())}catch(e){ok(null)}};
  requestAnimationFrame(function(){setTimeout(function(){requestAnimationFrame(g)},0)});setTimeout(g,1500)})}
function seen(r){return r.width>1&&r.height>1&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth}
function shotCanvas(k,r,q){try{var w=Math.min(k.width,r.width*q),s=mk(w,w*k.height/Math.max(1,k.width)),x=s.getContext("2d");x.drawImage(k,0,0,s.width,s.height);
  var p=mk(12,12),y=p.getContext("2d");y.drawImage(s,0,0,12,12);var D=y.getImageData(0,0,12,12).data,e=true;for(var i=3;i<D.length;i+=4)if(D[i]){e=false;break}
  if(e&&CV.has(k))return CV.get(k);var u=s.toDataURL("image/webp",.7);CV.set(k,u);return u}catch(e){return CV.get(k)||""}}
/* зовнішні картинки всередині SVG браузер не вантажить: вкладаємо зменшені копії */
function small(im,w){var c=mk(Math.min(im.naturalWidth||w,w),1);c.height=Math.max(1,Math.round(c.width*(im.naturalHeight||1)/(im.naturalWidth||1)));c.getContext("2d").drawImage(im,0,0,c.width,c.height);return c.toDataURL("image/webp",.7)}
function load(u){if(URLS[u]!==undefined)return Promise.resolve();URLS[u]="";if(new URL(u,location.href).origin!==location.origin)return Promise.resolve();
  return new Promise(function(ok){var im=new Image();im.onload=function(){try{URLS[u]=small(im,400)}catch(e){}ok()};im.onerror=ok;im.src=u;setTimeout(ok,2500)})}
var RU=/url\(\s*(["']?)(?!data:|#|blob:)([^"')]+)\1\s*\)/g;
function css(){var n=0,S=document.styleSheets,i,R;for(i=0;i<S.length;i++){try{n+=S[i].cssRules.length+1}catch(e){}}
  if(CSSC&&CSSC.n===n)return Promise.resolve(CSSC.t);
  var t="",need=[];
  for(i=0;i<S.length;i++){try{R=S[i].cssRules}catch(e){continue}if(S[i].disabled)continue;var base=S[i].href||document.baseURI,md=S[i].media&&S[i].media.mediaText,b="";
    for(var j=0;j<R.length;j++){var r=R[j];if(r.type===5)continue;var c=r.cssText;
      if(c.indexOf("url(")>-1)c=c.replace(RU,function(a,q,u){var f;try{f=new URL(u,base).href}catch(e){return "none"}var hit=true;if(r.selectorText)try{hit=!!document.querySelector(r.selectorText.replace(/::?(before|after|hover|focus[a-z-]*|active)/g,"")||"*")}catch(e){}
        if(!hit||/\.(woff2?|ttf|otf)(\?|$)/.test(f))return "none";if(URLS[f]===undefined)need.push(f);return 'url("@@'+f+'@@")'});
      b+=c+"\n"}
    t+=md?"@media "+md+"{"+b+"}":b}
  return Promise.all(need.slice(0,40).map(load)).then(function(){t=t.replace(/url\("@@(.*?)@@"\)/g,function(a,f){return URLS[f]?'url("'+URLS[f]+'")':"none"});CSSC={n:n,t:t};return t})}
var FIX="*,*::before,*::after{animation-delay:-60s!important;animation-play-state:paused!important;transition:none!important;caret-color:transparent!important;scrollbar-width:none!important}html{overflow:hidden!important}";
function snap(big){var t0=0,ms=0,vw=innerWidth,vh=innerHeight,k=big?Math.min(1.5,Math.sqrt(960*560/(vw*vh))):Math.sqrt(337*190/(vw*vh)),W=Math.round(vw*k),H=Math.round(vh*k);
  return css().then(function(ct){return afterFrame(function(){t0=performance.now();var D=document,h=D.documentElement,c=h.cloneNode(true),i;
    var A=h.getElementsByTagName("*"),B=c.getElementsByTagName("*"),N=A.length,job=[],q=Math.min(1,k*1.3);if(B.length!==N)throw new Error("dom");
    for(i=0;i<N;i++){var a=A[i],n=a.localName;
      if(n==="canvas"||n==="video"||n==="img"||n==="iframe"||n==="image"){job.push([a,B[i],n]);continue}
      if(n==="input"||n==="textarea"||n==="select"){(function(f,g){
        if(f.type==="password")g.setAttribute("value",f.value?"••••":"");else if(f.type==="checkbox"||f.type==="radio"){f.checked?g.setAttribute("checked",""):g.removeAttribute("checked")}
        else if(n==="textarea")g.textContent=f.value;else if(n==="select"){for(var z=0;z<g.options.length;z++)z===f.selectedIndex?g.options[z].setAttribute("selected",""):g.options[z].removeAttribute("selected")}
        else if(f.type!=="file")g.setAttribute("value",f.value)})(a,B[i])}
      else if(n==="dialog"&&a.open){try{if(a.matches(":modal"))B[i].setAttribute("style",(a.getAttribute("style")||"")+";position:fixed;inset:0;margin:auto;z-index:2147483000;box-shadow:0 0 0 100vmax #0008")}catch(e){}}
      if((a.scrollTop||a.scrollLeft)&&a!==D.body&&a!==h){for(var ch=B[i].firstElementChild;ch;ch=ch.nextElementSibling)ch.style.transform="translate("+-a.scrollLeft+"px,"+-a.scrollTop+"px) "+(ch.style.transform||"")}
    }
    job.forEach(function(j){var a=j[0],b=j[1],r=a.getBoundingClientRect(),v=seen(r),im,u="";
      if(j[2]==="image"){var hr=a.getAttribute("href")||a.getAttribute("xlink:href")||"";if(hr&&!/^(data:|#)/.test(hr)){var f=new URL(hr,D.baseURI).href;if(URLS[f]===undefined)load(f);b.setAttribute("href",URLS[f]||"")}return}
      if(j[2]==="img"){b.removeAttribute("srcset");b.removeAttribute("loading");b.removeAttribute("sizes");var s=a.currentSrc||a.src;
        if(!v||!a.complete||!a.naturalWidth)u="";else if(/^data:/.test(s)&&s.length<20000)u=s;else{var key=s+"@"+Math.round(r.width*q);if(URLS[key]===undefined)try{URLS[key]=small(a,Math.max(24,r.width*q))}catch(e){URLS[key]=""}u=URLS[key]}
        u?b.setAttribute("src",u):b.removeAttribute("src");if(!b.style.width)b.style.width=getComputedStyle(a).width;if(!b.style.height)b.style.height=getComputedStyle(a).height;return}
      im=D.createElement("img");if(v){if(j[2]==="canvas")u=shotCanvas(a,r,q);else if(j[2]==="video"){try{var w=mk(r.width*q,r.width*q*(a.videoHeight||1)/(a.videoWidth||1));w.getContext("2d").drawImage(a,0,0,w.width,w.height);u=w.toDataURL("image/webp",.7)}catch(e){}}}
      if(u)im.src=u;var cs=getComputedStyle(a);im.id=a.id;im.className=a.className;im.setAttribute("style",(a.getAttribute("style")||"")+";display:"+cs.display+";width:"+cs.width+";height:"+cs.height+";box-sizing:"+cs.boxSizing+(j[2]==="iframe"?";background:#e9edf5":""));b.replaceWith(im)});
    c.querySelectorAll("script,style,link,noscript,template,audio,source,track,meta,base,#liveB,#liveN,#liveAsk,#ekrD").forEach(function(e){e.remove()});
    var st=D.createElement("style");st.textContent=ct+FIX;c.querySelector("head").appendChild(st);
    var b=c.querySelector("body"),sy=window.scrollY||0,sx=window.scrollX||0;
    if(sy||sx){var bs=getComputedStyle(D.body);b.style.setProperty("margin-top",(parseFloat(bs.marginTop)-sy)+"px","important");b.style.setProperty("margin-left",(parseFloat(bs.marginLeft)-sx)+"px","important")}
    var xml=new XMLSerializer().serializeToString(c).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,"");
    ms+=performance.now()-t0;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+vw+'" height="'+vh+'" viewBox="0 0 '+vw+" "+vh+'"><foreignObject width="'+vw+'" height="'+vh+'">'+xml+"</foreignObject></svg>"})})
  .then(function(svg){if(!svg)throw new Error("clone");return new Promise(function(ok,no){var im=new Image();im.onload=function(){ok(im)};im.onerror=function(){no(new Error("svg"))};setTimeout(function(){no(new Error("slow"))},20000);im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)})})
  .then(function(im){t0=performance.now();var o=mk(W,H),x=o.getContext("2d");x.fillStyle=bg();x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);var u=o.toDataURL("image/jpeg",big?.6:.5);
    if(u.length>(big?300000:40000))u=o.toDataURL("image/jpeg",.3);if(u.length<200)throw new Error("empty");ms+=performance.now()-t0;return{u:u,ms:Math.round(ms),w:W,h:H}})}
function bg(){var a=[document.body,document.documentElement];for(var i=0;i<2;i++){var c=getComputedStyle(a[i]).backgroundColor;if(c&&!/, 0\)$|transparent/.test(c))return c}return "#fff"}

/* ---------- «що саме бачить учитель?» ---------- */
function show(){var d=document.getElementById("ekrD");if(d)d.remove();d=document.createElement("dialog");d.id="ekrD";d.setAttribute("aria-label","Що бачить учитель");
  d.style.cssText="border:0;border-radius:20px;padding:18px;width:min(460px,calc(100vw - 24px));background:#fff;color:#1b1e28;font:16px/1.45 Nunito,system-ui,sans-serif;box-shadow:0 18px 50px #0006";
  d.innerHTML='<b style="display:block;font:900 20px/1.25 Nunito,system-ui,sans-serif;margin-bottom:8px">👁 Що бачить учитель</b><div class="p"></div><p style="margin:10px 0">Лише цю сторінку urokinfo й лише під час уроку. Інших вкладок, програм, камери й звуку вчитель не бачить. Після уроку картинка зникає.</p><p style="margin:0 0 12px;font-size:14px"><a href="/dani/" target="_blank" style="color:#3b5bdb">Які дані надсилаються</a></p><button type="button" style="width:100%;border:0;border-radius:12px;padding:12px;font:800 16px Nunito,system-ui,sans-serif;background:#2b8a3e;color:#fff;cursor:pointer">Зрозуміло</button>';
  var p=d.querySelector(".p");if(lastPic){var i=new Image();i.alt="Остання картинка, яку бачить учитель";i.src=lastPic;i.style.cssText="display:block;max-width:100%;max-height:40vh;margin:0 auto;border:2px solid #dfe4ee;border-radius:12px";p.appendChild(i)}
  else p.textContent=broken?"Із цієї сторінки картинки немає: учитель бачить лише її назву й твій прогрес.":"Картинка ще готується. Відкрий це вікно за кілька секунд.";
  document.body.appendChild(d);d.querySelector("button").onclick=function(){d.remove()};d.addEventListener("close",function(){d.remove()});d.showModal?d.showModal():d.setAttribute("open","")}

/* ---------- пауза «Увага» ---------- */
var KE=["keydown","keypress","keyup"],MED=[];
function eat(e){if(e.ctrlKey||e.metaKey||e.altKey||e.key==="F5"||e.key==="Tab")return;e.stopImmediatePropagation();e.preventDefault()}
function pause(v){if(v===paused)return;paused=v;var d=document.getElementById("ekrP");
  if(!v){KE.forEach(function(k){window.removeEventListener(k,eat,true)});if(d){d.__off=1;d.remove()}clearInterval(pzT);LIVE.act&&LIVE.act();MED.forEach(function(m){try{m.play().catch(function(){})}catch(e){}});MED=[];try{speechSynthesis.resume()}catch(e){}return}
  var N=document.getElementById("liveN");if(N)N.remove();
  MED=[].filter.call(document.querySelectorAll("audio,video"),function(m){return !m.paused&&!m.muted});MED.forEach(function(m){m.pause()});try{speechSynthesis.pause()}catch(e){}
  if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  d=document.createElement("dialog");d.id="ekrP";d.setAttribute("aria-label","Увага на вчителя");
  d.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;border:0;border-radius:0;padding:24px;box-sizing:border-box;background:#5b3cc4;color:#fff;z-index:2147483647;display:grid;place-items:center;text-align:center;font:700 clamp(18px,2.6vmin + 8px,30px)/1.4 Nunito,system-ui,sans-serif;outline:none";
  d.innerHTML='<div role="status"><div style="font-size:clamp(72px,18vmin,160px);line-height:1.1" aria-hidden="true">👀</div><div style="font:800 clamp(26px,6vmin,60px)/1.2 Unbounded,Nunito,sans-serif;margin:12px 0">Увага на вчителя</div><p style="margin:0 auto;max-width:26em">Твоя робота на місці. Продовжиш, коли вчитель зніме паузу.</p></div>';
  d.addEventListener("cancel",function(e){e.preventDefault()});d.addEventListener("close",function(){if(!d.__off&&paused)try{d.showModal()}catch(e){}});
  (document.body||document.documentElement).appendChild(d);d.tabIndex=-1;if(d.showModal)try{d.showModal()}catch(e){d.setAttribute("open","")}else d.setAttribute("open","");d.focus();
  KE.forEach(function(k){window.addEventListener(k,eat,true)});
  /* частіше питаємо сервер, щоб пауза знялась одразу; без зв'язку знімається сама */
  pzT=setInterval(function(){var o=ss("ekr-pz");if(!o||Date.now()-o.at>=PAUSE)return pause(false);var L=LIVE.me();if(!L)return pause(false);LIVE.meta(L.code).then(function(m){if(!m)pause(false)}).catch(function(){})},T.pz||3000)}

window.EKR={meta:meta,show:show,snap:snap,cost:0,get on(){return on},get broken(){return broken},get paused(){return paused}};
LIVE.token().then(function(t){uid=t.uid}).catch(function(){});
})();
