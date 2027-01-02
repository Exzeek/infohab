/* МультСтудія 3D — urokinfo.com.ua. Three.js (MIT), усе генерується кодом: герої, фони, музика. */
/* пряма адреса, а не "three" з importmap: Safari до 16.4 (старі iPad) importmap не знає, і студія там не запускалася */
import * as THREE from "../../site/vendor/three.module.min.js";
import * as KR from "./krasa.js?v=1";
import {heroModel,heroBody,heroPose,dressed,drawnFace,faceTick,findLegs,findNeck} from "./geroi3d.js?v=3";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const W=1280,H=720,TAU=Math.PI*2;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- стан ---------- */
const KINDS={cat:{e:"🐱",n:"Котик"},robot:{e:"🤖",n:"Робот Біт"},fox:{e:"🦊",n:"Лисичка"},bug:{e:"🐞",n:"Бульбик"},bird:{e:"🐦",n:"Пташка"},dragon:{e:"🐲",n:"Дракончик"},ball:{e:"⚽",n:"М'ячик"},ufo:{e:"🛸",n:"НЛО"},alien:{e:"👽",n:"Прибулець"},snowman:{e:"⛄",n:"Сніговик",x:1},fir:{e:"🎄",n:"Ялинка",x:1},santa:{e:"🎅",n:"Миколай",x:1},deer:{e:"🦌",n:"Олень",x:1},gift:{e:"🎁",n:"Подарунок",x:1},hero:{e:"🎨",n:"Мій герой"}};
const BGS={stage:{e:"🎭",n:"Сцена"},meadow:{e:"🌳",n:"Галявина"},space:{e:"🌌",n:"Космос"},kosmosB:{e:"🪐",n:"Космос із Барвинки",img:"fony/kosmos.jpg"},sea:{e:"🏝️",n:"Острів"},city:{e:"🏙️",n:"Місто"},winter:{e:"🎄",n:"Новорічна ніч"},xroom:{e:"🏠",n:"Святкова кімната"}};
/* свої фони учня з 🎒 рюкзака: D.myBgs=[{id,name,img(JPEG dataURL)}] → BGS["my"+id] */
function regMyBgs(){for(const k in BGS)if(k.startsWith("my"))delete BGS[k];((typeof D!=="undefined"&&D&&D.myBgs)||[]).forEach(b=>{BGS["my"+b.id]={e:"🖼️",n:b.name,img:b.img,layers:b.layers}})}
const CAMS={wide:{e:"🎥",n:"Загальний план",p:[0,4.4,10],l:[0,.9,0]},close:{e:"🔍",n:"Ближче",p:[0,2.4,6.2],l:[0,1,0]},side:{e:"↗️",n:"Збоку",p:[7.5,3.4,6],l:[0,.8,0]},low:{e:"🦸",n:"Знизу (епічно)",p:[0,.7,6.8],l:[0,1.6,0]},top:{e:"🛸",n:"Згори",p:[0,10,3.2],l:[0,0,0]}};
const MUS={fun:{e:"🥳",n:"Весела"},space:{e:"🚀",n:"Космічна"},calm:{e:"🌙",n:"Спокійна"},epic:{e:"🏆",n:"Пригодницька"},disco:{e:"🪩",n:"Диско 80-х"},xmas:{e:"🔔",n:"Щедрик (новорічна)"},none:{e:"🔇",n:"Без музики"}};
const ACT={
 walk:{c:"mo",e:"➡️",n:"Іти",d:.9,num:1,st:1},
 back:{c:"mo",e:"⬅️",n:"Назад",d:.9,num:2,st:1},
 run:{c:"mo",e:"🏃",n:"Бігти",d:.45,num:4,st:1},
 sneak:{c:"mo",e:"🐾",n:"Крастися",d:1.2,num:2,st:1},
 hop:{c:"mo",e:"🐇",n:"Стрибками",d:.7,num:3,st:1},
 slide:{c:"mo",e:"⛸️",n:"Ковзати",d:.8,num:3,st:1},
 turn:{c:"mo",e:"🔄",n:"Обернутися",d:.6},
 center:{c:"mo",e:"🎯",n:"До центру",d:1},
 toCam:{c:"mo",e:"📷",n:"До глядача",d:1},
 circle:{c:"mo",e:"⭕",n:"Обійти коло",d:2.2},
 zigzag:{c:"mo",e:"⚡",n:"Зигзагом",d:1.8},
 jump:{c:"mo",e:"⤴️",n:"Стрибнути",d:.8},
 left:{c:"mo",e:"↶",n:"Ліворуч",d:.5},
 right:{c:"mo",e:"↷",n:"Праворуч",d:.5},
 spin:{c:"mo",e:"🌀",n:"Закрутитися",d:.9},
 fly:{c:"mo",e:"🪽",n:"Злетіти",d:1.4},
 clap:{c:"an",e:"👏",n:"Плескати",d:1.4},
 point:{c:"an",e:"👉",n:"Показати",d:1.5},
 strong:{c:"an",e:"💪",n:"Сила",d:1.5},
 nod:{c:"an",e:"🙂",n:"Кивнути «так»",d:1.2},
 nope:{c:"an",e:"🙅",n:"Похитати «ні»",d:1.2},
 look:{c:"an",e:"👀",n:"Роззирнутися",d:1.8},
 floss:{c:"an",e:"🕺",n:"Флос",d:1.8},
 dab:{c:"an",e:"😎",n:"Деб",d:1.1},
 moon:{c:"an",e:"🌙",n:"Місячна хода",d:1.8},
 robo:{c:"an",e:"🤖",n:"Робот-танець",d:2},
 flip:{c:"an",e:"🤸",n:"Сальто",d:1.1},
 win:{c:"an",e:"🏆",n:"Перемога",d:1.6},
 laugh:{c:"an",e:"😂",n:"Сміятися",d:1.4},
 sad:{c:"an",e:"😢",n:"Сумувати",d:1.8},
 scared:{c:"an",e:"😱",n:"Злякатися",d:1.1},
 sleep:{c:"an",e:"😴",n:"Заснути",d:2.2},
 heart:{c:"an",e:"❤️",n:"Сердечко",d:1.4},
 tele:{c:"an",e:"✨",n:"Телепорт",d:1.2},
 spring:{c:"an",e:"🏀",n:"Пружинка",d:1.5},
 hero:{c:"an",e:"🦸",n:"Супергерой",d:2},
 tornado:{c:"an",e:"🌪️",n:"Торнадо",d:1.8},
 wave:{c:"lo",e:"👋",n:"Помахати",d:1},
 dance:{c:"lo",e:"💃",n:"Танцювати",d:1.6},
 grow:{c:"lo",e:"⬆️",n:"Вирости",d:.6},
 shrink:{c:"lo",e:"⬇️",n:"Зменшитися",d:.6},
 say:{c:"lo",e:"💬",n:"Сказати",d:1.9,txt:"Привіт!"},
 sound:{c:"so",e:"🔔",n:"Звук",d:.5},
 wait:{c:"co",e:"⏳",n:"Чекати",d:1,num:1},
 repeat:{c:"co",e:"🔁",n:"Повторити",num:3},
 meet:{c:"co",e:"🤝",n:"Коли зустріне героя",d:0}
};
let D,L,sel=0,mode="dir",playing=null,recording=null,curFrame=-1;
/* 🌳 рухомі предмети фону: PROPS — дерева, хмари, ялинки… поточного фону; D.props[фон][номер]={x,y,z,r,s,m,h}; PV — предмети кадру під час програвання */
let PROPS=[],propSel=-1,PV=null,helperOff=0,FLAT=null;
function freshD(){return{bg:"stage",cam:"wide",music:"fun",title:"",hero:null,heroes:[],sounds:[],actors:[],frames:[],props:{},fps:6,nid:1,vol:{m:50,v:100},onion:28}}
function freshL(){return{played:0,runs:[],framesPlayed:[],recorded:0,recMeta:null,heroMade:0,bgs:{},cams:{},kinds:{},onionUsed:0,delFrame:0,spd:{},allPlayed:0,copyFrame:0,undo:0,onionOp:0,vol:0}}
/* закрили чи оновили вкладку одразу після дії: дописуємо, не чекаючи паузи */
const save=(()=>{let t=0;const go=()=>{clearTimeout(t);t=0;try{scSync();KIT.store({D,L})}catch(e){}};addEventListener("pagehide",()=>t&&go());document.addEventListener("visibilitychange",()=>document.hidden&&t&&go());return()=>{hist();clearTimeout(t);t=setTimeout(go,250)}})();
function touch(){try{KIT.touch()}catch(e){}}
function chk(){try{KIT.refresh()}catch(e){}}

/* ---------- Three.js сцена ---------- */
const out=$("#out"),octx=out.getContext("2d");
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,W/H,.1,200);
const hemi=new THREE.HemisphereLight(0xffffff,0x8a7f99,1.25);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1dc,2.1);sun.position.set(4,9,6);scene.add(sun);
const rim=new THREE.DirectionalLight(0x9ec5ff,.9);rim.position.set(-6,4,-6);scene.add(rim);
const camT={p:new THREE.Vector3(...CAMS.wide.p),l:new THREE.Vector3(...CAMS.wide.l)},camL=new THREE.Vector3(...CAMS.wide.l);
camera.position.copy(camT.p);camera.lookAt(camL);
KR.shadows(renderer,sun);

const MATS={};
function mat(c,o){const k=c+(o?JSON.stringify(o):"");return MATS[k]||(MATS[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.62,metalness:0},o||{})))}
const G={sph:new THREE.SphereGeometry(1,40,28),cap:new THREE.CapsuleGeometry(.5,1,10,24),cyl:new THREE.CylinderGeometry(1,1,1,32),cone:new THREE.ConeGeometry(1,1,32),box:new THREE.BoxGeometry(1,1,1,2,2,2),tor:new THREE.TorusGeometry(1,.28,16,40),ico:new THREE.IcosahedronGeometry(1,0),circ:new THREE.CircleGeometry(1,48),smile:new THREE.TorusGeometry(1,.22,8,24,Math.PI)};
function mesh(g,m,p,s,r){const o=new THREE.Mesh(g,m);if(p)o.position.set(...p);if(s!=null)Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);if(r)o.rotation.set(...r);return o}
function eyes(par,y,z,sp,sz){const w=mat("#ffffff",{roughness:.25}),b=mat("#1b1e28",{roughness:.2}),h=mat("#ffffff",{emissive:"#ffffff",emissiveIntensity:1});
 [-1,1].forEach(s=>{const g=new THREE.Group();g.userData.eye=1;g.position.set(s*sp,y,z);g.add(mesh(G.sph,w,[0,0,0],sz),mesh(G.sph,b,[0,0,sz*.55],sz*.62),mesh(G.sph,h,[sz*.25,sz*.28,sz*.95],sz*.2));par.add(g)});}
function cheeks(par,y,z,sp,s){const m=mat("#ff8fab",{roughness:.9,transparent:true,opacity:.75});[-1,1].forEach(k=>par.add(mesh(G.sph,m,[k*sp,y,z],[s,s*.6,s*.3])))}
const shadowTex=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,"rgba(0,0,0,.42)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const shadowMat=new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false});

/* герої: root(позиція/поворот) → body(стрибок/масштаб) → частини */
function build(kind,ghost,hid){
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);const P={root,body};
 const sh=mesh(G.circ,shadowMat.clone(),[0,.02,0],[.75,.75,1],[-Math.PI/2,0,0]);root.add(sh);P.shadow=sh;
 if(kind==="cat"){const c=mat("#ffa94d"),w=mat("#fff4e6"),d=mat("#e8590c");
  body.add(mesh(G.sph,c,[0,.78,0],[.62,.62,.55]),mesh(G.sph,w,[0,.72,.32],[.4,.42,.3]));
  const head=new THREE.Group();head.position.set(0,1.62,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.6,.52,.52]),mesh(G.cone,c,[-.36,.5,0],[.2,.34,.16],[0,0,.35]),mesh(G.cone,c,[.36,.5,0],[.2,.34,.16],[0,0,-.35]),mesh(G.cone,mat("#ffc9c9"),[-.35,.47,.05],[.1,.2,.08],[0,0,.35]),mesh(G.cone,mat("#ffc9c9"),[.35,.47,.05],[.1,.2,.08],[0,0,-.35]),mesh(G.sph,w,[0,-.14,.36],[.3,.2,.2]),mesh(G.sph,mat("#ff6b6b"),[0,-.04,.5],.06));
  eyes(head,.06,.43,.22,.13);cheeks(head,-.12,.45,.34,.09);KR.mouth(head,-.2,.55,.085);
  P.armL=new THREE.Group();P.armL.position.set(-.5,1.05,.1);P.armL.add(mesh(G.cap,c,[0,-.25,0],[.32,.42,.32]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.5,1.05,.1);P.armR.add(mesh(G.cap,c,[0,-.25,0],[.32,.42,.32]));body.add(P.armR);
  P.legL=mesh(G.sph,w,[-.26,.16,.12],[.2,.16,.26]);P.legR=mesh(G.sph,w,[.26,.16,.12],[.2,.16,.26]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.6,-.5);tail.add(mesh(G.cap,d,[0,.35,-.15],[.18,.7,.18],[-.5,0,0]));body.add(tail);P.tail=tail;}
 else if(kind==="robot"){const c=mat("#74c0fc",{roughness:.35,metalness:.25}),d=mat("#1c7ed6",{roughness:.4,metalness:.2}),s=mat("#1b1e28",{roughness:.2}),g=mat("#69db7c",{emissive:"#40c057",emissiveIntensity:.8});
  body.add(mesh(G.box,c,[0,.9,0],[1,.95,.7]),mesh(G.box,s,[0,.95,.36],[.6,.4,.02]),mesh(G.sph,g,[-.12,.95,.38],.06),mesh(G.sph,mat("#ffd43b",{emissive:"#fab005",emissiveIntensity:.8}),[.12,.95,.38],.06));
  const head=new THREE.Group();head.position.set(0,1.75,0);body.add(head);P.head=head;
  head.add(mesh(G.box,c,[0,0,0],[.95,.7,.75]),mesh(G.box,s,[0,0,.36],[.78,.48,.04]),mesh(G.cyl,d,[0,.45,0],[.04,.3,.04]),mesh(G.sph,mat("#ff6b6b",{emissive:"#fa5252",emissiveIntensity:1}),[0,.66,0],.1),mesh(G.cyl,d,[-.52,0,0],[.12,.08,.12],[0,0,Math.PI/2]),mesh(G.cyl,d,[.52,0,0],[.12,.08,.12],[0,0,Math.PI/2]));
  const ey=mat("#63e6be",{emissive:"#20c997",emissiveIntensity:1.4});head.add(mesh(G.sph,ey,[-.18,.03,.39],[.1,.12,.04]),mesh(G.sph,ey,[.18,.03,.39],[.1,.12,.04]),mesh(G.smile,ey,[0,-.08,.39],[.13,.13,.13],[0,0,Math.PI]));
  P.armL=new THREE.Group();P.armL.position.set(-.62,1.25,0);P.armL.add(mesh(G.cyl,d,[0,-.3,0],[.1,.55,.1]),mesh(G.sph,c,[0,-.62,0],.15));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.62,1.25,0);P.armR.add(mesh(G.cyl,d,[0,-.3,0],[.1,.55,.1]),mesh(G.sph,c,[0,-.62,0],.15));body.add(P.armR);
  P.legL=mesh(G.box,d,[-.25,.2,0],[.3,.4,.4]);P.legR=mesh(G.box,d,[.25,.2,0],[.3,.4,.4]);body.add(P.legL,P.legR);}
 else if(kind==="fox"){const c=mat("#ff7a1a"),w=mat("#fff9f0"),d=mat("#3b2a20");
  body.add(mesh(G.sph,c,[0,.8,0],[.55,.62,.5]),mesh(G.sph,w,[0,.72,.3],[.36,.42,.26]));
  const head=new THREE.Group();head.position.set(0,1.6,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.58,.5,.5]),mesh(G.cone,c,[0,-.08,.48],[.26,.42,.26],[Math.PI/2,0,0]),mesh(G.sph,w,[0,-.18,.4],[.32,.18,.3]),mesh(G.sph,d,[0,-.06,.86],.07),mesh(G.cone,c,[-.32,.52,0],[.2,.45,.12],[0,0,.25]),mesh(G.cone,c,[.32,.52,0],[.2,.45,.12],[0,0,-.25]),mesh(G.cone,d,[-.32,.68,0],[.1,.16,.08],[0,0,.25]),mesh(G.cone,d,[.32,.68,0],[.1,.16,.08],[0,0,-.25]));
  eyes(head,.1,.42,.2,.12);cheeks(head,-.08,.44,.34,.08);KR.mouth(head,-.25,.665,.075);
  P.armL=new THREE.Group();P.armL.position.set(-.46,1.05,.1);P.armL.add(mesh(G.cap,d,[0,-.22,0],[.26,.38,.26]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.46,1.05,.1);P.armR.add(mesh(G.cap,d,[0,-.22,0],[.26,.38,.26]));body.add(P.armR);
  P.legL=mesh(G.sph,d,[-.24,.15,.1],[.18,.15,.24]);P.legR=mesh(G.sph,d,[.24,.15,.1],[.18,.15,.24]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.6,-.45);tail.add(mesh(G.sph,c,[0,.3,-.35],[.3,.3,.6],[.6,0,0]),mesh(G.sph,w,[0,.62,-.72],[.2,.2,.24]));body.add(tail);P.tail=tail;}
 else if(kind==="bug"){const r=mat("#fa5252",{roughness:.3}),k=mat("#1b1e28",{roughness:.4});
  body.add(mesh(G.sph,r,[0,.75,0],[.85,.7,.95]),mesh(G.box,k,[0,1.2,0],[.04,.2,1.7]));
  [[-.4,.95,.35],[.4,.95,.35],[-.5,.85,-.3],[.5,.85,-.3],[0,1.15,-.55]].forEach(p=>body.add(mesh(G.sph,k,p,.17)));
  const head=new THREE.Group();head.position.set(0,1.05,.85);body.add(head);P.head=head;
  head.add(mesh(G.sph,k,[0,0,0],[.48,.42,.42]),mesh(G.cyl,k,[-.18,.45,0],[.03,.35,.03],[0,0,.3]),mesh(G.cyl,k,[.18,.45,0],[.03,.35,.03],[0,0,-.3]),mesh(G.sph,r,[-.27,.62,0],.08),mesh(G.sph,r,[.27,.62,0],.08));
  eyes(head,.08,.35,.17,.12);cheeks(head,-.1,.38,.28,.07);KR.mouth(head,-.2,.37,.075,1);
  P.armL=new THREE.Group();P.armL.position.set(-.7,.5,.3);P.armL.add(mesh(G.cyl,k,[0,-.2,0],[.06,.4,.06]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.7,.5,.3);P.armR.add(mesh(G.cyl,k,[0,-.2,0],[.06,.4,.06]));body.add(P.armR);
  P.legL=mesh(G.sph,k,[-.45,.12,-.2],.14);P.legR=mesh(G.sph,k,[.45,.12,-.2],.14);body.add(P.legL,P.legR);}
 else if(kind==="bird"){const c=mat("#4dabf7"),w=mat("#fff3bf"),o=mat("#ff922b");
  body.add(mesh(G.sph,c,[0,.95,0],[.62,.66,.6]),mesh(G.sph,w,[0,.85,.32],[.42,.44,.32]));
  const head=new THREE.Group();head.position.set(0,1.5,.1);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,.05,0],[.42,.4,.4]),mesh(G.cone,o,[0,-.02,.45],[.12,.26,.12],[Math.PI/2,0,0]),mesh(G.sph,c,[0,.42,-.05],[.08,.18,.08]));
  eyes(head,.12,.34,.16,.1);cheeks(head,-.05,.35,.26,.06);KR.mouth(head,-.13,.42,.08,1);
  P.armL=new THREE.Group();P.armL.position.set(-.55,1.05,0);P.armL.add(mesh(G.sph,c,[-.15,-.1,0],[.18,.42,.3],[0,0,.4]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.55,1.05,0);P.armR.add(mesh(G.sph,c,[.15,-.1,0],[.18,.42,.3],[0,0,-.4]));body.add(P.armR);
  P.legL=mesh(G.cyl,o,[-.18,.22,0],[.05,.4,.05]);P.legR=mesh(G.cyl,o,[.18,.22,0],[.05,.4,.05]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.85,-.55);tail.add(mesh(G.cone,c,[0,0,-.12],[.22,.4,.08],[-1.3,0,0]));body.add(tail);P.tail=tail;}
 else if(kind==="dragon"){const c=mat("#51cf66"),y=mat("#ffe066"),p=mat("#e599f7");
  body.add(mesh(G.sph,c,[0,.85,0],[.66,.75,.62]),mesh(G.sph,y,[0,.8,.35],[.44,.55,.3]));
  [.3,.7,1.05].forEach((z,i)=>body.add(mesh(G.cone,p,[0,1.3-i*.25,-.45-i*.12],[.12,.25,.12],[-.6,0,0])));
  const head=new THREE.Group();head.position.set(0,1.75,.05);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.6,.52,.55]),mesh(G.sph,c,[0,-.12,.42],[.42,.3,.3]),mesh(G.sph,mat("#2b8a3e"),[-.12,-.06,.7],.05),mesh(G.sph,mat("#2b8a3e"),[.12,-.06,.7],.05),mesh(G.cone,y,[-.3,.5,-.05],[.1,.3,.1],[-.3,0,.3]),mesh(G.cone,y,[.3,.5,-.05],[.1,.3,.1],[-.3,0,-.3]));
  eyes(head,.14,.46,.22,.13);cheeks(head,-.1,.47,.36,.08);KR.mouth(head,-.24,.69,.1);
  P.armL=new THREE.Group();P.armL.position.set(-.6,1.25,-.25);P.armL.add(mesh(G.cone,p,[-.35,.1,0],[.5,.7,.06],[0,0,1.2]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.6,1.25,-.25);P.armR.add(mesh(G.cone,p,[.35,.1,0],[.5,.7,.06],[0,0,-1.2]));body.add(P.armR);
  P.legL=mesh(G.sph,c,[-.3,.18,.1],[.22,.2,.28]);P.legR=mesh(G.sph,c,[.3,.18,.1],[.22,.2,.28]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.5,-.55);tail.add(mesh(G.cone,c,[0,0,-.4],[.22,.9,.22],[-1.6,0,0]));body.add(tail);P.tail=tail;}
 else if(kind==="ufo"){const w=mat("#f1f3f5",{roughness:.3,metalness:.35}),gl=mat("#74c0fc",{roughness:.1,metalness:.1,transparent:true,opacity:.82}),y=mat("#ffd43b",{emissive:"#fcc419",emissiveIntensity:1.1});
  const g=new THREE.Group();g.position.y=1.25;body.add(g);P.saucer=g;
  g.add(mesh(G.sph,w,[0,0,0],[1.15,.26,1.15]),mesh(G.tor,mat("#adb5bd",{roughness:.35,metalness:.4}),[0,0,0],[1.02,1.02,.9],[Math.PI/2,0,0]),mesh(G.sph,gl,[0,.22,0],[.55,.48,.55]));
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.add(mesh(G.sph,y,[Math.cos(a)*.92,-.04,Math.sin(a)*.92],.09))}
  const head=new THREE.Group();head.position.set(0,1.55,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,mat("#69db7c"),[0,0,0],[.24,.22,.22]));eyes(head,.03,.18,.09,.06);KR.mouth(head,-.09,.2,.05,1);
  const beam=mesh(G.cone,mat("#fff3bf",{transparent:true,opacity:.28,emissive:"#ffe066",emissiveIntensity:.6,depthWrite:false}),[0,.55,0],[.6,1.1,.6]);body.add(beam);sh.scale.set(1.1,1.1,1);}
 else if(kind==="alien"){const c=mat("#69db7c"),d=mat("#2f9e44"),s=mat("#7048e8",{roughness:.35});
  body.add(mesh(G.cap,s,[0,.72,0],[.62,.62,.55]),mesh(G.sph,mat("#fcc419",{emissive:"#fab005",emissiveIntensity:.6}),[0,.82,.33],.09));
  const head=new THREE.Group();head.position.set(0,1.62,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.62,.52,.52]),mesh(G.smile,mat("#1b1e28"),[0,-.17,.47],[.13,.13,.13],[0,0,Math.PI]));
  [-1,1].forEach(k=>{head.add(mesh(G.cyl,d,[k*.24,.55,0],[.03,.4,.03],[0,0,-k*.35]),mesh(G.sph,mat("#ffd43b",{emissive:"#fcc419",emissiveIntensity:.9}),[k*.33,.76,0],.09))});
  eyes(head,.06,.4,.22,.15);cheeks(head,-.12,.44,.36,.08);
  P.armL=new THREE.Group();P.armL.position.set(-.5,1.0,.05);P.armL.add(mesh(G.cap,c,[0,-.25,0],[.22,.44,.22]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.5,1.0,.05);P.armR.add(mesh(G.cap,c,[0,-.25,0],[.22,.44,.22]));body.add(P.armR);
  /* ноги з колінами-«пружинами»: стегно від стегна (точка обертання) і ступня — щоб «Місячна хода» була видно */
  const leg=x=>{const g=new THREE.Group();g.position.set(x,.36,.02);g.add(mesh(G.cap,s,[0,-.13,0],[.13,.3,.13]),mesh(G.sph,d,[0,-.3,.07],[.17,.11,.25]));return g};
  P.legL=leg(-.2);P.legR=leg(.2);body.add(P.legL,P.legR);}
 else if(kind==="ball"){const g=new THREE.Group();g.position.y=.55;body.add(g);P.spinner=g;
  g.add(mesh(G.sph,mat("#ffffff",{roughness:.4}),[0,0,0],.55));const k=mat("#1b1e28",{roughness:.5});
  [[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[.7,.7,0],[-.7,-.7,0],[.7,0,.7],[-.7,0,-.7],[0,.7,-.7],[0,-.7,.7]].forEach(v=>{const n=new THREE.Vector3(...v).normalize().multiplyScalar(.5);const m=mesh(G.sph,k,[n.x,n.y,n.z],[.16,.16,.08]);m.lookAt(n.clone().multiplyScalar(3));g.add(m)});
  const head=new THREE.Group();head.position.set(0,.6,0);body.add(head);P.head=head;sh.scale.set(.6,.6,1);}
 else if(kind==="hero"&&dollOf(hid)){/* 👗 герой з «Ательє»: зліплений у 3D за своїм образом, з руками, ногами й мімікою */A3.LOD.k=KR.Q.level?KR.Q.level>1?1:.8:.6;const d=A3.doll(THREE,dollOf(hid));body.add(d.g);P.doll=d;P.hid=hid;P.head=d.head;P.armL=d.armL;P.armR=d.armR;P.legL=d.legL;P.legR=d.legR;P.tail=d.tail;P.fb=Math.random()*4}
 else if(kind==="hero"){const g=new THREE.Group();body.add(g);P.card=g;
  const tex=heroTex(hid);const m=new THREE.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.4,side:THREE.DoubleSide,roughness:.8});
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);pl.position.y=1.02;g.add(pl);P.plane=pl;P.htex=tex;P.hid=hid;P.hmat=m;const hc=heroOf(hid);if(hc&&hc.cels&&hc.cels.length>1)P.cels=hc.cels.map((_,k)=>celTex(hc,k));
  const head=new THREE.Group();head.position.set(0,1.6,0);body.add(head);P.head=head;}
 else if(kind==="snowman"){const w=mat("#f8f9fa",{roughness:.85}),k=mat("#1b1e28",{roughness:.4}),br=mat("#7c4a1e"),rd=mat("#e03131");
  body.add(mesh(G.sph,w,[0,.55,0],[.62,.58,.62]),mesh(G.sph,w,[0,1.28,0],[.46,.44,.46]));
  [[0,1.42,.42],[0,1.24,.45],[0,1.06,.42]].forEach(p=>body.add(mesh(G.sph,k,p,.06)));
  body.add(mesh(G.tor,rd,[0,1.66,0],[.36,.36,.5],[Math.PI/2,0,0]),mesh(G.box,rd,[.18,1.45,.34],[.14,.4,.05],[0,0,.15]));
  const head=new THREE.Group();head.position.set(0,1.98,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,w,[0,0,0],.38),mesh(G.cone,mat("#ff922b"),[0,-.02,.52],[.07,.34,.07],[Math.PI/2,0,0]),mesh(G.smile,k,[0,-.14,.34],[.12,.12,.12],[0,0,Math.PI]));
  head.add(mesh(G.cyl,k,[0,.3,0],[.42,.04,.42]),mesh(G.cyl,k,[0,.52,0],[.27,.42,.27]),mesh(G.cyl,rd,[0,.37,0],[.28,.08,.28]));
  eyes(head,.1,.3,.13,.08);cheeks(head,-.08,.32,.24,.06);
  P.armL=new THREE.Group();P.armL.position.set(-.4,1.38,0);P.armL.add(mesh(G.cyl,br,[-.3,-.13,0],[.035,.7,.035],[0,0,-1.15]),mesh(G.cyl,br,[-.5,-.12,0],[.025,.22,.025],[0,0,-.3]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.4,1.38,0);P.armR.add(mesh(G.cyl,br,[.3,-.13,0],[.035,.7,.035],[0,0,1.15]),mesh(G.cyl,br,[.5,-.12,0],[.025,.22,.025],[0,0,.3]));body.add(P.armR);}
 else if(kind==="fir"){const gr=mat("#2b8a3e"),gr2=mat("#37b24d");
  body.add(mesh(G.cyl,mat("#8d5524"),[0,.2,0],[.16,.4,.16]));
  const tiers=[[.85,.4,1.05,gr],[.68,.95,.9,gr2],[.5,1.45,.75,gr]];tiers.forEach(([r,y,h,m])=>body.add(mesh(G.cone,m,[0,y+h/2,0],[r,h,r])));
  const bc=["#fa5252","#ffd43b","#4dabf7","#f783ac","#ffffff"];let n=0;
  tiers.forEach(([r,y,h])=>{for(let i=0;i<6;i++){const a=i/6*TAU+n*.5,hy=y+.12,rr=r*(1-(.12)/h)*.98;body.add(mesh(G.sph,mat(bc[(i+n)%5],{roughness:.2,metalness:.3,emissive:bc[(i+n)%5],emissiveIntensity:.25}),[Math.sin(a)*rr,hy,Math.cos(a)*rr],.075))}n++});
  body.add(mesh(G.ico,mat("#ffd43b",{emissive:"#fab005",emissiveIntensity:1.2,metalness:.3,roughness:.3}),[0,2.3,0],[.2,.2,.08]));
  const head=new THREE.Group();head.position.set(0,1.22,0);body.add(head);P.head=head;
  eyes(head,.05,.4,.13,.1);head.add(mesh(G.smile,mat("#1b1e28"),[0,-.12,.43],[.08,.08,.08],[0,0,Math.PI]));cheeks(head,-.08,.42,.24,.06);
  P.armL=new THREE.Group();P.armL.position.set(-.55,1.1,0);P.armL.add(mesh(G.cone,gr2,[-.18,.02,0],[.12,.4,.12],[0,0,1.35]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.55,1.1,0);P.armR.add(mesh(G.cone,gr2,[.18,.02,0],[.12,.4,.12],[0,0,-1.35]));body.add(P.armR);
  sh.scale.set(.9,.9,1);}
 else if(kind==="santa"){const r=mat("#e03131"),w=mat("#ffffff",{roughness:.9}),sk=mat("#ffd8b1"),k=mat("#1b1e28",{roughness:.4});
  body.add(mesh(G.sph,r,[0,.82,0],[.62,.7,.56]),mesh(G.box,w,[0,.85,.2],[.16,1.1,.4]),mesh(G.cyl,k,[0,.72,0],[.6,.12,.54]),mesh(G.box,mat("#ffd43b",{metalness:.5,roughness:.3}),[0,.72,.53],[.2,.14,.04]));
  const head=new THREE.Group();head.position.set(0,1.68,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,sk,[0,0,0],[.44,.42,.42]),mesh(G.sph,w,[0,-.28,.18],[.42,.4,.3]),mesh(G.sph,w,[-.13,-.08,.38],[.16,.07,.08]),mesh(G.sph,w,[.13,-.08,.38],[.16,.07,.08]),mesh(G.sph,mat("#ff8787"),[0,-.01,.43],.08));
  head.add(mesh(G.cone,r,[0,.48,-.04],[.4,.62,.4],[-.25,0,0]),mesh(G.tor,w,[0,.22,0],[.42,.42,.45],[Math.PI/2-.12,0,0]),mesh(G.sph,w,[0,.74,-.22],.1));
  eyes(head,.1,.36,.15,.09);KR.mouth(head,-.2,.465,.075,1);
  P.armL=new THREE.Group();P.armL.position.set(-.55,1.15,.05);P.armL.add(mesh(G.cap,r,[0,-.25,0],[.3,.44,.3]),mesh(G.sph,w,[0,-.58,0],.14));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.55,1.15,.05);P.armR.add(mesh(G.cap,r,[0,-.25,0],[.3,.44,.3]),mesh(G.sph,w,[0,-.58,0],.14));body.add(P.armR);
  P.legL=mesh(G.sph,k,[-.25,.14,.1],[.2,.16,.28]);P.legR=mesh(G.sph,k,[.25,.14,.1],[.2,.16,.28]);body.add(P.legL,P.legR);
  const bag=new THREE.Group();bag.position.set(0,1.05,-.55);bag.add(mesh(G.sph,mat("#a0522d",{roughness:.9}),[0,0,0],[.45,.5,.35]),mesh(G.cyl,mat("#ffd43b"),[0,.45,0],[.12,.08,.12]));body.add(bag);P.tail=bag;}
 else if(kind==="deer"){const c=mat("#a0673a"),w=mat("#fff4e6"),an=mat("#6b4423"),k=mat("#3b2a20");
  body.add(mesh(G.sph,c,[0,.8,0],[.55,.65,.5]),mesh(G.sph,w,[0,.75,.3],[.36,.44,.26]),mesh(G.tor,mat("#e03131"),[0,1.3,0],[.34,.34,.4],[Math.PI/2,0,0]),mesh(G.sph,mat("#ffd43b",{metalness:.6,roughness:.25}),[0,1.18,.36],.09));
  const head=new THREE.Group();head.position.set(0,1.68,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.5,.46,.46]),mesh(G.sph,w,[0,-.16,.32],[.3,.22,.24]),mesh(G.sph,mat("#fa5252",{emissive:"#e03131",emissiveIntensity:.6,roughness:.3}),[0,-.08,.56],.1));
  head.add(mesh(G.sph,c,[-.46,.16,0],[.24,.1,.12],[0,0,.4]),mesh(G.sph,c,[.46,.16,0],[.24,.1,.12],[0,0,-.4]));
  [-1,1].forEach(s=>{head.add(mesh(G.cyl,an,[s*.2,.55,0],[.05,.4,.05],[0,0,-s*.3]),mesh(G.cyl,an,[s*.32,.82,0],[.04,.28,.04],[0,0,-s*.7]),mesh(G.cyl,an,[s*.18,.82,0],[.04,.22,.04],[0,0,s*.3]))});
  eyes(head,.1,.38,.18,.11);cheeks(head,-.1,.4,.3,.07);KR.mouth(head,-.26,.54,.06);
  P.armL=new THREE.Group();P.armL.position.set(-.48,1.05,.1);P.armL.add(mesh(G.cap,c,[0,-.22,0],[.24,.38,.24]),mesh(G.sph,k,[0,-.48,0],.1));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.48,1.05,.1);P.armR.add(mesh(G.cap,c,[0,-.22,0],[.24,.38,.24]),mesh(G.sph,k,[0,-.48,0],.1));body.add(P.armR);
  P.legL=mesh(G.sph,k,[-.24,.14,.1],[.17,.14,.24]);P.legR=mesh(G.sph,k,[.24,.14,.1],[.17,.14,.24]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.6,-.48);tail.add(mesh(G.sph,w,[0,.05,-.05],.13));body.add(tail);P.tail=tail;}
 else if(kind==="gift"){const r=mat("#d6336c",{roughness:.45}),y=mat("#ffd43b",{roughness:.35,metalness:.2});
  body.add(mesh(G.box,r,[0,.45,0],[.9,.8,.9]),mesh(G.box,y,[0,.45,0],[.18,.82,.92]),mesh(G.box,y,[0,.45,0],[.92,.82,.18]),mesh(G.box,r,[0,.9,0],[1,.14,1]),mesh(G.box,y,[0,.9,0],[.2,.16,1.02]),mesh(G.box,y,[0,.9,0],[1.02,.16,.2]));
  /* обличчя з чотирьох боків — подарунок завжди «дивиться» в камеру */[0,1,2,3].forEach(q=>{const fc=new THREE.Group();fc.rotation.y=q*Math.PI/2;body.add(fc);const f=new THREE.Group();f.position.set(0,.5,.46);fc.add(f);eyes(f,.08,0,.24,.1);f.add(mesh(G.smile,mat("#1b1e28"),[0,-.12,.02],[.09,.09,.09],[0,0,Math.PI]));cheeks(f,-.06,.01,.34,.07)});
  const head=new THREE.Group();head.position.set(0,1,0);body.add(head);P.head=head;
  head.add(mesh(G.tor,y,[-.16,.1,0],[.16,.12,.16],[0,0,.5]),mesh(G.tor,y,[.16,.1,0],[.16,.12,.16],[0,0,-.5]),mesh(G.sph,y,[0,.04,0],.08));
  P.legL=mesh(G.sph,r,[-.25,.05,.15],[.14,.08,.18]);P.legR=mesh(G.sph,r,[.25,.05,.15],[.14,.08,.18]);body.add(P.legL,P.legR);}
{const L=[];root.traverse(o=>{if(o.isMesh&&o.geometry===G.smile)L.push(o)});L.forEach(o=>{o.userData.smile=1;const w=o.scale.x*1.05;KR.mouth(o.parent,o.position.y-w*.35,o.position.z+(kind==="robot"?.005:-.02),w,1)})}
 if(!ghost){root.updateMatrixWorld(true);KR.heroLook(P,kind,renderer);if(KR.Q.level)KR.castAll(root);sh.castShadow=sh.receiveShadow=false}KR.faceScan(P);
 if(ghost)root.traverse(o=>{if(o.isMesh&&o!==P.shadow){o.material=o.material.map?new THREE.MeshBasicMaterial({map:o.material.map,transparent:true,opacity:.28,alphaTest:.3,depthWrite:false,side:THREE.DoubleSide}):GHOST}});
 if(ghost){P.shadow.visible=false;P.ghost=1}
 return P;
}
const GHOST=new THREE.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.28,depthWrite:false});

/* ---------- 👗 образ з «Ательє»: рушій вантажимо лише тоді, коли такий герой є ---------- */
let A3=null,A3p=null;const LK={},LS_=new WeakMap(),lkKey=o=>{let k=LS_.get(o);if(!k)LS_.set(o,k=JSON.stringify(o));return k};
/* образ, готовий до ліплення (малюнки вже відкриті); ще вантажиться — null, а герой тим часом стоїть паперовий */
function lookOf(hid){const h=heroOf(hid);if(!h||!h.look)return null;const q=LK[h.id],sk=lkKey(h.look);if(q&&q.src===sk)return q.L;const n=LK[h.id]={src:sk,L:null};
 (A3p||(A3p=import("../../site/heroi3d.js").then(m=>A3=m))).then(m=>{const L=m.okLook(h.look);return L?m.ready(L):null}).then(L=>{if(!L||LK[h.id]!==n)return;n.L=L;reHero(h.id)}).catch(()=>{A3p=null});return null}
const dollOf=hid=>{const L=lookOf(hid);return L&&L.h!=="mine"?L:null},isDoll=a=>{const h=a&&a.kind==="hero"&&heroOf(a.hero);return!!(h&&h.look&&h.look.h!=="mine"&&!(LK[h.id]&&LK[h.id].bad))};
/* образ відкрився: ставимо справжню фігуру на місце паперової */
function reHero(id){let n=0;D.actors.forEach(a=>{const o=ACTORS.get(a.id);if(a.kind!=="hero"||(heroOf(a.hero)||{}).id!==id||!o)return;scene.remove(o.P.root,o.G.root);const s=o.s,v=o.P.root.visible;ACTORS.delete(a.id);n=1;syncActors();const q=ACTORS.get(a.id);q.s=s;q.P.root.visible=v});if(n){drawActors();if(mode==="fr"&&D.frames.length)regenThumbs()}}
/* 😮 міміка: настрій за дією чи позою */
function mood(s){return A3?A3.EMO[s.em]||A3.EMO[s.pose]||"ok":"ok"}
const talking=s=>!!(s.say&&/[a-zа-яіїєґ]/i.test(s.say)&&!/💤/.test(s.say));
/* ---------- мій герой: текстура-наліпка ---------- */
/* кілька власних героїв: у кожного своя текстура-наліпка */
const HTEX={};
function legBtn(){const a=D.actors[sel],h=a&&heroOf(a.hero);if(isDoll(a)||h&&h.look)return"";const L=h&&(HTEX[h.id]||{userData:{}}).userData.legs;if(h&&h.cels&&h.cels.length>1)return"";return`<button class="tb" id="legsA" aria-pressed="${!!(L&&h.legs!==0)}" title="Ноги героя крокують, коли він іде чи танцює">🦵 Ноги: ${L?(h.legs===0?"стоять":"крокують"):"не знайдено"}</button>`}
function heroOf(id){return(D.heroes||[]).find(h=>h.id===id)||(D.heroes||[])[0]}
function heroTex(id){const h=heroOf(id),key=h?h.id:"none";if(HTEX[key])return HTEX[key];const c=document.createElement("canvas");c.width=c.height=512;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;HTEX[key]=t;paintHero(t,h&&h.img);return t}
/* герой із кадрів (Барвинка → «🎞️ Оживи героя» → рюкзак): кожна фаза — своя текстура; кадри вже вирівняні, тож не обрізаємо, щоб стрибок лишився стрибком */
function celTex(h,k){const key=h.id+":"+k;if(HTEX[key])return HTEX[key];const c=document.createElement("canvas");c.width=c.height=512;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;HTEX[key]=t;
 const src=new Image();src.onload=()=>{const x=c.getContext("2d"),o=document.createElement("canvas");o.width=o.height=512;const ox=o.getContext("2d");
  for(let q=0;q<12;q++)ox.drawImage(src,Math.cos(q/12*TAU)*8,Math.sin(q/12*TAU)*8,512,512);ox.globalCompositeOperation="source-in";ox.fillStyle="#ffffff";ox.fillRect(0,0,512,512);
  x.clearRect(0,0,512,512);x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=10;x.drawImage(o,0,0);x.shadowBlur=0;x.drawImage(src,0,0,512,512);{const s3=document.createElement("canvas");s3.width=s3.height=512;s3.getContext("2d").drawImage(src,0,0,512,512);t.userData.src3=s3}t.userData.ver=1;t.needsUpdate=true};src.src=h.cels[k];return t}
function paintHero(tex,img){const c=tex.image,x=c.getContext("2d");x.clearRect(0,0,512,512);
 if(!img){x.font="300px serif";x.textAlign="center";x.textBaseline="middle";x.fillText("🎨",256,280);tex.needsUpdate=true;return}
 const src=new Image();src.onload=()=>{/* обрізаємо по малюнку й ставимо «на ноги» */
  const a=document.createElement("canvas");a.width=a.height=512;const ax=a.getContext("2d");ax.drawImage(src,0,0,512,512);const d=ax.getImageData(0,0,512,512).data;let x0=512,y0=512,x1=0,y1=0;
  for(let y=0;y<512;y+=2)for(let xx=0;xx<512;xx+=2)if(d[(y*512+xx)*4+3]>20){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<=x0){x0=0;y0=0;x1=511;y1=511}const w=x1-x0+2,h=y1-y0+2,k=Math.min(460/w,460/h),dw=w*k,dh=h*k;
  const im=document.createElement("canvas");im.width=im.height=512;im.getContext("2d").drawImage(a,x0,y0,w,h,(512-dw)/2,500-dh,dw,dh);
  x.clearRect(0,0,512,512);const t=document.createElement("canvas");t.width=t.height=512;const tx=t.getContext("2d");
  /* біла обводка наліпки */
  for(let q=0;q<16;q++){const dx=Math.cos(q/16*TAU)*12,dy=Math.sin(q/16*TAU)*12;tx.drawImage(im,dx,dy,512,512)}
  tx.globalCompositeOperation="source-in";tx.fillStyle="#ffffff";tx.fillRect(0,0,512,512);
  x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=10;x.drawImage(t,0,0);x.shadowBlur=0;x.drawImage(im,0,0,512,512);tex.userData.src3=im;tex.userData.legs=findLegs(im);tex.userData.neck=findNeck(im);tex.userData.ver=(tex.userData.ver||0)+1;tex.needsUpdate=true;if(typeof drawActors==="function"&&$("#actors"))drawActors()};src.src=img}
/* ріже картку на голову, тулуб і дві ноги (або склеює назад). Голову відрізаємо лише на час руху головою */
/* намальований герой дивиться в бік руху: праворуч — як намалювали, ліворуч — дзеркально */
function cardFlip(r){return Math.sin(r)<-.1?-1:1}
/* 🔄 повороти картки в програмі: справжній 3D-оберт замість миттєвого «перевертання».
   cf — бік, з якого почали; yx — додатковий кут. Наприкінці оберту на 180° видно дзеркальний бік — те саме, що й раніше. */
function cardTurn(st,A,f,to,k,e){
 if(A==="spin"||A==="tornado"||A==="tele"){st.cf=cardFlip(f.rot);st.yx=A==="tele"?k*TAU*2:e*TAU*(A==="spin"?1:4);return}
 if(A!=="turn"&&A!=="left"&&A!=="right"&&A!=="meetTurn")return;const dr=to.rot-f.rot;if(Math.abs(dr)<.02)return;
 const c0=cardFlip(f.rot),c1=cardFlip(to.rot),sg=Math.sign(dr);st.cf=c0;st.yx=sg*(c0!==c1?e*Math.PI:A==="turn"?e*TAU:Math.sin(k*Math.PI)*1.2)}
/* 📦 товщина картки: коли героя повернуто боком, видно білий картонний край, а не порожнечу */
const CARD_T=.05;
function edgeGeo(cv,x0,x1,y0,y1,ox,oy){const n=128,q=512/n,d=cv.getContext("2d",{willReadFrequently:true}).getImageData(0,0,512,512).data,on=(i,j)=>{const x=(i+.5)*q,y=(j+.5)*q;return x>=x0&&x<x1&&y>=y0&&y<y1&&d[((y|0)*512+(x|0))*4+3]>150},pos=[],nor=[],ix=[];
 const X=i=>i*q/256-1-ox,Y=j=>2.02-j*q/256-oy,T=CARD_T,quad=(xa,ya,xb,yb,nx,ny)=>{const o=pos.length/3;pos.push(xa,ya,T,xb,yb,T,xb,yb,-T,xa,ya,-T);for(let z=0;z<4;z++)nor.push(nx,ny,0);ix.push(o,o+1,o+2,o,o+2,o+3)};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(!on(i,j))continue;if(!on(i-1,j))quad(X(i),Y(j),X(i),Y(j+1),-1,0);if(!on(i+1,j))quad(X(i+1),Y(j+1),X(i+1),Y(j),1,0);if(!on(i,j-1))quad(X(i+1),Y(j),X(i),Y(j),0,1);if(!on(i,j+1))quad(X(i),Y(j+1),X(i+1),Y(j+1),0,-1)}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));g.setIndex(ix);return g}
const EDGE=new THREE.MeshStandardMaterial({color:"#f8f9fa",roughness:.9,side:THREE.DoubleSide});
function cardThick(P,on){if(P.ghost)return;const cel=P.cels?P.cels.indexOf(P.plane.material.map):-1,tex=cel>=0?P.cels[cel]:P.htex,key=cel+"/"+(tex.userData.ver||0)+"/"+(P.legVer||"");
 if(on&&(!P.th||P.th.key!==key)){thickOff(P);const L=!P.cels&&P.cLegL?P.htex.userData.legs:null,c=tex.image,all=[],add=(par,src,geo)=>{const b=new THREE.Mesh(src.geometry,src.material);b.position.set(src.position.x,src.position.y,-CARD_T);const e=new THREE.Mesh(geo,EDGE);par.add(b,e);all.push([par,b,e])};
  const N=P.cHead?P.htex.userData.neck:null;add(P.card,P.plane,edgeGeo(c,0,512,N?N.y-2:0,L?L.hip+4:512,0,0));if(N)add(P.cHead,P.cHead.children[0],edgeGeo(c,0,512,0,N.y+3,P.cHead.position.x,P.cHead.position.y));
  if(L)[[P.cLegL,0,L.split],[P.cLegR,L.split,512]].forEach(([g,a,b])=>add(g,g.children[0],edgeGeo(c,a,b,L.hip,512,g.position.x,g.userData.y)));P.th={key,all}}
 if(P.th){P.th.all.forEach(([,b,e])=>b.visible=e.visible=on);P.plane.position.z=on?CARD_T:0;[P.cLegL,P.cLegR,P.cHead].forEach(g=>{if(g)g.children[0].position.z=on?CARD_T:0})}}
function thickOff(P){if(!P.th)return;P.th.all.forEach(([par,b,e])=>{par.remove(b,e);e.geometry.dispose()});P.th=null}
function cardLegs(P,hd){const h=heroOf(P.hid),L=P.htex.userData.legs,on=!!(L&&!(h&&h.legs===0)&&!P.cels),N=hd&&!P.cels&&P.htex.userData.neck||null,ver=(P.htex.userData.ver||0)+"/"+on+"/"+!!N;if(P.legVer===ver)return;P.legVer=ver;thickOff(P);
 const g=P.card,uv=(geo,u0,u1,v0,v1)=>{const a=geo.attributes.uv;a.setXY(0,u0,v1);a.setXY(1,u1,v1);a.setXY(2,u0,v0);a.setXY(3,u1,v0);a.needsUpdate=true;return geo};
 if(P.cLegL){g.remove(P.cLegL,P.cLegR);P.cLegL=P.cLegR=null}
 if(P.cHead){g.remove(P.cHead);P.cHead=null}
 if(!on&&!N){P.plane.geometry=new THREE.PlaneGeometry(2,2);P.plane.position.y=1.02;return}
 const Y=py=>2.02-py/256,X=px=>px/256-1,y0=N?N.y-2:0,y1=on?L.hip+4:512;
 P.plane.geometry=uv(new THREE.PlaneGeometry(2,(y1-y0)/256),0,1,1-y1/512,1-y0/512);P.plane.position.y=(Y(y0)+Y(y1))/2;
 if(N){const grp=new THREE.Group(),hh=(N.y+3)/256;grp.position.set(X(N.x),Y(N.y),.008);const m=new THREE.Mesh(uv(new THREE.PlaneGeometry(2,hh),0,1,1-(N.y+3)/512,1),P.hmat);m.position.set(-X(N.x),hh/2-3/256,0);grp.add(m);g.add(grp);P.cHead=grp}
 if(!on)return;
 const hip=L.hip,sp=L.split;
 const leg=(x0,x1)=>{const grp=new THREE.Group();grp.position.set(X((x0+x1)/2),Y(hip),.004);const hh=(512-hip)/256,ww=(x1-x0)/256;
  const m=new THREE.Mesh(uv(new THREE.PlaneGeometry(ww,hh),x0/512,x1/512,0,1-hip/512),P.hmat);m.position.y=-hh/2;grp.add(m);grp.userData.y=grp.position.y;g.add(grp);return grp};
 P.cLegL=leg(0,sp);P.cLegR=leg(sp,512)}


/* 🏆 легендарна річ із рюкзака: та сама модель, що на картці трофея (site/trofei3d.js), стоїть на сцені справжнім предметом.
   Модель ще вантажиться чи не відкрилась — лишається намальована фігурка */
let TR3=null;const trMod=()=>TR3||(TR3=import("../../site/trofei3d.js").catch(()=>{TR3=null;return null}));
function trof3(P){const h=P.hid!=null&&heroOf(P.hid),k=h&&h.trof;if(!k){if(P.tr&&P.tr.w){P.card.remove(P.tr.w.g);P.plane.visible=true}P.tr=null;return null}
 if(!P.tr||P.tr.k!==k){const q=P.tr={k,w:null};trMod().then(m=>{if(!m||P.tr!==q)return;let w=null;try{w=m.wear(THREE,k)}catch(e){}if(!w)return;w.g.scale.setScalar(1.95);w.g.position.y=1.04;
  w.g.traverse(o=>{if(!o.isMesh&&!o.isLineSegments)return;if(P.ghost){if(o.isMesh)o.material=GHOST;else o.visible=false}else if(KR.Q.level&&o.isMesh&&!o.material.transparent)o.castShadow=true});P.card.add(w.g);P.plane.visible=false;if(P.h3&&P.h3.cur)P.h3.cur.mesh.visible=false;q.w=w})}
 return P.tr.w}

/* 🧸 об'ємний герой замість картки: одна фігура на малюнок (у героя з кадрів — на кожен кадр). Не вийшло — лишається паперовий */
function hero3(P){const cel=P.cels?P.cels.indexOf(P.plane.material.map):-1,tex=cel>=0?P.cels[cel]:P.htex,u=tex.userData;const lk=cel<0&&lookOf(P.hid);if(lk&&lk.im)return look3d(P,lk);if(!u.src3)return P.h3&&P.h3.cur||null;
 if(u.m3v!==u.ver){u.m3v=u.ver;try{u.m3=heroModel(u.src3,cel>=0?null:{neck:u.neck,legs:u.legs})}catch(e){u.m3=null}}
 const M=P.h3||(P.h3={k:{}}),key=cel+"/"+u.ver,old=M.k[cel];if(!old||old.key!==key){if(old&&old.b){P.card.remove(old.b.mesh);old.b.mesh.material.dispose()}
  const b=u.m3?heroBody(u.m3,P.ghost?new THREE.MeshBasicMaterial({map:u.m3.tex,transparent:true,opacity:(D.onion||28)/100,depthWrite:false}):new THREE.MeshStandardMaterial({map:u.m3.tex,roughness:.72})):null;
  if(b){b.mesh.castShadow=!P.ghost;b.mesh.receiveShadow=!P.ghost;P.card.add(b.mesh);if(!P.ghost&&cel<0)drawnFace(b,u.src3,null,u.neck)}M.k[cel]={key,b}}
 const cur=M.k[cel].b;if(M.cur!==cur){if(M.cur)M.cur.mesh.visible=false;if(cur)cur.mesh.visible=true;M.cur=cur}P.plane.visible=!cur;return cur}
/* 👗🖍️ свій малюнок, одягнений в Ательє: тіло надуваємо, а убір, спідниця, плащ і річ у руці — окремі 3D-речі на кістках */
function look3d(P,L){const M=P.h3||(P.h3={k:{}});if(!M.k.look){let b=null;try{b=dressed(A3,L,m=>P.ghost?new THREE.MeshBasicMaterial({map:m,transparent:true,opacity:(D.onion||28)/100,depthWrite:false}):new THREE.MeshStandardMaterial({map:m,roughness:.72}),!P.ghost);
   if(b){P.card.add(b.mesh);if(!P.ghost){if(KR.Q.level)KR.castAll(b.mesh)}else b.mesh.traverse(o=>{if(o.isMesh&&o!==b.mesh)o.material=GHOST})}}catch(e){b=null}M.k.look={b}}
 const b=M.k.look.b;for(const k in M.k)if(M.k[k].b&&M.k[k].b!==b)M.k[k].b.mesh.visible=false;M.cur=b;P.plane.visible=!b;return b}

/* ---------- фони ---------- */
let bgGroup=null,bgAnim=[];
function skyTex(top,bot){const c=document.createElement("canvas");c.width=4;c.height=256;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function ground(r,col,y){return mesh(new THREE.CylinderGeometry(r,r*1.04,.5,64),mat(col,{roughness:.9}),[0,(y||0)-.25,0])}
function tree(x,z,s){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.add(mesh(G.cyl,mat("#8d5524"),[0,.6,0],[.15,1.2,.15]),mesh(G.sph,mat("#40c057"),[0,1.6,0],[.75,.7,.75]),mesh(G.sph,mat("#69db7c"),[.35,1.95,.1],[.45,.42,.45]),mesh(G.sph,mat("#2f9e44"),[-.3,1.4,.3],[.4,.38,.4]));
 if(KR.Q.level){g.children.slice(1).forEach(c=>{c.material=mat("#2b8a3e",{roughness:.9});c.scale.multiplyScalar(.93)});g.add(mesh(G.cyl,mat("#7a4a20",{roughness:.9}),[.2,1.05,0],[.06,.5,.06],[0,0,-.7]));KR.leaves(g,[[0,1.6,0,.76],[.35,1.95,.1,.46],[-.3,1.4,.3,.41]],KR.Q.level>1?520:260,.29,Math.round(x*7+z*3+40))}return g}
/* святкова ялинка з гірляндою, що мерехтить (для новорічних фонів) */
function xmasFir(x,z,s,top){const big=new THREE.Group();big.position.set(x,0,z);big.scale.setScalar(s);big.add(mesh(G.cyl,mat("#8d5524"),[0,.2,0],[.18,.4,.18]));
 [[1,.35,1.1],[.8,.95,.95],[.58,1.5,.8]].forEach(([r,y,h])=>{big.add(mesh(G.cone,mat("#2b8a3e"),[0,y+h/2,0],[r,h,r]));if(top)big.add(mesh(G.cone,top,[0,y+h*.98,0],[r*.28,h*.22,r*.28]))});
 const lc=["#ff6b6b","#ffd43b","#69db7c","#4dabf7","#f783ac"],lights=[];
 for(let i=0;i<34;i++){const f=i/34,y=.45+f*1.75,r=1.02*(1-f*.8),a=f*TAU*3.2;const m=new THREE.MeshStandardMaterial({color:lc[i%5],emissive:lc[i%5],emissiveIntensity:1.4});lights.push(m);big.add(mesh(G.sph,m,[Math.sin(a)*r,y,Math.cos(a)*r],.06))}
 if(!top)[[.5,.7,.4],[-.6,.6,.3],[.2,1.2,.6],[-.3,1.35,-.5],[.45,1.65,.2],[-.25,1.9,.3]].forEach((p,i)=>big.add(mesh(G.sph,mat(["#e03131","#ffd43b","#4c6ef5"][i%3],{metalness:.5,roughness:.2}),p,.1)));
 big.add(mesh(G.ico,mat("#ffd43b",{emissive:"#fab005",emissiveIntensity:1.6}),[0,2.45,0],[.24,.24,.1]));
 bgAnim.push(t=>lights.forEach((m,i)=>m.emissiveIntensity=RM?1.2:.5+Math.max(0,Math.sin(t*3+i*1.3))*1.4));return big}
function gifts(g,list){list.forEach(([c1,c2,x,z,s,r])=>{const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=r;b.add(mesh(G.box,mat(c1),[0,s/2,0],[s,s,s]),mesh(G.box,mat(c2),[0,s/2,0],[s*.2,s*1.02,s*1.02]),mesh(G.box,mat(c2),[0,s/2,0],[s*1.02,s*1.02,s*.2]));g.add(b)})}
function cloud(x,y,z,s){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);const m=mat("#ffffff",{roughness:1});[[0,0,0,.8],[.8,-.1,0,.6],[-.8,-.15,0,.55],[.3,.35,0,.55],...(KR.Q.level?[[-.35,.32,.1,.48],[1.3,-.2,.05,.36],[-1.3,-.22,0,.34],[.1,-.12,.4,.5]]:[])].forEach(p=>g.add(mesh(G.sph,m,[p[0],p[1],p[2]],p[3])));if(KR.Q.level)g.traverse(o=>{o.userData.nosh=1});return g}
let shownBg=null;let shownLt="day";/* світло сцени: l — із кадру, інакше з мультика; у старих мультиках завжди день */
function useBg(k,l){k=BGS[k]?k:"stage";l=KR.LIGHTS[l=l||(D&&D.light)||"day"]?l:"day";if(k!==shownBg||l!==shownLt){shownLt=l;if(k!==shownBg)propSel=-1;const ps=propSel;shownBg=k;setBg(k);propSel=ps<PROPS.length?ps:-1;propUI()}}
/* пристрій не встигає — студія сама спрощує картинку й перебудовує сцену */
KR.Q.on=()=>{KR.shadows(renderer,sun);for(const[,o]of ACTORS){scene.remove(o.P.root);if(o.G)scene.remove(o.G.root)}ACTORS.clear();const b=shownBg;shownBg=null;useBg(b,shownLt);syncActors()};
function useCam(k,cut){const c=CAMS[k];if(c){camT.p.set(...c.p);camT.l.set(...c.l);if(cut){camera.position.copy(camT.p);camL.copy(camT.l)}}}
function setBg(k){if(bgGroup){scene.remove(bgGroup)}bgAnim=[];PROPS=[];propSel=-1;FLAT=null;propUI();const g=bgGroup=new THREE.Group();scene.add(g);scene.fog=null;KR.pause(2500);buildBg(k,g);
 /* колір неба й туману — під обране світло; тінь, зірки вночі */
 KR.setLight(scene,hemi,sun,rim,shownLt);const pic=!!(BGS[k]&&BGS[k].img);if(KR.Q.level){if(pic)KR.shadowFloor(g);else g.children.forEach(c=>{if(!c.isPoints&&!c.isLight)KR.castAll(c)})}
 if(shownLt==="night"&&!pic&&k!=="xroom"&&k!=="stage"&&k!=="space"&&k!=="winter")KR.nightStars(g,34);
 if(!pic){g.traverse(o=>{if(o.isMesh)o.userData.bg=1});PROPS=propScan(g);propUI()}}
/* небо: градієнт, уже підфарбований ранком, вечором чи ніччю */
function sky(top,bot){const c=KR.skyCols(top,bot,shownLt),t=skyTex(c[0],c[1]);t.userData.sky=1;scene.background=t}
function fog(c,a,b){scene.fog=new THREE.Fog(KR.skyCols(c,c,shownLt)[1],a,b)}
function buildBg(k,g){const HQ=KR.Q.level;
 if(BGS[k]&&BGS[k].img&&BGS[k].layers&&BGS[k].layers.length){scene.background=skyTex("#e9ecef","#ced4da");flatSetup(k);propUI();return}
 if(BGS[k]&&BGS[k].img){const C=setBg.tex||(setBg.tex={}),src=BGS[k].img;if(C[k]&&C[k].src===src){scene.background=C[k].t;return}/* картинка */scene.background=skyTex("#e9ecef","#ced4da");new THREE.TextureLoader().load(src,t=>{t.colorSpace=THREE.SRGBColorSpace;C[k]={src,t};if(shownBg===k){scene.background=t;KR.setLight(scene,hemi,sun,rim,shownLt)}});return}
 if(k==="stage"){sky("#2b1a4a","#7b2f5a");{const f=ground(6.4,"#b07a4f");if(HQ)f.material=KR.planks("#c08a5a");g.add(f)}
  const cur=mat("#c92a2a",{roughness:.85});for(let i=0;i<14;i++){const a=-1.25+i*.19;g.add(mesh(G.cyl,cur,[Math.sin(a)*8.5,4,-Math.cos(a)*8.5+1],[.45,9,.45]))}
  g.add(mesh(G.box,mat("#ffd43b",{metalness:.4,roughness:.35}),[0,8.2,-6.5],[18,.6,.6]));
  for(let i=0;i<9;i++)g.add(mesh(G.sph,mat("#fff3bf",{emissive:"#ffd43b",emissiveIntensity:1.2}),[-6+i*1.5,.05,4.6],.12));
  const spot=mesh(G.circ,new THREE.MeshBasicMaterial({color:"#fff3bf",transparent:true,opacity:.18,depthWrite:false}),[0,.02,0],[3.2,3.2,1],[-Math.PI/2,0,0]);g.add(spot);
  if(HQ){KR.beam(g,-6,2,-1.6,.4,"#ffe9b8");KR.beam(g,6,2,1.6,.4,"#ffd6f2");for(let i=0;i<15;i++){const v=mesh(G.sph,mat("#a61e1e",{roughness:.8}),[-7+i,8.1-Math.abs(i%2)*.25,-6.1],[.62,.95,.28]);v.userData.deco=1;g.add(v)}}}
 if(k==="meadow"){sky("#4dabf7","#d0ebff");fog("#d0ebff",18,40);g.add(((m)=>{m.material=KR.groundLook(m.material,"grass");return m})(ground(6.4,HQ?"#58c96b":"#69db7c")),mesh(G.sph,mat("#8ce99a",{roughness:1}),[0,HQ?-33:-30,-38],[60,34,20]));
  [[-5,-3,1.2],[5.2,-2.5,1],[-3.2,-4.6,.9],[3.5,-4.8,1.1],[0,-6,1.3]].forEach(p=>g.add(tree(...p)));
  for(let i=0;i<26;i++){const a=Math.random()*TAU,r=1.5+Math.random()*4.6,c=["#ff8787","#ffd43b","#f783ac","#ffffff","#b197fc"][i%5];const f=HQ?mesh(KR.flowerGeo(c),KR.flowerMat(),[Math.cos(a)*r,.11,Math.sin(a)*r],1.25,[(i%3-1)*.14,i,0]):mesh(G.sph,mat(c),[Math.cos(a)*r,.12,Math.sin(a)*r],.09);g.add(f)}
  const cl=[cloud(-7,7,-12,1.4),cloud(6,8,-14,1.8),cloud(0,9.5,-16,1.2)];cl.forEach(c=>{g.add(c);bgAnim.push(t=>{c.position.x+=.004;if(c.position.x>14)c.position.x=-14})});
  g.add(mesh(G.sph,mat("#ffe066",{emissive:"#fcc419",emissiveIntensity:1.5}),[9,11,-20],1.6));
  if(HQ){KR.grass(g,6.3,HQ>1?2600:1100,"#ffffff");KR.farHills(g,["#74d687","#5fc6a0"],"#2f9e5b")}}
 if(k==="space"){sky("#0b0b2b","#2b1b5e");{const f=ground(6.4,"#ced4da");f.material=KR.groundLook(f.material,"moon");g.add(f)}
  [[1.5,.01,1,.5],[-2.6,.01,-1.2,.7],[3.2,.01,-2.4,.45],[-1,.01,2.6,.35]].forEach(p=>g.add(HQ?mesh(KR.crater(),mat("#c3c9d1",{roughness:1}),[p[0],0,p[2]],[p[3],.8,p[3]]):mesh(G.circ,mat("#adb5bd",{roughness:1}),[p[0],p[1],p[2]],[p[3],p[3],1],[-Math.PI/2,0,0])));
  const sg=new THREE.BufferGeometry(),n=900,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const v=new THREE.Vector3().randomDirection().multiplyScalar(40+Math.random()*20);if(v.y<-2)v.y=-v.y;pos.set([v.x,v.y,v.z],i*3)}
  sg.setAttribute("position",new THREE.BufferAttribute(pos,3));const st=new THREE.Points(sg,new THREE.PointsMaterial({color:"#ffffff",size:.18,sizeAttenuation:true}));g.add(st);bgAnim.push(t=>st.rotation.y+=.0004);
  const pl=new THREE.Group();pl.position.set(-8,7,-16);pl.add(mesh(G.sph,mat("#9775fa",{roughness:.5}),[0,0,0],2.4),mesh(G.tor,mat("#ffd8a8",{roughness:.4}),[0,0,0],[3.6,3.6,.35],[1.25,.3,0]));g.add(pl);bgAnim.push(t=>pl.rotation.y+=.002);
  g.add(mesh(G.sph,mat("#4dabf7",{emissive:"#1971c2",emissiveIntensity:.4}),[9,4,-18],1.4));
  const rk=new THREE.Group();rk.position.set(4.6,0,-3.4);rk.add(mesh(G.cap,mat("#f1f3f5",{metalness:.3,roughness:.35}),[0,1.4,0],[.9,1.6,.9]),mesh(G.cone,mat("#fa5252"),[0,2.6,0],[.46,.8,.46]),mesh(G.sph,mat("#74c0fc",{emissive:"#339af0",emissiveIntensity:.5}),[0,1.7,.42],[.2,.2,.08]),mesh(G.cone,mat("#fa5252"),[-.5,.5,0],[.3,.6,.1]),mesh(G.cone,mat("#fa5252"),[.5,.5,0],[.3,.6,.1]));g.add(rk);}
 if(k==="sea"){sky("#3bc9db","#e3fafc");fog("#e3fafc",20,45);{const f=ground(6.4,"#ffe8a1");f.material=KR.groundLook(f.material,"sand");g.add(f)}
  const wg=new THREE.PlaneGeometry(80,80,60,60);wg.rotateX(-Math.PI/2);const water=mesh(wg,HQ?KR.waterMat(renderer):mat("#22b8cf",{roughness:.25,metalness:.1,transparent:true,opacity:.92}),[0,HQ?-.13:-.15,0]);g.add(water);if(HQ&&!RM)bgAnim.push(water.material.userData.tick);
  const base=wg.attributes.position.array.slice();bgAnim.push(t=>{const a=wg.attributes.position.array;for(let i=0;i<a.length;i+=3){const q=HQ?clamp((Math.hypot(base[i],base[i+2])-7)/5,0,1):1;a[i+1]=(Math.sin(base[i]*.5+t*1.6)*.08+Math.cos(base[i+2]*.4+t*1.2)*.08)*q}wg.attributes.position.needsUpdate=true});
  const palm=new THREE.Group();palm.position.set(-4.4,0,-2.8);for(let i=0;i<6;i++)palm.add(mesh(G.cyl,mat("#b07a4f"),[Math.sin(i*.25)*.2*i*.3,.4+i*.55,0],[.16-i*.012,.55,.16-i*.012],[0,0,-.06*i]));
  for(let i=0;i<6;i++){const a=i/6*TAU;if(HQ){palm.add(mesh(KR.palmLeaf(),KR.palmMat(),[.45,3.42,0],1,[0,-a,0]),mesh(KR.palmLeaf(),KR.palmMat(),[.45,3.36,0],.78,[0,-a+.5,-.35]))}else palm.add(mesh(G.sph,mat("#2f9e44"),[Math.cos(a)*.9+.5,3.4,Math.sin(a)*.9],[1,.12,.32],[0,-a,-.35]))}if(HQ)[[.3,3.2,.18],[.62,3.22,.1],[.42,3.14,-.2]].forEach(p=>palm.add(mesh(G.sph,mat("#7c4a1e"),p,.15)));g.add(palm);
  g.add(mesh(G.sph,mat("#fff3bf",{emissive:"#ffd43b",emissiveIntensity:1.6}),[10,9,-22],2));[cloud(-9,8,-16,1.4),cloud(7,10,-18,1.6)].forEach(c=>{g.add(c);bgAnim.push(t=>{c.position.x+=.003;if(c.position.x>16)c.position.x=-16})});
  if(HQ){bgAnim.push(KR.foam(g,6.42));[["#f7f3e8",-14,-24,5,2.2],["#8fd6c0",12,-30,8,3.4]].forEach(([c,x,z,w,h])=>{const i=mesh(G.sph,mat(c,{roughness:1}),[x,-.4,z],[w,h,3]);i.userData.deco=1;g.add(i)});[[2.9,2.6,"#ff922b"],[-2.4,3.2,"#f783ac"],[4.4,.8,"#fff3bf"]].forEach(([x,z,c],i)=>{const s=new THREE.Group();s.position.set(x,.03,z);s.rotation.y=i*2;for(let q=0;q<5;q++)s.add(mesh(G.sph,mat(c),[Math.cos(q*TAU/5)*.1,0,Math.sin(q*TAU/5)*.1],[.11,.035,.045],[0,-q*TAU/5,0]));s.userData.deco=1;g.add(s)})}}
 if(k==="city"){sky("#ff922b","#ffd8a8");fog("#ffd8a8",16,40);g.add(((m)=>{m.material=KR.groundLook(m.material,"road");return m})(ground(6.4,HQ?"#a3abb5":"#868e96")),mesh(G.box,mat("#495057"),[0,.01,0],[12.6,.02,2.4]));
  for(let i=-5;i<=5;i+=2)g.add(mesh(G.box,mat("#ffffff"),[i,.03,0],[.8,.01,.12]));
  const cols=["#748ffc","#f783ac","#63e6be","#ffd43b","#ff8787","#b197fc","#74c0fc"];
  for(let i=0;i<9;i++){const h=3+((i*37)%5)*1.2,x=-10+i*2.5,b=new THREE.Group();b.position.set(x,0,-9-(i%2)*2);b.add(mesh(G.box,mat(cols[i%cols.length]),[0,h/2,0],[2,h,2]));
   for(let y=1;y<h-.5;y+=1)for(const wx of[-.5,0,.5])b.add(mesh(G.box,mat("#fff3bf",{emissive:"#ffe066",emissiveIntensity:.6}),[wx,y,1.01],[.3,.4,.02]));g.add(b)}
  [[-5.2,-1.6],[5.2,-1.6]].forEach(p=>{const l=new THREE.Group();l.position.set(p[0],0,p[1]);l.add(mesh(G.cyl,mat("#343a40"),[0,1.3,0],[.06,2.6,.06]),mesh(G.sph,mat("#fff3bf",{emissive:"#ffd43b",emissiveIntensity:1.4}),[0,2.7,0],.2));g.add(l)});
  g.add(tree(-4,-4,.8),tree(4.2,-4.2,.9));
  if(HQ){KR.skyline(g,shownLt==="night"?"#2b3566":shownLt==="day"?"#e8a06a":"#8a5a86",shownLt!=="day");const cb=mat("#ced4da",{roughness:.9});[-1.35,1.35].forEach(z=>{const c=mesh(G.box,cb,[0,.045,z],[12.2,.09,.22]);c.userData.deco=1;g.add(c)});[-3.4,-2.6,2.8,3.6].forEach((x,i)=>{const b=new THREE.Group();b.position.set(x,.05,-3.1);b.add(mesh(G.sph,mat("#2f9e44"),[0,.22,0],[.42,.34,.32]));KR.leaves(b,[[0,.22,0,.38]],90,.29,i+2);b.userData.deco=1;g.add(b)})}}
 if(k==="winter"){sky("#0b1338","#3b5bdb");fog("#2f3f8f",18,42);const sn=mat("#f1f3f5",{roughness:.95});
  g.add(((m)=>{m.material=KR.groundLook(m.material,"snow");return m})(ground(6.4,"#f8f9fa")),mesh(G.sph,mat("#dbe4ff",{roughness:1}),[0,-30,-38],[60,34,20]),mesh(G.sph,sn,[-10,-1,-12],[6,3,4]),mesh(G.sph,sn,[10,-1.2,-11],[7,3,4]));
  const sg=new THREE.BufferGeometry(),n=500,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const v=new THREE.Vector3().randomDirection().multiplyScalar(45+Math.random()*10);v.y=Math.abs(v.y)+6;pos.set([v.x,v.y,v.z],i*3)}
  sg.setAttribute("position",new THREE.BufferAttribute(pos,3));g.add(new THREE.Points(sg,new THREE.PointsMaterial({color:"#ffffff",size:.16})));
  g.add(mesh(G.sph,mat("#fff9db",{emissive:"#ffe066",emissiveIntensity:1.3}),[-10,11,-22],1.5));
  /* велика ялинка з гірляндою, що мерехтить */
  g.add(xmasFir(-4.4,-3.4,1.7,sn));
  gifts(g,[["#e03131","#ffd43b",-3.2,-2.5,.5,.3],["#4c6ef5","#ffffff",-3.6,-1.9,.38,-.4],["#40c057","#e03131",-5.4,-2.2,.45,.6],["#ffd43b","#e03131",-2.7,-3.2,.34,.1]]);
  const sm=build("snowman").root;sm.position.set(4.6,0,-3);sm.rotation.y=-.5;sm.scale.setScalar(1.1);g.add(sm);
  [[-8,-8,1.3],[-6.5,-10,1],[7,-8.5,1.2],[9,-7,.9],[2.5,-10,1.1],[-1.5,-11,1.4]].forEach(([x,z,s])=>{const f=new THREE.Group();f.position.set(x,0,z);f.scale.setScalar(s);[[.9,0,1.2],[.7,.7,1],[.5,1.3,.8]].forEach(([r,y,h])=>f.add(mesh(G.cone,mat("#1f6f3a"),[0,y+h/2,0],[r,h,r]),mesh(G.cone,sn,[0,y+h*.97,0],[r*.3,h*.25,r*.3])));g.add(f)});
  const roof=new THREE.ConeGeometry(1,1,4);[[4.5,-9,"#f783ac"],[-3.6,-9.5,"#ffa94d"]].forEach(([x,z,c])=>{const h=new THREE.Group();h.position.set(x,0,z);h.add(mesh(G.box,mat(c),[0,1,0],[2.4,2,2]),mesh(roof,sn,[0,2.6,0],[1.9,1.2,1.9],[0,Math.PI/4,0]),mesh(G.box,mat("#fff3bf",{emissive:"#ffd43b",emissiveIntensity:1}),[-.5,1.1,1.01],[.5,.55,.02]),mesh(G.box,mat("#fff3bf",{emissive:"#ffd43b",emissiveIntensity:1}),[.5,1.1,1.01],[.5,.55,.02]),mesh(G.box,mat("#7c4a1e"),[0,.45,1.01],[.45,.9,.02]));g.add(h)});
  /* сніг, що падає */
  const fc=document.createElement("canvas");fc.width=fc.height=32;const fx=fc.getContext("2d"),fg=fx.createRadialGradient(16,16,1,16,16,15);fg.addColorStop(0,"rgba(255,255,255,1)");fg.addColorStop(1,"rgba(255,255,255,0)");fx.fillStyle=fg;fx.fillRect(0,0,32,32);
  const N=700,fp=new Float32Array(N*3),sp=new Float32Array(N);for(let i=0;i<N;i++){fp.set([(Math.random()-.5)*30,Math.random()*14,-16+Math.random()*24],i*3);sp[i]=.012+Math.random()*.02}
  const fl=new THREE.BufferGeometry();fl.setAttribute("position",new THREE.BufferAttribute(fp,3));const snow=new THREE.Points(fl,new THREE.PointsMaterial({map:new THREE.CanvasTexture(fc),size:.16,transparent:true,depthWrite:false}));g.add(snow);
  if(!RM)bgAnim.push(t=>{for(let i=0;i<N;i++){fp[i*3+1]-=sp[i];fp[i*3]+=Math.sin(t+i)*.004;if(fp[i*3+1]<0)fp[i*3+1]=14}fl.attributes.position.needsUpdate=true});}
 if(k==="xroom"){sky("#3b1f2b","#1a0f14");
  /* підлога, килим, стіни */
  g.add(mesh(G.box,mat("#b07a4f",{roughness:.9}),[0,-.25,0],[16.4,.5,12.6]));for(let i=-7.6;i<=7.6;i+=.8)g.add(mesh(G.box,mat("#8d5524",{roughness:.8}),[i,.005,0],[.03,.01,12.6]));
  g.add(mesh(G.circ,mat("#c92a2a",{roughness:1}),[0,.02,.4],[3.4,2.4,1],[-Math.PI/2,0,0]),mesh(G.tor,mat("#ffd43b",{roughness:.9}),[0,.025,.4],[3.15,2.2,.12],[-Math.PI/2,0,0]));
  const wl=mat("#5b3cc4",{roughness:.95}),wl2=mat("#6b4fd6",{roughness:.95});
  g.add(mesh(G.box,wl,[0,4.5,-6.2],[18,9,.3]),mesh(G.box,wl,[-8.2,4.5,0],[.3,9,13]),mesh(G.box,wl,[8.2,4.5,0],[.3,9,13]));
  for(let x=-8;x<=8;x+=1.2)g.add(mesh(G.box,wl2,[x,4.5,-6.04],[.35,9,.02]));
  g.add(mesh(G.box,mat("#f1f3f5"),[0,.25,-6.02],[18,.5,.08]),mesh(G.box,mat("#f1f3f5"),[-8.03,.25,0],[.08,.5,13]),mesh(G.box,mat("#f1f3f5"),[8.03,.25,0],[.08,.5,13]));
  /* камін з вогнем і панчохами */
  const fp=new THREE.Group();fp.position.set(1.8,0,-5.6);const brick=mat("#a63d40",{roughness:.95});
  fp.add(mesh(G.box,brick,[0,1.3,0],[3.6,2.6,.9]),mesh(G.box,mat("#1b1e28"),[0,.85,.42],[2,1.5,.12]),mesh(G.box,mat("#f1f3f5"),[0,2.7,.1],[4,.25,1.2]));
  for(let y=.3;y<2.6;y+=.35)fp.add(mesh(G.box,mat("#c2585b"),[0,y,.455],[3.6,.03,.01]));
  const fire=[];[[-.3,"#ff922b",.9],[.25,"#fd7e14",.8],[0,"#ffd43b",1.05]].forEach(([x,c,h])=>{const m=mesh(G.cone,mat(c,{emissive:c,emissiveIntensity:1.8}),[x,.25+h/2,.3],[.28,h,.2]);fp.add(m);fire.push(m)});
  fp.add(mesh(G.cyl,mat("#6b4423"),[0,.18,.3],[.1,1.4,.1],[0,0,Math.PI/2]));
  const fl=new THREE.PointLight("#ff922b",6,9);fl.position.set(0,1,1.2);fp.add(fl);
  bgAnim.push(t=>{fire.forEach((m,i)=>{m.scale.y=(RM?1:1+Math.sin(t*9+i*2)*.18)*[.9,.8,1.05][i];m.scale.x=.28*(RM?1:1+Math.sin(t*7+i)*.1)});fl.intensity=RM?6:5+Math.sin(t*11)*1.2});
  [-1.2,0,1.2].forEach((x,i)=>{const st=new THREE.Group();st.position.set(x,2.35,.62);st.add(mesh(G.box,mat(["#e03131","#2f9e44","#e03131"][i]),[0,-.3,0],[.32,.55,.12]),mesh(G.box,mat(["#e03131","#2f9e44","#e03131"][i]),[.1,-.58,0],[.45,.18,.12]),mesh(G.box,mat("#ffffff",{roughness:1}),[0,0,0],[.38,.14,.16]));fp.add(st)});
  [[-1.4,"#ffd43b"],[1.4,"#ffd43b"]].forEach(([x,c])=>{fp.add(mesh(G.cyl,mat("#ffffff"),[x,3.05,.1],[.08,.45,.08]),mesh(G.sph,mat(c,{emissive:"#ffa94d",emissiveIntensity:2}),[x,3.35,.1],[.06,.1,.06]))});
  g.add(fp);
  /* вікно, за яким падає сніг */
  const win=new THREE.Group();win.position.set(-2.6,3.6,-6.02);
  win.add(mesh(G.box,mat("#16244f",{emissive:"#1c2d6b",emissiveIntensity:.6}),[0,0,0],[2.6,2.4,.05]),mesh(G.sph,mat("#fff9db",{emissive:"#ffe066",emissiveIntensity:1.2}),[.7,.6,.05],[.25,.25,.02]));
  const wf=mat("#f8f9fa");win.add(mesh(G.box,wf,[0,0,.08],[2.8,.14,.1]),mesh(G.box,wf,[0,0,.08],[.14,2.6,.1]),mesh(G.box,wf,[0,1.25,.08],[2.8,.14,.1]),mesh(G.box,wf,[0,-1.25,.08],[2.9,.2,.3]),mesh(G.box,wf,[-1.35,0,.08],[.14,2.6,.1]),mesh(G.box,wf,[1.35,0,.08],[.14,2.6,.1]));
  const flakes=[];for(let i=0;i<36;i++){const m=mesh(G.sph,mat("#ffffff",{emissive:"#ffffff",emissiveIntensity:.6}),[(Math.random()-.5)*2.4,(Math.random()-.5)*2.2,.04],.03);win.add(m);flakes.push([m,.004+Math.random()*.006])}
  if(!RM)bgAnim.push(t=>flakes.forEach(([m,v],i)=>{m.position.y-=v;m.position.x+=Math.sin(t*2+i)*.002;if(m.position.y<-1.1)m.position.y=1.1}));
  [-1,1].forEach(sd=>win.add(mesh(G.box,mat("#e03131",{roughness:.9}),[sd*1.75,-.1,.15],[.5,2.9,.08])));g.add(win);
  /* гірлянда через стіну */
  const gl=[],lc=["#ff6b6b","#ffd43b","#69db7c","#4dabf7","#f783ac"];for(let i=0;i<40;i++){const x=-7.6+i*.39,y=6.6-Math.abs(Math.sin(i/40*Math.PI*3))*.6;const m=new THREE.MeshStandardMaterial({color:lc[i%5],emissive:lc[i%5],emissiveIntensity:1.4});gl.push(m);g.add(mesh(G.sph,m,[x,y,-6],.08))}
  bgAnim.push(t=>gl.forEach((m,i)=>m.emissiveIntensity=RM?1.2:.4+Math.max(0,Math.sin(t*2.5+i*.9))*1.6));
  /* ялинка, подарунки, крісло, годинник */
  g.add(xmasFir(-5.6,-4.2,1.9));
  gifts(g,[["#e03131","#ffd43b",-4.3,-3.3,.55,.3],["#4c6ef5","#ffffff",-4.8,-2.6,.4,-.4],["#40c057","#e03131",-6.3,-2.8,.45,.6],["#ffd43b","#e03131",-3.8,-4,.36,.1],["#f783ac","#ffffff",-5.2,-3,.3,.8]]);
  const ch=new THREE.Group();ch.position.set(5.6,0,-3);ch.rotation.y=-.6;const cm=mat("#2f9e44",{roughness:.9});ch.add(mesh(G.box,cm,[0,.55,0],[1.6,.5,1.3]),mesh(G.box,cm,[0,1.3,-.55],[1.6,1.3,.3]),mesh(G.box,cm,[-.75,.95,0],[.25,.5,1.3]),mesh(G.box,cm,[.75,.95,0],[.25,.5,1.3]),mesh(G.box,mat("#ffd43b"),[0,.88,.1],[.6,.15,.5]));g.add(ch);
  const clk=new THREE.Group();clk.position.set(6.2,4.6,-6);clk.add(mesh(G.cyl,mat("#ffd43b",{metalness:.4,roughness:.3}),[0,0,0],[.7,.1,.7],[Math.PI/2,0,0]),mesh(G.cyl,mat("#ffffff"),[0,0,.06],[.6,.02,.6],[Math.PI/2,0,0]),mesh(G.box,mat("#1b1e28"),[0,.2,.09],[.05,.42,.02]),mesh(G.box,mat("#1b1e28"),[.03,.12,.1],[.04,.28,.02],[0,0,-.1]));g.add(clk);
  const amb=new THREE.PointLight("#ffd8a8",3,14);amb.position.set(0,5,2);g.add(amb);}
}

/* ---------- актори ---------- */
const ACTORS=new Map();
function stateOf(a){return{x:a.x,z:a.z,rot:a.rot,scale:a.scale,y:0,pose:a.pose||"stand",say:"",t:0,bob:0,armL:0,armR:0,leg:0,tilt:0,spinX:0,flip:0,sq:0,hx:0,hy:0,cl:0,cel:a.cel|0,yaw:a.yaw||0}}
/* стан героя в кадрі: у старих кадрах повороту картки (yaw) ще немає — тоді він лицем до камери, як було */
function frSt(a,fs){return Object.assign(stateOf(a),{yaw:0},fs)}
function syncActors(){
 const ids=new Set(D.actors.map(a=>a.id));
 for(const[id,o]of ACTORS)if(!ids.has(id)){scene.remove(o.P.root);if(o.G)scene.remove(o.G.root);ACTORS.delete(id)}
 D.actors.forEach(a=>{if(!ACTORS.has(a.id)){const P=build(a.kind,false,a.hero);scene.add(P.root);const Gh=build(a.kind,true,a.hero);Gh.root.visible=false;scene.add(Gh.root);ACTORS.set(a.id,{P,G:Gh,s:stateOf(a)})}});setOnion(D.onion||28)
}
/* руки-крила й руки-гілочки стирчать убік (дракончик, пташка, сніговик, ялинка): щоб плеснути, їх зводять уперед навколо іншої осі */
function armSide(P){if(P.aSide==null){const v=new THREE.Vector3();P.armR.children.forEach(o=>v.add(o.position));P.aSide=Math.abs(v.x)>Math.abs(v.y)}return P.aSide}
function apply(P,s,t){
 if(P.cels){const n=P.cels.length,k=mode==="fr"?(((s.cel|0)%n)+n)%n:RM?0:Math.floor(t*8)%n;if(P.plane.material.map!==P.cels[k])P.plane.material.map=P.cels[k]}
 P.root.position.set(s.x,s.y,s.z);P.root.rotation.order="YXZ";P.root.rotation.y=s.rot;P.root.rotation.x=s.flip||0;const sc=s.scale;P.root.scale.setScalar(sc);
 const idle=RM?0:Math.sin(t*2.2+s.x)*.03,sq=s.sq||0;P.body.position.y=s.bob;P.body.rotation.z=s.tilt;P.body.scale.set(1+sq*.5,1+idle-sq,1+sq*.5);
 if(P.head){P.head.rotation.z=Math.sin(t*1.6+s.z)*.05*(RM?0:1);if(!P.card&&!P.spinner){let d=Math.atan2(camera.position.x-s.x,camera.position.z-s.z)-s.rot;d=Math.atan2(Math.sin(d),Math.cos(d));const want=clamp(d,-1.25,1.25)*.85;P.hy0=(P.hy0||0)+(want-(P.hy0||0))*.15}}
 const pose=s.pose;let aL=s.armL,aR=s.armR,lg=s.leg,hx=s.hx||0,hy=s.hy||0,cl=s.cl||0;
 if(pose==="up"){aL=2.6;aR=-2.6}if(pose==="wave"){aR=-2.4+Math.sin(t*10)*.35}if(pose==="step"){lg=.5;aL=.5;aR=-.5}if(pose==="hug"){aL=1.2;aR=-1.2}
 /* пози руками й головою: 👏 👉 💪, голова вниз, ліворуч, праворуч (cl: 0 — не плескає, 1…2 — долоні розведені…разом) */
 if(pose==="clap")cl=1+Math.abs(Math.sin(t*7));if(pose==="point"){aR=-1.5;hy=.5}if(pose==="strong"){aL=2.1;aR=-2.1}if(pose==="down")hx=.55;if(pose==="lookL")hy=-.85;if(pose==="lookR")hy=.85;
 if(P.armL)P.armL.rotation.set(0,0,-aL);if(P.armR)P.armR.rotation.set(0,0,-aR);
 if(cl&&P.armL&&P.armR){const q=cl-1;if(armSide(P)){P.armL.rotation.set(0,.75+.6*q,0);P.armR.rotation.set(0,-.75-.6*q,0)}else{P.armL.rotation.set(-1.4,0,.45*q-.15);P.armR.rotation.set(-1.4,0,.15-.45*q)}}
 if(P.head&&!P.card&&!P.spinner){P.head.rotation.y=(P.hy0||0)+hy;P.head.rotation.x=hx}
 if(P.legL){P.legL.position.z=(P.legL.userData.z??(P.legL.userData.z=P.legL.position.z))+lg*.2;P.legR.position.z=(P.legR.userData.z??(P.legR.userData.z=P.legR.position.z))-lg*.2;
  /* «Місячна хода»: одна нога ковзає назад пласко, друга стоїть на носку (п'ята піднята) — і навпаки */
  const yL=P.legL.userData.y??(P.legL.userData.y=P.legL.position.y),yR=P.legR.userData.y??(P.legR.userData.y=P.legR.position.y),hl=s.lift?Math.max(0,lg):0,hr=s.lift?Math.max(0,-lg):0;
  P.legL.position.y=yL+hl*.1;P.legR.position.y=yR+hr*.1;P.legL.rotation.x=-hl*.55;P.legR.rotation.x=-hr*.55}
 if(P.tail)P.tail.rotation.y=Math.sin(t*3)*.35*(RM?0:1);
 if(P.spinner)P.spinner.rotation.x=s.spinX;if(P.saucer){P.saucer.rotation.y=t*1.3;P.saucer.position.y=1.25+Math.sin(t*2.2)*.07*(RM?0:1)}
 const w3=P.card&&trof3(P),b3=!w3&&P.card&&hero3(P);
 if(w3){/* річ стоїть у просторі сцени: камера об'їжджає її з усіх боків; на ходу нахиляється, у танці хитається */const l=lg||0;
  P.card.rotation.set(hx*.45,-s.rot+(s.yaw||0)+(s.yx||0)+hy*.6+(s.yaw||s.yx?0:Math.sin(s.rot)*(Math.abs(l)>.05?.5:0))+Math.sin(t*1.1+s.x)*.22*(RM?0:1),(s.tilt||0)*.6+((aL||0)+(aR||0))*.12);
  P.card.position.set(l*.1,Math.abs(l)*.08,0);P.card.scale.set(1,1-(cl?.05*(cl-1):0),1);w3.tick(RM?0:t)}
 else if(b3){/* 🧸 об'ємний герой дивиться на глядача, але на ходу повертається в бік руху; голова, руки й ноги рухаються окремо */
  const d=Math.atan2(camera.position.x-s.x,camera.position.z-s.z)-s.rot,yw=(s.yaw||0)+(s.yx||0),fx=s.cf||cardFlip(s.rot),tw=s.yaw||s.yx?0:Math.sin(s.rot)*(Math.abs(s.leg||0)>.05?.62:.12),turn=P.tn=s.yaw||s.yx?0:(P.tn||0)+(tw-(P.tn||0))*.12,h=heroOf(P.hid),walk=b3.legL&&!(h&&h.legs===0),arms=(b3.armL?0:aL||0)+(b3.armR?0:aR||0),l=lg||0;
  P.card.rotation.set(b3.head?0:hx*.45,d+Math.sin(t*1.5)*.16*(RM?0:1)+turn+yw+(b3.head?0:hy*.5),s.tilt*.6+arms*.12);P.card.scale.set(fx,1-(b3.head||!cl?0:.05*(cl-1)),1);P.card.position.set(l*(walk?.04:.14),Math.abs(l)*.05,0);
  /* дзеркальний герой: ліва рука малюнка опиняється праворуч, тож міняємо руки місцями */
  heroPose(b3,{hx,hy,l:walk?l:0,lift:s.lift,aL:fx<0?-aR:aL,aR:fx<0?-aL:aR,cl,fx});if(b3.gear)b3.gear.pose({t,lg:walk?l:0,tilt:s.tilt,air:s.y>.25,still:RM});if(!P.ghost)faceTick(b3,t,talking(s),!!(s.say&&/💤/.test(s.say)),RM)}
 else if(P.card){/* паперовий герой завжди лицем до камери, дивиться в бік руху */let d=Math.atan2(camera.position.x-s.x,camera.position.z-s.z)-s.rot;const yw=(s.yaw||0)+(s.yx||0);P.card.rotation.y=d+Math.sin(t*1.5)*.1*(RM?0:1)+yw;P.card.scale.x=s.cf||cardFlip(s.rot);/* паперовий герой «танцює» всією карткою: руки й ноги перетворюються на нахили, кроки й присідання */P.card.rotation.z=s.tilt*.6+((aL||0)+(aR||0))*.12;P.card.position.x=(lg||0)*.14;P.card.position.y=Math.abs(lg||0)*.05;P.card.scale.y=1-Math.abs((aL||0)-(aR||0))*.025;cardLegs(P,Math.abs(hx)>.01||Math.abs(hy)>.01);if(P.cHead){P.cHead.rotation.set(hx,hy*P.card.scale.x,0)}P.card.rotation.x=P.cHead?0:hx*.45;if(!P.cHead)P.card.rotation.y+=hy*.5;if(cl)P.card.scale.y*=1-.05*(cl-1);if(P.cLegL){const l=lg||0,hl=s.lift?Math.max(0,l):0,hr=s.lift?Math.max(0,-l):0;P.card.position.x*=.4;P.cLegL.rotation.z=s.lift?-hl*.25:l*.32;P.cLegR.rotation.z=s.lift?hr*.25:l*.32;P.cLegL.position.y=P.cLegL.userData.y+(s.lift?hl*.22:Math.max(0,l)*.08);P.cLegR.position.y=P.cLegR.userData.y+(s.lift?hr*.22:Math.max(0,-l)*.08);P.cLegL.scale.y=1-hl*.2;P.cLegR.scale.y=1-hr*.2}cardThick(P,Math.abs(yw)>.04||Math.abs(hy)>.04)}
 if(P.shadow){const k=1/(1+s.y*.6);P.shadow.position.y=-s.y/sc+.02;P.shadow.scale.set(.75*k*(P.spinner?.8:1),.75*k*(P.spinner?.8:1),1);P.shadow.material.opacity=k*(KR.Q.level?.5:1)}KR.face(P,s,t);
 if(P.doll){P.doll.pose({t,aL,aR,lg,cl,lift:s.lift,tilt:s.tilt,air:s.y>.25,still:RM});if(!P.ghost){const q=talking(s),sl=s.say&&/💤/.test(s.say);P.doll.face.set(mood(s),q?RM?.6:A3.speak(t,P.fb):0,sl?.08:RM?1:A3.blink(t,P.fb))}}
}

/* ---------- програма героя (режисер) ---------- */
/* план героя під час мультика; героя, доданого вже після «Грати», у планах ще немає — рахуємо на місці (Issue #8: reading 'plan') */
function planOf(p,a){return p.plans[a.id]||(p.plans[a.id]=runPlan(a))}
function compile(script){const outS=[];const base=[];script.forEach(b=>{if(b.a==="repeat"){const k=clamp(b.k||1,1,4),n=clamp(b.n||2,2,10);const seg=base.slice(-k);for(let i=1;i<n;i++)seg.forEach(x=>outS.push(x));}else{const s=Object.assign({},b);base.push(s);outS.push(s)}});return outS}
function steps(script){const res=[];compile(script).forEach(b=>{const S=ACT[b.a]&&ACT[b.a].st,n=S?clamp(b.n||1,1,10):1;for(let i=0;i<n;i++)res.push(S?{a:b.a}:b)});return res}
const BOUND={x:5.6,z:3.4};
const NOARM={hero:1,ball:1,gift:1,ufo:1},NOHEAD={ball:1,gift:1};
/* скільки проходить герой за один блок (мінус — назад) */
const FWD={walk:1.1,run:1.1,sneak:.7,hop:1.1,slide:1.1,back:-1.1,zigzag:2.2,moon:-2.2,hero:2.2};
function runPlan(a,o){/* обчислює часову шкалу дій; o: {script, from, t0} — для реакції «коли зустріне» */
 o=o||{};const s=o.from?Object.assign({},o.from):{x:a.x,z:a.z,rot:a.rot,scale:a.scale};const plan=[];let t=o.t0||0;
 steps(o.script||splitMeet(a.script)[0]).forEach(b=>{let d=(b.a==="wait"?clamp(b.n||1,1,5):1)*(ACT[b.a]?ACT[b.a].d:1);if(b.a==="say"&&b.v){const vs=sndOf(b.v);if(vs)d=Math.max(d,(vs.dur||1)/(FXR[vs.fx]||1)+.35)}else if(b.a==="say"&&b.tv){const q=tvOf(b.tv);if(q)d=Math.max(d,q[2]/(FXR[KFX[a.kind]]||1)+.35)}const from=Object.assign({},s);
  const fw=FWD[b.a];if(fw){const nx=s.x+Math.sin(s.rot)*fw,nz=s.z+Math.cos(s.rot)*fw;s.x=clamp(nx,-BOUND.x,BOUND.x);s.z=clamp(nz,-BOUND.z,BOUND.z)}
  if(b.a==="turn")s.rot+=Math.PI;
  if(b.a==="center"||b.a==="toCam"){const tx=b.a==="center"?0:s.x,tz=b.a==="center"?0:2.8,dist=Math.hypot(tx-s.x,tz-s.z);if(dist>.05){let want=b.a==="toCam"?0:Math.atan2(tx-s.x,tz-s.z);want=s.rot+Math.atan2(Math.sin(want-s.rot),Math.cos(want-s.rot));s.rot=want}s.x=tx;s.z=tz;d=Math.max(.6,dist*.38)}
  if(b.a==="tele"){s.x=Math.abs(s.x)>.6?-s.x:clamp(s.x+3,-BOUND.x,BOUND.x)}
  if(b.a==="left")s.rot+=Math.PI/2;if(b.a==="right")s.rot-=Math.PI/2;if(b.a==="spin")s.rot+=0;
  if(b.a==="grow")s.scale=clamp(s.scale*1.3,.5,2.2);if(b.a==="shrink")s.scale=clamp(s.scale/1.3,.4,2.2);
  plan.push({b,t0:t,d,from,to:Object.assign({},s)});t+=d});
 return{plan,dur:t,end:s}}
/* ---------- подія «🤝 Коли зустріне героя»: блоки після неї стартують, коли герой підходить до іншого ---------- */
function splitMeet(sc){sc=sc||[];const i=sc.findIndex(b=>b.a==="meet");return i<0?[sc,null]:[sc.slice(0,i),sc.slice(i+1)]}
function posAt(a,pl,t){let cur=null;for(const p of pl.plan)if(t>=p.t0&&t<p.t0+p.d){cur=p;break}
 if(!cur){let last=null;for(const p of pl.plan)if(p.t0+p.d<=t)last=p;return last?last.to:{x:a.x,z:a.z,rot:a.rot,scale:a.scale}}
 const e=ease((t-cur.t0)/cur.d),f=cur.from,to=cur.to;return{x:f.x+(to.x-f.x)*e,z:f.z+(to.z-f.z)*e,rot:f.rot,scale:f.scale+(to.scale-f.scale)*e}}
function meetPass(plans){const pend=D.actors.filter(a=>{const r=splitMeet(a.script)[1];return r&&r.length});if(!pend.length||D.actors.length<2)return;
 const left=new Set(pend.map(a=>a.id));
 for(let g=0;g<pend.length;g++){let maxT=0;D.actors.forEach(a=>maxT=Math.max(maxT,plans[a.id].dur));maxT=Math.min(maxT+4,90);let hit=null;
  for(let t=0;t<=maxT&&!hit;t+=.05){const P={};D.actors.forEach(a=>P[a.id]=posAt(a,plans[a.id],t));
   for(const a of pend){if(!left.has(a.id))continue;const p=P[a.id];for(const b of D.actors){if(b.id===a.id)continue;const q=P[b.id];if(Math.hypot(p.x-q.x,p.z-q.z)<1.5*Math.max(.8,(p.scale+q.scale)/2)){hit={a,b,t};break}}if(hit)break}}
  if(!hit)break;left.delete(hit.a.id);const A=hit.a,pl=plans[A.id];
  /* герой доробляє поточний крок, обертається до друга й починає реакцію */
  const keep=pl.plan.filter(p=>p.t0<hit.t),last=keep[keep.length-1],T=last?Math.max(hit.t,last.t0+last.d):hit.t,from=Object.assign({},last?last.to:{x:A.x,z:A.z,rot:A.rot,scale:A.scale});
  const q=posAt(hit.b,plans[hit.b.id],T);let want=Math.atan2(q.x-from.x,q.z-from.z);want=from.rot+Math.atan2(Math.sin(want-from.rot),Math.cos(want-from.rot));
  const to=Object.assign({},from,{rot:want}),rr=runPlan(A,{script:splitMeet(A.script)[1],from:to,t0:T+.4});
  plans[A.id]={plan:keep.concat([{b:{a:"meetTurn"},t0:T,d:.4,from,to}],rr.plan),dur:rr.dur,end:rr.end,met:T}}}
function poseAt(a,plan,time,clock){const st=stateOf(a);let cur=null;
 for(const p of plan.plan){if(time>=p.t0&&time<p.t0+p.d){cur=p;break}}
 if(!cur){const last=plan.plan[plan.plan.length-1];Object.assign(st,last&&time>=plan.dur?last.to:{x:a.x,z:a.z,rot:a.rot,scale:a.scale});return{st,cur:null}}
 const k=(time-cur.t0)/cur.d,e=ease(k),f=cur.from,to=cur.to;
 st.x=f.x+(to.x-f.x)*e;st.z=f.z+(to.z-f.z)*e;st.rot=f.rot+(to.rot-f.rot)*e;st.scale=f.scale+(to.scale-f.scale)*e;
 const A=cur.b.a;st.em=A;if(isCard(a))cardTurn(st,A,f,to,k,e);
 if(A==="walk"){st.bob=Math.abs(Math.sin(k*TAU))*.14;st.leg=Math.sin(k*TAU*2)*.9;st.armL=Math.sin(k*TAU*2)*.6;st.armR=Math.sin(k*TAU*2)*.6;st.spinX=(f.spinX||0)+k*3}
 if(A==="jump"){st.y=Math.sin(k*Math.PI)*1.5;st.armL=1.8*Math.sin(k*Math.PI);st.armR=-1.8*Math.sin(k*Math.PI);st.bob=0}
 if(A==="fly"){st.y=Math.sin(k*Math.PI)*2.6;st.armL=Math.sin(k*TAU*4)*1.2+1;st.armR=-Math.sin(k*TAU*4)*1.2-1;st.rot=f.rot+Math.sin(k*TAU)*.3}
 if(A==="spin")st.rot=f.rot+e*TAU;
 const sw=Math.sin(k*TAU*2),lin=f.x+(to.x-f.x)*k,linz=f.z+(to.z-f.z)*k;
 if(A==="back"){st.bob=Math.abs(Math.sin(k*TAU))*.12;st.leg=-sw*.9;st.armL=-sw*.5;st.armR=-sw*.5}
 if(A==="run"){st.x=lin;st.z=linz;st.bob=Math.abs(Math.sin(k*TAU))*.22;st.leg=Math.sin(k*TAU)*1.2;st.armL=Math.sin(k*TAU)*1.1;st.armR=Math.sin(k*TAU)*1.1;st.tilt=0;st.spinX=(f.spinX||0)+k*3}
 if(A==="sneak"){st.bob=-.12+Math.abs(Math.sin(k*TAU))*.05;st.leg=Math.sin(k*TAU)*.5;st.armL=.9;st.armR=-.9;st.tilt=Math.sin(k*TAU)*.05}
 if(A==="hop"){st.y=Math.sin(k*Math.PI)*.7;st.armL=1.2*Math.sin(k*Math.PI);st.armR=-1.2*Math.sin(k*Math.PI)}
 if(A==="slide"){st.tilt=Math.sin(k*Math.PI)*.18;st.armL=1.4;st.armR=-1.4;st.leg=.4}
 if(A==="center"||A==="toCam"){st.bob=Math.abs(Math.sin(k*TAU*2))*.12;st.leg=Math.sin(k*TAU*4)*.8;st.armL=st.leg*.6;st.armR=st.leg*.6}
 if(A==="circle"){const r=1.1,cx=f.x+Math.cos(f.rot)*r,cz=f.z-Math.sin(f.rot)*r,a0=Math.atan2(f.z-cz,f.x-cx),a=a0+e*TAU;st.x=cx+Math.cos(a)*r;st.z=cz+Math.sin(a)*r;st.rot=f.rot+e*TAU;st.bob=Math.abs(Math.sin(k*TAU*4))*.12;st.leg=Math.sin(k*TAU*8)*.8;st.armL=st.leg*.6;st.armR=st.leg*.6}
 if(A==="zigzag"){const side=Math.sin(k*TAU*2)*.7;st.x+=Math.cos(f.rot)*side;st.z-=Math.sin(f.rot)*side;st.rot=f.rot+Math.cos(k*TAU*2)*.6;st.bob=Math.abs(Math.sin(k*TAU*4))*.12;st.leg=Math.sin(k*TAU*8)*.8}
 const env=Math.min(1,k*5,(1-k)*5),noArm=NOARM[a.kind]&&!isDoll(a);
 if(A==="clap"){const q=Math.abs(Math.sin(k*Math.PI*4));st.cl=env>.35?1+q:0;st.bob=q*.04;if(noArm)st.say="👏";const n=Math.floor(k*4+.5);if(n>0&&n<=4&&cur.cl!==n){cur.cl=n;sfx("clap")}}
 if(A==="point"){st.armR=-1.5*env-(env===1?Math.sin(k*TAU*3)*.08:0);st.hy=.6*env;if(noArm)st.say="👉"}
 if(A==="strong"){const q=Math.abs(Math.sin(k*Math.PI*3));st.armL=(1.55+q*.8)*env;st.armR=-(1.55+q*.8)*env;st.sq=-.07*q*env;if(noArm)st.say="💪";if(!cur.sp&&k>.15){cur.sp=1;burst(st.x,1.9*st.scale,st.z,"spark",14);sfx("ding")}}
 if(A==="nod")st.hx=Math.max(0,Math.sin(k*TAU*2))*.6;
 if(A==="nope")st.hy=Math.sin(k*TAU*2.5)*.65*env;
 if(A==="look"){st.hy=Math.sin(k*TAU)*.95;st.hx=-.08*env}
 /* у м'ячика й подарунка голови немає — вони кивають і крутяться цілком */
 if(NOHEAD[a.kind]){if(A==="nod")st.sq=st.hx*.35;if(A==="nope"||A==="look")st.rot=f.rot+st.hy}
 if(A==="floss"){const q=Math.sin(k*TAU*4);st.armL=q*1.3+.3;st.armR=q*1.3-.3;st.tilt=-q*.18;st.bob=Math.abs(q)*.05}
 if(A==="dab"){const h=Math.min(1,k*4)*(k>.8?(1-k)*5:1);st.armL=2.5*h;st.armR=-.4*h-.3*h;st.tilt=.3*h}
 if(A==="moon"){st.lift=1;st.bob=.03+Math.abs(Math.sin(k*TAU*4))*.03;st.leg=Math.sin(k*TAU*4)*.8;st.armL=Math.sin(k*TAU*2)*.3;st.armR=-Math.sin(k*TAU*2)*.3;st.x=lin;st.z=linz}
 if(A==="robo"){const q=Math.floor(k*8);st.armL=[0,1.6,1.6,0,-.6,1.6,0,2.4][q]||0;st.armR=[0,0,-1.6,-1.6,.6,-1.6,0,-2.4][q]||0;st.rot=f.rot+[0,0,.8,.8,0,-.8,-.8,0][q];st.tilt=q%2?.08:-.08}
 if(A==="flip"){st.y=Math.sin(k*Math.PI)*1.8;st.flip=-ease(k)*TAU;st.armL=2.4;st.armR=-2.4}
 if(A==="win"){st.y=Math.abs(Math.sin(k*TAU))*1.1;st.armL=2.7;st.armR=-2.7;st.rot=f.rot+Math.sin(k*TAU)*.3}
 if(A==="laugh"){st.tilt=Math.sin(k*TAU*7)*.12;st.bob=Math.abs(Math.sin(k*TAU*7))*.08;st.armL=.6;st.armR=-.6;st.say="Ха-ха-ха!"}
 if(A==="sad"){const h=Math.min(1,k*3);st.tilt=.18*h;st.bob=-.1*h;st.armL=-.2;st.armR=.2;st.say="Ох…"}
 if(A==="scared"){const j=Math.sin(Math.min(1,k*2.5)*Math.PI);st.y=j*.6;st.x=f.x-Math.sin(f.rot)*.5*Math.min(1,k*2.5);st.z=f.z-Math.cos(f.rot)*.5*Math.min(1,k*2.5);st.tilt=Math.sin(k*TAU*9)*.1;st.armL=2.6;st.armR=-2.6;st.say="Ой!"}
 if(A==="sleep"){const h=Math.min(1,k*3);st.tilt=.42*h;st.bob=-.06*h;st.say=k>.3?"Хр-р… 💤":""}
 if(A==="heart"){st.armL=1.3;st.armR=-1.3;st.bob=Math.abs(Math.sin(k*TAU*2))*.08}
 if(A==="tele"){const g=Math.abs(Math.cos(k*Math.PI));st.scale=f.scale*Math.max(.02,g);st.x=k<.5?f.x:to.x;st.z=k<.5?f.z:to.z;st.rot=f.rot+k*TAU*2;st.y=(1-g)*.6}
 if(A==="spring"){const q=Math.abs(Math.sin(k*Math.PI*3));st.y=q*.9;st.sq=q<.25?(.25-q)*1.6:-.12*q;st.armL=q*1.5;st.armR=-q*1.5}
 if(A==="hero"){st.y=Math.sin(k*Math.PI)*2.2;st.armR=-3;st.armL=.4;st.tilt=0;st.flip=Math.sin(k*Math.PI)*.5}
 if(A==="tornado"){st.rot=f.rot+e*TAU*4;st.y=Math.sin(k*Math.PI)*1.2;st.armL=1.5;st.armR=-1.5}
 if(A==="wave"){st.armR=-2.4+Math.sin(k*TAU*4)*.45}
 if(A==="dance"){st.tilt=Math.sin(k*TAU*3)*.25;st.armL=2.2+Math.sin(k*TAU*3)*.4;st.armR=-2.2+Math.sin(k*TAU*3)*.4;st.y=Math.abs(Math.sin(k*TAU*3))*.25;st.rot=f.rot+Math.sin(k*TAU*1.5)*.5}
 if(A==="say"){st.say=cur.b.t||"…";st.tilt=Math.sin(k*TAU*2)*.04;if(cur.b.v&&!cur.voiced){cur.voiced=1;playUser(cur.b.v)}else if(cur.b.tv&&!cur.voiced){cur.voiced=1;playTV(cur.b.tv,a.kind)}}
 if(A==="meetTurn"&&!cur.sp){cur.sp=1;burst(st.x,2.3*st.scale,st.z,"spark",12);sfx("ding")}
 if(A==="sound"&&!cur.fired){cur.fired=1;const q=cur.b.s||"boing";if(q[0]==="u")playUser(+q.slice(1));else sfx(q)}
 if(A==="jump"&&!cur.fired){cur.fired=1;sfx("boing")}
 if((A==="jump"||A==="fly")&&k>.92&&!cur.land){cur.land=1;burst(st.x,.2,st.z,"dust",10)}
 if((A==="dance"||A==="spin"||A==="grow"||A==="floss"||A==="dab"||A==="robo"||A==="tornado"||A==="tele")&&!cur.sp){cur.sp=1;burst(st.x,1.6*st.scale,st.z,"spark",16)}
 if(A==="win"&&!cur.sp){cur.sp=1;burst(st.x,2.2*st.scale,st.z,"confetti",40);sfx("tada")}
 if(A==="heart"&&!cur.sp&&k>.2){cur.sp=1;burst(st.x,1.8*st.scale,st.z,"heart",24)}
 if((A==="hop"||A==="spring"||A==="flip")&&!cur.fired){cur.fired=1;sfx("boing")}
 if((A==="hop"||A==="flip"||A==="hero"||A==="spring")&&k>.92&&!cur.land){cur.land=1;burst(st.x,.2,st.z,"dust",8)}
 return{st,cur}}

/* ---------- музика й звуки (WebAudio, генерується) ---------- */
let AC=null,master=null,musGain=null,voGain=null,recDest=null,musT=null;
function ac(){if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.9;master.connect(AC.destination);musGain=AC.createGain();musGain.gain.value=VOL().m/100;musGain.connect(master);voGain=AC.createGain();voGain.gain.value=VOL().v/100;voGain.connect(master)}if(AC.state==="suspended")AC.resume();return AC}
function note(f,t,d,type,v,dest){const o=AC.createOscillator(),g=AC.createGain();o.type=type||"triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.2,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(dest||musGain);o.start(t);o.stop(t+d+.05)}
/* ---------- власні звуки й голос (мікрофон → ефекти WebAudio) ---------- */
const FX={none:["🙂","Звичайний"],mouse:["🐭","Мишка"],bear:["🐻","Ведмідь"],robot:["🤖","Робот"],echo:["📢","Луна"],alien:["👽","Прибулець"]},FXR={mouse:1.6,bear:.68};
const UBUF={};
function sndOf(id){return(D.sounds||[]).find(x=>x.id===id)}
/* ---------- 🗣 голос Тетяни: готові фрази (безкоштовний синтез ukrainian-tts, файли в holos/) ---------- */
const TV=/*TV*/[["pryvit","Привіт!",0.74],["pryvit-druzhe","Привіт, друже!",1.13],["yak-spravy","Як справи?",1.03],["chudovo","Чудово!",0.79],["ura","Ура!",0.62],["hodimo","Ходімо гратися!",1.27],["druzhyty","Давай дружити!",1.22],["diakuiu","Дякую!",0.86],["bud-laska","Будь ласка!",0.91],["vybach","Вибач!",0.82],["khto-tut","Ой, хто тут?",1.27],["oberezhno","Обережно!",0.94],["stii","Стій!",0.72],["dopomozhy","Допоможи мені!",1.18],["ia-dopomozhu","Я тобі допоможу!",1.34],["dyvys","Дивись, як я вмію!",1.7],["smishno","Ха-ха, як смішно!",1.32],["sumno","Мені сумно.",1.06],["ne-biisia","Не бійся!",0.98],["ia-tut","Я тут!",0.82],["vporalysia","Ми впоралися!",1.18],["poikhaly","Поїхали!",0.86],["shcho-tse","Що це таке?",1.06],["krasa","Яка краса!",1.06],["do-zustrichi","До зустрічі!",1.15],["buvai","Бувай!",0.77],["novyi-rik","З Новим роком!",1.18],["sviata","Веселих свят!",1.2],["superheroi","Я супергерой!",1.3],["tvii-druh","Я твій друг!",1.13],["sekret","Хочеш, скажу секрет?",1.9],["tsss","Тс-с, тихо!",1.03],["peremoha","Перемога!",0.86],["nastupnyi","А тепер — твоя черга!",1.78]]/*TV*/,TVB={},KFX={robot:"robot",ufo:"robot",alien:"mouse",dragon:"bear",santa:"bear",bird:"mouse",snowman:"bear"};
function tvOf(k){return TV.find(q=>q[0]===k)}
function tvBuf(k){if(TVB[k])return TVB[k];return TVB[k]=fetch("holos/"+k+".mp3").then(r=>r.arrayBuffer()).then(ab=>ac().decodeAudioData(ab)).catch(e=>{delete TVB[k];throw e})}
function playTV(k,kind){if(!AC)return;tvBuf(k).then(b=>fxPlay(b,KFX[kind]||"none")).catch(()=>{})}
function preTV(){D.actors.forEach(a=>(a.script||[]).forEach(b=>{if(b.a==="say"&&b.tv&&!b.v)tvBuf(b.tv).catch(()=>{})}))}
function tvDlg(b,kind){ac();
 dlg("🗣 Голос Тетяни: готові фрази",`<p class="note" style="margin:0">Обери фразу — герой скаже її вголос. ▶ — послухати. Голос сам підлаштується під героя: робот звучить як робот, дракончик — басом.</p>
 <div id="tvL" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px">${TV.map(q=>`<div class="row" style="gap:4px;align-items:center;flex-wrap:nowrap"><button class="tb" data-tvp="${q[0]}" aria-label="послухати">▶</button><button class="tb${b.tv===q[0]?" play":""}" data-tvu="${q[0]}" style="flex:1;justify-content:flex-start;text-align:left">${esc(q[1])}</button></div>`).join("")}</div>
 ${b.tv?`<button class="tb" id="tvOff" style="align-self:flex-start">🚫 Прибрати голос Тетяни</button>`:""}`,d=>{
  d.querySelectorAll("[data-tvp]").forEach(x=>x.onclick=()=>playTV(x.dataset.tvp,kind));
  d.querySelectorAll("[data-tvu]").forEach(x=>x.onclick=()=>{const q=tvOf(x.dataset.tvu);b.tv=q[0];b.t=q[1];delete b.v;L.tv=(L.tv||0)+1;playTV(q[0],kind);save();drawScript();chk();closeDlg()});
  if($("#tvOff"))$("#tvOff").onclick=()=>{delete b.tv;save();drawScript();closeDlg()}})}
async function ubuf(sd){if(UBUF[sd.id]&&UBUF[sd.id].src===sd.data)return UBUF[sd.id].b;const ab=await(await fetch(sd.data)).arrayBuffer();const b=await ac().decodeAudioData(ab);UBUF[sd.id]={src:sd.data,b};return b}
function fxPlay(b,fx,off){off||ac();const t=AC.currentTime,src=AC.createBufferSource();src.buffer=b;let node=src;const g=AC.createGain();g.gain.value=1.4;const dur=b.duration/(FXR[fx]||1);
 if(FXR[fx])src.playbackRate.value=FXR[fx];
 if(fx==="robot"||fx==="alien"){const rm=AC.createGain();rm.gain.value=0;const o=AC.createOscillator();o.type=fx==="robot"?"square":"sine";o.frequency.value=fx==="robot"?55:7;if(fx==="alien"){src.playbackRate.value=1.25;const og=AC.createGain();og.gain.value=.6;o.connect(og).connect(rm.gain);rm.gain.value=.6}else o.connect(rm.gain);o.start(t);o.stop(t+dur+.2);node.connect(rm);node=rm}
 node.connect(g);g.connect(voGain||master);
 if(fx==="echo"){const d=AC.createDelay(1);d.delayTime.value=.26;const fb=AC.createGain();fb.gain.value=.45;g.connect(d);d.connect(fb).connect(d);d.connect(voGain||master)}
 src.start(t);return src}
/* звук з ефектом (робот, луна…) для рюкзака: інакше в іграх чути було б сирий запис. Рендеримо у WAV 22 кГц моно */
async function sndBlob(sd){const raw=await(await fetch(sd.data)).blob();if(!sd.fx||sd.fx==="none"||!window.OfflineAudioContext)return raw;
 try{const b=await ubuf(sd),R=22050,sec=Math.min(9,b.duration/(FXR[sd.fx]||1)+(sd.fx==="echo"?1:.05)),X=new OfflineAudioContext(1,Math.ceil(sec*R),R),k=[AC,voGain];
  try{AC=X;voGain=X.destination;fxPlay(b,sd.fx,1)}finally{AC=k[0];voGain=k[1]}
  const d=(await X.startRendering()).getChannelData(0),v=new DataView(new ArrayBuffer(44+d.length*2)),W=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));W(0,"RIFF");v.setUint32(4,36+d.length*2,true);W(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);W(36,"data");v.setUint32(40,d.length*2,true);
  let p=0;for(const x of d)p=Math.max(p,Math.abs(x));const g=p>1?1/p:1;for(let i=0;i<d.length;i++)v.setInt16(44+i*2,d[i]*g*32000,true);return new Blob([v.buffer],{type:"audio/wav"})}catch(e){return raw}}
function playUser(id){const sd=sndOf(id);if(!sd||!AC)return;ubuf(sd).then(b=>fxPlay(b,sd.fx)).catch(()=>{})}
/* 📥 звук з рюкзака → «Мої звуки» */
async function sndFromRec(r){if((D.sounds||[]).length>=8){KIT.toast("Уже 8 записів — видали якийсь 🗑");return false}if(r.blob.size>1.5*1048576){KIT.toast("Звук задовгий для мультика — до 1,5 МБ");return false}
   const data=await new Promise(ok=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.readAsDataURL(r.blob)});let dur=0;try{ac();dur=(await AC.decodeAudioData(await r.blob.arrayBuffer())).duration}catch(e){KIT.toast("Цей звук не відкривається в браузері 😕");return false}
   touch();D.sounds=D.sounds||[];const id=D.nid++;D.sounds.push({id,name:String(r.name||"Мій звук").slice(0,18),data,fx:"none",dur:+dur.toFixed(2)});L.ownSound=1;save();chk();KIT.toast("🎵 «"+String(r.name||"Звук").slice(0,18)+"» у твоїх звуках!");return true}
/* діалог «🎙 Мої звуки»: onPick(id) — коли звук обрано для блока */
function soundDlg(onPick,curId,forSay){ac();let mr=null,stream=null,chunks=[],tmp=null,tmpBuf=null,fx="none",timer=null,t0=0;
 const list=()=>(D.sounds||[]).map(sd=>`<div class="row" style="gap:6px;align-items:center"><button class="tb" data-pl="${sd.id}">▶</button><b style="flex:1">${FX[sd.fx||"none"][0]} ${esc(sd.name)}</b>${onPick?`<button class="tb${sd.id===curId?" play":""}" data-use="${sd.id}">${sd.id===curId?"✔ Обрано":"Обрати"}</button>`:""}<button class="tb" data-sk="${sd.id}" title="Покласти звук у 🎒 рюкзак" aria-label="у рюкзак">🎒</button><button class="tb" data-dl="${sd.id}" aria-label="видалити">🗑</button></div>`).join("")||`<p class="note" style="margin:0">Ще немає записів — запиши перший!</p>`;
 dlg(forSay?"🎙 Озвуч репліку своїм голосом":"🎙 Мої звуки",`<p class="note" style="margin:0">${forSay?"Скажи в мікрофон те, що герой каже в бульбашці, — і обери ефект голосу.":"Запиши будь-який звук: голос, плескання, «бум!», сміх. До 5 секунд."}</p>
 <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="tb rec" id="sRec" style="min-width:150px">⏺ Записати</button><div style="flex:1;min-width:120px;height:12px;border-radius:9px;background:var(--line);overflow:hidden"><i id="sBar" style="display:block;height:100%;width:0;background:#e03131;transition:width .1s"></i></div><span id="sT" class="note">0.0 с</span></div>
 <div id="sNew" hidden style="display:grid;gap:8px"><div class="pick" id="sFx">${Object.entries(FX).map(([k,v])=>`<button data-fx="${k}" aria-pressed="${k==="none"}"><i>${v[0]}</i>${v[1]}</button>`).join("")}</div>
 <div class="row"><label class="note">Назва <input type="text" id="sName" maxlength="18" value="${forSay?"Мій голос":"Мій звук"} ${(D.sounds||[]).length+1}" style="font:800 15px var(--f-body);padding:6px 10px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)"></label><button class="tb" id="sPlay">▶ Послухати</button><button class="tb play" id="sSave">💾 Зберегти${onPick?" й обрати":""}</button></div></div>
 ${curId&&forSay?`<button class="tb" id="sOff" style="align-self:flex-start">🚫 Прибрати голос з репліки</button>`:""}
 <h3 style="margin:4px 0 0;font:800 15px var(--f-body)">📼 Мої записи (${(D.sounds||[]).length}/8)</h3><div id="sList" style="display:grid;gap:6px">${list()}</div><button class="tb" id="sSkr" style="align-self:flex-start">📥 Звук з рюкзака</button>`,b=>{
  const stopRec=()=>{clearInterval(timer);if(mr&&mr.state!=="inactive")mr.stop();if(!$("#sRec"))return;$("#sRec").textContent="⏺ Записати ще раз";$("#sRec").classList.remove("on")};
  const bind=()=>{b.querySelectorAll("[data-pl]").forEach(x=>x.onclick=()=>playUser(+x.dataset.pl));
   b.querySelectorAll("[data-use]").forEach(x=>x.onclick=()=>{onPick(+x.dataset.use);closeDlg()});
   b.querySelectorAll("[data-sk]").forEach(x=>x.onclick=async()=>{const sd=sndOf(+x.dataset.sk);if(!sd)return;if(!window.SKR){KIT.toast("Рюкзак ще завантажується, спробуй за мить");return}const bl=await sndBlob(sd);const ext="."+(((bl.type||"").match(/audio\/(\w+)/)||[0,"webm"])[1]).replace("mpeg","mp3").replace("x-wav","wav");SKR.putFileDialog({kind:"sound",file:bl,name:sd.name,ext,from:"multstudiia",open:"multstudiia"}).then(id=>{if(!id)return;closeDlg();SKR.next({env:"multstudiia",force:1,text:"Звук у рюкзаку. Нехай зазвучить у грі!",items:[{e:"🚵",t:"У Фрірайдер",d:"Заграє в заїзді, на фініші чи коли впадеш",h:"/fririder/#skr="+id,go:1},{e:"🎮",t:"У ГраМайстерню",d:"Стане звуком твоєї власної гри",h:"/hramaisternia/#skr="+id}]})})});
   b.querySelectorAll("[data-dl]").forEach(x=>x.onclick=()=>{const id=+x.dataset.dl;D.sounds=D.sounds.filter(q=>q.id!==id);delete UBUF[id];D.actors.forEach(a=>a.script.forEach(q=>{if(q.v===id)delete q.v;if(q.s==="u"+id)q.s="boing"}));save();$("#sList").innerHTML=list();bind();drawScript()})};bind();
  if($("#sOff"))$("#sOff").onclick=()=>{onPick(null);closeDlg()};
  /* 📥 звук з рюкзака: запис з іншого уроку чи з МультСтудії на цьому пристрої */
  $("#sSkr").onclick=async()=>{if(!window.SKR){KIT.toast("Рюкзак ще завантажується, спробуй за мить");return}if((D.sounds||[]).length>=8){KIT.toast("Уже 8 записів — видали якийсь 🗑");return}
   const r=await SKR.pick({kinds:["sound"],title:"🎵 Звук з рюкзака"});if(r&&await sndFromRec(r)){$("#sList").innerHTML=list();bind()}};
  $("#sRec").onclick=async()=>{if(mr&&mr.state==="recording"){stopRec();return}
   if((D.sounds||[]).length>=8){KIT.toast("Уже 8 записів — видали якийсь 🗑");return}
   try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){KIT.toast("Мікрофон не дозволено 🎙 — дозволь у браузері");return}
   const mt=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus","audio/webm"].find(m=>MediaRecorder.isTypeSupported(m))||"";
   chunks=[];tmp=tmpBuf=null;$("#sNew").hidden=true;/* поки пишемо нове, старий запис уже не зберегти */mr=new MediaRecorder(stream,mt?{mimeType:mt,audioBitsPerSecond:40000}:{});mr.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());if(!$("#sNew"))return;const bl=new Blob(chunks,{type:mr.mimeType||mt||"audio/webm"});
    tmp=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(bl)});
    try{tmpBuf=await AC.decodeAudioData(await bl.arrayBuffer())}catch(e){tmpBuf=null}
    if(!tmpBuf||tmpBuf.duration<.25){tmp=tmpBuf=null;KIT.toast("Запис надто короткий — спробуй ще");return}
    $("#sNew").hidden=false;fxPlay(tmpBuf,fx)};
   mr.start();t0=performance.now();$("#sRec").textContent="⏹ Стоп";$("#sRec").classList.add("on");
   timer=setInterval(()=>{const e=(performance.now()-t0)/1000;if(!$("#sBar")){clearInterval(timer);if(mr&&mr.state!=="inactive")mr.stop();return}$("#sBar").style.width=Math.min(100,e/5*100)+"%";$("#sT").textContent=e.toFixed(1)+" с";if(e>=5)stopRec()},100)};
  b.querySelectorAll("[data-fx]").forEach(x=>x.onclick=()=>{fx=x.dataset.fx;b.querySelectorAll("[data-fx]").forEach(z=>z.setAttribute("aria-pressed",z===x));if(tmpBuf)fxPlay(tmpBuf,fx)});
  $("#sPlay").onclick=()=>{if(tmpBuf)fxPlay(tmpBuf,fx)};
  $("#sSave").onclick=()=>{if(!tmp||!tmpBuf)return;touch();D.sounds=D.sounds||[];const id=D.nid++;D.sounds.push({id,name:($("#sName").value||"").trim().slice(0,18)||"Мій звук",data:tmp,fx,dur:+tmpBuf.duration.toFixed(2)});L.ownSound=1;if(forSay)L.voiceLine=1;save();chk();KIT.toast("🎙 Збережено!");if(onPick){onPick(id);closeDlg()}else{$("#sNew").hidden=true;tmp=tmpBuf=null;$("#sList").innerHTML=list();bind()}}},()=>{clearInterval(timer);if(mr&&mr.state==="recording"){mr.onstop=null;mr.stop();stream&&stream.getTracks().forEach(t=>t.stop())}})}
function sfx(k){if(!AC||D.music==="mute")return;const t=AC.currentTime;
 if(k==="clap"){const n=AC.sampleRate*.09|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,5);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=1500;f.Q.value=.7;g.gain.value=.5;s.connect(f).connect(g).connect(master);s.start(t);return}
 if(k==="boing"){const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(660,t+.18);o.frequency.exponentialRampToValueAtTime(330,t+.35);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g).connect(master);o.start(t);o.stop(t+.42)}
 if(k==="ding"){note(1318,t,.6,"sine",.25,master);note(1975,t+.08,.7,"sine",.15,master)}
 if(k==="meow"){const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type="sawtooth";o.frequency.setValueAtTime(500,t);o.frequency.linearRampToValueAtTime(800,t+.15);o.frequency.linearRampToValueAtTime(420,t+.5);f.type="bandpass";f.frequency.value=1200;f.Q.value=4;g.gain.setValueAtTime(.0,t);g.gain.linearRampToValueAtTime(.3,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.55);o.connect(f).connect(g).connect(master);o.start(t);o.stop(t+.6)}
 if(k==="beep"){note(880,t,.12,"square",.12,master);note(660,t+.14,.12,"square",.12,master)}
 if(k==="tada"){[523,659,784,1046].forEach((f,i)=>note(f,t+i*.09,.5,"triangle",.2,master))}
}
const SONGS={
 fun:{bpm:124,sc:[0,2,4,5,7,9,11,12],mel:[0,2,4,2,5,4,2,0,4,5,7,5,4,2,1,0],bass:[0,0,3,4],w:"triangle"},
 space:{bpm:96,sc:[0,3,5,7,10,12,15],mel:[0,2,4,6,4,2,3,1,0,2,4,5,6,4,2,0],bass:[0,5,3,4],w:"sine"},
 calm:{bpm:80,sc:[0,2,4,7,9,12,14],mel:[2,4,3,1,0,1,2,4,5,4,2,1,0,-1,0,0],bass:[0,3,4,3],w:"sine"},
 xmas:{bpm:126,root:196,bar:6,bell:1,sc:[0,2,3,5,7,8,10,12],mel:[2,-1,1,2,0,-1,2,-1,1,2,0,-1,4,-1,3,4,2,-1,4,-1,3,4,2,-1],bass:[0,0,4,0],w:"triangle"},
 epic:{bpm:132,sc:[0,2,3,5,7,8,10,12],mel:[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1],bass:[0,5,3,4],w:"square"},
 disco:{bpm:116,root:220,bar:8,disco:1,sc:[0,2,3,5,7,8,10,12],mel:[7,-1,7,6,-1,4,-1,6,7,-1,7,9,-1,7,-1,-1,7,-1,7,6,-1,4,-1,2,4,-1,3,2,-1,0,-1,-1],bass:[0,0,5,3],w:"square"}};
/* Диско 80-х: власний біт — бочка на кожну долю, плеск на 2 і 4, «стрибаючий» бас октавами */
function noiseHit(t,len,v,hp){const n=AC.createBufferSource(),b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);for(let j=0;j<len;j++)d[j]=(Math.random()*2-1)*Math.pow(1-j/len,2);n.buffer=b;const g=AC.createGain();g.gain.value=v;const f=AC.createBiquadFilter();f.type="highpass";f.frequency.value=hp;n.connect(f).connect(g).connect(musGain);n.start(t)}
function kick(t){const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(g).connect(musGain);o.start(t);o.stop(t+.3)}
function musicStart(){musicStop();if(D.music==="none")return;ac();const S=SONGS[D.music]||SONGS.fun,root=S.root||(D.music==="space"?220:261.6),bar=S.bar||4,beat=60/S.bpm/2;let i=0,next=AC.currentTime+.06;
 const f=st=>root*Math.pow(2,(S.sc[((st%S.sc.length)+S.sc.length)%S.sc.length]+12*Math.floor(st/S.sc.length))/12);
 musT=setInterval(()=>{while(next<AC.currentTime+.25){const m=S.mel[i%S.mel.length];if(m>=0){note(f(m),next,beat*1.6,S.w,S.w==="square"?.06:.16);if(S.bell)note(f(m)*2,next,beat*2.4,"sine",.06)}
  if(S.disco){const bs=f(S.bass[(i/bar|0)%S.bass.length])/(i%2?2:4);note(bs,next,beat*.85,"sawtooth",.13);if(i%2===0)kick(next);if(i%4===2)noiseHit(next,5200,.16,900);if(i%2===1)noiseHit(next,900,.07,6000);if(i%8===3||i%8===6)[0,2,4].forEach(k=>note(f(S.bass[(i/bar|0)%S.bass.length]+k+7),next,beat*.5,"square",.025))}
  else if(i%bar===0){note(f(S.bass[(i/bar|0)%S.bass.length])/2,next,beat*bar*.9,"triangle",.22)}if(i%2===1&&!S.disco){const n=AC.createBufferSource(),b=AC.createBuffer(1,800,AC.sampleRate),d=b.getChannelData(0);for(let j=0;j<800;j++)d[j]=(Math.random()*2-1)*(1-j/800);n.buffer=b;const g=AC.createGain();g.gain.value=.05;n.connect(g).connect(musGain);n.start(next)}
  i++;next+=beat}},60)}
function musicStop(){clearInterval(musT);musT=null}

/* ---------- частинки: блискітки, пил, конфеті ---------- */
const PT=[];const starTex=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d");x.translate(32,32);x.fillStyle="#fff";x.beginPath();for(let i=0;i<10;i++){const r=i%2?10:30,a=i/10*TAU-Math.PI/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.shadowColor="#fff";x.shadowBlur=8;x.fill();return new THREE.CanvasTexture(c)})();
const dotTex=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function burst(x,y,z,kind,n){if(RM)return;const cols={spark:["#ffd43b","#fff3bf","#f783ac","#74c0fc"],dust:["#ffffff","#f1f3f5"],heart:["#ff6b6b","#f783ac","#e64980","#ffa8a8"],confetti:["#ff6b6b","#ffd43b","#51cf66","#4dabf7","#cc5de8","#ff922b"]}[kind];
 for(let i=0;i<(n||14);i++){const m=new THREE.SpriteMaterial({map:kind==="dust"?dotTex:starTex,color:cols[i%cols.length],transparent:true,depthWrite:false});const sp=new THREE.Sprite(m);sp.position.set(x,y,z);
  const v=kind==="dust"?new THREE.Vector3((Math.random()-.5)*2.2,Math.random()*.6,(Math.random()-.5)*2.2):kind==="confetti"?new THREE.Vector3((Math.random()-.5)*6,4+Math.random()*4,(Math.random()-.5)*3):new THREE.Vector3((Math.random()-.5)*2.4,1+Math.random()*2,(Math.random()-.5)*2.4);
  const s0=kind==="dust"?.35:kind==="confetti"?.22:.28;sp.scale.setScalar(s0);scene.add(sp);PT.push({sp,v,life:0,max:kind==="confetti"?2.2:kind==="dust"?.7:1.1,g:kind==="dust"?0:kind==="confetti"?6:3,s0,kind})}}
let lastT=0;function stepPT(t){const dt=Math.min(.05,t-lastT);lastT=t;for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.life+=dt;p.v.y-=p.g*dt;p.sp.position.addScaledVector(p.v,dt);const k=p.life/p.max;p.sp.material.opacity=1-k;p.sp.material.rotation+=dt*4;if(p.kind==="dust")p.sp.scale.setScalar(p.s0*(1+k*2));if(k>=1){scene.remove(p.sp);p.sp.material.dispose();PT.splice(i,1)}}}

/* ---------- рендер ---------- */
const selRing=mesh(new THREE.RingGeometry(.85,1,48),new THREE.MeshBasicMaterial({color:"#ffd43b",transparent:true,opacity:.9,depthWrite:false}),[0,.03,0],null,[-Math.PI/2,0,0]);scene.add(selRing);
let overlay=null;const clock0=performance.now();
function screenOf(v){const p=v.clone().project(camera);return{x:(p.x+1)/2*W,y:(1-p.y)/2*H,vis:p.z<1}}
function bubble(x,y,txt){octx.save();octx.font="800 30px Nunito, system-ui, sans-serif";const lines=wrapT(txt,16),w=Math.min(520,Math.max(...lines.map(l=>octx.measureText(l).width))+40),h=lines.length*36+24;
 let bx=clamp(x-w/2,10,W-w-10),by=clamp(y-h-34,10,H-h-10);octx.fillStyle="#fff";octx.strokeStyle="#1b1e28";octx.lineWidth=4;rr(bx,by,w,h,22);octx.fill();octx.stroke();
 octx.beginPath();octx.moveTo(clamp(x-14,bx+20,bx+w-40),by+h-2);octx.lineTo(clamp(x,bx+26,bx+w-26),by+h+26);octx.lineTo(clamp(x+14,bx+40,bx+w-20),by+h-2);octx.closePath();octx.fill();octx.stroke();
 octx.fillStyle="#fff";octx.fillRect(clamp(x-12,bx+22,bx+w-38),by+h-6,26,6);octx.fillStyle="#1b1e28";octx.textAlign="center";octx.textBaseline="top";lines.forEach((l,i)=>octx.fillText(l,bx+w/2,by+14+i*36));octx.restore()}
function wrapT(t,n){const w=String(t).split(/\s+/),o=[];let c="";w.forEach(x=>{if((c+" "+x).trim().length>n&&c){o.push(c);c=x}else c=(c+" "+x).trim()});if(c)o.push(c);return o.slice(0,3)}
function rr(x,y,w,h,r){octx.beginPath();octx.moveTo(x+r,y);octx.arcTo(x+w,y,x+w,y+h,r);octx.arcTo(x+w,y+h,x,y+h,r);octx.arcTo(x,y+h,x,y,r);octx.arcTo(x,y,x+w,y,r);octx.closePath()}
function card(kind,k){const t=D.title||"Мій мультик",au=recording&&recording.author||"";octx.save();octx.globalAlpha=k;
 const g=octx.createLinearGradient(0,0,W,H);g.addColorStop(0,"#5f3dc4");g.addColorStop(1,"#e64980");octx.fillStyle=g;octx.fillRect(0,0,W,H);
 octx.fillStyle="rgba(255,255,255,.08)";for(let i=0;i<14;i++){octx.beginPath();octx.arc((i*173)%W,(i*97)%H,40+(i*29)%90,0,TAU);octx.fill()}
 octx.fillStyle="#fff";octx.textAlign="center";octx.textBaseline="middle";
 if(kind==="title"){octx.font="800 30px Nunito, sans-serif";octx.fillText("🎬 МультСтудія представляє",W/2,H/2-110);octx.font="800 76px Unbounded, Nunito, sans-serif";wrapT(t,22).forEach((l,i,a)=>octx.fillText(l,W/2,H/2-(a.length-1)*44+i*88));if(au){octx.font="700 32px Nunito, sans-serif";octx.fillText("Режисер: "+au,W/2,H/2+130)}}
 else{octx.font="800 84px Unbounded, Nunito, sans-serif";octx.fillText("Кінець",W/2,H/2-40);octx.font="700 30px Nunito, sans-serif";octx.fillText((au?au+" · ":"")+"знято в МультСтудії 3D",W/2,H/2+50);octx.font="700 24px Nunito, sans-serif";octx.globalAlpha=k*.8;octx.fillText("urokinfo.com.ua",W/2,H/2+100)}
 octx.restore()}
/* запис руху камери під час програвання: D.camPath=[[час,px,py,pz,lx,ly,lz],…] — потім мультик повторює цей рух */
let camRec=null;
function camPathAt(el){const P=D.camPath;if(!P||P.length<2)return;let i=0;while(i<P.length-2&&P[i+1][0]<el)i++;const a=P[i],b=P[i+1],k=clamp((el-a[0])/Math.max(.001,b[0]-a[0]),0,1);
 camT.p.set(a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,a[3]+(b[3]-a[3])*k);camT.l.set(a[4]+(b[4]-a[4])*k,a[5]+(b[5]-a[5])*k,a[6]+(b[6]-a[6])*k)}
function camRecStart(){if(mode!=="dir"){KIT.toast("Запис руху камери — у режимі «Режисер»");return}if(!D.actors.some(a=>a.script&&a.script.length)){KIT.toast("Спершу склади героям програму з блоків");return}
 delete D.camPath;camRec={pts:[],last:-1};const d=play();if(!playing){camRec=null;return}playing.onEnd=camRecEnd;camUI();cpadUI();hint("🎥 Камера записує рух: тягни по сцені або тисни стрілки, поки йде мультик.")}
function camRecEnd(){if(!camRec)return;const P=camRec.pts;camRec=null;if(P.length>=2){D.camPath=P;L.camPath=(L.camPath||0)+1;KIT.toast("🎥 Рух камери записано! Тисни ⏺ Зняти мультик — і камера повторить його",4200);save();chk()}else KIT.toast("Рух камери не записався — спробуй ще раз");camUI()}
function camUI(){const b=$("#bCamRec"),x=$("#bCamDel");if(!b)return;b.innerHTML=camRec?"⏹ Зупинити<span class=\"lg\"> запис камери</span>":(D.camPath?"🎥 <span class=\"lg\">Перезаписати </span>Рух камери ✓":"🎥 <span class=\"lg\">Записати рух</span><span class=\"sm\">Рух</span> камери");b.classList.toggle("on",!!camRec);x.style.display=!D.camPath||camRec?"none":""}
/* наступний кадр замовляємо одразу: одна помилка в кадрі не зупиняє сцену назавжди */
function render(){requestAnimationFrame(render);if(!D)return;const t=(performance.now()-clock0)/1000;
 if(playing&&playing.kind==="dir"){const el=(performance.now()-playing.t0)/1000*playing.spd;if(camRec){if(el-camRec.last>=.1){camRec.last=el;camRec.pts.push([+el.toFixed(2),...camT.p.toArray().map(v=>+v.toFixed(3)),...camT.l.toArray().map(v=>+v.toFixed(3))])}}else if(D.camPath&&!orb&&!(recording&&recording.cam!=="path"))camPathAt(el)}
 KR.uT.value=RM?0:t;if(!recording||recording.done)KR.measure();stepPT(t);camera.position.lerp(camT.p,.06);camL.lerp(camT.l,.06);camera.lookAt(camL);bgAnim.forEach(f=>f(t));propsTick();
 const says=[];let ph=null;
 if(playing&&playing.kind==="dir"){const el=(performance.now()-playing.t0)/1000*playing.spd;ph=playing.el=el;
  D.actors.forEach(a=>{const o=ACTORS.get(a.id);if(!o)return;const r=poseAt(a,planOf(playing,a),el,t);o.s=r.st;if(r.st.say)says.push([o,r.st.say]);});
  hiBlock(el);
  if(el>=playing.dur+.4)stopPlay(true)}
 else if(playing&&playing.kind==="fr"){const n=D.frames.length;const el=(performance.now()-playing.t0)/1000;let i=Math.floor(el*D.fps);if(playing.loops&&i>=n*playing.loops){stopPlay(true)}else{i=i%n;showFrame(i,true)}}
 D.actors.forEach(a=>{const o=ACTORS.get(a.id);if(!o)return;if(!playing&&mode==="dir"&&curFrame<0){o.s=Object.assign(o.s,{x:a.x,z:a.z,rot:a.rot,scale:a.scale,yaw:a.yaw||0,yx:0,cf:0,y:o.s.y*.8,bob:0,tilt:0,armL:0,armR:0,leg:0,say:"",flip:0,sq:0,hx:0,hy:0,cl:0,em:"",lift:0,pose:a.pose||"stand"})}apply(o.P,o.s,t);
  /* калька попереднього кадру */
  const showG=mode==="fr"&&!playing&&$("#onion").checked&&curFrame>0&&D.frames[curFrame-1];o.G.root.visible=!!showG;if(showG){const fs=D.frames[curFrame-1].a[a.id];if(fs){apply(o.G,frSt(a,fs),t)}else o.G.root.visible=false}});
 const sa=D.actors[sel],so=sa&&ACTORS.get(sa.id);selRing.visible=!!so&&!playing&&!recording;if(so){selRing.position.set(so.s.x,.03,so.s.z);selRing.scale.setScalar(so.s.scale);selRing.material.opacity=.6+Math.sin(t*5)*.3}
 {const pc=PROPS[propSel];propBox.visible=!!pc&&!pc.flat&&pc.visible&&!playing&&!(recording&&!recording.done)&&performance.now()>helperOff;if(propBox.visible)propBox.box.setFromObject(pc)}
 renderer.render(scene,camera);octx.drawImage(renderer.domElement,0,0,W,H);flatSel();
 says.forEach(([o,txt])=>{const hp=new THREE.Vector3();(o.P.head||o.P.root).getWorldPosition(hp);hp.y+=.75*o.s.scale;const s=screenOf(hp);if(s.vis)bubble(s.x,s.y,txt)});
 if(mode==="fr"&&!playing&&!recording&&curFrame>=0){octx.save();octx.fillStyle="rgba(0,0,0,.55)";rr(W-190,18,170,46,23);octx.fill();octx.fillStyle="#fff";octx.font="800 24px Nunito, sans-serif";octx.textAlign="center";octx.textBaseline="middle";octx.fillText("кадр "+(curFrame+1)+" / "+D.frames.length,W-105,41);octx.restore()}
 if(overlay)overlay();
 if(recording&&!recording.done){octx.save();octx.globalAlpha=.85;octx.fillStyle="#fff";octx.font="700 20px Nunito, sans-serif";octx.textAlign="right";octx.fillText("МультСтудія · urokinfo.com.ua",W-20,H-20);octx.restore()}}

/* ---------- інтерфейс ---------- */
function hint(t){$("#hint").textContent=t}
/* 🎥 стрілки камери просто на сцені: під час мультика й зйомки з'являються самі, інакше — кнопкою. Це HTML поверх сцени, у відео не потрапляє */
let cpadOpen=false;
function cpadUI(){const c=$("#cpad");if(!c)return;const live=!!playing&&playing.kind==="dir"||!!(recording&&!recording.done),off=!!(recording&&!recording.done&&(recording.cam==="still"||mode==="fr")),on=(live||cpadOpen)&&!off;
 c.hidden=off;c.classList.toggle("on",on);c.classList.toggle("live",live);$("#cpT").setAttribute("aria-expanded",on);$("#cpN").textContent=camRec?"● Камера записує":recording&&!recording.done?"Крути камеру — усе потрапить у мультик":"Камера"}
function cpadInit(){const c=$("#cpad");if(!c)return;const MV={l:()=>camOrbit(7,0),r:()=>camOrbit(-7,0),u:()=>camOrbit(0,6),d:()=>camOrbit(0,-6),i:()=>camZoom(1/1.025),o:()=>camZoom(1.025)};let t=null;
 const stop=()=>{if(t){clearInterval(t);t=null;orb=null}};
 c.querySelectorAll("[data-cm]").forEach(b=>{const f=MV[b.dataset.cm];b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();stop();orb={};f();t=setInterval(f,30);try{b.setPointerCapture(e.pointerId)}catch(x){}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=stop;b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f();f();f()}}});
 $("#cpT").onclick=()=>{cpadOpen=!$("#cpad").classList.contains("on");cpadUI()}}
/* ❓ як зняти мультик: чотири кроки */
function howFilm(){const st=(b,t)=>`<li><b>${b}</b> ${t}</li>`;
 dlg("🎬 Як зняти мультик",`<ol style="margin:0;padding-left:22px;display:grid;gap:8px;font:600 16px/1.45 var(--f-body)">${mode==="dir"?st("Додай героя","і склади йому програму з кольорових блоків.")+st("▶ Грати","— подивись, як усе рухається.")+st("🎥 Рух камери","(якщо хочеш): мультик піде, а ти в цей час тягни пальцем по сцені чи тисни стрілки. Камера запам'ятає рух.")+st("⏺ Зняти мультик","— назва, «Мотор!» — і відео готове. Крутити камеру можна й під час самої зйомки."):st("Постав героя","і покрути камеру так, як треба: тягни пальцем по порожньому місці сцени.")+st("📸 Додати кадр","— кадр запам'ятає героя, поворот і камеру.")+st("Трохи зміни","— посунь чи поверни героя або камеру, і знову 📸.")+st("⏺ Зняти мультик","— кадри стануть відео.")}</ol><button class="tb play" id="hwOk" style="align-self:flex-end">Зрозуміло</button>`,b=>b.querySelector("#hwOk").onclick=closeDlg)}
function hud(){$("#hud").innerHTML=(recording&&!recording.done?'<span class="rd">● REC</span>':"")+`<span>${BGS[D.bg].e} ${BGS[D.bg].n}${D.light?" · "+KR.LIGHTS[D.light].e+" "+KR.LIGHTS[D.light].n:""}</span><span>${MUS[D.music].e} ${MUS[D.music].n}</span>`+(mode==="fr"?`<span>🎞 ${D.frames.length} кадр.</span>`:"")}
function drawActors(){const b=$("#actors");b.innerHTML=D.actors.map((a,i)=>`<button class="ac" data-i="${i}" aria-pressed="${i===sel}"><i>${KINDS[a.kind].e}</i>${esc(a.kind==="hero"&&heroOf(a.hero)?heroOf(a.hero).name:a.name||KINDS[a.kind].n)}</button>`).join("")+
 `<button class="tb" id="addA">＋ Додати героя</button><button class="tb" id="addS">🎒 З рюкзака</button>`+(D.actors.length?`<span class="tb" style="gap:4px;padding:4px 8px">📏 <button class="tb" id="szM" style="min-height:32px;padding:2px 10px" aria-label="менший">−</button><b id="szV" style="min-width:3.2em;text-align:center">${Math.round((D.actors[sel]||{scale:1}).scale*100)}%</b><button class="tb" id="szP" style="min-height:32px;padding:2px 10px" aria-label="більший">＋</button></span>${isCard(D.actors[sel])?`<button class="tb" id="rotA" title="У який бік герой іде за командою «Іти»">🧭 Йде: <b id="rotD"></b></button>`:`<button class="tb" id="rotA" title="Повернути">🔄 Повернути</button>`}<label class="tb rotL" title="Повернути героя на будь-який кут">↻ Поворот <input type="range" id="rotS" min="-180" max="180" step="5" value="0" aria-label="Кут повороту героя"><b id="rotV"></b></label>${(D.actors[sel]||{}).kind==="hero"&&!(heroOf(D.actors[sel].hero)||{}).trof?'<button class="tb" id="redrawA">✏️ Перемалювати</button>'+legBtn():""}<button class="tb" id="delA">🗑 Прибрати</button>`:"");
 b.querySelectorAll(".ac").forEach(x=>x.onclick=()=>{sel=+x.dataset.i;drawActors();drawScript();drawPoses()});
 $("#addA").onclick=pickActor;$("#addS").onclick=pickHero;if($("#delA"))$("#delA").onclick=()=>{const a=D.actors[sel];if(!a)return;D.actors.splice(sel,1);D.frames.forEach(f=>delete f.a[a.id]);sel=Math.max(0,sel-1);syncActors();drawActors();drawScript();save()};
 const sz=d=>{const a=D.actors[sel];if(!a)return;touch();a.scale=clamp(Math.round((a.scale+d)*10)/10,.4,2.5);liveEdit();$("#szV").textContent=Math.round(a.scale*100)+"%";save();chk()};
 if($("#szM")){$("#szM").onclick=()=>sz(-.1);$("#szP").onclick=()=>sz(.1)}
 if($("#redrawA"))$("#redrawA").onclick=()=>{const a=D.actors[sel];if(a)drawHero(a.hero)};
 if($("#legsA"))$("#legsA").onclick=()=>{const a=D.actors[sel],h=a&&heroOf(a.hero);if(!h)return;const L=(HTEX[h.id]||{userData:{}}).userData.legs;if(!L){KIT.toast("🦵 Ніг не знайшла. Намалюй героя з двома ногами, між ними має бути проміжок.",4200);return}touch();h.legs=h.legs===0?1:0;drawActors();save();KIT.toast(h.legs===0?"Ноги не рухаються":"🦵 Ноги крокують у ходьбі, танцях і «Місячній ході»")};
 if($("#rotA"))$("#rotA").onclick=()=>{const a=D.actors[sel];if(!a)return;touch();a.rot=Math.round((a.rot-Math.PI/2)/(Math.PI/2))*(Math.PI/2);if(!playing)liveEdit();rotUI();save()};
 if($("#rotS")){const r=$("#rotS");r.oninput=()=>{const a=D.actors[sel];if(!a)return;const q=+r.value*Math.PI/180;if(isCard(a))a.yaw=q;else a.rot=q;if(!playing)liveEdit();rotUI()};r.onchange=()=>{touch();save();chk()}}rotUI()}
/* намальований герой: кут картки (yaw) окремо від напрямку ходи (rot); готові 3D-герої повертаються цілком (rot) */
function isCard(a){return!!a&&a.kind==="hero"&&!isDoll(a)}
function normA(r){return Math.atan2(Math.sin(r),Math.cos(r))}
function rotUI(){const a=D.actors[sel],r=$("#rotS");if(!a||!r)return;const g=Math.round(normA(isCard(a)?a.yaw||0:a.rot)*180/Math.PI);r.value=g;$("#rotV").textContent=g+"°";const d=$("#rotD");if(d){const q=normA(a.rot);d.textContent=Math.abs(q)<.8?"⬇️":Math.abs(q)>2.35?"⬆️":q>0?"➡️":"⬅️"}}
function pickActor(){if(D.actors.length>=8){KIT.toast("На сцені вже 8 героїв — досить для одного мультика!");return}
 const own=(D.heroes||[]).map(h=>`<button data-h="${h.id}"><img src="${h.img}" alt="" style="width:56px;height:56px;object-fit:contain">${esc(h.name)}</button>`).join("");
 const kb=f=>Object.entries(KINDS).filter(([k,v])=>k!=="hero"&&!v.x===!f).map(([k,v])=>`<button data-k="${k}"><i>${v.e}</i>${v.n}</button>`).join("");
 dlg("Обери героя",`<div class="pick">${kb(0)}</div>
 <h3 style="margin:6px 0 0;font:800 15px var(--f-body)">🎄 Новорічне</h3><div class="pick">${kb(1)}<button data-xmas="1"><i>✨</i>Новорічна сцена одразу</button></div>
 <h3 style="margin:6px 0 0;font:800 15px var(--f-body)">🎨 Мої герої</h3><div class="pick">${own}<button data-new="1"><i>➕</i>Намалювати нового</button><button data-barv="1"><i>🖍️</i>Намалювати в Барвинці</button></div>`,b=>{
  b.querySelectorAll("[data-k]").forEach(x=>x.onclick=()=>{addActor(x.dataset.k);closeDlg()});
  b.querySelectorAll("[data-h]").forEach(x=>x.onclick=()=>{addActor("hero",+x.dataset.h);closeDlg()});
  b.querySelector("[data-new]").onclick=()=>{closeDlg();drawHero()};b.querySelector("[data-barv]").onclick=()=>{closeDlg();openBarv()};
  b.querySelector("[data-xmas]").onclick=()=>{closeDlg();xmasSet()}})}
/* готова новорічна сцена: фон, музика й святкові герої */
function xmasSet(){touch();if(D.bg!=="xroom")D.bg="winter";L.bgs[D.bg]=1;useBg(D.bg);D.music="xmas";["fir","snowman","santa"].forEach(k=>{if(D.actors.length<8)addActor(k)});hud();drawScenes();save();chk();KIT.toast("🎄 Новорічна сцена готова! Склади героям програму й натисни ▶")}
function addActor(k,hid){touch();const n=D.actors.length,slots=[[-2.6,0],[2.6,0],[0,-1.2],[-1.2,1.6],[1.4,1.6],[-4.2,-1],[4.2,-1],[0,2.4]],p=slots[n]||[0,0];
 const a={id:D.nid++,kind:k,hero:k==="hero"?(hid||(D.heroes[0]||{}).id):undefined,x:p[0],z:p[1],rot:p[0]>0?-Math.PI/2:Math.PI/2,scale:1,script:[],pose:"stand"};if(k==="ball")a.rot=Math.PI/2;
 D.actors.push(a);L.kinds[k]=1;sel=D.actors.length-1;syncActors();drawActors();drawScript();drawPoses();sfx("ding");save();chk();hint(mode==="fr"?"Постав героя → 📸 кадр → трохи посунь → ще кадр":"Склади для героя програму з блоків нижче й натисни ▶ Грати")}
/* палітра згорнутими групами, щоб не було перевантажено; відкрита група запам'ятовується */
const PALG=[["mo","🚶 Рух"],["an","✨ Готові анімації"],["lo","🎭 Вигляд і мова"],["so","🔔 Звуки"],["co","🔁 Керування"]];
function drawPal(){let op;try{op=localStorage.getItem("ms-palg")}catch(e){}op=op||"mo";
 $("#pal").innerHTML=PALG.map(([g,n])=>{const L=Object.entries(ACT).filter(([k,v])=>v.c===g);return L.length?`<details class="palg" data-g="${g}"${g===op?" open":""}><summary><i class="dot ${g}"></i>${n} <small>${L.length}</small></summary><div class="pal">${L.map(([k,v])=>`<button class="blk ${v.c}" data-a="${k}">${v.e} ${v.n}${k==="repeat"?" ×N":v.st?" N":""}</button>`).join("")}</div></details>`:""}).join("");
 $$("#pal details").forEach(d=>d.ontoggle=()=>{if(!d.open)return;$$("#pal details").forEach(x=>{if(x!==d)x.open=false});try{localStorage.setItem("ms-palg",d.dataset.g)}catch(e){}});
 $$("#pal .blk").forEach(x=>x.onclick=()=>{const a=D.actors[sel];if(!a){KIT.toast("Спершу додай героя ＋");return}touch();const k=x.dataset.a,b={a:k};if(ACT[k].num)b.n=ACT[k].num;if(k==="repeat"){b.n=3;b.k=1}if(k==="say")b.t=ACT.say.txt;if(k==="sound")b.s=a.kind==="cat"?"meow":a.kind==="robot"?"beep":"boing";
  if((a.script||[]).length>=24){KIT.toast("Максимум 24 блоки в програмі");return}if(k==="meet"){if(a.script.some(q=>q.a==="meet")){KIT.toast("🤝 Такий блок у героя вже є — він може бути лише один");return}if(D.actors.length<2)KIT.toast("🤝 Додай на сцену ще одного героя — щоб було з ким зустрітися",3500);else KIT.toast("🤝 Блоки ПІСЛЯ цього спрацюють, коли герой підійде до іншого героя",3500)}a.script.push(b);drawScript();const sc=$("#script");sc.scrollLeft=sc.scrollWidth;save();chk()})}
function drawScript(){const a=D.actors[sel],el=$("#script");if(!a){el.innerHTML='<span class="note">Додай героя на сцену — і складай для нього програму з кольорових блоків.</span>';return}
 el.innerHTML=`<span class="start">▶ коли старт · ${KINDS[a.kind].e}</span>`+(a.script||[]).map((b,i)=>{const v=ACT[b.a];let inner=`${v.e} ${v.n}`;
  if(v.st)inner=`${v.e} ${v.n} <input type="number" min="1" max="10" value="${b.n||1}" data-i="${i}" data-f="n" aria-label="кроків"> крок.`;
  if(b.a==="wait")inner=`${v.e} Чекати <input type="number" min="1" max="5" value="${b.n||1}" data-i="${i}" data-f="n" aria-label="секунд"> с`;
  if(b.a==="say")inner=`${v.e} <input class="t" type="text" maxlength="40" value="${esc(b.t||"")}" data-i="${i}" data-f="t" aria-label="що сказати"><button class="mic${b.v&&sndOf(b.v)?" on":""}" data-mic="${i}" title="Озвучити своїм голосом" aria-label="озвучити своїм голосом">🎙${b.v&&sndOf(b.v)?FX[sndOf(b.v).fx||"none"][0]:""}</button><button class="mic${b.tv&&!b.v?" on":""}" data-tv="${i}" title="Готові фрази голосом Тетяни" aria-label="готові фрази голосом Тетяни">🗣</button>`;
  if(b.a==="meet")inner=`🤝 Коли зустріне іншого героя, далі:`;
  if(b.a==="repeat")inner=`🔁 Повторити <input type="number" min="1" max="4" value="${b.k||1}" data-i="${i}" data-f="k" aria-label="скільки блоків"> попер. блок(и) × <input type="number" min="2" max="10" value="${b.n||3}" data-i="${i}" data-f="n" aria-label="разів">`;
  if(b.a==="sound")inner=`${v.e} <select data-i="${i}" data-f="s" style="border:0;border-radius:8px;font:800 13px var(--f-body)">${["boing","meow","beep","ding","tada"].map(s=>`<option value="${s}" ${b.s===s?"selected":""}>${{boing:"Боїнг",meow:"Няв",beep:"Біп",ding:"Дзінь",tada:"Тада!"}[s]}</option>`).join("")}${(D.sounds||[]).map(sd=>`<option value="u${sd.id}" ${b.s==="u"+sd.id?"selected":""}>🎙 ${esc(sd.name)}</option>`).join("")}<option value="rec">➕ Записати свій…</option></select>`;
  return`<span class="arr">→</span><span class="blk ${v.c}${b.a==="repeat"?" rep":""}${b.a==="meet"?" meet":""}" data-b="${i}">${inner}<button class="x" data-del="${i}" aria-label="видалити блок">✕</button></span>`}).join("");
 el.querySelectorAll("[data-tv]").forEach(x=>x.onclick=e=>{e.stopPropagation();const b=a.script[+x.dataset.tv];tvDlg(b,a.kind)});
 el.querySelectorAll("[data-mic]").forEach(x=>x.onclick=e=>{e.stopPropagation();const b=a.script[+x.dataset.mic];soundDlg(id=>{if(id){b.v=id;delete b.tv}else delete b.v;save();drawScript();chk()},b.v,true)});
 el.querySelectorAll("input,select").forEach(x=>{x.onchange=x.oninput=()=>{const b=a.script[+x.dataset.i],f=x.dataset.f;if(x.value==="rec"){x.value=b.s||"boing";soundDlg(id=>{b.s="u"+id;save();drawScript();chk()},null,false);return}if(f==="s"&&x.value[0]==="u")playUser(+x.value.slice(1));b[f]=f==="t"||f==="s"?x.value:Math.round(+x.value||1);if(f==="t"&&b.tv){const q=tvOf(b.tv);if(!q||q[1]!==x.value.trim()){delete b.tv;const m=x.parentNode.querySelector("[data-tv]");if(m)m.classList.remove("on")}}save();chk()};x.onclick=e=>e.stopPropagation()});
 el.querySelectorAll("[data-del]").forEach(x=>x.onclick=()=>{a.script.splice(+x.dataset.del,1);drawScript();save()})}
function hiBlock(el){const a=D.actors[sel];if(!a||!playing||!playing.map)return;const pl=playing.plans[a.id];if(!pl)return;let idx=-1;for(const p of pl.plan)if(el>=p.t0&&el<p.t0+p.d){idx=p.b.__i;break}
 $$("#script .blk").forEach(x=>x.classList.toggle("on",+x.dataset.b===idx))}

function play(o){o=o&&!o.target?o:{};
 if(o.all){const S=scList();if(S.length<2)return play();if(!S.some(sc=>(sc.actors||[]).some(a=>a.script&&a.script.length))){KIT.toast("Додай героям блоки дій хоча б в одній сцені");return}stopPlay(false);const ch=S.map((_,i)=>i);scGo(ch.shift(),1);return play({chain:ch})}
 if(!o.chain){if(!D.actors.length){KIT.toast("Додай героя й склади йому програму");return}if(!D.actors.some(a=>a.script&&a.script.length)){KIT.toast("Додай героєві блоки дій із палітри");return}}
 touch();ac();if(!o.cont)stopPlay(false);curFrame=-1;const plans={};let dur=0;D.actors.forEach(a=>{(a.script||[]).forEach((b,i)=>b.__i=i);plans[a.id]=runPlan(a)});meetPass(plans);D.actors.forEach(a=>{dur=Math.max(dur,plans[a.id].dur)});preTV();if(o.chain)dur=Math.max(dur,1.5);
 const spd=+$("#spd").value;playing={kind:"dir",t0:performance.now(),plans,dur:dur,spd,map:1,chain:o.chain||null,all:!!o.chain};if(!o.cont)musicStart();cpadUI();hint(o.chain?"▶ Сцена "+(D.sc+1)+" з "+D.scenes.length+"…":"▶ Мультик іде…");return dur/spd}
function stopPlay(done){if(!playing)return;const p=playing;playing=null;setTimeout(cpadUI,0);if(camRec&&!done){camRec=null;camUI();KIT.toast("Запис камери зупинено")}const more=done&&p.kind==="dir"&&p.chain&&p.chain.length;if(!more)musicStop();$$(".script .blk.on").forEach(x=>x.classList.remove("on"));
 if(p.kind==="dir"&&done){L.played++;L.spd[String(p.spd)]=1;L.runs.push(snapshot(p));if(L.runs.length>12)L.runs.shift();if(more){scGo(p.chain[0],1);play({chain:p.chain.slice(1),cont:1});if(playing)playing.onEnd=p.onEnd;return}if(p.all)L.allPlayed=(L.allPlayed||0)+1;sfx("tada");burst(0,3,0,"confetti",60);if(window.SYLA&&SYLA.has("multstudiia","sts"))SYLA.salut(4200);save();chk();hint("Готово! Зніми мультик ⏺, щоб показати вдома 🍿")}
 if(p.kind==="fr"){if(done){L.framesPlayed.push({fps:D.fps,n:D.frames.length});if(L.framesPlayed.length>12)L.framesPlayed.shift();save();chk()}showFrame(Math.max(0,curFrame),false)}
 if(p.onEnd)p.onEnd()}
function snapshot(p){return{t:Date.now(),bg:D.bg,cam:D.cam,actors:D.actors.map(a=>({id:a.id,kind:a.kind,x:a.x,z:a.z,rot:a.rot,script:JSON.parse(JSON.stringify(a.script||[])),end:planOf(p,a).end,steps:steps(a.script||[]).map(b=>b.a),dur:planOf(p,a).dur}))}}

/* кадр за кадром */
const POSES={stand:"🧍 Стоїть",step:"🚶 Крок",up:"🙌 Руки вгору",wave:"👋 Махає",hug:"🤗 Обійми",jump:"⤴️ У стрибку",clap:"👏 Плескає",point:"👉 Показує",strong:"💪 Сила",down:"🙂 Голова вниз",lookL:"👀 Дивиться ліворуч",lookR:"👀 Дивиться праворуч"};
function drawPoses(){const a=D.actors[sel];$("#poses").innerHTML=Object.entries(POSES).map(([k,v])=>`<button class="tb" data-p="${k}" aria-pressed="${a&&(a.pose||"stand")===k}">${v}</button>`).join("");
 $$("#poses [data-p]").forEach(x=>x.onclick=()=>{const a=D.actors[sel];if(!a)return;a.pose=x.dataset.p;a.y=a.pose==="jump"?1:0;touch();liveEdit();drawPoses();save()})}
function liveEdit(){const a=D.actors[sel];if(!a)return;const o=ACTORS.get(a.id);Object.assign(o.s,{x:a.x,z:a.z,rot:a.rot,scale:a.scale,yaw:a.yaw||0,yx:0,cf:0,pose:a.pose==="jump"?"up":a.pose,y:a.y||0})}
function drawPad(){const B=[["","⬆️","up"],["↺","",""],["","",""]];const P=[["↺","rl"],["⬆️","u"],["↻","rr"],["⬅️","l"],["＋","big"],["➡️","r"],["－","small"],["⬇️","d"],["🔄","turn"]];
 $("#pad").innerHTML=P.map(([t,k])=>`<button data-m="${k}" aria-label="${k}">${t}</button>`).join("");
 $$("#pad [data-m]").forEach(x=>x.onclick=()=>{const a=D.actors[sel];if(!a){KIT.toast("Додай героя ＋");return}touch();const m=x.dataset.m,st=.5;
  if(m==="u")a.z-=st;if(m==="d")a.z+=st;if(m==="l")a.x-=st;if(m==="r")a.x+=st;if(m==="rl"||m==="rr"){const q=m==="rl"?Math.PI/4:-Math.PI/4;if(isCard(a))a.yaw=normA((a.yaw||0)+q);else a.rot+=q}if(m==="turn")a.rot+=Math.PI;if(m==="big")a.scale=clamp(a.scale+.15,.4,2.2);if(m==="small")a.scale=clamp(a.scale-.15,.4,2.2);
  a.x=clamp(a.x,-BOUND.x,BOUND.x);a.z=clamp(a.z,-BOUND.z,BOUND.z);if(a.kind==="ball"&&(m==="l"||m==="r"))a.spinX=(a.spinX||0)+(m==="r"?.9:-.9);liveEdit();const o=ACTORS.get(a.id);o.s.spinX=a.spinX||0;rotUI();save()})}
function frameState(){const f={a:{},bg:D.bg,cam:D.cam,...(D.light?{light:D.light}:{}),p:JSON.parse(JSON.stringify((D.props||{})[D.bg]||{}))};D.actors.forEach(a=>{f.a[a.id]={x:a.x,z:a.z,rot:a.rot,scale:a.scale,pose:a.pose==="jump"?"up":(a.pose||"stand"),y:a.y||0,spinX:a.spinX||0};if(a.cel)f.a[a.id].cel=a.cel;if(a.yaw)f.a[a.id].yaw=a.yaw});if(D.camFree)f.cf=JSON.parse(JSON.stringify(D.camFree));return f}
const THUMBS=[];
function thumb(i){const c=document.createElement("canvas");c.width=224;c.height=126;c.getContext("2d").drawImage(out,0,0,224,126);THUMBS[i]=c.toDataURL("image/jpeg",.7)}
function shot(){pickedFrame=false;helperOff=performance.now()+400;if(!D.actors.length){KIT.toast("Додай героя на сцену");return}if(D.frames.length>=60){KIT.toast("Максимум 60 кадрів");return}touch();
 const i=curFrame>=0&&curFrame<D.frames.length-1?curFrame+1:D.frames.length;celStep(i);D.frames.splice(i,0,frameState());THUMBS.splice(i,0,null);curFrame=i;
 if($("#onion").checked&&i>0)L.onionUsed=1;sfx("ding");flash();setTimeout(()=>{thumb(i);drawFilm()},60);save();chk();hud()}
/* у кожному новому кадрі герой із кадрів переходить на наступну фазу руху */
function celStep(i){const pf=D.frames[i-1];D.actors.forEach(a=>{const h=a.kind==="hero"&&heroOf(a.hero);if(!h||!h.cels||h.cels.length<2)return;const pc=pf&&pf.a[a.id]?pf.a[a.id].cel|0:-1;a.cel=(pc+1)%h.cels.length;liveEdit2(a)})}
function liveEdit2(a){const o=ACTORS.get(a.id);if(o)o.s.cel=a.cel|0}
/* 🎒 Кадри з рюкзака: смужка кадрів із Барвинки стає героєм, що рухається, і стільки ж кадрів на плівці */
async function framesFromSkr(rec){if(!window.SKR){KIT.toast("Рюкзак ще завантажується, спробуй за мить");return}
 const r=rec||await SKR.pick({kinds:["frames"],title:"🎒 Кадри з рюкзака"});if(!r)return;
 if((D.heroes||[]).length>=6){KIT.toast("Уже 6 власних героїв — перемалюй когось ✏️");return}
 const n=Math.max(1,r.n|0||1);if(D.frames.length+n>60){KIT.toast("На плівці вільних місць: "+(60-D.frames.length)+", а кадрів тут "+n+". Видали кілька кадрів 🗑");return}
 let cels;try{cels=await cutCels(r.blob,n)}catch(e){KIT.toast("Не вдалося відкрити кадри 😢");return}
 if(!cels){KIT.toast("Кадри порожні — оживи героя в Барвинці ще раз");return}
 touch();const nm=(r.name||"Мій герой").slice(0,16),id=D.nid++;D.heroes=D.heroes||[];D.heroes.push({id,name:nm,img:cels[n-1],cels,skr:r.id});L.heroMade=1;L.heroes=Math.max(L.heroes||0,D.heroes.length);
 addActor("hero",id);const a=D.actors[D.actors.length-1];
 if(mode!=="fr")setMode("fr");let at=curFrame>=0?curFrame+1:D.frames.length;
 for(let k=0;k<n;k++){a.cel=k;D.frames.splice(at+k,0,frameState());THUMBS.splice(at+k,0,null)}
 a.cel=n-1;curFrame=at+n-1;showFrame(curFrame,false);regenThumbs();save();chk();hud();sfx("ding");
 setTimeout(()=>{try{$("#screen").scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}},350);KIT.toast("🎞️ «"+nm+"» на плівці, кадрів: "+n+". Натисни ▶ Програти кадри!")}
/* смужку ділимо на кадри, спільна рамка для всіх (рух усередині кадру лишається), кожен — квадрат 224 px */
async function cutCels(blob,n){const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(blob)});
 const fw=Math.floor(im.naturalWidth/n),fh=im.naturalHeight,c=document.createElement("canvas");c.width=fw*n;c.height=fh;const x=c.getContext("2d");x.drawImage(im,0,0);URL.revokeObjectURL(im.src);
 const d=x.getImageData(0,0,c.width,fh).data;let x0=fw,y0=fh,x1=-1,y1=-1;
 for(let y=0;y<fh;y+=2)for(let xx=0;xx<c.width;xx+=2)if(d[(y*c.width+xx)*4+3]>20){const lx=xx%fw;if(lx<x0)x0=lx;if(lx>x1)x1=lx;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return null;x0=Math.max(0,x0-4);y0=Math.max(0,y0-4);x1=Math.min(fw-1,x1+4);y1=Math.min(fh-1,y1+4);
 const w=x1-x0+1,h=y1-y0+1,S=224,k=Math.min(S*.94/w,S*.94/h),dw=w*k,dh=h*k,out=[];
 for(let i=0;i<n;i++){const q=document.createElement("canvas");q.width=q.height=S;q.getContext("2d").drawImage(c,i*fw+x0,y0,w,h,(S-dw)/2,S-dh-2,dw,dh);
  let u=q.toDataURL("image/webp",.86);if(!u.startsWith("data:image/webp"))u=q.toDataURL("image/png");out.push(u)}
 return out}
function flash(){const s=$("#screen");s.animate([{filter:"brightness(2)"},{filter:"none"}],{duration:220})}
function showFrame(i,fromPlay){curFrame=i;const f=D.frames[i];if(!f)return;useBg(f.bg||D.bg,f.light||"day");if(fromPlay)PV=f.p||null;else{PV=null;if(f.p){D.props=D.props||{};D.props[f.bg||D.bg]=JSON.parse(JSON.stringify(f.p))}}if(f.cam&&(fromPlay||f.cam!==D.cam))useCam(f.cam,fromPlay);frCam(f,fromPlay);if(!fromPlay){D.bg=f.bg||D.bg;D.cam=f.cam||D.cam;if(f.light)D.light=f.light;else delete D.light;hud()}D.actors.forEach(a=>{const o=ACTORS.get(a.id),fs=f.a[a.id];if(!o)return;if(fs){Object.assign(o.s,frSt(a,fs));o.P.root.visible=true}else o.P.root.visible=false;
  if(!fromPlay&&fs){Object.assign(a,{x:fs.x,z:fs.z,rot:fs.rot,scale:fs.scale,pose:fs.y>0?"jump":fs.pose,y:fs.y,spinX:fs.spinX,cel:fs.cel|0,yaw:fs.yaw||0})}});if(!fromPlay){drawFilm();drawPoses();rotUI()}}
/* ручний ракурс кадру (cf): як учень покрутив камеру перед 📸, так вона й стоїть у цьому кадрі */
function frCam(f,cut){if(f.cf){camT.p.fromArray(f.cf.p);camT.l.fromArray(f.cf.l);if(cut){camera.position.copy(camT.p);camL.copy(camT.l)}else D.camFree=JSON.parse(JSON.stringify(f.cf))}
 else if(!cut&&D.camFree&&D.frames.some(x=>x.cf)){delete D.camFree;useCam(f.cam||D.cam)}}
function drawFilm(){const f=$("#film");if(!D.frames.length){f.innerHTML='<div class="empty">Тут з\'являться кадри. Постав героїв → 📸 Додати кадр → трохи посунь → ще кадр…</div>';return}
 f.innerHTML=D.frames.map((x,i)=>`<button data-f="${i}" class="${i===curFrame?"on":""}" aria-label="кадр ${i+1}">${THUMBS[i]?`<img src="${THUMBS[i]}" alt="">`:""}<b>${i+1}</b></button>`).join("");
 $$("#film [data-f]").forEach(x=>x.onclick=()=>{if(playing)return;pickedFrame=true;showFrame(+x.dataset.f,false)});const on=$("#film .on");if(on){/* лише плівку вбік, сторінку не смикаємо */const f=$("#film"),d=on.getBoundingClientRect(),c=f.getBoundingClientRect();if(d.left<c.left||d.right>c.right)f.scrollLeft+=d.left-c.left-8}$("#fpsV").textContent=D.fps}
async function regenThumbs(){helperOff=performance.now()+1e9;for(let i=0;i<D.frames.length;i++){if(THUMBS[i])continue;showFrame(i,true);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));thumb(i)}if(curFrame>=0&&D.frames[curFrame])showFrame(curFrame,true);else useBg(D.bg);PV=null;helperOff=0;drawFilm()}
function playFrames(loops){if(D.frames.length<2){KIT.toast("Потрібно хоча б 2 кадри");return 0}touch();ac();stopPlay(false);playing={kind:"fr",t0:performance.now(),loops:loops||2};musicStart();hint("▶ Кадри біжать зі швидкістю "+D.fps+" кадр/с");return D.frames.length/D.fps*(loops||2)}

/* перетягування на сцені */
const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);let drag=null;
function ndc(e){const r=out.getBoundingClientRect();return new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1)}
/* ---------- ручна камера: тягни по порожньому місцю — крутиш сцену, колесо чи два пальці — ближче/далі ---------- */
const PTR=new Map();let orb=null,pinch=0;
function camOrbit(dx,dy){const off=camT.p.clone().sub(camT.l),r=off.length();let az=Math.atan2(off.x,off.z),po=Math.acos(clamp(off.y/r,-1,1));az-=dx*.005;po=clamp(po-dy*.004,.12,1.52);camT.p.set(camT.l.x+r*Math.sin(po)*Math.sin(az),camT.l.y+r*Math.cos(po),camT.l.z+r*Math.sin(po)*Math.cos(az));camMoved()}
function camZoom(k){const off=camT.p.clone().sub(camT.l),r=clamp(off.length()*k,2.2,22);off.setLength(r);camT.p.copy(camT.l).add(off);camMoved()}
function camMoved(){D.camFree={p:camT.p.toArray(),l:camT.l.toArray()};if(!camRec&&!(playing&&playing.kind==="dir")){clearTimeout(camMoved.t);camMoved.t=setTimeout(save,400)}if(!L.camHand){L.camHand=1;hint("🖐 Ручна камера: тягни по сцені — крутиш, колесо миші чи два пальці — ближче/далі.")}}
out.addEventListener("wheel",e=>{if(!D||mode!=="dir"&&mode!=="fr")return;e.preventDefault();if(recording&&recording.cam==="still")return;camZoom(e.deltaY>0?1.1:1/1.1)},{passive:false});
out.addEventListener("pointerdown",e=>{PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});if(PTR.size===2){drag=null;orb=null;const[a,b]=[...PTR.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);return}},true);
out.addEventListener("pointermove",e=>{const q=PTR.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;
 if(PTR.size===2&&pinch){const[a,b]=[...PTR.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(d>0){camZoom(pinch/d);pinch=d}return}
 if(orb&&!drag)camOrbit(dx,dy)});
const ptrUp=e=>{PTR.delete(e.pointerId);if(PTR.size<2)pinch=0;if(!PTR.size){orb=null;if(out.style.cursor==="move")out.style.cursor=""}};
out.addEventListener("pointerup",ptrUp);out.addEventListener("pointercancel",ptrUp);
out.addEventListener("pointerdown",e=>{if(PTR.size>1)return;if(playing||recording){if(recording&&recording.cam==="still")return;orb={};out.setPointerCapture(e.pointerId);out.style.cursor="move";return}ray.setFromCamera(ndc(e),camera);let hit=-1,best=1e9;
 D.actors.forEach((a,i)=>{const o=ACTORS.get(a.id);if(!o)return;const h=ray.intersectObject(o.P.root,true).filter(x=>x.object!==o.P.shadow);if(h.length&&h[0].distance<best){best=h[0].distance;hit=i}});
 if(hit>=0){if(propSel>=0){propSel=-1;propUI()}sel=hit;drawActors();drawScript();drawPoses();drag={i:hit};out.setPointerCapture(e.pointerId);out.style.cursor="grabbing"}
 else{const pi=D.lockBg?-1:propPick(e);if(pi>=0){propGrab(pi,e);out.setPointerCapture(e.pointerId);out.style.cursor="grabbing"}else{orb={};out.setPointerCapture(e.pointerId);out.style.cursor="move"}}});
out.addEventListener("pointermove",e=>{if(!drag)return;if(drag.prop!=null){propMove(e);return}ray.setFromCamera(ndc(e),camera);const p=new THREE.Vector3();if(ray.ray.intersectPlane(plane,p)){const a=D.actors[drag.i];a.x=clamp(p.x,-BOUND.x,BOUND.x);a.z=clamp(p.z,-BOUND.z,BOUND.z);liveEdit();drag.moved=1}});
out.addEventListener("pointerup",()=>{if(drag&&drag.moved){touch();save()}drag=null;out.style.cursor=""});
/* ---------- 🌳 предмети фону: брати, тягнути, крутити, міняти розмір ---------- */
/* предметом фону стає окрема річ сцени: не земля, не небо, не плоска розмітка, не дрібна квітка */
function propScan(g){const R=[];g.updateMatrixWorld(true);const sz=new THREE.Vector3();g.children.forEach((c,i)=>{if(c.isPoints||c.isLight||c.userData.deco)return;const b=new THREE.Box3().setFromObject(c);if(b.isEmpty())return;b.getSize(sz);const hx=Math.max(sz.x,sz.z),hn=Math.min(sz.x,sz.z);
 if(hx>10||sz.y<.15||hn<.1||Math.max(sz.x,sz.y,sz.z)<.3)return;c.userData.pp={i,p:c.position.toArray(),r:c.rotation.y,s:c.scale.toArray(),sky:b.min.y>1.5};R.push(c)});return R.slice(0,20)}
const propBox=new THREE.Box3Helper(new THREE.Box3(),0xffd43b);propBox.visible=false;scene.add(propBox);
function propState(){return(PV||(D&&D.props||{})[shownBg])||{}}
function propsTick(){if(!PROPS.length||!D)return;if(FLAT){flatDraw();return}const st=propState();PROPS.forEach(c=>{const b=c.userData.pp,o=st[b.i];
 if(o){c.position.set(o.x,o.y,o.z);c.rotation.y=b.r+(o.r||0);const k=o.s||1;c.scale.set(b.s[0]*k*(o.m?-1:1),b.s[1]*k,b.s[2]*k);c.visible=!o.h;c.userData.ov=1}
 else if(c.userData.ov){c.position.fromArray(b.p);c.rotation.y=b.r;c.scale.fromArray(b.s);c.visible=true;c.userData.ov=0}})}
function propEnt(i){const c=PROPS[i],b=c.userData.pp;D.props=D.props||{};const m=D.props[shownBg]||(D.props[shownBg]={});if(c.flat)return m[b.i]||(m[b.i]={x:b.l.x,y:b.l.y,r:0,s:1,m:0,h:0});return m[b.i]||(m[b.i]={x:c.position.x,y:c.position.y,z:c.position.z,r:0,s:1,m:0,h:0})}
/* дотик: спершу сам предмет, а якщо не влучили — найближчий предмет у колі 34 px (дрібні предмети легше взяти пальцем) */
function propPick(e){if(!PROPS.length)return-1;if(FLAT)return flatPick(e);ray.setFromCamera(ndc(e),camera);let hit=-1,best=1e9;
 PROPS.forEach((c,i)=>{if(!c.visible)return;const h=ray.intersectObject(c,true);if(h.length&&h[0].distance<best){best=h[0].distance;hit=i}});if(hit>=0)return hit;
 const r=out.getBoundingClientRect(),v=new THREE.Vector3();best=34;PROPS.forEach((c,i)=>{if(!c.visible)return;new THREE.Box3().setFromObject(c).getCenter(v);v.project(camera);if(v.z>1)return;const d=Math.hypot((v.x+1)/2*r.width-(e.clientX-r.left),(1-v.y)/2*r.height-(e.clientY-r.top));if(d<best){best=d;hit=i}});return hit}
function propGrab(i,e){propSel=i;if(FLAT){const r=out.getBoundingClientRect(),o=propEnt(i);drag={prop:i,flat:1,ox:o.x-(e.clientX-r.left)/r.width,oy:o.y-(e.clientY-r.top)/r.height};propUI();if(!L.propHint){L.propHint=1;hint("🧩 Тягни наліпку фону. Під сценою: поворот, розмір, дзеркало, сховати.")}return}const c=PROPS[i],sky=c.userData.pp.sky,n=sky?camera.getWorldDirection(new THREE.Vector3()).setY(0).normalize():new THREE.Vector3(0,1,0);
 if(sky&&n.lengthSq()<.5)n.set(0,0,1);const pl=new THREE.Plane().setFromNormalAndCoplanarPoint(n,c.position);ray.setFromCamera(ndc(e),camera);const p0=new THREE.Vector3();const off=ray.ray.intersectPlane(pl,p0)?c.position.clone().sub(p0):new THREE.Vector3();
 drag={prop:i,pl,off};propUI();if(!L.propHint){L.propHint=1;hint("🌳 Тягни предмет фону. Під сценою: поворот, розмір, дзеркало, сховати.")}}
function propMove(e){if(drag.flat){const r=out.getBoundingClientRect(),o=propEnt(drag.prop);o.x=clamp((e.clientX-r.left)/r.width+drag.ox,0,1);o.y=clamp((e.clientY-r.top)/r.height+drag.oy,0,1);drag.moved=1;return}ray.setFromCamera(ndc(e),camera);const p=new THREE.Vector3();if(!ray.ray.intersectPlane(drag.pl,p))return;p.add(drag.off);const c=PROPS[drag.prop];if(!c)return;const o=propEnt(drag.prop);
 o.x=clamp(p.x,-16,16);o.z=clamp(p.z,-22,12);if(c.userData.pp.sky)o.y=clamp(p.y,.5,18);drag.moved=1;if(!L.propMoved){L.propMoved=1}}
/* 🧩 фон із шарами (Барвинка → рюкзак): малюнок і наліпки окремо; наліпки малюємо поверх фону в одне полотно-текстуру, їх можна тягнути */
function flatLd(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
function flatSetup(k){const B=BGS[k],F=FLAT={k,ims:[],base:null,c:document.createElement("canvas"),sig:"",tex:null};PROPS=B.layers.slice(0,12).map((l,i)=>({flat:1,visible:true,userData:{pp:{i,l}}}));
 Promise.all([flatLd(B.img),...PROPS.map(p=>flatLd(p.userData.pp.l.img))]).then(a=>{if(FLAT!==F||!a[0])return;F.base=a[0];F.ims=a.slice(1);const w=Math.min(1280,F.base.naturalWidth||1280);F.c.width=w;F.c.height=Math.max(1,Math.round(w*(F.base.naturalHeight||9)/(F.base.naturalWidth||16)));
  F.tex=new THREE.CanvasTexture(F.c);F.tex.colorSpace=THREE.SRGBColorSpace;flatDraw();if(shownBg===k){scene.background=F.tex;KR.setLight(scene,hemi,sun,rim,shownLt)}})}
function flatGeo(p,st){const l=p.userData.pp.l,o=st[p.userData.pp.i]||{},s=o.s||1;return{x:o.x??l.x,y:o.y??l.y,w:l.w*s,h:l.h*s,a:(l.r||0)-(o.r||0),fx:(l.f?-1:1)*(o.m?-1:1),h0:!!o.h}}
function flatDraw(){const F=FLAT;if(!F||!F.base||!F.tex)return;const st=propState(),sig=JSON.stringify(st);if(sig===F.sig)return;F.sig=sig;const c=F.c,x=c.getContext("2d"),cw=c.width,ch=c.height;x.drawImage(F.base,0,0,cw,ch);
 PROPS.forEach(p=>{const g=flatGeo(p,st),im=F.ims[p.userData.pp.i];p.visible=!g.h0;if(!im||g.h0)return;x.save();x.translate(g.x*cw,g.y*ch);x.rotate(g.a);x.scale(g.fx,1);x.drawImage(im,-g.w*cw/2,-g.h*ch/2,g.w*cw,g.h*ch);x.restore()});F.tex.needsUpdate=true}
/* дотик по наліпці: зверху вниз, з запасом 34 px навколо */
function flatPick(e){const F=FLAT;if(!F||!F.base)return-1;const r=out.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height,st=propState(),cw=F.c.width,ch=F.c.height,pad=34*cw/r.width;
 for(let i=PROPS.length-1;i>=0;i--){const g=flatGeo(PROPS[i],st);if(g.h0)continue;const dx=(u-g.x)*cw,dy=(v-g.y)*ch,c=Math.cos(-g.a),s=Math.sin(-g.a),lx=dx*c-dy*s,ly=dx*s+dy*c;if(Math.abs(lx)<=g.w*cw/2+pad&&Math.abs(ly)<=g.h*ch/2+pad)return i}return-1}
/* жовта рамка вибраної наліпки (не потрапляє в запис мультика) */
function flatSel(){if(!FLAT||propSel<0||!PROPS[propSel]||playing||(recording&&!recording.done)||performance.now()<=helperOff)return;const g=flatGeo(PROPS[propSel],propState());if(g.h0)return;
 octx.save();octx.translate(g.x*W,g.y*H);octx.rotate(g.a);octx.strokeStyle="#ffd43b";octx.lineWidth=4;octx.setLineDash([12,8]);octx.strokeRect(-g.w*W/2-6,-g.h*H/2-6,g.w*W+12,g.h*H+12);octx.restore()}
function propHidden(){const st=(D&&D.props||{})[shownBg]||{};return PROPS.filter(c=>(st[c.userData.pp.i]||{}).h).length}
function propUI(){const lb=$("#bLockBg");if(lb){lb.hidden=!PROPS.length;lb.textContent=D&&D.lockBg?"🔓 Відкріпити фон":"🔒 Закріпити фон";lb.setAttribute("aria-pressed",String(!!(D&&D.lockBg)))}
 const bar=$("#propBar");if(!bar)return;const nh=PROPS.length?propHidden():0;if(propSel<0||!PROPS[propSel]){bar.hidden=!nh;bar.innerHTML=nh?`<span class="note">🙈 Сховано предметів фону: ${nh}</span><button class="tb" id="pShow">👁 Показати всі</button>`:"";if(nh)$("#pShow").onclick=propShowAll;return}
 const o=((D.props||{})[shownBg]||{})[PROPS[propSel].userData.pp.i]||{r:0,s:1},deg=Math.round(((((o.r||0)*180/Math.PI)%360)+360)%360);
 bar.hidden=false;bar.innerHTML=`<b>${FLAT?"🧩 Наліпка фону":"🌳 Предмет фону"}</b><button class="tb" data-pr="rl" title="Повернути на 15°" aria-label="Повернути ліворуч">⟲</button><button class="tb" data-pr="rr" title="Повернути на 15°" aria-label="Повернути праворуч">⟳</button>
 <label title="Поворот на 360°">🔄 <input type="range" id="pRot" min="0" max="359" step="1" value="${deg}"> <b id="pRotV">${deg}°</b></label>
 <button class="tb" data-pr="sm" aria-label="Менше">➖</button><label title="Розмір">📏 <input type="range" id="pSize" min="30" max="250" step="5" value="${Math.round((o.s||1)*100)}"> <b id="pSizeV">${Math.round((o.s||1)*100)}%</b></label><button class="tb" data-pr="bg" aria-label="Більше">➕</button>
 <button class="tb" data-pr="mi" title="Дзеркально">↔️ Дзеркало</button><button class="tb" data-pr="hd">🙈 Сховати</button><button class="tb" data-pr="rs">↺ На місце</button>${nh?`<button class="tb" id="pShow">👁 Сховані: ${nh}</button>`:""}<button class="tb play" data-pr="ok">✓ Готово</button>`;
 bar.querySelectorAll("[data-pr]").forEach(x=>x.onclick=()=>propAct(x.dataset.pr));if(nh)$("#pShow").onclick=propShowAll;
 $("#pRot").oninput=e=>{const o=propEnt(propSel);o.r=+e.target.value*Math.PI/180;$("#pRotV").textContent=e.target.value+"°";touch();save()};
 $("#pSize").oninput=e=>{const o=propEnt(propSel);o.s=+e.target.value/100;$("#pSizeV").textContent=e.target.value+"%";touch();save()}}
function propAct(k){if(propSel<0||!PROPS[propSel])return;if(k==="ok"){propSel=-1;propUI();return}touch();
 if(k==="rs"){const m=(D.props||{})[shownBg];if(m)delete m[PROPS[propSel].userData.pp.i];save();propUI();KIT.toast("↺ Предмет на своєму місці");return}
 const o=propEnt(propSel);if(k==="rl")o.r=(o.r||0)+Math.PI/12;if(k==="rr")o.r=(o.r||0)-Math.PI/12;if(k==="sm")o.s=clamp((o.s||1)-.1,.3,2.5);if(k==="bg")o.s=clamp((o.s||1)+.1,.3,2.5);if(k==="mi")o.m=o.m?0:1;
 if(k==="hd"){o.h=1;propSel=-1;KIT.toast("🙈 Предмет сховано. Повернути — «👁 Показати всі» під сценою")}save();propUI()}
function propShowAll(){const m=(D.props||{})[shownBg];if(!m)return;touch();Object.values(m).forEach(o=>o.h=0);save();propUI();KIT.toast("👁 Усі предмети фону знову на сцені")}
$("#bLockBg").onclick=()=>{touch();D.lockBg=!D.lockBg;if(D.lockBg){propSel=-1}save();propUI();KIT.toast(D.lockBg?"🔒 Фон закріплено: дерева й хмари не зрушать випадково":"🔓 Предмети фону знову можна брати й тягнути")};


/* діалоги */
let dlgOff=null;function dlg(t,html,init,off){if(dlgOff){const f=dlgOff;dlgOff=null;f()}dlgOff=off||null;$("#dlgT").textContent=t;$("#dlgB").innerHTML=html;const d=$("#dlg");if(!d.open)d.showModal();if(init)init($("#dlgB"))}
function closeDlg(){const d=$("#dlg");if(d.open)d.close()}
$("#dlgX").onclick=closeDlg;$("#dlg").addEventListener("close",()=>{if(dlgOff){const f=dlgOff;dlgOff=null;f()}const v=$("#dlgB video");if(v)v.pause()});
function choose(title,M,cur,cb){dlg(title,`<div class="pick">${Object.entries(M).map(([k,v])=>`<button data-k="${k}" aria-pressed="${k===cur}"><i>${v.e}</i>${v.n}</button>`).join("")}</div>`,b=>b.querySelectorAll("[data-k]").forEach(x=>x.onclick=()=>{cb(x.dataset.k);closeDlg()}))}
function applyBg(k){touch();D.bg=k;L.bgs[k]=1;useBg(k);perFrame("bg",k,BGS[k].e+" "+BGS[k].n);hud();drawScenes();save();chk()}
$("#bBg").onclick=()=>{choose("Фон сцени",BGS,D.bg,applyBg);const p=$("#dlgB .pick");if(p){const b=document.createElement("button");b.innerHTML="<i>🎒</i>Свій фон з рюкзака";b.onclick=()=>{closeDlg();pickBg()};p.appendChild(b);
 const l=document.createElement("button"),q=KR.LIGHTS[D.light||"day"];l.id="bLight";l.innerHTML=`<i>${q.e}</i>Світло: ${q.n.toLowerCase()}`;l.style.borderColor="var(--accent,#4c6ef5)";l.onclick=()=>choose("Світло на сцені",KR.LIGHTS,D.light||"day",applyLight);p.appendChild(l)}};
function applyLight(k){touch();if(k==="day")delete D.light;else D.light=k;useBg(D.bg);const f=mode==="fr"&&pickedFrame&&D.frames[curFrame];if(f){if(D.light)f.light=D.light;else delete f.light}perFrame("light",k,KR.LIGHTS[k].e+" "+KR.LIGHTS[k].n);if(f&&k==="day")delete f.light;hud();save();setTimeout(closeDlg,0)}
/* фон з рюкзака: зменшуємо до 1024 px JPEG, щоб проєкт уміщався в пам'ять браузера */
function bgUsed(k){return D.bg===k||(D.scenes||[]).some(c=>c.bg===k)||(D.frames||[]).some(f=>f.bg===k)}
async function skrUrl(r,max,type){const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(r.blob)});
 const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement("canvas"),x=c.getContext("2d");
 if(type==="sq"){c.width=c.height=max;const k=Math.min(max/w,max/h)*.96;x.drawImage(im,(max-w*k)/2,max-h*k-4,w*k,h*k);return c.toDataURL("image/png")}
 const k=Math.min(1,max/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(im,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.8)}
async function pickBg(){if(!window.SKR){KIT.toast("Рюкзак ще завантажується, спробуй за мить");return}
 const r=await SKR.pick({kinds:["bg","poster"],title:"🎒 Свій фон або постер з рюкзака"});if(r)await bgFromRec(r)}
async function bgFromRec(r){D.myBgs=D.myBgs||[];
 let b=D.myBgs.find(x=>x.skr===r.id);
 if(!b){if(D.myBgs.length>=3){const old=D.myBgs.find(x=>!bgUsed("my"+x.id));if(!old){KIT.toast("У мультику вже 3 свої фони — заміни один у сценах");return}D.myBgs=D.myBgs.filter(x=>x!==old)}
  b={id:D.nid++,name:(r.name||"Мій фон").slice(0,20),skr:r.id,img:await skrUrl(Array.isArray(r.layers)&&r.layers.length&&r.base?{blob:await (await fetch(r.base)).blob()}:r,1024)};if(Array.isArray(r.layers)&&r.layers.length)b.layers=r.layers.slice(0,12).filter(l=>l&&typeof l.img==="string"&&l.img.startsWith("data:image/")).map(l=>({img:l.img,x:+l.x||.5,y:+l.y||.5,w:+l.w||.1,h:+l.h||.1,r:+l.r||0,f:l.f?1:0,name:String(l.name||"").slice(0,20)}));if(b.layers&&!b.layers.length)delete b.layers;D.myBgs.push(b);regMyBgs()}
 shownBg=null;applyBg("my"+b.id);KIT.toast(b.layers?"🖼️ Фон «"+b.name+"» на сцені! Наліпки з Барвинки можна тягнути":"🖼️ Фон «"+b.name+"» на сцені!")}
/* герой або предмет з рюкзака (намальований у Барвинці, Малювалці чи тут) */
async function pickHero(){if(!window.SKR){KIT.toast("Рюкзак ще завантажується, спробуй за мить");return}
 const r=await SKR.pick({kinds:["hero","item","frames"],title:"🎒 Герой, предмет чи кадри з рюкзака"});if(!r)return;await takeRec(r)}
/* 📥 будь-що з рюкзака на своє місце: меню 🎒 угорі, кнопка біля «Додати героя» і «Куди взяти» на сторінці рюкзака ведуть сюди */
async function takeRec(r){if(!r)return;stopPlay(false);
 if(r.kind==="film")return filmFromRec(r);if(r.kind==="frames")return framesFromSkr(r);if(r.kind==="bg"||r.kind==="poster")return bgFromRec(r);
 if(r.kind==="sound"){if(await sndFromRec(r))soundDlg(null,null,false);return}
 await heroFromRec(r);if(DK)dockSec("her",1)}
/* 🎬 мультик із рюкзака відкривається замість поточного (↶ Скасувати повертає) */
async function filmFromRec(r){let o;try{o=JSON.parse(await r.blob.text())}catch(e){}if(!o||!o.D||!Array.isArray(o.D.actors)){KIT.toast("Це не мультик з МультСтудії 😕");return}
   if(D&&(D.actors.length||(D.scenes||[]).length>1)&&!confirm("Відкрити «"+String(r.name||"мультик").slice(0,30)+"»? Поточний мультик заміниться (↶ Скасувати поверне його)."))return;
   stopPlay(false);hist();touch();D=Object.assign(freshD(),o.D);setup(o.mode==="fr"?"fr":"dir",1);save();chk();KIT.toast("🎬 «"+String(r.name||"Мультик").slice(0,24)+"» відкрито з рюкзака")}
/* Барвинка: малюємо героя там (зручніші пензлі, Простір 3D), а готовий повертається сюди через рюкзак */
let barvAt=0;
function openBarv(){barvAt=Date.now();const base=(location.pathname.match(/^\/Exzeek\/infohab\/[0-9a-f]{40}/)||[""])[0];
 const w=window.open(base+"/barvynka/?to=multstudiia","_blank");if(!w){location.href=base+"/barvynka/?to=multstudiia";return}
 KIT.toast("🖍️ Барвинка відкрилась у новій вкладці. Намалюй героя й натисни «🎒 У рюкзак» — він з'явиться тут.")}
(window.SKRQ=window.SKRQ||[]).push(S=>{if(!S.onNew)return;S.onNew(r=>{if(!r||r.from==="multstudiia"||(r.kind!=="hero"&&r.kind!=="item"))return;
 const nm=String(r.name||"Мій герой").slice(0,24);
 if(Date.now()-barvAt>3600e3||(D.heroes||[]).length>=6){KIT.toast("🎒 У рюкзаку новий герой «"+nm+"». Візьми його кнопкою «З рюкзака».");return}
 dlg("✨ Новий герой готовий!",`<p style="margin:0;font:700 16px var(--f-body)">«${esc(nm)}» щойно з'явився в рюкзаку. Поставити його на сцену?</p><div class="row" style="justify-content:center;margin-top:12px"><button class="tb play" id="nhYes">🎬 Так, на сцену</button><button class="tb" id="nhNo">Пізніше</button></div>`,b=>{
  b.querySelector("#nhNo").onclick=()=>closeDlg();b.querySelector("#nhYes").onclick=async()=>{closeDlg();const full=await S.get(r.id);if(full)heroFromRec(full)}})})});
async function heroFromRec(r){if(D.actors.length>=8){KIT.toast("На сцені вже 8 героїв. Прибери когось 🗑, і місце з'явиться");return}
 const was=(D.heroes||[]).find(h=>h.skr===r.id);const lk=r.look?JSON.parse(r.look):null;/* урок: перемальований герой замінює старого на сцені, а не стає другим */if(was&&UROK){touch();was.img=await skrUrl(r,384,"sq");was.name=(r.name||was.name).slice(0,24);if(lk)was.look=lk;setup(mode,1);if(!allA().some(a=>a.hero===was.id))addActor("hero",was.id);save();chk();return}if(was){touch();if(r.trophy)was.trof=r.trophy;if(lk&&JSON.stringify(was.look)!==r.look)was.look=lk;addActor("hero",was.id);save();chk();KIT.toast("✨ "+was.name+" на сцені!");return}
 if((D.heroes||[]).length>=6){KIT.toast("Уже 6 власних героїв — перемалюй когось ✏️");return}
 touch();const img=await skrUrl(r,384,"sq"),nm=(r.name||"Мій герой").slice(0,24);D.heroes=D.heroes||[];const id=D.nid++;D.heroes.push({id,name:nm,img,skr:r.id,...(r.trophy?{trof:r.trophy}:{}),...(lk?{look:lk}:{})});L.heroMade=1;L.heroes=Math.max(L.heroes||0,D.heroes.length);
 addActor("hero",id);save();chk();KIT.toast("✨ "+nm+" на сцені!")}
let pickedFrame=false;function perFrame(f,k,label){if(mode!=="fr"||!pickedFrame||curFrame<0||!D.frames[curFrame])return;D.frames[curFrame][f]=k;if(f==="cam")delete D.frames[curFrame].cf;const i=curFrame;setTimeout(()=>{thumb(i);drawFilm()},120);KIT.toast(label+" — у кадрі "+(i+1))}
$("#bCamRec").onclick=()=>{if(camRec){stopPlay(true);return}camRecStart()};$("#bCamDel").onclick=()=>{delete D.camPath;camUI();save();KIT.toast("Рух камери стерто")};
$("#bCam").onclick=()=>choose("Ракурс камери",CAMS,D.cam,k=>{touch();D.cam=k;L.cams[k]=1;delete D.camFree;useCam(k);perFrame("cam",k,CAMS[k].e+" "+CAMS[k].n);save();chk()});
$("#bMus").onclick=()=>choose("Музика для мультика",MUS,D.music,k=>{touch();D.music=k;hud();save();chk();if(k!=="none"){ac();musicStart();setTimeout(musicStop,3200)}});
function setMode(m){mode=m;stopPlay(false);$("#mDir").setAttribute("aria-pressed",m==="dir");$("#mFr").setAttribute("aria-pressed",m==="fr");$("#pDir").hidden=m!=="dir";$("#pFr").hidden=m!=="fr";
 if(m==="dir"){curFrame=-1;D.actors.forEach(a=>{const o=ACTORS.get(a.id);if(o)o.P.root.visible=true});hint("Обери героя й додавай блоки дій. ▶ Грати — подивитися мультик.")}
 else{if(D.frames.length){showFrame(Math.min(Math.max(curFrame,0),D.frames.length-1),false);regenThumbs()}else drawFilm();hint("Постав героїв → 📸 кадр → трохи посунь → ще кадр. Так знімають справжні мультики!")}hud();drawScenes();$("#tpD").hidden=m!=="dir";$("#tpF").hidden=m!=="fr";document.documentElement.classList.toggle("ms-f",m==="fr");cpadUI();dockMode()}
$("#mDir").onclick=()=>setMode("dir");$("#mFr").onclick=()=>setMode("fr");
$("#bPlay").onclick=()=>play();$("#bStop").onclick=()=>stopPlay(false);$("#bReset").onclick=()=>{stopPlay(false)};
$("#bShot").onclick=shot;if($("#bSkrF"))$("#bSkrF").onclick=()=>framesFromSkr();$("#bPlayF").onclick=()=>playFrames(2);$("#bStopF").onclick=()=>stopPlay(false);
$("#bDelF").onclick=()=>{if(curFrame<0||!D.frames.length)return;D.frames.splice(curFrame,1);THUMBS.splice(curFrame,1);L.delFrame=1;curFrame=Math.min(curFrame,D.frames.length-1);if(curFrame>=0)showFrame(curFrame,false);else drawFilm();save();chk();hud()};
$("#fps").oninput=e=>{D.fps=+e.target.value;$("#fpsV").textContent=D.fps;if(playing&&playing.kind==="fr")playing.t0=performance.now();save()};
$("#onion").onchange=()=>{if($("#onion").checked)L.onionUsed=1;save()};
/* ---------- гучність: музика окремо від голосу ---------- */
function VOL(){return D&&D.vol||{m:50,v:100}}
function applyVol(){if(!AC)return;musGain.gain.value=VOL().m/100;voGain.gain.value=VOL().v/100}
let volT=null;
$("#bVol").onclick=()=>{ac();const v=VOL();dlg("🎚 Гучність",`<label class="note vol">🎵 Музика <input type="range" id="vM" min="0" max="100" step="5" value="${v.m}"><b id="vMv">${v.m}%</b></label>
 <label class="note vol">🎙 Голос (твої записи й мікрофон) <input type="range" id="vV" min="0" max="100" step="5" value="${v.v}"><b id="vVv">${v.v}%</b></label>
 <p class="note" style="margin:0">Порада: коли герої говорять, музика має бути тихішою за голос — тоді слова добре чути.</p>`,b=>{
  const up=(k,id)=>{const el=$("#"+id);el.oninput=()=>{touch();if(!D.vol)D.vol={m:50,v:100};D.vol[k]=+el.value;$("#"+id+"v").textContent=el.value+"%";L.vol=1;applyVol();save();chk()}};up("m","vM");up("v","vV");
  $("#vM").onchange=()=>{if(D.music!=="none"&&!playing){musicStart();clearTimeout(volT);volT=setTimeout(()=>{if(!playing)musicStop()},2500)}};
  $("#vV").onchange=()=>{const sd=(D.sounds||[])[0];if(sd)playUser(sd.id)}})};
/* ---------- прозорість кальки ---------- */
function setOnion(v){GHOST.opacity=v/100;for(const[,o]of ACTORS)if(o.G)o.G.root.traverse(m=>{if(m.isMesh&&m!==o.G.shadow&&m.material!==GHOST&&m.material.transparent)m.material.opacity=v/100})}
$("#onOp").oninput=e=>{touch();D.onion=+e.target.value;$("#onOpV").textContent=D.onion+"%";setOnion(D.onion);L.onionOp=1;if(!$("#onion").checked){$("#onion").checked=true;L.onionUsed=1}save();chk()};
/* ---------- копія кадру ---------- */
function copyFrame(){if(curFrame<0||!D.frames[curFrame]){KIT.toast("Спершу вибери кадр на плівці");return}if(D.frames.length>=60){KIT.toast("Максимум 60 кадрів");return}touch();
 const i=curFrame+1;D.frames.splice(i,0,JSON.parse(JSON.stringify(D.frames[curFrame])));THUMBS.splice(i,0,THUMBS[curFrame]||null);L.copyFrame=1;pickedFrame=true;showFrame(i,false);sfx("ding");save();chk();hud();KIT.toast("📑 Кадр скопійовано — герой «затримається» на місці")}
$("#bCopyF").onclick=copyFrame;
/* ---------- скасувати / повернути (Ctrl+Z / Ctrl+Y) ---------- */
const UNDO=[],REDO=[];let histLast=null,histT=0,histMute=0;
function histSer(){scSync();return JSON.stringify(D,function(k,v){return(this===D&&(k==="heroes"||k==="sounds"))||k.slice(0,2)==="__"?undefined:v})}
function hist(){if(histMute||!D)return;const s=histSer();if(histLast===null||s===histLast){histLast=s;return}const now=Date.now(),ae=document.activeElement,typing=ae&&ae.tagName==="INPUT"&&/^(text|number|range)$/.test(ae.type);/* набір тексту й повзунки — один крок скасування */if(!typing||now-histT>700||!UNDO.length){UNDO.push(histLast);if(UNDO.length>40)UNDO.shift()}histT=now;REDO.length=0;histLast=s;undoBtns()}
function histGo(from,to){if(!D||!from.length||(recording&&!recording.done))return false;stopPlay(false);to.push(histSer());const s=from.pop(),C=JSON.parse(s);C.heroes=D.heroes;C.sounds=D.sounds;C.hero=null;const sl=sel,cf=curFrame;D=C;histMute=1;
 try{setup(mode,1);if(D.actors.length){sel=Math.min(sl,D.actors.length-1);drawActors();drawScript();drawPoses()}if(mode==="fr"&&D.frames.length&&cf>=0)showFrame(Math.min(cf,D.frames.length-1),false)}finally{histMute=0}
 histLast=histSer();histT=0;save();undoBtns();return true}
function undo(){if(histGo(UNDO,REDO)){L.undo=(L.undo||0)+1;KIT.toast("↶ Скасовано");chk()}else KIT.toast("Немає чого скасовувати")}
function redo(){if(histGo(REDO,UNDO))KIT.toast("↷ Повернуто")}
function undoBtns(){const u=$("#bUndo"),r=$("#bRedo");if(u)u.disabled=!UNDO.length;if(r)r.disabled=!REDO.length}
$("#bUndo").onclick=undo;$("#bRedo").onclick=redo;
/* 📄 чистий аркуш: порожня сцена; свої герої, фони й звуки лишаються в бібліотеці; ↶ повертає все назад */
$("#bNew").onclick=()=>{if(recording&&!recording.done){KIT.toast("Спершу зупини запис мультика");return}
 dlg("📄 Почати з чистого аркуша?",`<p style="margin:0 0 10px">Сцена стане порожньою: без героїв, програм, кадрів і сцен. Фон, камера й музика — як на початку.</p><p class="note" style="margin:0 0 14px">Твої намальовані герої, свої фони й записані звуки лишаться — їх можна знову додати. Передумаєш — натисни ↶ Скасувати.</p><div class="row" style="justify-content:flex-end;gap:8px"><button class="tb" id="newNo">Ні, залишити</button><button class="tb play" id="newYes">📄 Так, почати з чистого</button></div>`,b=>{
  b.querySelector("#newNo").onclick=closeDlg;
  b.querySelector("#newYes").onclick=()=>{closeDlg();cleanSheet(mode);sfx("ding");KIT.toast("📄 Чистий аркуш! Твої герої — у «🎨 Мій герой». Передумав — ↶ Скасувати");chk()}})};
function cleanSheet(m){stopPlay(false);touch();const keep={heroes:D.heroes||[],sounds:D.sounds||[],myBgs:D.myBgs||[],nid:D.nid,vol:D.vol};D=Object.assign(freshD(),keep);setup(m,1);save()}
/* з Барвинки «Зніми мультик із цих кадрів» (#kadry): одразу беремо найновіші кадри з рюкзака */
addEventListener("hashchange",()=>{if(location.hash==="#kadry"&&D){if(mode!=="fr")setMode("fr");kadryIn()}});
function kadryIn(){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
 (window.SKRQ=window.SKRQ||[]).push(async S=>{let a=[];try{a=await S.list({kind:"frames"})}catch(e){}
  if(!a.length){hint("У рюкзаку ще немає кадрів. Оживи героя в Барвинці й поклади кадри в рюкзак.");return}
  const r=await S.get(a[0].id);if(!r)return;const nm=esc(r.name||"Мій герой");
  if(!D.actors.length&&!D.frames.length){framesFromSkr(r);return}
  dlg("🎞️ Кадри «"+(r.name||"Мій герой")+"» готові",`${a[0].thumb?`<img src="${a[0].thumb}" alt="" style="display:block;max-width:100%;max-height:140px;margin:0 auto 10px;border-radius:12px;background:#f1f3f5">`:""}<p style="margin:0 0 12px">У МультСтудії вже є інший мультик. Що зробити з кадрами «${nm}»?</p><div class="row" style="flex-direction:column;align-items:stretch;gap:8px"><button class="tb play" id="kNew">📄 Новий мультик із цих кадрів</button><button class="tb" id="kAdd">➕ Додати в цей мультик</button>${a.length>1?'<button class="tb" id="kPick">🎒 Інші кадри з рюкзака</button>':""}</div><p class="note" style="margin:10px 0 0">Старий мультик можна повернути кнопкою ↶ Скасувати.</p>`,b=>{
   b.querySelector("#kNew").onclick=()=>{closeDlg();cleanSheet("fr");framesFromSkr(r)};
   b.querySelector("#kAdd").onclick=()=>{closeDlg();framesFromSkr(r)};
   const p=b.querySelector("#kPick");if(p)p.onclick=()=>{closeDlg();framesFromSkr()}})})}
document.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey||!D)return;const t=e.target;if(t&&(t.tagName==="TEXTAREA"||t.isContentEditable||t.tagName==="INPUT"&&t.type==="text"))return;if($("#dlg").open)return;
 const z=e.code==="KeyZ",y=e.code==="KeyY";if(!z&&!y)return;e.preventDefault();if(z&&!e.shiftKey)undo();else redo()});
/* ---------- кілька сцен (режисер) ---------- */
const SCMAX=6;
function scSync(){if(D&&D.scenes&&D.scenes[D.sc]){const c=D.scenes[D.sc];c.bg=D.bg;c.cam=D.cam;if(D.light)c.light=D.light;else delete c.light;c.actors=D.actors;c.frames=D.frames;c.props=D.props||{}}}
function scList(){scSync();return D.scenes&&D.scenes.length?D.scenes:[{bg:D.bg,cam:D.cam,actors:D.actors,frames:D.frames}]}
function scLink(){if(!D.scenes||!D.scenes.length){delete D.scenes;D.sc=0;return}D.sc=clamp(D.sc|0,0,D.scenes.length-1);const c=D.scenes[D.sc];if(!c.actors)c.actors=[];if(!c.frames)c.frames=[];if(!c.props)c.props={};D.actors=c.actors;D.frames=c.frames;D.props=c.props;D.bg=c.bg||D.bg;D.cam=c.cam||D.cam;if(c.light)D.light=c.light;else delete D.light}
function scGo(i,quiet){scSync();if(!D.scenes||!D.scenes[i]||(i===D.sc&&!quiet))return;D.sc=i;scLink();sel=0;curFrame=-1;THUMBS.length=0;syncActors();useBg(D.bg);useCam(D.cam,true);
 D.actors.forEach(a=>{const o=ACTORS.get(a.id);if(o){o.P.root.visible=true;Object.assign(o.s,stateOf(a))}});drawActors();drawScript();drawPoses();hud();drawScenes();if(!quiet){if(mode==="fr")setMode("fr");save()}}
function scAdd(){if(D.scenes&&D.scenes.length>=SCMAX){KIT.toast("Максимум "+SCMAX+" сцен в одному мультику");return}stopPlay(false);touch();
 if(!D.scenes||!D.scenes.length){D.scenes=[{bg:D.bg,cam:D.cam,...(D.light?{light:D.light}:{}),actors:D.actors,frames:D.frames,props:D.props||{}}];D.sc=0}scSync();
 const ns={bg:D.bg,cam:D.cam,...(D.light?{light:D.light}:{}),actors:D.actors.map(a=>Object.assign(JSON.parse(JSON.stringify(a)),{id:D.nid++,script:[]})),frames:[],props:JSON.parse(JSON.stringify(D.props||{}))};
 D.scenes.splice(D.sc+1,0,ns);scGo(D.sc+1);sfx("ding");chk();KIT.toast("🎬 Сцена "+(D.sc+1)+": ті самі герої, нова програма. Зміни фон чи ракурс!")}
function scDel(){if(!D.scenes||D.scenes.length<2)return;stopPlay(false);touch();const i=D.sc;D.scenes.splice(i,1);D.sc=-1;scGo(Math.min(i,D.scenes.length-1));chk();KIT.toast("🗑 Сцену прибрано. Передумав — ↶ Скасувати")}
function drawScenes(){const el=$("#scn");if(!el||!D)return;el.hidden=mode!=="dir";const S=D.scenes&&D.scenes.length?D.scenes:[{bg:D.bg}],cur=D.scenes&&D.scenes.length?D.sc:0;
 el.innerHTML='<span class="note">🎬 Сцени:</span>'+S.map((c,i)=>{const b=BGS[i===cur?D.bg:c.bg];return`<button class="tab" data-s="${i}" aria-pressed="${i===cur}" aria-label="сцена ${i+1}">${i+1} ${b?b.e:""}</button>`}).join("")+
  '<button class="tb" id="scAdd">＋ Сцена</button>'+(S.length>1?'<button class="tb" id="scDel">🗑 Сцену</button><button class="tb play" id="bPlayAll">▶ Усі сцени</button>':"");
 el.querySelectorAll("[data-s]").forEach(x=>x.onclick=()=>{stopPlay(false);scGo(+x.dataset.s)});$("#scAdd").onclick=scAdd;if($("#scDel"))$("#scDel").onclick=scDel;if($("#bPlayAll"))$("#bPlayAll").onclick=()=>play({all:1})}


/* малювання героя */
function drawHero(editId){const cols=["#1b1e28","#e03131","#f76707","#fab005","#40c057","#15aabf","#4c6ef5","#ae3ec9","#f783ac","#8d5524","#ffffff"];
 const ed=editId!=null?heroOf(editId):null;if(!ed&&(D.heroes||[]).length>=6){KIT.toast("Уже 6 власних героїв — перемалюй когось ✏️");return}
 dlg(ed?"✏️ Перемалюй героя":"🎨 Намалюй свого героя",`<p class="note" style="margin:0">Малюй пальцем або мишкою. Фон прозорий, а на сцені герой стане об'ємною фігурою: рухатиме головою, руками й ногами! Хочеш більше пензлів чи об'ємного героя? <button class="tb" id="toBarv" style="margin-top:4px">🖍️ Намалювати в Барвинці</button></p><label class="note">Ім'я героя <input type="text" id="hName" maxlength="16" value="${esc(ed?ed.name:"Мій герой "+((D.heroes||[]).length+1))}" style="font:800 15px var(--f-body);padding:6px 10px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)"></label><canvas id="drawCv" width="512" height="512"></canvas>
 <div class="cols">${cols.map((c,i)=>`<button data-c="${c}" style="background:${c}" aria-pressed="${i===0}" aria-label="колір"></button>`).join("")}</div>
 <div class="row" style="justify-content:center"><label>Пензлик <input type="range" id="bw" min="4" max="40" value="14"></label><button class="tb" id="er">🧽 Гумка</button><button class="tb" id="clr">🗑 Очистити</button><button class="tb play" id="ok">✨ Оживити в 3D</button></div>`,b=>{
  if($("#toBarv"))$("#toBarv").onclick=()=>{closeDlg();openBarv()};
  const c=$("#drawCv"),x=c.getContext("2d");let col=cols[0],er=false,last=null,drawn=0;x.lineCap=x.lineJoin="round";
  if(ed){const im=new Image();im.onload=()=>x.drawImage(im,0,0,512,512);im.src=ed.img}
  const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*512,(e.clientY-r.top)/r.height*512]};
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=pt(e);dot(last)};c.onpointermove=e=>{if(!last)return;const p=pt(e);x.globalCompositeOperation=er?"destination-out":"source-over";x.strokeStyle=col;x.lineWidth=+$("#bw").value;x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p;drawn++};c.onpointerup=c.onpointercancel=()=>last=null;
  function dot(p){x.globalCompositeOperation=er?"destination-out":"source-over";x.fillStyle=col;x.beginPath();x.arc(p[0],p[1],+$("#bw").value/2,0,TAU);x.fill();drawn++}
  b.querySelectorAll("[data-c]").forEach(y=>y.onclick=()=>{col=y.dataset.c;er=false;b.querySelectorAll("[data-c]").forEach(z=>z.setAttribute("aria-pressed",z===y))});
  $("#er").onclick=()=>{er=!er;$("#er").setAttribute("aria-pressed",er)};$("#clr").onclick=()=>x.clearRect(0,0,512,512);
  $("#ok").onclick=()=>{const d=x.getImageData(0,0,512,512).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>40)n++;if(n<300){KIT.toast("Намалюй трохи більше — герой ще зовсім маленький 🙂");return}
   touch();const s2=document.createElement("canvas");s2.width=s2.height=384;s2.getContext("2d").drawImage(c,0,0,384,384);const img=s2.toDataURL("image/png"),nm=($("#hName").value||"").trim().slice(0,16)||"Мій герой";L.heroMade=1;L.heroes=Math.max(L.heroes||0,(D.heroes||[]).length+(ed?0:1));
   if(ed){ed.img=img;ed.name=nm;delete ed.skr;if(ed.look){delete ed.look;delete LK[ed.id];reHero(ed.id)}paintHero(heroTex(ed.id),img);if(ed.cels){delete ed.cels;D.actors.forEach(a=>{const o=a.hero===ed.id&&ACTORS.get(a.id);if(o)[o.P,o.G].forEach(P=>{P.cels=null;if(P.plane)P.plane.material.map=heroTex(ed.id)})})}closeDlg();drawActors();save();chk();KIT.toast("✨ Героя перемальовано!");return}
   D.heroes=D.heroes||[];const id=D.nid++;D.heroes.push({id,name:nm,img});addActor("hero",id);closeDlg();save();chk();KIT.toast("✨ "+nm+" ожив і чекає в 🎒 рюкзаку!");
   if(window.SKR)SKR.put({kind:"hero",name:nm,from:"multstudiia",img}).then(sid=>{const h=heroOf(id);if(h&&h.id===id){h.skr=sid;save()}}).catch(()=>{})}})}
$("#bHero").onclick=()=>drawHero();if($("#bSkr"))$("#bSkr").onclick=()=>pickHero();if($("#bSnd"))$("#bSnd").onclick=()=>soundDlg(null,null,false);

/* ---------- запис відео ---------- */
function recMime(){const c=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];return c.find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||""}
$("#bRec").onclick=()=>{if(recBusy){KIT.toast("Мультик уже знімається, зачекай кінця 🎬");return}if(!window.MediaRecorder||!out.captureStream){KIT.toast("Цей браузер не вміє записувати відео. Спробуй Chrome або Edge.");return}
 const can=mode==="dir"?scList().some(sc=>(sc.actors||[]).some(a=>a.script&&a.script.length)):D.frames.length>=2;if(!can){KIT.toast(mode==="dir"?"Спершу склади героям програму з блоків":"Спершу зніми хоча б 2 кадри");return}
 let who="";try{who=(JSON.parse(localStorage.getItem("live")||"null")||{}).name||""}catch(e){}
 dlg("⏺ Зняти мультик",`<label class="note">Назва мультика<input type="text" id="rT" maxlength="40" value="${esc(D.title||"")}" placeholder="Напр. Пригоди котика в космосі"></label>
 <label class="note">Режисер (ім'я)<input type="text" id="rA" maxlength="30" value="${esc(who)}" placeholder="Напр. Софія"></label>
 <label class="row"><input type="checkbox" id="rMic"> 🎙 Озвучити своїм голосом (мікрофон)</label>
 ${mode==="dir"?`<fieldset class="rcam"><legend>🎥 Камера під час зйомки</legend>${D.camPath?'<label><input type="radio" name="rCam" value="path" checked> 🔁 Повторить записаний рух</label>':""}<label><input type="radio" name="rCam" value="live"${D.camPath?"":" checked"}> 🖐 Кручу сам: тягну по сцені або тисну стрілки</label><label><input type="radio" name="rCam" value="still"> 📌 Стоїть на місці</label></fieldset>`:'<p class="note" style="margin:0">🎥 Камера стоятиме так, як у кожному кадрі.</p>'}
 <p class="note" style="margin:0">Буде: титри з назвою → ${mode==="dir"?"мультик за програмою героїв"+(scList().length>1?" ("+scList().length+" сцен)":""):"твої кадри ("+D.frames.length+" шт., "+D.fps+" кадр/с)"} → «Кінець». Музика: ${MUS[D.music].e} ${MUS[D.music].n}.</p>
 <button class="tb rec" id="rGo" style="align-self:flex-start">🎬 Мотор!</button>`,b=>{$("#rGo").onclick=async()=>{D.title=$("#rT").value.trim();const au=$("#rA").value.trim(),mic=$("#rMic").checked,rc=b.querySelector("[name=rCam]:checked"),cam=rc?rc.value:"path";closeDlg();save();await record(au,mic,cam)}})};
/* одна зйомка за раз: друга, запущена поверх першої, ламала обидві (Issue #8: setting 'done') */
let recBusy=false,recMic=null,THB="";const UROK=parent!==window&&new URLSearchParams(location.search).get("urok")==="1";
async function record(author,useMic,cam){if(recBusy)return;recBusy=true;try{await record1(author,useMic,cam)}catch(e){
  stopPlay(false);musicStop();overlay=null;recording=null;try{master.disconnect(recDest)}catch(_){}const c=$("#cd");if(c)c.remove();if(recMic)recMic.getTracks().forEach(t=>t.stop());hud();cpadUI();KIT.toast("Зйомка перервалася 😕 Спробуй зняти ще раз",4200);console.warn("record:",e)}finally{recBusy=false}}
async function record1(author,useMic,cam){touch();ac();stopPlay(false);const cam0={p:camT.p.toArray(),l:camT.l.toArray(),sc:D.sc|0,free:D.camFree};let micS=null,micNode=null;recMic=null;
 if(useMic){try{micS=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){KIT.toast("Мікрофон не дозволено — запишемо без голосу")}}
 recMic=micS;recDest=AC.createMediaStreamDestination();master.connect(recDest);if(micS){micNode=AC.createMediaStreamSource(micS);const g=AC.createGain();g.gain.value=1.4*VOL().v/100;micNode.connect(g).connect(recDest);musGain.gain.value=VOL().m/100*.5}
 const vs=out.captureStream(30),ms=new MediaStream([...vs.getVideoTracks(),...recDest.stream.getAudioTracks()]),mime=recMime();
 const mr=new MediaRecorder(ms,mime?{mimeType:mime,videoBitsPerSecond:5e6}:{videoBitsPerSecond:5e6}),chunks=[];mr.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 recording={author,done:false,cam:cam||"path"};hud();cpadUI();try{if(document.documentElement.classList.contains("ms-dock"))$(".k-main").scrollTop=0}catch(e){}
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 /* відлік */
 for(const n of["3","2","1"]){$("#screen").insertAdjacentHTML("beforeend",`<div class="big" id="cd">${n}</div>`);sfx("beep");await wait(650);$("#cd").remove()}
 mr.start(250);const t0=performance.now();overlay=()=>{const e=(performance.now()-t0)/1000;card("title",e<1.9?1:clamp(1-(e-1.9)/.5,0,1))};sfx("tada");musicStart();await wait(2400);overlay=null;
 THB="";if(UROK)setTimeout(()=>{try{const c=document.createElement("canvas");c.width=320;c.height=180;c.getContext("2d").drawImage(out,0,0,320,180);THB=c.toDataURL("image/jpeg",.8)}catch(e){}},1500);
 let dur=mode==="dir"?play({all:1}):playFrames(D.frames.length/D.fps<4?3:2);if(mode==="dir"&&cam==="live")hint("🎥 Крути камеру: тягни по сцені або тисни стрілки");
 await new Promise(r=>{const iv=setInterval(()=>{if(!playing){clearInterval(iv);r()}},100)});
 musicStart();const t1=performance.now();overlay=()=>{const e=(performance.now()-t1)/1000;card("end",clamp(e/.5,0,1))};await wait(2600);
 mr.stop();await new Promise(r=>mr.onstop=r);musicStop();overlay=null;recording.done=true;cpadUI();
 /* камера вертається туди, звідки почали, щоб наступний дубль був таким самим */
 if(mode==="dir"){if(cam0.free)D.camFree=cam0.free;else delete D.camFree;if((D.sc|0)===cam0.sc){camT.p.fromArray(cam0.p);camT.l.fromArray(cam0.l)}}
 try{master.disconnect(recDest)}catch(e){}if(micS)micS.getTracks().forEach(t=>t.stop());musGain.gain.value=VOL().m/100;
 const type=(mime||"video/webm").split(";")[0],ext=type.includes("mp4")?"mp4":"webm",blob=new Blob(chunks,{type}),url=URL.createObjectURL(blob),len=(performance.now()-t0)/1000;
 L.recorded++;L.recMeta={len,title:D.title,author,mic:!!micS,music:D.music,mode,scenes:mode==="dir"?scList().length:1,actors:D.actors.length,frames:D.frames.length,fps:D.fps,t:Date.now()};save();chk();recording=null;hud();
 /* урок «Герой за одне заняття»: відео й кадр переходять на сторінку уроку */
 if(UROK)try{const c=document.createElement("canvas");c.width=320;c.height=180;c.getContext("2d").drawImage(out,0,0,320,180);parent.postMessage({type:"ms-film",blob,ext,len,title:D.title,thumb:THB||c.toDataURL("image/jpeg",.8)},location.origin)}catch(e){console.warn(e)}
 const fn=("мультик "+(D.title||"")).trim().replace(/[^\p{L}\p{N} _-]+/gu,"").replace(/\s+/g,"_")+"."+ext;
 dlg("🍿 Прем'єра!",`<video src="${url}" controls autoplay playsinline></video><div class="row"><a class="tb play" id="dl" href="${url}" download="${fn}">⬇ Зберегти відео</a><button class="tb" id="sh">📤 Поділитися</button></div>
 <p class="note" style="margin:0">Збережи відео й покажи вдома! Файл ${ext.toUpperCase()}, ${Math.round(len)} с. ${ext==="webm"?"Якщо телефон не відкриває .webm — надішли через Telegram або Viber, вони конвертують.":""}</p><p class="note" style="margin:0">👨‍👩‍👧 TikTok, Instagram і Facebook — лише з 13 років. Якщо тобі менше, попроси батьків або вчителя поділитися. У кінці мультику вже є напис urokinfo.com.ua.</p>`,b=>{
  /* 📤 вікно «Поділитися» рюкзака: меню телефона, завантаження, текст із посиланням і соцмережі urokinfo */
  $("#sh").onclick=()=>{if(!window.SKR){KIT.toast("Зачекай секунду і спробуй ще раз");return}closeDlg();SKR.shareDialog({blob,name:D.title||"Мій мультик",env:"multstudiia",url:location.origin+"/seredovyshcha/multstudiia/"})}});
 sfx("tada");try{window.confetti&&confetti()}catch(e){}}

/* ---------- набори завдань ---------- */
const runs=()=>L.runs||[];
const R=(f)=>runs().some(f);
const sub=(arr,seq)=>{let i=0;for(const x of arr){if(x===seq[i])i++;if(i===seq.length)return true}return false};
const hasKind=k=>D.actors.some(a=>a.kind===k);
const sameXZ=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)<.35;
const SCN=()=>scList();
const allA=()=>SCN().flatMap(c=>c.actors||[]);
const saysOf=a=>(a.script||[]).filter(b=>b.a==="say");
const voiced=()=>allA().flatMap(a=>saysOf(a).filter(b=>b.v&&sndOf(b.v)).map(b=>({a,fx:sndOf(b.v).fx||"none"})));
function turns(r){/* репліки по черзі: чи не накладаються в часі */const iv=[];r.actors.forEach(a=>runPlan(a).plan.forEach(x=>{if(x.b.a==="say")iv.push([x.t0,x.t0+x.d,a.id])}));iv.sort((x,y)=>x[0]-y[0]);let end=-1,ok=true;iv.forEach(x=>{if(x[0]<end-.05)ok=false;end=Math.max(end,x[1])});return{n:iv.length,sp:new Set(iv.map(x=>x[2])).size,ok}}
const SETS={
 m2:{name:"Мій перший мультик",cls:2,lvl:1,norm:15,story:"Ти — режисер! Збери сцену, додай героїв і скажи кожному, що робити. Програма — це черга команд для героя.",tasks:[
  {t:"Обери фон <b>🌳 Галявина</b> (кнопка 🌄 Фон).",ok:()=>D.bg==="meadow"},
  {t:"Додай на сцену <b>🐱 Котика</b> (＋ Додати героя).",ok:()=>hasKind("cat")},
  {t:"Склади котикові програму: <b>Іти 2 кроки</b>, потім <b>Стрибнути</b>. Натисни <b>▶ Грати</b>.",hint:"Блок «Іти» має віконце для кількості кроків.",ok:()=>R(r=>r.actors.some(a=>a.kind==="cat"&&sub(a.steps,["walk","walk","jump"])))},
  {t:"Додай другого героя й навчи його <b>👋 Помахати</b>.",ok:()=>R(r=>r.actors.length>=2&&r.actors.some(a=>a.kind!=="cat"&&a.steps.includes("wave")))},
  {t:"Нехай котик <b>💬 скаже</b> щось своє (не «Привіт!»).",ok:()=>R(r=>r.actors.some(a=>a.kind==="cat"&&a.script.some(b=>b.a==="say"&&(b.t||"").trim().length>=2&&b.t.trim()!=="Привіт!")))},
  {bit:{say:"Герой виконує всі команди одночасно, а не по черзі.",ok:false,why:"Команди одного героя виконуються по черзі — одна за одною. Тому порядок блоків дуже важливий!"},t:"Зміни <b>порядок</b>: нехай котик спершу стрибне, а потім іде. Подивись, що змінилося.",ok:()=>R(r=>r.actors.some(a=>a.kind==="cat"&&sub(a.steps,["jump","walk"])))},
  {t:"<b>⏺ Зніми мультик</b> з назвою й збережи відео — покажи вдома! 🍿",ok:()=>L.recorded>=1&&!!(L.recMeta&&L.recMeta.title)}]},
 m3:{name:"Алгоритми для героїв",cls:3,lvl:2,norm:18,story:"Робот Біт вчиться ходити по колу, а друзі танцюють і розмовляють. Склади алгоритми з повторенням і подбай, щоб усе відбувалося вчасно.",tasks:[
  {t:"Додай <b>🤖 Робота Біта</b> й обери будь-який фон, крім «Сцени».",ok:()=>hasKind("robot")&&D.bg!=="stage"},
  {t:"Біт обходить <b>квадрат</b> і повертається на старт: <b>Іти + Праворуч</b> і блок <b>🔁 Повторити</b>.",hint:"🔁 Повторити 2 попередні блоки × 4",ok:()=>R(r=>r.actors.some(a=>a.kind==="robot"&&a.script.some(b=>b.a==="repeat")&&a.steps.filter(s=>s==="walk").length>=4&&sameXZ(a.end,a)&&a.steps.filter(s=>s==="right"||s==="left").length>=4))},
  {t:"Додай ще героя: нехай він <b>танцює</b>, поки Біт ходить (одночасно).",ok:()=>R(r=>r.actors.length>=2&&r.actors.some(a=>a.kind==="robot"&&a.steps.includes("walk"))&&r.actors.some(a=>a.kind!=="robot"&&a.steps.includes("dance")))},
  {t:"Діалог: другий герой <b>⏳ чекає</b>, а потім <b>💬 відповідає</b> Біту, який щось сказав першим.",ok:()=>R(r=>{const b=r.actors.find(a=>a.kind==="robot"),o=r.actors.find(a=>a.kind!=="robot"&&a.steps.includes("say"));return b&&o&&b.steps.includes("say")&&o.script.findIndex(x=>x.a==="wait")>-1&&o.script.findIndex(x=>x.a==="wait")<o.script.findIndex(x=>x.a==="say")})},
  {t:"Додай героєві <b>🔔 Звук</b> і зміни <b>швидкість</b> мультика повзунком 🐢/🐇.",ok:()=>R(r=>r.actors.some(a=>a.steps.includes("sound")))&&Object.keys(L.spd).some(s=>s!=="1")},
  {bit:{say:"Щоб Біт пройшов 10 кроків, треба поставити 10 однакових блоків — інакше ніяк.",ok:false,why:"Для цього є повторення: один блок «Повторити ×10» замість десяти однакових. Програма коротша й зрозуміліша."},t:"Обери ракурс <b>🎥 Камери</b> (не «Загальний план»).",ok:()=>D.cam!=="wide"},
  {t:"<b>⏺ Зніми мультик</b> з назвою й музикою.",ok:()=>L.recorded>=1&&L.recMeta&&!!L.recMeta.title&&L.recMeta.music!=="none"}]},
 m4:{name:"Кадр за кадром",cls:4,lvl:2,norm:18,story:"Справжні мультики складаються з кадрів: герой щоразу трохи зсувається, а потім кадри швидко змінюються — і нам здається, що він рухається. Спробуй сам!",tasks:[
  {t:"Перейди в режим <b>🎞 Кадр за кадром</b> і додай <b>⚽ М'ячик</b>.",ok:()=>hasKind("ball")&&mode==="fr"},
  {t:"Зніми <b>щонайменше 6 кадрів</b>, у яких м'ячик котиться <b>зліва направо</b>.",hint:"Після кожного кадру натискай ➡️ один раз.",ok:()=>{const b=D.actors.find(a=>a.kind==="ball");if(!b)return false;const xs=D.frames.map(f=>f.a[b.id]&&f.a[b.id].x).filter(v=>v!=null);let up=1;for(let i=0;i<xs.length;i++)if(xs[i]>xs[i-1]+.01)up++;return xs.length>=6&&xs[xs.length-1]-xs[0]>=2&&up>=6}},
  {t:"Увімкни <b>🧅 Кальку</b> — вона показує попередній кадр прозорим.",ok:()=>!!L.onionUsed},
  {t:"Програй кадри на <b>2 кадри/с</b>, а потім на <b>12 кадрів/с</b>. Порівняй!",ok:()=>{const f=L.framesPlayed||[];return f.some(x=>x.fps<=3)&&f.some(x=>x.fps>=12)}},
  {bit:{say:"Що менше кадрів за секунду, то плавніший мультик.",ok:false,why:"Навпаки! Що більше кадрів за секунду, то плавніший рух. У кіно — 24 кадри за секунду."},t:"Додай <b>другого героя</b>, який у кадрах змінює <b>позу</b> (наприклад, махає).",ok:()=>{const o=D.actors.find(a=>a.kind!=="ball");if(!o)return false;const ps=new Set(D.frames.map(f=>f.a[o.id]&&f.a[o.id].pose).filter(Boolean));return ps.size>=2}},
  {t:"<b>Видали</b> зайвий кадр (🗑) — монтажер так прибирає помилки.",ok:()=>!!L.delFrame},
  {t:"Зніми мультик ⏺ з <b>10+ кадрів</b> і збережи відео.",ok:()=>L.recorded>=1&&L.recMeta&&L.recMeta.mode==="fr"&&L.recMeta.frames>=10}]},
 m5:{name:"Мій герой оживає",cls:5,lvl:3,norm:22,story:"Створи власного персонажа й зніми про нього короткий мультфільм з діалогом, повторенням і музикою. Це вже справжній проєкт аніматора!",tasks:[
  {t:"Намалюй <b>свого героя</b> (🎨 Мій герой) і оживи його в 3D.",ok:()=>!!L.heroMade&&hasKind("hero")},
  {t:"Додай ще <b>двох героїв</b> і обери фон для своєї історії.",ok:()=>D.actors.length>=3&&D.bg!=="stage"},
  {t:"Твій герой виконує <b>щонайменше 5 різних дій</b>.",ok:()=>R(r=>r.actors.some(a=>a.kind==="hero"&&new Set(a.steps).size>=5))},
  {t:"<b>Діалог</b>: щонайменше 3 репліки двох героїв по черзі (використай ⏳ Чекати).",ok:()=>R(r=>{let says=0,sp=0;r.actors.forEach(a=>{const n=a.steps.filter(s=>s==="say").length;says+=n;if(n)sp++});return says>=3&&sp>=2&&r.actors.some(a=>a.steps.includes("wait"))})},
  {t:"Використай <b>🔁 Повторити</b> хоча б раз.",ok:()=>R(r=>r.actors.some(a=>a.script.some(b=>b.a==="repeat")))},
  {t:"Обери <b>музику</b> й <b>ракурс камери</b> під настрій історії.",ok:()=>D.music!=="fun"&&D.cam!=="wide"},
  {bit:{say:"Якщо мультик знято в школі, його можна викладати в інтернет з будь-якою музикою.",ok:false,why:"Чужа музика захищена авторським правом. Тут музика створена самою програмою, тож мультик можна сміливо показувати."},t:"<b>⏺ Зніми мультик</b> тривалістю <b>понад 12 секунд</b> з назвою та ім'ям режисера.",ok:()=>L.recorded>=1&&L.recMeta&&L.recMeta.len>=12&&!!L.recMeta.title&&!!L.recMeta.author}]},
 s5:{name:"Правила безпеки",cls:5,lvl:3,norm:20,story:"Зніми короткий соціальний ролик-пам'ятку для молодших учнів: одна сцена показує небезпеку, друга — як правильно. Обери одне правило: дорога, вогонь, тонкий лід чи паролі в інтернеті.",tasks:[
  {t:"Фон <b>🏙️ Місто</b> і щонайменше <b>два герої</b>: один порушує правило, інший підказує.",ok:()=>SCN().some(c=>c.bg==="city"&&(c.actors||[]).length>=2)},
  {t:"Сцена «Небезпека»: один герой <b>іде</b>, а інший застерігає його реплікою зі словом <b>«Стій»</b>, <b>«Обережно»</b> чи <b>«Увага»</b>. Натисни ▶ Грати.",hint:"Блок 💬 Сказати — впиши свій текст у віконце.",ok:()=>R(r=>r.actors.some(a=>a.steps.includes("walk"))&&r.actors.some(a=>a.script.some(b=>b.a==="say"&&/(стій|стоп|обережн|увага|зачекай)/i.test(b.t||""))))},
  {t:"Додай <b>другу сцену</b> (＋ Сцена) — «Як правильно». Зміни в ній <b>фон</b> або <b>ракурс камери</b>.",ok:()=>{const S=SCN();return S.length>=2&&S.some((c,i)=>i>0&&(c.bg!==S[0].bg||c.cam!==S[0].cam))}},
  {t:"У другій сцені герой <b>називає правило</b> фразою з 4+ слів: «треба…», «не можна…», «завжди…» чи «ніколи…».",ok:()=>SCN().slice(1).some(c=>(c.actors||[]).some(a=>saysOf(a).some(b=>/(треба|не можна|завжди|ніколи|потрібно|слід)/i.test(b.t||"")&&(b.t||"").trim().split(/\s+/).length>=4)))},
  {t:"<b>Озвуч</b> правило своїм голосом: кнопка 🎙 у блоці «Сказати».",ok:()=>voiced().length>=1},
  {bit:{say:"У соціальному ролику краще одне правило, показане коротко й чітко.",ok:true,why:"Так. Глядач запам'ятовує одну зрозумілу думку, а десять правил в одному ролику забудуться одразу."},t:"Натисни <b>▶ Усі сцени</b> — переглянь ролик від початку до кінця.",ok:()=>(L.allPlayed||0)>=1},
  {t:"<b>⏺ Зніми ролик</b> з назвою: у ньому мають бути <b>обидві сцени</b>.",ok:()=>L.recorded>=1&&!!L.recMeta&&L.recMeta.scenes>=2&&!!L.recMeta.title}]},
 e6:{name:"Реклама екопроєкту",cls:6,lvl:3,norm:20,story:"Ваш клас запускає екопроєкт: збір батарейок, сортування сміття чи висадку дерев. Зніми рекламний ролик за схемою «проблема → рішення → заклик», щоб до проєкту долучилися інші.",tasks:[
  {t:"Сплануй ролик із <b>трьох сцен</b>: «Проблема», «Рішення», «Заклик» (＋ Сцена).",ok:()=>SCN().length>=3},
  {t:"Кожна сцена відрізняється від попередньої <b>фоном</b> або <b>ракурсом камери</b>.",ok:()=>{const S=SCN();return S.length>=3&&S.every((c,i)=>!i||c.bg!==S[i-1].bg||c.cam!==S[i-1].cam)}},
  {t:"<b>Гасло</b>: герой каже фразу про довкілля — сортування, батарейки, пластик, дерева чи переробку.",ok:()=>allA().some(a=>saysOf(a).some(b=>/(сорт|батарей|сміт|еко|природ|пластик|дерев|переробк|довкілл|планет)/i.test(b.t||"")))},
  {t:"<b>Заклик до дії</b> в останній сцені: «Приєднуйся», «Приходь», «Долучайся» чи «Принось».",ok:()=>{const S=SCN();return S.length>=2&&(S[S.length-1].actors||[]).some(a=>saysOf(a).some(b=>/(приєдн|приход|долуч|принос|допоможи|разом)/i.test(b.t||"")))}},
  {t:"Герой <b>махає 3 рази</b> завдяки блоку <b>🔁 Повторити</b> — рух привертає увагу.",hint:"👋 Помахати, потім 🔁 Повторити 1 попер. блок × 3",ok:()=>allA().some(a=>(a.script||[]).some(b=>b.a==="repeat")&&steps(a.script||[]).filter(b=>b.a==="wave").length>=3)},
  {bit:{say:"Рекламний ролик має бути довгим, щоб глядач точно все запам'ятав.",ok:false,why:"Навпаки: реклама коротка — 15–30 секунд. Глядач запам'ятовує одне гасло й один заклик, а довгий ролик просто перемикає."},t:"У <b>🎚 Гучності</b> зроби музику <b>не гучнішою за 40 %</b>, а голос — <b>від 70 %</b>.",ok:()=>D.music!=="none"&&VOL().m<=40&&VOL().v>=70},
  {t:"<b>⏺ Зніми рекламу</b> з назвою: усі 3 сцени, тривалість <b>15–45 секунд</b>.",ok:()=>!!L.recMeta&&L.recMeta.scenes>=3&&L.recMeta.len>=15&&L.recMeta.len<=45&&!!L.recMeta.title}]},
 m7:{name:"Анімований ролик для сайту",cls:7,lvl:3,norm:20,story:"Шкільному сайту потрібен короткий анімований ролик-анонс. Сплануй сюжет, зніми, озвуч і збережи відеофайл у форматі для інтернету.",tasks:[
  {t:"Сцена: <b>фон</b>, щонайменше <b>3 герої</b> і власний <b>намальований</b> персонаж-талісман.",ok:()=>D.bg!=="stage"&&D.actors.length>=3&&hasKind("hero")},
  {t:"Сюжет на <b>12+ дій</b> загалом: зав'язка, подія, фінал.",ok:()=>R(r=>r.actors.reduce((s,a)=>s+a.steps.length,0)>=12)},
  {t:"Заклик до дії: герой <b>каже</b> фразу з назвою гуртка/події чи сайту.",ok:()=>R(r=>r.actors.some(a=>a.script.some(b=>b.a==="say"&&/(гурт|сайт|приход|запрош|урок|школ|клуб)/i.test(b.t||""))))},
  {t:"Принаймні дві <b>зміни ракурсу</b> під час роботи (спробуй 3 різні ракурси).",ok:()=>Object.keys(L.cams).length>=3},
  {t:"Ролик тривалістю <b>10–30 секунд</b> (з титрами) і з музикою.",ok:()=>L.recMeta&&L.recMeta.len>=10&&L.recMeta.len<=32&&L.recMeta.music!=="none"},
  {bit:{say:"Формат MP4 переглядається майже на всіх пристроях, а WebM — не всюди.",ok:true,why:"Саме так. MP4 (H.264) — найсумісніший відеоформат для сайтів і месенджерів."},t:"<b>Озвуч</b> ролик своїм голосом 🎙 і збережи відеофайл.",ok:()=>L.recMeta&&L.recMeta.mic}]},
 d7:{name:"Мультик із діалогом",cls:7,lvl:3,norm:22,story:"Напиши сценарій короткої розмови двох героїв, озвуч кожного своїм голосом з іншим ефектом і змонтуй мультик із кількох сцен — як справжня студія озвучення.",tasks:[
  {t:"Двоє героїв в одній сцені, один із них — <b>власний намальований</b> (🎨 Мій герой).",ok:()=>SCN().some(c=>(c.actors||[]).length>=2&&(c.actors||[]).some(a=>a.kind==="hero"))},
  {t:"<b>Діалог по черзі</b>: 4+ репліки двох героїв, які <b>не накладаються</b> (поки один говорить, інший ⏳ чекає). Натисни ▶ Грати.",hint:"Перед відповіддю постав ⏳ Чекати — стільки секунд, скільки триває репліка співрозмовника.",ok:()=>R(r=>{const q=turns(r);return q.n>=4&&q.sp>=2&&q.ok})},
  {t:"У діалозі є <b>запитання</b> (репліка зі знаком «?»), а говорять обидва герої.",ok:()=>allA().filter(a=>saysOf(a).length).length>=2&&allA().some(a=>saysOf(a).some(b=>/\?/.test(b.t||"")))},
  {t:"<b>Озвуч</b> репліки обох героїв, кожному — свій <b>ефект голосу</b> (🎙 у блоці «Сказати»).",ok:()=>{const v=voiced();return new Set(v.map(x=>x.a.id)).size>=2&&new Set(v.map(x=>x.fx)).size>=2}},
  {t:"Додай <b>другу сцену</b> з ракурсом <b>🔍 Ближче</b> — для найважливішої репліки.",ok:()=>{const S=SCN();return S.length>=2&&S.some(c=>c.cam==="close")}},
  {bit:{say:"Якщо двоє героїв говорять одночасно, глядач краще розуміє діалог.",ok:false,why:"Репліки накладаються й губляться. У діалозі говорять по черзі: один каже — інший чекає (⏳)."},t:"У <b>🎚 Гучності</b> зроби музику <b>до 30 %</b>, щоб вона не заглушала голоси.",ok:()=>D.music!=="none"&&VOL().m<=30},
  {t:"<b>⏺ Зніми мультик</b> з 2+ сценами, назвою та ім'ям режисера.",ok:()=>!!L.recMeta&&L.recMeta.scenes>=2&&!!L.recMeta.title&&!!L.recMeta.author}]}
};

SETS.ny={name:"Новорічний мультик",cls:3,lvl:1,norm:15,story:"Зніми святковий мультик для рідних! Сніговик, Ялинка, Миколай та їхні друзі вже чекають на сцені. Склади їм програму, додай привітання й музику «Щедрик».",tasks:[
  {t:"Обери новорічний фон: <b>🎄 Новорічна ніч</b> або <b>🏠 Святкова кімната</b> (кнопка 🌄 Фон).",hint:"Швидкий старт: ＋ Додати героя → ✨ Новорічна сцена одразу.",ok:()=>SCN().some(c=>XBG.includes(c.bg))},
  {t:"Додай щонайменше <b>двох новорічних героїв</b>: ⛄ 🎄 🎅 🦌 🎁.",ok:()=>allA().filter(a=>(KINDS[a.kind]||{}).x).length>=2},
  {t:"Новорічний герой <b>💃 танцює</b> кілька разів завдяки блоку <b>🔁 Повторити</b>. Натисни ▶ Грати.",hint:"💃 Танцювати, потім 🔁 Повторити 1 попер. блок × 3",ok:()=>R(r=>r.actors.some(a=>(KINDS[a.kind]||{}).x&&a.script.some(b=>b.a==="repeat")&&a.steps.filter(s=>s==="dance").length>=2))},
  {t:"<b>Привітання</b>: герой каже святкову фразу — «З Новим роком», «Веселих свят», «З Різдвом» чи «Щедрий вечір».",ok:()=>allA().some(a=>saysOf(a).some(b=>/(нов\S* рок|різдв|свят|щедр|вітаю|микола)/i.test(b.t||"")))},
  {bit:{say:"Мелодію «Щедрика» створив український композитор Микола Леонтович.",ok:true,why:"Так! Леонтович обробив народну щедрівку, а у світі ця мелодія відома як «Carol of the Bells»."},t:"Увімкни музику <b>🔔 Щедрик</b> (кнопка 🎵 Музика).",ok:()=>D.music==="xmas"},
  {t:"Додай <b>другу сцену</b> (＋ Сцена) з іншим новорічним фоном: спершу надворі, потім удома.",ok:()=>{const S=SCN();return S.length>=2&&new Set(S.map(c=>c.bg).filter(b=>XBG.includes(b))).size>=2}},
  {t:"<b>⏺ Зніми мультик</b> з назвою й музикою та збережи відео — подаруй рідним! 🎁",ok:()=>L.recorded>=1&&!!L.recMeta&&!!L.recMeta.title&&L.recMeta.music!=="none"}]};
const XBG=["winter","xroom"];

/* 🎬 урок «Герой за одне заняття» (/heroi/): короткі набори для 5, 6 і 7 класу, щоб мультик устигнути за 12 хвилин.
   Відкриваються вікном поверх уроку (&embed=1&full=1&urok=1); готове відео студія передає уроку повідомленням "ms-film". */
const mine=a=>a.kind==="hero",ownSay=a=>saysOf(a).some(b=>(b.t||"").trim().length>=3&&!/^привіт[!.]?$/i.test((b.t||"").trim())),liveSet=(f,n)=>R(r=>r.actors.some(a=>mine(a)&&new Set(a.steps.filter(x=>x!=="wait"&&x!=="say")).size>=n&&f(a)));
Object.assign(SETS,{
 h5:{name:"Герой за урок: перший мультик",cls:5,lvl:1,norm:12,story:"Твій герой уже вміє рухатися. Дай йому місце, дію та слова і зніми перший мультик.",tasks:[
  {t:"Твій <b>намальований герой</b> стоїть на сцені.",hint:"Не видно? 👥 Герої → 🎒 З рюкзака.",ok:()=>hasKind("hero")},
  {t:"Обери фон, де живе герой: <b>🌄 Фон</b>, будь-який, крім «Сцени».",ok:()=>D.bg!=="stage"},
  {t:"Склади програму: герой <b>іде</b> ➡️, а потім <b>махає</b> 👋. Натисни <b>▶ Грати</b>.",hint:"«Іти» лежить у «Рух», «Помахати» у «Вигляд».",ok:()=>R(r=>r.actors.some(a=>mine(a)&&sub(a.steps,["walk","wave"])))},
  {t:"Герой <b>каже</b> 💬 свою фразу зі сценарію.",hint:"Торкнись віконця в блоці «Сказати» і впиши свої слова.",ok:()=>allA().some(a=>mine(a)&&ownSay(a))},
  {t:"<b>⏺ Зніми</b> мультик із назвою.",ok:()=>L.recorded>=1&&!!(L.recMeta&&L.recMeta.title)}]},
 h6:{name:"Герой за урок: зустріч",cls:6,lvl:2,norm:13,story:"Твій герой зустрічає когось і заводить розмову. Щоб репліки не злилися, один говорить, а другий чекає.",tasks:[
  {t:"На сцені твій <b>намальований герой</b> і ще <b>один герой</b>.",hint:"👥 Герої → ＋ Додати героя.",ok:()=>hasKind("hero")&&D.actors.length>=2},
  {t:"Обери <b>🌄 Фон</b> для зустрічі (не «Сцену»).",ok:()=>D.bg!=="stage"},
  {t:"Твій герой виконує <b>3 різні дії</b>. Натисни <b>▶ Грати</b>.",hint:"Наприклад: Іти, Помахати, Стрибнути.",ok:()=>liveSet(()=>true,3)},
  {t:"<b>Розмова</b>: твій герой каже фразу, а другий <b>⏳ чекає</b> й відповідає.",hint:"Другому герою постав спершу «Чекати», а потім «Сказати». Натисни ▶ Грати.",ok:()=>R(r=>r.actors.some(a=>mine(a)&&a.steps.includes("say"))&&r.actors.some(a=>!mine(a)&&sub(a.steps,["wait","say"])))},
  {t:"Повтори якусь дію блоком <b>🔁 Повторити</b>.",ok:()=>allA().some(a=>(a.script||[]).some(b=>b.a==="repeat"))},
  {t:"<b>⏺ Зніми</b> мультик із назвою.",ok:()=>L.recorded>=1&&!!(L.recMeta&&L.recMeta.title)}]},
 h7:{name:"Герой за урок: дві сцени",cls:7,lvl:3,norm:14,story:"Справжня історія має проблему й розв'язку. Покажи їх у двох сценах.",tasks:[
  {t:"Сцена 1, <b>проблема</b>: твій <b>намальований герой</b> і ще <b>один герой</b> на своєму фоні (не «Сцена»).",hint:"👥 Герої → ＋ Додати героя, потім 🌄 Фон.",ok:()=>{const c=SCN()[0];return!!c&&c.bg!=="stage"&&(c.actors||[]).length>=2&&(c.actors||[]).some(mine)}},
  {t:"Герой <b>каже</b> 💬, що сталося.",ok:()=>((SCN()[0]||{}).actors||[]).some(a=>mine(a)&&ownSay(a))},
  {t:"<b>＋ Сцена</b> 2, <b>розв'язка</b>: інший <b>фон</b> або <b>ракурс</b> 🎥.",ok:()=>{const S=SCN();return S.length>=2&&S.some((c,i)=>i>0&&(c.bg!==S[0].bg||c.cam!==S[0].cam))}},
  {t:"У другій сцені твій герой <b>діє</b> (2 різні дії) і щось каже.",ok:()=>SCN().slice(1).some(c=>(c.actors||[]).some(a=>mine(a)&&ownSay(a)&&new Set((a.script||[]).map(b=>b.a).filter(x=>x!=="say"&&x!=="wait"&&x!=="repeat")).size>=2))},
  {t:"Натисни <b>▶ Усі сцени</b> і переглянь історію від початку до кінця.",ok:()=>(L.allPlayed||0)>=1},
  {t:"<b>⏺ Зніми</b> мультик із назвою: у ньому <b>обидві сцени</b>.",ok:()=>L.recorded>=1&&!!L.recMeta&&L.recMeta.scenes>=2&&!!L.recMeta.title}]}});

/* ---------- 📱 телефон і планшет: сцена завжди на екрані, під нею (або збоку) — бокове меню з командами ----------
   Ті самі кнопки, що й на комп'ютері, лише переставлені: ліворуч вузьке меню, поруч панель зі своєю прокруткою.
   «Завдання» виїжджають на місце цієї панелі й ховаються повторним дотиком. */
const DOCK_MQ=matchMedia("(max-width:860px),(pointer:coarse) and (max-width:1400px)");let DK=null;
const DSEC={dir:[["tsk","✅","Завдання"],["her","👥","Герої"],["mo","🚶","Рух"],["an","✨","Анімації"],["lo","🎭","Вигляд"],["so","🔔","Звуки"],["co","🔁","Керування"],["sc","🌄","Сцена"]],fr:[["tsk","✅","Завдання"],["her","👥","Герої"],["mov","🕹️","Рухай"],["sc","🌄","Сцена"]]};
function dockTake(el,to){if(!el)return;const m=document.createComment("dock");el.before(m);to.append(el);DK.back.push([m,el])}
function dockOn(){if(DK)return;const side=$(".k-side"),pane=$("#pane");DK={back:[],sec:"her",prev:"her",S:{}};
 for(const k of["her","blk","sc","mov","tsk"]){const d=document.createElement("div");d.className="dsec";d.dataset.sec=k;pane.append(d);DK.S[k]=d}
 dockTake($("#propBar"),pane);pane.prepend($("#propBar"));
 dockTake($("#actors"),DK.S.her);dockTake($("#pal"),DK.S.blk);dockTake($("#script"),$("#strip"));dockTake($("#film"),$("#strip"));dockTake($("#pFr"),DK.S.mov);
 dockTake($("#scn"),DK.S.sc);["bBg","bLockBg","bCam","bMus","bVol","bHero","bSnd","bNew","bReset","spdL"].forEach(i=>dockTake($("#"+i),DK.S.sc));
 if(side){dockTake(side,DK.S.tsk);side.classList.remove("min")}
 document.documentElement.classList.add("ms-dock");dockMode();dockFit()}
function dockOff(){if(!DK)return;const b=DK.back;DK=null;b.reverse().forEach(([m,el])=>{m.replaceWith(el)});$("#pane").innerHTML="";$("#rail").innerHTML="";$$("#pal details").forEach(d=>d.hidden=false);
 document.documentElement.classList.remove("ms-dock","ms-land");$(".ms").style.height="";$("#screen").style.width=$("#screen").style.height="";const t=$("#kTog");if(t)t.textContent="згорнути ▾"}
function dockMode(){if(!DK)return;const L=DSEC[mode];if(!L.some(x=>x[0]===DK.sec))DK.sec="her";
 $("#rail").innerHTML=L.map(([k,e,n])=>`<button type="button" class="rl ${k}" data-ds="${k}"><i>${e}</i>${n}${k==="tsk"?'<b id="rlN"></b>':""}</button>`).join("");
 $$("#rail [data-ds]").forEach(b=>b.onclick=()=>dockSec(b.dataset.ds));dockSec(DK.sec,1);dockCount()}
function dockSec(k,keep){if(!DK)return;if(k==="tsk"&&DK.sec==="tsk"&&!keep)k=DK.prev;if(k!=="tsk")DK.prev=k;const was=DK.sec;DK.sec=k;const blk=PALG.some(g=>g[0]===k),sk=blk?"blk":k;
 for(const q in DK.S)DK.S[q].hidden=q!==sk;if(blk)$$("#pal details").forEach(d=>{d.hidden=d.dataset.g!==k;if(!d.hidden)d.open=true});
 $$("#rail [data-ds]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.ds===k));if(!keep||was!==k)$("#pane").scrollTop=0}
function dockCount(){const n=$("#rlN"),c=$("#kCount");if(n&&c){const t=(c.textContent.match(/\d+\s*(?:\/|з)\s*\d+/)||[""])[0].replace(/\s*з\s*/,"/");n.textContent=t;n.hidden=!t}}
/* розмір сцени рахуємо самі: полотно має точно збігатися з рамкою, бо дотики перераховуються з його розміру */
function dockFit(){if(!DK)return;const m=$(".k-main"),w=m.clientWidth,h=m.clientHeight;if(!w||!h)return;const land=w/h>1.15&&w>=500,R=document.documentElement;R.classList.toggle("ms-land",land);$(".ms").style.height=h+"px";const sc=$("#screen");let sw;
 if(land){const col=w-Math.min(400,Math.max(290,w*.36))-26,rest=$(".ms>.bar").offsetHeight+$("#tp").offsetHeight+$("#strip").offsetHeight+36;sw=Math.min(col,(h-rest)*16/9)}else{/* низький екран (відкрита клавіатура): сцена поступається, щоб команди лишалися видні */const rest=$(".ms>.bar").offsetHeight+$("#tp").offsetHeight+$("#strip").offsetHeight+30;sw=Math.min(w-12,h*.4*16/9,Math.max(160,(h-rest-120)*16/9))}
 sw=Math.max(land?200:160,Math.floor(sw));sc.style.width=sw+"px";sc.style.height=Math.round(sw*9/16)+"px"}
function dockInit(){const go=()=>{DOCK_MQ.matches?dockOn():dockOff();dockFit()};go();DOCK_MQ.addEventListener("change",go);
 new ResizeObserver(()=>dockFit()).observe($(".k-main"));new ResizeObserver(()=>dockFit()).observe($("#strip"));const c=$("#kCount");if(c)new MutationObserver(dockCount).observe(c,{childList:true,characterData:true,subtree:true});
 /* у меню заголовок «Завдання» не згортає список — для цього є кнопка меню; «Здати» й екскурсія самі відкривають завдання */
 const h=$(".k-side h2");if(h)h.addEventListener("click",e=>{if(DK){e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener("click",e=>{if(DK&&e.target.closest&&e.target.closest("#kDone button,#kTourB"))dockSec("tsk",1)},true)}

/* ---------- старт ---------- */
function load(k,fresh){const d=!fresh&&KIT.load(null);D=d&&d.D?d.D:freshD();L=d&&d.L?Object.assign(freshL(),d.L):freshL();/* з Барвинки «Зніми мультик із цих кадрів» (#kadry) → одразу «Кадр за кадром» */const kd=location.hash==="#kadry";setup(k==="m4"||kd?"fr":"dir");if(kd)kadryIn()}
function setup(m0,keep){
 THUMBS.length=0;for(const[id,o]of ACTORS){scene.remove(o.P.root);scene.remove(o.G.root)}ACTORS.clear();for(const k in HTEX)delete HTEX[k];if(!D.heroes)D.heroes=[];if(!D.sounds)D.sounds=[];if(D.hero&&!D.heroes.length){const id=D.nid++;D.heroes.push({id,name:"Мій герой",img:D.hero});D.actors.forEach(a=>{if(a.kind==="hero"&&!a.hero)a.hero=id})}D.hero=null;regMyBgs();
 if(D.scenes)scLink();shownBg=null;(D.frames||[]).forEach(f=>{if(!f.bg)f.bg=D.bg;if(!f.cam)f.cam=D.cam});useBg(D.bg);const c=CAMS[D.cam]||CAMS.wide;camT.p.set(...c.p);camT.l.set(...c.l);camera.position.copy(camT.p);camL.copy(camT.l);if(D.camFree){camT.p.fromArray(D.camFree.p);camT.l.fromArray(D.camFree.l);camera.position.copy(camT.p);camL.copy(camT.l)}camUI();
 sel=0;curFrame=-1;syncActors();drawActors();drawScript();drawPoses();setMode(m0);$("#fps").value=D.fps;$("#fpsV").textContent=D.fps;$("#onOp").value=D.onion||28;$("#onOpV").textContent=(D.onion||28)+"%";hud();if(!keep){UNDO.length=REDO.length=0;histLast=histSer();undoBtns()}}
drawPal();drawPad();
const REPM=self!==top&&new URLSearchParams(location.search).get("rep")==="1",VIEW=REPM?"~":new URLSearchParams(location.search).get("view");
if(REPM)repStart();else if(VIEW)viewer(VIEW);else KIT.start({id:"multstudiia",title:"МультСтудія 3D",sub:"створи свій мультфільм",cls:2,sets:SETS,onSet(k,fresh){load(k,fresh)},
 /* 🎬 мультик у рюкзак: увесь проєкт (сцени, герої, фони, звуки) файлом .json; з рюкзака — відкрити знову */
 skrynia:{putFileLabel:"🎬 цей мультик",putFile:()=>{if(!D||!D.actors.length&&!(D.scenes||[]).some(c=>(c.actors||[]).length)){KIT.toast("Спершу додай героя на сцену");return null}stopPlay(false);scSync();
   let th=null;try{const c=document.createElement("canvas");c.width=480;c.height=270;c.getContext("2d").drawImage(out,0,0,480,270);th=c.toDataURL("image/jpeg",.8)}catch(e){}
   return{kind:"film",file:new Blob([JSON.stringify({v:1,env:"multstudiia",mode:mode==="fr"?"fr":"dir",D})],{type:"application/json"}),name:(D.title||"Мій мультик").slice(0,40),ext:".json",thumb:th,open:"multstudiia"}},
  take:{kinds:["hero","item","bg","poster","frames","sound","film"],ext:{film:[".json"]},label:"Взяти з рюкзака на сцену",title:"🎒 Що взяти на сцену?",fn:takeRec}}});
if(!VIEW)dockInit();cpadInit();$("#bHow").onclick=howFilm;
/* ---------- галерея: надіслати мультик ---------- */
function galData(){scSync();const C=JSON.parse(JSON.stringify(D));C.sounds=[];C.hero=null;[C.actors,...(C.scenes||[]).map(x=>x.actors||[])].forEach(A=>A.forEach(a=>(a.script||[]).forEach(b=>{delete b.v;if(b.s&&b.s[0]==="u")b.s="boing"})));return{v:1,mode,D:C}}
function galGet(){if(!D.actors.length){KIT.toast("Спершу додай героя й зроби мультик");return null}
 if(mode==="fr"&&D.frames.length<2){KIT.toast("Зніми хоча б 2 кадри 📸");return null}
 if(mode==="dir"&&!D.actors.some(a=>a.script&&a.script.length)){KIT.toast("Склади героям програму з блоків");return null}
 stopPlay(false);if(mode==="fr"&&D.frames.length)showFrame(Math.min(D.frames.length-1,Math.max(0,curFrame)),true);
 return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r({env:"mult",envName:"МультСтудія 3D",title:D.title,img:out,data:galData(),note:(D.sounds||[]).length?"Записаний голос у галерею не потрапляє — лише бульбашки й звуки.":"",onSent(){L.gal=(L.gal||0)+1;save()}}))))}
function galBtn(){const host=$("#bRec");if(!host||!window.GAL||$("#bGal"))return;const b=GAL.button(null,galGet);b.id="bGal";b.className="tb";host.after(b)}
if(!VIEW){if(window.GAL)galBtn();else{const t=setInterval(()=>{if(window.GAL){clearInterval(t);galBtn()}},300);setTimeout(()=>clearInterval(t),15000)}}
/* ---------- 📰 «Репортер» із ФотоЛабу (?rep=1): мультик іде по колу, учень крутить камеру й ловить мить ----------
   Нічого не зберігає. ФотоЛаб кличе window.REP: load(мультик) → список митей, shot() → кадр і виміри. */
async function repStart(){document.documentElement.classList.add("ms-view","ms-rep");KIT.store=KIT.touch=KIT.refresh=()=>{};const K=await import("../fotolab/kadr.js");let M=[],dur=0,spd=1,fr=false,tm=null;
 const nm=a=>a.kind==="hero"&&heroOf(a.hero)?heroOf(a.hero).name:(KINDS[a.kind]||KINDS.cat).n,faced=a=>!(a.kind==="hero"&&!isDoll(a))&&!/^(ball|gift|ufo|fir)$/.test(a.kind);
 /* що цікавого робить герой: [частина дії від…до, слова завдання, вага] */
 const HOT={jump:[.24,.76,"у стрибку",9],fly:[.24,.76,"у польоті",9],hero:[.24,.76,"у геройському польоті",9],flip:[.24,.76,"у сальто",9],hop:[.2,.8,"у стрибку",7],spring:[.05,.95,"стрибає, як пружинка",6],win:[.05,.95,"святкує перемогу",8],strong:[.12,.88,"показує силу",7],clap:[.1,.9,"плескає",6],heart:[.1,.9,"показує сердечко",7],laugh:[.05,.95,"сміється",6],sad:[.15,1,"сумує",6],scared:[.05,.95,"злякався чогось",7],sleep:[.3,1,"спить",6],dance:[.05,.95,"танцює",6],floss:[.05,.95,"танцює флос",6],robo:[.05,.95,"танцює, як робот",6],moon:[.05,.95,"іде місячною ходою",6],dab:[.2,.8,"робить деб",7],tornado:[.1,.9,"крутиться, мов вихор",7],spin:[.05,.95,"крутиться",5],wave:[0,1,"махає",6],point:[.12,.88,"показує кудись",5],circle:[.05,.95,"біжить по колу",4]};
 const POSE={jump:["у стрибку",9],up:["підняв руки",6],wave:["махає",6],hug:["розкрив обійми",6],clap:["плескає",6],point:["показує кудись",5],strong:["показує силу",7]};
 function pairs(at,T,st){/* зустріч: двоє підійшли найближче, а до того були далеко */const A=D.actors,R=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let mn=9,mx=0;const Q=[];for(let t=0;t<=T;t+=st){const p=at(A[i],t),q=at(A[j],t);if(!p||!q){Q.push(9);continue}const l=Math.hypot(p.x-q.x,p.z-q.z);Q.push(l);mn=Math.min(mn,l);mx=Math.max(mx,l)}
   if(mn<2.1&&mx-mn>1.1){const k=Q.indexOf(mn);let a=k,b=k;while(a>0&&Q[a-1]<mn+.35)a--;while(b<Q.length-1&&Q[b+1]<mn+.35)b++;R.push({a:a*st,b:Math.min(T,b*st+(st>.2?st:0)),ids:[A[i].id,A[j].id],who:[nm(A[i]),nm(A[j])],txt:"поруч",w:8,k:"meet"})}}return R}
 function find(){const R=[];if(fr){const n=D.frames.length,f=1/D.fps;dur=n*f;D.actors.forEach(a=>{for(let i=0;i<n;i++){const s=D.frames[i].a[a.id],p=s&&POSE[s.y>.3?"jump":s.pose];if(!p)continue;let j=i;while(j+1<n){const q=D.frames[j+1].a[a.id];if(q&&POSE[q.y>.3?"jump":q.pose]===p)j++;else break}R.push({a:i*f,b:(j+1)*f,ids:[a.id],who:[nm(a)],txt:p[0],w:p[1],k:p[0]});i=j}});R.push(...pairs((a,t)=>D.frames[Math.min(n-1,Math.round(t/f))].a[a.id],dur-f,f))}
  else{const P=playing.plans;dur=playing.dur;D.actors.forEach(a=>{P[a.id].plan.forEach(p=>{const h=HOT[p.b.a];if(h)R.push({a:p.t0+h[0]*p.d,b:p.t0+h[1]*p.d,ids:[a.id],who:[nm(a)],txt:h[2],w:h[3],k:p.b.a});else if(p.b.a==="say"&&(p.b.t||"").trim())R.push({a:p.t0+.05,b:p.t0+p.d,ids:[a.id],who:[nm(a)],txt:"каже: «"+p.b.t.trim().slice(0,60)+"»",w:7,k:"say"})})});R.push(...pairs((a,t)=>posAt(a,P[a.id],t),dur,.05))}
  R.forEach(r=>{const d=.5-(r.b-r.a);if(d>0){r.a=Math.max(0,r.a-d/2);r.b+=d/2}});
  /* три різні миті: спершу найцікавіші, не однакові й не той самий герой щоразу; у грі від довшої до коротшої */
  const O=[];while(O.length<3&&R.length){R.forEach(r=>r.v=r.w-(O.some(o=>o.k===r.k)?5:0)-(O.some(o=>o.ids.join()===r.ids.join())?1.5:0));R.sort((x,y)=>y.v-x.v);const r=R.shift();if(O.length&&r.v<1)break;if(!O.some(o=>o.txt===r.txt&&o.ids.join()===r.ids.join()))O.push(r)}
  return O.sort((x,y)=>(y.b-y.a)-(x.b-x.a))}
 const restart=()=>{if(!playing||fr)return;const p={};D.actors.forEach(a=>p[a.id]=runPlan(a));meetPass(p);playing.plans=p;playing.t0=performance.now()};
 const el=()=>fr?Math.max(0,curFrame)/D.fps+.01:playing?playing.el||0:0;
 function load(o){clearInterval(tm);stopPlay(false);D=Object.assign(freshD(),JSON.parse(JSON.stringify(o.D)));L=freshL();D.music="none";delete D.camPath;delete D.camFree;fr=o.mode==="fr"&&(D.frames||[]).length>1;if(!D.sounds)D.sounds=[];
  /* кілька сцен: беремо ту, де найбільше дії */if(D.scenes&&D.scenes.length){let b=0,n=-1;D.scenes.forEach((c,i)=>{const k=fr?(c.frames||[]).length:(c.actors||[]).reduce((s,a)=>s+(a.script||[]).length,0);if(k>n){n=k;b=i}});D.sc=b}
  if(!fr&&!(D.scenes?D.scenes[D.sc].actors:D.actors).some(a=>(a.script||[]).length))return[];setup(fr?"fr":"dir");if(D.scenes){delete D.scenes;D.sc=0}
  if(fr){D.fps=Math.min(D.fps,3);D.frames.forEach(f=>{f.cam="";delete f.cf});playing={kind:"fr",t0:performance.now(),loops:0}}
  else{play();if(!playing)return[];playing.dur=1e9;playing.spd=spd=1;playing.dur0=Math.max(...D.actors.map(a=>planOf(playing,a).dur));playing.dur=playing.dur0;const m=find();playing.dur=1e9;M=m;dur=playing.dur0;tm=setInterval(()=>{if(playing&&(playing.el||0)>dur+1)restart()},60)}
  if(fr)M=find();/* хтось злітає: камера стоїть далі й вище, щоб політ уліз у кадр */const hi=M.some(m=>/^(fly|hero|jump|flip|spring|у стрибку)$/.test(m.k));camT.p.set(0,hi?3:2.6,hi?10.8:9);camT.l.set(0,hi?1.7:1,0);camera.position.copy(camT.p);camL.copy(camT.l);zoom(1);
  return M.map(m=>({a:+m.a.toFixed(2),b:+m.b.toFixed(2),who:m.who,txt:m.txt,k:m.k}))}
 let z=1;const zoom=k=>{z=clamp(k,1,4);camera.fov=2*Math.atan(Math.tan(19*Math.PI/180)/z)*180/Math.PI;camera.updateProjectionMatrix()};
 /* короткий дотик: камера націлюється на героя чи місце під пальцем */
 let dn=null;out.addEventListener("pointerdown",e=>{dn=PTR.size>1?null:[e.clientX,e.clientY,performance.now()]});
 out.addEventListener("pointerup",e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>9||performance.now()-dn[2]>450)return;const r=out.getBoundingClientRect(),w=Math.min(r.width,r.height*W/H),h=w*H/W,q=new THREE.Vector2((e.clientX-r.left-(r.width-w)/2)/w*2-1,1-(e.clientY-r.top-(r.height-h)/2)/h*2);ray.setFromCamera(q,camera);let b=null;ACTORS.forEach(o=>{const x=ray.intersectObject(o.P.root,true)[0];if(x&&(!b||x.distance<b.d))b={d:x.distance,p:new THREE.Vector3(o.P.root.position.x,o.P.root.position.y*.5+.95*o.s.scale,o.P.root.position.z)}});
  if(!b){const p=new THREE.Vector3();if(ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,0,1),0),p))b={p:new THREE.Vector3(clamp(p.x,-6,6),clamp(p.y,.3,4),0)}}if(!b)return;const off=camT.p.clone().sub(camT.l);camT.l.copy(b.p);camT.p.copy(b.p).add(off)});
 function shot(i){const g=M[i],t=el(),c=document.createElement("canvas");c.width=W;c.height=H;c.getContext("2d").drawImage(out,0,0);camera.updateMatrixWorld();const m=(g?g.ids:[]).map(id=>{const a=D.actors.find(x=>x.id===id),P=ACTORS.get(id).P;P.shadow.userData.nk=1;return{...K.look(camera,P.root,scene),face:faced(a)}});return{img:c,t,m}}
 window.REP={kind:"film",load,get M(){return M},zoom,get z(){return z},shot,el,get dur(){return dur},stop(){clearInterval(tm);stopPlay(false)},cam:camT,snapCam(){camera.position.copy(camT.p);camL.copy(camT.l)}};dispatchEvent(new Event("rep-ready"))}
/* ---------- перегляд мультика з галереї (?view=id) ---------- */
async function viewer(id){document.documentElement.classList.add("ms-view");KIT.store=KIT.touch=KIT.refresh=()=>{};
 const sc=$("#screen");sc.insertAdjacentHTML("beforeend",`<div class="vwo" id="vwo"><div class="vwc"><div class="vwi">🎬</div><h2 id="vwT">Завантажую мультик…</h2><p id="vwM"></p><button class="tb play" id="vwP" disabled>▶ Дивитись</button></div></div>`);
 const ok=await new Promise(r=>{let n=0;const t=setInterval(()=>{if(window.LIVE){clearInterval(t);r(true)}else if(++n>80){clearInterval(t);r(false)}},100);if(!document.getElementById("liveJs")){const s=document.createElement("script");s.id="liveJs";s.src="/site/live.js";document.head.appendChild(s)}});
 let rec=null,meta=null;try{if(!ok)throw 0;const q=id.startsWith("q:"),k=q?id.slice(2):id;rec=await LIVE.api(q?"gal/q/"+k:"gal/d/"+k);meta=q?rec:await LIVE.api("gal/p/"+k)}catch(e){}
 if(!rec||!rec.data){$("#vwT").textContent="Мультик не знайдено 😢";return}
 let obj;try{obj=JSON.parse(rec.data)}catch(e){$("#vwT").textContent="Мультик пошкоджено";return}
 D=obj.D;L=freshL();if(!D.sounds)D.sounds=[];setup(obj.mode==="fr"?"fr":"dir");
 $("#vwT").textContent=(meta&&meta.t)||D.title||"Мультик";$("#vwM").textContent=meta?meta.by+" · "+meta.cls:"";
 const go=()=>{$("#vwo").hidden=true;ac();if(obj.mode==="fr")playFrames(3);else play({all:1});const t=setInterval(()=>{if(!playing){clearInterval(t);$("#vwo").hidden=false;$("#vwP").textContent="↻ Ще раз"}},300)};
 $("#vwP").disabled=false;$("#vwP").onclick=go;
 if(obj.mode==="fr"&&D.frames.length)showFrame(0,true)}
requestAnimationFrame(render);
window.__MS={takeRec,get D(){return D},get L(){return L},play,playFrames,shot,addActor,stopPlay,undo,redo,copyFrame,scAdd,scGo,scList,get undoN(){return UNDO.length},get q(){return KR.Q.level},get light(){return shownLt},
 /* для автоперевірок: як зараз стоять голова й руки героя */
 rig(i){const o=ACTORS.get(D.actors[i].id),P=o&&o.P;if(!P)return null;const b3=P.h3&&P.h3.cur,h=b3?b3.head:P.card?P.cHead:P.head,r=q=>q?[q.rotation.x,q.rotation.y,q.rotation.z].map(v=>+v.toFixed(2)):null;return{head:r(h),armL:r(b3?b3.armL:P.armL),armR:r(b3?b3.armR:P.armR),vol:!!b3,doll:!!P.doll,gear:!!(b3&&b3.gear),tr:(P.doll&&P.doll.A||b3&&b3.gear&&b3.gear.A||{}).n||0,fc:!!(b3&&b3.fc),legL:r(b3?b3.legL:P.legL),trof:!!(P.tr&&P.tr.w),yaw:P.card?P.root.rotation.y+P.card.rotation.y:P.root.rotation.y,cut:!!P.cHead,neck:P.htex?P.htex.userData.neck||null:null,card:r(P.card),say:o.s.say}}};
