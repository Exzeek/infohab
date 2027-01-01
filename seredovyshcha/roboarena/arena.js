/* РобоАрена 3D — urokinfo.com.ua. Три фази: майстерня → 10 рішень «ЯКЩО—ТО» → 3D-бій до 8 роботів. Three.js (MIT). */
import * as THREE from "../../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* телефон: екран вищий, підписи в UI разів більші, щоб їх було видно */
const PH=innerWidth<700,W=PH?840:1280,H=PH?640:720,UI=PH?2:1,TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const QS=new URLSearchParams(location.search),CLASS_MODE=QS.get("arena")==="class";

/* ===================== довідники ===================== */
const STATS=[["hp","❤️","Броня","скільки шкоди витримає"],["spd","⚡","Швидкість","як швидко їздить"],["pow","💥","Сила удару","шкода від пострілу"],["rng","🎯","Дальність","з якої відстані стріляє"],["rad","📡","Радар","як далеко бачить ворогів і бонуси"],["en","🔋","Енергія","як швидко заряджається суперздібність"],["sh","🛡️","Щит","яку частку шкоди поглинає"]];
const BUDGET=28;
const CHASSIS={wheels:{e:"🛞",n:"Колеса",d:"збалансовані"},tracks:{e:"🚜",n:"Гусениці",d:"+15% броні, −10% швидкості"},legs:{e:"🦿",n:"Ноги",d:"+10% радара, кумедна хода"},hover:{e:"🛸",n:"Ховер",d:"+15% швидкості, −10% броні"}};
const WEAPONS={blaster:{e:"🔫",n:"Бластер",d:"універсальний"},laser:{e:"🔦",n:"Лазер",d:"миттєво, але слабше"},hammer:{e:"🔨",n:"Молот",d:"зблизька, дуже сильно"},rockets:{e:"🚀",n:"Ракети",d:"повільні, б'ють по площі"}};
const ABIL={dash:{e:"💨",n:"Ривок",d:"стрибок на 4 м"},dome:{e:"🫧",n:"Купол",d:"3 с без шкоди"},mine:{e:"💣",n:"Міна",d:"пастка для ворога"},repair:{e:"🔧",n:"Ремкомплект",d:"+60 здоров'я"},cloak:{e:"👻",n:"Невидимка",d:"4 с радари не бачать"},emp:{e:"⚡",n:"ЕМП",d:"зупиняє ворогів поруч на 2 с"}};
const COND={lowhp:"💔 Моє здоров'я < 30%",hit:"😵 Мене атакують",inrange:"🎯 Ворог у зоні пострілу",see:"👀 Бачу ворога",many:"👥 Поруч 2+ ворогів",carry:"🏃 Я несу прапор",enemyflag:"🏴 Ворог несе прапор",flagfree:"🚩 Прапор вільний",bonus:"⚡ Бачу бонус",ready:"✨ Суперздібність готова",allyhit:"🤝 Союзника атакують",always:"🎲 Завжди"};
const ACTS={attack:"⚔️ Атакувати найближчого",weak:"🎯 Атакувати найслабшого",chase:"🏴 Наздогнати того, хто з прапором",flag:"🚩 Бігти до прапора",home:"🏠 Нести прапор на базу",bonus:"⚡ Взяти бонус",ability:"✨ Суперздібність",flee:"🏃 Тікати",cover:"🧱 Сховатися за укриттям",repair:"🔧 Ремонтуватися",help:"🤝 Допомогти союзнику",patrol:"🗺️ Розвідка"};
const MODES={survival:{e:"🏆",n:"Виживання",d:"Переможе той, хто протримається найдовше"},flag:{e:"🚩",n:"Захоплення прапора",d:"Віднеси прапор із центру на свою базу. Роботи відроджуються"},destroy:{e:"💥",n:"Знищення",d:"Очки за кожного переможеного суперника"},team:{e:"🤝",n:"Команди 4×4",d:"🔴 Червоні проти 🔵 синіх: прапор і перемоги йдуть у рахунок команди"}};
const TEAMC=["#fa5252","#339af0"],TEAMN=["🔴 Червоні","🔵 Сині"];
const COLORS=["#f03e3e","#1c7ed6","#2f9e44","#f59f00","#ae3ec9","#0ca678","#e64980","#495057","#fd7e14","#3bc9db"];
/* суперники-боти з різними стратегіями */
const RIVALS=[
 {id:"tank",name:"Бронеслон",chassis:"tracks",weapon:"blaster",color:"#495057",abl:"dome",stats:{hp:8,spd:1,pow:5,rng:4,rad:3,en:3,sh:4},rules:[["lowhp","ability"],["inrange","attack"],["see","attack"],["always","patrol"]]},
 {id:"flash",name:"Блискавка",chassis:"hover",weapon:"laser",color:"#fab005",abl:"dash",stats:{hp:2,spd:8,pow:4,rng:4,rad:5,en:4,sh:1},rules:[["carry","home"],["lowhp","flee"],["flagfree","flag"],["enemyflag","chase"],["inrange","attack"],["always","patrol"]]},
 {id:"sniper",name:"Снайпер-9",chassis:"legs",weapon:"laser",color:"#0ca678",abl:"cloak",stats:{hp:3,spd:3,pow:6,rng:8,rad:6,en:1,sh:1},rules:[["many","flee"],["lowhp","cover"],["inrange","weak"],["see","weak"],["always","cover"]]},
 {id:"ninja",name:"Ніндзя",chassis:"legs",weapon:"hammer",color:"#212529",abl:"cloak",stats:{hp:4,spd:7,pow:7,rng:1,rad:4,en:4,sh:1},rules:[["ready","ability"],["see","weak"],["lowhp","flee"],["always","patrol"]]},
 {id:"collector",name:"Збирачик",chassis:"wheels",weapon:"blaster",color:"#20c997",abl:"repair",stats:{hp:4,spd:6,pow:3,rng:4,rad:7,en:3,sh:1},rules:[["lowhp","ability"],["bonus","bonus"],["hit","flee"],["inrange","attack"],["always","patrol"]]},
 {id:"guard",name:"Вартовий",chassis:"tracks",weapon:"rockets",color:"#5c7cfa",abl:"mine",stats:{hp:6,spd:2,pow:6,rng:6,rad:4,en:2,sh:2},rules:[["enemyflag","chase"],["inrange","attack"],["ready","ability"],["carry","home"],["flagfree","flag"],["always","cover"]]},
 {id:"chaos",name:"Хаос",chassis:"wheels",weapon:"rockets",color:"#e64980",abl:"emp",stats:{hp:4,spd:5,pow:6,rng:5,rad:4,en:3,sh:1},rules:[["many","ability"],["see","attack"],["always","patrol"]]},
 {id:"medic",name:"Док",chassis:"hover",weapon:"blaster",color:"#74c0fc",abl:"repair",stats:{hp:5,spd:5,pow:3,rng:5,rad:5,en:4,sh:1},rules:[["lowhp","ability"],["lowhp","repair"],["carry","home"],["flagfree","flag"],["inrange","attack"],["always","patrol"]]}
];
let D,L,phase="build",sim=null,shareOK=false;
const freshD=()=>({bot:{name:"",face:null,chassis:"wheels",weapon:"blaster",color:"#f03e3e",abl:"dash",stats:{hp:4,spd:4,pow:4,rng:4,rad:4,en:4,sh:4}},rules:[{c:"always",a:"attack"}],mode:"survival",rivals:["tank","flash","sniper","ninja","collector","guard","chaos"]});
const freshL=()=>({battles:[],recorded:0,shared:0,statsSeen:0,faceMade:0,progs:{}});
/* закрили чи оновили вкладку одразу після дії: дописуємо, не чекаючи паузи */
const save=(()=>{let t=0;const go=()=>{clearTimeout(t);t=0;try{if(!CLASS_MODE)KIT.store({D,L})}catch(e){}};addEventListener("pagehide",()=>t&&go());document.addEventListener("visibilitychange",()=>document.hidden&&t&&go());return()=>{clearTimeout(t);t=setTimeout(go,250)}})();
const touch=()=>{try{KIT.touch()}catch(e){}},chk=()=>{try{KIT.refresh()}catch(e){}};
const used=()=>Object.values(D.bot.stats).reduce((a,b)=>a+b,0);
/* умова правила: c (+ НЕ n) і, для 8 класу, друга умова c2 (+ НЕ n2) через «І». Рядок: "!see&lowhp" */
const rk=r=>(r.n?"!":"")+r.c+(r.c2?"&"+(r.n2?"!":"")+r.c2:"");
const progHash=r=>r.map(x=>rk(x)+">"+x.a).join("|");
const lit=(c,n)=>(n?"НЕ ":"")+COND[c];
const condPlain=r=>lit(r.c,r.n)+(r.c2?" І "+lit(r.c2,r.n2):"");
const condTxt=r=>lit(r.c,r.n)+(r.c2?" <b>І</b> "+lit(r.c2,r.n2):"");
const ruleTxt=r=>"ЯКЩО "+condTxt(r)+" → "+ACTS[r.a];
const isAdv=r=>!!(r.n||r.c2);
function parseRule(x){const[cs,a]=String(x).split(">");const ps=String(cs||"").split("&").slice(0,2).map(p=>{const n=p[0]==="!",c=n?p.slice(1):p;return{c:COND[c]?c:"always",n}});
 const r={c:ps[0].c,a:ACTS[a]?a:"attack"};if(ps[0].n)r.n=1;if(ps[1]){r.c2=ps[1].c;if(ps[1].n)r.n2=1}return r}
let SETK=null;const ADV=()=>SETK==="a8"||(D&&D.rules.some(isAdv));

/* ===================== Three.js ===================== */
const out=$("#out"),octx=out.getContext("2d");out.width=W;out.height=H;if(PH)$("#screen").classList.add("ph");
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setSize(W,H,false);
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,W/H,.1,300);
scene.add(new THREE.HemisphereLight(0xdfe9ff,0x3b3550,1.2));const sun=new THREE.DirectionalLight(0xfff0dd,2.2);sun.position.set(8,16,10);scene.add(sun);const rim=new THREE.DirectionalLight(0x8fb6ff,1);rim.position.set(-10,8,-10);scene.add(rim);
const MATS={};const mat=(c,o)=>{const k=c+JSON.stringify(o||{});return MATS[k]||(MATS[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.15},o||{})))};
const Gm={box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(1,32,20),cyl:new THREE.CylinderGeometry(1,1,1,24),cap:new THREE.CapsuleGeometry(.5,1,8,16),tor:new THREE.TorusGeometry(1,.15,12,40),ico:new THREE.IcosahedronGeometry(1,0),circ:new THREE.CircleGeometry(1,40),cone:new THREE.ConeGeometry(1,1,24)};
/* заокруглений куб і темний обвід: робот читається здалеку, як намальований */
function rbox(r,n){const g=new THREE.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,q=g.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3(),h=.5-r;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(clamp(v.x,-h,h),clamp(v.y,-h,h),clamp(v.z,-h,h));v.sub(c).normalize();q.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(c);p.setXYZ(i,v.x,v.y,v.z)}return g}
Gm.rb=rbox(.2,6);Gm.rs=rbox(.36,8);const inkM=new THREE.MeshBasicMaterial({color:"#10131d",side:THREE.BackSide});
const inked=(m,t)=>{const o=new THREE.Mesh(m.geometry,inkM);o.scale.set(1+t/m.scale.x,1+t/m.scale.y,1+t/m.scale.z);m.add(o);return m};
const mesh=(g,m,p,s,r)=>{const o=new THREE.Mesh(g,m);if(p)o.position.set(...p);if(s!=null)Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);if(r)o.rotation.set(...r);return o};
const blobT=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,"rgba(0,0,0,.5)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const blobM=new THREE.MeshBasicMaterial({map:blobT,transparent:true,depthWrite:false});
const sky=(()=>{const c=document.createElement("canvas");c.width=4;c.height=256;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,"#0b1030");g.addColorStop(.6,"#3b2a6b");g.addColorStop(1,"#f76707");x.fillStyle=g;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
scene.background=sky;
/* зірки */
{const g=new THREE.BufferGeometry(),n=700,p=new Float32Array(n*3);for(let i=0;i<n;i++){const v=new THREE.Vector3().randomDirection().multiplyScalar(80+Math.random()*30);v.y=Math.abs(v.y)+5;p.set([v.x,v.y,v.z],i*3)}g.setAttribute("position",new THREE.BufferAttribute(p,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:"#fff",size:.35})))}

/* обличчя робота (малюнок) */
const faceCache={};
function faceTex(src,color){const key=(src||"def")+color;if(faceCache[key])return faceCache[key];const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");
 x.fillStyle="#101828";x.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;faceCache[key]=t;
 const def=()=>{x.fillStyle="#63e6be";x.shadowColor="#63e6be";x.shadowBlur=18;x.beginPath();x.ellipse(80,110,24,30,0,0,TAU);x.ellipse(176,110,24,30,0,0,TAU);x.fill();x.lineWidth=12;x.strokeStyle="#63e6be";x.beginPath();x.arc(128,150,40,.2,Math.PI-.2);x.stroke();t.needsUpdate=true};
 if(!src){def();return t}const im=new Image();im.onload=()=>{x.fillStyle="#f8f9fa";x.fillRect(0,0,256,256);x.drawImage(im,8,8,240,240);t.needsUpdate=true};im.onerror=def;im.src=src;return t}

const heroCache={};function heroTex(src){if(heroCache[src])return heroCache[src];const t=new THREE.TextureLoader().load(src);t.colorSpace=THREE.SRGBColorSpace;return heroCache[src]=t}
/* модель робота */
function buildBot(b){const root=new THREE.Group(),body=new THREE.Group();root.add(body);const P={root,body,wheels:[],legs:[]};const col=mat(b.color||"#f03e3e"),dark=mat("#2b2f3a",{roughness:.6}),metal=mat("#ced4da",{metalness:.6,roughness:.3});
 root.add(mesh(Gm.circ,blobM,[0,.02,0],[.95,.95,1],[-Math.PI/2,0,0]));
 const ch=b.chassis||"wheels";let lift=.45;
 if(ch==="wheels"){[[-.5,.28,.38],[.5,.28,.38],[-.5,.28,-.38],[.5,.28,-.38]].forEach(p=>{const w=mesh(Gm.cyl,dark,p,[.3,.22,.3],[0,0,Math.PI/2]);w.add(mesh(Gm.cyl,mat("#ffd43b"),[0,0,0],[.5,1.06,.5]),mesh(Gm.box,metal,[0,0,0],[.7,1.1,.18]));body.add(w);P.wheels.push(w)})}
 if(ch==="tracks"){[-.48,.48].forEach(x=>{body.add(mesh(Gm.box,dark,[x,.25,0],[.26,.42,1.15]));for(let i=0;i<4;i++)body.add(mesh(Gm.cyl,metal,[x*1.08,.25,-.42+i*.28],[.12,.06,.12],[0,0,Math.PI/2]))})}
 if(ch==="legs"){lift=.75;[-.28,.28].forEach((x,i)=>{const l=new THREE.Group();l.position.set(x,.75,0);l.add(mesh(Gm.cap,dark,[0,-.35,0],[.18,.45,.18]),mesh(Gm.box,metal,[0,-.72,.08],[.26,.08,.38]));body.add(l);P.legs.push(l)})}
 if(ch==="hover"){lift=.55;const r=mesh(Gm.tor,mat("#66d9e8",{emissive:"#22b8cf",emissiveIntensity:1.6}),[0,.22,0],[.55,.55,.55],[Math.PI/2,0,0]);body.add(r);P.hov=r}
 const torso=inked(mesh(Gm.rb,col,[0,lift+.32,0],[1.08,.64,.92]),.07);body.add(torso);body.add(mesh(Gm.rb,mat("#ffd43b",{roughness:.5}),[0,lift+.04,0],[1.12,.1,.96]),mesh(Gm.rb,mat("#ffffff",{roughness:.4}),[0,lift+.34,.46],[.62,.3,.05]),mesh(Gm.sph,mat("#ffd43b",{emissive:"#fab005",emissiveIntensity:1}),[-.15,lift+.32,.49],.05),mesh(Gm.sph,mat("#51cf66",{emissive:"#2f9e44",emissiveIntensity:1}),[.15,lift+.32,.49],.05));
 const head=new THREE.Group();head.position.set(0,lift+.95,0);body.add(head);P.head=head;
 head.add(inked(mesh(Gm.rs,col,[0,.02,0],[.98,.76,.74]),.07),mesh(Gm.rb,dark,[0,0,.345],[.78,.56,.06]),mesh(Gm.cyl,metal,[-.52,0,0],[.13,.1,.13],[0,0,Math.PI/2]),mesh(Gm.cyl,metal,[.52,0,0],[.13,.1,.13],[0,0,Math.PI/2]),mesh(Gm.cyl,metal,[0,.48,0],[.035,.25,.035]),mesh(Gm.sph,mat("#ff6b6b",{emissive:"#fa5252",emissiveIntensity:1.5}),[0,.64,0],.1));
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(.68,.48),new THREE.MeshBasicMaterial({map:faceTex(b.face,b.color),toneMapped:false}));scr.position.set(0,0,.382);head.add(scr);P.screen=scr;
 const arm=new THREE.Group();arm.position.set(.68,lift+.38,0);body.add(arm);P.arm=arm;const wp=b.weapon||"blaster";
 if(wp==="blaster")arm.add(mesh(Gm.box,metal,[0,0,.1],[.2,.22,.4]),mesh(Gm.cyl,dark,[0,.02,.45],[.07,.4,.07],[Math.PI/2,0,0]));
 if(wp==="laser")arm.add(mesh(Gm.box,metal,[0,0,.1],[.16,.16,.5]),mesh(Gm.cyl,mat("#ff8787",{emissive:"#ff0000",emissiveIntensity:2}),[0,0,.6],[.04,.45,.04],[Math.PI/2,0,0]));
 if(wp==="hammer")arm.add(mesh(Gm.cyl,dark,[0,0,.35],[.05,.7,.05],[Math.PI/2,0,0]),mesh(Gm.box,metal,[0,0,.75],[.42,.28,.28]));
 if(wp==="rockets")arm.add(mesh(Gm.cyl,mat("#e9ecef"),[-.08,0,.25],[.09,.6,.09],[Math.PI/2,0,0]),mesh(Gm.cyl,mat("#e9ecef"),[.1,0,.25],[.09,.6,.09],[Math.PI/2,0,0]),mesh(Gm.cone,mat("#fa5252"),[-.08,0,.62],[.09,.16,.09],[Math.PI/2,0,0]),mesh(Gm.cone,mat("#fa5252"),[.1,0,.62],[.09,.16,.09],[Math.PI/2,0,0]));
 body.add(inked(mesh(Gm.sph,col,[-.62,lift+.4,0],.19),.05),mesh(Gm.sph,metal,[-.66,lift+.16,.1],.13),inked(mesh(Gm.sph,col,[.62,lift+.44,-.02],.19),.05));
 P.dome=mesh(Gm.sph,new THREE.MeshStandardMaterial({color:"#74c0fc",transparent:true,opacity:.28,emissive:"#4dabf7",emissiveIntensity:.6,depthWrite:false}),[0,.9,0],1.25);P.dome.visible=false;root.add(P.dome);
 if(b.hero){torso.visible=false;head.visible=false;const ht=heroTex(b.hero),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:ht,transparent:true,alphaTest:.05}));sp.scale.set(1.25,1.25,1);sp.position.set(0,lift+.62,0);body.add(sp);P.hero=sp}
 P.lift=lift;return P}

/* ===================== частинки ===================== */
const PT=[];const sprTex=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,"#fff");g.addColorStop(.4,"rgba(255,255,255,.8)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function burst(x,y,z,cols,n,spd,life,size){if(sim&&sim.silent)return;if(RM)n=Math.min(n,4);for(let i=0;i<n;i++){const m=new THREE.SpriteMaterial({map:sprTex,color:cols[i%cols.length],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});const s=new THREE.Sprite(m);s.position.set(x,y,z);s.scale.setScalar(size||.5);scene.add(s);
 PT.push({s,v:new THREE.Vector3((Math.random()-.5)*spd,Math.random()*spd*.8,(Math.random()-.5)*spd),l:0,m:life||.7,s0:size||.5})}}
function stepPT(dt){for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.l+=dt;p.v.y-=4*dt;p.s.position.addScaledVector(p.v,dt);const k=p.l/p.m;p.s.material.opacity=1-k;p.s.scale.setScalar(p.s0*(1+k));if(k>=1){scene.remove(p.s);p.s.material.dispose();PT.splice(i,1)}}}
let AC=null;function snd(f,d,t,v,sl){if(sim&&sim.silent)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();const T=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=t||"square";o.frequency.setValueAtTime(f,T);if(sl)o.frequency.exponentialRampToValueAtTime(sl,T+d);g.gain.setValueAtTime(v||.05,T);g.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(g).connect(AC.destination);if(recDest)g.connect(recDest);o.start(T);o.stop(T+d)}catch(e){}}
function boom(){if(sim&&sim.silent)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const T=AC.currentTime,b=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();f.type="lowpass";f.frequency.value=600;g.gain.value=.4;s.buffer=b;s.connect(f).connect(g).connect(AC.destination);if(recDest)g.connect(recDest);s.start(T)}catch(e){}}
let recDest=null;

/* ===================== вітрина майстерні ===================== */
const show=new THREE.Group();scene.add(show);
show.add(mesh(new THREE.CylinderGeometry(2.6,2.9,.5,48),mat("#2b2f3a",{metalness:.4,roughness:.35}),[0,-.25,0]),mesh(Gm.tor,mat("#ff6b6b",{emissive:"#f03e3e",emissiveIntensity:2}),[0,.01,0],[2.65,2.65,.6],[Math.PI/2,0,0]));
for(let i=0;i<16;i++){const a=i/16*TAU,x=Math.cos(a)*9,z=Math.sin(a)*9-3,h=4.4+Math.sin(i)*1.2,c=["#ffd43b","#4dabf7","#69db7c","#ff8787"][i%4];show.add(mesh(Gm.box,mat("#3b4466"),[x,h/2-.4,z],[.5,h,.5]),mesh(Gm.sph,mat(c,{emissive:c,emissiveIntensity:1.4}),[x,h,z],.34))}
/* табло уболівальників за роботом */
{const c=document.createElement("canvas");c.width=1024;c.height=256;const x=c.getContext("2d");x.fillStyle="#28305a";x.fillRect(0,0,1024,256);for(let r=0;r<3;r++)for(let i=0;i<22;i++){const X=24+i*48+(r%2)*22,Y=96+r*66;x.fillStyle=["#ffd43b","#ff8787","#74c0fc","#8ce99a","#da77f2"][(i*7+r*3)%5];x.beginPath();x.arc(X,Y,21,0,TAU);x.fill();x.lineWidth=4;x.strokeStyle="#10131d";x.stroke();x.fillStyle="#10131d";x.beginPath();x.arc(X-7,Y-3,3.500,0,TAU);x.arc(X+7,Y-3,3.500,0,TAU);x.fill();x.lineWidth=3;x.beginPath();x.arc(X,Y+3,7,.2,Math.PI-.2);x.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;show.add(mesh(new THREE.PlaneGeometry(17,4.2),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),[0,1.7,-7]))}
let showBot=null;
function refreshShow(){if(showBot)show.remove(showBot.root);showBot=buildBot(D.bot);show.add(showBot.root)}

/* ===================== арена: генерація ===================== */
const N=26,HALF=13;const arena=new THREE.Group();scene.add(arena);arena.visible=false;
let GRID=null,BASES=[],PADS=[],flagObj=null;
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return((s>>>0)%100000)/100000}}
const cellOf=(x,z)=>[clamp(Math.floor(x+HALF),0,N-1),clamp(Math.floor(z+HALF),0,N-1)];
const blocked=(x,z)=>{if(Math.abs(x)>HALF-.6||Math.abs(z)>HALF-.6)return true;const[i,j]=cellOf(x,z);return GRID[i][j]>0};
/* 🗺️ своя карта: MG×MG клітинок усередині арени (0 порожньо, 1 ящик, 2 камінь, 3 стіна) */
const MG=24;
function mapToGrid(g,free){for(let a=0;a<MG;a++)for(let b=0;b<MG;b++){const v=+g[a*MG+b]||0;if(!v)continue;const i=a+1,j=b+1,cx=i-HALF+.5,cz=j-HALF+.5;if(free(cx,cz))continue;GRID[i][j]=v}}
function carvePaths(){BASES.forEach(b=>{const[i0,j0]=cellOf(b.x,b.z),[ic,jc]=cellOf(0,0);let i=i0,j=j0;for(let k=0;k<60&&(i!==ic||j!==jc);k++){GRID[i][j]=0;if(Math.abs(ic-i)>=Math.abs(jc-j))i+=Math.sign(ic-i);else j+=Math.sign(jc-j)}})}
/* карта з ГраМайстерні 3D: # стіна, ^ камінь, D ящик, решта — порожньо */
function mapFromGame(o){const sz=[10,12,16,20].includes(o.s)?o.s:10,m=String(o.m||"").padEnd(sz*sz,".");let g="";for(let a=0;a<MG;a++)for(let b=0;b<MG;b++){const ch=m[Math.floor(b*sz/MG)*sz+Math.floor(a*sz/MG)];g+=ch==="#"?"3":ch==="^"?"2":ch==="D"?"1":"0"}return g}
function genArena(seed){const R=rng(seed);arena.clear();GRID=[...Array(N)].map(()=>Array(N).fill(0));
 BASES=[...Array(8)].map((_,k)=>{const a=k/8*TAU+Math.PI/8;return{x:Math.cos(a)*10.3,z:Math.sin(a)*10.3}});PADS=[...Array(4)].map((_,k)=>{const a=k/4*TAU;return{x:Math.cos(a)*5.6,z:Math.sin(a)*5.6,b:null,t:3+k*2}});
 const free=(x,z)=>Math.hypot(x,z)<2.2||BASES.some(b=>Math.hypot(b.x-x,b.z-z)<2.4)||PADS.some(p=>Math.hypot(p.x-x,p.z-z)<1.3);
 /* дзеркальні перешкоди (чесно для всіх) */
 if(D&&D.map&&D.map.g&&D.map.g.length===MG*MG){mapToGrid(D.map.g,free)}else{
 const kinds=[];for(let n=0;n<9;n++){const x=Math.floor(R()*11)+1,z=Math.floor(R()*11)+1,t=R()<.45?"crate":R()<.6?"rock":"wall",len=t==="wall"?2+Math.floor(R()*3):1,dir=R()<.5;kinds.push({x,z,t,len,dir})}
 kinds.forEach(o=>{for(let l=0;l<o.len;l++){const bx=o.x+(o.dir?l:0),bz=o.z+(o.dir?0:l);[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>{const i=Math.floor(sx*(bx-.5)+HALF),j=Math.floor(sz*(bz-.5)+HALF);if(i<1||j<1||i>=N-1||j>=N-1)return;const cx=i-HALF+.5,cz=j-HALF+.5;if(free(cx,cz))return;GRID[i][j]=o.t==="wall"?3:o.t==="rock"?2:1})}});
 }
 /* перевірка зв'язності: усі бази й центр досяжні */
 const seen=[...Array(N)].map(()=>Array(N).fill(0)),q=[cellOf(0,0)];seen[q[0][0]][q[0][1]]=1;while(q.length){const[i,j]=q.shift();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const u=i+a,v=j+b;if(u<1||v<1||u>=N-1||v>=N-1||seen[u][v]||GRID[u][v])return;seen[u][v]=1;q.push([u,v])})}
 if(BASES.some(b=>{const[i,j]=cellOf(b.x,b.z);return!seen[i][j]})){if(D&&D.map&&D.map.g){carvePaths();}else return genArena(seed+7)}
 /* земля */
 const isl=mesh(new THREE.CylinderGeometry(19,13,5,40),mat("#5c4a3d",{roughness:.95}),[0,-2.6,0]);arena.add(isl);
 const tg=new THREE.BoxGeometry(.98,.3,.98),cnt=N*N,inst=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({roughness:.85}),cnt),m4=new THREE.Matrix4(),c=new THREE.Color();let k=0;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=i-HALF+.5,z=j-HALF+.5;m4.makeTranslation(x,-.15-((i*7+j*13)%5)*.012,z);inst.setMatrixAt(k,m4);c.set((i+j)%2?"#69db7c":"#5fcf72");if(Math.hypot(x,z)<2.2)c.set((i+j)%2?"#ffe066":"#ffd43b");inst.setColorAt(k,c);k++}arena.add(inst);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const t=GRID[i][j];if(!t)continue;const x=i-HALF+.5,z=j-HALF+.5;
  if(t===1){arena.add(mesh(Gm.box,mat("#c0874f",{roughness:.8}),[x,.42,z],[.86,.86,.86]),mesh(Gm.box,mat("#8d5524"),[x,.42,z],[.9,.12,.9]))}
  if(t===2){arena.add(mesh(Gm.ico,mat("#868e96",{roughness:.9,flatShading:true}),[x,.4,z],[.6,.55,.6],[i,j,0]))}
  if(t===3){arena.add(mesh(Gm.box,mat("#adb5bd",{roughness:.7}),[x,.7,z],[.98,1.4,.98]),mesh(Gm.box,mat("#74c0fc",{emissive:"#339af0",emissiveIntensity:.8}),[x,1.42,z],[1,.06,1]))}}
 /* огорожа-силові поля */
 for(let s=0;s<4;s++){const w=mesh(Gm.box,new THREE.MeshBasicMaterial({color:"#4dabf7",transparent:true,opacity:.18}),[0,.6,0],[N,1.2,.06]);w.rotation.y=s*Math.PI/2;w.position.set(s===1?HALF:s===3?-HALF:0,.6,s===0?HALF:s===2?-HALF:0);arena.add(w)}
 /* п'єдестал прапора й бонусні майданчики */
 arena.add(mesh(new THREE.CylinderGeometry(1,1.2,.25,32),mat("#ffd43b",{metalness:.5,roughness:.3}),[0,.05,0]));
 PADS.forEach(p=>{arena.add(mesh(new THREE.CylinderGeometry(.7,.75,.12,32),mat("#e9ecef",{metalness:.5}),[p.x,.02,p.z]),mesh(Gm.tor,mat("#b197fc",{emissive:"#7950f2",emissiveIntensity:1.5}),[p.x,.1,p.z],[.62,.62,.6],[Math.PI/2,0,0]))});
}
const BONUS={heal:{e:"🔧",c:"#51cf66"},turbo:{e:"⚡",c:"#fcc419"},shield:{e:"🛡️",c:"#4dabf7"},power:{e:"💥",c:"#ff6b6b"}};
const emojiTex={};function eTex(e){if(emojiTex[e])return emojiTex[e];const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");x.font="100px serif";x.textAlign="center";x.textBaseline="middle";x.fillText(e,64,72);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return emojiTex[e]=t}

/* ===================== симуляція бою ===================== */
function statsOf(b){const s=b.stats,ch=b.chassis,w=b.weapon;let hp=90+s.hp*24,spd=1.8+s.spd*.42,dmg=3+s.pow*1.5,rg=3+s.rng*1.1,rate=.75+s.rng*.07,rad=5+s.rad*1.6,cd=15-s.en*1.3,sh=s.sh*.045;
 if(ch==="tracks"){hp*=1.15;spd*=.9}if(ch==="hover"){spd*=1.15;hp*=.9}if(ch==="legs")rad*=1.1;
 if(w==="laser"){dmg*=.75;rg+=1;rate*=.9}if(w==="hammer"){rg=1.7;dmg*=2;rate=.8}if(w==="rockets"){dmg*=1.4;rate*=1.6}
 return{hp:Math.round(hp),spd,dmg,rg,rate,rad,cd:Math.max(3.5,cd),sh}}
function makeBot(def,k,isMe){const st=statsOf(def),B=BASES[k];const P=buildBot(def);arena.add(P.root);P.root.position.set(B.x,0,B.z);
 return{def,k,me:isMe,st,P,x:B.x,z:B.z,dir:Math.atan2(-B.x,-B.z),hp:st.hp,alive:true,cool:Math.random()*.5,abl:st.cd*.5,path:[],pathT:0,pTarget:null,hitT:-9,stun:0,cloak:0,dome:0,buff:{},kills:0,dmg:0,caps:0,deathT:null,respawn:0,fired:{},rule:-1,act:"",abUsed:0,stuck:0}}
function startBattle(opts){touch();const mode=opts.mode,dur=opts.dur,team=mode==="team";genArena(opts.seed||((Math.random()*1e9)|0));arena.visible=true;show.visible=false;
 const defs=opts.defs;let cnt=[0,0];const tof=opts.teamOf||((d,i)=>i<Math.ceil(defs.length/2)?0:1);
 const bots=defs.map((d,i)=>{if(!team)return makeBot(d,i,!!d.__me);const t=tof(d,i),k=TB[t][cnt[t]++%4];const b=makeBot(d,k,!!d.__me);b.team=t;b.P.root.add(mesh(Gm.tor,mat(TEAMC[t],{emissive:TEAMC[t],emissiveIntensity:1.2}),[0,.06,0],[.85,.85,.6],[Math.PI/2,0,0]));return b});
 flagObj=new THREE.Group();flagObj.add(mesh(Gm.cyl,mat("#dee2e6",{metalness:.7}),[0,.9,0],[.04,1.8,.04]));const cloth=new THREE.Mesh(new THREE.PlaneGeometry(.8,.5,10,4),mat("#ffd43b",{side:THREE.DoubleSide,emissive:"#fab005",emissiveIntensity:.4}));cloth.position.set(.42,1.5,0);flagObj.add(cloth);flagObj.userData.cloth=cloth;arena.add(flagObj);flagObj.visible=mode==="flag"||team;
 const bases=bots.map(bt=>{const b=BASES[bt.k],cc=team?TEAMC[bt.team]:bt.def.color;const g=new THREE.Group();g.position.set(b.x,0,b.z);g.add(mesh(Gm.circ,new THREE.MeshBasicMaterial({color:cc,transparent:true,opacity:.55}),[0,.02,0],[1.4,1.4,1],[-Math.PI/2,0,0]),mesh(Gm.tor,mat(cc,{emissive:cc,emissiveIntensity:.8}),[0,.05,0],[1.4,1.4,.5],[Math.PI/2,0,0]));
  const pole=mesh(Gm.cyl,mat("#dee2e6"),[-1.1,1.1,0],[.04,2.2,.04]);g.add(pole);const ban=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({map:faceTex(bt.def.face,bt.def.color),side:THREE.DoubleSide}));ban.position.set(-.6,1.75,0);g.add(ban);arena.add(g);return g});
 PADS.forEach(p=>{p.b=null;p.t=2+Math.random()*4;if(p.m){p.m=null}});
 sim={mode,dur,t:0,bots,tscore:[0,0],tour:opts.tour||null,silent:!!opts.silent,proj:[],mines:[],flag:{x:0,z:0,carrier:null},feed:[],say:"",sayT:0,over:false,speed:1,rec:opts.rec,focus:null,focusT:0,cam:opts.camMode||"auto",events:0,firstBlood:false,opts};
 if(opts.silent)return;phase="fight";showPanel();pauseBtn(false);say(team?"🔴 Червоні проти 🔵 синіх!":"Роботи на позиціях!");setTimeout(()=>say("Три, два, один… БІЙ! ⚔️"),900);snd(440,.15,"square",.06);
}
function say(t){if(!sim)return;sim.say=t;sim.sayT=3}
function feed(t,c){if(!sim)return;sim.feed.unshift({t,c,T:5});if(sim.feed.length>5)sim.feed.pop()}
const foe=(a,o)=>a!==o&&(a.team==null||a.team!==o.team);
const enemies=b=>sim.bots.filter(o=>o.alive&&foe(b,o));
const allies=b=>sim.bots.filter(o=>o!==b&&o.alive&&b.team!=null&&o.team===b.team);
const FL=()=>sim&&(sim.mode==="flag"||sim.mode==="team");
const TB=[[2,3,4,5],[6,7,0,1]];
function homeOf(b){if(b.team==null)return BASES[b.k];return TB[b.team].map(k=>BASES[k]).sort((p,q)=>Math.hypot(p.x-b.x,p.z-b.z)-Math.hypot(q.x-b.x,q.z-b.z))[0]}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function los(a,b){const d=dist(a,b),n=Math.ceil(d/.4);for(let i=1;i<n;i++){const x=lerp(a.x,b.x,i/n),z=lerp(a.z,b.z,i/n);if(blocked(x,z))return false}return true}
function visible(b){return enemies(b).filter(o=>o.cloak<=0&&dist(b,o)<=b.st.rad*(b.def.chassis==="legs"?1:1))}
function nearest(b,list){let m=null,d=1e9;list.forEach(o=>{const v=dist(b,o);if(v<d){d=v;m=o}});return m}
function cond(b,c){const vis=visible(b);switch(c){
 case"lowhp":return b.hp<b.st.hp*.3;case"hit":return sim.t-b.hitT<1.5;case"see":return vis.length>0;
 case"inrange":return vis.some(o=>dist(b,o)<=b.st.rg&&los(b,o));case"many":return vis.filter(o=>dist(b,o)<6).length>=2;
 case"carry":return FL()&&sim.flag.carrier===b;case"enemyflag":return FL()&&!!sim.flag.carrier&&foe(b,sim.flag.carrier);case"allyhit":return allies(b).some(a=>sim.t-a.hitT<1.5&&dist(a,b)<b.st.rad*1.3);
 case"flagfree":return FL()&&!sim.flag.carrier;case"bonus":return PADS.some(p=>p.b&&Math.hypot(p.x-b.x,p.z-b.z)<b.st.rad);
 case"ready":return b.abl<=0;case"always":return true}return false}
/* пошук шляху A* по сітці */
function path(b,tx,tz){const[si,sj]=cellOf(b.x,b.z),[ti,tj]=cellOf(tx,tz);if(si===ti&&sj===tj)return[{x:tx,z:tz}];
 const key=(i,j)=>i*N+j,open=[[si,sj]],g={},f={},from={};g[key(si,sj)]=0;f[key(si,sj)]=Math.hypot(ti-si,tj-sj);const closed=new Set();let it=0;
 while(open.length&&it++<900){let bi=0;for(let k=1;k<open.length;k++)if(f[key(...open[k])]<f[key(...open[bi])])bi=k;const[i,j]=open.splice(bi,1)[0],ck=key(i,j);if(i===ti&&j===tj)break;closed.add(ck);
  for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=i+a,v=j+c;if(u<0||v<0||u>=N||v>=N)continue;if(GRID[u][v]&&!(u===ti&&v===tj))continue;if(a&&c&&(GRID[i+a][j]||GRID[i][j+c]))continue;const nk=key(u,v);if(closed.has(nk))continue;
   const ng=g[ck]+(a&&c?1.414:1);if(g[nk]===undefined||ng<g[nk]){g[nk]=ng;f[nk]=ng+Math.hypot(ti-u,tj-v);from[nk]=ck;if(!open.some(o=>o[0]===u&&o[1]===v))open.push([u,v])}}}
 const res=[];let c=key(ti,tj);if(from[c]===undefined)return[{x:tx,z:tz}];while(c!==key(si,sj)&&c!==undefined){res.unshift({x:Math.floor(c/N)-HALF+.5,z:c%N-HALF+.5});c=from[c]}res[res.length-1]={x:tx,z:tz};return res}
function goTo(b,tx,tz){if(!b.pTarget||Math.hypot(b.pTarget.x-tx,b.pTarget.z-tz)>1.2||sim.t>b.pathT){b.path=path(b,tx,tz);b.pTarget={x:tx,z:tz};b.pathT=sim.t+.7}}
function act(b,a,dt){const vis=visible(b);let tgt=null,shoot=false;b.goal=null;
 switch(a){
 case"attack":tgt=nearest(b,vis);shoot=true;break;
 case"weak":tgt=vis.reduce((m,o)=>!m||o.hp<m.hp?o:m,null);shoot=true;break;
 case"chase":tgt=sim.flag.carrier&&foe(b,sim.flag.carrier)?sim.flag.carrier:nearest(b,vis);shoot=true;if(tgt)b.goal={x:tgt.x,z:tgt.z};break;
 case"flag":if(!sim.flag.carrier)b.goal={x:sim.flag.x,z:sim.flag.z};break;
 case"home":{const h=homeOf(b);b.goal={x:h.x,z:h.z};break}
 case"help":{const a=allies(b).filter(a=>sim.t-a.hitT<1.5).sort((p,q)=>dist(b,p)-dist(b,q))[0];if(a){tgt=nearest(a,enemies(b).filter(o=>dist(a,o)<b.st.rad));shoot=true;if(!tgt)b.goal={x:a.x,z:a.z}}break}
 case"bonus":{const p=PADS.filter(p=>p.b).sort((p,q)=>Math.hypot(p.x-b.x,p.z-b.z)-Math.hypot(q.x-b.x,q.z-b.z))[0];if(p)b.goal={x:p.x,z:p.z};break}
 case"ability":if(b.abl<=0)useAbility(b,nearest(b,vis));break;
 case"flee":{const e=nearest(b,enemies(b));if(e){const a2=Math.atan2(b.x-e.x,b.z-e.z);b.goal={x:clamp(b.x+Math.sin(a2)*5,-HALF+1,HALF-1),z:clamp(b.z+Math.cos(a2)*5,-HALF+1,HALF-1)}}break}
 case"cover":{const e=nearest(b,enemies(b))||{x:0,z:0};let best=null,bd=1e9;for(let i=1;i<N-1;i++)for(let j=1;j<N-1;j++){if(!GRID[i][j])continue;const ox=i-HALF+.5,oz=j-HALF+.5,an=Math.atan2(ox-e.x,oz-e.z),cx=ox+Math.sin(an)*1,cz=oz+Math.cos(an)*1;if(blocked(cx,cz))continue;const d=Math.hypot(cx-b.x,cz-b.z);if(d<bd){bd=d;best={x:cx,z:cz}}}if(best)b.goal=best;break}
 case"repair":b.hp=Math.min(b.st.hp,b.hp+5*dt);b.repairing=true;break;
 case"patrol":{if(!b.wp||Math.hypot(b.wp.x-b.x,b.wp.z-b.z)<1||sim.t>b.wpT){let x,z,k=0;do{x=(Math.random()-.5)*20;z=(Math.random()-.5)*20}while(blocked(x,z)&&k++<20);b.wp={x,z};b.wpT=sim.t+6}b.goal=b.wp;shoot=true;tgt=nearest(b,vis);if(tgt&&dist(b,tgt)>b.st.rg)tgt=null;break}}
 if(tgt&&(a==="attack"||a==="weak"||a==="chase"||a==="help")){const d=dist(b,tgt);if(d>b.st.rg*.85||!los(b,tgt))b.goal={x:tgt.x,z:tgt.z};else{b.goal=null;b.face=Math.atan2(tgt.x-b.x,tgt.z-b.z)}}
 if(shoot&&tgt&&dist(b,tgt)<=b.st.rg&&los(b,tgt))fire(b,tgt);}
function useAbility(b,t){b.abl=b.st.cd;b.abUsed++;const a=b.def.abl;
 if(a==="dash"){const an=t?Math.atan2(t.x-b.x,t.z-b.z):b.dir;for(let s=4;s>0;s-=.5){const nx=b.x+Math.sin(an)*s,nz=b.z+Math.cos(an)*s;if(!blocked(nx,nz)){burst(b.x,.6,b.z,["#fff","#74c0fc"],10,3,.5,.6);b.x=nx;b.z=nz;break}}}
 if(a==="dome")b.dome=3;if(a==="cloak")b.cloak=4;if(a==="repair"){b.hp=Math.min(b.st.hp,b.hp+60);burst(b.x,1,b.z,["#51cf66","#b2f2bb"],14,2.5,.8,.5)}
 if(a==="mine"){const m=mesh(Gm.sph,mat("#212529",{emissive:"#fa5252",emissiveIntensity:1.2}),[b.x,.15,b.z],[.25,.12,.25]);arena.add(m);sim.mines.push({x:b.x,z:b.z,o:b,m,arm:1})}
 if(a==="emp"){enemies(b).forEach(o=>{if(dist(b,o)<4.5){o.stun=2}});burst(b.x,.8,b.z,["#74c0fc","#fff","#4dabf7"],24,6,.6,.7);snd(120,.4,"sawtooth",.08,40)}
 if(b.me||Math.random()<.4)feed(`${ABIL[a].e} ${b.def.name}: ${ABIL[a].n}!`,b.def.color);snd(700,.18,"triangle",.06,1400)}
function fire(b,t){if(b.cool>0||b.stun>0)return;b.cool=b.st.rate;b.face=Math.atan2(t.x-b.x,t.z-b.z);b.faceT=sim.t;const w=b.def.weapon,dm=b.st.dmg*(b.buff.power>sim.t?1.5:1);
 if(w==="laser"||w==="hammer"){hit(t,dm,b);sim.beams=sim.beams||[];const beam=mesh(Gm.cyl,new THREE.MeshBasicMaterial({color:w==="laser"?"#ff6b6b":"#fff3bf",transparent:true,opacity:.9}),[0,0,0],[.05,1,.05]);
  const A=new THREE.Vector3(b.x,1,b.z),Bv=new THREE.Vector3(t.x,1,t.z);beam.position.copy(A).lerp(Bv,.5);beam.scale.y=A.distanceTo(Bv);beam.lookAt(Bv);beam.rotateX(Math.PI/2);if(w==="hammer")beam.visible=false;arena.add(beam);sim.beams.push({m:beam,l:.12});
  burst(t.x,1,t.z,w==="laser"?["#ff8787","#fff"]:["#ffd43b","#fff"],w==="hammer"?10:5,3,.35,.45);snd(w==="laser"?1200:160,.12,w==="laser"?"sawtooth":"square",.04,w==="laser"?400:60);return}
 const an=Math.atan2(t.x-b.x,t.z-b.z),sp=w==="rockets"?8:15;const m=mesh(Gm.sph,new THREE.MeshBasicMaterial({color:w==="rockets"?"#ffa94d":b.def.color}),[b.x,1,b.z],w==="rockets"?.16:.12);arena.add(m);
 sim.proj.push({x:b.x+Math.sin(an)*.7,z:b.z+Math.cos(an)*.7,vx:Math.sin(an)*sp,vz:Math.cos(an)*sp,dm,o:b,m,l:b.st.rg/sp+.15,splash:w==="rockets"?1.6:0});snd(w==="rockets"?220:600,.08,"square",.03,w==="rockets"?120:300)}
function hit(t,dm,o){if(!t.alive)return;if(t.dome>0){burst(t.x,1,t.z,["#74c0fc"],4,2,.3,.4);return}const red=t.st.sh+(t.buff.shield>sim.t?.35:0);const d=dm*(1-Math.min(.7,red));t.hp-=d;t.hitT=sim.t;o.dmg+=d;
 if(t.hp<=0)kill(t,o)}
function kill(t,o){t.alive=false;t.deathT=sim.t;t.hp=0;if(o&&o!==t){o.kills++;if(o.team!=null&&sim.tscore)sim.tscore[o.team]+=25}boom();burst(t.x,1,t.z,["#ff922b","#ffd43b","#fa5252","#fff"],34,7,.9,.8);t.P.root.visible=false;
 if(sim.flag.carrier===t){sim.flag.carrier=null;sim.flag.x=t.x;sim.flag.z=t.z;feed(`🚩 ${t.def.name} загубив прапор!`,"#ffd43b")}
 feed(`💥 ${o?o.def.name:"?"} → ${t.def.name}`,o?o.def.color:"#fff");
 if(!sim.firstBlood){sim.firstBlood=true;say(`Перша перемога: ${o.def.name}!`)}else if(o&&o.kills===3)say(`${o.def.name} — справжній чемпіон! Уже 3 перемоги!`);else if(Math.random()<.5)say(`${t.def.name} вибуває!`);
 if(FL())t.respawn=sim.t+5;sim.focus={x:t.x,z:t.z};sim.focusT=sim.t+2.5}
const ruleOk=(b,r)=>cond(b,r.c)!==!!r.n&&(!r.c2||cond(b,r.c2)!==!!r.n2);
function tick(dt){const S=sim;S.t+=dt;
 /* бонуси */
 PADS.forEach(p=>{if(!p.b&&S.t>p.t){const ks=Object.keys(BONUS);p.b=ks[Math.floor(Math.random()*ks.length)];const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:eTex(BONUS[p.b].e)}));sp.scale.setScalar(.9);sp.position.set(p.x,1,p.z);arena.add(sp);p.m=sp}});
 S.bots.forEach(b=>{
  if(!b.alive){if(FL()&&b.respawn&&S.t>b.respawn){b.alive=true;b.hp=b.st.hp;b.x=BASES[b.k].x;b.z=BASES[b.k].z;b.P.root.visible=true;b.respawn=0;burst(b.x,1,b.z,["#fff",b.def.color],16,3,.6,.6)}return}
  b.cool-=dt;b.abl-=dt;b.stun-=dt;b.cloak-=dt;b.dome-=dt;b.repairing=false;
  if(b.stun>0){b.act="😵 оглушений";return}
  /* правила згори донизу */
  let r=-1;const rules=b.def.rules;for(let i=0;i<rules.length;i++){if(ruleOk(b,rules[i])){r=i;break}}
  if(b.me&&!S.silent){const tr=b.tr||(b.tr={ok:{},sh:{},idle:0,alive:0});tr.alive+=dt;if(r<0)tr.idle+=dt;else{tr.ok[r]=(tr.ok[r]||0)+dt;for(let j=r+1;j<rules.length;j++)if(ruleOk(b,rules[j])){tr.ok[j]=(tr.ok[j]||0)+dt;const q=tr.sh[j]||(tr.sh[j]={});q[r]=(q[r]||0)+dt}}}
  b.rule=r;if(r>=0){b.fired[r]=(b.fired[r]||0)+dt;b.act=rules[r].a;act(b,rules[r].a,dt)}else{b.act="";b.goal=null}
  /* рух */
  const spd=b.st.spd*(b.buff.turbo>S.t?1.5:1)*(S.flag.carrier===b?.7:1);
  if(b.goal&&!b.repairing){goTo(b,b.goal.x,b.goal.z);let wp=b.path[0];while(wp&&Math.hypot(wp.x-b.x,wp.z-b.z)<.35&&b.path.length>1){b.path.shift();wp=b.path[0]}
   if(wp){const an=Math.atan2(wp.x-b.x,wp.z-b.z);let nx=b.x+Math.sin(an)*spd*dt,nz=b.z+Math.cos(an)*spd*dt;
    S.bots.forEach(o=>{if(o!==b&&o.alive){const d=Math.hypot(o.x-nx,o.z-nz);if(d<.9&&d>0){nx+=(nx-o.x)/d*(.9-d)*.5;nz+=(nz-o.z)/d*(.9-d)*.5}}});
    if(!blocked(nx,nz)){b.x=nx;b.z=nz}else if(!blocked(nx,b.z))b.x=nx;else if(!blocked(b.x,nz))b.z=nz;b.dir=b.face!=null&&S.t-b.faceT<.4?b.face:an;b.moving=true}else b.moving=false}else b.moving=false;
  if(b.face!=null&&!b.moving)b.dir=b.face;
  /* прапор, бонуси, міни */
  if(FL()){if(!S.flag.carrier&&Math.hypot(S.flag.x-b.x,S.flag.z-b.z)<.9){S.flag.carrier=b;feed(`🚩 ${b.def.name} схопив прапор!`,b.def.color);say(`${b.def.name} несе прапор!`);snd(880,.2,"triangle",.07,1320)}
   if(S.flag.carrier===b){S.flag.x=b.x;S.flag.z=b.z;const hb=homeOf(b);if(Math.hypot(hb.x-b.x,hb.z-b.z)<1.4){b.caps++;if(b.team!=null)S.tscore[b.team]+=100;S.flag={x:0,z:0,carrier:null};feed(`🏁 ${b.def.name} заніс прапор! (${b.caps})`,b.def.color);say(`ГОЛ! ${b.def.name} заробляє 100 очок!`);burst(b.x,1.5,b.z,["#ffd43b","#fff","#51cf66"],40,6,1.2,.6);snd(523,.15,"triangle",.07);setTimeout(()=>snd(784,.3,"triangle",.07),120)}}}
  PADS.forEach(p=>{if(p.b&&Math.hypot(p.x-b.x,p.z-b.z)<.9){const k=p.b;if(k==="heal")b.hp=Math.min(b.st.hp,b.hp+45);else b.buff[k]=S.t+6;arena.remove(p.m);p.m=null;p.b=null;p.t=S.t+10+Math.random()*6;burst(p.x,1,p.z,[BONUS[k].c,"#fff"],14,3,.6,.5);snd(990,.12,"sine",.06,1500);if(b.me)feed(`${BONUS[k].e} ${b.def.name} взяв бонус`,BONUS[k].c)}});
 });
 S.mines.forEach(mn=>{if(mn.done)return;mn.arm-=dt;if(mn.arm>0)return;S.bots.forEach(o=>{if(!mn.done&&o.alive&&foe(mn.o,o)&&Math.hypot(o.x-mn.x,o.z-mn.z)<1.1){mn.done=1;arena.remove(mn.m);hit(o,45,mn.o);burst(mn.x,.5,mn.z,["#ff922b","#fff"],20,5,.6,.7);boom()}})});
 for(let i=S.proj.length-1;i>=0;i--){const p=S.proj[i];p.x+=p.vx*dt;p.z+=p.vz*dt;p.l-=dt;p.m.position.set(p.x,1,p.z);let done=p.l<=0||blocked(p.x,p.z);
  if(!done)for(const o of S.bots){if(foe(p.o,o)&&o.alive&&Math.hypot(o.x-p.x,o.z-p.z)<.62){done=true;break}}
  if(done){if(p.splash){S.bots.forEach(o=>{if(foe(p.o,o)&&o.alive&&Math.hypot(o.x-p.x,o.z-p.z)<p.splash)hit(o,p.dm,p.o)});burst(p.x,1,p.z,["#ff922b","#ffd43b"],14,4,.5,.6)}
   else{const o=S.bots.find(o=>foe(p.o,o)&&o.alive&&Math.hypot(o.x-p.x,o.z-p.z)<.62);if(o)hit(o,p.dm,p.o);burst(p.x,1,p.z,[p.o.def.color,"#fff"],5,2,.3,.35)}arena.remove(p.m);S.proj.splice(i,1)}}
 const alive=S.bots.filter(b=>b.alive);
 if(S.t>=S.dur||(!FL()&&alive.length<=1))end();}
function scoreOf(b){const S=sim;if(S.mode==="survival")return(b.alive?1e6+b.hp:b.deathT*100);if(FL())return b.caps*100+b.kills*25+b.dmg*.1;return b.kills*100+(b.alive?50:0)+b.dmg*.1}
function standings(){return sim.bots.slice().sort((a,b)=>scoreOf(b)-scoreOf(a))}
function end(){const S=sim;if(S.over)return;S.over=true;const st=standings();const me=S.bots.find(b=>b.me);const tw=S.mode==="team"?(S.tscore[0]===S.tscore[1]?-1:S.tscore[0]>S.tscore[1]?0:1):null;S.tw=tw;
 if(S.silent){tourDone(S,st);return}
 say(S.mode==="team"?(tw<0?"Нічия! Обидві команди молодці!":`🏆 Перемогли ${TEAMN[tw]}!`):`🏆 Перемога: ${st[0].def.name}!`);burst(0,3,0,["#ffd43b","#ff6b6b","#51cf66","#4dabf7","#cc5de8"],60,9,2,.5);snd(523,.2,"triangle",.07);setTimeout(()=>snd(659,.2,"triangle",.07),150);setTimeout(()=>snd(784,.4,"triangle",.07),300);
 if(me&&!CLASS_MODE){const place=st.indexOf(me)+1,R=D.rules;const used=Object.keys(me.fired).map(Number);
  L.battles.push({t:Date.now(),mode:S.mode,n:S.bots.length,place,kills:me.kills,caps:me.caps,dmg:Math.round(me.dmg),surv:Math.round(me.alive?S.t:me.deathT),alive:me.alive,dur:Math.round(S.t),rules:R.length,team:me.team,teamWin:tw!=null&&tw===me.team,tour:!!S.tour,conds:[...new Set(R.map(r=>r.c))].length,used,ab:me.abUsed,prog:progHash(R),top:R[0]?rk(R[0])+">"+R[0].a:"",fired:me.fired,cx:R.map((r,i)=>isAdv(r)?i:-1).filter(i=>i>=0)});
  if(L.battles.length>20)L.battles.shift();L.progs[progHash(R)]=1;save();chk()}
 setTimeout(()=>{if(S.rec)S.rec.stop();if(S.tour)tourDone(S,st);else showResults()},2600)}

/* ===================== рендер ===================== */
const camT={p:new THREE.Vector3(0,7,11),l:new THREE.Vector3(0,1.2,0)},camL=new THREE.Vector3(0,1.2,0);camera.position.copy(camT.p);
let last=performance.now(),acc=0;
function hpColor(k){return k>.6?"#51cf66":k>.3?"#fcc419":"#fa5252"}
function rr(x,y,w,h,r){octx.beginPath();octx.moveTo(x+r,y);octx.arcTo(x+w,y,x+w,y+h,r);octx.arcTo(x+w,y+h,x,y+h,r);octx.arcTo(x,y+h,x,y,r);octx.arcTo(x,y,x+w,y,r);octx.closePath()}
function loop(){const now=performance.now(),rdt=Math.min(.1,(now-last)/1000);last=now;const t=now/1000;
 if(phase==="fight"&&sim&&!sim.over&&!sim.paused){acc+=rdt*sim.speed;let n=0;while(acc>=.05&&n++<12){tick(.05);acc-=.05}}
 stepPT(rdt);
 if(sim&&sim.beams)for(let i=sim.beams.length-1;i>=0;i--){const b=sim.beams[i];b.l-=rdt;b.m.material.opacity=Math.max(0,b.l/.12);if(b.l<=0){arena.remove(b.m);sim.beams.splice(i,1)}}
 if(sim){sim.bots.forEach(b=>{const P=b.P;P.root.position.x=lerp(P.root.position.x,b.x,.35);P.root.position.z=lerp(P.root.position.z,b.z,.35);let d=b.dir-P.root.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));P.root.rotation.y+=d*.25;
   P.body.position.y=(b.def.chassis==="hover"?.12+Math.sin(t*4+b.k)*.08:0)+(b.moving&&b.def.chassis==="legs"?Math.abs(Math.sin(t*10))*.08:0);
   P.wheels.forEach(w=>{if(b.moving)w.rotation.x+=rdt*12});P.legs.forEach((l,i)=>l.rotation.x=b.moving?Math.sin(t*10+i*Math.PI)*.5:0);if(P.hov)P.hov.rotation.z+=rdt*3;
   P.dome.visible=b.dome>0;P.root.traverse(o=>{if(o.isMesh&&o!==P.dome&&o.material&&o.material.transparent!==undefined){}});P.body.visible=!(b.cloak>0&&Math.sin(t*20)>0&&!b.me)||b.me;if(b.cloak>0)P.body.position.y+=0;
   P.arm.rotation.x=b.cool>b.st.rate-.12?-.35:0;P.head.rotation.z=b.stun>0?Math.sin(t*20)*.2:0});
  if(flagObj&&FL()){const c=sim.flag.carrier;flagObj.position.set(c?c.P.root.position.x:sim.flag.x,c?1.6:0,c?c.P.root.position.z:sim.flag.z);const cl=flagObj.userData.cloth,pa=cl.geometry.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i);pa.setZ(i,Math.sin(x*6+t*6)*.08*(x+.4))}pa.needsUpdate=true}
  PADS.forEach(p=>{if(p.m){p.m.position.y=1+Math.sin(t*3)*.15}});
  /* камера */
  const me=sim.bots.find(b=>b.me&&b.alive);
  if(sim.cam==="me"&&me){camT.p.set(me.x-Math.sin(me.dir)*5.5,4.2,me.z-Math.cos(me.dir)*5.5);camT.l.set(me.x,1,me.z)}
  else if(sim.cam==="over"){const a=t*.08;camT.p.set(Math.sin(a)*20,18,Math.cos(a)*20);camT.l.set(0,0,0)}
  else{let f=sim.focus&&sim.t<sim.focusT?sim.focus:null;if(!f){const fl=sim.mode==="flag"&&sim.flag.carrier;const al=sim.bots.filter(b=>b.alive);f=fl?{x:sim.flag.x,z:sim.flag.z}:al.length?{x:al.reduce((s,b)=>s+b.x,0)/al.length,z:al.reduce((s,b)=>s+b.z,0)/al.length}:{x:0,z:0}}
   const a=t*.12;camT.p.set(f.x*.6+Math.sin(a)*14,13,f.z*.6+Math.cos(a)*14);camT.l.set(f.x*.8,0,f.z*.8)}
 } else if(show.visible){const a=t*.5;if(showBot)showBot.root.rotation.y=RM?.45:Math.sin(a*1.1)*.95;camT.p.set(0,2.1,PH?5:5.4);camT.l.set(0,PH?1.05:1.15,0);if(showBot){showBot.wheels.forEach(w=>w.rotation.x+=rdt*2);if(showBot.hov)showBot.hov.rotation.z+=rdt*3;showBot.body.position.y=showBot.hov?.12+Math.sin(t*3)*.08:0}}
 camera.position.lerp(camT.p,.05);camL.lerp(camT.l,.06);camera.lookAt(camL);
 renderer.render(scene,camera);octx.drawImage(renderer.domElement,0,0,W,H);
 if(sim&&phase!=="build"&&arena.visible)overlay();
 else if(show.visible&&phase!=="fight"){octx.save();octx.fillStyle="#fff";octx.font=`800 ${PH?44:38}px Unbounded, Nunito, sans-serif`;octx.textAlign="center";octx.shadowColor="#000";octx.shadowBlur=12;octx.fillText(champName?"🏆 "+champName:(D.bot.name||"Мій робот"),W/2,70);octx.font=`700 ${PH?31:22}px Nunito, sans-serif`;octx.fillText(champName?"ЧЕМПІОН ТУРНІРУ":`${CHASSIS[D.bot.chassis].e} ${CHASSIS[D.bot.chassis].n} · ${WEAPONS[D.bot.weapon].e} ${WEAPONS[D.bot.weapon].n} · ${ABIL[D.bot.abl].e} ${ABIL[D.bot.abl].n}`,W/2,PH?116:108);octx.restore()}
 requestAnimationFrame(loop)}
function overlay(){const S=sim;const v=new THREE.Vector3();
 S.bots.forEach(b=>{if(!b.alive)return;v.set(b.P.root.position.x,b.P.lift+1.9,b.P.root.position.z).project(camera);if(v.z>1)return;const X=(v.x+1)/2*W,Y=(1-v.y)/2*H,U=PH?1.75:1.25,x=0,y=0,k=Math.max(0,b.hp/b.st.hp);
  octx.save();octx.translate(X,Y);octx.scale(U,U);octx.font="800 15px Nunito, sans-serif";octx.textAlign="center";const w=Math.max(70,octx.measureText(b.def.name).width+16);octx.fillStyle="rgba(0,0,0,.55)";rr(x-w/2,y-34,w,36,8);octx.fill();
  octx.fillStyle=b.me?"#ffd43b":b.team!=null?(b.team?"#a5d8ff":"#ffc9c9"):"#fff";octx.fillText((b.me?"⭐ ":"")+b.def.name,x,y-19);octx.fillStyle="#343a40";octx.fillRect(x-w/2+6,y-11,w-12,6);octx.fillStyle=hpColor(k);octx.fillRect(x-w/2+6,y-11,(w-12)*k,6);
  if(S.flag.carrier===b){octx.font="24px serif";octx.fillText("🚩",x+w/2+12,y-10)}if(b.dome>0||b.stun>0){octx.font="18px serif";octx.fillText(b.stun>0?"💫":"🫧",x-w/2-12,y-12)}octx.restore()});
 /* таймер і режим */
 const left=Math.max(0,S.dur-S.t);octx.save();if(PH){octx.save();octx.translate(-W/2*1.5+190,0);octx.scale(1.5,1.5)}octx.fillStyle="rgba(0,0,0,.6)";rr(W/2-120,12,240,52,26);octx.fill();octx.fillStyle=left<20?"#ff8787":"#fff";octx.font="800 30px Unbounded, Nunito, sans-serif";octx.textAlign="center";octx.fillText(`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,"0")}`,W/2,50);
 octx.font="800 14px Nunito, sans-serif";octx.fillStyle="#fff";if(PH)octx.restore();else octx.fillText(MODES[S.mode].e+" "+MODES[S.mode].n+(S.tour?" · "+S.tour.label:""),W/2,82);
 if(S.mode==="team"){octx.fillStyle="rgba(0,0,0,.6)";rr(W/2-110,92,220,40,20);octx.fill();octx.font="800 24px Unbounded, Nunito, sans-serif";octx.fillStyle=TEAMC[0];octx.textAlign="right";octx.fillText(S.tscore[0],W/2-16,121);octx.fillStyle="#fff";octx.textAlign="center";octx.fillText(":",W/2,120);octx.fillStyle=TEAMC[1];octx.textAlign="left";octx.fillText(S.tscore[1],W/2+16,121);octx.textAlign="center"}
 /* таблиця */
 const st=standings(),TR=st.map((b,i)=>[b,i]).filter(([b,i])=>!PH||i<3||b.me);octx.save();if(PH){octx.translate(-W*.9,0);octx.scale(1.9,1.9)}octx.textAlign="left";TR.forEach(([b,i],n)=>{const y=(PH?6:14)+n*30;octx.fillStyle=b.me?"rgba(255,212,59,.35)":"rgba(0,0,0,.5)";rr(W-250,y,236,26,8);octx.fill();octx.fillStyle=b.team!=null?TEAMC[b.team]:b.def.color;octx.beginPath();octx.arc(W-236,y+13,7,0,TAU);octx.fill();
  octx.fillStyle=b.alive?"#fff":"#868e96";octx.font="800 14px Nunito, sans-serif";octx.fillText(`${i+1}. ${PH&&b.def.name.length>11?b.def.name.slice(0,10)+"…":b.def.name}`,W-222,y+18);octx.textAlign="right";octx.fillText(FL()?`🏁${b.caps} 💥${b.kills}`:S.mode==="destroy"?`💥${b.kills}`:b.alive?`❤️${Math.ceil(b.hp)}`:"✖",W-22,y+18);octx.textAlign="left"});octx.restore();
 /* стрічка подій */
 octx.save();if(PH){octx.translate(0,H-250);octx.scale(1.7,1.7)}S.feed.forEach((f,i)=>{f.T-=1/60;if(f.T<=0||PH&&i>1)return;octx.globalAlpha=Math.min(1,f.T);octx.fillStyle="rgba(0,0,0,.55)";octx.font="800 16px Nunito, sans-serif";octx.textAlign="left";const w=octx.measureText(f.t).width+20;rr(14,14+i*32,w,28,8);octx.fill();octx.fillStyle="#fff";octx.fillText(f.t,24,33+i*32);octx.fillStyle=f.c;octx.fillRect(14,14+i*32,4,28)});octx.restore();octx.globalAlpha=1;
 /* коментатор */
 if(S.sayT>0){S.sayT-=1/60;octx.globalAlpha=Math.min(1,S.sayT);let fs=PH?34:26;octx.font=`800 ${fs}px Nunito, sans-serif`;let w=octx.measureText("🎙 "+S.say).width+40;if(w>W-20){fs=Math.floor(fs*(W-20)/w);octx.font=`800 ${fs}px Nunito, sans-serif`;w=octx.measureText("🎙 "+S.say).width+40}octx.fillStyle="rgba(240,62,62,.9)";rr(W/2-w/2,H-70,w,48,24);octx.fill();octx.fillStyle="#fff";octx.textAlign="center";octx.fillText("🎙 "+S.say,W/2,H-37);octx.globalAlpha=1}
 if(S.rec&&!S.over){octx.fillStyle="#e03131";octx.beginPath();octx.arc(30,H-30,9,0,TAU);octx.fill();octx.fillStyle="#fff";octx.font="800 15px Nunito, sans-serif";octx.textAlign="left";octx.fillText("REC · РобоАрена urokinfo.com.ua",46,H-25)}
 octx.restore();
 const me=S.bots.find(b=>b.me);if(me&&$("#liveRule")&&(S.whyT==null||S.t-S.whyT>=.25||S.t<S.whyT)){S.whyT=S.t;$("#liveRule").innerHTML=whyHtml(me);$$("#rules .rule").forEach((x,i)=>x.classList.toggle("live",i===me.rule))}}
/* ланцюжок «чому»: які правила вище робот перевірив і чому вони не підійшли */
function condWhy(b,c){const vis=visible(b),ok=cond(b,c),f=Math.round;let t="";switch(c){
 case"lowhp":t=`здоров'я ${f(100*b.hp/b.st.hp)}%`;break;
 case"hit":t=sim.t-b.hitT<1.5?"мене щойно влучили":b.hitT<0?"мене ще не атакували":`останнє влучання ${f(sim.t-b.hitT)} с тому`;break;
 case"see":t=vis.length?`бачу ворогів: ${vis.length}`:`у радарі (${f(b.st.rad)} м) ворогів немає`;break;
 case"inrange":{const o=nearest(b,vis);t=!o?"ворогів не видно":ok?`ворог за ${dist(b,o).toFixed(1)} м — постріл дістане`:dist(b,o)>b.st.rg?`найближчий ворог за ${dist(b,o).toFixed(1)} м, а постріл — ${b.st.rg.toFixed(1)} м`:"ворога закриває стіна";break}
 case"many":t=`поруч ворогів: ${vis.filter(o=>dist(b,o)<6).length} (треба 2+)`;break;
 case"carry":case"enemyflag":case"flagfree":{if(!FL()){t="у цьому режимі прапора немає";break}const k=sim.flag.carrier;t=!k?"прапор лежить вільний":k===b?"прапор несу я":foe(b,k)?`прапор несе суперник ${k.def.name}`:`прапор несе союзник ${k.def.name}`;break}
 case"bonus":t=ok?"бонус у радарі":"бонусів у радарі немає";break;
 case"ready":t=ok?"суперздібність готова":`заряджається ще ${Math.ceil(b.abl)} с`;break;
 case"allyhit":t=b.team==null?"у цьому режимі немає союзників":ok?"союзника атакують поруч":"союзників ніхто не атакує";break;
 case"always":t="виконується завжди";break}return{ok,t}}
function ruleWhy(b,r){const a=condWhy(b,r.c);let ok=a.ok!==!!r.n,t=(r.n?"НЕ: ":"")+a.t;if(r.c2){const c=condWhy(b,r.c2),C=c.ok!==!!r.n2;t+=" · "+(r.n2?"НЕ: ":"")+c.t;ok=ok&&C}return{ok,t}}
function whyHtml(me){if(!me.alive)return"💥 Робот вибув. Подумай, яке правило його врятувало б!";if(me.stun>0)return"😵 Оглушений ЕМП — правила не перевіряються";
 const R=me.def.rules,lim=me.rule>=0?me.rule:R.length-1,rows=[];for(let i=0;i<=lim&&i<R.length;i++){const w=ruleWhy(me,R[i]),cur=i===me.rule;rows.push(`<li class="${cur?"y":"n"}"><b>${i+1}.</b> ${cur?"✅":"✖"} ${condTxt(R[i])}${cur?" → "+ACTS[R[i].a]:""} <span>— ${esc(w.t)}</span></li>`)}
 return`<div class="cur">${me.rule>=0?`<b>${me.rule+1}.</b> ${ruleTxt(R[me.rule])}`:"Нічого не підійшло — робот стоїть"}</div><div class="whyh">${me.rule>0?"Чому не правила вище:":me.rule===0?"Перше ж правило підійшло:":"Перевірені правила:"}</div><ol class="why">${rows.join("")}</ol>`}
function pauseBtn(p){const b=$("#spP");if(!b)return;b.setAttribute("aria-pressed",String(!!p));b.textContent=p?"▶ Далі":"⏸ Пауза"}

/* ===================== інтерфейс ===================== */
function showPanel(){$("#screen").classList.toggle("fix",phase==="build"||phase==="fight");$("#pBuild").hidden=phase!=="build";$("#pProg").hidden=phase!=="prog";$("#pArena").hidden=phase!=="arena";$("#pFight").hidden=phase!=="fight";$("#pRes").hidden=phase!=="res";$("#pTour").hidden=phase!=="tour";
 $$(".st").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===phase||(phase==="fight"||phase==="res")&&b.dataset.p==="arena"));
 if(phase==="build"||phase==="prog"||phase==="arena"){if(!sim||phase!=="arena"){arena.visible=false;show.visible=true}}
 if(phase==="prog")$("#pProg").hidden=false}
function go(p){if(phase==="fight"&&sim&&!sim.over){if(!confirm("Зупинити бій?"))return;sim.over=true}if(p!=="arena"&&sim){cleanup()}phase=p;if(p==="arena"&&!sim){arena.visible=false;show.visible=true}showPanel();if(p==="arena")drawArenaPanel();if(p==="prog")drawRules();topUp()}
/* на початок сторінки: сцена зверху, хоч яка частина гортається */
function topUp(){let e=$(".ra");while(e){if(e.scrollTop>0)e.scrollTo({top:0,behavior:"smooth"});e=e.parentElement}scrollTo({top:0,behavior:"smooth"})}
function cleanup(){if(!sim)return;sim.proj.forEach(p=>arena.remove(p.m));sim=null;arena.clear();arena.visible=false;show.visible=true;refreshShow()}
$$(".st").forEach(b=>b.onclick=()=>go(b.dataset.p));
function drawBuild(){const b=D.bot;$("#nm").value=b.name;
 const opt=(el,M,cur,f)=>{$(el).innerHTML=Object.entries(M).map(([k,v])=>`<button data-k="${k}" aria-pressed="${k===cur}"><i>${v.e}</i>${v.n}<small class="note" style="display:block;font-size:13px">${v.d}</small></button>`).join("");$$(el+" [data-k]").forEach(x=>x.onclick=()=>{touch();f(x.dataset.k);drawBuild();refreshShow();save();chk()})};
 opt("#chs",CHASSIS,b.chassis,k=>b.chassis=k);opt("#wpn",WEAPONS,b.weapon,k=>b.weapon=k);opt("#abl",ABIL,b.abl,k=>b.abl=k);
 $("#cols").innerHTML=COLORS.map(c=>`<button data-c="${c}" style="background:${c}" aria-pressed="${c===b.color}" aria-label="колір"></button>`).join("");$$("#cols [data-c]").forEach(x=>x.onclick=()=>{b.color=x.dataset.c;drawBuild();refreshShow();save()});
 const u=used();$("#budget").innerHTML=`Очки: <b>${BUDGET-u}</b> з ${BUDGET} вільні`;
 $("#stats").innerHTML=STATS.map(([k,e,n,d])=>`<div class="stat"><span>${e} ${n}<small>${d}</small></span><div class="bar">${[...Array(8)].map((_,i)=>`<i class="${i<b.stats[k]?"on":""}"></i>`).join("")}</div><b style="text-align:center">${b.stats[k]}</b><button data-s="${k}" data-d="-1" aria-label="менше">−</button><button data-s="${k}" data-d="1" aria-label="більше">＋</button></div>`).join("");
 $$("#stats [data-s]").forEach(x=>x.onclick=()=>{touch();const k=x.dataset.s,d=+x.dataset.d,v=b.stats[k]+d;if(v<1||v>8)return;if(d>0&&used()>=BUDGET){$("#tip").textContent="Очки закінчились! Зменш іншу характеристику — у справжніх інженерів теж обмежений бюджет.";return}b.stats[k]=v;drawBuild();save();chk()});
 const s=statsOf(b);$("#tip").textContent=`Здоров'я ${s.hp} · швидкість ${s.spd.toFixed(1)} м/с · шкода ${Math.round(s.dmg)} · дальність ${s.rg.toFixed(1)} м · радар ${s.rad.toFixed(0)} м · суперздібність щоразу через ${s.cd.toFixed(0)} с · щит ${Math.round(s.sh*100)}%`}
$("#nm").oninput=e=>{D.bot.name=e.target.value.trim().slice(0,16);save();chk()};
$("#bDraw").onclick=()=>{const cols=["#1b1e28","#e03131","#f76707","#fab005","#40c057","#15aabf","#4c6ef5","#ae3ec9","#f783ac","#ffffff"];
 dlg("🎨 Обличчя-емблема робота",`<p class="note" style="margin:0">Намалюй обличчя чи емблему — вона світитиметься на екрані-голові робота й на прапорі його бази.</p><canvas id="drawCv" width="256" height="256" style="align-self:center"></canvas><div class="cols" style="justify-content:center">${cols.map((c,i)=>`<button data-c="${c}" style="background:${c}" aria-pressed="${i===0}"></button>`).join("")}</div><div class="row" style="justify-content:center"><label class="note">Пензлик <input type="range" id="bw" min="3" max="30" value="10"></label><button class="tb" id="clr">🗑 Очистити</button><button class="tb fight" id="ok">✨ На робота!</button></div>`,()=>{
  const c=$("#drawCv"),x=c.getContext("2d");let col=cols[0],lastP=null;x.lineCap=x.lineJoin="round";if(D.bot.face){const im=new Image();im.onload=()=>x.drawImage(im,0,0,256,256);im.src=D.bot.face}
  const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*256,(e.clientY-r.top)/r.height*256]};
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);lastP=pt(e);x.fillStyle=col;x.beginPath();x.arc(lastP[0],lastP[1],+$("#bw").value/2,0,TAU);x.fill()};c.onpointermove=e=>{if(!lastP)return;const p=pt(e);x.strokeStyle=col;x.lineWidth=+$("#bw").value;x.beginPath();x.moveTo(...lastP);x.lineTo(...p);x.stroke();lastP=p};c.onpointerup=c.onpointercancel=()=>lastP=null;
  $$("#dlgB [data-c]").forEach(y=>y.onclick=()=>{col=y.dataset.c;$$("#dlgB [data-c]").forEach(z=>z.setAttribute("aria-pressed",z===y))});$("#clr").onclick=()=>x.clearRect(0,0,256,256);
  $("#ok").onclick=()=>{const d=x.getImageData(0,0,256,256).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>40)n++;if(n<120){KIT.toast("Намалюй трохи більше 🙂");return}touch();D.bot.face=c.toDataURL("image/png");L.faceMade=1;refreshShow();closeDlg();save();chk();KIT.toast("✨ Робот отримав обличчя!")}})};
function drawRules(){const R=D.rules,box=$("#rules"),adv=ADV();
 const opts=(cur,pre)=>Object.entries(COND).map(([k,v])=>`<option value="${k}" ${k===cur?"selected":""}>${pre}${v}</option>`).join("");
 box.innerHTML=R.map((r,i)=>`<div class="rule" data-i="${i}"><span class="n">${i+1}</span><span class="cnd">${adv?`<button class="neg" data-g="n" aria-pressed="${!!r.n}" title="НЕ — умова навпаки" aria-label="НЕ для умови ${i+1}">НЕ</button>`:""}<select class="if" data-f="c" aria-label="умова ${i+1}">${opts(r.c,"ЯКЩО ")}</select>${adv?(r.c2?`<span class="and">І</span><button class="neg" data-g="n2" aria-pressed="${!!r.n2}" title="НЕ — умова навпаки" aria-label="НЕ для другої умови ${i+1}">НЕ</button><select class="if" data-f="c2" aria-label="друга умова ${i+1}">${opts(r.c2,"")}</select><button class="neg" data-g="x2" aria-label="прибрати другу умову">✕</button>`:`<button class="neg" data-g="and" title="Додати другу умову через «І»">＋ І</button>`):""}</span><select class="do" data-f="a" aria-label="дія ${i+1}">${Object.entries(ACTS).map(([k,v])=>`<option value="${k}" ${k===r.a?"selected":""}>ТО ${v}</option>`).join("")}</select><span class="ops"><button data-o="up" aria-label="вище">↑</button><button data-o="dn" aria-label="нижче">↓</button><button data-o="x" aria-label="видалити">✕</button></span></div>`).join("");
 $$("#rules select").forEach(s=>s.onchange=()=>{touch();R[+s.closest(".rule").dataset.i][s.dataset.f]=s.value;save();chk()});
 $$("#rules [data-o]").forEach(b=>b.onclick=()=>{touch();const i=+b.closest(".rule").dataset.i,o=b.dataset.o;if(o==="x"){if(R.length<=1)return;R.splice(i,1)}if(o==="up"&&i>0)[R[i-1],R[i]]=[R[i],R[i-1]];if(o==="dn"&&i<R.length-1)[R[i+1],R[i]]=[R[i],R[i+1]];drawRules();save();chk()});
 $$("#rules [data-g]").forEach(b=>b.onclick=()=>{touch();const r=R[+b.closest(".rule").dataset.i],g=b.dataset.g;if(g==="n"){if(r.n)delete r.n;else r.n=1}if(g==="n2"){if(r.n2)delete r.n2;else r.n2=1}if(g==="and")r.c2=r.c==="see"?"lowhp":"see";if(g==="x2"){delete r.c2;delete r.n2}drawRules();save();chk()});
 $("#rCount").textContent=`${R.length} з 10 рішень`;$("#addR").disabled=R.length>=10;
 $("#advNote").hidden=!adv;const w=staticTips(R,D.mode);$("#rWarn").innerHTML=w.length?`<ul class="warn">${w.map(x=>`<li>⚠️ ${x.t}</li>`).join("")}</ul>`:"";drawVers()}
/* ---------- аналіз програми: правила, які ніколи не спрацюють ---------- */
const lits=r=>{const a=[[r.c,!!r.n]];if(r.c2)a.push([r.c2,!!r.n2]);return a};
const never=r=>lits(r).some(([c,n])=>c==="always"&&n)||(!!r.c2&&r.c===r.c2&&!!r.n!==!!r.n2);
const alwaysTrue=r=>lits(r).every(([c,n])=>c==="always"&&!n);
/* правило a виконується щоразу, коли виконується b (умови a — частина умов b) */
const covers=(a,b)=>{const lb=lits(b);return lits(a).filter(([c,n])=>!(c==="always"&&!n)).every(x=>lb.some(y=>y[0]===x[0]&&y[1]===x[1]))};
function staticTips(R,mode){const T=[],fl=mode==="flag"||mode==="team";
 R.forEach((r,j)=>{if(never(r)){T.push({j,t:`Правило ${j+1} не спрацює ніколи: умова «${condPlain(r)}» не може справдитися.`});return}
  const i=R.findIndex((q,k)=>k<j&&!never(q)&&covers(q,r));
  if(i>=0){T.push({j,t:alwaysTrue(R[i])?`Правило ${j+1} ніколи не спрацює, бо правило ${i+1} вище («🎲 Завжди») виконується щоразу. Його місце — в кінці.`:rk(R[i])===rk(r)?`Правило ${j+1} має ту саму умову, що й правило ${i+1}, тож черга до нього не дійде.`:`Правило ${j+1} ніколи не спрацює: коли «${condPlain(r)}», раніше вже підходить правило ${i+1} («${condPlain(R[i])}»).`});return}
  if(mode&&!fl&&lits(r).some(([c,n])=>!n&&(c==="carry"||c==="enemyflag"||c==="flagfree")))T.push({j,t:`Правило ${j+1} у режимі «${MODES[mode].n}» не спрацює: прапора тут немає.`});
  else if(mode&&mode!=="team"&&lits(r).some(([c,n])=>!n&&c==="allyhit"))T.push({j,t:`Правило ${j+1} працює лише в режимі «Команди»: тут союзників немає.`})});
 if(R.length&&!R.some(alwaysTrue))T.push({j:-1,t:"Наприкінці немає правила «🎲 Завжди»: коли жодна умова не підходить, робот просто стоїть."});return T}
function battleTips(me,R,skip){const T=[],tr=me.tr||{ok:{},sh:{},idle:0,alive:0},al=Math.max(1,tr.alive);
 R.forEach((r,j)=>{if(me.fired[j]||skip.has(j)||alwaysTrue(r))return;const ok=tr.ok[j]||0;
  if(ok>=.5){const sh=tr.sh[j]||{},i=+Object.keys(sh).sort((x,y)=>sh[y]-sh[x])[0];T.push(`Правило ${j+1} підходило ${Math.round(ok)} с, але щоразу раніше спрацьовувало правило ${i+1}${(tr.ok[i]||0)>=.9*al?`, яке виконувалось ${Math.round(100*tr.ok[i]/al)}% часу`:""}. Якщо правило ${j+1} важливіше — перенеси його вище.`)}
  else T.push(`Умова правила ${j+1} («${condPlain(r)}») у цьому бою жодного разу не справдилась.`)});
 if(tr.idle>=3)T.push(`Робот стояв без діла ${Math.round(tr.idle)} с: жодне правило не підходило.`);
 const top=R.findIndex((r,i)=>(me.fired[i]||0)>=.8*al);if(top>=0&&R.length>2&&!alwaysTrue(R[top]))T.push(`Правило ${top+1} виконувалось ${Math.round(100*me.fired[top]/al)}% часу — решта програми майже не працювала.`);
 return T}
/* порівняння з попередньою версією програми */
function cmpHtml(){const bs=B(),cur=bs[bs.length-1];if(!cur)return"";let prev=null;for(let i=bs.length-2;i>=0;i--)if(bs[i].prog!==cur.prog){prev=bs[i];break}
 if(!prev)return`<h3 style="margin-top:14px">🔁 Порівняння версій</h3><p class="note" style="margin:0">Зміни програму й проведи ще бій — тут з'явиться порівняння з цією версією.</p>`;
 L.cmpSeen=1;const a=prev.prog.split("|"),b=cur.prog.split("|"),add=b.filter(x=>!a.includes(x)),rem=a.filter(x=>!b.includes(x));
 const ch=[...rem.map(x=>`<li class="rm">－ ${ruleTxt(parseRule(x))}</li>`),...add.map(x=>`<li class="ad">＋ ${ruleTxt(parseRule(x))}</li>`)].join("")||"<li>↕ Ті самі правила, але в іншому порядку</li>";
 const row=(n,k,good)=>{const x=prev[k]||0,y=cur[k]||0,d=y-x;return`<tr><td>${n}</td><td>${x}</td><td class="${d?good(d)?"up":"dn":""}">${y} ${d?good(d)?"▲":"▼":"="}</td></tr>`};
 return`<h3 style="margin-top:14px">🔁 Порівняння з попередньою версією</h3>${prev.mode!==cur.mode||prev.n!==cur.n?'<p class="note" style="margin:0 0 4px">Увага: попередній бій був в іншому режимі чи з іншою кількістю роботів — порівняння неточне.</p>':""}<ul class="diff">${ch}</ul>
 <table class="cmp"><tr><th></th><th>Було</th><th>Стало</th></tr>${row("Місце","place",d=>d<0)}${row("⏱ Протримався, с","surv",d=>d>0)}${row("💥 Перемоги","kills",d=>d>0)}${row("🔥 Шкода","dmg",d=>d>0)}${cur.mode==="flag"||cur.mode==="team"?row("🏁 Прапори","caps",d=>d>0):""}</table>`}
/* ---------- версії програми й обмін роботами без Пульта ---------- */
const b64e=x=>btoa(unescape(encodeURIComponent(x))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d=x=>decodeURIComponent(escape(atob(x.replace(/-/g,"+").replace(/_/g,"/"))));
function botCode(){const b=D.bot;return"RA1."+b64e(JSON.stringify({n:b.name||"Робот",ch:b.chassis,w:b.weapon,co:b.color,ab:b.abl,s:STATS.map(([k])=>b.stats[k]),r:progHash(D.rules)}))}
function botParse(txt){const m=String(txt).match(/RA1\.[A-Za-z0-9_-]+/);if(!m)throw"Код не знайдено: він починається з «RA1.»";let o;try{o=JSON.parse(b64d(m[0].slice(4)))}catch(e){throw"Код пошкоджено — скопіюй його ще раз повністю"}
 const stats=Object.fromEntries(STATS.map(([k],i)=>[k,clamp(Math.round(+(o.s||[])[i])||1,1,8)]));if(Object.values(stats).reduce((a,b)=>a+b,0)>BUDGET)throw"У цього робота забагато очок характеристик — так нечесно 🙂";
 return{name:String(o.n||"Робот").slice(0,16)||"Робот",chassis:CHASSIS[o.ch]?o.ch:"wheels",weapon:WEAPONS[o.w]?o.w:"blaster",color:/^#[0-9a-f]{6}$/i.test(o.co)?o.co:"#1c7ed6",abl:ABIL[o.ab]?o.ab:"dash",stats,rules:String(o.r||"always>attack").split("|").slice(0,10).map(parseRule),face:null}}
function verBest(v){const h=progHash(v.rules),bs=B().filter(b=>b.prog===h);return bs.length?Math.min(...bs.map(b=>b.place)):0}
function drawVers(){const V=D.vers||[],box=$("#vers");if(!box)return;
 box.innerHTML=`<button class="tb" id="vSave">💾 Зберегти версію</button>${V.length?`<select id="vSel" aria-label="збережені версії">${V.map((v,i)=>{const p=verBest(v);return`<option value="${i}">${esc(v.name)} · ${v.rules.length} пр.${p?" · найкраще: "+p+" місце":""}</option>`}).join("")}</select><button class="tb" id="vLoad">↩ Відкрити</button><button class="tb" id="vDel" aria-label="видалити версію">🗑</button>`:""}<span style="flex:1"></span><button class="tb" id="vShare">📤 Поділитися роботом</button><button class="tb" id="vGet">📥 Робот друга</button>`;
 $("#vSave").onclick=()=>{const h=progHash(D.rules),old=V.find(v=>progHash(v.rules)===h);if(old){KIT.toast("Ця версія вже збережена: «"+old.name+"»");return}
  dlg("💾 Зберегти версію програми",`<label class="note">Назва версії<input type="text" id="vNm" maxlength="24" value="Версія ${V.length+1}" style="display:block;width:100%;margin-top:4px;font:700 16px var(--f-body);padding:8px 10px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)"></label><button class="tb fight" id="vOk">💾 Зберегти</button>`,()=>{$("#vOk").onclick=()=>{touch();D.vers=D.vers||[];D.vers.push({t:Date.now(),name:$("#vNm").value.trim().slice(0,24)||"Версія "+(D.vers.length+1),rules:JSON.parse(JSON.stringify(D.rules))});if(D.vers.length>8)D.vers.shift();closeDlg();drawVers();save();chk();KIT.toast("💾 Версію збережено")}})};
 if($("#vLoad"))$("#vLoad").onclick=()=>{const v=V[+$("#vSel").value];if(!v)return;const h=progHash(D.rules);if(!V.some(x=>progHash(x.rules)===h)&&!confirm("Поточну програму не збережено. Замінити її версією «"+v.name+"»?"))return;touch();D.rules=JSON.parse(JSON.stringify(v.rules));drawRules();save();chk();KIT.toast("↩ Відкрито «"+v.name+"»")};
 if($("#vDel"))$("#vDel").onclick=()=>{const i=+$("#vSel").value;if(!V[i]||!confirm("Видалити версію «"+V[i].name+"»?"))return;V.splice(i,1);drawVers();save()};
 $("#vShare").onclick=shareDlg;$("#vGet").onclick=()=>importDlg("")}
function qrSvg(t){return new Promise(r=>{const mk=()=>{try{const q=qrcode(0,"M");q.addData(t);q.make();r(q.createSvgTag({cellSize:4,margin:1,scalable:true}))}catch(e){r("")}};if(window.qrcode)return mk();const sc=document.createElement("script");sc.src="/site/qrcode.js";sc.onload=mk;sc.onerror=()=>r("");document.head.appendChild(sc)})}
async function shareDlg(){if(used()>BUDGET){KIT.toast("Забагато очок характеристик — виправ у майстерні");return}const code=botCode(),url=location.origin+location.pathname+"?bot="+code;
 dlg("📤 Поділитися роботом",`<p class="note" style="margin:0">Надішли другові код або посилання (чи покажи QR). Він додасть твого робота суперником або візьме програму за основу. Пульт не потрібен. Малюнок обличчя в код не потрапляє.</p>
 <textarea id="shC" readonly rows="3" style="width:100%;font:700 13px ui-monospace,monospace;border:2px solid var(--line);border-radius:10px;padding:8px;background:var(--bg);color:var(--ink)">${esc(code)}</textarea>
 <div class="row"><button class="tb fight" id="shCopy">📋 Копіювати код</button><button class="tb" id="shLink">🔗 Копіювати посилання</button></div><div id="shQR" style="width:180px;max-width:60vw;align-self:center;background:#fff;border-radius:12px;padding:6px"></div>`,()=>{
  const cp=(t,m)=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>KIT.toast(m)).catch(()=>{$("#shC").select();KIT.toast("Виділи й скопіюй вручну")})};
  $("#shCopy").onclick=()=>cp(code,"📋 Код скопійовано");$("#shLink").onclick=()=>cp(url,"🔗 Посилання скопійовано");qrSvg(url).then(svg=>{const q=$("#shQR");if(q)q.innerHTML=svg||'<span class="note">QR недоступний</span>'})});
 L.sharedCode=1;save();chk()}
function importDlg(pre){dlg("📥 Робот друга",`<label class="note">Встав код або посилання від друга<textarea id="imC" rows="3" style="display:block;width:100%;margin-top:4px;font:700 13px ui-monospace,monospace;border:2px solid var(--line);border-radius:10px;padding:8px;background:var(--bg);color:var(--ink)" placeholder="RA1.…">${esc(pre||"")}</textarea></label><div id="imP"></div>`,()=>{
  const show=()=>{const box=$("#imP");let d;try{d=botParse($("#imC").value)}catch(e){box.innerHTML=$("#imC").value.trim()?`<p class="note" style="color:#c92a2a">${esc(e)}</p>`:"";return}
   box.innerHTML=`<div class="panel" style="padding:10px"><b style="color:${d.color}">●</b> <b>${esc(d.name)}</b> · ${CHASSIS[d.chassis].e} ${WEAPONS[d.weapon].e} ${ABIL[d.abl].e}<ol style="margin:6px 0 0;padding-left:22px;font:700 13px var(--f-body)">${d.rules.map(r=>`<li>${ruleTxt(r)}</li>`).join("")}</ol></div>
   <div class="row"><button class="tb fight" id="imFoe">⚔️ Додати суперником</button><button class="tb" id="imTake">🧠 Взяти програму собі</button></div>`;
   $("#imFoe").onclick=()=>{touch();D.friends=(D.friends||[]).filter(f=>f.name!==d.name);const f=Object.assign({id:"fr_"+Date.now().toString(36)},d);D.friends.push(f);if(D.friends.length>4)D.friends.shift();D.rivals=D.rivals.filter(id=>!id.startsWith("fr_")||D.friends.some(x=>x.id===id));if(D.rivals.length<7)D.rivals.push(f.id);closeDlg();save();chk();KIT.toast("👫 "+d.name+" тепер серед суперників на арені");if(phase==="arena")drawArenaPanel()};
   $("#imTake").onclick=()=>{touch();const h=progHash(D.rules);D.vers=D.vers||[];if(!D.vers.some(v=>progHash(v.rules)===h)){D.vers.push({t:Date.now(),name:"До коду друга",rules:JSON.parse(JSON.stringify(D.rules))});if(D.vers.length>8)D.vers.shift()}D.rules=d.rules;closeDlg();go("prog");save();chk();KIT.toast("🧠 Програму взято. Твоя попередня — у версіях 💾")}};
  $("#imC").oninput=show;show()})}
/* ---------- таблиця чемпіонів (зберігається на цьому пристрої) ---------- */
const CHK=CLASS_MODE?"ra-champs-class":"ra-champs";
function champsGet(){try{const a=JSON.parse(localStorage.getItem(CHK)||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function champsAdd(res){const a=champsGet();a.unshift({t:Date.now(),mode:TOUR.mode,n:TOUR.ent.length,top:res.slice(0,3).map(id=>{const d=tdef(id);return{n:String(d.name).slice(0,16),c:d.color,me:!!d.__me}})});if(a.length>60)a.length=60;try{localStorage.setItem(CHK,JSON.stringify(a))}catch(e){}}
function champsHtml(){const a=champsGet();if(!a.length)return'<p class="note" style="margin:0">Ще не було жодного турніру. Проведи 🏆 Турнір — і чемпіон потрапить сюди.</p>';
 const cup={};a.forEach(x=>x.top.forEach((p,i)=>{const c=cup[p.n]||(cup[p.n]={n:p.n,c:p.c,me:p.me,m:[0,0,0]});c.m[i]++}));
 const rows=Object.values(cup).sort((x,y)=>y.m[0]-x.m[0]||y.m[1]-x.m[1]||y.m[2]-x.m[2]);const dt=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"});
 return`<table class="champs"><tr><th>#</th><th>Робот</th><th>🥇</th><th>🥈</th><th>🥉</th></tr>${rows.map((c,i)=>`<tr class="${c.me?"me":""}"><td>${i+1}</td><td><span style="color:${c.c}">●</span> ${esc(c.n)}${c.me?" ⭐":""}</td><td>${c.m[0]}</td><td>${c.m[1]}</td><td>${c.m[2]}</td></tr>`).join("")}</table>
 <h4 style="margin:10px 0 4px">Історія турнірів (${a.length})</h4><table class="champs"><tr><th>Дата</th><th>Режим</th><th>Учасн.</th><th>Призери</th></tr>${a.slice(0,15).map(x=>`<tr><td>${dt(x.t)}</td><td>${MODES[x.mode]?MODES[x.mode].e+" "+MODES[x.mode].n:""}</td><td>${x.n}</td><td>${x.top.map((p,i)=>["🥇","🥈","🥉"][i]+" "+esc(p.n)).join(" ")}</td></tr>`).join("")}</table>`}
function champsDlg(){dlg(CLASS_MODE?"🏆 Таблиця чемпіонів класу":"🏆 Таблиця чемпіонів",champsHtml()+`<div class="row"><button class="tb" id="chClr">🧹 Очистити таблицю</button></div><p class="note" style="margin:0">Таблиця зберігається в цьому браузері${CLASS_MODE?" на комп'ютері вчителя":""}.</p>`,()=>{$("#chClr").onclick=()=>{if(!confirm("Очистити всю таблицю чемпіонів?"))return;try{localStorage.removeItem(CHK)}catch(e){}champsDlg()}})}
$("#champs").onclick=champsDlg;
$("#addR").onclick=()=>{if(D.rules.length>=10)return;touch();D.rules.splice(Math.max(0,D.rules.length-1),0,{c:"see",a:"attack"});drawRules();save();chk()};
$("#tplR").onclick=()=>{if(!confirm("Замінити програму прикладом? Потім обов'язково зміни її під свого робота!"))return;D.rules=[{c:"lowhp",a:"ability"},{c:"carry",a:"home"},{c:"inrange",a:"attack"},{c:"bonus",a:"bonus"},{c:"see",a:"attack"},{c:"always",a:"patrol"}];drawRules();save();chk()};
function drawArenaPanel(){$("#modes").innerHTML=Object.entries(MODES).map(([k,v])=>`<button data-m="${k}" aria-pressed="${k===D.mode}"><i>${v.e}</i>${v.n}<small>${v.d}</small></button>`).join("");$$("#modes [data-m]").forEach(b=>b.onclick=()=>{D.mode=b.dataset.m;drawArenaPanel();save()});
 const pool=CLASS_MODE?classBots():POOL();
 $("#rival").innerHTML=pool.map(r=>`<label><input type="checkbox" data-r="${r.id}" ${(CLASS_MODE?true:D.rivals.includes(r.id))?"checked":""}> <span style="color:${r.color}">●</span> ${String(r.id).startsWith("fr_")?"👫 ":""}${esc(r.name)}${String(r.id).startsWith("fr_")?` <button class="fx" data-fx="${r.id}" aria-label="прибрати робота друга">✕</button>`:""}</label>`).join("");
 $$("#rival [data-fx]").forEach(x=>x.onclick=e=>{e.preventDefault();const id=x.dataset.fx;D.friends=(D.friends||[]).filter(f=>f.id!==id);D.rivals=D.rivals.filter(r=>r!==id);save();drawArenaPanel()});
 $$("#rival [data-r]").forEach(x=>x.onchange=()=>{const sel=$$("#rival [data-r]:checked").map(y=>y.dataset.r);const lim=CLASS_MODE?16:7;if(sel.length>lim){x.checked=false;KIT.toast(`Не більше ${lim} роботів на арені`);return}if(!CLASS_MODE){D.rivals=sel;save()}});
 $("#clsNote").textContent=CLASS_MODE?"🏫 Арена класу: роботи учнів із Пульта. Обери до 8 і запусти бій на проєкторі!":shareOK?"":"«В арену класу» надсилає робота вчителю, якщо ти зайшов в урок із Пультом.";$("#share").hidden=CLASS_MODE}
const POOL=()=>[...RIVALS,...(D.friends||[])];
function defsFor(){if(CLASS_MODE){const sel=$$("#rival [data-r]:checked").map(y=>y.dataset.r);return classBots().filter(b=>sel.includes(b.id)).slice(0,8)}
 if(false)return;
 const me=Object.assign(JSON.parse(JSON.stringify(D.bot)),{name:D.bot.name||"Мій робот",rules:D.rules,__me:true,id:"me"});const sel=POOL().filter(r=>D.rivals.includes(r.id)).slice(0,7).map(r=>Object.assign({},r,{rules:r.rules.map(x=>Array.isArray(x)?{c:x[0],a:x[1]}:Object.assign({},x))}));
 sel.forEach((r,i)=>{if(r.color===me.color)r.color=COLORS[(COLORS.indexOf(me.color)+i+1)%COLORS.length]});return[me,...sel]}
function canFight(){if(CLASS_MODE)return defsFor().length>=2;if(used()>BUDGET){KIT.toast("Забагато очок характеристик");return false}if(D.rules.length<1){KIT.toast("Склади програму з рішень");go("prog");return false}if(D.rivals.length<1){KIT.toast("Обери хоча б одного суперника");return false}return true}
function battle(dur,rec){if(!canFight())return;const defs=defsFor();if(defs.length<2){KIT.toast("Потрібно щонайменше 2 роботи");return}
 if(CLASS_MODE&&$$("#rival [data-r]:checked").length>8)KIT.toast("На одній арені до 8 роботів — для всіх є 🏆 Турнір");if(sim)cleanup();let R=null;if(rec)R=startRec();startBattle({mode:D.mode,dur,defs,rec:R,teamOf:CLASS_MODE?((d,i)=>i%2):null});topUp()}
$("#go").onclick=()=>battle(180);$("#tour").onclick=()=>{if(CLASS_MODE||canFight())tourNew()};$("#go1").onclick=()=>battle(60);$("#rec").onclick=()=>battle(D.mode==="flag"?120:90,true);
$("#spP").onclick=()=>{if(!sim||sim.over)return;sim.paused=!sim.paused;pauseBtn(sim.paused);if(sim.paused){sim.whyT=null;if(!CLASS_MODE){L.whySeen=1;save();chk()}}};
["sp1","sp2","sp4"].forEach((id,i)=>$("#"+id).onclick=()=>{if(!sim)return;sim.speed=[1,2,4][i];if(sim.paused){sim.paused=false;pauseBtn(false)}["sp1","sp2","sp4"].forEach(j=>$("#"+j).setAttribute("aria-pressed",j===id))});
[["camA","auto"],["camM","me"],["camO","over"]].forEach(([id,m])=>$("#"+id).onclick=()=>{if(!sim)return;sim.cam=m;["camA","camM","camO"].forEach(j=>$("#"+j).setAttribute("aria-pressed",j===id))});
$("#stopF").onclick=()=>{if(sim&&!sim.over)end()};
function tipsHtml(me){const R=me.def.rules,st=staticTips(R,sim.mode),skip=new Set(st.map(x=>x.j)),all=[...st.map(x=>x.t),...battleTips(me,R,skip)];
 return`<h3 style="margin-top:14px">💡 Підказки після бою</h3>${all.length?`<ul class="tips">${all.slice(0,6).map(t=>`<li>${t}</li>`).join("")}</ul>`:'<p class="note" style="margin:0">Усі правила працювали — сильна програма! Спробуй складніший режим або більше суперників.</p>'}`}
function showResults(){phase="res";const S=sim;if(!S)return;const st=standings();const me=S.bots.find(b=>b.me);
 const rulesStat=me?D.rules.map((r,i)=>({i,r,t:me.fired[i]||0})):[];const tot=rulesStat.reduce((a,b)=>a+b.t,0)||1;
 $("#pRes").innerHTML=`<h3>🏆 Результати: ${MODES[S.mode].e} ${MODES[S.mode].n}</h3>${S.mode==="team"?`<div style="text-align:center;font:800 26px Unbounded,sans-serif;margin:6px 0"><span style="color:${TEAMC[0]}">🔴 ${S.tscore[0]}</span> : <span style="color:${TEAMC[1]}">${S.tscore[1]} 🔵</span><div style="font:800 17px var(--f-body);margin-top:4px">${S.tw<0?"Нічия!":`Перемогли ${TEAMN[S.tw]}`+(me&&me.team===S.tw?" — і твоя команда теж! 🎉":"")}</div></div>`:""}
 <div class="row" style="justify-content:center;gap:18px;margin:6px 0 12px">${[1,0,2].map(i=>st[i]?`<div style="text-align:center"><div style="font-size:${i===0?44:34}px">${["🥇","🥈","🥉"][i]}</div><b style="color:${st[i].def.color}">${esc(st[i].def.name)}</b><div style="background:${st[i].def.color};width:90px;height:${[80,55,40][i]}px;border-radius:10px 10px 0 0;margin:4px auto 0"></div></div>`:"").join("")}</div>
 <table><tr><th>#</th><th>Робот</th><th>💥 Перемоги</th><th>🏁 Прапори</th><th>🔥 Шкода</th><th>⏱ Протримався</th></tr>${st.map((b,i)=>`<tr class="${b.me?"me":""}"><td>${i+1}</td><td><span style="color:${b.def.color}">●</span> ${esc(b.def.name)}</td><td>${b.kills}</td><td>${b.caps}</td><td>${Math.round(b.dmg)}</td><td>${b.alive?"до кінця":Math.round(b.deathT)+" с"}</td></tr>`).join("")}</table>
 ${me?`<h3 style="margin-top:14px">🧠 Як працювала твоя програма</h3><p class="note" style="margin:0 0 6px">Скільки часу виконувалось кожне рішення. Правила, які не спрацювали жодного разу, можна замінити кращими!</p>${rulesStat.map(x=>`<div class="row" style="gap:6px;margin:3px 0"><b style="width:26px">${x.i+1}.</b><span style="flex:1;font:700 13px var(--f-body)">${ruleTxt(x.r)}</span><span style="width:160px;height:12px;background:var(--line);border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(100*x.t/tot)}%;background:${x.t?"#f03e3e":"transparent"}"></i></span><span class="note" style="width:46px;text-align:right">${x.t?Math.round(100*x.t/tot)+"%":"0 😴"}</span></div>`).join("")}${tipsHtml(me)}${cmpHtml()}`:""}
 <div class="row" style="margin-top:12px"><button class="tb fight" id="again">⚔️ Ще бій</button>${me?'<button class="tb" id="toProg">🧠 Покращити програму</button><button class="tb" id="toBuild">🔧 Змінити робота</button>':""}</div>`;
 if(me){L.statsSeen=1;save();chk()}showPanel();$("#again").onclick=()=>{cleanup();phase="arena";showPanel();drawArenaPanel()};if($("#toProg"))$("#toProg").onclick=()=>go("prog");if($("#toBuild"))$("#toBuild").onclick=()=>go("build");
 if(S.recUrl)recDlg(S.recUrl,S.recType)}
/* запис */
function startRec(){if(!window.MediaRecorder||!out.captureStream){KIT.toast("Запис відео тут не підтримується — спробуй Chrome чи Edge");return null}try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();recDest=AC.createMediaStreamDestination()}catch(e){}
 const mt=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(m=>MediaRecorder.isTypeSupported(m))||"";
 const st=new MediaStream([...out.captureStream(30).getVideoTracks(),...(recDest?recDest.stream.getAudioTracks():[])]);const mr=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:5e6}:{});const ch=[];mr.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
 mr.start(300);return{stop(){mr.onstop=()=>{const type=(mt||"video/webm").split(";")[0];const url=URL.createObjectURL(new Blob(ch,{type}));if(sim){sim.recUrl=url;sim.recType=type}L.recorded++;save();chk();recDest=null;recDlg(url,type)};mr.stop()}}}
function recDlg(url,type){const ext=type.includes("mp4")?"mp4":"webm";dlg("🎬 Запис бою",`<video src="${url}" controls autoplay playsinline></video><a class="tb fight" href="${url}" download="робоарена_${(D.bot.name||"бій").replace(/[^\p{L}\p{N}]+/gu,"_")}.${ext}" style="align-self:flex-start;text-decoration:none">⬇ Зберегти відео</a>`)}
/* арена класу */
function compactBot(){const c=document.createElement("canvas");c.width=c.height=96;const x=c.getContext("2d");return new Promise(r=>{const fin=()=>r({name:D.bot.name||"Робот",chassis:D.bot.chassis,weapon:D.bot.weapon,color:D.bot.color,abl:D.bot.abl,stats:D.bot.stats,rules:progHash(D.rules),face:c.toDataURL("image/png"),hero:D.bot.hero||null});if(!D.bot.face)return r({name:D.bot.name||"Робот",chassis:D.bot.chassis,weapon:D.bot.weapon,color:D.bot.color,abl:D.bot.abl,stats:D.bot.stats,rules:progHash(D.rules),face:null,hero:D.bot.hero||null});const im=new Image();im.onload=()=>{x.drawImage(im,0,0,96,96);fin()};im.src=D.bot.face})}
$("#share").onclick=async()=>{if(!window.LIVE||!LIVE.me()){KIT.toast("Спершу зайди в урок за кодом від учителя (кнопка «Увійти в урок» угорі)");return}if(used()>BUDGET||!D.rules.length)return;const bot=await compactBot();const me=LIVE.me();try{const a=await LIVE.token();await LIVE.api("s/"+me.code+"/st/"+a.uid,"PATCH",{bot});L.shared=1;shareOK=true;save();chk();KIT.toast("📤 Робота надіслано вчителю! Чекай на арену класу 🏟️")}catch(e){KIT.toast("Не вдалося надіслати робота: "+(e.status===401||e.status===403?"Пульт не приймає цей тип даних або урок завершено":"немає зв'язку"))}};
function classBots(){let a=[];try{a=JSON.parse(localStorage.getItem("arena-class")||"[]")}catch(e){}return a.map((b,i)=>({id:"c"+i,name:String(b.name||"Робот").slice(0,16),chassis:CHASSIS[b.chassis]?b.chassis:"wheels",weapon:WEAPONS[b.weapon]?b.weapon:"blaster",color:/^#[0-9a-f]{6}$/i.test(b.color)?b.color:COLORS[i%COLORS.length],abl:ABIL[b.abl]?b.abl:"dash",stats:Object.fromEntries(STATS.map(([k])=>[k,clamp(+((b.stats||{})[k])||4,1,8)])),face:typeof b.face==="string"&&b.face.startsWith("data:image/png")?b.face:null,hero:typeof b.hero==="string"&&b.hero.startsWith("data:image/png")&&b.hero.length<60000?b.hero:null,rules:String(b.rules||"always>attack").split("|").slice(0,10).map(parseRule)}))}
/* діалоги */
function dlg(t,h,init){$("#dlgT").textContent=t;$("#dlgB").innerHTML=h;const d=$("#dlg");if(!d.open)d.showModal();if(init)init()}
function closeDlg(){const d=$("#dlg");if(d.open)d.close()}$("#dlgX").onclick=closeDlg;


/* ===================== турнір ===================== */
let TOUR=null;
function tourNew(){const ent=CLASS_MODE?classBots().filter(b=>$$("#rival [data-r]:checked").map(y=>y.dataset.r).includes(b.id)):defsFor();
 if(ent.length<4){KIT.toast("Для турніру потрібно щонайменше 4 роботи");return}if(ent.length>16){KIT.toast("Не більше 16 учасників");return}
 const mode=D.mode==="team"?"destroy":D.mode;ent.forEach((d,i)=>d.tid="t"+i);
 TOUR={mode,ent,rounds:[],champ:null};tourRound(ent.map(d=>d.tid).sort(()=>Math.random()-.5));phase="tour";showPanel();drawTour();snd(523,.15,"triangle",.06)}
function tourRound(ids){const final=ids.length<=4,g=final?1:Math.ceil(ids.length/4),ms=[...Array(g)].map(()=>({ids:[],res:null}));ids.forEach((id,i)=>ms[i%g].ids.push(id));
 const n=TOUR.rounds.length;TOUR.rounds.push({name:final?"🏆 Фінал":n===0?"Групи":"Раунд "+(n+1),final,ms})}
const tdef=id=>TOUR.ent.find(d=>d.tid===id);
function tourNext(){const r=TOUR.rounds[TOUR.rounds.length-1];return r.ms.find(m=>!m.res)}
function tourPlay(fast){const m=tourNext();if(!m)return;const r=TOUR.rounds[TOUR.rounds.length-1];const label=r.final?"Фінал":r.name+" · бій "+(r.ms.indexOf(m)+1);
 const defs=m.ids.map(id=>Object.assign({},tdef(id)));const opts={mode:TOUR.mode,dur:r.final?120:90,defs,tour:{m,label}};
 if(sim)cleanup();if(fast){opts.silent=true;startBattle(opts);let n=0;while(sim&&!sim.over&&n++<4000)tick(.05);if(sim&&!sim.over)end();return}
 startBattle(opts);topUp()}
function tourDone(S,st){const m=S.tour.m;m.res=st.map(b=>b.def.tid);const silent=S.silent;cleanup();
 const r=TOUR.rounds[TOUR.rounds.length-1];
 if(r.ms.every(x=>x.res)){if(r.final){TOUR.champ=m.res[0];champsAdd(m.res);const me=TOUR.ent.find(d=>d.__me);if(me&&!CLASS_MODE){const pl=m.res.indexOf(me.tid);L.tours=L.tours||[];L.tours.push({t:Date.now(),n:TOUR.ent.length,final:pl>=0,place:pl>=0?pl+1:0});save();chk()}
   champShow()}
  else{const adv=[];r.ms.forEach(x=>adv.push(...x.res.slice(0,x.ids.length<=2?1:2)));const me=TOUR.ent.find(d=>d.__me);
   if(me&&!adv.includes(me.tid)&&!CLASS_MODE&&!(L.tours||[]).some(t=>t.t>Date.now()-6e5&&t.out)){L.tours=L.tours||[];L.tours.push({t:Date.now(),n:TOUR.ent.length,final:false,out:1});save();chk()}
   tourRound(adv)}}
 phase=TOUR.champ?"tour":"tour";showPanel();drawTour();if(!silent)topUp()}
function champShow(){const c=tdef(TOUR.champ);D._champ=c;if(showBot)show.remove(showBot.root);showBot=buildBot(c);show.add(showBot.root);arena.visible=false;show.visible=true;champName=c.name;
 burst(0,3,0,["#ffd43b","#fff3bf","#ff6b6b","#4dabf7"],80,8,2.4,.5);snd(523,.2,"triangle",.08);setTimeout(()=>snd(659,.2,"triangle",.08),160);setTimeout(()=>snd(784,.2,"triangle",.08),320);setTimeout(()=>snd(1046,.5,"triangle",.08),480);try{window.confetti&&confetti()}catch(e){}}
let champName=null;
function drawTour(){const T=TOUR,box=$("#pTour");if(!T){box.innerHTML="";return}const nx=tourNext();
 const card=m=>{const adv=m.res?m.res.slice(0,T.rounds.find(r=>r.ms.includes(m)).final?1:(m.ids.length<=2?1:2)):[];
  return`<div class="mt${m===nx?" nx":""}">${(m.res||m.ids).map((id,i)=>{const d=tdef(id);return`<div class="${m.res?(adv.includes(id)?"win":"out"):""}"><span style="color:${d.color}">●</span> ${m.res?["🥇","🥈","🥉","4."][i]||(i+1)+".":""} ${esc(d.name)}${d.__me?" ⭐":""}</div>`}).join("")}</div>`};
 box.innerHTML=`<h3>🏆 Турнір · ${MODES[T.mode].e} ${MODES[T.mode].n} · ${T.ent.length} учасників</h3>
 ${T.champ?`<div class="champ">🏆 Чемпіон: <b style="color:${tdef(T.champ).color}">${esc(tdef(T.champ).name)}</b>${tdef(T.champ).__me?" — це твій робот! 🎉":""}</div>`:""}
 <div class="bracket">${T.rounds.map(r=>`<div class="rd"><h4>${r.name}</h4>${r.ms.map(card).join("")}</div>`).join("")}${!T.champ&&!T.rounds[T.rounds.length-1].final?'<div class="rd"><h4>…</h4><div class="mt" style="opacity:.5">переможці груп</div></div>':""}</div>
 <div class="row" style="margin-top:10px">${T.champ?'<button class="tb fight" id="tNew">🔁 Новий турнір</button>':`<button class="tb fight" id="tGo">▶ ${nx&&T.rounds[T.rounds.length-1].final?"Фінал!":"Наступний бій"}</button><button class="tb" id="tFast">⚡ Прорахувати без показу</button>`}<button class="tb" id="tCh">📜 Таблиця чемпіонів</button><button class="tb" id="tEnd">✖ Вийти з турніру</button></div>
 <p class="note" style="margin:6px 0 0">З кожного бою групи далі проходять двоє найкращих. Бій групи — 90 с, фінал — 2 хв.</p>`;
 if($("#tGo"))$("#tGo").onclick=()=>tourPlay(false);if($("#tFast"))$("#tFast").onclick=()=>{tourPlay(true)};if($("#tNew"))$("#tNew").onclick=()=>{TOUR=null;champName=null;tourNew()};
 $("#tCh").onclick=champsDlg;$("#tEnd").onclick=()=>{TOUR=null;champName=null;refreshShow();phase="arena";showPanel();drawArenaPanel()}}

/* ===================== набори завдань ===================== */
const B=()=>L.battles||[];const nonAlways=()=>D.rules.filter(r=>r.c!=="always").length;
const SETS={
 a4:{name:"Мій перший бойовий робот",cls:4,lvl:1,norm:20,story:"Ти — інженер і програміст робота! Намалюй йому обличчя, розподіли характеристики, навчи приймати рішення «ЯКЩО — ТО» і випусти на арену.",tasks:[
  {t:"Дай роботу <b>ім'я</b> й <b>намалюй</b> йому обличчя-емблему 🎨.",ok:()=>!!D.bot.name&&!!L.faceMade},
  {t:"Розподіли <b>всі 28 очок</b>: зроби одну характеристику сильною (6+).",hint:"Сильний в одному — слабший в іншому. Обирай!",ok:()=>used()===BUDGET&&Object.values(D.bot.stats).some(v=>v>=6)},
  {t:"Склади програму: щонайменше <b>3 рішення з умовою</b> «ЯКЩО…» і останнє — «🎲 Завжди».",ok:()=>nonAlways()>=3&&D.rules[D.rules.length-1].c==="always"},
  {bit:{say:"Робот виконує одночасно всі правила, що підходять.",ok:false,why:"Ні! Він перевіряє правила згори донизу й виконує лише перше, яке підійшло. Тому порядок важливий."},t:"Проведи бій у режимі <b>🏆 Виживання</b>.",ok:()=>B().some(b=>b.mode==="survival")},
  {t:"Твій робот протримався <b>60+ секунд</b> або посів місце <b>в першій четвірці</b>.",ok:()=>B().some(b=>b.surv>=60||b.place<=4)},
  {t:"<b>Зміни програму</b> (порядок чи рішення) і проведи ще один бій. Що змінилося?",ok:()=>Object.keys(L.progs).length>=2},
  {t:"Під час бою натисни <b>⏸ Пауза</b> й прочитай, <b>чому</b> робот пропустив правила вище.",ok:()=>!!L.whySeen}]},
 a6:{name:"Стратегія перемоги",cls:6,lvl:2,norm:25,story:"Справжні програмісти покращують програму після кожного випробування. Склади стратегію з 6+ рішень, захопи прапор і дійди до п'єдесталу.",tasks:[
  {t:"Програма з <b>6+ рішень</b>, серед них <b>4+ різні умови</b>.",ok:()=>D.rules.length>=6&&new Set(D.rules.map(r=>r.c)).size>=4},
  {t:"Першим рішенням постав порятунок: <b>ЯКЩО 💔 здоров'я < 30%</b> → тікати, ремонт чи суперздібність. Проведи бій.",ok:()=>B().some(b=>/^lowhp>(flee|repair|ability|cover)$/.test(b.top))},
  {t:"У бою твій робот використав <b>✨ суперздібність</b>.",ok:()=>B().some(b=>b.ab>=1)},
  {t:"Режим <b>🚩 Захоплення прапора</b>: занеси прапор на свою базу хоча б раз.",hint:"Потрібні рішення «🏃 Я несу прапор → 🏠 Нести на базу» і «🚩 Прапор вільний → бігти до прапора».",ok:()=>B().some(b=>b.mode==="flag"&&b.caps>=1)},
  {bit:{say:"Якщо робот програв, програму треба повністю стерти й почати з нуля.",ok:false,why:"Краще аналізувати статистику: яке правило не спрацювало, а яке заважало — і змінювати по одному. Так працюють інженери."},t:"Проведи бої з <b>3 різними версіями</b> програми.",ok:()=>Object.keys(L.progs).length>=3},
  {t:"Займи <b>1–3 місце</b> в бою з <b>5+ суперниками</b>.",ok:()=>B().some(b=>b.place<=3&&b.n>=6)},
  {t:"Режим <b>🤝 Команди</b>: додай рішення «🤝 Союзника атакують → Допомогти союзнику» і виграй командою.",ok:()=>D.rules.some(r=>r.c==="allyhit"||r.a==="help")&&B().some(b=>b.mode==="team"&&b.teamWin)},
  {t:"Збережи <b>2 версії</b> програми (💾), проведи бій з кожною й подивись <b>порівняння</b> після бою.",ok:()=>(D.vers||[]).length>=2&&!!L.cmpSeen}]},
 a8:{name:"Алгоритм-чемпіон",cls:8,lvl:3,norm:30,story:"Турнір алгоритмів: оптимізуй робота й програму з 10 рішень проти всіх 7 суперників. Аналізуй статистику спрацювань, як справжній інженер даних.",tasks:[
  {t:"Повна програма: <b>10 рішень</b>, <b>6+ різних умов</b>.",ok:()=>D.rules.length===10&&new Set(D.rules.map(r=>r.c)).size>=6},
  {t:"Відкрий <b>статистику спрацювань</b> після бою: які рішення жодного разу не виконались?",ok:()=>!!L.statsSeen},
  {t:"У програмі немає «мертвих» рішень: у бою спрацювали <b>щонайменше 7</b> з 10.",ok:()=>B().some(b=>b.rules===10&&b.used.length>=7)},
  {t:"<b>🚩 Прапор</b> проти 7 суперників: <b>2+ захоплення</b>.",ok:()=>B().some(b=>b.mode==="flag"&&b.caps>=2&&b.n>=8)},
  {bit:{say:"Правило «🎲 Завжди» краще ставити першим, тоді робот завжди буде активним.",ok:false,why:"Якщо «Завжди» стоїть першим, жодне правило нижче ніколи не виконається. Його місце — в кінці, як «інакше»."},t:"<b>Перемога</b> (1 місце) у режимі <b>💥 Знищення</b> або <b>🏆 Виживання</b> проти 7 суперників.",ok:()=>B().some(b=>b.place===1&&b.n>=8&&b.mode!=="flag")},
  {t:"<b>🏆 Турнір</b>: пройди групу й дійди до фіналу.",ok:()=>(L.tours||[]).some(t=>t.final)},
  {t:"<b>⏺ Запиши бій</b> на відео або надішли робота в <b>арену класу</b> 📤.",ok:()=>L.recorded>=1||!!L.shared},
  {t:"Складна умова з <b>І</b> або <b>НЕ</b> (напр. «ЯКЩО <b>НЕ</b> 💔 здоров'я < 30% <b>І</b> 👀 бачу ворога → атакувати»), яка <b>спрацювала</b> в бою.",hint:"Кнопки «НЕ» та «＋ І» з'являються біля умов у цьому наборі.",ok:()=>B().some(b=>(b.cx||[]).some(i=>(b.used||[]).includes(i)))},
  {t:"Обміняйся роботами з другом: <b>📤 Поділитися</b> кодом або додай <b>📥 робота друга</b> суперником.",ok:()=>!!L.sharedCode||(D.friends||[]).length>0}]}
};


/* ===================== 🎒 Рюкзак: мій герой — робот, карта з ГраМайстерні, своя карта ===================== */
function needSkr(){return window.SKR?Promise.resolve():new Promise((res,rej)=>{const x=document.createElement("script");x.src="/site/skrynia.js";x.onload=res;x.onerror=rej;document.head.append(x)})}
function arenaFit(c){/* чи підійде герой для РобоАрени: прозорий фон, не ширший за зріст удвічі, не крихітний */
  const w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>40)n++;
  const a=(x,y)=>d[(y*w+x)*4+3]>200,corn=[a(0,0),a(w-1,0),a(0,h-1),a(w-1,h-1)].filter(Boolean).length;
  if(corn>=3)return{ok:false,why:"фон не прозорий: малюй героя без фону, а фон залиш білим"};
  if(w>h*1.8)return{ok:false,why:"герой занадто широкий: він має стояти, а не лежати"};
  if(n<80)return{ok:false,why:"героя замало видно: намалюй його більшим"};
  return{ok:true}}
function sqImg(src,n){return new Promise(res=>{const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=c.height=n;const k=Math.min(n/i.width,n/i.height),w=i.width*k,h=i.height*k;c.getContext("2d").drawImage(i,(n-w)/2,n-h,w,h);res(c.toDataURL("image/png"))};i.onerror=()=>res(null);i.src=src})}
async function heroFromRec(r){let src=null;try{if(r.blob&&/^image\//.test(r.blob.type||""))src=URL.createObjectURL(r.blob);else src=await SKR.url(r.id)}catch(e){}
 if(!src&&r.thumb)src=typeof r.thumb==="string"?r.thumb:URL.createObjectURL(r.thumb);
 const d=src&&await sqImg(src,160);if(!d){heroHelp("цей запис у рюкзаку не малюнок, тому його не можна поставити на робота");return}
 const cv=document.createElement("canvas");cv.width=cv.height=160;await new Promise(ok=>{const im=new Image();im.onload=()=>{cv.getContext("2d").drawImage(im,0,0);ok()};im.onerror=ok;im.src=d});
 const f=arenaFit(cv);if(!f.ok){heroHelp(f.why);return}
 touch();D.bot.hero=d;refreshShow();save();chk();KIT.toast("✨ «"+String(r.name||"Мій герой").slice(0,20)+"» тепер твій робот!")}
function heroHelp(why){dlg("🤖 Герой для арени",(why?`<p style="margin:0;font-size:17px;line-height:1.4;padding:10px 12px;border-radius:12px;background:#fff3bf;color:#1b1e28;font-weight:800">Цей герой поки не підходить: ${esc(why)}.</p>`:`<p style="margin:0;font-size:17px;line-height:1.4;padding:10px 12px;border-radius:12px;background:#e7f5ff;color:#1b1e28;font-weight:800">У твоєму рюкзаку ще немає героя.</p>`)+`<p style="margin:0;font-size:17px">Щоб герой став роботом, він має бути таким:</p><ul style="margin:0;padding-left:22px;font-size:17px;line-height:1.5"><li>👤 <b>Цілий</b> від голови до ніг і <b>стоїть</b>: не ширший за свій зріст більш як удвічі.</li><li>⬜ <b>Без фону</b>: фон аркуша лишається білим.</li><li>📏 <b>Великий</b>: займає майже весь аркуш.</li><li>⚙️ Колеса, ноги й зброю арена додасть сама, малювати їх не треба.</li></ul><div class="row" style="justify-content:center"><a class="tb fight" href="/barvynka/" target="_blank" rel="noopener">🖍️ Намалювати в Барвинці</a><button class="tb" id="hhOk">🤖 Поки звичайний робот</button></div><p style="margin:0;font-size:16px">У Барвинці натисни «🧑‍🎨 Зберегти героя»: там видно, чи підійде він для РобоАрени.</p>`,()=>{$("#hhOk").onclick=closeDlg})}
async function mapFromRec(r){try{const o=JSON.parse(await r.blob.text());if(!o||!o.c)throw 0;const g=JSON.parse(decodeURIComponent(escape(atob(String(o.c).replace(/-/g,"+").replace(/_/g,"/")))));touch();D.map={g:mapFromGame(g),n:String(r.name||g.n||"Гра").slice(0,30),from:"game"};save();drawMapNote();KIT.toast("🗺️ Карту з гри «"+D.map.n+"» перенесено на арену")}catch(e){KIT.toast("Це не гра з ГраМайстерні 3D")}}
function takeRec(r){if(!r)return;if(r.kind==="game")mapFromRec(r);else heroFromRec(r).catch(()=>heroHelp("його не вдалося відкрити на цьому пристрої"))}
$("#bHero").onclick=()=>needSkr().then(async()=>{try{let n=1;try{n=(await SKR.list({kind:["hero","item"]})).length}catch(e){}if(!n){heroHelp("");return}const r=await SKR.pick({kinds:["hero","item"],title:"🎒 Хто стане твоїм роботом?"});if(r)return await heroFromRec(r);if(D.bot.hero&&confirm("Повернути звичайного робота?")){D.bot.hero=null;refreshShow();save()}}catch(e){heroHelp("його не вдалося відкрити на цьому пристрої")}},()=>KIT.toast("Рюкзак не відкрився, спробуй ще раз"));
$("#mapGame").onclick=()=>needSkr().then(async()=>{const r=await SKR.pick({kinds:["game"],title:"🎮 Гра з ГраМайстерні 3D: її карта стане ареною"});if(r)mapFromRec(r);else KIT.toast("У рюкзаку ще немає ігор. У ГраМайстерні 3D натисни «🎒 Гру в рюкзак»")},()=>KIT.toast("Рюкзак не відкрився, спробуй ще раз"));
function drawMapNote(){const n=$("#mapNote");if(!n||!D)return;n.innerHTML=!D.map?"Зараз: <b>🎲 випадкова</b> карта, нова в кожному бою.":D.map.from==="game"?`Зараз: карта з гри <b>«${esc(D.map.n)}»</b>. Стіни, каміння й ящики з гри стали перешкодами.`:"Зараз: <b>✏️ твоя карта</b>."}
$("#mapRnd").onclick=()=>{D.map=null;save();drawMapNote();KIT.toast("🎲 Тепер карта випадкова")};
/* редактор карти: вид зверху 24×24; сірі клітинки — бази, центр і бонуси, там будувати не можна */
function mapFree(a,b){const x=a-11.5,z=b-11.5;if(Math.hypot(x,z)<2.2)return true;for(let k=0;k<8;k++){const q=k/8*TAU+Math.PI/8;if(Math.hypot(Math.cos(q)*10.3-x,Math.sin(q)*10.3-z)<2.4)return true}for(let k=0;k<4;k++){const q=k/4*TAU;if(Math.hypot(Math.cos(q)*5.6-x,Math.sin(q)*5.6-z)<1.3)return true}return false}
$("#mapEd").onclick=()=>{const T=[[3,"🧱","Стіна","#adb5bd"],[2,"🪨","Камінь","#868e96"],[1,"📦","Ящик","#c0874f"],[0,"🧽","Гумка","#69db7c"]];let tool=3,mir=true,g=(D.map&&D.map.g||"0".repeat(MG*MG)).split("").map(Number);const CS=16;
 dlg("🗺️ Моя карта арени",`<p class="note" style="margin:0">Малюй перешкоди пальцем чи мишкою. Сірі клітинки — бази, центр і бонуси, там будувати не можна. «🪞 Чесна карта» повторює кожну клітинку в чотирьох кутах, щоб усім роботам було однаково.</p><canvas id="mapCv" width="${MG*CS}" height="${MG*CS}" style="align-self:center;width:min(100%,384px);height:auto;touch-action:none;border-radius:10px"></canvas><div class="row" style="justify-content:center">${T.map(t=>`<button class="tb" data-t="${t[0]}" aria-pressed="${t[0]===tool}">${t[1]} ${t[2]}</button>`).join("")}</div><div class="row" style="justify-content:center"><button class="tb" id="mMir" aria-pressed="true">🪞 Чесна карта</button><button class="tb" id="mClr">🧹 Очистити</button><button class="tb fight" id="mOk">✓ Грати на цій карті</button></div>`,()=>{
  const c=$("#mapCv"),x=c.getContext("2d");
  const draw=()=>{for(let a=0;a<MG;a++)for(let b=0;b<MG;b++){const v=g[a*MG+b];x.fillStyle=mapFree(a,b)?"#dee2e6":v?T.find(t=>t[0]===v)[3]:(a+b)%2?"#69db7c":"#5fcf72";x.fillRect(a*CS,b*CS,CS-1,CS-1)}x.fillStyle="#ffd43b";x.beginPath();x.arc(MG*CS/2,MG*CS/2,CS*1.2,0,TAU);x.fill()};draw();
  const put=(a,b)=>{const L=mir?[[a,b],[MG-1-a,b],[a,MG-1-b],[MG-1-a,MG-1-b]]:[[a,b]];L.forEach(([i,j])=>{if(!mapFree(i,j))g[i*MG+j]=tool})};
  const at=e=>{const r=c.getBoundingClientRect();return[Math.floor((e.clientX-r.left)/r.width*MG),Math.floor((e.clientY-r.top)/r.height*MG)]};let down=false;
  const go=e=>{const[a,b]=at(e);if(a>=0&&b>=0&&a<MG&&b<MG){put(a,b);draw()}};
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);down=true;go(e)};c.onpointermove=e=>{if(down)go(e)};c.onpointerup=c.onpointercancel=()=>down=false;
  $$("#dlgB [data-t]").forEach(y=>y.onclick=()=>{tool=+y.dataset.t;$$("#dlgB [data-t]").forEach(z=>z.setAttribute("aria-pressed",z===y))});
  $("#mMir").onclick=()=>{mir=!mir;$("#mMir").setAttribute("aria-pressed",mir)};$("#mClr").onclick=()=>{g=g.map(()=>0);draw()};
  $("#mOk").onclick=()=>{touch();D.map={g:g.join(""),from:"own"};save();drawMapNote();closeDlg();KIT.toast(g.some(v=>v)?"🗺️ Твоя карта готова! Запускай бій":"🗺️ Порожня арена без перешкод")}})};
/* ===================== старт ===================== */
function load(k,fresh){SETK=k;const d=!fresh&&KIT.load(null);D=d&&d.D?Object.assign(freshD(),d.D):freshD();L=d&&d.L?Object.assign(freshL(),d.L):freshL();if(sim)cleanup();phase="build";refreshShow();drawBuild();drawRules();showPanel();drawMapNote()}
if(CLASS_MODE){D=freshD();L=freshL();document.querySelector(".steps").hidden=true;$("#pBuild").hidden=true;phase="arena";refreshShow();drawArenaPanel();showPanel();document.title="Арена класу — РобоАрена 3D";$("#camM").hidden=true;$("#liveRule").closest(".panel").hidden=true;
 const h=document.createElement("h2");h.textContent="🏟️ Арена класу";h.style.cssText="margin:0;font:800 22px Unbounded,sans-serif";$(".ra").prepend(h)}
else{KIT.start({id:"roboarena",title:"РобоАрена 3D",sub:"запрограмуй робота-чемпіона",cls:4,sets:SETS,onSet(k,fresh){load(k,fresh)},skrynia:{take:{kinds:["hero","item","game"],label:"Взяти на арену",title:"🎒 Герой стане роботом, гра з ГраМайстерні — картою арени",fn:takeRec}}});
 const bq=QS.get("bot");if(bq){try{history.replaceState(null,"",location.pathname)}catch(e){}setTimeout(()=>{if(D)importDlg(bq)},700)}}
requestAnimationFrame(loop);
window.__RA={tick:(dt)=>tick(dt),get D(){return D},get L(){return L},get sim(){return sim},battle,go,end,statsOf,botCode,botParse,staticTips,parseRule,progHash,champsGet,drawRules,importDlg};
