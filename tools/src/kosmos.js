// Гра «Космодиспетчер» — алгоритми з блоками (як у Scratch) і марсохід у 3D. Збірка: bash tools/build_kosmos.sh
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { LEVELS, KIT, COND, parse, count, mapsOf, run, limitOf, ORDER } from './kosmos_core.js';

const $ = s => document.querySelector(s);
const ls = {get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const Q = new URLSearchParams(location.search);
const ALL = Q.get("all")==="1";
let K = +(Q.get("k")||ls.get("kos-k",3)); if(!LEVELS[K]) K=3;
const SAVE = Object.assign({}, ls.get("kos-save",{}));
const starsOf = k => SAVE[k]||(SAVE[k]=[]);
let LI = Math.min(ls.get("kos-cur",{})[K]||0, unlockedMax());
function unlockedMax(){ if(ALL) return 9; const s=starsOf(K); let i=0; while(i<9&&s[i]) i++; return i; }

/* ================== ЗВУК ================== */
let AC=null, soundOn=ls.get("kos-sound",false);
function ac(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } return AC; }
function tone(f,d,type,vol,slide){ if(!soundOn) return; const a=ac(); if(!a) return; const o=a.createOscillator(),g=a.createGain(); o.type=type||"sine"; o.frequency.value=f; if(slide) o.frequency.exponentialRampToValueAtTime(slide,a.currentTime+d); g.gain.value=vol||.1; g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime+d); }
function noise(d,vol,freq){ if(!soundOn) return; const a=ac(); if(!a) return; const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0); for(let i=0;i<x.length;i++) x[i]=(Math.random()*2-1)*(1-i/x.length); const s=a.createBufferSource(); s.buffer=b; const f=a.createBiquadFilter(); f.type="lowpass"; f.frequency.value=freq||600; const g=a.createGain(); g.gain.value=vol||.15; s.connect(f).connect(g).connect(a.destination); s.start(); }
const SFX={ move:()=>noise(.25,.08,300), turn:()=>tone(520,.07,"square",.025), gem:()=>{tone(1318,.25,"sine",.08);setTimeout(()=>tone(1976,.3,"sine",.06),80)}, bump:()=>{noise(.3,.3,200);tone(90,.25,"sawtooth",.08)}, fall:()=>tone(500,.8,"sine",.08,60), win:()=>[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>tone(f,.25,"triangle",.08),i*100)), lose:()=>tone(330,.5,"triangle",.07,140), click:()=>tone(1600,.03,"square",.02), launch:()=>{ noise(2.6,.16,140); tone(110,2.2,"sawtooth",.035,38); } };

/* ================== 3D ================== */
const canvas = $("#gl");
let renderer;
try { renderer = new THREE.WebGLRenderer({canvas, antialias:true}); } catch(e) { $("#nogl").hidden=false; throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
const scene = new THREE.Scene();
const HOR = new THREE.Color("#e2a57c");
scene.fog = new THREE.Fog(HOR, 40, 150);
const camera = new THREE.PerspectiveCamera(45, 1, .1, 500);

// небо
const skyMat = new THREE.ShaderMaterial({ side:THREE.BackSide, depthWrite:false, fog:false, uniforms:{top:{value:new THREE.Color("#3d1f33")},mid:{value:new THREE.Color("#b5654a")},hor:{value:HOR.clone()},sun:{value:new THREE.Vector3(-.5,.35,-.8).normalize()}},
 vertexShader:`varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 vP;uniform vec3 top,mid,hor,sun;void main(){float h=clamp(vP.y,0.,1.);vec3 c=mix(hor,mid,smoothstep(0.,.25,h));c=mix(c,top,smoothstep(.25,.9,h));float s=max(dot(vP,sun),0.);c+=vec3(1.,.85,.65)*pow(s,400.)*1.2+vec3(.9,.6,.4)*pow(s,8.)*.25;gl_FragColor=vec4(c,1.);}`});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(300,32,16), skyMat));
// Фобос і Земля-зірочка
const phobos = new THREE.Mesh(new THREE.IcosahedronGeometry(3.2,2), new THREE.MeshBasicMaterial({color:"#b9a89a",fog:false})); phobos.position.set(60,70,-160); phobos.scale.set(1.3,1,1); scene.add(phobos);
const starC=document.createElement("canvas");starC.width=starC.height=64;{const g=starC.getContext("2d");const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)");r.addColorStop(.25,"rgba(255,240,220,.7)");r.addColorStop(1,"rgba(255,200,150,0)");g.fillStyle=r;g.fillRect(0,0,64,64);}
const glowTex=new THREE.CanvasTexture(starC);
const earth=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:"#9fd3ff",fog:false,depthWrite:false})); earth.position.set(-90,95,-150); earth.scale.setScalar(5); scene.add(earth);

// світло
scene.add(new THREE.HemisphereLight("#ffd9c0","#5a2a18",1.1));
const sun = new THREE.DirectionalLight("#ffe2c4",2.3); sun.position.set(-12,18,-8); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:60}); sun.shadow.bias=-.0008; scene.add(sun); scene.add(sun.target);

// шум для рельєфу
function hash(x,y){ const s=Math.sin(x*127.1+y*311.7)*43758.5453; return s-Math.floor(s); }
function vnoise(x,y){ const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi; const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; }
const fbm=(x,y)=>vnoise(x,y)*.5+vnoise(x*2.1,y*2.1)*.25+vnoise(x*4.3,y*4.3)*.125+vnoise(x*8.7,y*8.7)*.0625;

// дно каньйону навколо плато
const floorG = new THREE.PlaneGeometry(400,400,160,160); floorG.rotateX(-Math.PI/2);
{ const p=floorG.attributes.position, col=[]; const c1=new THREE.Color("#8a3b1c"),c2=new THREE.Color("#c4703f"),c3=new THREE.Color("#5e2611"),t=new THREE.Color();
 for(let i=0;i<p.count;i++){ const x=p.getX(i),z=p.getZ(i); const d=Math.hypot(x,z); let h=fbm(x*.05,z*.05)*5 + Math.max(0,d-55)*.35*fbm(x*.02+3,z*.02+7)*2.2; h-=6; p.setY(i,h);
  const n=fbm(x*.12+9,z*.12); t.copy(c1).lerp(c2,n).lerp(c3,Math.max(0,.5-h*.05)*.3); col.push(t.r,t.g,t.b); }
 floorG.setAttribute("color",new THREE.Float32BufferAttribute(col,3)); floorG.computeVertexNormals(); }
const floor = new THREE.Mesh(floorG, new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true})); floor.receiveShadow=true; scene.add(floor);
// далекі гори
{ const g=new THREE.CylinderGeometry(150,170,40,96,6,true); const p=g.attributes.position;
 for(let i=0;i<p.count;i++){ const x=p.getX(i),z=p.getZ(i),y=p.getY(i); const a=Math.atan2(z,x); const top=(y+20)/40; const h=fbm(a*3+5,1.3)*30*top+fbm(a*11,2)*8*top; p.setY(i,y-12+h); }
 g.computeVertexNormals(); const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:"#7d3a22",roughness:1,side:THREE.BackSide,flatShading:true})); scene.add(m); }

// столові гори (меси) між плато й обрієм: їх видно, коли камера опускається за ровером і на старті ракети
const floorH=(x,z)=>{ const d=Math.hypot(x,z); return fbm(x*.05,z*.05)*5+Math.max(0,d-55)*.35*fbm(x*.02+3,z*.02+7)*2.2-6; };
{ const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true}); const cA=new THREE.Color("#a14e2c"),cB=new THREE.Color("#cf8352"),cC=new THREE.Color("#6a2a16"),t=new THREE.Color();
 for(let i=0;i<18;i++){ const a=i/18*Math.PI*2+hash(i,21)*.25, Rr=52+hash(i,23)*34, h=8+hash(i,25)*13, rb=5+hash(i,27)*8;
  const g=new THREE.CylinderGeometry(rb*(.55+hash(i,29)*.25),rb,h,7+Math.floor(hash(i,31)*5),6); const p=g.attributes.position, cl=[];
  for(let j=0;j<p.count;j++){ const y=p.getY(j)/h+.5, x=p.getX(j), z=p.getZ(j); if(y<.99){ const w=1+(hash(Math.round(x*2)+i*3,Math.round(z*2))-.5)*.18; p.setX(j,x*w); p.setZ(j,z*w); }
   t.copy(Math.floor(y*6+hash(i,35)*2)%2?cA:cB).lerp(cC,(1-y)*.4); cl.push(t.r,t.g,t.b); }
  g.setAttribute("color",new THREE.Float32BufferAttribute(cl,3)); g.computeVertexNormals();
  const m=new THREE.Mesh(g,mat), x=Math.cos(a)*Rr, z=Math.sin(a)*Rr; m.position.set(x,floorH(x,z)+h/2-1.2,z); m.rotation.y=hash(i,33)*6; scene.add(m); } }

// пил у повітрі
const DUSTN=900; const dustG=new THREE.BufferGeometry(); const dustP=new Float32Array(DUSTN*3);
for(let i=0;i<DUSTN;i++){ dustP[i*3]=(Math.random()-.5)*60; dustP[i*3+1]=Math.random()*14-2; dustP[i*3+2]=(Math.random()-.5)*60; }
dustG.setAttribute("position",new THREE.BufferAttribute(dustP,3));
const dust=new THREE.Points(dustG,new THREE.PointsMaterial({size:.09,map:glowTex,transparent:true,opacity:.5,depthWrite:false,color:"#ffcfa8"})); scene.add(dust);

/* ---------- об'єкти рівня ---------- */
const S=1.6; let world=null, W=5, H=5, M=null;
const cell=(r,c)=>new THREE.Vector3((c-(W-1)/2)*S,0,(r-(H-1)/2)*S);
const tileGeo = new RoundedBoxGeometry(S*.94,.36,S*.94,2,.07);
const tileMat = new THREE.MeshStandardMaterial({roughness:.9});
const rockMat = new THREE.MeshStandardMaterial({color:"#6e3624",roughness:.95,flatShading:true});
const gemMat = new THREE.MeshStandardMaterial({color:"#7ff3ff",emissive:"#12b8e6",emissiveIntensity:1.4,metalness:.1,roughness:.15,transparent:true,opacity:.92});
function rockMesh(seed){ const g=new THREE.Group(); const n=2+Math.floor(hash(seed,1)*2);
 for(let i=0;i<n;i++){ const geo=new THREE.IcosahedronGeometry(.32+hash(seed,i)*.3,1); const p=geo.attributes.position;
  for(let j=0;j<p.count;j++){ const v=new THREE.Vector3(p.getX(j),p.getY(j),p.getZ(j)); v.multiplyScalar(.8+hash(seed+j,i)*.45); p.setXYZ(j,v.x,v.y*.8,v.z); }
  geo.computeVertexNormals(); const m=new THREE.Mesh(geo,rockMat); m.position.set((hash(seed,i+5)-.5)*.6,.25+i*.05,(hash(seed,i+9)-.5)*.6); m.rotation.set(hash(i,seed)*3,hash(seed,i)*3,0); m.castShadow=m.receiveShadow=true; g.add(m); }
 return g; }
function gemMesh(){ const g=new THREE.Group(); [[0,0,0,1],[.18,-.06,.08,.6],[-.15,-.08,-.1,.55]].forEach(([x,y,z,s],i)=>{ const m=new THREE.Mesh(new THREE.OctahedronGeometry(.22,0),gemMat); m.scale.set(s,s*1.9,s); m.position.set(x,.5+y,z); m.rotation.set(i*.4,0,i*.3); m.castShadow=true; g.add(m); });
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:"#5fe0ff",transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending})); glow.scale.setScalar(1.5); glow.position.y=.5; g.add(glow); g.userData.glow=glow; return g; }
function baseMesh(){ const g=new THREE.Group(); const mm=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.3},o||{}));
 const pad=new THREE.Mesh(new THREE.CylinderGeometry(.72,.76,.08,40),mm("#7d7f86")); pad.position.y=.22; pad.receiveShadow=true; g.add(pad);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.6,.035,8,48),mm("#ffd43b",{emissive:"#ffb000",emissiveIntensity:.6})); ring.rotation.x=Math.PI/2; ring.position.y=.27; g.add(ring);
 const dome=new THREE.Mesh(new THREE.SphereGeometry(.42,32,16,0,Math.PI*2,0,Math.PI/2),mm("#f1f3f5",{metalness:.2})); dome.position.set(-.18,.26,-.18); dome.castShadow=true; g.add(dome);
 const win=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,8,40,Math.PI),mm("#4dabf7",{emissive:"#1c7ed6",emissiveIntensity:.8})); win.position.set(-.18,.4,-.18); win.rotation.y=Math.PI*.75; g.add(win);
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.1),mm("#adb5bd")); mast.position.set(.38,.8,-.3); g.add(mast);
 const dish=new THREE.Mesh(new THREE.SphereGeometry(.16,20,8,0,Math.PI*2,0,Math.PI/3),mm("#e9ecef",{side:THREE.DoubleSide})); dish.position.set(.38,1.3,-.3); dish.rotation.x=-.9; g.add(dish);
 const flag=new THREE.Mesh(new THREE.PlaneGeometry(.34,.22),new THREE.MeshStandardMaterial({color:"#ffd43b",side:THREE.DoubleSide})); flag.position.set(.55,1.1,-.3); g.add(flag);
 const flag2=new THREE.Mesh(new THREE.PlaneGeometry(.34,.11),new THREE.MeshStandardMaterial({color:"#1c7ed6",side:THREE.DoubleSide})); flag2.position.set(.55,1.155,-.299); g.add(flag2);
 const bea=new THREE.Mesh(new THREE.SphereGeometry(.06,12,8),new THREE.MeshBasicMaterial({color:"#ff6b6b"})); bea.position.set(.38,1.38,-.3); g.add(bea); g.userData.bea=bea;
 const bglow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:"#ff6b6b",transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); bglow.scale.setScalar(.6); bglow.position.copy(bea.position); g.add(bglow); g.userData.bglow=bglow;
 return g; }

// марсохід
const rover = new THREE.Group(); scene.add(rover); rover.scale.setScalar(1.3);
const roverBody = new THREE.Group(); rover.add(roverBody);
const wheels=[];
{ const mm=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.35},o||{}));
 const deck=new THREE.Mesh(new RoundedBoxGeometry(.7,.18,.9,2,.04),mm("#f1f3f5")); deck.position.y=.5; deck.castShadow=true; roverBody.add(deck);
 const box=new THREE.Mesh(new RoundedBoxGeometry(.5,.22,.55,2,.04),mm("#dee2e6")); box.position.set(0,.68,.1); box.castShadow=true; roverBody.add(box);
 const pc=document.createElement("canvas");pc.width=128;pc.height=128;{const g=pc.getContext("2d");g.fillStyle="#173b6b";g.fillRect(0,0,128,128);g.strokeStyle="#5c9be0";g.lineWidth=3;for(let i=0;i<=128;i+=21){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(128,i);g.stroke();}}
 const panel=new THREE.Mesh(new THREE.BoxGeometry(.95,.03,.6),[mm("#adb5bd"),mm("#adb5bd"),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(pc),roughness:.3,metalness:.6}),mm("#adb5bd"),mm("#adb5bd"),mm("#adb5bd")]); panel.position.set(0,.81,.18); panel.castShadow=true; roverBody.add(panel);
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.55),mm("#ced4da")); mast.position.set(.18,.95,-.3); roverBody.add(mast);
 const head=new THREE.Mesh(new RoundedBoxGeometry(.3,.16,.16,2,.03),mm("#f8f9fa")); head.position.set(.18,1.25,-.32); head.castShadow=true; roverBody.add(head);
 [-.07,.07].forEach(x=>{ const eye=new THREE.Mesh(new THREE.CircleGeometry(.045,16),new THREE.MeshBasicMaterial({color:"#22d3ff"})); eye.position.set(.18+x,1.25,-.405); eye.rotation.y=Math.PI; roverBody.add(eye); });
 const ant=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.4),mm("#868e96")); ant.position.set(-.25,1.05,.35); roverBody.add(ant);
 const ab=new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),new THREE.MeshBasicMaterial({color:"#ffd43b"})); ab.position.set(-.25,1.26,.35); roverBody.add(ab);
 const wg=new THREE.CylinderGeometry(.16,.16,.12,20); wg.rotateZ(Math.PI/2); const wm=mm("#343a40",{roughness:.9}), hm=mm("#adb5bd");
 [-.32,0,.32].forEach(z=>[-.42,.42].forEach(x=>{ const w=new THREE.Group(); const t=new THREE.Mesh(wg,wm); t.castShadow=true; w.add(t); const hub=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.13,8).rotateZ(Math.PI/2),hm); w.add(hub); w.position.set(x,.17,z); roverBody.add(w); wheels.push(w); }));
 [-.42,.42].forEach(x=>{ const arm=new THREE.Mesh(new THREE.BoxGeometry(.04,.05,.72),mm("#868e96")); arm.position.set(x*.92,.36,0); roverBody.add(arm); });
 const sh=new THREE.Mesh(new THREE.CircleGeometry(.6,24),new THREE.MeshBasicMaterial({color:"#000",transparent:true,opacity:.18,depthWrite:false})); sh.rotation.x=-Math.PI/2; sh.position.y=.19; rover.add(sh);
}
/* 🧑‍🚀 пілот зі Скрині: герой, якого учень намалював у Барвинці, їде на ровері (site/skrynia.js) */
const pilot=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,alphaTest:.05})); pilot.visible=false; pilot.position.set(0,1.22,.12); roverBody.add(pilot);
let pilotName="", pilotURL=null;
function setPilot(blob,name){ if(pilotURL){ URL.revokeObjectURL(pilotURL); pilotURL=null; } if(!blob){ pilot.visible=false; pilotName=""; updPilot(); return; }
 pilotURL=URL.createObjectURL(blob); new THREE.TextureLoader().load(pilotURL,t=>{ t.colorSpace=THREE.SRGBColorSpace; if(pilot.material.map) pilot.material.map.dispose(); pilot.material.map=t; pilot.material.needsUpdate=true;
  const a=(t.image.width||1)/(t.image.height||1), h=.78; pilot.scale.set(h*Math.min(Math.max(a,.45),1.7),h,1); pilot.position.y=.86+h/2; pilot.visible=true; pilotName=name||""; updPilot(); }); }
function updPilot(){ const b=$("#pilb"); if(!b) return; b.textContent=pilotName?"🧑‍🚀 "+(pilotName.length>12?pilotName.slice(0,11)+"…":pilotName):"🧑‍🚀 Пілот"; b.title=pilotName?"Пілот: "+pilotName+". Натисни, щоб змінити":"Взяти свого героя зі Скрині пілотом ровера"; }
function loadPilot(){ const id=ls.get("kos-pilot",null); if(!id||!window.SKR){ updPilot(); return; } SKR.get(id).then(r=>{ if(r&&r.blob) setPilot(r.blob,r.name); else { ls.set("kos-pilot",null); updPilot(); } },()=>updPilot()); }
function pickPilot(){ if(running) return; if(!window.SKR){ toast("Скриня не відкрилась — онови сторінку"); return; }
 SKR.pick({kinds:["hero"],title:"🧑‍🚀 Хто поведе марсохід?"}).then(r=>{ if(!r) return; ls.set("kos-pilot",r.id); setPilot(r.blob,r.name); toast(`🧑‍🚀 ${r.name} — тепер пілот марсохода!`); SFX.gem(); });
 setTimeout(()=>{ const d=document.querySelector("dialog.skr-dlg"); if(!d||d.querySelector("[data-nopil]")) return; const p=document.createElement("p"); p.className="skr-note"; p.innerHTML=pilotName?'<button class="skr-b" data-nopil type="button">🚫 Без пілота</button>':'Немає героя? Намалюй його в <a href="/barvynka/" target="_blank" rel="noopener">Барвинці</a> і натисни «🎒 У скриню».'; d.querySelector(".skr-in").append(p); const nb=p.querySelector("[data-nopil]"); if(nb) nb.onclick=()=>{ ls.set("kos-pilot",null); setPilot(null); d.querySelector("[data-x]").click(); toast("Марсохід їде без пілота"); }; },30); }
const marker = new THREE.Mesh(new THREE.TorusGeometry(.55,.07,8,40),new THREE.MeshBasicMaterial({color:"#ffd43b"})); marker.rotation.x=Math.PI/2; marker.visible=false; scene.add(marker);
const hoverM = new THREE.Mesh(new THREE.PlaneGeometry(S*.9,S*.9),new THREE.MeshBasicMaterial({color:"#fff",transparent:true,opacity:.25,depthWrite:false})); hoverM.rotation.x=-Math.PI/2; hoverM.visible=false; scene.add(hoverM);

// частинки
const parts=[];
const DP=[]; let dpI=0;
for(let i=0;i<160;i++){ const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:"#d9a07a",transparent:true,depthWrite:false,opacity:0})); sp.visible=false; sp.userData={t:0,life:1,s0:.3,o:.5,v:new THREE.Vector3()}; scene.add(sp); DP.push(sp); }
function puff(p,sc,up,col,op,spread){ const sp=DP[dpI++%DP.length], u=sp.userData, k=spread||.5; sp.position.copy(p); sp.visible=true; u.t=0; u.life=.7+Math.random()*.6; u.s0=sc||.3; u.o=op||.5;
 u.v.set((Math.random()-.5)*k,(up==null?.35:up)+Math.random()*.3,(Math.random()-.5)*k); sp.material.color.set(col||"#d9a07a"); sp.material.rotation=Math.random()*6; sp.scale.setScalar(u.s0); sp.material.opacity=u.o; }
const _wd=new THREE.Vector3();
function wheelDust(){ [-.42,.42].forEach(x=>{ if(Math.random()<.55){ _wd.set(x+(Math.random()-.5)*.1,.12,.42); rover.localToWorld(_wd); puff(_wd,.22,.25); } }); }
function dustTick(dt){ for(const sp of DP){ if(!sp.visible) continue; const u=sp.userData; u.t+=dt; if(u.t>=u.life){ sp.visible=false; continue; }
 sp.position.addScaledVector(u.v,dt); u.v.multiplyScalar(1-dt*1.6); const k=u.t/u.life; sp.scale.setScalar(u.s0*(1+k*2.4)); sp.material.opacity=u.o*(1-k)*(k<.12?k/.12:1); } }
function burst(pos,color,n,spd,up,life){ const g=new THREE.BufferGeometry(); const p=new Float32Array(n*3), v=[]; for(let i=0;i<n;i++){ p[i*3]=pos.x;p[i*3+1]=pos.y;p[i*3+2]=pos.z; const a=Math.random()*Math.PI*2,e=Math.random(); v.push([Math.cos(a)*spd*(.3+e),up*(.4+Math.random()),Math.sin(a)*spd*(.3+e)]); }
 g.setAttribute("position",new THREE.BufferAttribute(p,3)); const m=new THREE.Points(g,new THREE.PointsMaterial({size:.22,map:glowTex,color,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); scene.add(m); parts.push({m,v,t:0,life:life||1.2}); }
// сліди коліс
const trackMat=new THREE.MeshBasicMaterial({color:"#3a160a",transparent:true,opacity:.35,depthWrite:false}); const trackGeo=new THREE.PlaneGeometry(.12,S); trackGeo.rotateX(-Math.PI/2);
let tracks=[];
function addTrack(a,b){ const mid=a.clone().add(b).multiplyScalar(.5); const ang=Math.atan2(b.x-a.x,b.z-a.z); [-.3,.3].forEach(o=>{ const t=new THREE.Mesh(trackGeo,trackMat); t.position.set(mid.x+Math.cos(ang)*o,.185,mid.z-Math.sin(ang)*o); t.rotation.y=ang; scene.add(t); tracks.push(t); }); }
function clearTracks(){ tracks.forEach(t=>scene.remove(t)); tracks=[]; }

let tiles=null, gems=[], baseObj=null, rocks=[];
// готові моделі Kenney Space Kit (CC0, автори: /avtory-hrafiky/): скелі на полі й база навколо плато. Поки вантажаться — власні фігури.
const KM={}; let kmOk=false;
const KN=["rock_largeA","rock_largeB","rocks_smallA","rock_crystalsLargeA","rock_crystals","craterLarge","crater","satelliteDish_large","hangar_roundGlass","machine_generator","machine_wireless","rocket_baseA","rocket_fuelA","rocket_finsA","rocket_topA","meteor_detailed"];
function kmFit(o,size,byW){ const b=new THREE.Box3().setFromObject(o), sz=new THREE.Vector3(), c=new THREE.Vector3(); b.getSize(sz); b.getCenter(c); const k=size/((byW?Math.max(sz.x,sz.z):sz.y)||1); o.scale.setScalar(k); o.position.set(-c.x*k,-b.min.y*k,-c.z*k);
 o.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; m.userData.sh=1; (Array.isArray(m.material)?m.material:[m.material]).forEach(t=>{ if(t&&'metalness' in t&&!t.userData.fx){ t.metalness=Math.min(t.metalness,.05); t.roughness=Math.max(t.roughness,.6); t.userData.fx=1; } }); } }); const w=new THREE.Group(); w.add(o); return w; }
function km(n,size,byW){ const s=KM[n]; return s?kmFit(s.clone(true),size,byW):null; }
function kmRocket(h){ const g=new THREE.Group(); let y=0; for(const n of ["rocket_baseA","rocket_fuelA","rocket_finsA","rocket_topA"]){ if(!KM[n]) return null; const o=KM[n].clone(true); o.position.y=y; g.add(o); y=new THREE.Box3().setFromObject(o).max.y; } return kmFit(g,h); }
const floorY=(x,z)=>fbm(x*.05,z*.05)*5-6;
let rocketObj=null;
function dress(){ if(!kmOk||!world||world.userData.dressed) return; world.userData.dressed=1;
 rocks.forEach((rk,i)=>{ const n=["rock_largeA","rock_largeB","rock_crystals"][i%3], m=km(n,S*.82,true); if(!m) return; while(rk.children.length) rk.remove(rk.children[0]); m.rotation.y=hash(i,7)*6.28; rk.add(m); });
 const pw=W*S/2, pd=H*S/2, D=new THREE.Group(); world.add(D);
 const put=(o,x,z,ry)=>{ if(!o) return null; o.position.set(x,floorY(x,z)-.1,z); o.rotation.y=ry||0; D.add(o); return o; };
 // база дослідників за дальнім краєм плато: її видно над краєм
 rocketObj=put(kmRocket(6.5), -pw-1.5, -pd-6.5, .3); if(rocketObj){ rocketObj.userData.home=rocketObj.position.clone(); const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:"#ffb347",transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); fl.position.y=-.2; fl.scale.set(1.6,2.6,1); fl.visible=false; rocketObj.add(fl); rocketObj.userData.flame=fl; }
 put(km("satelliteDish_large",4.6), pw+2.4, -pd-2.6, -.6);
 put(km("hangar_roundGlass",3.6), pw*.2, -pd-4.6, 0);
 put(km("machine_generator",2.6), -pw*.5, -pd-3.4, .4);
 put(km("machine_wireless",3.2), pw+3.2, pd*.1, -1.2);
 // кристалічні скелі й кратери навколо
 const deco=[["rock_crystalsLargeA",2.6],["rock_largeA",3],["craterLarge",.5],["rock_largeB",2.4],["meteor_detailed",1.6],["rocks_smallA",1],["crater",.4]];
 for(let i=0;i<22;i++){ const [n,h]=deco[i%deco.length], a=i/22*Math.PI*2+hash(i,3)*.25, rx=pw+3+hash(i,5)*7, rz=pd+3+hash(i,9)*7; const x=Math.cos(a)*rx, z=Math.sin(a)*rz;
  if(z<-pd-1&&Math.abs(x)<pw+4) continue; put(km(n,h*(.8+hash(i,11)*.5)),x,z,hash(i,13)*6.28); } }
{ const L=new GLTFLoader(); Promise.allSettled(KN.map(n=>L.loadAsync("/site/3d/space-"+n+".glb").then(g=>{ KM[n]=g.scene; }))).then(()=>{ kmOk=true; dress(); }); }
function buildWorld(Mm){
 if(world){ scene.remove(world); world.traverse(o=>{ if(o.geometry&&o.geometry!==tileGeo&&!o.userData.sh) o.geometry.dispose?.(); }); }
 M=Mm; W=M.W; H=M.H; world=new THREE.Group(); scene.add(world); gems=[]; rocks=[];
 const n=W*H; tiles=new THREE.InstancedMesh(tileGeo,tileMat,n); tiles.receiveShadow=true; const m4=new THREE.Matrix4(), c=new THREE.Color(); let i=0;
 for(let r=0;r<H;r++) for(let q=0;q<W;q++){ const p=cell(r,q); m4.makeTranslation(p.x,0,p.z); tiles.setMatrixAt(i,m4); const k=(r+q)%2; c.set(k?"#dd8e5c":"#cf7d4b").offsetHSL(0,0,(hash(r,q)-.5)*.06); tiles.setColorAt(i,c); tiles.userData[i]=[r,q]; i++; }
 world.add(tiles);
 // плато (скелясті стінки)
 const pw=W*S+.5, pd=H*S+.5; const pg=new THREE.BoxGeometry(pw,6,pd,Math.ceil(pw*3),12,Math.ceil(pd*3)); const pp=pg.attributes.position;
 for(let j=0;j<pp.count;j++){ const x=pp.getX(j),y=pp.getY(j),z=pp.getZ(j); if(y<2.99){ const s=1+ (fbm(x*.9+z*.7,y*.8)-.5)*.12*(1-(y+3)/6); pp.setX(j,x*s); pp.setZ(j,z*s); } }
 pg.computeVertexNormals(); const plat=new THREE.Mesh(pg,new THREE.MeshStandardMaterial({color:"#b25a32",roughness:1,flatShading:true})); plat.position.y=-3.18; plat.receiveShadow=true; plat.castShadow=true; world.add(plat);
 for(let r=0;r<H;r++) for(let q=0;q<W;q++){ if(M.g[r][q]==="#"){ const rk=rockMesh(r*31+q*7); rk.position.copy(cell(r,q)); world.add(rk); rocks.push(rk); } }
 M.crystals.forEach(([r,q])=>{ const g=gemMesh(); g.position.copy(cell(r,q)); world.add(g); gems.push(g); });
 baseObj=null; if(M.base){ baseObj=baseMesh(); baseObj.position.copy(cell(M.base[0],M.base[1])); world.add(baseObj); }
 // камера
 const R=Math.max(W,H*1.1)*S; camDist=(R*1.08+6)*(camera.aspect<1.4?.86:1); camTarget.set(0,0,0); sun.position.set(-R-4,R+14,R*.9); sun.target.position.set(0,0,0);
 const sh=Math.max(W,H)*S*.75+2; Object.assign(sun.shadow.camera,{left:-sh,right:sh,top:sh,bottom:-sh}); sun.shadow.camera.updateProjectionMatrix();
 dress();
 resetRover();
}
let curR=0,curC=0,curD=0;
function resetRover(){ if(!M) return; rocketHome(); [curR,curC]=M.start; curD=ORDER.indexOf(M.dir); rover.position.copy(cell(curR,curC)); rover.rotation.set(0,-curD*Math.PI/2,0); roverBody.rotation.set(0,0,0); roverBody.position.set(0,0,0); rover.visible=true;
 gems.forEach(g=>{ g.visible=true; g.scale.setScalar(1); }); clearTracks(); }

// камера: обертання пальцем
let camDist=12, camYaw=.35, camPitch=.74; const camTarget=new THREE.Vector3(); let shake=0;
/* камера-оператор: під час програми їде за ровером нижче й ближче (видно обрій і меси), у фіналі дивиться на старт ракети */
let folK=0, camDir=null, camDirLast=null, dirK=0; const _cp=new THREE.Vector3(), _cl=new THREE.Vector3(), V0=new THREE.Vector3();
const ease=k=>k*k*(3-2*k);
function placeCam(t,dt){ dt=dt||.016; folK+=((running?1:0)-folK)*Math.min(1,dt*1.6); if(camDir) camDirLast=camDir; dirK+=((camDir?1:0)-dirK)*Math.min(1,dt*1.8);
 const y=camYaw+Math.sin(t*.15)*.03, d=camDist*(1-.34*folK), pt=camPitch+(Math.min(camPitch,.5)-camPitch)*folK;
 _cp.set(camTarget.x+Math.sin(y)*Math.cos(pt)*d, camTarget.y+Math.sin(pt)*d, camTarget.z+Math.cos(y)*Math.cos(pt)*d); _cl.copy(camTarget);
 if(dirK>.002&&camDirLast){ const e=ease(Math.min(1,dirK)); _cp.lerp(camDirLast.pos,e); _cl.lerp(camDirLast.look,e); }
 camera.position.copy(_cp); if(shake>0){ camera.position.x+=(Math.random()-.5)*shake; camera.position.y+=(Math.random()-.5)*shake; } camera.lookAt(_cl); }
let drag=null; const ray=new THREE.Raycaster(), ptr=new THREE.Vector2();
function pickCell(e){ const r=canvas.getBoundingClientRect(); ptr.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1); ray.setFromCamera(ptr,camera); const hit=ray.intersectObject(tiles); if(!hit.length) return null; return tiles.userData[hit[0].instanceId]; }
canvas.addEventListener("pointerdown",e=>{ drag={x:e.clientX,y:e.clientY,yaw:camYaw,pitch:camPitch,moved:false}; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove",e=>{ if(drag){ const dx=e.clientX-drag.x, dy=e.clientY-drag.y; if(Math.abs(dx)+Math.abs(dy)>6) drag.moved=true; if(drag.moved){ camYaw=drag.yaw-dx*.006; camPitch=Math.min(1.35,Math.max(.32,drag.pitch+dy*.004)); } return; }
 if(mode==="predict"&&!running){ const c=pickCell(e); if(c){ hoverM.visible=true; hoverM.position.copy(cell(c[0],c[1])).setY(.2); } else hoverM.visible=false; } });
canvas.addEventListener("pointerup",e=>{ const d=drag; drag=null; if(d&&!d.moved&&mode==="predict"&&!running){ const c=pickCell(e); if(c){ predSel=c; marker.visible=true; marker.position.copy(cell(c[0],c[1])).setY(.24); SFX.click(); $("#pred").textContent="✅ Обрано клітинку. Натисни «▶ Перевірити»."; updCount(); } } });
canvas.addEventListener("wheel",e=>{ camDist=Math.min(40,Math.max(6,camDist*(1+Math.sign(e.deltaY)*.08))); e.preventDefault(); },{passive:false});

function resize(){ const r=$("#stage").getBoundingClientRect(); renderer.setSize(r.width,r.height,false); camera.aspect=r.width/Math.max(1,r.height); camera.updateProjectionMatrix(); }
addEventListener("resize",resize);

/* ---------- анімації ---------- */
const tweens=[];
function tween(dur,fn){ return new Promise(res=>{ tweens.push({t:0,dur:dur/speed(),fn,res}); }); }
const wait=ms=>new Promise(r=>setTimeout(r,ms/speed()));
let storm=0, stormT=0;
const blk=n=>n+" "+(n%10===1&&n%100!==11?"блок":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"блоки":"блоків");
let chal=false; /* необов'язковий виклик «вклади в найкоротшу кількість блоків» (GameGene: обмежений ресурс) */
let last=performance.now();
function frame(now){ const dt=Math.min(.05,(now-last)/1000); last=now; const t=now/1000;
 for(let i=tweens.length-1;i>=0;i--){ const w=tweens[i]; w.t+=dt*1000; const k=Math.min(1,w.t/w.dur); w.fn(k); if(k>=1){ tweens.splice(i,1); w.res(); } }
 gems.forEach((g,i)=>{ if(!g.visible) return; g.children.forEach((m,j)=>{ if(m.isMesh) m.rotation.y=t*(1.2+j*.3); }); g.position.y=Math.sin(t*2+i)*.06; g.userData.glow.material.opacity=.55+Math.sin(t*3+i)*.2; });
 if(baseObj){ const on=(Math.sin(t*4)>0); baseObj.userData.bea.material.color.set(on?"#ff6b6b":"#5c1a1a"); baseObj.userData.bglow.visible=on; }
 for(let i=parts.length-1;i>=0;i--){ const P=parts[i]; P.t+=dt; const p=P.m.geometry.attributes.position; for(let j=0;j<P.v.length;j++){ P.v[j][1]-=dt*3; p.setXYZ(j,p.getX(j)+P.v[j][0]*dt,p.getY(j)+P.v[j][1]*dt,p.getZ(j)+P.v[j][2]*dt); } p.needsUpdate=true; P.m.material.opacity=1-P.t/P.life; if(P.t>P.life){ scene.remove(P.m); P.m.geometry.dispose(); parts.splice(i,1); } }
 // пил / буря
 stormT+= (storm-stormT)*dt*1.5; const wind=.4+stormT*9;
 for(let i=0;i<DUSTN;i++){ dustP[i*3]+=dt*wind*(1+(i%5)*.2); dustP[i*3+1]+=Math.sin(t+i)*dt*.1; if(dustP[i*3]>30) dustP[i*3]-=60; }
 dustG.attributes.position.needsUpdate=true; dust.material.size=.09+stormT*.2; dust.material.opacity=.45+stormT*.4;
 scene.fog.near=40-stormT*34; scene.fog.far=150-stormT*118; scene.fog.color.copy(HOR).lerp(new THREE.Color("#b86a3c"),stormT);
 camTarget.lerp(running?rover.position:V0,Math.min(1,dt*(running?2.4:1.5)));
 dustTick(dt); shake=Math.max(0,shake-dt*1.2); placeCam(t,dt);
 renderer.render(scene,camera); requestAnimationFrame(frame); }

async function aMove(r,c){ const a=rover.position.clone(), b=cell(r,c); SFX.move(); await tween(420,k=>{ const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; rover.position.lerpVectors(a,b,e); roverBody.position.y=Math.abs(Math.sin(k*Math.PI*3))*.03; wheels.forEach(w=>w.rotation.x-=.25); if(k>.05&&k<.95) wheelDust(); }); addTrack(a,b); }
async function aTurn(d,dir){ const a=rover.rotation.y, b=a-dir*Math.PI/2; SFX.turn(); await tween(300,k=>{ const e=k*k*(3-2*k); rover.rotation.y=a+(b-a)*e; wheels.forEach((w,i)=>w.rotation.x+=(i%2?1:-1)*.12*dir); if(Math.random()<.25) wheelDust(); }); }
async function aBump(r,c){ const a=rover.position.clone(), b=a.clone().lerp(cell(r,c),.3); await tween(180,k=>rover.position.lerpVectors(a,b,k*k)); SFX.bump(); shake=.35; burst(b.clone().setY(.6),"#ffb070",30,2.5,2,.8); roverBody.rotation.x=.25; await tween(380,k=>{ rover.position.lerpVectors(b,a,k); roverBody.rotation.x=.25*(1-k); }); }
async function aFall(r,c){ const a=rover.position.clone(), b=cell(r,c); SFX.fall(); await tween(380,k=>rover.position.lerpVectors(a,a.clone().lerp(b,.75),k)); const p=rover.position.clone(); await tween(900,k=>{ rover.position.set(p.x+(b.x-p.x)*k*.6,p.y-k*k*7,p.z+(b.z-p.z)*k*.6); roverBody.rotation.x=k*1.6; }); burst(rover.position.clone(),"#ffb070",40,3,3,1); }
async function aGem(i){ const g=gems[i]; if(!g) return; SFX.gem(); burst(g.position.clone().setY(.6),"#7ff3ff",36,2,3,1); const y0=g.position.y; await tween(350,k=>{ g.position.y=y0+k*1.2; g.scale.setScalar(1-k*.9); }); g.visible=false; g.position.y=y0; }
/* 🚀 фінал: камера стає біля ракети, запалення, дим, зліт у небо */
function rocketHome(){ camDir=null; const R0=rocketObj; if(!R0||!R0.userData.home) return; R0.position.copy(R0.userData.home); R0.userData.flame.visible=false; }
async function aLaunch(){ const R0=rocketObj; if(!R0||!R0.parent||!R0.userData.home) return; const home=R0.userData.home, wp=new THREE.Vector3(); R0.getWorldPosition(wp);
 const far=camera.aspect<1?1.35:1, cx=wp.x-8*far, cz=wp.z+6.5*far; const pos=new THREE.Vector3(cx,Math.max(wp.y+3.2,floorH(cx,cz)+1.6),cz);
 camDir={pos,look:wp.clone().add(new THREE.Vector3(0,3.4,0))}; await wait(900);
 SFX.launch(); const fl=R0.userData.flame; fl.visible=true; const base=()=>R0.getWorldPosition(wp).add(new THREE.Vector3(0,.3,0));
 await tween(800,k=>{ fl.scale.set(1+k*1.4,1.6+k*3,1); R0.position.y=home.y+Math.sin(k*60)*.03; shake=.18*k; for(let i=0;i<3;i++) puff(base().add(new THREE.Vector3((Math.random()-.5)*1.2,0,(Math.random()-.5)*1.2)),.9,.25,"#efe1d3",.55,3.2); });
 await tween(2300,k=>{ const e=k*k*(1.6-.6*k); R0.position.y=home.y+e*46; fl.scale.set(2.4,4.6+Math.sin(k*90)*.6,1); shake=.2*(1-k);
  const b=base(); puff(b.clone().add(new THREE.Vector3(0,-.6,0)),.7,-1.2,"#ffb347",.75,.6); if(k<.35) puff(b.clone().setY(home.y+.3).add(new THREE.Vector3((Math.random()-.5)*2,0,(Math.random()-.5)*2)),1.1,.2,"#efe1d3",.5,3.5);
  const lk=b.clone(); lk.y=Math.min(lk.y+2.6,home.y+15); camDir.look.lerp(lk,.25); });
 fl.visible=false; }
async function aWin(){ SFX.win(); if(baseObj){ for(let i=0;i<4;i++){ burst(baseObj.position.clone().setY(2+Math.random()),["#ffd43b","#7ff3ff","#ff8787","#b2f2bb"][i],50,3,4,1.6); await wait(220); } }
 const y0=rover.rotation.y; await tween(700,k=>{ rover.rotation.y=y0+k*Math.PI*2; roverBody.position.y=Math.sin(k*Math.PI)*.35; }); }

/* ================== РЕДАКТОР БЛОКІВ ================== */
let uid=1; const nid=()=>uid++;
function mk(t){ const x={id:nid(),t}; if(t==="mv") x.n=1; if(t==="rep") x.n=3; if(t==="if"||t==="ife") x.c=(KIT[K].conds||["rock"])[0]; if(t==="rep"||t==="if"||t==="ife"||t==="until") x.b=[]; if(t==="ife") x.e=[]; return x; }
function withIds(list){ return list.map(x=>{ const y=Object.assign({},x,{id:nid()}); if(x.b) y.b=withIds(x.b); if(x.e) y.e=withIds(x.e); return y; }); }
const LBL={mv:"вперед",tl:"поворот ↺ ліворуч",tr:"поворот ↻ праворуч",rep:"повторити",if:"якщо",ife:"якщо",until:"повторювати, поки не на базі"};
let prog=[], cursor=null, mode="build", L=null, MAPS=[], mi=0, running=false, abort=false, predSel=null, fails=0, spd=1;
const speed=()=>spd;
const nodeEl=new Map(); let slots=[];

function blockHTML(x,pal){
 const num=(v,kind)=>`<span class="num" data-num="${kind}" ${pal?"":`data-id="${x.id}"`}>${v}</span>`;
 const condSel=()=>`<select data-cond ${pal?"tabindex=-1":`data-id="${x.id}"`}>${(KIT[K].conds||["rock"]).map(c=>`<option value="${c}" ${c===x.c?"selected":""}>${COND[c]}</option>`).join("")}</select>`;
 const xb=pal?"":`<button class="x" type="button" data-del="${x.id}" aria-label="Видалити блок">✕</button>`;
 if(x.t==="mv") return KIT[K].num? `<div class="hd">вперед на ${num(x.n,"mv")} кр.${xb}</div>` : `<div class="hd">рухатися вперед 1 крок${xb}</div>`;
 if(x.t==="tl"||x.t==="tr") return `<div class="hd">${LBL[x.t]}${xb}</div>`;
 if(x.t==="rep") return `<div class="hd">повторити ${num(x.n,"rep")} разів${xb}</div><div class="mouth" data-list="b"></div><div class="ft"></div>`;
 if(x.t==="until") return `<div class="hd">🔁 повторювати, поки не на базі ⛺${xb}</div><div class="mouth" data-list="b"></div><div class="ft"></div>`;
 if(x.t==="if") return `<div class="hd">якщо ${condSel()} то${xb}</div><div class="mouth" data-list="b"></div><div class="ft"></div>`;
 if(x.t==="ife") return `<div class="hd">якщо ${condSel()} то${xb}</div><div class="mouth" data-list="b"></div><div class="mid">інакше</div><div class="mouth" data-list="e"></div><div class="ft"></div>`;
}
function renderPal(){ const P=$("#pal"); P.innerHTML="";
 const kit=KIT[K].blocks; const cats=[["Рух",["mv","tl","tr"]],["Керування",["rep","until","if","ife"]]];
 cats.forEach(([nm,ts])=>{ const have=ts.filter(t=>kit.includes(t)); if(!have.length) return; const h=document.createElement("div"); h.className="cat"; h.textContent=nm; P.appendChild(h);
  have.forEach(t=>{ const x=mk(t); const el=document.createElement("div"); el.className="blk "+t+(x.b?"":" simple"); el.dataset.pal=t; el.innerHTML=x.b?blockHTML(x,true):blockHTML(x,true).replace(/^<div class="hd">|<\/div>$/g,""); P.appendChild(el); }); });
}
function renderScript(){ const S0=$("#scr"); S0.innerHTML=""; nodeEl.clear(); slots=[];
 S0.classList.toggle("ro",mode==="predict");
 const hat=document.createElement("div"); hat.className="hat"; hat.textContent="🚩 коли натиснуто «Пуск»"; S0.appendChild(hat);
 const root=document.createElement("div"); S0.appendChild(root); renderList(prog,root);
 if(!cursor||!listAlive(cursor.list)) cursor={list:prog,idx:prog.length};
 markCursor(); updCount(); afterRender();
}
function listAlive(l){ if(l===prog) return true; let ok=false; (function walk(a){ a.forEach(x=>{ if(x.b===l||x.e===l) ok=true; if(x.b) walk(x.b); if(x.e) walk(x.e); }); })(prog); return ok; }
function renderList(list,el){
 const mkSlot=(i)=>{ const s=document.createElement("div"); s.className="slot"; s.dataset.si=slots.length; slots.push({list,idx:i,el:s}); el.appendChild(s); };
 list.forEach((x,i)=>{ mkSlot(i); const b=document.createElement("div"); b.className="blk "+x.t+(x.b?"":" simple"); b.dataset.id=x.id;
  if(x.b){ b.innerHTML=blockHTML(x); b.querySelectorAll(":scope>.mouth").forEach(m=>renderList(x[m.dataset.list],m)); }
  else b.innerHTML=blockHTML(x).replace(/^<div class="hd">|<\/div>$/g,"");
  nodeEl.set(x.id,b); b._node=x; b._list=list; el.appendChild(b); });
 mkSlot(list.length);
}
function markCursor(){ slots.forEach(s=>s.el.classList.toggle("cur",cursor&&s.list===cursor.list&&s.idx===cursor.idx)); }
function findNode(id,list=prog){ for(const x of list){ if(x.id===id) return {x,list}; for(const k of ["b","e"]) if(x[k]){ const f=findNode(id,x[k]); if(f) return f; } } return null; }
function updCount(){ const n=count(prog); const lim=L?limitOf(L):Infinity; const c=$("#cnt");
 if(mode==="predict"){ c.textContent=""; $("#go").textContent="▶ Перевірити"; $("#go").disabled=!predSel; return; }
 $("#go").textContent="▶ Пуск"; $("#go").disabled=false;
 c.textContent=`Блоків: ${n}`+(lim<Infinity?` / ліміт ${lim}`:""); c.classList.toggle("over",n>lim); chalChip(); }
function chalChip(){ let b=$("#chal"); const par=L&&L.sol&&!L.own&&mode!=="predict"?count(parse(L.sol)):0;
 if(!par){ if(b) b.hidden=true; return; }
 if(!b){ b=document.createElement("button"); b.type="button"; b.id="chal"; b.className="chal"; $("#cnt").after(b);
  b.onclick=()=>{ if(running) return; if(!L||!L.sol||L.own){ chal=false; chalChip(); return; } chal=!chal; SFX.click&&SFX.click(); chalChip(); toast(chal?`🎯 Виклик прийнято: вклади програму в ${blk(count(parse(L.sol)))}. Не вийде — рівень однаково зарахується.`:"Виклик вимкнено — грай як зручно.",3200); }; }
 b.hidden=false; b.setAttribute("aria-pressed",chal?"true":"false"); b.title="Необов'язковий виклик: програма не довша за найкоротшу. Без штрафів.";
 b.textContent=chal?`🎯 Виклик: ≤ ${blk(par)} ✓`:`🎯 Прийняти виклик: ≤ ${blk(par)}`; }
function insertAt(target,x){ target.list.splice(target.idx,0,x); cursor = x.b? {list:x.b,idx:0} : {list:target.list,idx:target.idx+1}; renderScript(); SFX.click(); }
function removeNode(x,list){ const i=list.indexOf(x); if(i>=0) list.splice(i,1); if(cursor&&cursor.list===list&&cursor.idx>i) cursor.idx--; }

// перетягування й дотики
// Пальцем: рух угору-вниз прокручує палітру чи програму (touch-action:pan-y у .blk), рух убік або утримання бере блок.
const HOLD_MS=300;
let dr=null;
function startDrag(x,y){ dr.moved=true; const r=dr.el.getBoundingClientRect(); const g=dr.el.cloneNode(true); g.classList.add("ghost"); g.style.width=Math.min(260,dr.el.offsetWidth)+"px"; document.body.appendChild(g); dr.g=g; dr.ox=dr.x-r.left; dr.oy=dr.y-r.top; g.style.left=(x-dr.ox)+"px"; g.style.top=(y-dr.oy)+"px"; if(dr.src==="scr") dr.el.style.opacity=.35; }
function endDrag(){ const d=dr; dr=null; clearTimeout(d.hold); if(d.g) d.g.remove(); slots.forEach(s=>s.el.classList.remove("hov")); d.el.style.opacity=""; return d; }
document.addEventListener("pointerdown",e=>{
 if(running||dr) return;
 const num=e.target.closest(".num[data-id]"); if(num){ openNum(num); e.preventDefault(); return; }
 if(e.target.closest("select,.x")) return;
 const slot=e.target.closest("#scr .slot"); if(slot&&mode!=="predict"){ const s=slots[+slot.dataset.si]; cursor={list:s.list,idx:s.idx}; markCursor(); return; }
 const mouth=e.target.closest("#scr .mouth"); if(mouth&&e.target===mouth&&mode!=="predict"){ const owner=mouth.parentElement._node; const l=owner[mouth.dataset.list]; cursor={list:l,idx:l.length}; markCursor(); return; }
 if(e.target.id==="scr"&&mode!=="predict"){ cursor={list:prog,idx:prog.length}; markCursor(); return; }
 const pb=e.target.closest("#pal .blk"); const sb=e.target.closest("#scr .blk");
 if(pb) dr={src:"pal",t:pb.dataset.pal,el:pb,x:e.clientX,y:e.clientY,moved:false};
 else if(sb&&mode!=="predict") dr={src:"scr",node:sb._node,list:sb._list,el:sb,x:e.clientX,y:e.clientY,moved:false};
 if(dr){ dr.id=e.pointerId; dr.t0=e.timeStamp; dr.touch=e.pointerType==="touch"; if(dr.touch) dr.hold=setTimeout(()=>{ if(dr&&!dr.moved) startDrag(dr.x,dr.y); },HOLD_MS); }
});
document.addEventListener("pointermove",e=>{ if(!dr||e.pointerId!==dr.id) return; const dx=e.clientX-dr.x,dy=e.clientY-dr.y;
 // на слабкому телефоні таймер утримання може випередити рух, що вже стався: звіряємо за часом самих дотиків
 if(dr.touch&&dr.moved&&!dr.far){ const ev=e.getCoalescedEvents?e.getCoalescedEvents():[], q=(ev.length?ev:[e]).find(c=>Math.hypot(c.clientX-dr.x,c.clientY-dr.y)>7);
  if(q){ dr.far=true; if(q.timeStamp-dr.t0<HOLD_MS&&Math.abs(q.clientY-dr.y)>=Math.abs(q.clientX-dr.x)){ endDrag(); return; } } }
 if(!dr.moved&&Math.hypot(dx,dy)>7){ if(dr.touch&&Math.abs(dy)>=Math.abs(dx)){ endDrag(); return; } clearTimeout(dr.hold); startDrag(e.clientX,e.clientY); }
 if(!dr.moved) return; e.preventDefault();
 dr.g.style.left=(e.clientX-dr.ox)+"px"; dr.g.style.top=(e.clientY-dr.oy)+"px";
 const sr=$("#scr").getBoundingClientRect(); let best=null,bd=1e9;
 if(e.clientX>sr.left&&e.clientX<sr.right&&e.clientY>sr.top&&e.clientY<sr.bottom){ const gx=e.clientX-dr.ox+12, gy=e.clientY-dr.oy+6;
  slots.forEach(s=>{ if(dr.src==="scr"&&dr.el.contains(s.el)) return; const r=s.el.getBoundingClientRect(); const d=Math.abs(gy-(r.top+r.height/2))+Math.max(0,r.left-gx)*.6+Math.max(0,gx-r.right)*.3; if(d<bd){bd=d;best=s;} }); }
 slots.forEach(s=>s.el.classList.toggle("hov",s===best)); dr.hov=best;
 // автопрокрутка
 if(e.clientY>sr.bottom-30) $("#scr").scrollTop+=8; else if(e.clientY<sr.top+30) $("#scr").scrollTop-=8;
},{passive:false});
// браузер забрав жест на прокрутку — блок лишається на місці
document.addEventListener("pointercancel",e=>{ if(dr&&e.pointerId===dr.id) endDrag(); });
// узятий блок веде палець, а не прокрутка
document.addEventListener("touchmove",e=>{ if(dr&&dr.moved&&e.cancelable) e.preventDefault(); },{passive:false});
document.addEventListener("contextmenu",e=>{ if(dr&&dr.touch) e.preventDefault(); });
document.addEventListener("pointerup",e=>{ if(!dr||e.pointerId!==dr.id) return; const d=endDrag();
 if(!d.moved){ if(d.src==="pal"){ insertAt(cursor,mk(d.t)); } return; }
 if(d.src==="pal"){ if(d.hov) insertAt({list:d.hov.list,idx:d.hov.idx},mk(d.t)); return; }
 // переміщення наявного блока
 if(!d.hov){ removeNode(d.node,d.list); renderScript(); SFX.click(); toast("🗑 Блок видалено"); return; }
 let idx=d.hov.idx; const same=d.hov.list===d.list, old=d.list.indexOf(d.node);
 d.list.splice(old,1); if(same&&idx>old) idx--; d.hov.list.splice(idx,0,d.node); cursor={list:d.hov.list,idx:idx+1}; renderScript(); SFX.click();
});
document.addEventListener("click",e=>{ const x=e.target.closest(".x[data-del]"); if(!x||running) return; const f=findNode(+x.dataset.del); if(f){ removeNode(f.x,f.list); renderScript(); SFX.click(); } });
document.addEventListener("change",e=>{ const s=e.target.closest("select[data-cond][data-id]"); if(!s) return; const f=findNode(+s.dataset.id); if(f) f.x.c=s.value; });
let popEl=null;
function openNum(el){ closePop(); const f=findNode(+el.dataset.id); if(!f) return; const vals=f.x.t==="mv"?[1,2,3,4,5,6,7,8,9]:[2,3,4,5,6,7,8,9,10,11,12,15,20];
 popEl=document.createElement("div"); popEl.className="pop"; popEl.innerHTML=vals.map(v=>`<button type="button" class="${v===f.x.n?"on":""}">${v}</button>`).join("");
 document.body.appendChild(popEl); const r=el.getBoundingClientRect(); const pw=popEl.offsetWidth, ph=popEl.offsetHeight;
 popEl.style.left=Math.max(6,Math.min(innerWidth-pw-6,r.left-20))+"px"; popEl.style.top=(r.bottom+ph+8>innerHeight? r.top-ph-6 : r.bottom+6)+"px";
 popEl.onclick=ev=>{ const b=ev.target.closest("button"); if(!b) return; f.x.n=+b.textContent; closePop(); renderScript(); SFX.click(); };
 setTimeout(()=>document.addEventListener("pointerdown",outPop),0); }
function outPop(e){ if(popEl&&!popEl.contains(e.target)) closePop(); }
function closePop(){ if(popEl){ popEl.remove(); popEl=null; } document.removeEventListener("pointerdown",outPop); }

/* ================== РІВНІ ================== */
const AB="АБВГ";
function toast(t,ms){ const el=$("#toast"); el.textContent=t; clearTimeout(toast.h); toast.h=setTimeout(()=>el.textContent="",ms||2600); }
function sayText(){ return L.say.replace("{lim}",limitOf(L)); }
function loadLevel(i,own){ FREE=false; levelT0=performance.now(); rocketHome(); if(!own){ LI=i; const cur=ls.get("kos-cur",{}); cur[K]=i; ls.set("kos-cur",cur); ls.set("kos-k",K); }
 L=own||LEVELS[K][i]; MAPS=mapsOf(L); mi=0; fails=0; predSel=null; marker.visible=false; hoverM.visible=false; $("#hint").hidden=true;
 mode=L.t==="predict"?"predict":"build";
 prog = L.t==="predict"? withIds(parse(L.prog)) : L.t==="fix"? withIds(parse(L.bug)) : [];
 cursor=null;
 const kind={build:"Місія",fix:"🐞 Знайди помилку",predict:"🔮 Передбач",boss:"⚡ БОС"}[L.t];
 $("#tkind").innerHTML=L.own?(L.own.author?"🛠 Свій рівень · перевірка автором":"🎁 Рівень від друга"):`Рівень ${i+1} з 10 · ${L.t==="boss"?'<span class="boss">'+kind+'</span>':kind}`+(MAPS.length>1?` · ${MAPS.length} карти`:"");
 $("#tname").textContent=L.n; $("#tsay").textContent=sayText(); $("#lvb").innerHTML=L.own?'🛠 <span id="lvn">свій</span>':'🗺️ <span id="lvn">'+(i+1)+'</span>/10';
 $("#pal").hidden=mode==="predict"; $("#pred").hidden=mode!=="predict"; $("#pred").textContent="👆 Натисни на карті клітинку, де зупиниться ровер";
 $("#clr").hidden=mode==="predict";
 storm=L.t==="boss"?1:0;
 chal=false;
 renderPal(); renderScript(); showMap(0); renderTabs(); applyView();
}
function showMap(i){ mi=i; buildWorld(MAPS[i]); renderTabs(); }
function renderTabs(st){ const T=$("#tabs"); if(MAPS.length<2){ T.innerHTML=""; return; }
 T.innerHTML=MAPS.map((_,i)=>`<button type="button" data-map="${i}" class="${i===mi?"on":""} ${st&&st[i]||""}">Карта ${AB[i]}</button>`).join("");
 T.querySelectorAll("button").forEach(b=>b.onclick=()=>{ if(!running) showMap(+b.dataset.map); }); }

const GLW={edge:"з'їхав з плато",rock:"врізався в скелю",nobase:"не доїхав до бази",gems:"зібрав не всі кристали",loop:"програма по колу"};
const glInit=()=>window.GL&&GL.init({id:"kosmos",title:"Космодиспетчер",k:K,set:K+" клас",total:LEVELS[K].length,unit:"рівнів"});
const glLv=o=>window.GL&&GL.lv(LI,o);
const WHY={edge:"Ровер з'їхав з плато! 😱 Подивись, куди він дивився перед кроком.",rock:"Бум! 💥 Ровер врізався в скелю.",nobase:"Програма закінчилась, а ровер ще не на базі ⛺.",gems:"Не всі кристали 💎 зібрано.",loop:"Програма не закінчується — ровер ходить по колу 🔄. Перевір умову."};
async function play(){
 if(FREE) return playFree();
 if(running) return; closePop();
 if(mode!=="predict"){
  if(!prog.length){ toast("Спершу додай блоки з лівої колонки 👈"); return; }
  const n=count(prog), lim=limitOf(L); if(n>lim){ toast(`⚡ Буря! Зв'язок витримає лише ${lim} блоків, а в тебе ${n}. Скороти програму.`,3800); SFX.lose(); return; }
 } else if(!predSel){ toast("Спершу натисни клітинку на карті 👆"); return; }
 running=true; abort=false; document.body.classList.add("running"); $("#go").disabled=true; runSteps=0;
 const st=[]; let allOk=true, failInfo=null;
 for(let i=0;i<MAPS.length;i++){
  if(i!==mi||i>0) showMap(i); else resetRover();
  renderTabs(st); await wait(250);
  const res=run(MAPS[i],prog);
  const ok=await animate(res); runSteps+=res.steps.filter(x=>x.k==="mv").length;
  if(abort){ running=false; document.body.classList.remove("running"); clearRun(); resetRover(); updCount(); return; }
  if(mode==="predict"){ const hit=res.end[0]===predSel[0]&&res.end[1]===predSel[1]; finish(hit?"pred-ok":"pred-bad",res); return; }
  st[i]=res.ok?"ok":"bad"; renderTabs(st);
  if(!res.ok){ allOk=false; failInfo={i,res}; break; }
  if(i<MAPS.length-1){ toast(`✅ Карта ${AB[i]} пройдена! Тепер та сама програма на карті ${AB[i+1]}…`); await wait(1100); }
 }
 finish(allOk?"win":"fail",failInfo);
}
function clearRun(){ nodeEl.forEach(el=>el.classList.remove("run","yes","no")); }
async function animate(res){ let prevEl=null;
 for(const s of res.steps){ if(abort) return false;
  const el=nodeEl.get(s.node.id); if(prevEl&&prevEl!==el) prevEl.classList.remove("run"); if(el){ el.classList.add("run"); prevEl=el; if(view==="blocks") el.scrollIntoView({block:"nearest",behavior:"smooth"}); }
  showStep(s.node);
  if(s.k==="mv"){ await aMove(s.r,s.c); curR=s.r; curC=s.c; if(s.gem!=null) await aGem(s.gem); }
  else if(s.k==="turn"){ await aTurn(s.d,s.dir); curD=s.d; }
  else if(s.k==="bump") await aBump(s.to[0],s.to[1]);
  else if(s.k==="fall") await aFall(s.to[0],s.to[1]);
  else if(s.k==="test"){ el&&el.classList.add(s.v?"yes":"no"); await wait(260); el&&el.classList.remove("yes","no"); }
  else await wait(160);
 }
 if(prevEl) prevEl.classList.remove("run"); showStep(null); return res.ok; }

/* Кілька правильних розв'язків (GameGene: «кілька правильних шляхів»): рахуємо різні програми, що пройшли рівень */
function solLine(n,par){ let A=[]; const key="kos-sol-"+K+"-"+LI; try{ A=JSON.parse(localStorage.getItem(key)||"[]"); }catch(e){}
 const sig=ser(prog), fresh=A.indexOf(sig)<0; if(fresh){ A.push(sig); try{ localStorage.setItem(key,JSON.stringify(A.slice(-12))); }catch(e){} }
 const jig=`<span aria-hidden="true" style="display:inline-block;width:18px;height:18px;vertical-align:-3px;background:#5b3cc4;-webkit-mask:url(/site/img/gi/jigsaw-piece.svg) center/contain no-repeat;mask:url(/site/img/gi/jigsaw-piece.svg) center/contain no-repeat"></span> `;
 let t=jig+(A.length>1?(fresh?`Новий спосіб! Ти знайшов уже <b>${A.length}</b> ${A.length<5?"різні програми":"різних програм"} для цього рівня.`:`Цю програму ти вже знаходив. Різних способів у тебе: <b>${A.length}</b>.`):`Існує й інший шлях? Спробуй — кожна нова правильна програма рахується.`);
 if(chal){ if(n<=par){ let b=0; try{ b=+localStorage.getItem("kos-badge-thrifty")||0; localStorage.setItem("kos-badge-thrifty",b+1); }catch(e){} t+=`<br><span aria-hidden="true" style="display:inline-block;width:20px;height:20px;vertical-align:-4px;background:#e8590c;-webkit-mask:url(/site/img/gi/trophy.svg) center/contain no-repeat;mask:url(/site/img/gi/trophy.svg) center/contain no-repeat"></span> Виклик виконано! Значок «Ощадливий диспетчер» (уже ${b+1}).`; }
  else t+=`<br>🎯 Виклик ще попереду: у тебе ${blk(n)}, ціль — ${par}. Рівень однаково зараховано.`; }
 return `<p class="sols">${t}</p>`; }
let levelT0=performance.now(), runSteps=0;
const fmtT=sec=>{ sec=Math.max(1,Math.round(sec)); return Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0"); };
const stepW=n=>n%10===1&&n%100!==11?"крок":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"кроки":"кроків";
function score3(key,n,nCap,st,t){ const B=ls.get("kos-best",{}), old=B[key]||null, nw={st:old?Math.min(old.st,st):st,t:old?Math.min(old.t,t):t}; B[key]=nw; ls.set("kos-best",B);
 const rec=old&&(st<old.st||t<old.t-.5);
 return `<div class="sc3"><div><b>🧱 ${n}</b><small>${nCap}</small></div><div><b>👣 ${st}</b><small>${stepW(st)} ровера${old?`<br>рекорд ${old.st}`:""}</small></div><div><b>⏱ ${fmtT(t)}</b><small>час${old?`<br>рекорд ${fmtT(old.t)}`:""}</small></div></div>${rec?'<p class="rec">🏅 Новий особистий рекорд!</p>':""}`; }
function starsFor(){ if(!L.sol) return 3; const n=count(prog), par=count(parse(L.sol)); if(L.t==="fix") return n<=par?3:2; return n<=par?3:n<=par+2?2:1; }
async function finish(kind,info){
 let html="";
 if(kind==="win"&&L.own){ await aWin(); html=ownWin(); }
 else if(kind==="win"){ await aWin(); await aLaunch(); const s=starsFor(); glLv({ok:true,s}); const arr=starsOf(K); const prev=arr[LI]||0; arr[LI]=Math.max(prev,s); ls.set("kos-save",SAVE);
  const par=count(parse(L.sol)); const n=count(prog);
  html=`<div class="stars">${"⭐".repeat(s)}${"<s>⭐</s>".repeat(3-s)}</div><h2>${L.t==="boss"?"🏆 Бурю подолано!":"Місію виконано!"}</h2>
   ${score3(K+"-"+LI,n,blk(n).replace(/^\d+ /,"")+`<br>найкоротша ${par}`,runSteps,(performance.now()-levelT0)/1000)}
   <p>${s<3?"Можна коротше. Спробуєш?":"Найкоротша програма — ти справжній космодиспетчер! 🚀"}</p>
   ${LI===9?`<p>🎉 Ти пройшов усі рівні ${K} класу! Спробуй наступний клас угорі.</p>`:""}
   ${solLine(n,par)}
   <div class="row"><button type="button" data-a="again">🔁 Спробуй ще</button>${LI<9?`<button type="button" class="pr" data-a="next">Далі ▶</button>`:`<button type="button" class="pr" data-a="map">🗺️ Рівні</button>`}</div>`;
 } else if(kind==="pred-ok"||kind==="pred-bad"){ const ok=kind==="pred-ok"; if(ok) await aWin(); else SFX.lose();
  const arr=starsOf(K); arr[LI]=Math.max(arr[LI]||0, ok?(fails?2:3):1); ls.set("kos-save",SAVE); glLv(ok?{ok:true,s:fails?2:3}:{ok:false,why:"хибне передбачення"}); if(!ok) fails++;
  html=`<div class="stars">${ok?"⭐".repeat(fails?2:3)+(fails?"<s>⭐</s>":""):"⭐<s>⭐</s><s>⭐</s>"}</div><h2>${ok?"Влучно передбачив! 🔮":"Ровер зупинився деінде"}</h2>
   <p>${ok?"Ти виконав програму в голові — так роблять справжні програмісти.":"Жовте кільце — твоя відповідь, а ровер стоїть там, де справді закінчилась програма. Пройди її ще раз крок за кроком."}</p>
   <div class="row">${ok?"":`<button type="button" data-a="again">🔁 Спробувати ще</button>`}<button type="button" class="pr" data-a="next">Далі ▶</button></div>`;
 } else { fails++; SFX.lose(); const r=info.res; if(!L.own) glLv({ok:false,why:GLW[r.fail.why]||r.fail.why}); let why=WHY[r.fail.why]; if(r.fail.why==="gems") why=`Не всі кристали 💎 зібрано — лишилось ${MAPS[info.i].crystals.length-r.got}.`;
  html=`<h2>Ой! 😬</h2><p>${MAPS.length>1?`<b>Карта ${AB[info.i]}:</b> `:""}${why}</p>${fails>=2?`<p style="color:#7a4b00">💡 Є підказка — кнопка 💡 внизу.</p>`:""}<div class="row"><button type="button" class="pr" data-a="fix">🔧 Виправити програму</button></div>`;
  if(fails>=2) $("#hint").hidden=false; }
 const ov=$("#ov"); ov.innerHTML=`<div class="cd">${html}</div>`; ov.hidden=false;
 ov.onclick=e=>{ const b=e.target.closest("button[data-a]"); if(!b) return; const a=b.dataset.a; ov.hidden=true; running=false; rocketHome(); if(a==="again") levelT0=performance.now(); document.body.classList.remove("running"); clearRun();
  if(a==="next") loadLevel(Math.min(9,LI+1)); else if(a==="map") openMap(); else if(a==="own") ownEdit(); else if(a==="back") loadLevel(LI); else if(a==="copy"){ ownCopy(); ov.hidden=false; } else { if(mi!==0) showMap(0); else resetRover(); if(a==="again"&&mode==="predict"){ predSel=null; marker.visible=false; $("#pred").textContent="👆 Натисни на карті клітинку, де зупиниться ровер"; } updCount(); } };
}
function hint(){ if(FREE){ toast("🌿 Пиши короткі програми на 2–3 блоки: запусти, подивись, куди приїхав, і допиши наступну.",4200); return; } if(!L.sol){ const ov=$("#ov"); ov.innerHTML=`<div class="cd"><h2>💡 Підказка</h2><p>Це твій рівень — ти знаєш дорогу! Прокрути маршрут пальцем по карті й збери всі кристали 💎.</p><div class="row"><button type="button" class="pr">Зрозуміло</button></div></div>`; ov.hidden=false; ov.onclick=e=>{ if(e.target.closest("button")) ov.hidden=true; }; return; } const sol=parse(L.sol); const par=count(sol); const first=sol[0]; const nm=first.t==="mv"?"вперед":first.t==="rep"?"повторити "+first.n+" разів":first.t==="until"?"повторювати, поки не на базі":first.t.startsWith("if")?"якщо "+COND[first.c]:LBL[first.t];
 const t = L.t==="fix" ? "Помилка лише в одному блоці. Прокрути програму в голові й порівняй з картою: де ровер повертає не туди?" : L.t==="predict" ? "Візьми палець і пройди по карті крок за кроком, повторюючи блоки." : `Найкоротший розв'язок має ${par} ${par<5?"блоки":"блоків"} і починається з блоку «${nm}».`;
 const ov=$("#ov"); ov.innerHTML=`<div class="cd"><h2>💡 Підказка</h2><p>${t}</p><div class="row"><button type="button" class="pr" data-a="ok">Зрозуміло</button></div></div>`; ov.hidden=false; ov.onclick=e=>{ if(e.target.closest("button")) ov.hidden=true; }; }
function openMap(){ const arr=starsOf(K), um=unlockedMax(); const ov=$("#ov");
 ov.innerHTML=`<div class="cd"><h2>🗺️ Рівні · ${K} клас</h2><p>Пройди рівень — відкриється наступний. ⚡ — пилові бурі-боси.</p><div class="lvls">${LEVELS[K].map((l,i)=>`<button type="button" class="lv ${l.t==="boss"?"boss":""} ${i>um?"lock":""} ${i===LI?"cur":""}" data-l="${i}" ${i>um?"disabled":""}>${i>um?"🔒":l.t==="boss"?"⚡"+(i+1):i+1}<small>${arr[i]?"⭐".repeat(arr[i]):l.t==="predict"?"🔮":l.t==="fix"?"🐞":"·"}</small></button>`).join("")}</div>
 <p style="font-size:14px;color:#5c6375">Зірок: ${arr.reduce((a,b)=>a+(b||0),0)} з 30</p><div class="row"><button type="button" data-a="close">Закрити</button><button type="button" data-a="own">🛠 Свій рівень</button><button type="button" data-a="friend">🎁 Рівень друга</button><button type="button" class="frb" data-a="free">🌿 Вільно</button></div></div>`;
 ov.hidden=false; ov.onclick=e=>{ const b=e.target.closest("button"); if(!b) return; ov.hidden=true; if(b.dataset.l!=null){ setMode("mis"); loadLevel(+b.dataset.l); } else if(b.dataset.a==="free") loadFree(); else if(b.dataset.a==="own") ownEdit(); else if(b.dataset.a==="friend") ownFriend(); };
}

/* ================= 🌿 ВІЛЬНО: відкрита планета без рівнів, зірок і оцінок =================
   Сектор 7×7: кристали, скелі й база. Ровер їде з того місця, де зупинився, програму можна запускати скільки завгодно. */
let FREE=false, FR=Object.assign({sec:1,gems:0},ls.get("kos-free",{})), freeRuns=0, freeSteps=0, freeT0=0, freeL=null;
const setMode=m=>{ try{ sessionStorage.setItem("kos-mode",m); }catch(e){} };
function genSector(){ for(let tr=0;tr<60;tr++){ const N=7, g=[...Array(N)].map(()=>Array(N).fill(".")); const rnd=n=>Math.floor(Math.random()*n);
  const nr=7+rnd(5); for(let i=0;i<nr;i++) g[rnd(N)][rnd(N)]="#";
  const free=[]; g.forEach((row,r)=>row.forEach((ch,c)=>{ if(ch===".") free.push([r,c]); })); if(free.length<12) continue;
  const st=free[rnd(free.length)], seen=new Set([st+""]), q=[st]; while(q.length){ const [r,c]=q.shift(); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ const rr=r+a,cc=c+b; if(rr>=0&&cc>=0&&rr<N&&cc<N&&g[rr][cc]==="."&&!seen.has([rr,cc]+"")){ seen.add([rr,cc]+""); q.push([rr,cc]); } }); }
  const reach=[...seen].map(x=>x.split(",").map(Number)).filter(([r,c])=>r!==st[0]||c!==st[1]); if(reach.length<9) continue;
  for(let i=reach.length-1;i>0;i--){ const j=rnd(i+1); [reach[i],reach[j]]=[reach[j],reach[i]]; }
  g[st[0]][st[1]]="R"; g[reach[0][0]][reach[0][1]]="B"; for(let i=1;i<=4;i++) g[reach[i][0]][reach[i][1]]="c";
  return {n:"Відкрита планета",t:"build",m:g.map(r=>r.join("")),d:ORDER[rnd(4)],sol:null,free:true,say:""}; }
 return {n:"Відкрита планета",t:"build",m:["R..c...",".#...#.","..c....","...#.c.",".#.....","c...#..","...B..."],d:"E",sol:null,free:true,say:""}; }
function freeHead(){ $("#tkind").textContent=`🌿 Вільно · сектор ${FR.sec} · усього 💎 ${FR.gems}`; }
function loadFree(again){ setMode("free"); FREE=true; rocketHome(); if(!again||!freeL) freeL=genSector(); L=freeL; MAPS=mapsOf(L); mi=0; fails=0; predSel=null; marker.visible=false; hoverM.visible=false; $("#hint").hidden=true;
 mode="build"; cursor=null; storm=0; chal=false; freeRuns=0; freeSteps=0; freeT0=performance.now();
 freeHead(); $("#tname").textContent="Відкрита планета"; $("#tsay").textContent="Збери всі кристали 💎 сектора. Ровер їде з того місця, де зупинився, тож програму можна дописувати й запускати скільки хочеш.";
 $("#lvb").innerHTML='🌿 <span id="lvn">∞</span>'; $("#pal").hidden=false; $("#pred").hidden=true; $("#clr").hidden=false;
 renderPal(); renderScript(); showMap(0); renderTabs(); applyView(); }
const FWHY={edge:"Ровер з'їхав з плато! 😱 Рятувальники повернули його туди, звідки стартувала програма.",rock:"Бум! 💥 Попереду скеля. Ровер стоїть перед нею.",loop:"Програма не закінчується 🔄. Перевір умову."};
async function playFree(){ if(running) return; closePop(); if(!prog.length){ toast("Спершу додай блоки з лівої колонки 👈"); return; }
 running=true; abort=false; document.body.classList.add("running"); $("#go").disabled=true; freeRuns++;
 const pre=[curR,curC,curD], Mx=Object.assign({},M,{start:[curR,curC],dir:ORDER[curD],crystals:M.crystals.map((q,i)=>gems[i]&&gems[i].visible?q:[-9,-9])});
 const before=gems.filter(g=>g.visible).length, res=run(Mx,prog); await animate(res);
 const moved=res.steps.filter(x=>x.k==="mv").length; freeSteps+=moved;
 const left=gems.filter(g=>g.visible).length, got=before-left; if(got>0){ FR.gems+=got; ls.set("kos-free",FR); freeHead(); }
 const done=()=>{ running=false; document.body.classList.remove("running"); clearRun(); updCount(); };
 if(abort||(res.fail&&res.fail.why==="edge")){ [curR,curC,curD]=pre; rover.position.copy(cell(curR,curC)); rover.rotation.set(0,-curD*Math.PI/2,0); roverBody.rotation.set(0,0,0); roverBody.position.set(0,0,0); }
 if(abort){ done(); return; }
 if(left===0){ await aWin(); await aLaunch(); const n=count(prog);
  const html=`<div style="font-size:44px">🌿🪐</div><h2>Сектор ${FR.sec} досліджено!</h2>${score3("free",n,blk(n).replace(/^\d+ /,"")+`<br>запусків ${freeRuns}`,freeSteps,(performance.now()-freeT0)/1000)}
   <p>Усього кристалів на планеті: <b>💎 ${FR.gems}</b>. Далі — новий сектор з іншими скелями.</p><div class="row"><button type="button" data-a="again">🔁 Спробуй ще</button><button type="button" class="pr" data-a="next">Далі ▶</button></div>`;
  FR.sec++; ls.set("kos-free",FR); const ov=$("#ov"); ov.innerHTML=`<div class="cd">${html}</div>`; ov.hidden=false;
  ov.onclick=e=>{ const b=e.target.closest("button[data-a]"); if(!b) return; ov.hidden=true; done(); if(b.dataset.a==="again"){ FR.sec=Math.max(1,FR.sec-1); ls.set("kos-free",FR); loadFree(true); } else loadFree(); };
  return; }
 done(); if(res.fail&&FWHY[res.fail.why]) toast(FWHY[res.fail.why],3400); else toast(got?`💎 +${got}! Лишилось ${left}. Допиши програму й запускай далі.`:`Лишилось 💎 ${left}. Ровер чекає нової програми.`,3000); }
function modeAsk(first){ const ov=$("#ov");
 ov.innerHTML=`<div class="cd"><div style="font-size:54px">🚀🪐</div><h2>Космодиспетчер</h2>${first?`<p>Ти — диспетчер місії на Марсі. Марсохід виконує лише те, що написано в програмі. 👈 Склади програму з блоків і тисни <b>▶ Пуск</b>.</p>`:`<p>Як граємо сьогодні?</p>`}
  <div class="modes"><button type="button" class="pr" data-a="mis"><b>🎯 Місії</b><small>10 рівнів ${K} класу, зірки й пилова буря</small></button><button type="button" data-a="free"><b>🌿 Вільно</b><small>Відкрита планета: збирай кристали без рівнів і оцінок</small></button></div>
  <p style="font-size:14px;color:#5c6375;margin-top:10px">Карту можна обертати пальцем або мишею.</p></div>`;
 ov.hidden=false; ov.onclick=e=>{ const b=e.target.closest("button[data-a]"); if(!b) return; ov.hidden=true; if(b.dataset.a==="free") loadFree(); else setMode("mis"); }; }

/* ================= 🛠 СВІЙ РІВЕНЬ (як «майстерня островів»: намалюй → пройди сам → код другові) ================= */
const OWNT=[[".","⬜","ґрунт"],["#","🪨","скеля"],["c","💎","кристал"],["R","🚀","старт"],["B","⛺","база"]];
/* грубі слова шукаємо по словах, а не в злитому рядку: інакше не проходили звичайні імена («Глеб А»). Розбите пробілами чи крапками («с у к а», «ху.й») теж ловимо */
const BAD=/^(ні|на|по|о|до|а)?ху[йяєїе]|пизд|бля[дт]|^бля$|^(за|на|у|ви|вы|по|про|от|від|роз|до)?[єеёї]б[аиіуло]|^(по)?су(к|ч)[аиі]$|^мудак|гандон|п[іи]дор|^підар|дебіл|^лох(и|а|у|ів)?$|^срак|^жоп|гівн|говн|шлюх|^курв|fuck|shit|bitch|^dick$/;
function rude(t){var T=String(t||"").toLowerCase().split(/\s+/).map(function(w){return w.replace(/[^a-zа-яіїєґё]/g,"")}).filter(Boolean),o=T.slice(),s="";String(t||"").toLowerCase().split(/[^a-zа-яіїєґё]+/).concat("---").forEach(function(w){if(!w)return;if(w!=="---")o.push(w);if(w.length<3)s+=w;else{if(s)o.push(s);s=""}});T.forEach(function(w,i){var n=T[i+1];if(n&&w.length<4&&n.length<4)o.push(w+n)});return o.some(function(w){return BAD.test(w)})}
const cleanName=t=>{ t=String(t||"").replace(/[<>"`]/g,"").replace(/\s+/g," ").trim().slice(0,30); return !t||rude(t)?"Мій рівень":t; };
const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d=t=>JSON.parse(decodeURIComponent(escape(atob(String(t).replace(/-/g,"+").replace(/_/g,"/")))));
function ser(list){ return list.map(x=>x.t==="mv"?"F"+(x.n>1?x.n:""):x.t==="tl"?"L":x.t==="tr"?"R":x.t==="rep"?`[${x.n} ${ser(x.b)}]`:x.t==="until"?`*{${ser(x.b)}}`:x.t==="if"?`?${x.c}{${ser(x.b)}}`:`?${x.c}{${ser(x.b)}}{${ser(x.e||[])}}`).join(" "); }
/* перевірка карти: один старт, одна база, до 6 кристалів, і до бази та кристалів можна доїхати */
function ownCheck(o){ const g=o.m, H=g.length, W=g[0].length; let R=0,B=0,c=0,st=null; const need=[];
 g.forEach((row,y)=>[...row].forEach((ch,x)=>{ if(ch==="R"){R++;st=[y,x]} if(ch==="B"){B++;need.push([y,x])} if(ch==="c"){c++;need.push([y,x])} }));
 if(R!==1) return "Постав рівно один старт 🚀"; if(B!==1) return "Постав рівно одну базу ⛺"; if(c>6) return "Не більше 6 кристалів 💎";
 const seen=new Set([st+""]), q=[st]; while(q.length){ const [y,x]=q.shift(); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dy,dx])=>{ const ny=y+dy,nx=x+dx; if(ny<0||nx<0||ny>=H||nx>=W||g[ny][nx]==="#"||seen.has(ny+","+nx)) return; seen.add(ny+","+nx); q.push([ny,nx]); }); }
 if(need.some(p=>!seen.has(p+""))) return "До бази чи кристала не доїхати — скелі 🪨 перекрили дорогу";
 return null; }
function ownValid(o){ try{ if(!o||!Array.isArray(o.m)||o.m.length<2||o.m.length>9) return false; const W=o.m[0].length; if(W<2||W>10||!o.m.every(r=>typeof r==="string"&&r.length===W&&/^[.#cRB]+$/.test(r))) return false; if(!ORDER.includes(o.d)) return false; if(o.s) parse(o.s); return !ownCheck(o); }catch(e){ return false; } }
function ownLevel(o,author){ return {n:cleanName(o.n),t:"build",d:o.d,m:o.m,sol:o.s||null,own:{author,o},
 say:author?"Це твій рівень. Пройди його сам — тоді отримаєш посилання для друга.":`Друг створив цей рівень${o.s?` і пройшов його за ${blk(count(parse(o.s)))}`:""}. Доведи ровер до бази ⛺ і збери всі кристали 💎!`}; }
function ownCss(){ if($("#ownCss")) return; const st=document.createElement("style"); st.id="ownCss"; st.textContent=`.own{max-width:640px!important}.own .tools{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0}.own .tools button{min-width:0;padding:8px 10px}.own .tools button[aria-pressed=true]{outline:3px solid #ffb020;background:#fff4d6}
.own .gr{display:grid;gap:3px;margin:8px auto;width:min(100%,460px)}.own .gr button{aspect-ratio:1;border:0;border-radius:8px;font-size:clamp(14px,4vw,24px);padding:0;min-width:0;min-height:0;background:#f3d9c4;cursor:pointer;line-height:1}.own .gr button.r{background:#8d6e63}.own .gr button:focus-visible{outline:3px solid #2f5bea}
.own .sz{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;font-size:14px}.own input,.own select,.own textarea{font:inherit;padding:6px 8px;border:1px solid #dfe4ee;border-radius:10px;max-width:100%}.own .er{color:#c92a2a;font-weight:800;min-height:1.3em;font-size:14px}.own .lnk{width:100%;box-sizing:border-box;font-size:13px}`; document.head.appendChild(st); }
const DARR={N:"⬆️",E:"➡️",S:"⬇️",W:"⬅️"};
function ownEdit(){ if(running) return; ownCss(); const ov=$("#ov");
 let o=ls.get("kos-own",null); if(!o||!ownValid(o)&&!(o&&Array.isArray(o.m))) o={n:"",d:"E",m:["R.....","......","..##..","......","....cB"]};
 let tool="#"; const grid=()=>o.m.map(r=>[...r]);
 const draw=()=>{ const g=grid(), H=g.length, W=g[0].length;
  ov.innerHTML=`<div class="cd own"><h2>🛠 Свій рівень</h2><p style="font-size:14px">Обери інструмент і клацай клітинки. Натисни 🚀 ще раз — ровер повернеться. Потім <b>пройди рівень сам</b> — і отримаєш посилання для друга.</p>
  <div class="sz"><label>Назва <input id="oN" maxlength="30" value="${(o.n||"").replace(/"/g,"&quot;")}" placeholder="Мій рівень"></label>
   <label>Ширина <select id="oW">${[4,5,6,7,8].map(n=>`<option ${n===W?"selected":""}>${n}</option>`).join("")}</select></label>
   <label>Висота <select id="oH">${[3,4,5,6,7].map(n=>`<option ${n===H?"selected":""}>${n}</option>`).join("")}</select></label></div>
  <div class="tools" role="radiogroup" aria-label="Інструмент">${OWNT.map(([ch,e,n])=>`<button type="button" data-t="${ch}" aria-pressed="${ch===tool}">${e} ${n}</button>`).join("")}</div>
  <div class="gr" style="grid-template-columns:repeat(${W},1fr)">${g.map((row,y)=>row.map((ch,x)=>`<button type="button" data-y="${y}" data-x="${x}" class="${ch==="#"?"r":""}" aria-label="рядок ${y+1}, стовпець ${x+1}: ${(OWNT.find(t=>t[0]===ch)||OWNT[0])[2]}">${ch==="R"?DARR[o.d]:ch==="B"?"⛺":ch==="c"?"💎":ch==="#"?"🪨":""}</button>`).join("")).join("")}</div>
  <div class="er" id="oE" role="status"></div>
  <div class="row"><button type="button" data-a="x">Закрити</button><button type="button" data-a="clr">🧹 Очистити</button><button type="button" class="pr" data-a="test">▶ Пройти самому</button></div></div>`;
  ov.hidden=false; };
 const save=()=>{ o.n=($("#oN")||{}).value||o.n; ls.set("kos-own",o); };
 draw();
 ov.onclick=e=>{ const b=e.target.closest("button"); if(!b) return;
  if(b.dataset.t){ tool=b.dataset.t; save(); draw(); return; }
  if(b.dataset.y!=null){ const g=grid(), y=+b.dataset.y, x=+b.dataset.x, was=g[y][x];
   if(tool==="R"&&was==="R"){ o.d=ORDER[(ORDER.indexOf(o.d)+1)%4]; }
   else { if(tool==="R"||tool==="B") g.forEach(r=>r.forEach((c,i)=>{ if(c===tool) r[i]="."; })); g[y][x]=was===tool&&tool!=="."?".":tool; o.m=g.map(r=>r.join("")); }
   save(); draw(); const nb=ov.querySelector(`[data-y="${y}"][data-x="${x}"]`); nb&&nb.focus(); return; }
  const a=b.dataset.a; save();
  if(a==="x"){ ov.hidden=true; return; }
  if(a==="clr"){ o.m=o.m.map(r=>".".repeat(r.length)); draw(); return; }
  if(a==="test"){ const er=ownCheck(o); if(er){ $("#oE").textContent="⚠ "+er; SFX.lose(); return; } o.n=cleanName(o.n); ls.set("kos-own",o); ov.hidden=true; loadLevel(LI,ownLevel({n:o.n,d:o.d,m:o.m},true)); toast("Склади програму й пройди свій рівень ▶"); }
 };
 ov.onchange=e=>{ if(e.target.id!=="oW"&&e.target.id!=="oH") return; save(); const W=+$("#oW").value, H=+$("#oH").value; const g=grid();
  const ng=[...Array(H)].map((_,y)=>[...Array(W)].map((_,x)=>g[y]&&g[y][x]||".")); o.m=ng.map(r=>r.join("")); save(); draw(); };
}
function ownLink(){ return location.origin+"/kosmos/?k="+K+"#lv="+L.own.code; }
function ownCopy(){ const t=ownLink(); (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("📋 Посилання скопійовано")).catch(()=>{ const i=$("#oL"); if(i){ i.select(); try{ document.execCommand("copy"); toast("📋 Скопійовано"); }catch(e){} } }); }
function ownWin(){ const O=L.own, n=count(prog);
 if(O.author){ const o=Object.assign({},O.o,{n:L.n,s:ser(prog),k:K}); O.code=b64e({v:1,n:o.n,d:o.d,m:o.m,s:o.s}); ls.set("kos-own",Object.assign(ls.get("kos-own",{}),{n:o.n,d:o.d,m:o.m}));
  const key="kosmos:own:"+O.code.slice(0,40); try{ window.XP&&XP.gain(key,30,"kosmos"); }catch(e){}
  return `<div class="stars">🛠⭐</div><h2>Рівень перевірено!</h2><p>Ти пройшов «${L.n}» за <b>${blk(n)}</b>. Тепер його можна дати другові — він побачить твою кількість блоків як рекорд.</p>
   <input class="lnk" id="oL" readonly value="${ownLink()}" aria-label="Посилання на рівень" onclick="this.select()" style="width:100%;font-size:13px;padding:6px 8px;border:1px solid #dfe4ee;border-radius:10px;box-sizing:border-box">
   <div class="row"><button type="button" data-a="own">✏️ Змінити</button><button type="button" data-a="copy">📋 Копіювати</button><button type="button" class="pr" data-a="back">🗺️ До рівнів</button></div>`; }
 const par=O.o.s?count(parse(O.o.s)):null, best=par==null||n<=par; try{ window.XP&&XP.gain("kosmos:friend:"+b64e(O.o.m).slice(0,40),best?25:15,"kosmos",{perfect:best&&fails===0}); }catch(e){}
 return `<div class="stars">${best?"⭐⭐⭐":"⭐⭐<s>⭐</s>"}</div><h2>🎁 Рівень друга пройдено!</h2><p>Блоків у тебе: <b>${n}</b>${par!=null?` · у автора: <b>${par}</b>. ${n<par?"Ти побив рекорд автора! 🏆":n===par?"Так само, як автор! 👏":"Можна коротше — спробуєш?"}`:""}</p>
  <div class="row"><button type="button" data-a="again">🔁 Спробуй ще</button><button type="button" data-a="own">🛠 Створити свій</button><button type="button" class="pr" data-a="back">🗺️ До рівнів</button></div>`; }
function ownOpen(code){ try{ const o=b64d(code); if(!ownValid(o)) throw 0; loadLevel(LI,ownLevel(o,false)); return true; }catch(e){ toast("⚠ Код рівня пошкоджений — попроси друга надіслати ще раз",3800); return false; } }
function ownFriend(){ ownCss(); const ov=$("#ov"); ov.innerHTML=`<div class="cd own"><h2>🎁 Рівень друга</h2><p style="font-size:14px">Встав посилання або код, які надіслав друг.</p><textarea id="oF" rows="3" style="width:100%;box-sizing:border-box" aria-label="Посилання або код рівня"></textarea><div class="er" id="oE" role="status"></div><div class="row"><button type="button" data-a="x">Закрити</button><button type="button" class="pr" data-a="go">▶ Грати</button></div></div>`; ov.hidden=false;
 ov.onclick=e=>{ const b=e.target.closest("button"); if(!b) return; if(b.dataset.a==="x"){ ov.hidden=true; return; } const v=$("#oF").value.trim(), m=/#lv=([\w-]+)/.exec(v), c=m?m[1]:v.replace(/\s/g,"");
  try{ const o=b64d(c); if(!ownValid(o)) throw 0; ov.hidden=true; loadLevel(LI,ownLevel(o,false)); }catch(x){ $("#oE").textContent="⚠ Не вдалося прочитати код. Перевір, що скопійовано повністю."; } }; }

/* ================= ВИГЛЯД ПРОГРАМИ: блоки · Blockly · Python ================= */
// Python-вигляд — для всіх екранів (і як простий режим на телефоні). Blockly — лише на широкому екрані,
// бібліотека /site/vendor/blockly_compressed.js (+ blockly-uk.js) вантажиться тільки після натискання «🧩 Blockly».
const PYC={rock:"попереду_перешкода()",free:"попереду_вільно()",fr:"праворуч_вільно()",fl:"ліворуч_вільно()"};
let view=ls.get("kos-view","blocks"); if(!["blocks","py","blockly"].includes(view)) view="blocks";
const wide=()=>!matchMedia("(max-width:820px),(max-aspect-ratio:1/1)").matches;
function genPy(list){ const out=[]; const V="ijk";
 (function g(l,ind,d){ if(!l.length){ out.push({s:ind+"pass"}); return; }
  l.forEach(x=>{ const P=s=>out.push({s:ind+s,id:x.id});
   if(x.t==="mv") P(KIT[K].num?`вперед(${x.n})`:"вперед()");
   else if(x.t==="tl") P("ліворуч()"); else if(x.t==="tr") P("праворуч()");
   else if(x.t==="rep"){ P(`for ${V[d%3]} in range(${x.n}):`); g(x.b,ind+"    ",d+1); }
   else if(x.t==="until"){ P("while not на_базі():"); g(x.b,ind+"    ",d); }
   else { P(`if ${PYC[x.c]||PYC.rock}:`); g(x.b,ind+"    ",d); if(x.t==="ife"){ out.push({s:ind+"else:",id:x.id}); g(x.e||[],ind+"    ",d); } } }); })(list,"",0);
 return out; }
const escH=t=>String(t).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
function hlPy(line){ return escH(line).replace(/\b(for|in|while|not|if|else|pass)\b/g,'<b class="kw">$1</b>').replace(/\b(\d+)\b/g,'<span class="nm">$1</span>').replace(/^(\s*)(from|import)\b/,'$1<b class="kw">$2</b>'); }
function renderPy(){ const box=$("#pyw"); if(!box||box.hidden) return; const L0=genPy(prog);
 box.innerHTML=`<pre class="pyc" aria-label="Програма мовою Python"><span class="ln cm"># так ця програма виглядає мовою Python</span>\n<span class="ln"><b class="kw">from</b> ровер <b class="kw">import</b> *</span>\n\n${prog.length?L0.map(x=>`<span class="ln"${x.id!=null?` data-id="${x.id}"`:""}>${hlPy(x.s)}</span>`).join("\n"):'<span class="ln cm"># програма ще порожня</span>'}</pre>`+
  `<p class="pyn">Python — справжня мова програмування. Команди ровера: <code>вперед()</code>, <code>ліворуч()</code>, <code>праворуч()</code>${KIT[K].blocks.includes("rep")?", цикл <code>for … in range(…)</code>":""}${KIT[K].conds?", умова <code>if … else</code>":""}${KIT[K].blocks.includes("until")?", цикл <code>while not на_базі()</code>":""}.</p>`; }
/* --- Blockly --- */
let BK=null, bkWs=null, bkLoading=null, fromWs=false;
function bkLoad(){ if(window.Blockly) return Promise.resolve(window.Blockly);
 return bkLoading||(bkLoading=new Promise((res,rej)=>{ const sc=document.createElement("script"); sc.src="/site/vendor/blockly_compressed.js"; sc.onload=()=>{ if(!window.Blockly) return rej(); const m=document.createElement("script"); m.src="/site/vendor/blockly-uk.js"; m.onload=m.onerror=()=>res(window.Blockly); document.head.appendChild(m); }; sc.onerror=()=>{ bkLoading=null; rej(); }; document.head.appendChild(sc); })); }
function bkDefine(B){ if(B.Blocks.k_start) return;
 const MOT="#4c97ff", CTL="#ffab19", condOpts=()=>(KIT[K].conds||["rock"]).map(c=>[COND[c],c]);
 B.common.defineBlocksWithJsonArray([
  {type:"k_start",message0:"🚩 коли натиснуто «Пуск»",nextStatement:null,colour:"#ffbf00",tooltip:"Звідси починається програма"},
  {type:"k_mvn",message0:"вперед на %1 кр.",args0:[{type:"field_number",name:"N",value:1,min:1,max:9,precision:1}],previousStatement:null,nextStatement:null,colour:MOT},
  {type:"k_mv1",message0:"рухатися вперед 1 крок",previousStatement:null,nextStatement:null,colour:MOT},
  {type:"k_tl",message0:"поворот ↺ ліворуч",previousStatement:null,nextStatement:null,colour:MOT},
  {type:"k_tr",message0:"поворот ↻ праворуч",previousStatement:null,nextStatement:null,colour:MOT},
  {type:"k_rep",message0:"повторити %1 разів",args0:[{type:"field_number",name:"N",value:3,min:2,max:20,precision:1}],message1:"%1",args1:[{type:"input_statement",name:"B"}],previousStatement:null,nextStatement:null,colour:CTL},
  {type:"k_until",message0:"🔁 повторювати, поки не на базі ⛺",message1:"%1",args1:[{type:"input_statement",name:"B"}],previousStatement:null,nextStatement:null,colour:CTL}]);
 const ifBlock=(withElse)=>({ init(){ this.appendDummyInput().appendField("якщо").appendField(new B.FieldDropdown(condOpts),"C").appendField("то"); this.appendStatementInput("B");
  if(withElse){ this.appendDummyInput().appendField("інакше"); this.appendStatementInput("E"); } this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(CTL); } });
 B.Blocks.k_if=ifBlock(false); B.Blocks.k_ife=ifBlock(true); }
const T2B={mv:()=>KIT[K].num?"k_mvn":"k_mv1",tl:()=>"k_tl",tr:()=>"k_tr",rep:()=>"k_rep",until:()=>"k_until",if:()=>"k_if",ife:()=>"k_ife"};
function toolbox(){ return {kind:"flyoutToolbox",contents:KIT[K].blocks.map(t=>({kind:"block",type:T2B[t](),...(t==="if"||t==="ife"?{fields:{C:(KIT[K].conds||["rock"])[0]}}:{})}))}; }
function toState(list){ let head=null, tail=null;
 list.forEach(x=>{ const b={type:T2B[x.t](),id:"k"+x.id}; x.bid=b.id;
  if(x.t==="mv"&&KIT[K].num) b.fields={N:x.n}; if(x.t==="rep") b.fields={N:x.n}; if(x.t==="if"||x.t==="ife") b.fields={C:x.c};
  if(x.b){ b.inputs={}; const h=toState(x.b); if(h) b.inputs.B={block:h}; if(x.t==="ife"){ const e=toState(x.e||[]); if(e) b.inputs.E={block:e}; } }
  if(tail) tail.next={block:b}; else head=b; tail=b; });
 return head; }
function fromBlock(bl){ const out=[]; for(let b=bl;b;b=b.getNextBlock()){ const ty=b.type; let x=null;
  if(ty==="k_mvn") x={t:"mv",n:Math.max(1,Math.min(9,Math.round(+b.getFieldValue("N")||1)))}; else if(ty==="k_mv1") x={t:"mv",n:1};
  else if(ty==="k_tl") x={t:"tl"}; else if(ty==="k_tr") x={t:"tr"};
  else if(ty==="k_rep") x={t:"rep",n:Math.max(2,Math.min(20,Math.round(+b.getFieldValue("N")||2))),b:fromBlock(b.getInputTargetBlock("B"))};
  else if(ty==="k_until") x={t:"until",b:fromBlock(b.getInputTargetBlock("B"))};
  else if(ty==="k_if"||ty==="k_ife"){ x={t:ty==="k_if"?"if":"ife",c:b.getFieldValue("C"),b:fromBlock(b.getInputTargetBlock("B"))}; if(ty==="k_ife") x.e=fromBlock(b.getInputTargetBlock("E")); }
  if(x){ x.id=nid(); x.bid=b.id; out.push(x); } }
 return out; }
function bkSync(){ if(!bkWs) return; const B=BK; B.Events.disable(); try{ bkWs.clear(); bkWs.updateToolbox(toolbox());
  const st={type:"k_start",id:"k_start",x:16,y:16,deletable:false,movable:true}; const h=toState(prog); if(h) st.next={block:h};
  B.serialization.workspaces.load({blocks:{languageVersion:0,blocks:[st]}},bkWs); }finally{ B.Events.enable(); } }
async function bkOpen(){ const box=$("#bk"); box.innerHTML='<p class="bkmsg">Завантажую Blockly…</p>';
 let B; try{ B=await bkLoad(); }catch(e){ box.innerHTML='<p class="bkmsg">Blockly не завантажився. Перевір інтернет або перейди на «🧱 Блоки».</p>'; return; }
 if(view!=="blockly") return; BK=B; bkDefine(B); box.innerHTML="";
 if(!bkWs){ bkWs=B.inject(box,{toolbox:toolbox(),renderer:"zelos",media:"/site/vendor/blockly-media/",trashcan:true,sounds:false,move:{scrollbars:true,drag:true,wheel:true},zoom:{controls:true,startScale:.8,maxScale:1.6,minScale:.4},
   theme:B.Theme.defineTheme("kosmos",{base:B.Themes.Classic,fontStyle:{family:"Nunito, system-ui, sans-serif",weight:"800",size:12},componentStyles:{workspaceBackgroundColour:"#f4f1ee",flyoutBackgroundColour:"#ffffff",flyoutOpacity:1,scrollbarColour:"#cfc6bd"}})});
  bkWs.addChangeListener(ev=>{ if(ev.isUiEvent||running||fromWs) return; const top=bkWs.getBlockById("k_start"); prog=top?fromBlock(top.getNextBlock()):[]; fromWs=true; try{ cursor=null; renderScript(); }finally{ fromWs=false; } }); }
 else { box.appendChild(bkWs.getParentSvg().parentNode); }
 bkSync(); B.svgResize(bkWs); }
/* --- перемикач --- */
function applyView(){ if(view==="blockly"&&(!wide()||mode==="predict")) view="blocks";
 const pred=mode==="predict"; $("#pal").hidden=pred||view!=="blocks"; $("#scr").hidden=view!=="blocks"; $("#pyw").hidden=view!=="py"; $("#bk").hidden=view!=="blockly";
 document.querySelectorAll("#views button").forEach(b=>{ b.setAttribute("aria-pressed",b.dataset.v===view); b.disabled=b.dataset.v==="blockly"&&pred; });
 if(view==="py") renderPy(); if(view==="blockly"){ if(bkWs&&$("#bk").firstChild){ bkSync(); BK.svgResize(bkWs); } else bkOpen(); } }
function afterRender(){ if(view==="py") renderPy(); if(view==="blockly"&&bkWs&&!fromWs) bkSync(); }
function showStep(node){ if(view==="blockly"&&bkWs){ try{ bkWs.highlightBlock(node&&node.bid?node.bid:null); }catch(e){} }
 if(view==="py"){ document.querySelectorAll("#pyw .ln.on").forEach(l=>l.classList.remove("on")); if(node){ const ln=$(`#pyw .ln[data-id="${node.id}"]`); if(ln){ ln.classList.add("on"); ln.scrollIntoView({block:"nearest"}); } } } }
$("#views").addEventListener("click",e=>{ const b=e.target.closest("button[data-v]"); if(!b||running) return; view=b.dataset.v; ls.set("kos-view",view); applyView(); });
addEventListener("resize",()=>{ if(view==="blockly"&&!wide()) applyView(); else if(bkWs&&view==="blockly") BK.svgResize(bkWs); });

$("#go").onclick=play;
$("#stop").onclick=()=>{ if(running) abort=true; else if(FREE) return; else { if(mi!==0) showMap(0); else resetRover(); } };
$("#spd").onclick=()=>{ spd=spd===1?2.2:1; $("#spd").textContent=spd===1?"🐢":"🐇"; toast(spd===1?"Звичайна швидкість":"Швидко!"); };
$("#clr").onclick=()=>{ if(running||!prog.length) return; if(!confirm("Очистити всю програму?")) return; prog=[]; cursor=null; renderScript(); };
$("#hint").onclick=hint;
$("#lvb").onclick=()=>{ if(!running) openMap(); };
$("#pilb").onclick=pickPilot; loadPilot(); if(window.SKR&&SKR.onNew) SKR.onNew(d=>{ if(d.kind==="hero"&&!pilotName) toast(`🎒 У скриню прилетів герой «${d.name}». Натисни 🧑‍🚀, щоб посадити його в марсохід`,3800); });
const snd=$("#snd"); const updSnd=()=>{ snd.textContent=soundOn?"🔊":"🔇"; snd.setAttribute("aria-pressed",soundOn); }; updSnd();
snd.onclick=()=>{ soundOn=!soundOn; ls.set("kos-sound",soundOn); updSnd(); if(soundOn){ ac()?.resume?.(); SFX.gem(); } };
const ksel=$("#ksel"); ksel.value=K; ksel.onchange=()=>{ if(running){ ksel.value=K; return; } K=+ksel.value; ls.set("kos-k",K); const u=new URL(location); u.searchParams.set("k",K); history.replaceState(null,"",u); glInit(); if(FREE) loadFree(); else loadLevel(Math.min(ls.get("kos-cur",{})[K]||0,unlockedMax())); };
document.addEventListener("keydown",e=>{ if(e.key==="Enter"&&!running&&$("#ov").hidden&&!e.target.closest("select,button,input,textarea,#bk,.blocklyWidgetDiv")){ play(); } if(e.key==="Escape"){ closePop(); } });

window.__kos={ get mode(){return mode}, get running(){return running}, get level(){return LI}, get prog(){return prog}, get view(){return view}, py(){ return genPy(prog).map(x=>x.s).join("\n"); }, setView(v){ view=v; applyView(); },
 solve(){ prog=withIds(parse(L.sol)); cursor=null; renderScript(); }, load(i){ loadLevel(i); }, pick(r,c){ predSel=[r,c]; marker.visible=true; marker.position.copy(cell(r,c)).setY(.24); updCount(); }, answer(){ return run(MAPS[0],prog).end; }, fast(){ spd=8; }, get free(){ return FREE; }, freeStart(){ loadFree(); }, get FR(){ return FR; }, get gemsLeft(){ return gems.filter(g=>g.visible).length; }, get rocketY(){ return rocketObj?rocketObj.position.y-rocketObj.userData.home.y:null; }, get folK(){ return folK; }, get dust(){ return DP.filter(d=>d.visible).length; }, get pos(){ return [curR,curC,curD]; }, get M(){ return M; }, prog(t){ prog=withIds(parse(t)); cursor=null; renderScript(); } };

resize(); glInit(); loadLevel(LI); requestAnimationFrame(frame);
const LVH=/#lv=([\w-]+)/.exec(location.hash); const opened=!!(LVH&&ownOpen(LVH[1]));
{ const first=!ls.get("kos-seen",false); ls.set("kos-seen",true); let sm=null; try{ sm=sessionStorage.getItem("kos-mode"); }catch(e){}
 if(!opened&&!ALL){ if(sm==="free") loadFree(); else if(!sm||first) modeAsk(first); } }
