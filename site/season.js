/* Святкове оформлення сторінок зі спільною шапкою (nav.js підключає лише в сезон).
   1 грудня – 14 січня: гірлянда під шапкою, ялинка біля логотипа, легкий сніг (можна вимкнути ❄), на головній — блок «Новорічне» і сніговик (site/snihovyk.js).
   15–29 січня: на головній — блок «Друк Єдності 29 січня».
   Перевірка в інший час: ?season=ny | ?season=unity. Сніг сам іде лише на головній (на інших сторінках вмикається кнопкою ❄); не йде при prefers-reduced-motion і після вимкнення (localStorage "snow-off"). */
(function(){
  var q=(location.search.match(/[?&]season=(\w+)/)||[])[1],d=new Date(),m=d.getMonth(),dd=d.getDate();
  var S=q||(m===11||(m===0&&dd<=14)?"ny":m===0&&dd<=29?"unity":"");
  if(!S||S==="off")return;
  var home=location.pathname==="/",tel=matchMedia("(max-width:640px)").matches,h=document.querySelector("header.un"),st=document.createElement("style");
  var red=matchMedia("(prefers-reduced-motion:reduce)").matches,ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
  st.textContent=
   '.un.xm{border-bottom:0}.un.xm:after{content:"";position:absolute;left:0;right:0;bottom:-9px;height:12px;pointer-events:none;'+
   'background:radial-gradient(circle at 50% 70%,#ff6b6b 0 3.2px,transparent 3.8px) 0 0/72px 12px repeat-x,radial-gradient(circle at 50% 70%,#ffd43b 0 3.2px,transparent 3.8px) 18px 0/72px 12px repeat-x,'+
   'radial-gradient(circle at 50% 70%,#51cf66 0 3.2px,transparent 3.8px) 36px 0/72px 12px repeat-x,radial-gradient(circle at 50% 70%,#4dabf7 0 3.2px,transparent 3.8px) 54px 0/72px 12px repeat-x,'+
   'linear-gradient(#0000 2px,#8a8f9e55 2px 3px,#0000 3px)}'+
   '@media (prefers-reduced-motion:no-preference){.un.xm:after{animation:xmTw 2.4s steps(2) infinite}}@keyframes xmTw{50%{filter:brightness(.62) saturate(.7)}}'+
   '@media(max-width:640px){.un.xm{box-shadow:0 9px 0 var(--bg,transparent)}}'+ /* телефон: рядок тексту під гірляндою не просвічує */
   '.un .b .xt{font-size:.95em;margin-right:3px}.un .ux.xs{padding:6px 8px}'+
   '#xmSnow{position:fixed;inset:0;pointer-events:none;z-index:40}'+
   (home&&!tel?'body>.wrap,body>footer{position:relative}':'')+
   '.xmb{margin:18px 0 8px;border-radius:22px;padding:18px 20px;color:#fff;background:linear-gradient(135deg,#0b3d2e,#145c43 55%,#1f7a55);position:relative;overflow:hidden;box-shadow:0 12px 30px #0b3d2e33}'+
   '.xmb.un2{background:linear-gradient(135deg,#0057b8,#0b6bd3 55%,#f7c600 140%)}'+
   '.xmb h2{margin:0 0 4px;font:800 21px Unbounded,Nunito,system-ui,sans-serif;color:#fff}.xmb p{margin:0 0 12px;opacity:.92;font:600 15px/1.45 Nunito,system-ui,sans-serif;max-width:760px}'+
   '.xmb .xl{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}'+
   '.xmb .xl a{display:block;background:#ffffff1f;border:1px solid #ffffff38;border-radius:14px;padding:10px 12px;color:#fff;text-decoration:none;font:800 15px Nunito,system-ui,sans-serif}'+
   '.xmb .xl a span{display:block;font-weight:600;font-size:13px;opacity:.85;margin-top:2px}.xmb .xl a:hover{background:#ffffff33}'+
   '.xmb:after{content:"❄";position:absolute;right:-6px;top:-22px;font-size:120px;opacity:.10;line-height:1}';
  document.head.appendChild(st);

  if(S==="ny"&&h){
    h.classList.add("xm");
    var b=h.querySelector(".b");if(b)b.insertAdjacentHTML("afterbegin",'<span class="xt" aria-hidden="true">🎄</span>');
    if(!red){
      var sb=document.createElement("button");sb.type="button";sb.className="ux xs";
      var on=home?ls("snow-off")!=="1":ls("snow-off")==="0" /* сніг сам лише на головній: на уроках і проекторі не відволікає (20.12) */,cv=null,raf=0,F=[];
      var set=function(){sb.textContent=on?"❄":"❄̸";sb.title=on?"Вимкнути сніг":"Увімкнути сніг";sb.setAttribute("aria-pressed",String(on))};
      var start=function(){if(cv)return;cv=document.createElement("canvas");cv.id="xmSnow";cv.setAttribute("aria-hidden","true");if(home)cv.style.zIndex=tel?-1:0;
        /* головна: сніг за картками й текстом. На ширших екранах — шаром під сторінкою (перший у body, решта position:relative), бо z-index:-1 удвічі сповільнює iPad */
        if(home&&!tel)document.body.insertBefore(cv,document.body.firstChild);else document.body.appendChild(cv);
        var x=cv.getContext("2d"),W,H,n=innerWidth<600?16:34,fit=function(){W=cv.width=innerWidth;H=cv.height=innerHeight};fit();addEventListener("resize",fit);
        F=[];for(var i=0;i<n;i++)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.4,v:.25+Math.random()*.6,w:Math.random()*6.3});
        var t0=0,loop=function(t){raf=requestAnimationFrame(loop);if(document.hidden||t-t0<33)return;t0=t;x.clearRect(0,0,W,H);x.fillStyle="rgba(170,190,225,.75)";
          for(var j=0;j<F.length;j++){var f=F[j];f.y+=f.v;f.w+=.02;f.x+=Math.sin(f.w)*.35;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}x.beginPath();x.arc(f.x,f.y,f.r,0,6.3);x.fill()}};
        raf=requestAnimationFrame(loop)};
      var stop=function(){cancelAnimationFrame(raf);if(cv){cv.remove();cv=null}};
      /* сніговик на картках головної: лише коли сніг увімкнено */
      var man=function(){if(!home||!document.querySelector(".doors"))return;if(window.SNIH){on?SNIH.on():SNIH.off();return}if(!on||man.s)return;man.s=1;var z=document.createElement("script");z.src="/site/snihovyk.js?v=1";z.onload=function(){if(on)SNIH.on()};document.head.appendChild(z)};
      sb.onclick=function(){on=!on;ls("snow-off",on?"0":"1");set();on?start():stop();man()};set();
      var f=h.querySelector("form");if(f)f.parentNode.insertBefore(sb,f);
      if(on)start();
      if(document.readyState==="complete")man();else addEventListener("load",man);
    }else if(home&&document.querySelector(".doors")){var z=document.createElement("script");z.src="/site/snihovyk.js?v=1";z.onload=function(){SNIH.on()};document.head.appendChild(z)} /* «менше руху»: сніговик стоїть нерухомо */
  }

  if(home){
    var at=document.getElementById("showH");at=at&&(at.closest("section")||at);if(!at)return;
    /* телефон: замість окремого блока — картка в каруселі «Новинки», другою */
    var nov=document.getElementById("nov");
    if(tel&&nov&&nov.nvAdd){var li=document.createElement("li"),N=S==="ny"?
      ["#1f7a55","multstudiia","/seredovyshcha/multstudiia/?set=ny","🎄 Новорічне на urokinfo","Завдання на останні уроки року й канікули: мультик, листівка, гра й вікторина.",
       [["/seredovyshcha/multstudiia/?set=ny","🎬 Мультик"],["/barvynka/?set=r3","💌 Листівка"],["/hramaisternia/","🎮 Своя гра"],["/infobytva/","⚔️ Вікторина"]]]:
      ["#0b6bd3","rybalka","/a/R1hKcX7fSJvsc1xJVEzuM4/","⌨️ 29 січня — Друк Єдності","Готовий урок на 15–20 хвилин для 2–6 класу: розминка, замір швидкості й листівка учасника.",
       [["/a/R1hKcX7fSJvsc1xJVEzuM4/","⌨️ Урок"],["/rybalka/","🎣 Рибалка 3D"]]];
      li.className="nvi";li.style.setProperty("--c",N[0]);li.dataset.v="/media/demo/"+N[1]+".mp4";li.dataset.p="/media/demo/"+N[1]+".jpg";
      li.innerHTML='<a href="'+N[2]+'"><b>'+N[3]+'</b><span>'+N[4]+'</span></a><div class="nvx">'+N[5].map(function(x){return'<a href="'+x[0]+'">'+x[1]+'</a>'}).join("")+'</div>';
      nov.nvAdd(li,1);return}
    var box=document.createElement("section");
    if(S==="ny"){box.className="xmb";box.innerHTML='<h2>🎄 Новорічне на urokinfo</h2><p>Святкові завдання на останні уроки року: мультик для рідних, листівка, гра й вікторина для всього класу.</p><div class="xl">'+
      '<a href="/seredovyshcha/multstudiia/?set=ny">🎬 Новорічний мультик<span>МультСтудія 3D: Сніговик, Ялинка, Миколай і «Щедрик»</span></a>'+
      '<a href="/barvynka/?set=r3">💌 Чарівна листівка<span>Барвинка: пензлі, фігури й текст · 2 клас</span></a>'+
      '<a href="/hramaisternia/">🎮 Своя зимова гра<span>ГраМайстерня 3D: поле, правила й питання для друзів</span></a>'+
      '<a href="/infobytva/">⚔️ Святкова Інфо-битва<span>Командна вікторина на проектор із тем підручника</span></a></div>'}
    else{box.className="xmb un2";box.innerHTML='<h2>⌨️ 29 січня — Друк Єдності</h2><p>Готовий урок на 15–20 хвилин для 2–6 класу: розминка пальців, замір швидкості «старт», 7 хвилин у Рибалці 3D, замір «фініш» і листівка учасника.</p><div class="xl">'+
      '<a href="/a/R1hKcX7fSJvsc1xJVEzuM4/">⌨️ Друк Єдності з Рибалкою<span>Урок для учнів · надіслати результат учителю</span></a>'+
      '<a href="/rybalka/">🎣 Рибалка 3D<span>Тренажер друку: від літер до речень на швидкість</span></a></div>'}
    at.parentNode.insertBefore(box,at);
  }
})();
