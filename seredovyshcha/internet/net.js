/* ІнтернетЛаб — urokinfo.com.ua: підключи дім, подорож фото пакетами, Wi‑Fi у квартирі. */
(function(){
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NS="http://www.w3.org/2000/svg";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sv=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
let D,L,SET,screen;
const freshD=()=>({home:{power:0,wan:0,laptop:0,tv:0,phone:""},pic:"🐱",edges:{},wifi:{r:{x:14.5,y:1.2},m:null,band:"2.4"}});
const freshL=()=>({err:0,web:{},sends:[],header:0,noRoute:0,resentOk:0,lostSeen:0,w24ok:0,w5:0,w5mesh:0,speed:{},wrongNet:{}});
/* закрили чи оновили вкладку одразу після дії: дописуємо, не чекаючи паузи */
const save=(()=>{let t=0;const go=()=>{clearTimeout(t);t=0;try{KIT.store({D,L})}catch(e){}};addEventListener("pagehide",()=>t&&go());document.addEventListener("visibilitychange",()=>document.hidden&&t&&go());return()=>{clearTimeout(t);t=setTimeout(go,200)}})();
const touch=()=>{try{KIT.touch()}catch(e){}},chk=()=>{try{KIT.refresh()}catch(e){}};
let AC=null;function tone(f,d,ty,v){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=ty||"sine";o.frequency.value=f;g.gain.setValueAtTime(v||.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const sOk=()=>{tone(660,.12);setTimeout(()=>tone(990,.2),90)},sNo=()=>tone(220,.25,"triangle"),sPop=()=>tone(880,.06,"square",.05);
function dlg(t,h,init){$("#dlgT").textContent=t;$("#dlgB").innerHTML=h;const d=$("#dlg");if(!d.open)d.showModal();if(init)init($("#dlgB"))}
const close=()=>{const d=$("#dlg");if(d.open)d.close()};$("#dlgX").onclick=close;

/* ================= 1. ПІДКЛЮЧИ ДІМ ================= */
const DEV={wall:{e:"🌐",n:"Інтернет-розетка",x:120,y:130},socket:{e:"🔌",n:"Розетка 220 В",x:120,y:345},router:{e:"📡",n:"Роутер",x:450,y:300},tv:{e:"📺",n:"Телевізор",x:640,y:120},laptop:{e:"💻",n:"Ноутбук",x:830,y:250},phone:{e:"📱",n:"Телефон",x:680,y:390}};
/* телефон: своя розкладка кімнати, щоб пристрої й підписи були великими */
const DEVP={wall:[86,110],socket:[86,330],router:[250,300],tv:[330,96],laptop:[400,440],phone:[150,520]},DEVW=JSON.parse(JSON.stringify(DEV));
let narrow=false;function lay(){narrow=innerWidth<700;Object.keys(DEV).forEach(k=>{const p=DEVP[k];DEV[k].x=narrow?p[0]:DEVW[k].x;DEV[k].y=narrow?p[1]:DEVW[k].y});$("#home").setAttribute("viewBox",narrow?"0 0 480 640":"0 0 960 570")}
addEventListener("resize",()=>{if(D&&narrow!==innerWidth<700){lay();drawHome()}});
const O='stroke="#18202f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const ART={
 wall:h=>`<rect x="-46" y="-50" width="92" height="92" rx="14" fill="#fff" ${O}/><path d="M-24-24h48v34H8v10H-8V10h-16z" fill="#343a40" ${O}/><path d="M-14-24v12M-5-24v12M5-24v12M14-24v12" stroke="#ffd43b" stroke-width="4"/><circle cx="32" cy="-37" r="5" fill="${h.wan?"#40c057":"#ced4da"}"/>`,
 socket:h=>`<rect x="-46" y="-50" width="92" height="92" rx="14" fill="#fff" ${O}/><circle cy="-4" r="31" fill="#e9ecef" ${O}/><circle cx="-12" cy="-4" r="6" fill="#343a40"/><circle cx="12" cy="-4" r="6" fill="#343a40"/>${h.power?`<path d="M5-40l-14 20h12l-6 18 18-24H4l8-14z" fill="#ffd43b" ${O}/>`:""}`,
 router:h=>`<path d="M-44-4l-12-50M44-4l12-50" ${O} stroke-width="8"/><rect x="-66" y="-6" width="132" height="46" rx="12" fill="#5c7cfa" ${O}/>${[["-44",h.power],["-22",h.power&&h.wan],["0",h.power]].map(([x,v])=>`<circle cx="${x}" cy="17" r="7" fill="${v?"#8ce99a":"#364fc7"}" stroke="#18202f" stroke-width="2.5"/>`).join("")}<path d="M24 17h28" ${O}/>`,
 tv:(h,on)=>`<rect x="-72" y="-58" width="144" height="90" rx="10" fill="#343a40" ${O}/><rect x="-62" y="-48" width="124" height="70" rx="4" fill="${on?"#a5d8ff":"#1b1e28"}"/>${on?`<path d="M-62 4q40-30 70-8t54-10V22H-62z" fill="#7cc35a"/><circle cx="34" cy="-28" r="10" fill="#ffd43b"/>`:""}<path d="M-22 46h44M0 32v14" ${O}/>`,
 laptop:(h,on)=>`<path d="M-52-52h104v70H-52z" fill="#495057" ${O}/><path d="M-42-42h84v50h-84z" fill="${on?"#d0ebff":"#1b1e28"}"/>${on?`<path d="M-42-42h84v12h-84z" fill="#1c7ed6"/><path d="M-30-18h34M-30-6h52" stroke="#5b6578" stroke-width="5" stroke-linecap="round"/>`:""}<path d="M-68 18H68l-8 20H-60z" fill="#ced4da" ${O}/><path d="M-14 28h28" ${O}/>`,
 phone:(h,on)=>`<rect x="-32" y="-60" width="64" height="104" rx="12" fill="#343a40" ${O}/><rect x="-24" y="-48" width="48" height="78" rx="4" fill="${on?"#d0ebff":"#1b1e28"}"/>${h.phone==="home"?`<path d="M-14-14q14-14 28 0M-7-5q7-7 14 0" fill="none" stroke="#1c7ed6" stroke-width="5" stroke-linecap="round"/><circle cy="5" r="4" fill="#1c7ed6"/>`:""}`};
const WRONG={"laptop-socket":"Ноутбук від розетки заряджається, але інтернет так не прийде.","phone-socket":"Телефон зарядиться, але інтернету від розетки не буде.","phone-wall":"Телефон не має гнізда для кабелю провайдера.","laptop-wall":"Кабель провайдера йде в роутер, а не в ноутбук.","tv-wall":"Кабель провайдера під'єднують до роутера.","socket-wall":"Електрика й інтернет — різні дроти! Так не можна.","laptop-phone":"Ноутбук і телефон напряму інтернет не передають — потрібен роутер.","laptop-tv":"Телевізор і ноутбук отримують інтернет від роутера.","phone-tv":"Телевізор і телефон отримують інтернет від роутера.","socket-tv":"Телевізор увімкнеться, але інтернету від розетки не буде."};
let pickD=null;
function online(dv){const h=D.home;return h.power&&h.wan&&(dv==="laptop"?h.laptop:dv==="tv"?h.tv:dv==="phone"?h.phone==="home":0)}
function drawHome(){const s=$("#home"),h=D.home,R=DEV.router,W=narrow?480:960,H=narrow?640:570,F=narrow?400:372,fs=narrow?20:21;let o="";
 o+=`<path d="M0 0h${W}v${F}H0z" fill="#fff1d6"/>`;for(let x=30;x<W;x+=90)o+=`<path d="M${x} 0h34v${F}h-34z" fill="#ffe7bf"/>`;
 o+=`<path d="M0 ${F}h${W}V${H}H0z" fill="#d9a05b"/><path d="M0 ${F}h${W}" ${O}/>`;for(let i=1;i<4;i++)o+=`<path d="M0 ${F+i*(H-F)/4}h${W}" stroke="#b9803f" stroke-width="3"/>`;
 const wx=narrow?170:262,wy=narrow?14:34;o+=`<g transform="translate(${wx} ${wy})${narrow?" scale(.62)":""}"><path d="M0 0h170v124H0z" fill="#a5dcff" ${O}/><circle cx="132" cy="34" r="17" fill="#ffd43b"/><path d="M0 96q50-34 92-12t78-12v52H0z" fill="#7cc35a"/><path d="M85 0v124M0 62h170" stroke="#fff" stroke-width="8"/><path d="M0 0h170v124H0z" fill="none" ${O}/></g>`;
 /* меблі: стіл під роутером, полиця під телевізором */
 o+=`<path d="M${R.x-104} ${R.y+42}h208v14h-208z" fill="#ffd8a8" ${O}/><path d="M${R.x-88} ${R.y+56}v${H-R.y-78}M${R.x+88} ${R.y+56}v${H-R.y-78}" stroke="#18202f" stroke-width="12" stroke-linecap="round"/><path d="M${R.x-88} ${R.y+58}v${H-R.y-82}M${R.x+88} ${R.y+58}v${H-R.y-82}" stroke="#ffd8a8" stroke-width="6" stroke-linecap="round"/>`;
 /* дроти зі штекерами: лінія з темним контуром, видно, що куди під'єднано */
 const wire=(a,c)=>{const A=DEV[a],y=Math.max(A.y,R.y)+(narrow?90:110),q=`M${A.x} ${A.y+20} C ${(A.x+R.x)/2} ${y}, ${(A.x+R.x)/2} ${y}, ${R.x} ${R.y+30}`;o+=`<path d="${q}" stroke="#18202f" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${q}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;if(h.power&&(a==="socket"||a==="wall"&&h.wan||online(a))&&!RM)o+=`<circle r="7" fill="#fff" ${O}><animateMotion dur="1.6s" repeatCount="indefinite" path="${q}"${a==="wall"||a==="socket"?"":` keyPoints="1;0" keyTimes="0;1" calcMode="linear"`}/></circle>`};
 if(h.power)wire("socket","#868e96");if(h.wan)wire("wall","#fab005");if(h.laptop)wire("laptop","#1c7ed6");if(h.tv)wire("tv","#1c7ed6");
 if(h.power)for(let i=1;i<=3;i++)o+=`<circle cx="${R.x}" cy="${R.y-40}" r="${44*i}" fill="none" stroke="#1c7ed6" stroke-width="4" opacity="${.55/i}">${RM?"":`<animate attributeName="r" values="${34*i};${56*i};${34*i}" dur="2.4s" repeatCount="indefinite"/>`}</circle>`;
 if(h.phone==="home")o+=`<path d="M${R.x} ${R.y} Q ${(R.x+DEV.phone.x)/2} ${(R.y+DEV.phone.y)/2-40} ${DEV.phone.x} ${DEV.phone.y-50}" stroke="#1c7ed6" stroke-width="6" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/>`;
 const lab=(x,y,t,f,c)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${f}" font-weight="800" font-family="Nunito,sans-serif" fill="${c||"#18202f"}" stroke="#fff" stroke-width="${c?0:5}" paint-order="stroke">${t}</text>`;
 Object.entries(DEV).forEach(([k,d])=>{const on=k==="router"?h.power:online(k),pk=pickD===k;o+=`<g data-d="${k}" style="cursor:pointer" transform="translate(${d.x} ${d.y})" role="button" aria-label="${d.n}" tabindex="0">${pk?`<circle cy="-4" r="82" fill="#ffd43b" opacity=".55"/><circle cy="-4" r="82" fill="none" stroke="#e67700" stroke-width="5" stroke-dasharray="10 9"/>`:""}<circle cy="-4" r="66" fill="#0000"/>${ART[k](h,on)}${lab(0,k==="router"?84:k==="phone"?68:70,d.n,fs)}`;
  if(k==="router")o+=`<g transform="translate(${narrow?-94:-246} ${narrow?94:-60})"><rect width="${narrow?188:164}" height="60" rx="8" fill="#fff3bf" ${O}/><text x="10" y="25" font-size="${narrow?18:16}" font-weight="800" font-family="Nunito,sans-serif" fill="#5c3c00">Wi‑Fi: Tymko_Home</text><text x="10" y="49" font-size="${narrow?18:16}" font-weight="800" font-family="Nunito,sans-serif" fill="#5c3c00">Пароль: kotyk2026</text></g>`;
  if(k==="laptop"||k==="phone"||k==="tv"){const w=narrow?142:146,yy=k==="tv"?100:98;o+=`<g transform="translate(0 ${yy})" data-web="${k}"><rect x="${-w/2}" y="-18" width="${w}" height="38" rx="19" fill="${on?"#1864ab":"#5b6578"}" ${O}/><text y="7" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">Відкрити сайт</text></g>`}
  o+="</g>"});
 s.innerHTML=o;
 $$("#home [data-d]").forEach(g=>{g.onclick=e=>{const w=e.target.closest("[data-web]");if(w){e.stopPropagation();return web(w.dataset.web)}pickDev(g.dataset.d)};g.onkeydown=e=>{if(e.key==="Enter")pickDev(g.dataset.d)}});}
function hmsg(t){$("#hMsg").textContent=t}
function pickDev(k){touch();if(k==="phone"&&!pickD){return wifiDlg()}if(!pickD){pickD=k;hmsg("Тепер клацни, з чим з'єднати: "+DEV[k].n);drawHome();return}
 const a=pickD,b=k;pickD=null;if(a===b){hmsg("Обери інший пристрій");drawHome();return}
 const pair=[a,b].sort().join("-"),h=D.home;
 if(pair==="router-socket"){h.power=1;sOk();hmsg("💡 Роутер увімкнувся! Світиться «Живл.» і «Wi‑Fi».")}
 else if(pair==="router-wall"){h.wan=1;sOk();hmsg(h.power?"🌐 Інтернет прийшов у роутер!":"Кабель під'єднано. Але роутер без живлення — не працює.")}
 else if(pair==="laptop-router"){h.laptop=1;sOk();hmsg("💻 Ноутбук під'єднано кабелем.")}
 else if(pair==="router-tv"){h.tv=1;sOk();hmsg("📺 Телевізор під'єднано кабелем.")}
 else if(pair==="phone-router"){return wifiDlg()}
 else{L.err++;sNo();hmsg("🤔 "+(WRONG[pair]||"Так ці пристрої не з'єднують."))}
 drawHome();save();chk()}
function wifiDlg(){touch();const h=D.home;
 const nets=[h.power?["home","Tymko_Home","🔒",4]:null,["cafe","Free_WiFi_Kava","🔓",2],["sosid","Sosid_5G","🔒",1]].filter(Boolean);
 dlg("📱 Wi‑Fi на телефоні",`<p class="note" style="margin:0">${h.power?"Обери мережу:":"Домашньої мережі не видно. Може, роутер не має живлення?"}</p>${nets.map(n=>`<button class="net" data-n="${n[0]}"><span>${n[2]} ${n[1]}</span><span>${"▂▄▆█".slice(0,n[3])}</span></button>`).join("")}<div id="wp"></div>`,b=>{
  b.querySelectorAll("[data-n]").forEach(x=>x.onclick=()=>{const n=x.dataset.n;
   if(n==="cafe"){L.wrongNet.cafe=1;sNo();$("#wp").innerHTML='<p class="note" style="color:#c92a2a">⚠️ Це відкрита мережа кав\'ярні неподалік: без пароля, чужа, і дані в ній можуть підглянути. Вдома підключайся до своєї мережі!</p>';save();return}
   if(n==="sosid"){L.wrongNet.sosid=1;sNo();$("#wp").innerHTML='<p class="note" style="color:#c92a2a">🙅 Це мережа сусідів. Без їхнього дозволу підключатися не можна.</p>';save();return}
   $("#wp").innerHTML='<label class="note">Пароль від Tymko_Home<input id="pw" type="text" autocomplete="off" placeholder="подивись на наліпку роутера"></label><button class="tb go" id="pwOk">Підключитися</button><p class="note" id="pwM"></p>';
   $("#pwOk").onclick=()=>{if($("#pw").value.trim()==="kotyk2026"){h.phone="home";sOk();close();hmsg("📶 Телефон у домашній мережі Wi‑Fi!");drawHome();save();chk()}else{L.err++;sNo();$("#pwM").textContent="❌ Пароль неправильний. Великі й малі літери важливі!"}}})})}
function web(dv){touch();const h=D.home;let body,ok=false;
 if(online(dv)){ok=true;L.web[dv]=1;body=`<div class="site"><div class="bar">🔒 https://urokinfo.com.ua</div><div class="body">🎉 Привіт, Тимко!<br><span class="note">Сайт завантажився через роутер і провайдера.</span></div></div>`;sOk()}
 else{const why=!h.power?"Роутер не має живлення 🔌":!h.wan?"У роутер не приходить інтернет — немає кабелю провайдера 🌐":dv==="phone"?"Телефон не підключений до домашнього Wi‑Fi 📶":"Пристрій не під'єднаний до роутера";body=`<div class="site"><div class="bar">⚠️ Немає з'єднання</div><div class="body">😿 Сторінка не відкривається<br><span class="note">${why}</span></div></div>`;sNo()}
 dlg(DEV[dv].e+" Браузер",body);save();chk()}
lay();$("#hReset").onclick=()=>{D.home={power:0,wan:0,laptop:0,tv:0,phone:""};pickD=null;drawHome();save();hmsg("Усе роз'єднано. Почни з живлення роутера!")};

/* ================= 2. ПОДОРОЖ ФОТО ================= */
const N={me:{x:70,y:270,e:"🧒",n:"Тимко"},hr:{x:185,y:270,e:"📡",n:"Роутер"},isp:{x:305,y:270,e:"🏢",n:"Провайдер"},kyiv:{x:470,y:110,e:"🏙️",n:"Київ"},zhyt:{x:470,y:270,e:"🏘️",n:"Житомир"},vinn:{x:470,y:430,e:"🏘️",n:"Вінниця"},rivn:{x:650,y:150,e:"🏘️",n:"Рівне"},tern:{x:650,y:390,e:"🏘️",n:"Тернопіль"},isp2:{x:780,y:270,e:"🏢",n:"Провайдер"},gm:{x:895,y:270,e:"👵",n:"Бабуся"}};
const E=[["me","hr",0],["hr","isp",0],["isp","kyiv",1],["isp","zhyt",1],["isp","vinn",1],["kyiv","rivn",1],["zhyt","rivn",1],["zhyt","tern",1],["vinn","tern",1],["kyiv","zhyt",1],["rivn","isp2",1],["tern","isp2",1],["isp2","gm",0]].map((e,i)=>({a:e[0],b:e[1],t:e[2],id:"e"+i}));
const PICS=["🐱","🐶","🎂","🚀","🦄"];let SL=[],flying=false,cur=null;
function slices(){const c=document.createElement("canvas");c.width=c.height=300;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,300,300);g.addColorStop(0,"#d0ebff");g.addColorStop(1,"#fff0f6");x.fillStyle=g;x.fillRect(0,0,300,300);
 x.font="230px serif";x.textAlign="center";x.textBaseline="middle";const OI=D.pic==="own"&&window.__own;if(OI&&OI.complete&&OI.naturalWidth){const k=Math.min(270/OI.naturalWidth,270/OI.naturalHeight),w=OI.naturalWidth*k,h=OI.naturalHeight*k;x.drawImage(OI,150-w/2,150-h/2,w,h)}else x.fillText(D.pic==="own"?PICS[0]:D.pic,150,165);SL=[];for(let i=0;i<9;i++){const t=document.createElement("canvas");t.width=t.height=100;t.getContext("2d").drawImage(c,(i%3)*100,(i/3|0)*100,100,100,0,0,100,100);SL.push(t.toDataURL())}}
const est=e=>D.edges[e.id]||"ok";
function drawMap(){const s=$("#map");s.innerHTML="";const d=sv("defs",{},s);const g=sv("radialGradient",{id:"sea"},d);sv("stop",{offset:0,"stop-color":"#f8f9fa"},g);sv("stop",{offset:1,"stop-color":"#e7f5ff"},g);
 sv("rect",{width:960,height:540,fill:"url(#sea)"},s);
 sv("path",{d:"M380 40 Q520 10 720 60 Q820 120 760 300 Q820 470 640 500 Q480 530 400 470 Q330 400 360 270 Q330 120 380 40Z",fill:"#ebfbee",stroke:"#d3f9d8","stroke-width":3},s);
 E.forEach(e=>{const A=N[e.a],B=N[e.b],st=est(e),gg=sv("g",{"data-e":e.id,style:e.t?"cursor:pointer":""},s);
  sv("line",{x1:A.x,y1:A.y,x2:B.x,y2:B.y,stroke:"transparent","stroke-width":28},gg);
  sv("line",{x1:A.x,y1:A.y,x2:B.x,y2:B.y,stroke:st==="cut"?"#e03131":st==="slow"?"#f08c00":e.a==="me"?"#4dabf7":"#74c0fc","stroke-width":st==="ok"?7:6,"stroke-linecap":"round","stroke-dasharray":st==="cut"?"14 12":st==="slow"?"4 8":e.a==="me"?"6 8":""},gg);
  if(st!=="ok"){const t=sv("text",{x:(A.x+B.x)/2,y:(A.y+B.y)/2+9,"text-anchor":"middle","font-size":26},gg);t.textContent=st==="cut"?"🚧":"🐢"}});
 Object.entries(N).forEach(([k,n])=>{const g=sv("g",{transform:`translate(${n.x} ${n.y})`},s);sv("circle",{r:k==="me"||k==="gm"?36:28,fill:"#fff",stroke:k==="me"||k==="gm"?"#1c7ed6":"#adb5bd","stroke-width":4},g);
  const t=sv("text",{y:k==="me"||k==="gm"?13:10,"text-anchor":"middle","font-size":k==="me"||k==="gm"?36:28},g);t.textContent=n.e;const l=sv("text",{y:k==="me"||k==="gm"?58:48,"text-anchor":"middle","font-size":15,"font-weight":800,fill:"#343a40","font-family":"Nunito,sans-serif"},g);l.textContent=n.n});
 sv("g",{id:"pk"},s);
 $$("#map [data-e]").forEach(g=>g.onclick=()=>{if(flying)return;const e=E.find(x=>x.id===g.dataset.e);if(!e.t)return;touch();const st=est(e),slow=SET.slow;
  D.edges[e.id]=st==="ok"?"cut":st==="cut"&&slow?"slow":"ok";if(D.edges[e.id]==="ok")delete D.edges[e.id];sPop();drawMap();save();
  pmsg(D.edges[e.id]==="cut"?"🚧 Кабель перерізано (екскаватор!). Пакетам доведеться шукати іншу дорогу.":D.edges[e.id]==="slow"?"🐢 Погана лінія: деякі пакети тут губляться.":"🔧 Дорогу полагоджено.")})}
function pmsg(t){$("#pMsg").textContent=t}
function route(){/* найкоротший шлях з випадковою «вагою» — різні пакети можуть піти різними дорогами */
 const dist={},prev={},Q=new Set(Object.keys(N));Object.keys(N).forEach(k=>dist[k]=1e9);dist.me=0;const w={};E.forEach(e=>w[e.id]=1+Math.random()*.9);
 while(Q.size){let u=null;Q.forEach(k=>{if(u===null||dist[k]<dist[u])u=k});Q.delete(u);if(dist[u]>=1e9)break;
  E.forEach(e=>{if(est(e)==="cut")return;const v=e.a===u?e.b:e.b===u?e.a:null;if(!v||!Q.has(v))return;const nd=dist[u]+w[e.id];if(nd<dist[v]){dist[v]=nd;prev[v]=[u,e]}})}
 if(dist.gm>=1e9)return null;const p=[];let c="gm";while(c!=="me"){p.unshift(prev[c][1]);c=prev[c][0]}return p}
function drawRx(){const rx=$("#rx");rx.innerHTML="";for(let i=0;i<9;i++){const d=document.createElement("div");d.dataset.i=i;const st=cur&&cur.got[i];
 if(st)d.innerHTML=`<img src="${SL[i]}" alt="пакет ${i+1}">`;else{d.textContent=cur&&cur.done&&!st?"?":i+1;if(cur&&cur.done&&!st)d.className="miss"}d.onclick=()=>{if(st)header(i)};rx.appendChild(d)}
 $("#order").textContent=cur&&cur.order.length?"Прийшли в порядку: "+cur.order.map(x=>x+1).join(", "):"";}
function header(i){L.header=1;save();chk();dlg("📦 Заголовок пакета",`<div style="display:flex;gap:12px;align-items:center"><img src="${SL[i]}" style="width:90px;border-radius:10px" alt=""><div style="font:700 15px/1.6 var(--f-body)"><b>Пакет №${i+1} з 9</b><br>Від: телефон Тимка<br>Кому: телефон бабусі<br>Вміст: шматочок фото ${D.pic}</div></div><p class="note" style="margin:0">За номером бабусин телефон розкладає шматочки на свої місця, навіть якщо вони прийшли не по черзі.</p>`)}
function send(only){if(flying)return;touch();if(!only){slices();cur={got:{},order:[],lost:[],routes:new Set(),cut:Object.values(D.edges).filter(x=>x==="cut").length,done:false,resent:0};}
 const list=only||[0,1,2,3,4,5,6,7,8];if(only)cur.resent+=only.length;cur.done=false;drawRx();
 const paths=list.map(()=>route());if(paths.some(p=>!p)){L.noRoute=1;sNo();pmsg("⛔ Немає жодної дороги до бабусі! Полагодь хоча б один кабель (клацни на 🚧).");save();chk();return}
 flying=true;$("#send").disabled=true;pmsg(only?"🔁 Бабусин телефон попросив загублені пакети ще раз…":"📦 Фото розрізано на 9 пакетів — кожен сам шукає дорогу до бабусі!");const layer=$("#pk");let left=list.length,lostFirst=!!only;
 list.forEach((i,j)=>{const p=paths[j];cur.routes.add(p.map(e=>e.id).join(","));const pts=[N.me];let at="me";p.forEach(e=>{at=e.a===at?e.b:e.a;pts.push(N[at])});
  let lostAt=-1;p.forEach((e,k)=>{if(lostAt<0&&est(e)==="slow"&&(!lostFirst||Math.random()<(only?.2:.25))){lostAt=k;lostFirst=true}});
  const g=sv("g",{style:"cursor:pointer"},layer);sv("rect",{x:-19,y:-19,width:38,height:38,rx:8,fill:"#fff",stroke:"#1c7ed6","stroke-width":3},g);sv("image",{href:SL[i],x:-16,y:-16,width:32,height:32},g);
  const bd=sv("g",{transform:"translate(16 -16)"},g);sv("circle",{r:11,fill:"#1c7ed6"},bd);const tx=sv("text",{y:5,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#fff","font-family":"Nunito,sans-serif"},bd);tx.textContent=i+1;
  g.addEventListener("click",()=>header(i));
  const segs=[];let tot=0;for(let k=1;k<pts.length;k++){const l=Math.hypot(pts[k].x-pts[k-1].x,pts[k].y-pts[k-1].y);segs.push(l);tot+=l}
  const sp=RM?1200:150+Math.random()*190,delay=j*(RM?40:200),t0=performance.now()+delay;let stopLen=lostAt>=0?segs.slice(0,lostAt).reduce((a,b)=>a+b,0)+segs[lostAt]/2:tot;
  g.setAttribute("transform",`translate(${pts[0].x} ${pts[0].y})`);
  (function step(){const el=Math.max(0,(performance.now()-t0)/1000*sp);let d=Math.min(el,stopLen),k=0;while(k<segs.length-1&&d>segs[k]){d-=segs[k];k++}const A=pts[k],B=pts[k+1],f=segs[k]?Math.min(1,d/segs[k]):1;
   g.setAttribute("transform",`translate(${A.x+(B.x-A.x)*f} ${A.y+(B.y-A.y)*f})`);
   if(el<stopLen){requestAnimationFrame(step);return}
   if(lostAt>=0){cur.lost.push(i);L.lostSeen=1;const b=sv("text",{"text-anchor":"middle",y:10,"font-size":34},g);b.textContent="💥";g.querySelector("rect").setAttribute("opacity",".3");sNo();setTimeout(()=>g.remove(),900)}
   else{g.remove();if(!cur.got[i]){cur.got[i]=1;cur.order.push(i)}sPop()}
   drawRx();if(--left===0)finish()})();});
 function finish(){flying=false;$("#send").disabled=false;cur.done=true;drawRx();const miss=[...Array(9).keys()].filter(i=>!cur.got[i]);
  const out=cur.order.some((v,i)=>i>0&&v<cur.order[i-1]);
  if(!miss.length){sOk();pmsg("🎉 Бабуся отримала фото "+(D.pic==="own"?"з рюкзака":D.pic)+"! Пакети йшли "+cur.routes.size+" різними дорогами.");try{window.confetti&&confetti()}catch(e){}
   L.sends.push({n:9,routes:cur.routes.size,cut:cur.cut,cutNow:Object.values(D.edges).filter(x=>x==="cut").length,out,lost:cur.lost.length,resent:cur.resent});if(L.sends.length>15)L.sends.shift();if(cur.resent)L.resentOk=1;$("#resend").innerHTML=""}
  else{pmsg("😮 Не всі пакети дійшли! Бабусин телефон бачить, яких номерів бракує.");$("#resend").innerHTML=`<button class="tb go" id="rs" style="margin-top:8px;width:100%">🔁 Попросити пакет${miss.length>1?"и":""} №${miss.map(x=>x+1).join(", ")} ще раз</button>`;$("#rs").onclick=()=>{$("#resend").innerHTML="";cur.lost=[];send(miss)}}
  save();chk()}}
/* картинка з рюкзака серед фото для відправлення */
function ownPic(){const u=KIT.hero.get();if(u&&(!window.__own||window.__own.src!==u)){window.__own=new Image;window.__own.src=u}}
function drawPics(){const own=KIT.hero.get();if(D.pic==="own"&&!own)D.pic=PICS[0];$("#pics").innerHTML=(own?`<button data-p="own" aria-pressed="${D.pic==="own"}" aria-label="моя картинка"><img src="${own}" alt="" style="width:1.3em;height:1.3em;object-fit:contain;display:block"></button>`:"")+PICS.map(p=>`<button data-p="${p}" aria-pressed="${p===D.pic}" aria-label="фото ${p}">${p}</button>`).join("");$$("#pics [data-p]").forEach(b=>b.onclick=()=>{if(flying)return;D.pic=b.dataset.p;drawPics();save()})}
$("#send").onclick=()=>send();$("#clrCut").onclick=()=>{if(flying)return;D.edges={};drawMap();save();pmsg("🔧 Усі дороги полагоджено")};

/* ================= 3. Wi‑Fi У КВАРТИРІ ================= */
const SC=60,GW=16,GH=9,OX=0,OY=20;
const ROOMS=[["Вітальня",0,0,7,5],["Кухня",7,0,11,5],["Спальня",11,0,16,5],["Коридор",0,5,16,6.5],["Дитяча",0,6.5,6,9],["Ванна",6,6.5,9,9],["Кабінет",9,6.5,16,9]];
const WALLS=[[7,0,7,5,5],[11,0,11,5,12],[0,5,2.2,5,5],[3.2,5,8,5,5],[9,5,12.5,5,5],[13.5,5,16,5,12],[0,6.5,2,6.5,5],[3,6.5,6.6,6.5,8],[7.4,6.5,10,6.5,8],[11,6.5,16,6.5,5],[6,6.5,6,9,8],[9,6.5,9,9,8]];
function cross(ax,ay,bx,by,w){const[cx,cy,dx,dy]=w;const d=(bx-ax)*(dy-cy)-(by-ay)*(dx-cx);if(Math.abs(d)<1e-9)return false;const t=((cx-ax)*(dy-cy)-(cy-ay)*(dx-cx))/d,u=((cx-ax)*(by-ay)-(cy-ay)*(bx-ax))/d;return t>0&&t<1&&u>=0&&u<=1}
function sig(sx,sy,x,y,band){const d=Math.max(.5,Math.hypot(x-sx,y-sy));let s=band==="5"?20-(46+30*Math.log10(d)):16-(40+28*Math.log10(d));WALLS.forEach(w=>{if(cross(sx,sy,x,y,w))s-=w[4]*(band==="5"?1.2:1)});return s}
const bars=s=>s>=-55?4:s>=-65?3:s>=-73?2:s>=-80?1:0;
function meshOk(){const W=D.wifi;return W.m&&bars(sig(W.r.x,W.r.y,W.m.x,W.m.y,W.band))>=3}
function cell(x,y){const W=D.wifi;let s=sig(W.r.x,W.r.y,x,y,W.band);if(W.m&&meshOk())s=Math.max(s,sig(W.m.x,W.m.y,x,y,W.band));return s}
function roomStats(){return ROOMS.map(r=>{const v=[];for(let x=r[1]+.3;x<r[3]-.2;x+=.4)for(let y=r[2]+.3;y<r[4]-.2;y+=.4)v.push(bars(cell(x,y)));v.sort((a,b)=>a-b);const b=v[Math.floor(v.length*.15)]||0;return{n:r[0],b}})}
const SPEED={"2.4":[0,6,25,70,110],"5":[0,10,60,280,520]};
let heatOn=true,dragW=null;
function drawWifi(){const c=$("#wf"),x=c.getContext("2d"),W=D.wifi;x.clearRect(0,0,960,560);x.fillStyle="#fff8f0";x.fillRect(0,0,960,560);
 const px=v=>OX+v*SC,py=v=>OY+v*SC;
 ROOMS.forEach((r,i)=>{x.fillStyle=["#fff4e6","#f8f9fa","#f3f0ff","#fff","#ebfbee","#e3fafc","#fff9db"][i];x.fillRect(px(r[1]),py(r[2]),(r[3]-r[1])*SC,(r[4]-r[2])*SC)});
 if(heatOn){/* плавна теплова карта: рахуємо грубу сітку й розтягуємо зі згладжуванням */const cw=64,ch=36,o=document.createElement("canvas");o.width=cw;o.height=ch;const ox=o.getContext("2d"),im=ox.createImageData(cw,ch),C=[[250,82,82,130],[255,146,43,120],[252,196,25,105],[148,216,45,95],[64,192,87,90]];
  for(let i=0;i<cw;i++)for(let j=0;j<ch;j++){const v=cell((i+.5)*GW/cw,(j+.5)*GH/ch),b=bars(v),c=C[b],k=(j*cw+i)*4;im.data[k]=c[0];im.data[k+1]=c[1];im.data[k+2]=c[2];im.data[k+3]=c[3]}
  ox.putImageData(im,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";x.drawImage(o,px(0),py(0),GW*SC,GH*SC)}
 x.strokeStyle="#343a40";x.lineWidth=8;x.strokeRect(px(0),py(0),GW*SC,GH*SC);
 WALLS.forEach(w=>{x.strokeStyle=w[4]>=10?"#343a40":w[4]>=8?"#495057":"#868e96";x.lineWidth=w[4]>=10?9:w[4]>=8?6:4;x.beginPath();x.moveTo(px(w[0]),py(w[1]));x.lineTo(px(w[2]),py(w[3]));x.stroke()});
 const RS=roomStats();ROOMS.forEach((r,i)=>{const b=RS[i].b;x.font="800 17px Nunito, sans-serif";x.fillStyle="#1b1e28";x.textAlign="left";x.fillText(r[0],px(r[1])+10,py(r[2])+24);
  x.font="800 15px Nunito, sans-serif";x.fillStyle=b>=2?"#2b8a3e":"#c92a2a";x.fillText("▂▄▆█".slice(0,Math.max(1,b))+" "+(b?SPEED[W.band][b]+" Мбіт/с":"немає"),px(r[1])+10,py(r[2])+44)});
 x.font="800 12px Nunito, sans-serif";x.fillStyle="#343a40";x.fillText("▬ несуча бетонна стіна   ▬ стіна з плиткою   ▬ легка перегородка",12,py(GH)+16);
 const icon=(p,e,ok)=>{x.beginPath();x.arc(px(p.x),py(p.y),26,0,Math.PI*2);x.fillStyle="#fff";x.fill();x.lineWidth=5;x.strokeStyle=ok?"#1c7ed6":"#e03131";x.stroke();x.font="30px serif";x.textAlign="center";x.textBaseline="middle";x.fillText(e,px(p.x),py(p.y)+2);x.textBaseline="alphabetic";x.textAlign="left"};
 icon(W.r,"📡",true);if(W.m)icon(W.m,"📶",meshOk());
 const rm=$("#rooms");rm.innerHTML=RS.map(r=>`<div class="${r.b>=2?"ok":"bad"}"><span>${r.n}</span><span>${"▂▄▆█".slice(0,Math.max(1,r.b))} ${r.b?SPEED[W.band][r.b]:0}</span></div>`).join("");
 $("#b24").setAttribute("aria-pressed",W.band==="2.4");$("#b5").setAttribute("aria-pressed",W.band==="5");$("#mesh").textContent=W.m?"➖ Прибрати mesh":"➕ Mesh-вузол";
 const allMin=Math.min(...RS.map(r=>r.b));
 if(W.band==="2.4"&&allMin>=2&&!W.m)L.w24ok=1;if(W.band==="5"){L.w5=1;RS.forEach(r=>L.speed[r.n]=Math.max(L.speed[r.n]||0,SPEED["5"][r.b]))}if(W.band==="5"&&W.m&&meshOk()&&allMin>=3)L.w5mesh=1;
 $("#wMsg").textContent=W.m&&!meshOk()?"⚠️ Mesh-вузол надто далеко від роутера — він сам не отримує сигнал!":allMin>=2?"✅ Сигнал є в усіх кімнатах"+(allMin>=3?" і він сильний!":""):"Червоні кімнати — «мертві зони». Перетягни роутер чи додай mesh."}
function wpos(e){const r=$("#wf").getBoundingClientRect();return{x:((e.clientX-r.left)/r.width*960-OX)/SC,y:((e.clientY-r.top)/r.height*560-OY)/SC}}
$("#wf").addEventListener("pointerdown",e=>{const p=wpos(e),W=D.wifi;const near=o=>o&&Math.hypot(o.x-p.x,o.y-p.y)<.6;dragW=near(W.m)?"m":near(W.r)?"r":null;if(dragW){$("#wf").setPointerCapture(e.pointerId);touch()}});
$("#wf").addEventListener("pointermove",e=>{if(!dragW)return;const p=wpos(e);D.wifi[dragW]={x:Math.max(.3,Math.min(GW-.3,p.x)),y:Math.max(.3,Math.min(GH-.3,p.y))};drawWifi()});
$("#wf").addEventListener("pointerup",()=>{if(dragW){dragW=null;save();chk()}});
$("#b24").onclick=()=>{touch();D.wifi.band="2.4";drawWifi();save();chk()};$("#b5").onclick=()=>{touch();D.wifi.band="5";drawWifi();save();chk()};
$("#mesh").onclick=()=>{touch();D.wifi.m=D.wifi.m?null:{x:8,y:5.75};drawWifi();save();chk()};
$("#heat").onclick=()=>{heatOn=!heatOn;$("#heat").setAttribute("aria-pressed",heatOn);drawWifi()};

/* ================= вкладки й набори ================= */
const SCR={home:["🏠 Підключи дім","#sHome",drawHome],pack:["📦 Подорож фото","#sPack",()=>{drawMap();drawRx();drawPics()}],wifi:["📶 Wi‑Fi у квартирі","#sWifi",drawWifi]};
function show(k){screen=k;Object.entries(SCR).forEach(([n,v])=>$(v[1]).hidden=n!==k);$$("#tabs .tab").forEach(b=>b.setAttribute("aria-pressed",b.dataset.s===k));SCR[k][2]()}
const sends=()=>L.sends||[];
const SETS={
 i3:{name:"Інтернет удома в Тимка",cls:3,lvl:1,norm:15,screens:["home","pack"],story:"Тимко переїхав і хоче надіслати бабусі фото котика. Але спершу треба підключити інтернет: роутер, кабелі, Wi‑Fi!",tasks:[
  {t:"Під'єднай <b>роутер до розетки</b> — дай йому живлення 🔌.",ok:()=>!!D.home.power},
  {t:"Під'єднай <b>кабель провайдера</b> 🌐 до роутера.",ok:()=>!!D.home.wan},
  {t:"Під'єднай <b>ноутбук кабелем</b> і відкрий на ньому сайт.",ok:()=>!!L.web.laptop},
  {bit:{say:"Можна підключитися до будь-якої мережі Wi‑Fi без пароля — це безкоштовно й безпечно.",ok:false,why:"Чужі відкриті мережі небезпечні: у них можуть підглянути твої дані. Підключайся до своєї домашньої мережі."},t:"Підключи <b>телефон до домашнього Wi‑Fi</b> (пароль — на наліпці роутера) і відкрий сайт.",ok:()=>D.home.phone==="home"&&!!L.web.phone},
  {t:"Вкладка <b>📦 Подорож фото</b>: надішли бабусі фото — подивись, як воно летить шматочками-пакетами.",ok:()=>sends().length>=1},
  {t:"Перекрий одну дорогу 🚧 (клацни на неї) і надішли фото ще раз. Чи дійшло?",ok:()=>sends().some(s=>s.cut>=1)}]},
 i5:{name:"Як подорожує фото: пакети й маршрути",cls:5,lvl:2,norm:15,screens:["pack"],slow:1,story:"Коли ти надсилаєш фото, воно не летить цілим. Його ріжуть на пакети з номерами, і кожен пакет сам шукає дорогу через вузли мережі. Перевір це!",tasks:[
  {t:"Надішли фото бабусі.",ok:()=>sends().length>=1},
  {bit:{say:"Усі пакети одного фото завжди йдуть однією дорогою, один за одним.",ok:false,why:"Кожен пакет маршрутизатори ведуть окремо — тому пакети одного фото часто йдуть різними дорогами."},t:"Пакети пішли <b>різними маршрутами</b> (подивись на карту під час польоту).",ok:()=>sends().some(s=>s.routes>=2)},
  {t:"Пакети прийшли <b>не по черзі</b> — і фото все одно склалося. Подивись порядок під фото.",ok:()=>sends().some(s=>s.out)},
  {t:"Клацни на шматочок фото в бабусі й прочитай <b>заголовок пакета</b> 📦.",ok:()=>!!L.header},
  {t:"Перекрий <b>2 дороги</b> 🚧 — і доправ фото в обхід.",ok:()=>sends().some(s=>s.cut>=2)},
  {t:"Перекрий стільки доріг, щоб <b>шляху не залишилось</b> — що станеться?",ok:()=>!!L.noRoute},
  {t:"Зроби <b>погану лінію</b> 🐢 (клацни на дорогу двічі). Коли пакет загубиться — попроси його ще раз і збери фото.",ok:()=>!!L.resentOk}]},
 i7:{name:"Мережа без мертвих зон",cls:7,lvl:3,norm:20,screens:["wifi","pack"],slow:1,story:"Кібербаза облаштовує квартиру-студію. Розплануй Wi‑Fi: де поставити роутер, яку частоту обрати і коли потрібна mesh-система. А ще — як мережа справляється з обривами й втратами пакетів.",tasks:[
  {t:"2,4 ГГц, лише роутер: розстав його так, щоб у <b>кожній кімнаті</b> було щонайменше 2 поділки.",hint:"Стіни поглинають сигнал. Найгірші — несучі бетонні.",ok:()=>!!L.w24ok},
  {t:"Перемкни на <b>5 ГГц</b> і порівняй швидкість біля роутера й у далекій кімнаті.",ok:()=>!!L.w5},
  {bit:{say:"5 ГГц краще за 2,4 ГГц у всьому: і швидше, і далі б'є крізь стіни.",ok:false,why:"5 ГГц швидша, але сильніше гасне в стінах. 2,4 ГГц повільніша, зате дістає далі."},t:"На <b>5 ГГц</b> додай <b>mesh-вузол</b> так, щоб усі кімнати мали ≥ 3 поділки (і вузол бачив роутер).",ok:()=>!!L.w5mesh},
  {t:"Вкладка <b>📦</b>: доправ фото, коли перекрито <b>3 дороги</b>.",ok:()=>sends().some(s=>s.cut>=3)},
  {t:"Погана лінія 🐢: дочекайся втрати пакета й запроси його повторно (так працює протокол TCP).",ok:()=>!!L.resentOk}]}
};
function load(k,fresh){const d=!fresh&&KIT.load(null);D=d&&d.D?Object.assign(freshD(),d.D):freshD();L=d&&d.L?Object.assign(freshL(),d.L):freshL();SET=SETS[k];cur=null;pickD=null;
 $("#tabs").innerHTML=SET.screens.length>1?SET.screens.map(s=>`<button class="tab" data-s="${s}">${SCR[s][0]}</button>`).join(""):"";$$("#tabs .tab").forEach(b=>b.onclick=()=>show(b.dataset.s));
 $("#lgSlow").hidden=!SET.slow;show(SET.screens[0])}
/* для 3D-вигляду (net3d.js): лише читає стан і кличе ті самі дії, що й 2D — перевірки завдань не дублюються */
window.NETLAB={get D(){return D},get SL(){return SL},get screen(){return screen},get flying(){return flying},N,E,est,cell,bars,roomStats,meshOk,ROOMS,WALLS,GW,GH,SPEED,
 drawWifi,save,chk,touch,edgeClick(id){const g=document.querySelector('#map [data-e="'+id+'"]');if(g&&g.onclick)g.onclick()}};
KIT.start({id:"internet",title:"ІнтернетЛаб",sub:"як працює інтернет",cls:3,sets:SETS,skrynia:{take:KIT.hero.take("Моя картинка поїде пакетами","🎒 Яку картинку надіслати бабусі?","🎒 «%» тепер перша серед фото для бабусі")},onHero(){ownPic();if(D&&$("#pics"))drawPics()},onSet(k,fresh){ownPic();load(k,fresh)}});
window.__NL={get D(){return D},get L(){return L},send,show,drawWifi,roomStats,sig,bars};
})();
