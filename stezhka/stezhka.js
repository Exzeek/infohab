/* 🤖 «Стежка Піксика»: п'ять днів по сім коротких озвучених справ для дітей, які ще не читають.
   Цей файл: рушій і день 1 «Летимо до зірок». Дні 2–5: den2.js … den5.js, малюнки до них mal.js, вантажаться лише тоді, коли потрібні.
   Усе на одному екрані без прокрутки. Прогрес лише в браузері: localStorage "stezhka" = {d:поточний день 0..4, n:скільки справ дня пройдено, p:[n інших днів], dn:[пройдені дні],
   t:дата, коли закінчено останній день, lv:{навичка:0..2}, col:{кольори ракети}, all:усе відкрито}. Наступний день відкривається з нового дня календаря; ?den=2 відкриває день одразу.
   Допомога має три сходинки: повтор словами → підсвічена ціль → рука показує, що зробити. Слова «неправильно» немає.
   Складність справи (0..2) міняється після кожного кола: без помилок угору, від двох помилок униз.
   Фрази й озвучка: tools/ozvuchka/stezhka.py → frazy.js (window.FR = {ключ:[текст, версія]}) і zvuk/<ключ>.mp3. Тест: tools/stezhka_test.py. */
(function(){"use strict";
const $=s=>document.querySelector(s),FR=window.FR,map=$("#map"),task=$("#task"),RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
let S={};try{S=JSON.parse(localStorage.getItem("stezhka")||"{}")||{}}catch(e){}
S={n:0,d:0,p:[],dn:[],t:"",lv:{},col:{},...S};if(/[?&]vse=1/.test(location.search))S.all=1;if(S.n>6&&!S.dn.includes(S.d))S.dn.push(S.d);
const save=()=>{try{localStorage.setItem("stezhka",JSON.stringify(S))}catch(e){}};
const rnd=n=>Math.floor(Math.random()*n),mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const el=(t,c,h,p)=>{const e=document.createElement(t);if(t==="button")e.type="button";if(c)e.className=c;if(h!=null)e.innerHTML=h;if(p)p.appendChild(e);return e};
const at=(e,x,y,w,h)=>{Object.assign(e.style,{left:x+"px",top:y+"px",width:w+"px",height:(h||w)+"px"});return e};
const mid=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}};
const btn=(c,h,lab,p)=>{const b=el("button",c,h,p);b.setAttribute("aria-label",lab);return b};

/* ---------- малюнки (власні) ---------- */
const O='stroke="#18202f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',sv=(b,v,c)=>`<svg viewBox="${v||"0 0 100 100"}" aria-hidden="true"${c?` class="${c}"`:""}>${b}</svg>`;
/* Піксик той самий, що в уроках 2 класу */
const RB='<line x1="60" y1="8" x2="60" y2="24" stroke="#5c6378" stroke-width="4"/><circle cx="60" cy="8" r="7" fill="#ffd43b"/><rect x="22" y="22" width="76" height="58" rx="18" fill="#dee2e6" stroke="#5c6378" stroke-width="4"/><rect x="32" y="32" width="56" height="38" rx="12" fill="#1f2433"/><circle class="eye" cx="48" cy="48" r="6" fill="#66d9e8"/><circle class="eye" cx="72" cy="48" r="6" fill="#66d9e8"/><path d="M47 60Q60 68 73 60" stroke="#66d9e8" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="16" cy="50" r="6" fill="#f59f00"/><circle cx="104" cy="50" r="6" fill="#f59f00"/><rect x="30" y="84" width="60" height="44" rx="14" fill="#f59f00" stroke="#7a4b00" stroke-width="4"/><circle cx="60" cy="100" r="7" fill="#fff"/><circle cx="60" cy="100" r="3" fill="#e8590c"/><rect x="44" y="112" width="32" height="6" rx="3" fill="#7a4b00" opacity=".5"/><rect x="10" y="88" width="18" height="12" rx="6" fill="#adb5bd" stroke="#5c6378" stroke-width="3"/><rect x="92" y="88" width="18" height="12" rx="6" fill="#adb5bd" stroke="#5c6378" stroke-width="3"/><rect x="38" y="128" width="16" height="18" rx="6" fill="#5c6378"/><rect x="66" y="128" width="16" height="18" rx="6" fill="#5c6378"/>';
const PX=c=>sv(RB,"0 0 120 150","px "+(c||""));
const star=(x,y,r,f,s)=>{let d="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?"L":"M")+(x+q*Math.cos(a)).toFixed(1)+" "+(y+q*Math.sin(a)).toFixed(1)}return`<path d="${d}Z" fill="${f}" ${s==null?O:s}/>`};
const APP=`<path d="M50 30Q50 14 62 10" ${O} fill="none"/><path d="M52 24Q66 6 80 18Q68 32 52 24z" fill="#51cf66" ${O}/><path d="M50 32Q30 20 17 38Q8 62 28 84Q40 95 50 87Q60 95 72 84Q92 62 83 38Q70 20 50 32z" fill="#fa5252" ${O}/><path d="M28 44Q24 54 28 64" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>`;
const P={bat:sv(`<rect x="38" y="6" width="24" height="12" rx="4" fill="#adb5bd" ${O}/><rect x="24" y="16" width="52" height="78" rx="12" fill="#fff" ${O}/><rect x="31" y="40" width="38" height="47" rx="6" fill="#51cf66"/><path d="M55 26L36 58h13l-5 24 21-34H52z" fill="#ffd43b" ${O}/>`),
 apple:sv(APP),
 ball:sv(`<circle cx="50" cy="50" r="42" fill="#4dabf7" ${O}/><path d="M10 38Q50 60 90 38M10 64Q50 84 88 66" stroke="#fff" stroke-width="9" fill="none"/><circle cx="50" cy="50" r="42" fill="none" ${O}/>`),
 leaf:sv(`<path d="M16 84Q8 30 84 14Q92 78 34 84Q24 86 16 84z" fill="#69db7c" ${O}/><path d="M12 92Q34 60 66 34" ${O} fill="none"/>`),
 cup:sv(`<path d="M72 38h12q10 14-14 28" fill="none" ${O}/><path d="M18 28h56v36q0 24-28 24T18 64z" fill="#ff8787" ${O}/><circle cx="36" cy="52" r="6" fill="#fff"/><circle cx="56" cy="60" r="6" fill="#fff"/>`),
 flower:sv(`<g fill="#e599f7" ${O}><circle cx="50" cy="24" r="16"/><circle cx="26" cy="42" r="16"/><circle cx="74" cy="42" r="16"/><circle cx="35" cy="70" r="16"/><circle cx="65" cy="70" r="16"/></g><circle cx="50" cy="50" r="14" fill="#ffd43b" ${O}/>`)};
const IC={home:sv(`<path d="M12 52L50 16l38 36" fill="none" stroke="#18202f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 48v38h52V48" fill="#ffd43b" ${O}/><rect x="42" y="60" width="16" height="26" fill="#7a4b00"/>`),
 say:sv('<path d="M14 38h18l24-20v64L32 62H14z" fill="#2f5bea" stroke="#18202f" stroke-width="4" stroke-linejoin="round"/><path d="M68 36q10 14 0 28M80 26q18 24 0 48" stroke="#18202f" stroke-width="7" stroke-linecap="round" fill="none"/>'),
 play:sv('<path d="M28 14L84 50 28 86z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>'),ok:sv('<path d="M16 54l24 24 46-54" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>'),
 again:sv('<path d="M82 50a32 32 0 1 1-10-23" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M78 6v26H52z" fill="#fff"/>'),
 arr:d=>sv(`<path d="M12 40h38V18l38 32-38 32V60H12z" fill="currentColor" transform="rotate(${{r:0,d:90,l:180,u:270}[d]} 50 50)"/>`),
 hand:sv(`<path d="M36 52V16a9 9 0 0 1 18 0v28q18-2 28 6 8 6 6 20l-4 16q-4 12-18 12H50q-10 0-16-8L16 66q-6-8 1-13 7-4 13 3z" fill="#fff" ${O}/>`)};
/* ракета 200×300: частини й де вони стоять [x,y,w,h] */
const RK={vohon:{b:[78,232,44,56],d:"M78 232Q76 262 100 288Q124 262 122 232z",c:"#ff922b"},kryloL:{b:[18,156,44,72],d:"M62 156L18 228H62z",c:"#ff6b6b"},kryloR:{b:[138,156,44,72],d:"M138 156L182 228H138z",c:"#ff6b6b"},
 korpus:{b:[62,92,76,140],d:"M62 92H138V232H62z",c:"#e7ecf7"},nis:{b:[62,18,76,74],d:"M62 92L100 18L138 92z",c:"#4dabf7"},vikno:{b:[78,114,44,44],d:"M100 114a22 22 0 1 0 .01 0z",c:"#99e9f2"}},ZR=Object.keys(RK);
const part=(k,f,x)=>`<path data-p="${k}" d="${RK[k].d}" fill="${f||RK[k].c}" ${O} ${x||""}/>`;
const rocket=(col,face,c)=>sv(ZR.map(k=>part(k,col&&col[k])).join("")+(face?'<rect x="84" y="126" width="32" height="20" rx="8" fill="#1f2433"/><circle cx="93" cy="134" r="3.4" fill="#66d9e8"/><circle cx="107" cy="134" r="3.4" fill="#66d9e8"/><path d="M93 140q7 4 14 0" stroke="#66d9e8" stroke-width="2.4" fill="none" stroke-linecap="round"/>':""),"0 0 200 300",c);
/* сонечко Бульбик: рот відкритий (o) або жує */
const BUG=o=>sv(`<path d="M66 40Q56 14 42 16M134 40Q144 14 158 16" ${O} fill="none"/><circle cx="42" cy="16" r="7" fill="#18202f"/><circle cx="158" cy="16" r="7" fill="#18202f"/><g ${O} fill="#18202f"><path d="M34 150l-18 12M30 176H10M166 150l18 12M170 176h20"/></g><ellipse cx="100" cy="146" rx="74" ry="56" fill="#e03131" ${O}/><path d="M100 120v82" ${O}/><g fill="#18202f"><circle cx="54" cy="150" r="11"/><circle cx="146" cy="150" r="11"/><circle cx="76" cy="178" r="9"/><circle cx="124" cy="178" r="9"/></g><circle cx="100" cy="78" r="50" fill="#2b2f3d" ${O}/><circle cx="80" cy="62" r="13" fill="#fff"/><circle cx="120" cy="62" r="13" fill="#fff"/><circle cx="82" cy="64" r="6" fill="#18202f"/><circle cx="118" cy="64" r="6" fill="#18202f"/>`+(o?'<ellipse cx="100" cy="100" rx="22" ry="17" fill="#ff8787" stroke="#fff" stroke-width="4"/>':'<path d="M80 98q20 16 40 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'),"0 0 200 210");
/* вогники: колір і форма разом, щоб розрізняла й дитина, яка плутає кольори */
const LA={A:["#ff6b6b",'<circle cx="50" cy="50" r="38" F/>',523],B:["#ffd43b","*",659],C:["#4dabf7",'<rect x="16" y="16" width="68" height="68" rx="10" F/>',784],D:["#51cf66",'<path d="M50 12L90 84H10z" F/>',392]};
const lamp=(k,off)=>{const L=LA[k],f=off?"#dfe6f5":L[0];return sv(L[1]==="*"?star(50,54,44,f):L[1].replace("F",`fill="${f}" ${O}`))};

/* ---------- голос і звуки ---------- */
const A=new Audio();let seq=0,cut=null,ins=[],AC=null;
function play(k){return new Promise(r=>{let d=0,t;const f=()=>{if(d)return;d=1;clearTimeout(t);if(cut===f)cut=null;r()};if(cut)cut();cut=f;t=setTimeout(f,14000);A.onended=A.onerror=f;A.src="zvuk/"+k+".mp3?v="+FR[k][1];
 const p=A.play();if(p)p.catch(()=>setTimeout(f,FR[k][0].length*75))})}
function say(...k){const my=++seq;return k.reduce((p,x)=>p.then(()=>{if(my!==seq)return 0;const c=$("#cap");if(c)c.textContent=FR[x][0];return play(x)}),Promise.resolve()).then(()=>my===seq)}
function hush(){seq++;if(cut)cut();try{A.pause()}catch(e){}}
function tone(L,v){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();let t=AC.currentTime;for(const[f,d]of L){const o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(v||.09,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);t+=d*.7}}catch(e){}}
const tOk=()=>tone([[659,.12],[880,.18]]),tNo=()=>tone([[300,.14],[250,.18]],.05),tWin=()=>tone([[523,.12],[659,.12],[784,.12],[1047,.3]]),yes=()=>"ye"+(1+rnd(4));
const warm=L=>L.forEach(k=>{try{fetch("zvuk/"+k+".mp3?v="+FR[k][1]).catch(()=>{})}catch(e){}});
function conf(x,y){if(RM)return;const n=$("#nal")||el("div","","",document.body);n.id="nal";for(let i=0;i<22;i++){const c=el("i","cf","",n);c.style.cssText=`left:${x}px;top:${y}px;background:${["#ffd43b","#ff6b6b","#4dabf7","#51cf66","#e599f7"][i%5]};--x:${rnd(320)-160}px;--y:${rnd(300)-190}px`;setTimeout(()=>c.remove(),1300)}}

/* ---------- рука, що показує ---------- */
let hnd=null;
function hand(t,f){unhand();if(!t||!t.isConnected)return;const h=hnd=el("div","",IC.hand,document.body);h.id="hand";const b=mid(t),a=f&&f.isConnected?mid(f):null,p=(q,s)=>`translate(${q.x-30}px,${q.y-8}px) scale(${s})`;
 if(RM||!h.animate){h.style.transform=p(b,1);setTimeout(()=>h.remove(),2600);return}
 const k=a?[{transform:p(a,1.25),opacity:0},{transform:p(a,1),opacity:1,offset:.2},{transform:p(b,1),opacity:1,offset:.75},{transform:p(b,1.25),opacity:0}]:[{transform:p(b,1.35),opacity:0},{transform:p(b,1.2),opacity:1,offset:.3},{transform:p(b,.95),opacity:1,offset:.5},{transform:p(b,1.2),opacity:1,offset:.7},{transform:p(b,1.35),opacity:0}];
 h.animate(k,{duration:a?1700:1300,iterations:2,easing:"ease-in-out"}).onfinish=()=>h.remove()}
function unhand(){if(hnd){hnd.remove();hnd=null}}
const unhint=()=>document.querySelectorAll(".hint").forEach(e=>e.classList.remove("hint"));

/* ---------- перетягування: пальцем, мишкою; дотик без руху теж приймаємо ---------- */
function drag(e,c,drop,tap){let s=null;
 e.addEventListener("pointerdown",v=>{if(!c.ok()||e._off||s)return;v.preventDefault();c.act();const M=new DOMMatrix(getComputedStyle(e).transform);s={x:v.clientX-M.e,y:v.clientY-M.f,x0:v.clientX,y0:v.clientY,m:0};try{e.setPointerCapture(v.pointerId)}catch(_){}e.classList.add("drg")});
 e.addEventListener("pointermove",v=>{if(!s)return;const x=v.clientX-s.x,y=v.clientY-s.y;if(Math.hypot(v.clientX-s.x0,v.clientY-s.y0)>10)s.m=1;if(s.m)e.style.transform=`translate(${x}px,${y}px) scale(1.08)`});
 const up=v=>{if(!s)return;const m=s.m;s=null;const p=mid(e),x=v.type==="pointercancel";
  /* після кадру: деталь не зникає з-під пальця раніше, ніж браузер отримає кінець дотику */
  setTimeout(()=>{e.classList.remove("drg");if(!c.ok()||!e.isConnected)return;if(!m){e.style.transform="";if(!x&&tap)tap();return}if(x||!drop(p)){e.style.transition="transform .3s";e.style.transform="";setTimeout(()=>e.style.transition="",320)}},30)};
 e.addEventListener("pointerup",up);e.addEventListener("pointercancel",up);e.addEventListener("click",v=>{if(v.detail===0&&c.ok()&&!e._off){c.act();tap&&tap(1)}})}
/* сітка для n великих цілей у прямокутнику */
function cells(n,x,y,w,h,max,gap){if(!n)return[];let best=null;for(let c=1;c<=n;c++){const r=Math.ceil(n/c),s=Math.min(w/c,h/r);if(!best||s>best.s+.5)best={c,r,s}}const s=Math.min(best.s-(gap||10),max),o=[],cw=Math.min(w/best.c,s*1.5),ch=Math.min(h/best.r,s*1.4),x0=x+(w-cw*best.c)/2,y0=y+(h-ch*best.r)/2;
 for(let i=0;i<n;i++){const r=Math.floor(i/best.c),inr=r===best.r-1?n-r*best.c:best.c;o.push({x:x0+(best.c-inr)*cw/2+(i%best.c)*cw+(cw-s)/2,y:y0+r*ch+(ch-s)/2,s})}return o}

/* ---------- день 1: сім справ. Кожна: n кіл, k навичка, f(c) завершується, коли коло пройдено ---------- */
const T1=[
/* 1. розбуди: точний дотик */
{k:"tap",n:3,ic:P.bat,bg:"#d3f9d8",nm:"Батарейки",w:["bat","bat2","batno","batok","n1","n2","n3","n4"],spy:1,f(c){const nb=[3,4,5][c.lv],nd=[1,3,5][c.lv]+(c.r>1?1:0),D=["ball","apple","leaf","cup","flower"],L=mix([...Array(nb).fill("bat"),...Array(nd).fill(0).map((_,i)=>D[(i+c.r)%5])]);let k=0;
  return new Promise(res=>{cells(L.length,0,0,c.W,c.H,150*c.u).forEach((q,i)=>{const b=btn("b",P[L[i]],L[i]==="bat"?"батарейка":"інше",c.a);b.dataset.k=L[i];at(b,q.x,q.y,q.s);
    b.onclick=()=>{if(!c.ok()||b._off)return;c.act();if(L[i]!=="bat"){b.classList.remove("no");void b.offsetWidth;b.classList.add("no");c.bad("batno");return}
     b._off=1;c.good();k++;b.classList.remove("hint");b.classList.add("pop");tone([[440+k*90,.16]]);const p=say("n"+k);if(k===nb)p.then(()=>res())}});
   c.tgt=()=>[[...c.a.querySelectorAll('[data-k=bat]')].find(b=>!b._off)];c.ask(c.r?"bat2":"bat")})},
 async end(c){c.px().classList.remove("spy");c.hop();await say("batok")}},
/* 2. ракета з фігур: перетягування */
{k:"drag",n:1,ic:rocket(null,0),bg:"#a5d8ff",nm:"Ракета",w:["rak","rakno",..."korpus nis vikno krylo krylo2 vohon rakok".split(" ")],f(c){const wd=c.W>c.H*1.1,bw=wd?c.W*.42:c.W,bh=wd?c.H:c.H*.62,s=Math.min(bh/296,bw/200),x0=(bw-200*s)/2,y0=(bh-300*s)/2,put={},ord=c.lv?mix(ZR):["korpus","nis","kryloL","kryloR","vikno","vohon"],show=[1,3,6][c.lv];let left=ord.slice(),kr=0;
  const bd=el("div","","",c.a);at(bd,x0,y0,200*s,300*s).style.position="absolute";const tr=at(el("div","zone","",c.a),wd?bw+6:0,wd?0:bh+4,wd?c.W-bw-6:c.W,wd?c.H:c.H-bh-4);
  const draw=()=>{bd.innerHTML=sv(ZR.map(k=>put[k]?part(k):`<path data-s="${k}" d="${RK[k].d}" fill="#fff" fill-opacity=".65" stroke="#6b7fa8" stroke-width="4" stroke-dasharray="9 8" stroke-linejoin="round"/>`).join(""),"0 0 200 300")};draw();
  const slot=k=>bd.querySelector(`[data-s=${k}]`);
  return new Promise(res=>{const tray=()=>{tr.querySelectorAll(".b").forEach(b=>b.remove());const L=left.slice(0,show),R=tr.getBoundingClientRect();cells(L.length,0,0,R.width-6,R.height-6,190*c.u,8).forEach((q,i)=>{const k=L[i],B=RK[k].b,z=Math.min(1,q.s/(Math.max(B[2],B[3])*s)),w=B[2]*s*z,h=B[3]*s*z,W=Math.max(w,64),H=Math.max(h,64),b=btn("b",`<svg viewBox="${B[0]-3} ${B[1]-3} ${B[2]+6} ${B[3]+6}" style="width:${w}px;height:${h}px;margin:auto">${part(k)}</svg>`,"деталь ракети",tr);b.dataset.p=k;b.style.display="grid";at(b,q.x+(q.s-W)/2,q.y+(q.s-H)/2,W,H);
     const same=k.startsWith("krylo")?["kryloL","kryloR"].filter(x=>!put[x]):[k];
     const set=t=>{put[t]=1;left=left.filter(x=>x!==k);if(t!==k){left=left.map(x=>x===t?k:x)}c.good();tOk();draw();tray();const v=k.startsWith("krylo")?(kr++?"krylo2":"krylo"):t,p=say(v);if(!left.length){c.hop();p.then(()=>say("rakok")).then(()=>res())}return true};
     drag(b,c,p=>{let bt=null,bd2=1e9;same.forEach(t=>{const m=mid(slot(t)),d=Math.hypot(m.x-p.x,m.y-p.y);if(d<bd2){bd2=d;bt=t}});if(bd2<Math.max(52,58*s))return set(bt);const r=bd.getBoundingClientRect();if(p.x>r.left&&p.x<r.right&&p.y>r.top&&p.y<r.bottom)c.bad("rakno");return false},key=>{if(key)set(same[0]);else hand(slot(same[0]),b)})})};
   tray();c.tgt=()=>{const b=tr.querySelector(".b");if(!b)return[];const k=b.dataset.p,t=k.startsWith("krylo")?["kryloL","kryloR"].find(x=>!put[x]):k;return[slot(t),b]};c.ask("rak")})}},
/* 3. погодуй: лічба */
{k:"num",n:3,ic:P.apple,bg:"#ffe3e3",nm:"Яблука",w:["yab","yabok","ymalo"],f(c){const N=[[1,2,3],[3,4,5],[5,6,7]][c.lv][c.r],own=c.lv===2,tot=N+(c.lv?2:1),wd=c.W>c.H*1.1,z=wd?Math.min(c.H*.7,c.W*.32):Math.min(c.H*.4,c.W*.62),bx=wd?c.W*.2-z/2:(own?c.W/2-46*c.u:c.W/2)-z/2;let eat=0;
  const bug=at(el("div","",BUG(1),c.a),Math.max(0,bx),0,z,z*1.05);bug.style.position="absolute";const ck=wd?Math.min(34,c.W*.38/N-6):Math.min(38,c.W/N-8),pl=at(el("div","","",c.a),wd?0:own?bx:0,z*1.05+4,wd?c.W*.4:own?z:c.W,ck+4);pl.style.cssText+=";position:absolute;display:flex;gap:6px;justify-content:center";
  const cnt=()=>{pl.innerHTML=own?`<b style="font:800 34px/1 Unbounded,sans-serif">${N}</b>`:Array.from({length:N},(_,i)=>`<svg viewBox="0 0 100 100" style="width:${ck}px;${i<eat?"":"opacity:.28;filter:grayscale(1)"}">${APP}</svg>`).join("")};cnt();
  const Y=wd?0:z*1.05+ck+14,X=wd?c.W*.42:0;
  return new Promise(res=>{let busy=0;const lay=()=>{c.a.querySelectorAll(".b").forEach(b=>b.remove());cells(tot,X,Y,c.W-X,c.H-Y,96*c.u,8).forEach(q=>{const b=btn("b",P.apple,"яблуко",c.a);b.dataset.k="ap";at(b,q.x,q.y,q.s);
     const go=()=>{if(b._off||busy)return true;b._off=1;c.good();eat++;const m=mid(bug),p=mid(b),t=b.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px/)||[0,0,0];b.style.transition="transform .35s,opacity .35s";b.style.transform=`translate(${+t[1]+m.x-p.x}px,${+t[2]+m.y-p.y-m.h*.03}px) scale(.3)`;b.style.opacity=0;setTimeout(()=>b.remove(),380);
       setTimeout(()=>{bug.innerHTML=BUG(0);setTimeout(()=>{if(bug.isConnected)bug.innerHTML=BUG(1)},420)},340);cnt();tone([[420+eat*50,.12]]);const v=say("n"+Math.min(8,eat));if(!own&&eat===N){busy=1;v.then(()=>say("yabok")).then(()=>res())}return true};
     drag(b,c,p=>{const m=mid(bug);return Math.hypot(m.x-p.x,m.y-p.y)<z*.62?go():false},go)})};lay();let ok=null;
   if(own){ok=btn("big",IC.ok,"готово",c.a);at(ok,wd?c.W*.4-84*c.u:c.W-86*c.u,wd?c.H-88*c.u:z*.4,80*c.u);ok.onclick=()=>{if(!c.ok()||busy)return;c.act();if(eat===N){busy=1;c.good();say("yabok").then(()=>res())}else if(eat<N)c.bad("ymalo");else{c.miss++;tNo();say("ybah","y"+N);eat=0;cnt();lay()}}}
   c.tgt=()=>own&&eat>=N?[ok]:[bug,c.a.querySelector(".b[data-k=ap]")];if(own)c.ask("y"+N,"yknop");else c.ask(...(c.r?[]:["yab"]),"y"+N)})}},
/* 4. пульт: літери, на екрані або справжній клавіатурі */
{k:"key",n:5,ic:sv(`<rect x="12" y="14" width="76" height="72" rx="16" fill="#fff" stroke="#7787ab" stroke-width="6"/><path d="M12 72q0 14 14 14h48q14 0 14-14" fill="#7787ab"/><text x="50" y="62" text-anchor="middle" font-family="Unbounded,Nunito,sans-serif" font-weight="800" font-size="46" fill="#1f2a4a">А</text>`),bg:"#d0bfff",nm:"Пульт",w:["pult","lC","lT","lA","lR","lno","pultok"],f(c){const WD="СТАРТ",V={С:"lC",Т:"lT",А:"lA",Р:"lR"},t=WD[c.r],n=[3,6,8][c.lv],L=mix([t,...mix([..."МОКИНЛУВДПЕ"].concat(c.lv?[..."СТАР"].filter(x=>x!==t):[])).slice(0,n-1)]),zs=Math.min(62*c.u,c.W/5-8,c.H*.26),x0=(c.W-5*(zs+6))/2;let done=0;
  [...WD].forEach((x,i)=>{const s=at(el("div","sl"+(i===c.r?" cur":""),i<c.r?x:i===c.r&&c.lv<2?x:"",c.a),x0+i*(zs+6),0,zs);if(i===c.r){s.id="slc";if(c.lv<2)s.classList.add("w")}});
  return new Promise(res=>{const hit=(x,b)=>{if(!c.ok()||done)return;c.act();if(x!==t){if(b){b.classList.remove("no");void b.offsetWidth;b.classList.add("no")}if(c.m>0){const s=$("#slc");s.textContent=t;s.classList.add("w")}c.bad("lno");return}done=1;c.good();tOk();const s=$("#slc");s.textContent=t;s.classList.remove("w");(c.r===4?wait(350).then(()=>{c.hop();return say("pultok")}):wait(450)).then(()=>res())};
   cells(n,0,zs+12,c.W,c.H-zs-12,118*c.u).forEach((q,i)=>{const b=btn("key",L[i],L[i],c.a);b.dataset.l=L[i];at(b,q.x,q.y,q.s);b.style.fontSize=q.s*.42+"px";b.onclick=()=>hit(L[i],b)});
   const PH={KeyC:"С",KeyN:"Т",KeyF:"А",KeyH:"Р"};c.kd=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||!e.key||e.key.length!==1||e.key===" ")return;const x=/[а-яіїєґ]/i.test(e.key)?e.key.toUpperCase():PH[e.code]||"?";hit(x,c.a.querySelector(`[data-l="${x}"]`))};
   c.tgt=()=>[c.a.querySelector(`[data-l="${t}"]`)];c.ask(...(c.r?[]:["pult"]),V[t])})}},
/* 5. стрілки: перша програма */
{k:"alg",fl:1,n:3,ic:sv(`<rect width="100" height="100" fill="#e5dbff"/><g color="#7a4fd8"><path d="M14 56h30V40l26 22-26 22V68H14z" fill="#7a4fd8"/></g>${star(74,30,20,"#ffd43b")}`),bg:"#e5dbff",nm:"Стрілки",w:["str","str2","str3","stroi","strmalo","strok"],f(c){
  const G=[["P.S","P..S","..S/P.."],["P..S","..S/.#./P..","#.S/..#/P.."],["..S/.#./P..","P#.S/...#/.#..","S#../..#./#.../P.#."]][c.lv][c.r].split("/"),R=G.length,C=G[0].length,DD={r:[1,0],u:[0,-1],l:[-1,0],d:[0,1]},cell=(x,y)=>y<0||x<0||y>=R||x>=C||G[y][x]==="#"?null:G[y][x];let p0,q0;G.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==="P")p0=[x,y];if(v==="S")q0=[x,y]}));
  const way=(x,y)=>{const Q=[[x,y,""]],seen={};while(Q.length){const[a,b,w]=Q.shift();if(a===q0[0]&&b===q0[1])return w;if(seen[a+","+b])continue;seen[a+","+b]=1;for(const d in DD){const X=a+DD[d][0],Y=b+DD[d][1];if(cell(X,Y))Q.push([X,Y,w+d])}}return""};
  const sol=way(...p0),dirs=[..."lurd"].filter(d=>c.lv===2||sol.includes(d)||c.lv===1&&"ur".includes(d)),max=sol.length+(c.lv?1:0),wd=c.W>c.H*1.1,gw=wd?c.W*.48:c.W,gs=76*c.u,sh=Math.min(56*c.u,((wd?c.W*.5:c.W)-gs-8)/max-5),ah=Math.min(80*c.u,(wd?c.W*.5:c.W)/4-8),gh=wd?c.H:c.H-gs-ah-26,z=Math.min(gw/C,gh/R,120*c.u)-5,gx=(gw-C*(z+5))/2,gy=(gh-R*(z+5))/2,pos=(x,y)=>[gx+x*(z+5),gy+y*(z+5)];
  G.forEach((r,y)=>[...r].forEach((v,x)=>{const e=at(el("div","ce"+(v==="#"?" x":v==="S"?" s":""),v==="S"?(c.r===2?rocket(null,0):sv(star(50,54,42,"#ffd43b"))):v==="#"?sv(`<path d="M14 80Q10 40 40 28Q74 14 88 52Q94 80 80 84H20z" fill="#7d8aa5" ${O}/><path d="M36 44q10-8 20-6" stroke="#fff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"/>`):"",c.a),...pos(x,y),z);if(v==="S"){e.id="ql";e.firstChild.style.cssText="width:100%;height:100%;padding:6%"}}));
  const me=at(el("div","",PX(),c.a),...pos(...p0),z);me.style.cssText+=";position:absolute;padding:4px;transition:left .38s,top .38s;z-index:3";me.firstChild.style.cssText="width:100%;height:100%";const put=(x,y)=>{const q=pos(x,y);me.style.left=q[0]+"px";me.style.top=q[1]+"px"};
  let pr=[],busy=0;const X0=wd?c.W*.5:0,W0=wd?c.W*.5:c.W,Y1=wd?Math.max(0,c.H/2-ah-18):gh+6,rowh=gs,sx=X0+(W0-(max*(sh+5)+gs+6))/2,go=at(btn("big",IC.play,"запустити",c.a),sx+max*(sh+5)+4,Y1,gs);
  return new Promise(res=>{const SL=[];for(let i=0;i<max;i++){const s=at(btn("st","","крок "+(i+1),c.a),sx+i*(sh+5),Y1+(rowh-sh)/2,sh);s.onclick=()=>{if(busy||!c.ok()||pr[i]==null)return;c.act();pr.splice(i,1);sh2()};SL.push(s)}
   const sh2=()=>{SL.forEach((s,i)=>{s.className="st"+(pr[i]?" f":"");s.innerHTML=pr[i]?IC.arr(pr[i]):""});go.disabled=!pr.length};sh2();
   const ax=X0+(W0-dirs.length*(ah+8))/2;dirs.forEach((d,i)=>{const b=at(btn("cm",IC.arr(d),{l:"ліворуч",u:"вгору",r:"праворуч",d:"вниз"}[d],c.a),ax+i*(ah+8),Y1+rowh+10,ah);b.dataset.d=d;b.onclick=()=>{if(busy||!c.ok())return;c.act();if(pr.length>=max){SL[max-1].classList.add("no");return}pr.push(d);tone([[{l:392,u:659,r:523,d:330}[d],.12]]);sh2()}});
   const aft=()=>{let[x,y]=p0;for(const d of pr){x+=DD[d][0];y+=DD[d][1];if(!cell(x,y))return null}return[x,y]};
   c.sol=()=>sol;c.tgt=()=>{const a=aft();if(!a)return[SL[pr.length-1]];const w=way(...a);return w?[c.a.querySelector(`[data-d=${w[0]}]`)]:[go]};
   go.onclick=async()=>{if(busy||!c.ok()||!pr.length)return;c.act();hush();busy=1;go.disabled=true;let[x,y]=p0;
    for(let i=0;i<pr.length;i++){SL[i].classList.add("run");const X=x+DD[pr[i]][0],Y=y+DD[pr[i]][1],ok=cell(X,Y);tone([[ok?523+i*40:180,.14]]);if(!ok){const a=pos(x,y);me.style.left=a[0]+DD[pr[i]][0]*z*.3+"px";me.style.top=a[1]+DD[pr[i]][1]*z*.3+"px";await wait(380);if(!c.ok())return;put(...p0);pr=pr.slice(0,i);sh2();busy=0;c.bad("stroi");return}
     x=X;y=Y;put(x,y);await wait(480);if(!c.ok())return;SL[i].classList.remove("run");if(x===q0[0]&&y===q0[1]){c.good();c.hop();tWin();const m=mid($("#ql"));conf(m.x,m.y);await say("strok");res();return}}
    await wait(200);if(!c.ok())return;put(...p0);busy=0;sh2();c.bad("strmalo")};
   c.ask(["str","str2","str3"][c.r])})}},
/* 6. вогники: закономірність */
{k:"pat",fl:1,n:3,ic:sv(`<rect width="100" height="100" fill="#2b3f94"/><path d="M4 34Q50 74 96 34" stroke="#fff" stroke-width="5" fill="none"/><circle cx="24" cy="54" r="13" fill="#ff6b6b"/>${star(50,64,17,"#ffd43b","")}<circle cx="76" cy="54" r="13" fill="#ff6b6b"/>`),bg:"#2b3f94",nm:"Вогники",w:["voh","voh2","voh3","vohno","vohok"],f(c){const[Q,g]=[[["ABABAB",5],["CDCDCD",5],["ABABAB",2]],[["ABCABCA",6],["AABAAB",5],["ABCABCA",3]],[["AABBAAB",6],["ABACABAC",7],["ABBABBA",3]]][c.lv][c.r],M=mix([..."ABCD"]),m=k=>M["ABCD".indexOf(k)],sq=[...Q].map(m),uq=[...new Set(sq)],op=mix(uq.length<3&&c.lv||uq.length<2?[...uq,M.find(x=>!uq.includes(x))]:uq),n=sq.length,wd=c.W>c.H*1.1,z=Math.min(c.W/n-6,c.H*(wd?.36:.26),84*c.u),top=c.H*(wd?.08:.1),dip=Math.min(46,c.H*.1),px=i=>(i+.5)*c.W/n,py=i=>top+dip*(1-Math.pow(2*(i+.5)/n-1,2))-2;
  const bx=el("div","",sv(`<path d="M0 ${top}Q${c.W/2} ${top+dip*2} ${c.W} ${top}" stroke="#46558a" stroke-width="6" fill="none"/>`,`0 0 ${c.W} ${c.H}`),c.a);bx.style.cssText="position:absolute;inset:0;pointer-events:none";
  const LL=sq.map((k,i)=>{const e=at(el("div","",i===g?sv('<circle cx="50" cy="50" r="42" fill="#fff" stroke="#18202f" stroke-width="5" stroke-dasharray="12 9"/><text x="50" y="68" text-anchor="middle" font-size="52" font-weight="800" fill="#46558a">?</text>'):lamp(k),c.a),px(i)-z/2,py(i),z);e.style.position="absolute";return e});let done=0;
  return new Promise(res=>{cells(op.length,0,py(0)+dip+z+10,c.W,c.H-py(0)-dip-z-10,130*c.u,14).forEach((q,i)=>{const b=btn("b",lamp(op[i]),"вогник",c.a);at(b,q.x,q.y,q.s);b.dataset.o=op[i]===sq[g]?1:0;
    b.onclick=async()=>{if(!c.ok()||done)return;c.act();if(op[i]!==sq[g]){b.classList.remove("no");void b.offsetWidth;b.classList.add("no");c.bad("vohno");return}done=1;c.good();const A1=mid(LL[g]),B1=mid(b);b.style.transition="transform .45s";b.style.transform=`translate(${A1.x-B1.x}px,${A1.y-B1.y}px) scale(${z/q.s})`;await wait(460);if(!c.ok())return;LL[g].innerHTML=lamp(sq[g]);b.style.visibility="hidden";c.hop();
     hush();for(let j=0;j<n;j++){LL[j].style.transform="scale(1.25)";tone([[LA[sq[j]][2],.24]]);await wait(230);LL[j].style.transform="";if(!c.ok())return}await say("vohok");res()}});
   c.tgt=()=>[c.a.querySelector('[data-o="1"]')];c.ask(["voh","voh2","voh3"][c.r])})}},
/* 7. фарби: власна ракета */
{k:"art",n:1,ic:sv(`<path d="M50 10C20 10 6 34 8 54c2 24 22 36 40 36 12 0 8-12 6-18-2-8 6-12 16-10 16 2 24-8 22-22C90 20 72 10 50 10z" fill="#ffe8cc" ${O}/><circle cx="32" cy="36" r="8" fill="#fa5252"/><circle cx="54" cy="28" r="8" fill="#ffd43b"/><circle cx="74" cy="42" r="8" fill="#4dabf7"/><circle cx="26" cy="58" r="8" fill="#51cf66"/>`),bg:"#fff3bf",nm:"Фарби",w:["farb","farbok"],f(c){const CO=["#fa5252","#ff922b","#ffd43b","#51cf66","#4dabf7","#7048e8","#f783ac","#a5672f"],wd=c.W>c.H*1.1,cw=wd?Math.min(86*c.u,c.H/4-8):Math.min(78*c.u,c.W/4-10),ph=wd?c.H:2*(cw+8),pw=wd?2*(cw+10):4*(cw+10),rh=wd?c.H:c.H-ph-8,rw=wd?c.W-pw-10:c.W,s=Math.min(rh/300,rw/200),col={...(c.keep||{})};c.keep=col;let cl=CO[0];
  const bd=at(el("div","",sv(`<rect width="200" height="300" fill="none"/>`+ZR.map(k=>part(k,col[k]||"#fff",`tabindex="0" role="button" aria-label="частина ракети" style="cursor:pointer"`)).join(""),"0 0 200 300"),c.a),(rw-200*s)/2,0,200*s,300*s);bd.style.position="absolute";const ok=at(btn("big",IC.ok,"готово",c.a),rw-84*c.u,4,80*c.u);ok.hidden=Object.keys(col).length<3;let told=!ok.hidden;
  return new Promise(res=>{const pt=e=>{if(!c.ok()||c.fin)return;const k=e.dataset.p;c.act();c.good();col[k]=cl;e.setAttribute("fill",cl);tone([[440+ZR.indexOf(k)*70,.14]]);if(Object.keys(col).length>=3){ok.hidden=false;if(!told&&Object.keys(col).length>=5){told=1;say("farbok")}}};
   bd.querySelectorAll("[data-p]").forEach(e=>{e.addEventListener("click",()=>pt(e));e.addEventListener("keydown",v=>{if(v.key==="Enter"||v.key===" ")pt(e)})});
   CO.forEach((x,i)=>{const b=btn("col","","колір "+(i+1),c.a);b.style.background=x;b.dataset.c=x;b.setAttribute("aria-pressed",x===cl);const cc=wd?2:4;at(b,(wd?rw+10:(c.W-pw)/2)+(i%cc)*(cw+10)+5,(wd?(c.H-4*(cw+8))/2:rh+8)+Math.floor(i/cc)*(cw+8),cw);b.onclick=()=>{if(!c.ok())return;c.act();cl=x;tone([[330+i*40,.1]]);c.a.querySelectorAll(".col").forEach(y=>y.setAttribute("aria-pressed",y===b))}});
   ok.onclick=()=>{if(!c.ok()||c.fin)return;c.fin=1;S.col=col;save();tWin();res()};
   c.tgt=()=>{const e=[...bd.querySelectorAll("[data-p]")].find(x=>!col[x.dataset.p]);return e?[e]:[ok]};c.ask("farb")})}}];

/* ---------- одна справа ---------- */
let RUN=0,C=null,again=null,idT=0,DAY=null,T=null;
async function open(i){const my=++RUN,t=T[i];hush();unhand();map.hidden=true;$("#dor").hidden=true;task.hidden=false;
 task.innerHTML=`<div class="low" id="lw"><div class="hd"><button class="kn" type="button" id="tH" aria-label="На стежку">${IC.home}</button><div class="dots" id="dt"></div><button class="kn" type="button" id="tS" aria-label="Повторити завдання">${IC.say}</button></div><div class="tk">${PX(t.spy?"spy":"")}<p id="cap" aria-live="polite"></p></div></div><div id="ar"></div>`;
 $("#tH").onclick=()=>show();$("#tS").onclick=()=>{if(C&&C.ok()){C.act();say(...ins)}};warm(t.w);
 const dots=k=>$("#dt").innerHTML=t.n>1?Array.from({length:t.n},(_,j)=>`<i class="${j<k?"on":""}"></i>`).join(""):"";let keep=null;
 for(let r=0;r<t.n;r++){dots(r);const a=$("#ar");a.innerHTML="";unhint();/* дотик, зроблений ще для минулого кола, не зараховуємо в новому */a.style.pointerEvents="none";setTimeout(()=>a.style.pointerEvents="",280);
  const c=C={a,r,u:Math.max(1,Math.min(1.8,Math.min(a.clientWidth,a.clientHeight)/430)),lv:S.lv[t.k]==null?1:S.lv[t.k],W:a.clientWidth,H:a.clientHeight,miss:0,m:0,h:0,dead:0,keep,tgt:()=>[],ok:()=>my===RUN&&!c.dead,px:()=>task.querySelector(".tk .px"),
   hop(x){const p=c.px();p.classList.remove("hop","wave");void p.getBoundingClientRect();p.classList.add(x||"hop")},
   act(){c.did=1;c.h=0;unhand();c.idle()},good(){c.m=0;unhint();unhand()},
   point(){const q=c.tgt();q.forEach(e=>e&&e.classList.add("hint"));setTimeout(unhint,3200)},
   bad(k){c.miss++;c.m++;tNo();if(c.m===1)say(k||"maizhe");else if(c.m===2){say(k||"maizhe");c.point()}else say("pokazhu").then(o=>{if(o&&c.ok()){const q=c.tgt();hand(q[0],q[1])}});c.idle()},
   idle(){clearTimeout(idT);idT=setTimeout(()=>{if(!c.ok()||document.hidden)return;c.h++;c.hop("wave");if(c.h>4)return;if(c.h%2)say(...ins).then(o=>{if(o&&c.ok())c.point()});else{const q=c.tgt();hand(q[0],q[1])}c.idle()},11000)},
   ask(...k){ins=k;c.idle();return say(...k).then(o=>{/* де треба подумати (літера, вогник, th:1), рука одразу не підказує */if(o&&c.ok()&&!c.did&&!c.r&&!(c.lv&&(t.th||/key|pat/.test(t.k)))){const q=c.tgt();hand(q[0],q[1])}})}};
  const rs=new Promise(q=>again=()=>q("rs")),o=await Promise.race([t.f(c),rs]);if(my!==RUN)return;c.kd=null;if(o==="rs"){c.dead=1;keep=c.keep;r--;continue}
  clearTimeout(idT);unhand();
  if(t.k!=="art")S.lv[t.k]=Math.max(0,Math.min(2,c.lv+(c.miss===0?1:c.miss>1?-1:0)));save();dots(r+1);
  if(r<t.n-1){if(t.k!=="key"){c.hop();tWin();await say(yes())}if(my!==RUN)return}
  else if(t.end){c.a.innerHTML="";tWin();conf(innerWidth/2,innerHeight/2);await t.end(c);if(my!==RUN)return}
  else{tWin();conf(innerWidth/2,innerHeight/2);await wait(500);if(my!==RUN)return}}
 C=null;const nw=i>=S.n;if(nw)S.n=i+1;if(nw&&i===6){if(!S.dn.includes(S.d))S.dn.push(S.d);S.t=today()}save();if(i===6)await DAY.fin(my);if(my===RUN)show(nw?i:null)}

/* ---------- політ і наліпка в рюкзак ---------- */
const run=my=>()=>my===RUN;
function png(svg,w,h){return new Promise((res,rej)=>{const s=svg.replace(/^<svg /,`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `),im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);res(c)};im.onerror=rej;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)})}
/* річ у «Мій рюкзак»: обіцянка 1, якщо справді поклали */
const reward=(name,img)=>Promise.resolve(img).then(c=>window.SKR?SKR.put({kind:"item",name,from:"stezhka",img:c}):Promise.reject()).then(()=>1,()=>0);
/* прощання: лише справжня новина про рюкзак, куди підемо далі, і «на сьогодні все» */
async function bye(ok,rw,kr,kz){if(ok()&&await rw)await say(kr);if(ok()&&kz)await say(kz);if(ok()&&S.d<4)await say("finb")}
async function fly(my){const sv0=reward("Ракета Піксика",png(rocket(S.col,1),400,600));
 const f=el("div","fb","",document.body),W=innerWidth,H=innerHeight,z=Math.min(W*.42,H*.36);f.innerHTML=sv(Array.from({length:44},(_,i)=>`<circle cx="${rnd(1000)}" cy="${rnd(1000)}" r="${2+i%4}" fill="#fff" opacity="${.4+i%5/8}"/>`).join("")+star(180,160,34,"#ffd43b","")+star(820,240,26,"#ffd43b","")+star(700,90,18,"#fff3bf",""),"0 0 1000 1000").replace("<svg","<svg preserveAspectRatio='xMidYMid slice' style='inset:0;width:100%;height:100%'");
 const r=el("div","rk",rocket(S.col,1),f),y0=H-z*1.5-20;r.style.cssText=`width:${z}px;left:${(W-z)/2}px;top:${y0}px`;const fin=()=>f.remove(),ok=run(my);
 await say("pusk");if(!ok())return fin();tone([[110,.9],[90,.9]],.14);
 if(r.animate&&!RM)await r.animate([{transform:"none"},{transform:"translateY(8px)",offset:.1},{transform:`translateY(${-y0-z*1.7}px)`}],{duration:2300,easing:"cubic-bezier(.6,0,.9,.5)"}).finished.catch(()=>{});if(!ok())return fin();
 r.style.top=(H-z*1.5)*.32+"px";if(r.animate&&!RM)r.animate([{transform:"scale(.2) rotate(-25deg)",opacity:0},{transform:"none",opacity:1}],{duration:700,easing:"cubic-bezier(.3,1.5,.5,1)"});
 const p=el("div","",PX("wave"),f);p.style.cssText=`position:absolute;bottom:8px;left:50%;width:${Math.min(110,H*.18)}px;transform:translateX(-50%)`;tWin();conf(W/2,H/2);
 await say("fin");await bye(ok,sv0,"finr","zav2");fin()}

/* ---------- дні ---------- */
const VER=2,today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()},DN=[{nm:"Летимо до зірок",hi:"hi",T:T1,fin:fly,goal:()=>rocket(S.n>6?S.col:null,S.n>6),gh:1.5,bg:bg1},,,,],HI=["hi","hi2","hi3","hi4","hi5"],
 DI=[rocket(null,0),sv(`<path d="M42 50L10 24q8 26 0 52z" fill="#e8590c" ${O}/><ellipse cx="60" cy="50" rx="34" ry="25" fill="#ff922b" ${O}/><circle cx="76" cy="44" r="5" fill="#18202f"/><path d="M52 36q-6 14 0 28" stroke="#fff" stroke-width="6" fill="none"/>`),sv(`<path d="M42 78h16v16H42z" fill="#7a4b00" ${O}/><path d="M50 6L74 38H64L88 74H12L36 38H26z" fill="#2f9e44" ${O}/>`),
  sv(`<path d="M36 76V22L80 12V66" fill="none" stroke="#7048e8" stroke-width="10" stroke-linejoin="round"/><ellipse cx="25" cy="78" rx="15" ry="12" fill="#7048e8"/><ellipse cx="69" cy="68" rx="15" ry="12" fill="#7048e8"/>`),sv(`<path d="M16 54h68v34H16z" fill="#ffc9c9" ${O}/><path d="M12 48h76v12q-9 12-19 0-9 14-19 0-10 14-19 0-9 12-19 0z" fill="#fff" ${O}/><path d="M50 46V28" stroke="#4dabf7" stroke-width="9"/><path d="M50 6q10 10 5 17-5 5-10 0-5-7 5-17z" fill="#ffd43b" ${O}/>`)];
const js=u=>new Promise((res,rej)=>{const e=el("script");e.src=u;e.onload=res;e.onerror=()=>{e.remove();rej()};document.head.appendChild(e)});
let U=null;const need=async i=>{if(DN[i])return DN[i];if(!U.M){if(!window.STZH.mal)await js("mal.js?v="+VER);window.STZH.mal(U)}if(!window.STZH["den"+(i+1)])await js(`den${i+1}.js?v=${VER}`);return DN[i]=window.STZH["den"+(i+1)](U)};
const cur=()=>[0,1,2,3,4].find(i=>!S.dn.includes(i)),opened=i=>!!(S.all||S.dn.includes(i)||i===cur()&&(!i||S.t!==today()));
/* перейти на день: пройдений відкривається весь, непройдений — з того місця, де спинилися */
function pick(i){const k=i===S.d?S.n:S.p[i]||0;if(i!==S.d)S.p[S.d]=S.n%7;S.d=i;S.n=S.dn.includes(i)?7:k;save()}
async function day(){DAY=await need(S.d).catch(()=>{if(S.d){S.d=0;S.n=S.dn.includes(0)?7:0}return DN[0]});T=DAY.T}
function bg1(W,H,ls){let st="";for(let i=0;i<34;i++)st+=`<circle cx="${(i*137.5)%W}" cy="${(i*61.8)%(H*.42)}" r="${1.2+i%3}" fill="#fff" opacity="${.45+i%4*.15}"/>`;
 const hl=ls?H*.8:H*.72;return`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16225a"/><stop offset=".3" stop-color="#3a55b8"/><stop offset=".55" stop-color="#8fbcff"/><stop offset=".78" stop-color="#ffe9c7"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/>${st}<circle cx="${W*(ls?.5:.12)}" cy="${H*.09}" r="${Math.min(W,H)*.055}" fill="#fff3bf"/>
 <g fill="#fff" opacity=".85"><path d="M${W*.02} ${H*.56}q${W*.03}-${H*.04} ${W*.09}-${H*.02}q${W*.05}-${H*.04} ${W*.1} ${H*.02}z"/><path d="M${W*.78} ${H*.47}q${W*.03}-${H*.04} ${W*.09}-${H*.02}q${W*.05}-${H*.03} ${W*.1} ${H*.02}z"/></g>
 <path d="M0 ${hl}Q${W*.3} ${hl-H*.06} ${W*.6} ${hl+H*.02}T${W} ${hl-H*.01}V${H}H0z" fill="#8ce99a"/><path d="M0 ${hl+H*.1}Q${W*.4} ${hl+H*.03} ${W} ${hl+H*.11}V${H}H0z" fill="#51cf66"/>`}

/* ---------- стежка ---------- */
/* дні чергують бік, з якого починається стежка */
const PT0=[[.3,.845],[.77,.785],[.36,.68],[.74,.575],[.3,.475],[.7,.365],[.3,.255]],LS=[[.08,.62],[.205,.36],[.33,.66],[.455,.38],[.58,.66],[.7,.36],[.815,.6]];
function show(from){RUN++;C=null;again=null;clearTimeout(idT);hush();unhand();task.hidden=true;task.innerHTML="";map.hidden=false;$("#dor").hidden=false;
 const W=innerWidth,H=innerHeight,ls=W>H*1.05,L=ls?LS:PT0,d=Math.max(64,Math.min(ls?W*.105:W*.24,ls?H*.25:H*.125,ls?150:130)),X=i=>L[i][0]*W,Y=i=>L[i][1]*H,rx=ls?W*.93:W*.74,ry=ls?H*.42:H*.2,rz=ls?Math.min(W*.1,H*.34):Math.min(W*.25,H*.14),pts=[...L.map((_,i)=>[X(i),Y(i)]),[rx,ry]];
 let pa="M"+pts[0];for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i];pa+=ls?`C${(a+x)/2} ${b} ${(a+x)/2} ${y} ${x} ${y}`:`C${a} ${(b+y)/2} ${x} ${(b+y)/2} ${x} ${y}`}
 map.innerHTML=`<svg class="sc" viewBox="0 0 ${W} ${H}" aria-hidden="true">${DAY.bg(W,H,ls)}
 <path d="${pa}" fill="none" stroke="#0b133a" stroke-opacity=".25" stroke-width="${d*.3+8}" stroke-linecap="round"/><path d="${pa}" fill="none" stroke="#fff3d6" stroke-width="${d*.3}" stroke-linecap="round"/><path d="${pa}" fill="none" stroke="#f59f00" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/></svg>`;
 map.style.setProperty("--d",d+"px");
 const gh=DAY.gh||1,rk=at(el("div","",DAY.goal(),map),rx-rz/2,ry-rz*(gh-.18),rz,rz*gh);rk.style.position="absolute";if(S.n<2)rk.style.opacity=.45;
 T.forEach((t,i)=>{const o=i<S.n?"ok":i===S.n?"on":S.all?"":"z",b=btn("nd "+o,t.ic+(i<S.n?`<i>${sv(star(50,54,44,"#ffd43b"))}</i>`:""),(i+1)+". "+t.nm+(o==="ok"?", зроблено":o==="z"?", ще закрито":""),map);b.dataset.i=i;b.style.left=X(i)+"px";b.style.top=Y(i)+"px";b.style.background=t.bg;b.firstChild.style.cssText="padding:"+(t.fl?0:12)+"%;border-radius:50%";
  b.onclick=()=>{if(o==="z"){tNo();say("spershu");const n=map.querySelector(".nd.on");if(n)hand(n);return}open(i)}});
 const pk=el("div","",PX(),map);pk.id="pk";const side=i=>i>6?[rx-(ls?rz*.2:rz*1.05),ry+(ls?rz*1.2:rz*.1)]:ls?[X(i),Y(i)-d*.5]:[X(i)+(L[i][0]<.5?1:-1)*d*.98,Y(i)+d*.42],go=i=>{const q=side(i);pk.style.left=q[0]+"px";pk.style.top=q[1]+"px"};
 const nx=S.n>6?7:S.n;go(from!=null?from:nx);if(from!=null){tWin();setTimeout(()=>go(nx),500);if(nx<7)say("dali").then(o=>{const n=map.querySelector(".nd.on");if(o&&n&&!map.hidden)hand(n)})}
 if(S.n>6){const z=btn("",IC.again,"Почати спочатку",map);z.id="zn";z.onclick=()=>{S.n=0;save();show();say("dali")}}}
function gate(){$("#go")&&$("#go").remove();const g=el("div","",`${PX()}<b>Стежка Піксика</b>`,map);g.id="go";const go=k=>{g.remove();tone([[523,.1],[784,.16]]);say(k).then(o=>{const n=map.querySelector(".nd.on");if(o&&n&&!map.hidden)hand(n)})},pl=btn("pl",IC.play,"Почати",g);pl.onclick=()=>go(S.n>6?"shche":S.n?"dali":HI[S.d]);
 const dd=el("div","dd5","",g);DI.forEach((x,i)=>{const o=opened(i),dn=S.dn.includes(i),b=btn("d5"+(i===S.d?" on":"")+(o?"":" z"),x+(dn?`<i>${sv(star(50,54,44,"#ffd43b"))}</i>`:o?"":`<i>${sv(`<path d="M32 46V32a18 18 0 0 1 36 0v14" fill="none" stroke="#fff" stroke-width="11"/><rect x="20" y="44" width="60" height="46" rx="10" fill="#adb8cc" ${O}/>`)}</i>`),`День ${i+1}`+(dn?", пройдено":o?"":", ще закрито"),dd);b.dataset.den=i+1;
  b.onclick=async()=>{if(!o){tNo();b.classList.remove("no");void b.offsetWidth;b.classList.add("no");say(S.dn.includes(i-1)?"zavtra":"spershud");return}pick(i);await day();show();gate();$("#go .pl").click()}})}
/* що показати, коли сторінку відкрили: недороблене, інакше новий день, якщо він уже відкрився */
async function boot(){const q=+(location.search+location.hash).match(/[?&#]den=([1-5])/)?.[1];if(q)pick(q-1);else if(S.n>6||!S.n){const k=cur();if(k!=null&&k!==S.d&&opened(k))pick(k)}await day();show();gate()}

/* ---------- дорослим, розмір, клавіші ---------- */
const dl=$("#dlg");$("#dor").onclick=()=>{hush();dl.showModal()};$("#dOk").onclick=()=>dl.close();$("#dVse").onclick=()=>{S.all=1;save();dl.close();show();gate()};$("#dZn").onclick=async()=>{Object.assign(S,{n:0,d:0,p:[],dn:[],t:"",lv:{},col:{},all:0});save();dl.close();await day();show();gate()};document.querySelectorAll("[data-day]").forEach(b=>b.onclick=async()=>{dl.close();pick(b.dataset.day-1);await day();show();gate()});
$("#dErr").onclick=()=>{dl.close();const g=()=>UFB.open("adult");if(window.UFB)return g();const s=document.createElement("script");s.src="/site/feedback.js";s.onload=g;document.head.appendChild(s)};
let w0=innerWidth,h0=innerHeight,rt=0;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth===w0&&Math.abs(innerHeight-h0)<80)return;w0=innerWidth;h0=innerHeight;if(!DAY)return;if(!map.hidden){const g=$("#go");show();if(g)gate()}else if(again&&!$(".fb"))again()},250)});
addEventListener("keydown",e=>{if(dl.open)return;if(e.key==="Escape"&&!task.hidden)show();else if(C&&C.kd&&C.ok())C.kd(e)});
document.addEventListener("visibilitychange",()=>{if(document.hidden)hush();else if(C&&C.ok())C.idle()});document.addEventListener("contextmenu",e=>{if(!dl.open)e.preventDefault()});
warm(["hi","dali","spershu","ye1","ye2","ye3","ye4","maizhe","pokazhu"]);
U={$,S,save,rnd,mix,wait,el,at,mid,btn,O,sv,PX,star,APP,P,IC,BUG,LA,lamp,rocket,say,hush,tone,tOk,tNo,tWin,yes,conf,hand,drag,cells,png,reward,bye,run,RM,ctx:()=>AC,wob:b=>{b.classList.remove("no");void b.offsetWidth;b.classList.add("no")},stage(h){const f=el("div","fb",h||"",document.body);return f}};
window.STZH={S,U,open,pick,need,get c(){return C},get day(){return DAY}};boot();
})();
