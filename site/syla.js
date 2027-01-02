/* ⚡ Сила трофеїв: легендарний предмет зі слота «Трофей» (рюкзак → ⚔️ Спорядження) допомагає в іграх і творчості.
   П'ять сил: захист, час, підказка, удача, сцена. Вмикається сама, без нових кнопок під час гри.
   Правила: 1) під час уроку в кімнаті вчителя (LIVE) сили сплять; 2) на оцінку не впливає ніколи: гра шле вчителеві помилки
   й результат такими, якими вони були б без сили; 3) опис на картці трофея береться звідси (FX), тож він завжди збігається з дією.
   SYLA.key() — ключ трофея в слоті; SYLA.kind(грa) — його сила в цій грі або ""; SYLA.has(гра, сила); SYLA.chip(гра) — рядок для
   стартового екрана; SYLA.say(текст) — коротка підказка, коли сила спрацювала; SYLA.salut() — конфеті сили «Сцена». */
(function(){if(window.SYLA)return;
var KIND={
 zah:{e:"🛡️",n:"Захист",d:"Перша невдача в грі не рахується.",c:"#4dabf7"},
 chas:{e:"⏳",n:"Час",d:"Трохи більше часу або швидший старт.",c:"#20c997"},
 pid:{e:"🧭",n:"Підказка",d:"Перша підказка приходить сама.",c:"#ffd43b"},
 uda:{e:"🍀",n:"Удача",d:"Більша здобич і нагорода.",c:"#69db7c"},
 sts:{e:"🎆",n:"Сцена",d:"Святкові ефекти в іграх і твоїх роботах.",c:"#da77f2"}};
var OF={fririder:"zah",fortetsia:"zah",dvobii:"zah",raketa:"chas",korabel:"chas",kosmos:"chas",dokument:"pid",tablytsi:"pid",robotmuz:"pid",rybalka:"uda",ferma:"uda",prezentatsiia:"sts",dyzain:"sts",kodstudiia:"sts",
 bdzhilka:"uda",myshka:"uda",klaviatura:"chas",poshta:"pid",providnyk:"pid",rozum:"pid",internet:"chas",merezha:"zah",git:"zah",sortuvannia:"uda",istoriialab:"sts",kibershchyt:"zah",hralab:"chas",
 roboarena:"zah",pk:"pid",fizlab:"uda",kaviarnia:"chas",vektor:"sts",fotolab:"pid",multstudiia:"sts",hramaisternia:"zah",atelie:"sts",ekspedytsiia:"uda"};
var NM={ekspedytsiia:"Компас мандрівника",fririder:"Шолом фрірайдера",fortetsia:"Кібер-щит",dvobii:"Корона Семестрона",raketa:"Поштова ракета Тимка",korabel:"Корабель Піксика",kosmos:"Золотий марсохід",dokument:"Перо фенікса",tablytsi:"Кристал даних",robotmuz:"Робот-хранитель музею",rybalka:"Золота рибка",ferma:"Капібара-талісман",prezentatsiia:"Неоновий мікрофон",dyzain:"Веселковий пензель",kodstudiia:"Котячі RGB-навушники",
 bdzhilka:"Медова бджілка",myshka:"Кришталева мишка",klaviatura:"Вогняна клавіша",poshta:"Голуб-листоноша",providnyk:"Ключ від усіх папок",rozum:"Лампа здогадів",internet:"Супутник зв'язку",merezha:"Роутер-маяк",git:"Годинник версій",sortuvannia:"Золоті терези",istoriialab:"Книга, що оживає",kibershchyt:"Замок-охоронець",hralab:"Золотий геймпад",
 roboarena:"Кубок робочемпіона",pk:"Вікно у світ",fizlab:"Яблуко влучності",kaviarnia:"Чарівна чашка «Байту»",vektor:"Зоря з вузликів",fotolab:"Зіркий об'єктив",multstudiia:"Золота хлопавка",hramaisternia:"Чарівна цеглинка",atelie:"Золотий наперсток"};
/* де сила діє: [значок, назва, адреса, {сила: що робить}] */
var FX={
 atelie:["👗","Ательє героя","/atelie/",{zah:"перша невдала спроба в місії не рахується",chas:"перед виходом нагадає, що ще не виконано",pid:"перша підказка до умови видно одразу",uda:"за замовлення дня дві нашивки",sts:"конфеті після вдалого виходу"}],
 fririder:["🏍️","Фрірайдер","/fririder/",{zah:"перше падіння за заїзд перемотується назад, ніби його не було",chas:"ракетний старт, а на трасах на час ще +5 секунд",pid:"стрілка веде до найближчого бага, а потім до фінішу",uda:"очки за трюки множаться на 1,5",sts:"веселковий слід за ровером і салют на фініші"}],
 dvobii:["⚔️","Інфо-двобій: Вежа і бій з Байтом","/infodvobii/",{zah:"перший пропущений удар у бою не шкодить",chas:"бій довший на 15 секунд",pid:"у першому питанні раунду менше хибних відповідей",uda:"кожен удар сильніший на 2",sts:"салют після перемоги"}],
 rybalka:["🎣","Рибалка","/rybalka/",{zah:"волосінь витримує один зрив на кожній рибі, а на час перша помилка не відпускає рибу",chas:"на кожну рибу на чверть більше часу, а на час можна допіймати останню після сигналу",pid:"видно, хто клює, ще до підсікання, а на час видно, коли близько золота рибка",uda:"рідкісна риба клює частіше, а на час золота рибка припливає швидше",sts:"салют за нову, рідкісну й рекордну рибу"}],
 ferma:["🌱","Цифрова ферма","/ferma/",{zah:"перший лоток, що мав загинути, одужує",chas:"у місіях на врожай і замовлення на один день більше",pid:"порада агронома вже на старті місії",uda:"за кожен зібраний лоток премія 15 грн",sts:"салют над фермою після місії"}],
 fortetsia:["🏰","Кібер-фортеця","/fortetsia/",{zah:"четверте серце для щита",chas:"гінці йдуть до воріт на третину повільніше",pid:"адреса першого гінця вже розглянута",uda:"п'ять правильних рішень поспіль повертають серце",sts:"салют над фортецею після перемоги"}],
 hramaisternia:["🎮","ГраМайстерня 3D","/hramaisternia/",{zah:"у грі друга перше втрачене життя повертається",chas:"у грі друга на 10 секунд більше",pid:"у грі друга в питаннях менше хибних відповідей",uda:"у грі друга монети дають удвічі більше очок",sts:"салют після перемоги"}],
 multstudiia:["🎬","МультСтудія 3D","/seredovyshcha/multstudiia/",{sts:"салют у кінці мультика"}],
 prezentatsiia:["🖥️","ПрезентаціяЛаб","/seredovyshcha/prezentatsiia/",{sts:"салют на останньому слайді показу"}],
 barvynka:["🖍️","Барвинка","/barvynka/",{sts:"ще один пензель: «Зірковий слід»"}]};
/* режим «Репортер» у ФотоЛабі: упіймав мить, тож у грі часу трохи більше */
OF.reporter="chas";NM.reporter="Камера репортера";
/* Рибалка на час: за всі три заїзди. Сила додає рибу, а швидкість і точність міряються чесно */
OF.likhtar="chas";NM.likhtar="Штормовий ліхтар";
function J(k,d){try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}}
function live(){var L=J("live",null);return!!(L&&L.name&&Date.now()-(L.at||0)<90*6e4)}
/* слот порожній від початку — діє останній здобутий; учень сам зняв трофей (trofK="") — не діє нічого */
function key(){var g=J("trofei",{}),e=J("inv-eq",{}),k=e.trofK;if(k==null)k=Object.keys(g).sort(function(a,b){return g[b]-g[a]})[0]||"";return OF[k]&&g[k]?k:""}
var S={KIND:KIND,OF:OF,FX:FX,key:key,off:live,
 kind:function(env){if(live())return"";var k=OF[key()]||"";return k&&FX[env]&&FX[env][3][k]?k:""},
 has:function(env,kd){return S.kind(env)===kd},
 fx:function(env,kd){return FX[env]&&FX[env][3][kd]||""},
 name:function(k){return NM[k]||"Трофей"},
 /* рядок «сила ввімкнена» для стартового екрана гри */
 chip:function(env){var kd=S.kind(env);if(!kd)return"";css();var k=key();return'<span class="syla-chip">'+(window.TROF&&TROF.by(k)?'<img src="'+TROF.url(k)+'" alt="">':"<i>"+KIND[kd].e+"</i>")+"<span><b>"+S.name(k)+".</b> "+KIND[kd].n+": "+S.fx(env,kd)+".</span></span>"},
 say:function(t){css();var o=document.getElementById("sylaT");if(o)o.remove();var d=document.createElement("div");d.id="sylaT";d.setAttribute("role","status");var k=key(),kd=OF[k];d.innerHTML=(window.TROF&&TROF.by(k)?'<img src="'+TROF.url(k)+'" alt="">':"")+"<span></span>";d.lastChild.textContent=(kd?KIND[kd].e+" ":"")+t;(document.querySelector("dialog[open]")||document.fullscreenElement||document.body).appendChild(d);setTimeout(function(){d.remove()},2600)},
 salut:function(ms){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var c=document.createElement("canvas");c.setAttribute("aria-hidden","true");c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000";var W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext("2d"),C=["#ff6b6b","#ffd43b","#51cf66","#4dabf7","#da77f2","#ff922b","#ffffff"],P=[],t0=performance.now(),end=ms||3200,nx=0;
  (document.fullscreenElement||document.body).appendChild(c);
  function boom(){var a=W*(.15+Math.random()*.7),b=H*(.12+Math.random()*.33),n=W<600?34:56,k=C[Math.random()*7|0];for(var i=0;i<n;i++){var q=i/n*6.283,v=90+Math.random()*190;P.push({x:a,y:b,vx:Math.cos(q)*v,vy:Math.sin(q)*v,l:1,s:3+Math.random()*4,c:Math.random()<.6?k:C[Math.random()*7|0],r:Math.random()*6})}}
  var last=t0;(function f(n){var dt=Math.min(.05,(n-last)/1000);last=n;var t=n-t0;if(t<end-1100&&t>=nx){boom();nx=t+420}x.clearRect(0,0,W,H);P=P.filter(function(p){return p.l>0});P.forEach(function(p){p.vx*=.985;p.vy=p.vy*.985+120*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt*.75;p.r+=dt*6;x.globalAlpha=Math.max(0,Math.min(1,p.l*1.6));x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s,-p.s/2,p.s*2,p.s);x.restore()});if(t<end||P.length)requestAnimationFrame(f);else c.remove()})(t0)},
 /* для картки трофея: опис сили й список ігор, де вона діє */
 card:function(k,href){var kd=OF[k];if(!kd)return"";css();var q=KIND[kd],H=href||function(u){return u};return'<h4>⚡ Сила трофея</h4><p class="syla-k" style="--k:'+q.c+'"><i aria-hidden="true">'+q.e+'</i><span><b>'+q.n+'.</b> '+q.d+'</span></p><ul>'+Object.keys(FX).filter(function(e){return FX[e][3][kd]}).map(function(e){var f=FX[e];return'<li><a href="'+H(f[2])+'"><i aria-hidden="true">'+f[0]+'</i><span><b>'+f[1]+'</b><span>'+f[3][kd][0].toUpperCase()+f[3][kd].slice(1)+'</span></span></a></li>'}).join("")+'</ul><p class="syla-n">На уроці в кімнаті вчителя сила відпочиває. На оцінку вона не впливає.</p>'}};
function css(){if(document.getElementById("sylaCss"))return;var s=document.createElement("style");s.id="sylaCss";s.textContent=
 ".syla-chip{display:flex;align-items:center;gap:10px;margin:10px auto 0;padding:8px 12px;max-width:460px;box-sizing:border-box;border-radius:16px;border:2px solid #ffd43b;background:#2d2366;color:#fff;font:600 16px/1.35 Nunito,system-ui,sans-serif;text-align:left}.syla-chip img{width:42px;height:42px;object-fit:contain;flex:none}.syla-chip i{font-style:normal;font-size:28px}.syla-chip b{color:#ffe066;font-weight:800}"+
 "#sylaT{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 76px);transform:translateX(-50%);z-index:2147483001;display:flex;align-items:center;gap:10px;box-sizing:border-box;width:max-content;max-width:min(92vw,440px);padding:8px 16px 8px 10px;border-radius:18px;border:3px solid #ffd43b;background:#2d2366;color:#fff;font:800 17px/1.3 Nunito,system-ui,sans-serif;box-shadow:0 8px 28px rgba(18,14,40,.5);pointer-events:none;animation:sylaIn .3s ease-out}#sylaT img{width:44px;height:44px;object-fit:contain;flex:none}@keyframes sylaIn{from{opacity:0;margin-top:-16px}}@media (prefers-reduced-motion:reduce){#sylaT{animation:none}}"+
 ".syla-k{display:flex;gap:12px;align-items:center;margin:6px 0 10px!important;padding:10px 14px;border-radius:16px;border:2px solid var(--k);background:rgba(255,255,255,.1)}.syla-k i{font-style:normal;font-size:32px}.syla-k b{color:var(--k)}";document.head.appendChild(s)}
window.SYLA=S})();
