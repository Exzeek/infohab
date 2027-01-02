/* ⏱ «На час» у Рибалці: друк на швидкість 1, 3 і 5 хвилин, обіграний у самому озері.
   1 хв «Зграя»: слово без помилки — рибка в садку, помилка — рибка втекла; кілька чистих слів поспіль кличуть золоту.
   3 хв «Шторм»: учень тягне човни до пристані, човен пливе рівно стільки, скільки надруковано; помилка змиває рибу за борт.
   5 хв «Турнір»: речення — велика риба, третя помилка її зриває; два прапори показують улов учня й суперника.
   Суперник — власний попередній заїзд (той самий клас, час і спосіб друку: клавіатура окремо, телефон окремо), першого разу — Біт.
   Годинник іде з першої літери й стоїть, поки гру закрито чи клавіатура телефона схована.
   На оцінку, залік і Пульт не впливає: сюди не входить жоден виклик GL. Результати — localStorage «ryb-chas» у цьому браузері. */
import * as THREE from "three";
import { SLOVA } from "./rybalka_slova.js";

const NAME={1:["🐟","Зграя","слова"],3:["⛈️","Шторм","короткі фрази"],5:["🏆","Турнір","речення"]}, BIT={2:15,3:25,4:40,5:55,6:70}, N_TL=30;
export const plur=(n,a,b,c)=>{ const x=Math.abs(n)%100, y=x%10; return x>10&&x<20?c:y===1?a:y>1&&y<5?b:c; };
const num=v=>String(Math.round(v*10)/10).replace(".",","), mmss=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"), rnd=(a,b)=>a+Math.random()*(b-a), lerp=(a,b,k)=>a+(b-a)*k;

export function chas(A){ /* A — частини гри, які потрібні заїзду (див. кінець rybalka.js) */
const {scene,camera,FISH,ls,ui,SFX,$}=A, calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
let R=null, WARM=false;
const store=()=>{ const o=ls.get("ryb-chas",null)||{}; o.runs=Array.isArray(o.runs)?o.runs:[]; o.tl=o.tl||{}; return o; };
const runsOf=(d,k,dev)=>store().runs.filter(r=>r.d===d&&r.k===k&&r.dev===dev);
const devNow=()=>store().dev||(matchMedia("(pointer:coarse)").matches?"t":"k");
const last=(d,k,dev)=>runsOf(d,k,dev||devNow()).pop()||null;

/* ================== ТЕКСТИ ================== */
function deck(d,k){ let q=[], prev=""; return ()=>{ if(!q.length){ q=SLOVA[k][d].slice(); for(let i=q.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [q[i],q[j]]=[q[j],q[i]]; } if(q[q.length-1]===prev) q.reverse(); } return prev=q.pop(); }; }

/* ================== РІЧ НА ОЗЕРІ ================== */
const G=new THREE.Group(); G.visible=false; scene.add(G);
const std=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o||{}));
const P={}; /* що вже збудовано: збираємо раз і лише коли треба */
const portrait=()=>camera.aspect<1;
/* плавучий садок праворуч: сюди летить улов */
function keepnet(){ if(P.net) return P.net; const g=new THREE.Group(); const fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,12,8),std("#ffffff",{roughness:.45}),12), m=new THREE.Matrix4();
 for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; m.makeTranslation(Math.cos(a)*.95,.05,Math.sin(a)*.95); fl.setMatrixAt(i,m); fl.setColorAt(i,new THREE.Color(i%2?"#ffffff":"#f03e3e")); } g.add(fl);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.95,.05,8,40),std("#e8a04c")); rim.rotation.x=Math.PI/2; g.add(rim);
 const net=new THREE.Mesh(new THREE.CylinderGeometry(.93,.7,.5,24,4,true),new THREE.MeshBasicMaterial({color:"#dff6ff",wireframe:true,transparent:true,opacity:.35})); net.position.y=-.2; g.add(net); G.add(g); return P.net=g; }
/* човен: корпус, лава, щогла з ліхтарем, три рибини */
function hull(c,c2){ const s=new THREE.Shape(); s.moveTo(-1.15,-.42); s.quadraticCurveTo(-1.28,0,-1.15,.42); s.quadraticCurveTo(.5,.62,1.5,0); s.quadraticCurveTo(.5,-.62,-1.15,-.42);
 const mk=(k,d,y,col)=>{ const e=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:10}); e.rotateX(-Math.PI/2); e.scale(k,1,k); const p=e.attributes.position; for(let i=0;i<p.count;i++){ const q=.62+.38*Math.min(1,Math.max(0,p.getY(i)/d)); p.setX(i,p.getX(i)*q); p.setZ(i,p.getZ(i)*q); } e.computeVertexNormals(); const m=new THREE.Mesh(e,std(col)); m.position.y=y; return m; };
 const g=new THREE.Group(); g.add(mk(1,.5,-.12,c),mk(1.05,.1,.36,c2),mk(.9,.06,.41,"#8a5a33")); return g; }
function boatOf(){ const C=["#e03131","#1971c2","#2f9e44","#f08c00"][(P.bn=(P.bn||0)+1)%4]; const b=new THREE.Group(); const h=hull(C,"#fff4e0"); b.add(h);
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,1.5,8),std("#6b4423")); mast.position.set(-.55,1.15,0); b.add(mast);
 const sail=new THREE.Mesh(new THREE.ShapeGeometry((()=>{ const s=new THREE.Shape(); s.moveTo(0,0); s.lineTo(0,.95); s.quadraticCurveTo(.5,.5,.85,.05); s.closePath(); return s; })()),std("#fff8e7",{side:THREE.DoubleSide,emissive:"#8a7f6a",emissiveIntensity:.8})); sail.position.set(-.5,.85,0); b.add(sail);
 const lamp=new THREE.Mesh(new THREE.SphereGeometry(.11,12,10),new THREE.MeshBasicMaterial({color:"#ffd43b"})); lamp.position.set(-.55,1.95,0); b.add(lamp);
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:"#ffd98a",transparent:true,opacity:.75,depthWrite:false,fog:false})); glow.scale.setScalar(1.5); glow.position.copy(lamp.position); b.add(glow);
 const fish=[0,1,2].map(i=>{ const f=twin(FISH[[0,2,1][i]]); f.scale.setScalar(.48); f.position.set(.62-i*.36,.62,i===1?.12:-.1); f.rotation.set(.5,.5+i*.5,.12); b.add(f); return f; });
 b.userData={fish,bow:new THREE.Vector3(1.4,.45,0)}; G.add(b); return b; }
function glowTex(){ if(P.gt) return P.gt; const c=document.createElement("canvas"); c.width=c.height=64; const g=c.getContext("2d"), r=g.createRadialGradient(32,32,2,32,32,32); r.addColorStop(0,"#fff"); r.addColorStop(.3,"rgba(255,255,255,.5)"); r.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=r; g.fillRect(0,0,64,64); return P.gt=new THREE.CanvasTexture(c); }
/* щогли з прапорами: висота прапора — кілограми */
function flag(label,c){ const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,.3,16),std(c)); g.add(b); const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,3.6,8),std("#f8f9fa",{roughness:.4})); pole.position.y=1.8; g.add(pole);
 const k=document.createElement("canvas"); k.width=256; k.height=128; const t=new THREE.CanvasTexture(k); t.colorSpace=THREE.SRGBColorSpace; const geo=new THREE.PlaneGeometry(1.3,.65,10,1); geo.translate(.67,0,0);
 const f=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide,fog:false})); f.position.y=.6; g.add(f); g.userData={f,y:.6,base:geo.attributes.position.array.slice(),set(txt){ if(g.userData.txt===txt) return; g.userData.txt=txt; const x=k.getContext("2d"); x.fillStyle=c; x.fillRect(0,0,256,128); x.fillStyle="#fff"; x.textAlign="center"; x.font="800 "+(label.length>6?38:50)+"px Nunito, sans-serif"; x.fillText(label,128,50); x.font="800 44px Nunito, sans-serif"; x.fillText(txt,128,104); t.needsUpdate=true; }}; G.add(g); return g; }
/* дощ */
function rain(){ if(P.rain) return P.rain; const n=calm?70:280, a=new Float32Array(n*6); for(let i=0;i<n;i++){ a[i*6]=rnd(-9,9); a[i*6+1]=rnd(0,9); a[i*6+2]=rnd(-14,4); } const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.BufferAttribute(a,3));
 const m=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:"#dbeafe",transparent:true,opacity:0,fog:false})); m.frustumCulled=false; G.add(m); return P.rain=m; }

/* ---- погода: 0 — ясний ранок, 1 — шторм ---- */
const ENV=A.env, E0={top:ENV.top.clone(),hor:ENV.hor.clone(),fog:ENV.fog.clone(),deep:ENV.deep.clone(),shal:ENV.shal.clone(),sun:ENV.sun.intensity,hemi:ENV.hemi.intensity,cl:ENV.clouds.map(c=>c.material.color.clone())},
 E1={top:new THREE.Color("#26364a"),hor:new THREE.Color("#7f8fa0"),fog:new THREE.Color("#75879a"),deep:new THREE.Color("#0a2431"),shal:new THREE.Color("#1f5560"),cl:new THREE.Color("#5b6878")};
let wx=0, wxTo=0, flash=0, nextBolt=9;
function weather(dt){ if(Math.abs(wxTo-wx)<.001&&!flash&&wx<.001) return; wx+=(wxTo-wx)*Math.min(1,dt*1.4); if(wxTo===0&&wx<.004) wx=0; flash=Math.max(0,flash-dt*2.2); const f=flash*.35;
 ["top","hor","fog","deep","shal"].forEach(k=>{ ENV[k].copy(E0[k]).lerp(E1[k],wx); }); if(f){ ENV.top.lerp(WHITE,f); ENV.hor.lerp(WHITE,f); } scene.fog.color.copy(ENV.fog);
 ENV.sun.intensity=lerp(E0.sun,.7,wx); ENV.hemi.intensity=lerp(E0.hemi,1.25,wx)+f*2; ENV.clouds.forEach((c,i)=>c.material.color.copy(E0.cl[i]).lerp(E1.cl,wx)); A.waves(1+wx*(calm?.5:1.25)); A.sunP.value=1-wx*.97; if(P.rain) P.rain.material.opacity=Math.max(0,wx-.35)*.75; }
const WHITE=new THREE.Color("#ffffff");

/* ================== РИБИ ЗАЇЗДУ ==================
   role: shoal — у зграї, hook — на гачку, fly — летить у садок, net — плаває в садку, run — втікає, off — чекає черги */
const tmp=new THREE.Vector3(), lineAt=new THREE.Vector3(), HK=new THREE.Vector3();
/* риби одного виду ділять форму й малюнок: зграя з’являється без ривка */
const MOLD={}; function twin(F){ const a=MOLD[F.id]||(MOLD[F.id]=A.makeFish(F,1)), u=a.userData; a.userData={}; const m=a.clone(); a.userData=u; /* clone() переписує userData через JSON, а там хвіст і рот: без цього кожна риба щоразу пакувала свої малюнки в PNG і гра завмирала */ m.userData={tail:m.children[a.children.indexOf(a.userData.tail)],mouth:m.children[a.children.indexOf(a.userData.mouth)]}; return m; }
function school(){ if(P.pool) return; const S={plitka:.62,karas:.62,okun:.62,zolota:.95,lyashch:1.1,korop:1.15,sudak:1.15,shchuka:.95,som:.7};
 P.pool=(R.d===5?["lyashch","korop","sudak","shchuka","lyashch","korop"]:["plitka","karas","okun","plitka","karas","okun","plitka","karas","okun","zolota"]).map((id,i)=>{ const F=FISH.find(f=>f.id===id), m=twin(F); m.userData.s0=S[id]; G.add(m); return {F,m,role:"off",t:0,ph:i*1.7,a:i/9*Math.PI*2}; }); }
function dropSchool(){ if(!P.pool) return; P.pool.forEach(o=>G.remove(o.m)); P.pool=null; }
const netPos=()=>portrait()?new THREE.Vector3(1.15,0,.3):R&&R.d===5?new THREE.Vector3(3.7,0,-3):new THREE.Vector3(2.85,0,-.4);
function hook(gold){ const L=P.pool, ok=o=>o.role!=="hook"&&o.role!=="fly"&&(o.F.id==="zolota")===!!gold; let o;
 if(R.d===5){ const c=L.filter(x=>ok(x)&&R.kg>=x.F.w[0]&&R.kg<=x.F.w[1]); o=(c.length?c:L.filter(ok)).sort((a,b)=>b.t-a.t)[0]; } else { const c=L.filter(ok); o=c.filter(x=>x.role==="shoal").sort((a,b)=>b.m.position.z-a.m.position.z)[0]||c.sort((a,b)=>b.t-a.t)[0]; }
 if(!o) return null; if(o.role!=="shoal"){ o.m.position.set(rnd(-2,2),-.3,-9); o.m.scale.setScalar(.01); } o.role="hook"; o.t=0; o.from=o.m.position.clone(); return o; }
function flee(o){ if(!o) return; o.role="run"; o.t=0; o.from=o.m.position.clone(); A.splash(o.m.position,26,.9); A.ring(o.m.position); }
function fishTick(o,dt,t){ const m=o.m, s0=m.userData.s0; o.t+=dt; m.visible=o.role!=="off"; if(!m.visible) return; m.userData.tail.rotation.y=Math.sin(t*(o.role==="hook"?16:10)+o.ph)*.5; let s=s0;
 if(o.role==="shoal"){ /* зграя ходить колом і вистрибує з води, як дельфіни */
  const a=o.a+t*.42, rx=portrait()?1.7:3.4, x=Math.cos(a)*rx, z=-5.2+Math.sin(a)*1.9, j=Math.sin(t*1.9+o.ph*2.3), y=Math.max(-.26,j*.75-.05); tmp.set(x,A.W(x,z,t)+y,z); m.position.lerp(tmp,Math.min(1,dt*(o.t<1.5?2.5:9))); m.rotation.set(0,Math.atan2(-Math.cos(a)*1.9,-Math.sin(a)*rx),Math.cos(t*1.9+o.ph*2.3)*.55); }
 else if(o.role==="hook"){ const k=Math.min(1,o.t/.35), pr=R&&R.text?R.pos/R.text.length:0, big=R&&R.d===5; HK.set(Math.sin(t*3)*.28,A.W(0,lerp(-5,1.2,pr),t)+(big?.02:.08)+Math.sin(t*6)*.07,lerp(big?-9:-4.4,portrait()?-.6:big?-2.6:.2,pr)); m.position.lerpVectors(o.from,HK,k); if(k<1) m.position.y+=Math.sin(k*Math.PI)*.5; m.rotation.set(0,-Math.PI/2+.75+Math.sin(t*4)*.25,Math.sin(t*6)*.14); s=s0*1.15; }
 else if(o.role==="fly"){ const k=Math.min(1,o.t/.62), q=netPos(); m.position.lerpVectors(o.from,q,k); m.position.y+=Math.sin(k*Math.PI)*(R&&R.d===5?2.3:1.7); m.rotation.set(0,.2,lerp(1,-1.1,k)); s=s0*1.15; if(k>=1){ o.role="net"; o.t=0; A.splash(q,14,.55); } }
 else if(o.role==="net"){ const q=netPos(), a=t*1.5*(o.ph%2>1?1:-1)+o.ph; s=s0*.62; m.position.set(q.x+Math.cos(a)*.5,A.W(q.x,q.z,t)+.03+Math.max(0,Math.sin(t*2.3+o.ph*3))*.28,q.z+Math.sin(a)*.5); m.rotation.set(0,-a-(o.ph%2>1?Math.PI/2:-Math.PI/2),Math.cos(t*2.3+o.ph*3)*.35); const L=P.pool.filter(x=>x.role==="net"); if(L.length>(R&&R.d===5?3:4)&&L.reduce((a,b)=>b.t>a.t?b:a)===o) respawn(o); }
 else if(o.role==="run"){ const k=Math.min(1,o.t/.9); m.position.set(o.from.x+(o.ph%2>1?4:-4)*k,o.from.y+Math.sin(k*Math.PI)*1.1-k*.5,o.from.z-4*k); m.rotation.set(0,o.ph%2>1?.5:Math.PI-.5,lerp(.9,-1,k)); if(k>=1) respawn(o); }
 m.scale.setScalar(Math.min(s,m.scale.x+dt*3*s)); }
function respawn(o){ o.t=0; o.m.scale.setScalar(.01); if(R&&R.d===1&&o.F.id!=="zolota"){ o.role="shoal"; o.m.position.set(rnd(-4,4),-.3,-9); } else { o.role="off"; o.m.visible=false; } }

/* ================== ЗАЇЗД ================== */
const el={}; /* смуга змагання: зелена — учень, прапорець — суперник у цю саму секунду */
function hud(on){ ui.bar.classList.toggle("race",!!on); if(on&&!el.g){ el.g=document.createElement("em"); el.g.innerHTML="<b></b>"; ui.bar.append(el.g); } if(el.g) el.g.hidden=!on; ui.msg.setAttribute("aria-live",on?"off":"polite"); if(!on){ ui.barI.style.width=""; ui.barI.style.background=""; } }
function rival(){ const d=R.d, k=R.k, p=last(d,k,R.dev), tl=p&&store().tl[d+"-"+k+"-"+R.dev]; R.prev=p; if(p&&Array.isArray(tl)&&tl.length===N_TL){ R.gh={n:"раніше",f:"Раніше",tl}; } else { const all=BIT[k]*d; R.gh={n:"Біт",f:"Біт",bit:1,tl:Array.from({length:N_TL},(_,i)=>{ const c=all*(i+1)/N_TL; return [c,c*.085]; })}; } if(el.g) el.g.firstChild.textContent=R.gh.n; if(P.f2&&R.d===5){ G.remove(P.f2); P.f2=flag(R.gh.f,"#1c7ed6"); } }
const ghostAt=i=>{ const x=Math.min(1,R.el/R.T)*N_TL, a=Math.floor(x), v=j=>j<=0?0:+(R.gh.tl[Math.min(N_TL,j)-1]||[])[i]||0; return lerp(v(a),v(a+1),x-a); };
/* скільки помилок прощає одне слово: молодші ще шукають клавіші */
const LIM=()=>R.d===5?2:R.d===1&&R.k<=3?1:0;
const goldEvery=()=>R.sy==="uda"?3:5;
const RULE=()=>R.d===1?(LIM()?"Слово = рибка. Дві помилки в слові, і вона втече.":"Слово без помилки = рибка в садку."):R.d===3?"Друкуй і тягни човни до берега. Помилка змиває рибу за борт.":"Речення = велика риба. На третій помилці зірветься.";

function start(d,k){ stop(); A.closeCards(); const sy=A.sila(); R={d,k,T:d*60,el:0,lt:0,on:false,over:false,grace:0,pause:"",ok:0,bad:0,n:0,gold:0,lostF:0,boats:0,sc:0,streak:0,pos:0,er:0,text:"",next:"",dev:devNow(),cnt:{k:0,t:0},tl:[],kb:{},sy,free:sy==="zah"?1:0,draw:deck(d,k),note:"",noteT:0,idle:0,shown:-1,gone0:[],over3:[]};
 if(P.for!==d){ dropSchool(); P.for=d; } G.visible=true; document.documentElement.classList.add("ryb-run"); hud(true); keepnet().visible=d!==3; if(d!==3) school(); if(d===5&&!P.f1){ P.f1=flag("Ти","#2b8a3e"); P.f2=flag("Раніше","#1c7ed6"); } if(P.f1) P.f1.visible=P.f2.visible=d===5; rival(); if(d===5) P.f2.visible=true;
 if(d===3){ rain().visible=true; wxTo=.55; } else { wxTo=0; if(P.rain) P.rain.visible=false; }
 if(P.pool) P.pool.forEach((o,i)=>{ o.t=0; if(d===1&&i<7){ o.role="shoal"; o.m.scale.setScalar(.01); const a=o.a; o.m.position.set(Math.cos(a)*3,-.3,-5+Math.sin(a)*2); } else { o.role="off"; o.m.visible=false; } });
 R.next=R.draw(); nextText(); ui.bar.hidden=false; ui.btn.hidden=true; A.say(RULE()+" Час піде з першої літери."); A.setState("run"); bar(); A.warm(G); }

function nextText(){ R.text=R.next; R.next=R.draw(); R.pos=0; R.er=0; R.gone=false; R.isGold=R.d===1&&R.streak>0&&R.streak%goldEvery()===0; if(R.d===5) R.kg=R.text.length/10;
 if(R.d===3) launch(); else R.h=hook(R.isGold); paint(); }
function launch(){ if(R.boat) R.gone0.push(R.boat); const b=boatOf(); const s=R.boats%2?1:-1; b.userData.t=0; b.userData.x0=s*rnd(1.2,portrait()?1.8:4); b.userData.left=3; R.boat=b; b.position.set(b.userData.x0,0,-13); b.scale.setScalar(.01); }
function paint(){ A.paintTarget(R.text,R.pos,"reel"+(R.text.length>26?" long":"")); const soon=R.d===1&&!R.gone&&(R.streak+1)%goldEvery()===0&&R.er<=LIM(); ui.hint.innerHTML=`далі: <b>${R.next}</b>${soon&&R.sy==="pid"?" ✨":""}`; }
function note(t,bad){ R.note=t; R.noteT=1.3; R.nb=!!bad; pill(1); }
function score(){ return R.d===1?`🐟 ${R.n}${R.gold?` · ✨ ${R.gold}`:""}`:R.d===3?`⛵ ${R.boats} · 🐟 ${R.n}`:`⚖️ ${num(R.sc)} кг`; }
function pill(f){ const s=Math.ceil(Math.max(0,R.T-R.el)); if(!f&&s===R.shown) return; R.shown=s; ui.msg.className="msg run"+(R.noteT>0&&R.nb?" bad":""); ui.msg.textContent=`⏱ ${mmss(s)} · ${score()}${R.noteT>0?" · "+R.note:""}`; }
function bar(){ const g=ghostAt(0), end=Math.max(+(R.gh.tl[N_TL-1]||[0])[0]||1,10)*1.15, full=Math.max(end,R.ok*1.15); ui.barI.style.width=Math.min(100,R.ok/full*100)+"%"; ui.barI.style.background=R.ok>=g?"#40c057":"#fab005"; const q=Math.min(100,g/full*100); el.g.style.left=q+"%"; el.g.firstChild.style.transform=`translateX(-${q}%)`; }

function onChar(ch,src){ if(!R||R.over) return false; if(R.pause) go(); if(ch===" "&&R.pos===0) return true; /* пробіл після слова — звичка, не помилка */
 if(!R.on){ R.on=true; R.lt=performance.now(); R.idle=0; A.say(""); if(R.cnt[src]===0&&src!==R.dev){ R.dev=src; rival(); } pill(1); }
 clock(); if(R.over&&!R.grace) return true; R.cnt[src]++; R.idle=0; const need=R.text[R.pos], ok=ch===need; A.stat(need,ok); A.flashKey(ok);
 if(ok){ R.pos++; if(!R.grace) R.ok++; SFX.click(); if(R.pos>=R.text.length) done(); else paint(); }
 else if(!R.grace){ R.bad++; R.kb[need]=(R.kb[need]||0)+1; miss(); } bar(); return true; }
function miss(){ R.er++; SFX.bad(); A.shake(ui.tgt); R.streak=0;
 if(R.free&&(R.d===3?R.boat.userData.left>0:R.er>LIM())){ R.free=0; R.er=Math.min(R.er,LIM()); if(R.d===3) R.er=0; SYLA.say("Волосінь утримала рибу! Друкуй далі"); return; }
 if(R.d===3){ const u=R.boat.userData; A.cam(.35); if(u.left>0){ u.left--; R.lostF++; const f=u.fish[u.left]; scene.attach(f); R.over3.push({f,t:0,p:f.position.clone()}); SFX.splash(); note("хвиля змила рибу",1); } return; }
 if(R.er===LIM()+1&&!R.gone){ R.gone=true; R.lostF++; flee(R.h); R.h=null; SFX.lose(); note(R.d===5?"зірвалася!":"втекла!",1); if(R.d===5) setTimeout(()=>{ if(R&&!R.over&&R.gone){ nextText(); } },350); }
 else if(!R.gone) note(R.d===5?"риба сіпнулася":"обережно!",1); }
function done(){ if(R.d===3){ const u=R.boat.userData; R.boats++; R.n+=u.left; u.out=0; tone2(); note(u.left===3?"увесь улов цілий!":u.left?`довезли ${u.left}`:"човен удома"); }
 else if(!R.gone){ R.n++; R.streak++; const o=R.h; if(o){ o.role="fly"; o.t=0; o.from=o.m.position.clone(); A.splash(o.m.position,16,.7); A.ring(o.m.position); } SFX.nibble();
  if(R.d===5){ const kg=Math.round(R.text.length*(R.er?.6:1))/10; R.sc+=kg; if(o) A.keep(o.F,kg); note(`+${num(kg)} кг`); SFX.splash(); } else { if(R.isGold){ R.gold++; SFX.bell(); note("золота!"); } if(o) A.keep(o.F); } }
 R.h=null; if(R.grace){ finish(); return; } nextText(); pill(1); }
const tone2=()=>SFX.bell();

/* годинник: справжні секунди, а не кадри, щоб повільний комп'ютер не давав більше часу */
function clock(){ if(!R||!R.on||R.pause||R.over||R.grace) return; const n=performance.now(), d=(n-R.lt)/1000; R.lt=n; R.el=Math.min(R.T,R.el+d); R.idle+=d; while(R.tl.length<Math.floor(R.el/R.T*N_TL+1e-6)) R.tl.push([R.ok,Math.round((R.d===5?R.sc:R.n)*10)/10]);
 if(R.el>=R.T){ R.over=true; while(R.tl.length<N_TL) R.tl.push([R.ok,Math.round((R.d===5?R.sc:R.n)*10)/10]);
  if(R.sy==="chas"&&R.pos>0&&!R.gone&&!R.grace){ R.grace=1; R.over=false; R.el=R.T; R.lock=n+4000; R.pause=""; note("допиши!"); } else finish(); }
 else if(R.idle>20) hold("Пауза. Друкуй далі, і час піде знову."); }
function hold(t){ if(!R||!R.on||R.pause||R.over||R.grace) return; clock2(); R.pause=t; A.say("⏸ "+t); }
function clock2(){ const n=performance.now(); R.el=Math.min(R.T-.05,R.el+(n-R.lt)/1000); R.lt=n; }
function go(){ R.pause=""; R.lt=performance.now(); R.idle=0; R.shown=-1; pill(1); }
addEventListener("blur",()=>hold("Пауза. Друкуй далі, і час піде знову.")); document.addEventListener("visibilitychange",()=>{ if(document.hidden) hold("Пауза. Друкуй далі, і час піде знову."); });
if(A.mob) A.mob.addEventListener("blur",()=>{ if(R&&R.dev==="t") hold("Пауза. Торкнись озера, щоб друкувати далі."); });

function finish(){ R.over=true; R.grace=0; const r=R, acc=r.ok+r.bad?Math.round(100*r.ok/(r.ok+r.bad)):0, cpm=Math.round(r.ok/r.d); ui.hint.textContent=""; ui.tgt.innerHTML=""; wxTo=0; if(r.h){ flee(r.h); r.h=null; }
 const o=store(), key=r.d+"-"+r.k+"-"+r.dev, rec={d:r.d,k:r.k,dev:r.dev,t:Date.now(),cpm,acc,n:r.n,sc:Math.round(r.sc*10)/10,b:r.boats,g:r.gold,l:r.lostF}; r.old=runsOf(r.d,r.k,r.dev); r.rec=rec;
 if(r.ok>=5){ o.runs.push(rec); o.runs=o.runs.slice(-60); o.tl[key]=r.tl; o.dev=r.dev; ls.set("ryb-chas",o); window.DANI&&DANI.add("druk",[NAME[r.d][1]+(r.dev==="t"?" (телефон)":""),cpm,acc,r.d]); }
 A.setState("runend"); SFX.win(); A.say("⏱ Час! Рахуємо улов…"); A.saved(); setTimeout(()=>{ if(R===r) card(r); },1200); }

/* ================== ПІДСУМОК ================== */
function card(r){ const c=r.rec, p=r.prev, T=NAME[r.d], df=p?c.cpm-p.cpm:0, da=p?c.acc-p.acc:0, zn=n=>plur(n,"знак","знаки","знаків"); let cmp, up=false;
 if(!p) cmp=c.cpm>BIT[r.k]?(up=true,`Ти попереду Біта (${BIT[r.k]}). Наступного разу змагайся з цим результатом.`):"Це твій перший результат. Наступного разу змагайся з ним.";
 else if(df>0) up=true, cmp=`▲ На ${df} ${zn(df)} більше, ніж минулого разу (${p.cpm})`;
 else if(da>0) up=true, cmp=`▲ Точність зросла: було ${p.acc}%, стало ${c.acc}%`;
 else if(df===0) cmp=`Стільки ж, як минулого разу (${p.cpm})`; else cmp=`Минулого разу було ${p.cpm}. Спробуй ще раз!`;
 const best=r.old.reduce((m,x)=>Math.max(m,x.cpm),0), isBest=r.old.length>0&&c.cpm>best; if(up&&(isBest||!p)&&r.sy==="sts") SYLA.salut();
 const got=r.d===1?[c.n+(c.g?` <i>✨${c.g}</i>`:""),plur(c.n,"рибка","рибки","рибок")]:r.d===3?[c.b,plur(c.b,"човен удома","човни вдома","човнів удома")]:[num(c.sc),"кг улову"];
 const wk=Object.keys(r.kb).sort((a,b)=>r.kb[b]-r.kb[a])[0];
 /* темп: шість проміжків, суцільне — зараз, контур — минулого разу */
 const pr=p&&r.gh.tl&&!r.gh.bit?r.gh.tl:null, B=r.d===5?5:6, seg=(tl,i)=>{ const q=N_TL/B, v=j=>j<=0?0:+(tl[j-1]||[0])[0]; return (v((i+1)*q)-v(i*q))/(r.T/B)*60; }, a=[...Array(B)].map((_,i)=>[seg(r.tl,i),pr?seg(pr,i):0]), mx=Math.max(10,...a.flat());
 const bars=a.map(([x,y])=>`<span>${pr?`<u style="height:${Math.round(y/mx*100)}%"></u>`:""}<i style="height:${Math.max(3,Math.round(x/mx*100))}%"></i></span>`).join("");
 const pod=r.d===5&&r.old.length?[...r.old,c].sort((x,y)=>y.sc-x.sc).slice(0,3):null;
 const tab=!!window.DANI&&DANI.G.druk&&DANI.ready("druk"), tro=trophyDue();
 const m=$("#card"); m.hidden=false; m.className="ov run"; m.innerHTML=`<div class="cd rc" role="dialog" aria-label="Результат заїзду"><div class="ct">${T[0]} ${T[1]} · ${r.d} ${plur(r.d,"хвилина","хвилини","хвилин")} · ${r.k} клас${r.dev==="t"?" · телефон":""}</div>
 <div class="rn"><b>${c.cpm}</b><span>${zn(c.cpm)}<br>за хвилину</span></div><div class="rv${up?" up":""}">${isBest?"🏅 Твій рекорд! ":""}${cmp}</div>
 <div class="r3"><div><b>${c.acc}%</b>точність</div><div><b>${got[0]}</b>${got[1]}</div><div>${wk?`<b><kbd>${wk===" "?"Пробіл":wk.toUpperCase()}</kbd></b>ця клавіша найважча`:"<b>✓</b>без помилок"}</div></div>
 <div class="rt"><div class="rb" aria-hidden="true">${bars}</div><small>${pr?"Темп заїзду. Контур: минулого разу":"Твій темп від старту до фінішу"}</small></div>
 ${pod?`<div class="rp">${pod.map((x,i)=>`<span${x===c?' class="me"':""}>${["🥇","🥈","🥉"][i]} ${num(x.sc)} кг</span>`).join("")}</div>`:""}${tro?'<div class="rv up">🏮 Усі три заїзди пройдено: тебе чекає трофей!</div>':""}
 <div class="rx"><button type="button" id="cNext">⏱ Ще раз</button><button type="button" class="sec" id="cOther">Інший заїзд</button>${tab?`<button type="button" class="sec" id="cTab">${DANI.G.druk.btn}</button>`:`<button type="button" class="sec" id="cPhoto">📸 Грамота в рюкзак</button>`}</div></div>`;
 A.say(""); ui.bar.hidden=true; if(A.mob) A.mob.blur(); r.cardAt=performance.now(); A.setState("card"); const end=()=>{ m.hidden=true; if(tro) window.TROF&&TROF.award("likhtar"); };
 $("#cNext").onclick=()=>{ if(performance.now()-r.cardAt<700) return; const d=r.d,k=r.k; end(); if(tro){ stop(); A.pick(); return; } start(d,k); A.focus(); }; $("#cOther").onclick=()=>{ end(); stop(); A.pick(); };
 if(tab) $("#cTab").onclick=e=>DANI.offer("druk",e.currentTarget); else $("#cPhoto").onclick=()=>poster(r); }
/* трофей за всі три заїзди: за те, що пройшов, а не за швидкість */
function trophyDue(){ try{ const g=JSON.parse(localStorage.getItem("trofei")||"{}")||{}, L=store().runs; return !!window.TROF&&!!TROF.by("likhtar")&&!g.likhtar&&[1,3,5].every(d=>L.some(r=>r.d===d)); }catch(e){ return false; } }
/* 📸 грамота: озеро, швидкість, точність, дата */
function poster(r){ const c=r.rec, o=document.createElement("canvas"); o.width=o.height=1080; const g=o.getContext("2d"); A.shot(g,1080); const gr=g.createLinearGradient(0,0,0,1080); gr.addColorStop(0,"rgba(6,32,48,.55)"); gr.addColorStop(.5,"rgba(6,32,48,.78)"); gr.addColorStop(1,"rgba(6,32,48,.9)"); g.fillStyle=gr; g.fillRect(0,0,1080,1080);
 g.strokeStyle="#ffd43b"; g.lineWidth=14; g.strokeRect(34,34,1012,1012); g.textAlign="center"; const tx=(t,y,f,col)=>{ g.font=f; g.fillStyle=col; g.fillText(t,540,y); }, n=r.d+" "+plur(r.d,"хвилина","хвилини","хвилин");
 tx("Рибалка на час",170,"800 64px Unbounded, Nunito, sans-serif","#ffd43b"); tx(`${NAME[r.d][1]} · ${n} · ${r.k} клас`,245,"800 42px Nunito, sans-serif","#e7f5ff"); tx(String(c.cpm),560,"800 300px Unbounded, Nunito, sans-serif","#ffffff"); tx(plur(c.cpm,"знак","знаки","знаків")+" за хвилину",650,"800 58px Nunito, sans-serif","#ffffff");
 tx(`Точність ${c.acc}%`,780,"800 64px Nunito, sans-serif","#8ce99a"); tx(r.d===1?`${c.n} ${plur(c.n,"рибка","рибки","рибок")} у садку`:r.d===3?`${c.b} ${plur(c.b,"човен","човни","човнів")} біля пристані`:`Улов ${num(c.sc)} кг`,860,"800 50px Nunito, sans-serif","#ffffff"); tx(new Date(c.t).toLocaleDateString("uk-UA")+" · urokinfo",975,"700 38px Nunito, sans-serif","#a5d8ff");
 A.toBag(o,`Рибалка на час: ${c.cpm} ${plur(c.cpm,"знак","знаки","знаків")} за хвилину`); }

/* ================== КАДР ================== */
function tick(dt,t){ weather(dt); if(!R){ return false; } clock(); if(!R) return false; if(R.grace&&performance.now()>R.lock) finish(); if(R.noteT>0){ R.noteT-=dt; if(R.noteT<=0) R.shown=-1; } if(R.on&&!R.pause&&!R.over){ pill(); if(t>(R.bt||0)){ R.bt=t+.25; bar(); } } /* смугу рухаємо чотири рази на секунду: на слабкому ПК сторінка дорожча за саме озеро */
 const net=P.net; if(net&&net.visible){ const q=netPos(); net.position.set(q.x,A.W(q.x,q.z,t),q.z); net.rotation.set(Math.sin(t*1.2)*.05,t*.1,Math.cos(t)*.05); }
 if(P.pool) P.pool.forEach(o=>fishTick(o,dt,t)); let held=null; if(R.h){ held=(R.h.m.userData.mouth||R.h.m).getWorldPosition(lineAt); }
 if(R.d===3){ const pr=R.el/R.T; wxTo=R.over?0:R.on?(pr<.33?.55:pr<.66?.8:1):.45; /* хвилина за хвилиною сильніше */
  const rn=P.rain; if(rn&&wx>.35){ const a=rn.geometry.attributes.position.array; for(let i=0;i<a.length;i+=6){ a[i+1]-=dt*13; a[i]-=dt*1.6; if(a[i+1]<-.2){ a[i+1]=rnd(7,10); a[i]=rnd(-8,10); } a[i+3]=a[i]+.05; a[i+4]=a[i+1]+.42; a[i+5]=a[i+2]; } rn.geometry.attributes.position.needsUpdate=true; }
  if(!calm&&R.on&&!R.over&&pr>.5){ nextBolt-=dt; if(nextBolt<0){ nextBolt=rnd(11,18); flash=1; A.thunder(); } }
  const b=R.boat, sail=(b,x,z,out)=>{ const u=b.userData; u.t+=dt; b.scale.setScalar(Math.min(1,b.scale.x+dt*2.5)); b.position.x+=(x-b.position.x)*Math.min(1,dt*(out?3:4)); b.position.z+=(z-b.position.z)*Math.min(1,dt*(out?3:4)); b.position.y=A.W(b.position.x,b.position.z,t)-.02; b.rotation.set(Math.sin(t*1.7+u.x0)*.14*(1+wx),-Math.PI/2+.45*(u.x0>0?-1:1)+(out?.9:0),Math.sin(t*2.1+u.x0)*.12*(1+wx)); };
  if(b){ const k=R.pos/R.text.length, ze=portrait()?-2.6:-1.6; if(!R.over) sail(b,lerp(b.userData.x0,portrait()?0:.2,k),lerp(-11.5,ze,k)); else sail(b,b.position.x,b.position.z); b.updateMatrixWorld(); held=lineAt.copy(b.userData.bow).applyMatrix4(b.matrixWorld); }
  R.gone0.forEach(o=>{ sail(o,portrait()?4.5:7.5,1.5,1); o.userData.out=(o.userData.out||0)+dt; }); R.gone0=R.gone0.filter(o=>{ if(o.userData.out<1.6) return true; kill(o); return false; });
  R.over3.forEach(o=>{ o.t+=dt; const k=Math.min(1,o.t/.8); o.f.position.set(o.p.x-1.4*k,lerp(o.p.y,-.4,k)+Math.sin(k*Math.PI)*1.3,o.p.z+.8*k); o.f.rotation.z=k*5; if(k>=1&&!o.end){ o.end=1; A.splash(tmp.set(o.f.position.x,0,o.f.position.z),16,.7); scene.remove(o.f); } }); R.over3=R.over3.filter(o=>!o.end); }
 if(R.d===5&&P.f1){ const ph=portrait(), g=ghostAt(1), mx=Math.max(4,R.sc,+(R.gh.tl[N_TL-1]||[])[1]||0)*1.05; [[P.f1,R.sc,ph?-1.75:-4.1],[P.f2,g,ph?-.55:-2.5]].forEach(([f,v,x],i)=>{ const u=f.userData, z=ph?-4.2:-3.2; f.position.set(x,A.W(x,z,t)+.05,z); f.rotation.z=Math.sin(t*1.1+i)*.03; f.scale.setScalar(ph?.62:1); u.y+=(.7+v/mx*2.6-u.y)*Math.min(1,dt*3); u.f.position.y=u.y; u.set(num(v)+" кг"); const p=u.f.geometry.attributes.position; for(let j=0;j<p.count;j++) p.setZ(j,Math.sin(u.base[j*3]*4-t*5+i)*.09*u.base[j*3]); p.needsUpdate=true; }); }
 return held&&!R.over?held:null; }
function kill(b){ b.userData.fish.forEach(f=>b.remove(f)); G.remove(b); b.traverse(x=>{ if(x.geometry) x.geometry.dispose(); if(x.material&&x.material!==undefined){ x.material.map&&x.material.map!==P.gt&&x.material.map.dispose(); x.material.dispose(); } }); }
function stop(){ if(R){ if(R.boat) kill(R.boat); R.gone0.forEach(kill); R.over3.forEach(o=>scene.remove(o.f)); } R=null; wxTo=0; document.documentElement.classList.remove("ryb-run"); G.visible=false; if(P.rain) P.rain.visible=false; hud(false); ui.bar.hidden=true; ui.hint.textContent=""; }
/* вибір заїзду: три картки на місці «Місії / Вільно» */
function menu(k){ const dv=devNow(); return [1,3,5].map(d=>{ const r=last(d,k,dv), n=NAME[d]; return `<button type="button" data-d="${d}">${n[0]} ${d} хв<small><b>${n[1]}</b>${n[2]}${r?`<br>минулого разу ${r.cpm}`:""}</small></button>`; }).join(""); }
function bests(k){ const dv=devNow(), a=[1,3,5].map(d=>{ const b=runsOf(d,k,dv).reduce((m,r)=>Math.max(m,r.cpm),0); return b?`${d} хв: <b>${b}</b>`:""; }).filter(Boolean); return a.length?`⏱ Найкраще на час, знаків/хв · ${a.join(" · ")}`:""; }
return {start,stop,onChar,tick,menu,bests,hold,get active(){ return !!R; },get run(){ return R; },get prog(){ return R&&R.text?R.pos/R.text.length:0; },get wx(){ return wx; },test:{skip(s){ if(R){ R.el+=s; } }} };
}
