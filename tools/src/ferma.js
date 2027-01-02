// Гра «Цифрова ферма» — дані, таблиці й автоматизація в 3D-теплиці. Збірка: bash tools/build_ferma.sh
import * as THREE from 'three';
import { legenda } from "./legenda.js";
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CROPS, TRAYS, PRICE, POWER, MISSIONS, SENS, ACTS, newTray, climate, step, harvest, sow, clean, applyRules, evalFormula } from './ferma_core.js';

const $=s=>document.querySelector(s);
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const Q=new URLSearchParams(location.search); const ALL=Q.get("all")==="1";
let K=+(Q.get("k")||ls.get("ferma-k",6)); if(K<5||K>9) K=6;
const SAVE=ls.get("ferma-save",{}); const starsOf=k=>SAVE[k]||(SAVE[k]=[]);
const unlocked=()=>{ if(ALL) return 7; const a=starsOf(K); let i=0; while(i<7&&a[i]) i++; return i; };
let MI=Math.min(ls.get("ferma-cur",{})[K]||0,unlocked());
const esc=s=>String(s).replace(/[<&>"]/g,c=>({"<":"&lt;","&":"&amp;",">":"&gt;",'"':"&quot;"}[c]));
const r1=x=>Math.round(x*10)/10; const fmt=x=>String(r1(x)).replace(".",",");
function toast(t,ms){ const el=$("#toast"); el.textContent=t; clearTimeout(toast.h); toast.h=setTimeout(()=>el.textContent="",ms||2800); }
const rnd=(a,b)=>a+Math.random()*(b-a); const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* ================== 3D-ТЕПЛИЦЯ ================== */
const canvas=$("#gl"); let renderer;
try{ renderer=new THREE.WebGLRenderer({canvas,antialias:true}); }catch(e){ $("#nogl").hidden=false; throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene(); const SKY_D=new THREE.Color("#a5d8ff"), SKY_N=new THREE.Color("#0b1a33"), SKY_HOT=new THREE.Color("#ffd8a8"); scene.background=SKY_D.clone(); scene.fog=new THREE.Fog(SKY_D.clone(),18,60);
const camera=new THREE.PerspectiveCamera(45,1,.05,200);
const hemi=new THREE.HemisphereLight("#fff1d6","#8a7a52",1.25); scene.add(hemi);
const sun=new THREE.DirectionalLight("#ffd9a0",2.4); sun.position.set(6,10,5); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-.0005; Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6}); scene.add(sun);
// тепле світло всередині: лампочки-гірлянда під дахом і м'яке заповнення
const warmFill=new THREE.PointLight("#ffb766",6,9,1.4); warmFill.position.set(0,3.4,1.6); scene.add(warmFill);
const bulbs=[]; { const bm=new THREE.MeshBasicMaterial({color:"#ffd08a",toneMapped:false}); for(let z=-3.6;z<=3.6;z+=.9){ for(const x of [-1.2,1.2]){ const b=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),bm); b.position.set(x,3.55-Math.abs(x)*.12,z); scene.add(b); bulbs.push(b); } }
 const wire=new THREE.Mesh(new THREE.BoxGeometry(.01,.01,7.4),new THREE.MeshBasicMaterial({color:"#3b3b3b"})); [-1.2,1.2].forEach(x=>{ const w=wire.clone(); w.position.set(x,3.6-Math.abs(x)*.12,0); scene.add(w); }); }
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.7,metalness:.1},o||{}));
function tex(draw,w=256,h=256,rep){ const c=document.createElement("canvas"); c.width=w; c.height=h; draw(c.getContext("2d"),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; if(rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rep,rep); } return t; }
// трава надворі й підлога
const grass=new THREE.Mesh(new THREE.CircleGeometry(80,48).rotateX(-Math.PI/2),M("#7cb35b",{roughness:1})); grass.position.y=-.02; grass.receiveShadow=true; scene.add(grass);
const floorT=tex((g,w,h)=>{ g.fillStyle="#b08968"; g.fillRect(0,0,w,h); for(let i=0;i<8;i++){ g.fillStyle=i%2?"#a47c5b":"#b98f6d"; g.fillRect(0,i*32,w,30); g.fillStyle="#8d6748"; g.fillRect(0,i*32+30,w,2); } },256,256,3);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(7,9).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:floorT,roughness:.9})); floor.receiveShadow=true; scene.add(floor);
// каркас теплиці
const frameM=M("#dee2e6",{metalness:.6,roughness:.35}); const glassM=new THREE.MeshPhysicalMaterial({color:"#e7f5ff",transparent:true,opacity:.14,roughness:.05,metalness:0,side:THREE.DoubleSide,depthWrite:false});
for(let z=-4;z<=4;z+=1.6){ const arc=new THREE.Mesh(new THREE.TorusGeometry(3.4,.04,6,32,Math.PI),frameM); arc.position.set(0,.6,z); scene.add(arc); [-3.4,3.4].forEach(x=>{ const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.6),frameM); p.position.set(x,.3,z); scene.add(p); }); }
const roofG=new THREE.CylinderGeometry(3.4,3.4,8,32,1,true,-Math.PI/2,Math.PI); roofG.rotateZ(Math.PI/2); roofG.rotateY(Math.PI/2);
const roof=new THREE.Mesh(roofG,glassM); roof.position.y=.6; roof.rotation.y=Math.PI/2; scene.add(roof);
const back=new THREE.Mesh(new THREE.CircleGeometry(3.4,32,0,Math.PI),glassM); back.position.set(0,.6,-4); scene.add(back);
// дерева й сонце надворі
for(let i=0;i<16;i++){ const a=i/16*Math.PI*2+.2, r=14+Math.random()*10; const t=new THREE.Group(); const tr=new THREE.Mesh(new THREE.CylinderGeometry(.15,.2,1.6),M("#7a5230")); tr.position.y=.8; const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(1.2+Math.random()*.6,0),M("#4c8a3a",{flatShading:true})); cr.position.y=2.2; t.add(tr,cr); t.position.set(Math.cos(a)*r,0,Math.sin(a)*r); scene.add(t); }
const sunDisc=new THREE.Mesh(new THREE.SphereGeometry(2,16,12),new THREE.MeshBasicMaterial({color:"#fff3bf",fog:false})); scene.add(sunDisc);
// стелаж
const rack=new THREE.Group(); scene.add(rack);
const SHELF_Y=[.35,1.2,2.05], TX=[-.72,.72];
[-1.5,1.5].forEach(x=>[-.4,.4].forEach(z=>{ const p=new THREE.Mesh(new THREE.BoxGeometry(.06,2.75,.06),frameM); p.position.set(x,1.375,z); p.castShadow=true; rack.add(p); }));
SHELF_Y.forEach(y=>{ const s=new THREE.Mesh(new THREE.BoxGeometry(3.06,.04,.86),M("#ced4da",{metalness:.5})); s.position.set(0,y,0); s.receiveShadow=true; rack.add(s); });
const trays=[], lamps=[], lampLights=[];
const soilT=tex((g,w,h)=>{ g.fillStyle="#5a3d2b"; g.fillRect(0,0,w,h); for(let i=0;i<900;i++){ g.fillStyle=Math.random()<.5?"#6b4a33":"#4a3122"; g.fillRect(Math.random()*w,Math.random()*h,3,3); } });
for(let i=0;i<TRAYS;i++){ const y=SHELF_Y[Math.floor(i/2)], x=TX[i%2]; const g=new THREE.Group(); g.position.set(x,y+.02,0);
 const box=new THREE.Mesh(new RoundedBoxGeometry(1.3,.14,.66,2,.03),M("#212529",{roughness:.6})); box.position.y=.07; box.castShadow=true; g.add(box);
 const soil=new THREE.Mesh(new THREE.PlaneGeometry(1.22,.58).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:soilT,roughness:1})); soil.position.y=.141; g.add(soil);
 const sens=new THREE.Mesh(new THREE.BoxGeometry(.08,.12,.05),M("#f8f9fa")); sens.position.set(.56,.2,.3); g.add(sens);
 const led=new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),new THREE.MeshBasicMaterial({color:"#40c057"})); led.position.set(.56,.24,.33); g.add(led);
 const sel=new THREE.Mesh(new THREE.RingGeometry(.0,.0,4),new THREE.MeshBasicMaterial({color:"#ffd43b"})); g.add(sel);
 const outline=new THREE.Mesh(new THREE.BoxGeometry(1.36,.16,.72),new THREE.MeshBasicMaterial({color:"#ffd43b",wireframe:true})); outline.position.y=.07; outline.visible=false; g.add(outline);
 rack.add(g); trays.push({g,led,outline,soil,box,i}); }
SHELF_Y.forEach((y,k)=>{ const top=y+.78; const lb=new THREE.Mesh(new THREE.BoxGeometry(2.8,.04,.12),new THREE.MeshStandardMaterial({color:"#495057",emissive:"#ff5fd2",emissiveIntensity:0})); lb.position.set(0,top,0); rack.add(lb); lamps.push(lb);
 const L=new THREE.PointLight("#ff7ad9",0,3,1.5); L.position.set(0,top-.1,0); rack.add(L); lampLights.push(L); });
// паростки (інстансинг)
const PER=42, stemG=new THREE.CylinderGeometry(.007,.01,1,5); stemG.translate(0,.5,0);
/* листок-сім'ядоля: округлий з виїмкою на кінчику й жилкою, трохи вигнутий човником; основа в (0,0), листок тягнеться вздовж +X */
const leafG=(()=>{ const sh=new THREE.Shape(); sh.moveTo(0,0); sh.bezierCurveTo(.012,.026,.05,.034,.072,.02); sh.quadraticCurveTo(.078,.008,.07,0); sh.quadraticCurveTo(.078,-.008,.072,-.02); sh.bezierCurveTo(.05,-.034,.012,-.026,0,0);
 const g=new THREE.ShapeGeometry(sh,8); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i); p.setZ(i,Math.abs(y)*Math.abs(y)*18+x*x*1.2); } g.rotateX(-Math.PI/2); g.computeVertexNormals(); return g; })();
const stems=new THREE.InstancedMesh(stemG,M("#d8f5a2",{roughness:.8}),TRAYS*PER), leaves=new THREE.InstancedMesh(leafG,new THREE.MeshStandardMaterial({color:"#ffffff",roughness:.5,side:THREE.DoubleSide,emissive:"#1f3a10",emissiveIntensity:.35}),TRAYS*PER*3);
stems.castShadow=leaves.castShadow=true; rack.add(stems,leaves);
const seeds=[]; for(let i=0;i<TRAYS;i++) for(let j=0;j<PER;j++) seeds.push({x:(j%7)/6*1.1-.55+rnd(-.05,.05), z:Math.floor(j/7)/5*.5-.25+rnd(-.03,.03), r:rnd(0,6.28), s:rnd(.8,1.2), b:rnd(.85,1.12)});
/* форма листя за культурою: [довжина, ширина, колір стебла] */
const LEAF={redys:[1.7,1.9,"#e0679b","#4f9a2a"],goroh:[1.8,1.6,"#cde8a0","#3f8f2a"],sonyah:[2.3,1.4,"#e4eec0","#7bb83a"],brokoli:[1.6,1.8,"#c9dca8","#2f7d3a"]};
const mouldG=new THREE.Group(); rack.add(mouldG);
// вентилятор, туман, обігрівач, генератор
const fan=new THREE.Group(); fan.position.set(0,2.4,-3.9); scene.add(fan); { const ring=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,8,24),frameM); fan.add(ring); const bl=new THREE.Group(); for(let i=0;i<4;i++){ const b=new THREE.Mesh(new THREE.BoxGeometry(.42,.12,.02),M("#74c0fc")); b.position.x=.22; const p=new THREE.Group(); p.add(b); p.rotation.z=i*Math.PI/2; bl.add(p); } fan.add(bl); fan.userData.bl=bl; }
const heater=new THREE.Mesh(new RoundedBoxGeometry(.8,.5,.3,2,.05),M("#868e96",{emissive:"#ff6b00",emissiveIntensity:0})); heater.position.set(-2.4,.26,-1.5); scene.add(heater);
const gen=new THREE.Mesh(new RoundedBoxGeometry(1,.7,.6,2,.06),M("#f08c00")); gen.position.set(4.6,.35,1.5); gen.visible=false; scene.add(gen);
const glowC=document.createElement("canvas"); glowC.width=glowC.height=64; { const g=glowC.getContext("2d"); const r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,"rgba(255,255,255,1)"); r.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=r; g.fillRect(0,0,64,64); }
const glowT=new THREE.CanvasTexture(glowC);
const MISTN=260; const mistG=new THREE.BufferGeometry(); const mistP=new Float32Array(MISTN*3); for(let i=0;i<MISTN;i++){ mistP[i*3]=rnd(-1.6,1.6); mistP[i*3+1]=rnd(0,3); mistP[i*3+2]=rnd(-.6,.6); } mistG.setAttribute("position",new THREE.BufferAttribute(mistP,3));
const mist=new THREE.Points(mistG,new THREE.PointsMaterial({size:.12,map:glowT,transparent:true,opacity:0,depthWrite:false,color:"#e7f5ff"})); scene.add(mist);
const drops=[]; function water(i){ const t=trays[i]; const p=new THREE.Vector3(); t.g.getWorldPosition(p); for(let k=0;k<14;k++){ const d=new THREE.Mesh(new THREE.SphereGeometry(.02,6,4),new THREE.MeshBasicMaterial({color:"#4dabf7"})); d.position.set(p.x+rnd(-.5,.5),p.y+.7,p.z+rnd(-.25,.25)); d.userData.v=rnd(.5,1); d.userData.y0=p.y+.16; scene.add(d); drops.push(d); } }

// камера
let yaw=.42, pitch=.32, dist=5.6; const tgt=new THREE.Vector3(0,1.25,0);
function placeCam(){ camera.position.set(tgt.x+Math.sin(yaw)*Math.cos(pitch)*dist,tgt.y+Math.sin(pitch)*dist,tgt.z+Math.cos(yaw)*Math.cos(pitch)*dist); camera.lookAt(tgt); }
let drag=null; const ray=new THREE.Raycaster(), ptr=new THREE.Vector2();
canvas.addEventListener("pointerdown",e=>{ drag={x:e.clientX,y:e.clientY,yaw,pitch,m:false}; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove",e=>{ if(!drag) return; const dx=e.clientX-drag.x,dy=e.clientY-drag.y; if(Math.abs(dx)+Math.abs(dy)>6) drag.m=true; if(drag.m){ yaw=Math.max(-1.1,Math.min(1.1,drag.yaw-dx*.006)); pitch=Math.max(.05,Math.min(.9,drag.pitch+dy*.004)); } });
canvas.addEventListener("pointerup",e=>{ const d=drag; drag=null; if(d&&!d.m){ const r=canvas.getBoundingClientRect(); ptr.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1); ray.setFromCamera(ptr,camera); const hit=ray.intersectObjects(trays.map(t=>t.box)); if(hit.length){ const i=trays.findIndex(t=>t.box===hit[0].object); selTray=i; tab="pult"; render(); } } });
canvas.addEventListener("wheel",e=>{ dist=Math.min(9,Math.max(3,dist*(1+Math.sign(e.deltaY)*.08))); e.preventDefault(); },{passive:false});
function resize(){ const r=$("#stage").getBoundingClientRect(); renderer.setSize(r.width,r.height,false); camera.aspect=r.width/Math.max(1,r.height); camera.updateProjectionMatrix(); const ph=r.width<640; tgt.y=ph?1.55:1.25; dist=camera.aspect<1.1?7:ph?5.3:6.5; if(typeof tags!=="undefined"){ const k=ph?2.4:1.3; tags.forEach(G=>G.sp.scale.set(.34*k,.136*k,1)); } }
addEventListener("resize",resize);

// оновлення рослин
const m4=new THREE.Matrix4(), q=new THREE.Quaternion(), e3=new THREE.Euler(), v3=new THREE.Vector3(), sc=new THREE.Vector3(), col=new THREE.Color();
let shownG=new Array(TRAYS).fill(0);
function drawPlants(gs){ let k=0, kl=0;
 for(let i=0;i<TRAYS;i++){ const t=st?st.trays[i]:null; const g=gs?gs[i]:shownG[i]; const tp=trays[i].g.position;
  const alive=t&&t.crop; const dead=t&&t.dead; const lampNow=set().lamp, leggy=alive&&lampNow<10?1+(10-lampNow)*.05:1, dry=t?Math.max(0,Math.min(1,(32-t.m)/22)):0;
  const H=alive?(Math.min(1.15,g)*.24+.02)*leggy:0; const h=t?t.h/100:1; const LF=alive?LEAF[t.crop]||[1,1,"#d8f5a2"]:[1,1,"#d8f5a2"];
  for(let j=0;j<PER;j++){ const s=seeds[i*PER+j]; const hh=alive?H*s.s:0.0001; const lean=dead?1.1:(1-h)*.6+dry*.55;
   e3.set(Math.sin(s.r)*lean*.5,s.r,Math.cos(s.r)*lean*.5); q.setFromEuler(e3); m4.compose(v3.set(tp.x+s.x,tp.y+.14,tp.z+s.z),q,sc.set(1,hh,1)); stems.setMatrixAt(k,m4);
   col.set(dead?"#8d6e4a":LF[2]).lerp(new THREE.Color("#c9b458"),dead?0:(1-h)*.8); if(leggy>1) col.lerp(new THREE.Color("#f1f3c8"),.35); stems.setColorAt(k,col); k++;
   const top=new THREE.Vector3(0,hh,0).applyQuaternion(q); const C=alive?CROPS[t.crop]:null;
   /* сім'ядолі розкриваються з ростом; у сухому ґрунті никнуть донизу; при g>0.8 з'являється справжній листок */
   const open=alive?Math.min(1,g*1.6+.1):0, lift=.12+(1-open)*1.2-dry*.95-(dead?1:0), nL=alive&&g>.8&&!dead?3:2;
   for(let l=0;l<3;l++){ if(l>=nL){ m4.makeScale(0,0,0); leaves.setMatrixAt(kl++,m4); continue; }
    const tr=l===2, a=s.r+(tr?Math.PI/2:l*Math.PI); e3.set(0,-a,tr?.95:lift,"YZX"); const ql=new THREE.Quaternion().setFromEuler(e3);
    const ls2=alive?(tr?Math.min(1,(g-.8)*3)*.7:Math.min(1,g*1.3+.25))*(dead?.6:1)*s.b:0.0001;
    m4.compose(v3.set(tp.x+s.x+top.x,tp.y+.14+top.y+(tr?.004:0),tp.z+s.z+top.z),ql,sc.set(ls2*LF[0],ls2,ls2*LF[1])); leaves.setMatrixAt(kl,m4);
    col.set(dead?"#6b4f2a":LF[3]||"#3f8f2a").lerp(new THREE.Color("#8fd14f"),tr?.15:.35).multiplyScalar(s.b).lerp(new THREE.Color("#c9b458"),dead?0:(1-h)*.7+dry*.25); if(leggy>1) col.lerp(new THREE.Color("#e9f5a0"),.3); leaves.setColorAt(kl,col); kl++; } } }
 stems.instanceMatrix.needsUpdate=leaves.instanceMatrix.needsUpdate=true; if(stems.instanceColor) stems.instanceColor.needsUpdate=true; if(leaves.instanceColor) leaves.instanceColor.needsUpdate=true;
 // цвіль
 mouldG.clear(); if(st) st.trays.forEach((t,i)=>{ if(t.mould>=2&&t.crop){ const tp=trays[i].g.position; for(let n=0;n<10;n++){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:"#f1f3f5",transparent:true,opacity:.85})); s.scale.setScalar(rnd(.12,.24)); s.position.set(tp.x+rnd(-.5,.5),tp.y+.2+rnd(0,.15),tp.z+rnd(-.25,.25)); mouldG.add(s); } } });
 // світлодіоди датчиків і виділення
 drawTags();
 trays.forEach((T,i)=>{ const t=st?st.trays[i]:null; const c=!t||!t.crop?"#adb5bd":t.dead?"#212529":t.mould>=2||t.h<40||t.m<20?"#fa5252":t.h<75||t.m<35||t.m>85?"#fab005":"#40c057"; T.led.material.color.set(c); T.outline.visible=i===selTray; });
}
/* датчики над лотками: вологість ґрунту, колір як у пульті */
const tags=trays.map((T,i)=>{ const c=document.createElement("canvas"); c.width=160; c.height=64; const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace; const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true})); sp.scale.set(.34,.136,1); sp.position.set(.56,.42,.3); sp.renderOrder=5; T.g.add(sp); return {c,tx,sp,v:null}; });
function drawTags(){ tags.forEach((G,i)=>{ const t=st?st.trays[i]:null; const v=t?Math.round(t.fakeSensor?140:t.m):null; G.sp.visible=!!(t&&(t.crop||t.m<45)); if(v===G.v) return; G.v=v; const x=G.c.getContext("2d"); x.clearRect(0,0,160,64); if(v==null) return;
 const bad=v<25||v>85, warn=v<40||v>80; x.fillStyle=bad?"#e03131":warn?"#f08c00":"#1971c2"; x.beginPath(); x.roundRect?x.roundRect(4,6,152,52,26):x.rect(4,6,152,52); x.fill(); x.fillStyle="#fff"; x.font="bold 34px Nunito,sans-serif"; x.textAlign="center"; x.textBaseline="middle"; x.fillText("💧 "+v+"%",80,33); G.tx.needsUpdate=true; }); }
let dayT=.5, power=true, heat=0; // dayT: 0..1 — час доби для неба
function applyEnv(){ const s=set(); lamps.forEach((l,k)=>l.material.emissiveIntensity=power&&s.lamp>0?2.2:0); lampLights.forEach(L=>L.intensity=power&&s.lamp>0?1.6:0);
 heater.material.emissiveIntensity=s.heat?1.2:0; gen.visible=!!(mis&&mis.power); }
let last=performance.now(); const tweens=[]; const tween=(d,fn)=>new Promise(r=>tweens.push({t:0,d,fn,r}));
/* 🏆 легендарна річ поруч зі стелажем */
const legTick=legenda(scene,g=>{ g.scale.setScalar(.85); g.position.set(2.15,0,.35); g.rotation.y=.42; });
function frame(now){ const dt=Math.min(.05,(now-last)/1000); last=now; const t=now/1000; legTick(t,camera.aspect);
 for(let i=tweens.length-1;i>=0;i--){ const w=tweens[i]; w.t+=dt*1000; const k=Math.min(1,w.t/w.d); w.fn(k); if(k>=1){ tweens.splice(i,1); w.r(); } }
 const s=set(); if(s.fan||auto) fan.userData.bl.rotation.z+= (s.fan?14:0)*dt;
 { const to=((s.mist&&!busyDay)||mistOn)?.55:0; mist.material.opacity+=(to-mist.material.opacity)*Math.min(1,dt*2); } for(let i=0;i<MISTN;i++){ mistP[i*3+1]-=dt*.3; if(mistP[i*3+1]<0) mistP[i*3+1]=3; } mistG.attributes.position.needsUpdate=true;
 for(let i=drops.length-1;i>=0;i--){ const d=drops[i]; d.position.y-=dt*2*d.userData.v; if(d.position.y<d.userData.y0||d.position.y<.2){ scene.remove(d); drops.splice(i,1); } }
 // небо
 const day=Math.sin(dayT*Math.PI); const bg=SKY_N.clone().lerp(heat>0?SKY_D.clone().lerp(SKY_HOT,heat):SKY_D,Math.max(0,day)); scene.background=bg; scene.fog.color.copy(bg);
 sun.intensity=2.4*Math.max(0,day); hemi.intensity=.35+.8*Math.max(0,day); const a=dayT*Math.PI; sunDisc.position.set(Math.cos(a)*-30,Math.sin(a)*22-2,-25); sun.position.set(Math.cos(a)*-8,Math.max(1,Math.sin(a)*10),5);
 warmFill.intensity=4+3*(1-Math.max(0,day)); bulbs.forEach((b,i)=>b.scale.setScalar(1+Math.sin(t*2+i)*.08));
 if(FLY){ FLY.t+=dt; const k=Math.min(1,FLY.t/FLY.d), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; yaw=FLY.y0+e*Math.PI*2*.92; pitch=.18+Math.sin(k*Math.PI)*.42; dist=FLY.d0+Math.sin(k*Math.PI)*1.6; if(k>=1){ const f=FLY; FLY=null; f.done(); setTimeout(()=>{ if(!FLY){ yaw=f.y0; pitch=f.p0; dist=f.d0; } },60); } }
 placeCam(); renderer.render(scene,camera); if(SNAP){ const f=SNAP; SNAP=null; try{ f(renderer.domElement) }catch(e){ f(null) } } requestAnimationFrame(frame); }
/* 📸 камера облітає ферму, а наприкінці робить знімок */
let FLY=null, SNAP=null;
function flyPhoto(){ return new Promise(ok=>{ if(FLY) return ok(null); selTray=null; drawPlants(); FLY={t:0,d:matchMedia("(prefers-reduced-motion: reduce)").matches?.2:4.2,y0:yaw,p0:pitch,d0:dist,done:()=>{ yaw=.18; pitch=.26; dist=camera.aspect<1.1?7.4:6.3; tags.forEach(G=>G.sp.visible=false); SNAP=cv=>{ drawTags();  if(!cv) return ok(null); const c=document.createElement("canvas"); const W=1280, H=Math.round(1280*cv.height/cv.width); c.width=W; c.height=H; const x=c.getContext("2d"); x.drawImage(cv,0,0,W,H);
 x.fillStyle="rgba(20,40,20,.55)"; x.fillRect(0,H-64,W,64); x.fillStyle="#fff"; x.font="bold 30px Nunito,sans-serif"; x.fillText("🌱 Моя цифрова ферма · день "+(dIdx+1)+" · urokinfo",24,H-22); ok(c); }; }}; FXF.fly++; }); }
async function photoToBag(){ const c=await flyPhoto(); if(!c){ toast("Знімок не вийшов, спробуй ще раз"); return; } FXF.photo++;
 if(window.SKR&&SKR.put){ try{ await SKR.put({kind:"poster",name:"Моя ферма, день "+(dIdx+1),img:c,from:"ferma"}); toast("📸 Знімок ферми в рюкзаку!",3200); return; }catch(e){} }
 const a=document.createElement("a"); a.download="moya-ferma.png"; a.href=c.toDataURL("image/png"); a.click(); toast("📸 Знімок ферми збережено файлом",3200); }
const FXF={fly:0,photo:0,unlock:0};

/* ================== ГРА ================== */
/* 🌿 Вільно: без місій і без кінця; автоматика відкривається за зібрані врожаї */
let FREE=false; const AUTO=[{n:2,k:"water",e:"💧",t:"Автополив",d:"Щоранку ферма сама поливає лотки, де ґрунт сухіший за 45 %."},{n:5,k:"fan",e:"🌀",t:"Розумний вентилятор",d:"Коли в теплиці понад 26°, вмикається вентилятор, а в спеку понад 30° ще й туман."},{n:9,k:"light",e:"💡",t:"Розумне світло й обігрів",d:"Світло 14 год, у спеку 11 год. Коли холодно (менше 17°), сам вмикається обігрів."},{n:14,k:"harv",e:"✂️",t:"Автозбір і продаж",d:"Готові лотки ферма збирає й продає сама, а ти лише сієш нове."},{n:20,k:"sow",e:"🌱",t:"Автопосів",d:"Порожній лоток ферма засіває тією культурою, що росла там раніше."}];
const FREE_MIS={id:"free",n:"Вільна ферма",e:"🌿",k:"grow",days:Infinity,goal:{},say:"Вирощуй що хочеш, скільки хочеш. Без місій і без поспіху."};
let autoOn=new Set(), lastCrop=[];
function freeOut(d){ return Math.round(21+Math.sin(d*.55)*6+(d%7===5?6:0)+rnd(-1.5,1.5)); }
function startFree(){ FREE=true; try{ sessionStorage.setItem("ferma-mode","1") }catch(e){} mis=FREE_MIS; st=newState(); dIdx=0; selTray=null; deaths=0; harvested=0; delivered=false; auto=false; errs=0; heat=0; power=true; dayT=.45; autoOn=new Set(); lastCrop=[]; tab="pult";
 today=defaultSet(); shownG=st.trays.map(t=>t.g); $("#msb").innerHTML="🌿 ∞"; $("#tkind").textContent=`Вільний режим · без місій · ${K} клас`; $("#tname").textContent="🌿 Вільна ферма"; $("#tsay").textContent=FREE_MIS.say;
 drawPlants(); applyEnv(); render();
 showOv(`<div style="font-size:52px">🌿</div><h2>Вільна ферма</h2><p>Тут немає місій і кінця. Сій, поливай, збирай і продавай.</p><p style="font-size:14.5px;color:#5c6f62">Що більше врожаїв збереш, то більше автоматики відкриється: автополив, розумний вентилятор, світло, автозбір і автопосів.</p><div class="row"><button class="pr" data-a="go">Почати</button></div>`); }
function freeAuto(s){ const o=outTemp(dIdx), pre=climate(st,s,o);
 if(autoOn.has("water")) st.trays.forEach((t,i)=>{ if(t.m<45&&!s.water.has(i)){ s.water.add(i); water(i); } });
 if(autoOn.has("fan")){ if(pre.T>26) s.fan=true; if(pre.T>30) s.mist=true; }
 if(autoOn.has("light")){ s.lamp=pre.T>29?11:14; if(pre.T<17) s.heat=true; } }
function freeAfter(){ if(autoOn.has("harv")){ const L=st.trays.map((t,i)=>i).filter(i=>st.trays[i].crop&&!st.trays[i].dead&&st.trays[i].g>=1); if(L.length){ L.forEach(i=>lastCrop[i]=st.trays[i].crop); doHarvest(L); let sum=0; Object.entries(st.stock).forEach(([k,v])=>{ sum+=v*CROPS[k].price; }); st.money+=Math.round(sum); st.stock={}; } }
 if(autoOn.has("sow")) st.trays.forEach((t,i)=>{ if(!t.crop&&lastCrop[i]) sow(st,i,lastCrop[i]); });
 const nx=AUTO.find(a=>!autoOn.has(a.k)&&harvested>=a.n); if(nx){ autoOn.add(nx.k); FXF.unlock++; render();
  showOv(`<div style="font-size:52px">🔓</div><h2>${nx.e} ${nx.t}</h2><p>${nx.d}</p><p style="font-size:14.5px;color:#5c6f62">Відкрито, бо ти зібрав уже ${harvested} врожаїв.</p><div class="row"><button data-a="photo">📸 Облетіти ферму й зняти</button><button class="pr" data-a="go">Далі</button></div>`,a=>{ if(a==="photo") photoToBag(); }); } }
let mis=null, st=null, dIdx=0, selTray=null, tab="pult", today=null, quizOk=0, quizN=0, auto=false, busyDay=false, mistOn=false, deaths=0, harvested=0, delivered=false, sheetState=null, rules=[], pickedCards=new Set(), errs=0;
function set(){ return today||{lamp:12,fan:false,heat:false,mist:false,water:new Set()}; }
function newState(){ return {day:0,money:500,trays:Array.from({length:TRAYS},newTray),hist:[],stock:{},last:{T:22,H:60}}; }
function outTemp(i){ return FREE? freeOut(i) : mis.out? mis.out[Math.min(i,mis.out.length-1)] : Math.round(rnd(18,25)); }
function defaultSet(){ return {lamp:14,fan:false,heat:false,mist:false,water:new Set()}; }
function prefill(n,crops){ // попередні дні з історією
 (crops||["goroh","redys","sonyah","brokoli","goroh","redys"]).forEach((c,i)=>{ if(c) sow(st,i,c); }); st.money=500;
 for(let d=0;d<n;d++){ const s=defaultSet(); st.trays.forEach((t,i)=>{ if(t.m<50) s.water.add(i); }); const o=Math.round(rnd(17,25)); const c=climate(st,s,o); if(c.T>25) s.fan=true; s.lamp=Math.round(rnd(10,16)); step(st,s,o); }
 const ms=shuffle([31,38,46,53,61,69]); st.trays.forEach((t,i)=>{ t.h=Math.max(t.h,90); t.m=ms[i]+Math.round(rnd(-2,2)); }); }
function order(){ const o=Object.assign({},mis.order); if(K<=6){ o.goroh=1.4; o.redys=.9; } return o; }
/* ⚡ сила трофея (site/syla.js). saved і bonus рахують допомогу: учителеві йде результат без неї, тож на оцінку сила не впливає */
let SY="", saved=0, savedI=-1, savedH=0, bonus=0;
const sila=()=>window.SYLA?SYLA.kind("ferma"):"", chipS=()=>window.SYLA?SYLA.chip("ferma"):"";
function helpedBy(){ const g=mis.goal||{}; if(saved) return !!(g.alive||g.noMould||(g.aliveMin&&aliveN()-saved<g.aliveMin)||(g.harvest&&harvested-savedH<g.harvest)); if(bonus) return !!(g.money&&st.money-bonus<g.money); return SY==="chas"&&mis.xd&&dIdx>mis.days-1; }
function startMission(i){ FREE=false; try{ sessionStorage.setItem("ferma-mode","0") }catch(e){} if(!$("#msn")) $("#msb").innerHTML='🗺️ <span id="msn">1</span>/8'; MI=i; lastKinds=[]; const c=ls.get("ferma-cur",{}); c[K]=i; ls.set("ferma-cur",c); ls.set("ferma-k",K); mis=MISSIONS[i]; SY=sila(); saved=savedH=bonus=0; savedI=-1;
 if(SY==="chas"&&mis.goal&&(mis.goal.harvest||mis.goal.order||mis.goal.quiz)) mis=Object.assign({},mis,{days:mis.days+1,xd:1});
 st=newState(); dIdx=0; selTray=null; quizOk=0; quizN=0; deaths=0; harvested=0; delivered=false; auto=false; errs=0; heat=0; power=true; dayT=.45;
 if(mis.humid) st.humid=mis.humid;
 if(mis.k==="sheet"){ tab="sheet"; sheetState=makeSheet(); }
 else if(mis.k==="rules"){ prefill(mis.pre); tab="rules"; rules=K>=7?[{c1:{s:"T",op:">",v:27},a:"fan"}]:[]; pickedCards=new Set(); }
 else if(mis.id==="order"){ tab="pult"; }
 else if(mis.id==="start"){ tab="pult"; }
 else { prefill(mis.pre||3, mis.id==="mould"?["goroh","redys","sonyah","brokoli","goroh","sonyah"]:null); tab="pult"; }
 if(mis.id==="mould"){ st.trays[2].mould=2; st.trays[2].h=70; st.trays[2].m=88; if(K>=7){ st.trays[4].fakeSensor=true; } }
 today=defaultSet(); shownG=st.trays.map(t=>t.g); $("#msn").textContent=i+1;
 const kinds={grow:"Місія",sheet:"Таблиця",rules:"Автоматизація",mould:"Розслідування"};
 $("#tkind").textContent=`Місія ${i+1} з 8 · ${mis.boss?"⚡ Випробування":kinds[mis.k]||"Місія"} · ${K} клас`;
 $("#tname").textContent=mis.e+" "+mis.n; $("#tsay").textContent=mis.id==="order"?`Ресторан замовив ${fmt(order().goroh)} кг гороху й ${fmt(order().redys)} кг редиски до ${mis.days}-го дня. Горох росте ~10 днів, редиска ~7. Виконай замовлення і май 550+ грн.`:mis.say;
 drawPlants(); applyEnv(); render();
 showOv(`<div style="font-size:52px">${mis.e}</div><h2>${mis.boss?"⚡ ":""}${mis.n}</h2><p>${esc($("#tsay").textContent)}</p>${i===0?`<p style="font-size:14.5px;color:#5c6f62">Обери лоток (у списку або на 3D-стелажі) → «Посіяти». Налаштуй світло й полив, тоді тисни «☀️ Наступний день». Рослини люблять 18–26 °C, вологість ґрунту 40–80 % і 12–16 год світла.</p>`:""}${chipS()}${SY==="pid"?`<p style="font-size:16px"><b>Порада агронома.</b> ${tipFor().replace("💡 ","")}</p>`:""}<div class="row"><button class="pr" data-a="go">Почати</button></div>`,()=>{ if(mis.id==="mould") investigate(); else if(mis.quiz) morningQuiz(); });
}
function goalsHTML(){ if(!mis) return ""; const g=mis.goal||{}; const out=[]; const alive=st.trays.filter(t=>t.crop&&!t.dead).length;
 if(FREE){ const nx=AUTO.find(a=>!autoOn.has(a.k)); return [`🌿 вільно`,`✂️ зібрано ${harvested}`,autoOn.size?`🤖 ${AUTO.filter(a=>autoOn.has(a.k)).map(a=>a.e).join("")}`:"",nx?`🔓 ${nx.e} після ${nx.n} врожаїв`:"🏆 уся автоматика"].filter(Boolean).map(x=>`<span>${x}</span>`).join(""); }
 if(mis.days&&mis.k!=="rules") out.push(`📅 день ${dIdx}/${mis.days}`);
 if(g.harvest) out.push(`✂️ зібрано ${harvested}/${g.harvest}`);
 if(g.quiz) out.push(`❓ відповідей ${quizOk}/${g.quiz}`);
 if(g.aliveMin) out.push(`🌱 живих ${alive} (треба ≥${g.aliveMin})`);
 if(g.order){ const o=order(); out.push(`🫛 ${fmt(st.stock.goroh||0)}/${fmt(o.goroh)} кг`,`🌱 ${fmt(st.stock.redys||0)}/${fmt(o.redys)} кг`,`💰 ≥550`); }
 if(g.noMould) out.push(`🍄 без цвілі`);
 return out.map(x=>`<span>${x}</span>`).join(""); }

/* ---------- панель ---------- */
let fmBest=500;
function render(){ if(!FREE&&st&&st.money>fmBest&&mis&&mis.k!=="sheet"){ fmBest=st.money; try{ window.LIVE&&LIVE.report&&LIVE.report({fm:Math.round(fmBest)}); }catch(e){} } $("#hday").textContent=mis&&mis.k!=="sheet"?`День ${dIdx+1}`:"📊"; $("#hmon").textContent="💰 "+Math.round(st.money); $("#tgoal").innerHTML=goalsHTML();
 const T=[]; if(mis.k==="sheet") T.push(["sheet","📊 Журнал"]); else { if(mis.k==="rules") T.push(["rules","🤖 Правила"]); T.push(["pult","🎛️ Пульт"],["data","📈 Дані"]); }
 $("#tabs").innerHTML=T.map(([k,n])=>`<button type="button" data-t="${k}" class="${tab===k?"on":""}">${n}</button>`).join("");
 const B=$("#body"); document.body.classList.toggle("sheetmode",mis.k==="sheet");
 if(tab==="pult") B.innerHTML=pultHTML(); else if(tab==="data"){ B.innerHTML=dataHTML(); drawCharts(); } else if(tab==="rules") B.innerHTML=rulesHTML(); else if(tab==="sheet") B.innerHTML=sheetHTML();
 const nx=$("#nx");
 if(mis.k==="sheet"){ nx.textContent="✅ Перевірити журнал"; nx.disabled=false; }
 else if(mis.k==="rules"){ nx.textContent=auto?"⏳ Автопілот працює…":"🤖 Запустити автопілот на "+mis.days+" днів"; nx.disabled=auto; }
 else { nx.textContent=dIdx>=mis.days?"🏁 Завершити":"☀️ Наступний день ▶"; const e=energy(); nx.disabled=busyDay||(mis.power&&e>budget()); }
 drawPlants(); applyEnv(); }
function budget(){ return mis.power? mis.power[Math.min(dIdx,mis.power.length-1)]-(K>=8?2:0) : Infinity; }
function energy(){ const s=set(); return r1(s.lamp*POWER.lampH+(s.fan?POWER.fan:0)+(s.heat?POWER.heat:0)+(s.mist?POWER.mist:0)+s.water.size*POWER.pump); }
function bar(v,c){ return `<div class="mini"><i style="width:${Math.max(0,Math.min(100,v))}%;background:${c}"></i></div>`; }
function pultHTML(){ const s=set(); const o=outTemp(dIdx); const pre=climate(st,s,o); const ro=mis.k==="rules"; const readyN=st.trays.filter(t=>t.crop&&!t.dead&&t.g>=1).length;
 let top0 = readyN&&!ro?`<div class="sec" style="background:#fff9db;border-color:#ffe066"><b>✂️ Готово до збору: ${readyN} лот.</b><div class="acts"><button data-a="harvall">✂️ Зібрати все готове</button></div></div>`:"";
 const tc=pre.T>30||pre.T<14?"bad":pre.T>26||pre.T<18?"warn":"okc", hc=pre.H>82?"bad":pre.H>72?"warn":"okc";
 let h=top0+`<div class="sec"><h3>📡 Прогноз на сьогодні</h3><div class="sens"><div><b class="${tc}">${fmt(pre.T)}°</b><small>у теплиці</small></div><div><b class="${hc}">${pre.H}%</b><small>вологість повітря</small></div><div><b>${o}°</b><small>надворі</small></div></div>`;
 if(mis.power){ const e=energy(), b=budget(); h+=`<p style="margin:8px 0 0;font-weight:800" class="${e>b?"bad":"okc"}">⚡ Енергія: ${fmt(e)} з ${b} кВт·год ${e>b?"— забагато! Вимкни щось.":""}</p><small style="color:#5c6f62">світло ${POWER.lampH} кВт·год/год · вентилятор ${POWER.fan} · туман ${POWER.mist} · обігрів ${POWER.heat} · полив лотка ${POWER.pump}</small>`; }
 h+=`</div>`;
 if(!ro){ h+=`<div class="sec"><h3>🎛️ Керування</h3>
  <div class="ctl"><label>💡 Світло: <b id="lv">${s.lamp}</b> год</label><input type="range" min="0" max="18" value="${s.lamp}" id="lamp" aria-label="Годин світла"></div>
  <div class="ctl"><button class="tg ${s.fan?"on":""}" data-tg="fan">🌀 Вентилятор</button><button class="tg ${s.mist?"on":""}" data-tg="mist">🌫️ Туман</button><button class="tg ${s.heat?"on":""}" data-tg="heat">🔥 Обігрів</button></div>
  <div class="ctl"><button class="tg" data-a="waterdry">💧 Полити сухі (&lt;45%)</button><small style="color:#5c6f62">полито сьогодні: ${s.water.size}</small></div></div>`; }
 h+=`<div class="sec"><h3>🌱 Лотки</h3><div class="trays">${st.trays.map((t,i)=>{ const C=t.crop?CROPS[t.crop]:null; const st2=!t.crop?"порожній":t.dead?"💀 загинув":t.mould>=2?"🍄 цвіль!":t.g>=1?"✂️ готово":`${Math.round(t.g*100)}%`;
  const mm=t.fakeSensor?140:Math.round(t.m);
  return `<div role="button" tabindex="0" class="tr ${selTray===i?"sel":""}" data-tray="${i}"><div class="h"><span>${i+1}. ${C?C.e+" "+C.n:"—"}</span><span>${s.water.has(i)?"💧":""}</span></div><small>${st2}</small>${t.crop&&!t.dead&&t.g>=1&&!ro?`<span class="hv" data-hv="${i}">✂️ Зібрати</span>`:""}${!t.crop&&!ro?`<span class="hv sw">🌱 Посіяти</span>`:""}
   ${C?`<div class="bars"><small>ріст</small>${bar(t.g*100,"#40c057")}<small>здоров'я ${Math.round(t.h)}%</small>${bar(t.h,t.h<40?"#fa5252":t.h<75?"#fab005":"#2b8a3e")}</div>`:""}<small>ґрунт ${mm}% ${mm<25?"🏜️":mm>85?"🌊":""}</small>${bar(Math.min(100,mm),mm<25||mm>85?"#fa5252":mm<40||mm>80?"#fab005":"#4dabf7")}</div>`; }).join("")}</div>`;
 if(selTray!=null&&!ro){ const t=st.trays[selTray]; h+=`<div class="acts trayacts"><b style="align-self:center">Лоток ${selTray+1}:</b>${!t.crop?Object.entries(CROPS).map(([k,C])=>`<button data-sow="${k}" ${st.money<C.seed?"disabled":""}>${C.e} ${C.n} · ${C.seed} грн · ${C.days} дн</button>`).join(""):""}
  <button data-a="water" ${!t.crop&&false?"disabled":""}>${s.water.has(selTray)?"↩️ Не поливати":"💧 Полити"}</button>${t.crop&&!t.dead&&t.g>=1?`<button data-a="harv">✂️ Зібрати</button>`:""}${t.crop&&(t.dead||t.mould>=2)?`<button data-a="clean">🧹 Прибрати</button>`:""}</div>`; }
 h+=`</div>`;
 const stock=Object.entries(st.stock).filter(([k,v])=>v>0);
 h+=`<div class="sec"><h3>📦 Склад і продаж</h3>${stock.length?stock.map(([k,v])=>`${CROPS[k].e} ${CROPS[k].n}: <b>${fmt(v)} кг</b> × ${CROPS[k].price} грн`).join("<br>"):"<small>Поки порожньо. Збери врожай.</small>"}
  ${stock.length&&mis.id!=="order"?`<div class="acts"><button data-a="sell">💰 Продати все</button></div>`:""}${mis.id==="order"&&!delivered?`<div class="acts"><button data-a="deliver" ${canDeliver()?"":"disabled"}>🍽️ Віддати замовлення ресторану</button></div>`:""}${delivered?"<p class='okc'><b>✅ Замовлення виконано!</b></p>":""}</div>`;
 return h; }
function canDeliver(){ const o=order(); return (st.stock.goroh||0)>=o.goroh-1e-9&&(st.stock.redys||0)>=o.redys-1e-9; }

document.addEventListener("input",e=>{ if(e.target.id==="lamp"){ today.lamp=+e.target.value; $("#lv").textContent=today.lamp; applyEnv(); if(mis.power){ render(); } } });
document.addEventListener("change",e=>{ if(e.target.id==="lamp") render(); if(e.target.closest(".rule")) readRules(); });
document.addEventListener("click",e=>{
 const tb=e.target.closest("[data-t]"); if(tb){ tab=tb.dataset.t; render(); return; }
 const hv=e.target.closest("[data-hv]"); if(hv){ selTray=+hv.dataset.hv; doHarvest([selTray]); return; }
 const tr=e.target.closest("[data-tray]"); if(tr){ selTray=+tr.dataset.tray; render(); setTimeout(()=>document.querySelector("#body .acts.trayacts")?.scrollIntoView({block:"nearest",behavior:"smooth"}),30); return; }
 const tg=e.target.closest("[data-tg]"); if(tg&&today){ today[tg.dataset.tg]=!today[tg.dataset.tg]; render(); return; }
 const sw=e.target.closest("[data-sow]"); if(sw){ if(sow(st,selTray,sw.dataset.sow)){ toast(`Посіяно: ${CROPS[sw.dataset.sow].n}`); today.water.add(selTray); water(selTray); } render(); return; }
 const a=e.target.closest("#body [data-a]"); if(!a) return; const A=a.dataset.a;
 if(A==="water"){ if(today.water.has(selTray)) today.water.delete(selTray); else { today.water.add(selTray); water(selTray); } render(); }
 else if(A==="waterdry"){ st.trays.forEach((t,i)=>{ if(t.m<45&&!today.water.has(i)){ today.water.add(i); water(i); } }); render(); }
 else if(A==="harv") doHarvest([selTray]);
 else if(A==="harvall") doHarvest(st.trays.map((t,i)=>i).filter(i=>st.trays[i].crop&&!st.trays[i].dead&&st.trays[i].g>=1));
 else if(A==="clean"){ clean(st,selTray); render(); }
 else if(A==="sell"){ let sum=0; Object.entries(st.stock).forEach(([k,v])=>{ sum+=v*CROPS[k].price; }); st.money+=Math.round(sum); st.stock={}; toast(`💰 Продано на ${Math.round(sum)} грн`); render(); }
 else if(A==="deliver"){ const o=order(); st.stock.goroh-=o.goroh; st.stock.redys-=o.redys; const pay=Math.round((o.goroh*CROPS.goroh.price+o.redys*CROPS.redys.price)*1.2); st.money+=pay; delivered=true; toast(`🍽️ Ресторан заплатив ${pay} грн (+20% за вчасну доставку)`); render(); checkWin(); }
 else if(A==="addrule"){ rules.push({c1:{s:"T",op:">",v:28},a:"fan"}); render(); }
 else if(A==="delrule"){ rules.splice(+a.dataset.i,1); render(); }
 else if(A==="and"){ const r=rules[+a.dataset.i]; r.c2=r.c2?null:{s:"H",op:">",v:75}; render(); }
 else if(A==="card"){ const i=+a.dataset.i; if(pickedCards.has(i)) pickedCards.delete(i); else if(pickedCards.size<5) pickedCards.add(i); else toast("Не більше 5 правил"); render(); }
 else if(A==="sheetchk"){ checkSheet(); }
});

/* ---------- наступний день ---------- */
$("#nx").onclick=async()=>{ if(mis.k==="sheet") return checkSheet(); if(mis.k==="rules") return runAuto(); if(busyDay) return;
 if(dIdx>=mis.days) return endMission();
 if(FREE) freeAuto(today);
 await nextDay(today); today=Object.assign(defaultSet(),{lamp:today.lamp,fan:today.fan,mist:false,heat:false});
 if(FREE){ freeAfter(); render(); return; }
 if(dIdx>=mis.days) return endMission();
 if(mis.quiz&&quizOk<mis.goal.quiz) morningQuiz(); };
async function nextDay(s,fast){ busyDay=true; render(); const o=outTemp(dIdx); if(mis.id==="heat") heat=Math.min(1,Math.max(0,(o-26)/10)); if(mis.power) power=false;
 const g0=st.trays.map(t=>t.crop?t.g:0); const res=step(st,s,o); dIdx++;
 const g1=st.trays.map(t=>t.crop?t.g:0); mistOn=s.mist;
 const d0=dayT; await tween(fast?700:1500,k=>{ dayT=(d0+k)%1; drawPlants(g0.map((g,i)=>g+(g1[i]-g)*k)); });
 dayT=.45; power=true; mistOn=false; busyDay=false; shownG=g1;
 res.ev.forEach(ev=>{ if(ev.k==="dead"&&SY==="zah"&&!saved){ saved=1; savedI=ev.i; Object.assign(st.trays[ev.i],{dead:false,h:45,m:50,mould:0}); SYLA.say(`Лоток ${ev.i+1} мав загинути, але одужав`); return; } if(ev.k==="dead"){ deaths++; toast(`💀 Лоток ${ev.i+1} загинув: ${why(st.hist[st.hist.length-1],st.trays[ev.i])}`,4200); } if(ev.k==="mould") toast(`🍄 На лотку ${ev.i+1} з'явилась цвіль! Забагато вологи.`,4200); });
 const ready=st.trays.filter(t=>t.crop&&!t.dead&&t.g>=1).length; if(ready&&!fast) setTimeout(()=>toast(`✂️ Готово до збору: ${ready} лот.`),res.ev.length?4300:0);
 render(); return res; }
function doHarvest(list){ let kg=0,n=0; list.forEach(i=>{ const r=harvest(st,i); if(r){ n++; kg+=r.kg; harvested++; window.DANI&&DANI.add("ferma",[CROPS[r.crop].n,r.kg,CROPS[r.crop].price]); if(i===savedI){ savedH=1; savedI=-1; } if(SY==="uda"){ st.money+=15; bonus+=15; } } }); if(n) toast(`✂️ Зібрано ${n} лот. — ${fmt(kg)} кг. Урожай на складі, його можна продати.${SY==="uda"?` 🍀 Премія +${n*15} грн.`:""}`,3500); render(); checkWin(); }
function why(rec,t){ if(rec.T>32) return "перегрів (понад 32°)"; if(t.m<15) return "пересохла земля"; if(t.mould>=2) return "цвіль"; if(rec.lamp<6) return "замало світла"; return "поганий догляд"; }
function aliveN(){ return st.trays.filter(t=>t.crop&&!t.dead).length; }
function checkWin(){ if(FREE) return; const g=mis.goal; if(g.harvest&&harvested>=g.harvest) endMission(); if(g.order&&delivered&&dIdx>0&&st.money>=g.money) endMission(); }
function endMission(){ const g=mis.goal||{}; let ok=true, why2=[];
 if(g.harvest&&harvested<g.harvest){ ok=false; why2.push(`зібрано лише ${harvested} з ${g.harvest}`); }
 if(g.quiz&&quizOk<g.quiz){ ok=false; why2.push(`правильних відповідей ${quizOk} з ${g.quiz} — дні скінчились`); }
 if(g.aliveMin&&aliveN()<g.aliveMin){ ok=false; why2.push(`живих лотків ${aliveN()}, а треба ${g.aliveMin}`); }
 if(g.noMould&&st.trays.some(t=>t.mould>=2)){ ok=false; why2.push("лишилась цвіль"); }
 if(g.alive&&deaths>0){ ok=false; why2.push(`загинуло лотків: ${deaths}`); }
 if(g.order&&!delivered){ ok=false; why2.push("замовлення не виконано"); }
 if(g.money&&st.money<g.money){ ok=false; why2.push(`на рахунку ${Math.round(st.money)} грн з ${g.money}`); }
 finish(ok,why2); }
const glInit=()=>window.GL&&GL.init({id:"ferma",title:"Цифрова ферма",k:K,set:K+" клас",total:MISSIONS.length,unit:"місій"});
function finish(ok,why2,extra){ auto=false; let s=0; if(ok){ s=3; if(deaths>0) s--; if(deaths>1||errs>2) s--; if(mis.quiz){ const wrong=quizN-quizOk; s=wrong===0?3:wrong===1?2:1; if(deaths) s=Math.max(1,s-1); } s=Math.max(1,s); const a=starsOf(K); a[MI]=Math.max(a[MI]||0,s); ls.set("ferma-save",SAVE); }
 { const helped=ok&&helpedBy(), d1=deaths+saved; let s1=s; if(ok&&saved){ s1=mis.quiz?Math.max(1,s-1):Math.max(1,3-(d1>0)-(d1>1||errs>2)); }
  const qw=mis.quiz?Math.max(0,quizN-quizOk):0, W={}; if(d1) W["загинули лотки"]=d1; if(helped) W["допомогла сила трофея"]=1; if(qw) W["хибна відповідь на планірці"]=qw; if(errs) W["помилка в розрахунках"]=errs; if(!ok) (why2||[]).forEach(t=>{ t=String(t).replace(/[|~,:]/g," ").slice(0,50); W[t]=(W[t]||0)+1; });
  window.GL&&GL.lv(MI,{ok:ok&&!helped,s:s1,e:d1+qw+errs+(ok?0:1),w:W}); if(ok&&SY==="sts") SYLA.salut(); }
 showOv(ok?`<div class="stars">${"⭐".repeat(s)}${"<s>⭐</s>".repeat(3-s)}</div><h2>${mis.boss?"🏆 Випробування пройдено!":"Місію виконано!"}</h2>${extra||""}<p>На рахунку: <b>${Math.round(st.money)} грн</b>${deaths?` · загинуло лотків: ${deaths}`:""}</p>${MI===7?`<p>🎉 Ти пройшов усі місії ${K} класу — справжній агро-інженер!</p>`:""}<div class="row">${window.DANI&&DANI.ready("ferma")?`<button data-a="tab">${DANI.G.ferma.btn}</button>`:`<button data-a="photo">📸 Облетіти ферму й зняти</button>`}<button data-a="again">🔁 Спробуй ще</button>${MI<7?`<button class="pr" data-a="next">Далі ▶</button>`:""}</div>`
  :`<div style="font-size:48px">🥀</div><h2>Не вийшло</h2>${extra||""}<p>${why2.map(esc).join("<br>")}</p><p style="font-size:14.5px;color:#5c6f62">${tipFor()}</p><div class="row"><button class="pr" data-a="again">🔁 Спробуй ще</button></div>`,a=>{ if(a==="tab"){ $("#ov").hidden=false; DANI.offer("ferma",$("#ov [data-a=tab]")); return; } if(a==="photo"){ const ov=$("#ov"), keep=ov.innerHTML, cb=ov.onclick; photoToBag().then(()=>{ ov.innerHTML=keep; ov.onclick=cb; ov.hidden=false; }); return; } if(a==="next") startMission(MI+1); else startMission(MI); }); }
function tipFor(){ return {heat:"💡 У спеку вмикай вентилятор і туман, зменш світло до 10–12 год і поливай щодня.",mould:"💡 Цвіль любить вологе повітря й мокру землю: вентилятор щодня і полив лише тих лотків, де земля нижче 45 %.",power:"💡 Найбільше енергії їсть світло. Скороти години світла, а вентилятор вмикай лише в теплі дні.",order:"💡 Горох посій одразу (3 лотки), редиску — до 5-го дня (2–3 лотки). Не забувай поливати й збирати.",auto:"💡 Потрібні правила на спеку (вентилятор, туман), на сухий ґрунт (полив) і на холод (обігрів).",data:"💡 Відповідь шукай у вкладці «📈 Дані»: там графіки й таблиця по днях."}[mis.id]||"💡 Тримай 18–26 °C, ґрунт 40–80 % і 12–16 год світла."; }

/* ---------- вкладка «Дані» ---------- */
function dataHTML(){ const H=st.hist.slice(-8); return `<div class="sec"><h3>🌡️ Температура й вологість</h3><canvas class="ch" id="ch1" width="400" height="150"></canvas><small>🔴 у теплиці · ⚪ надворі · 🔵 вологість повітря (%)</small></div>
 <div class="sec"><h3>💧 Вологість ґрунту по лотках</h3><canvas class="ch" id="ch2" width="400" height="140"></canvas></div>
 <div class="sec"><h3>📋 Журнал днів</h3>${H.length?`<table class="sheet"><tr><th>День</th><th>°C</th><th>Волог.</th><th>Світло</th><th>Вент.</th><th>Витрати</th></tr>${H.map(r=>`<tr><td>${r.day}</td><td>${fmt(r.T)}</td><td>${r.H}%</td><td>${r.lamp} год</td><td>${r.fan?"так":"—"}</td><td>${r.cost} грн</td></tr>`).join("")}</table>`:"<small>Ще немає даних — проживи перший день.</small>"}</div>`; }
function drawCharts(){ const H=st.hist.slice(-8); const c1=$("#ch1"); if(c1&&H.length){ const g=c1.getContext("2d"), W=c1.width, Hh=c1.height; g.clearRect(0,0,W,Hh);
  const x=i=>30+i*(W-70)/Math.max(1,H.length-1), yT=v=>Hh-20-(v-5)/(40-5)*(Hh-35), yH=v=>Hh-20-v/100*(Hh-35);
  g.strokeStyle="#e9ecef"; g.fillStyle="#868e96"; g.font="11px Nunito"; [10,20,30,40].forEach(v=>{ g.beginPath(); g.moveTo(28,yT(v)); g.lineTo(W-40,yT(v)); g.stroke(); g.fillText(v+"°",4,yT(v)+4); });
  g.fillStyle="#1c7ed6"; [20,40,60,80].forEach(v=>g.fillText(v+"%",W-34,yH(v)+4)); g.fillStyle="#ffe3e3"; g.fillRect(28,yT(40),W-68,yT(30)-yT(40)); g.fillStyle="#d3f9d8"; g.fillRect(28,yT(26),W-68,yT(18)-yT(26));
  const line=(f,c,w,d)=>{ g.strokeStyle=c; g.lineWidth=w; g.setLineDash(d||[]); g.beginPath(); H.forEach((r,i)=>{ const yy=f(r); i?g.lineTo(x(i),yy):g.moveTo(x(i),yy); }); g.stroke(); g.setLineDash([]); H.forEach((r,i)=>{ g.fillStyle=c; g.beginPath(); g.arc(x(i),f(r),3,0,7); g.fill(); }); };
  line(r=>yH(r.H),"#4dabf7",2,[4,3]); line(r=>yT(r.out),"#adb5bd",2); line(r=>yT(r.T),"#e03131",3);
  g.fillStyle="#495057"; H.forEach((r,i)=>g.fillText("д"+r.day,x(i)-8,Hh-4)); }
 const c2=$("#ch2"); if(c2){ const g=c2.getContext("2d"), W=c2.width, Hh=c2.height; g.clearRect(0,0,W,Hh); const bw=(W-40)/TRAYS; const y=v=>Hh-20-v/100*(Hh-30);
  g.fillStyle="#e7f5ff"; g.fillRect(20,y(80),W-25,y(40)-y(80)); g.fillStyle="#868e96"; g.font="11px Nunito"; g.fillText("80%",0,y(80)+4); g.fillText("40%",0,y(40)+4);
  st.trays.forEach((t,i)=>{ const v=t.fakeSensor?140:t.m; const vv=Math.min(100,v); g.fillStyle=v<25||v>85?"#fa5252":v<40||v>80?"#fab005":"#4dabf7"; g.fillRect(24+i*bw+6,y(vv),bw-12,y(0)-y(vv)); g.fillStyle="#495057"; g.fillText("Л"+(i+1),24+i*bw+bw/2-8,Hh-4); g.fillText(Math.round(v)+"%",24+i*bw+bw/2-10,y(vv)-3); }); } }

/* ---------- ранкові питання (читання даних) ---------- */
let lastKinds=[];
function morningQuiz(){ const H=st.hist.slice(-5); const days=H.map(r=>r.day); const D=H[Math.floor(Math.random()*H.length)];
 const kinds=["hotday","dry","wet","lightmin","coldday","humid","readT","readOut"]; if(K>=7) kinds.push("avg","diff"); if(K>=8) kinds.push("count");
 const uniq=(arr,f,mx)=>{ const v=arr.map(f); const best=mx?Math.max(...v):Math.min(...v); return v.filter(x=>x===best).length===1; };
 const valid=k=>k==="hotday"?uniq(H,r=>r.T,1):k==="coldday"?uniq(H,r=>r.out,0):k==="lightmin"?uniq(H,r=>r.lamp,0):k==="humid"?uniq(H,r=>r.H,1):k==="dry"?uniq(st.trays,t=>Math.round(t.m),0):k==="wet"?uniq(st.trays,t=>Math.round(t.m),1):true;
 let pool=kinds.filter(k=>valid(k)&&!lastKinds.includes(k)); if(!pool.length) pool=kinds.filter(valid);
 const kd=pool[Math.floor(Math.random()*pool.length)]; lastKinds.push(kd); if(lastKinds.length>3) lastKinds.shift();
 let q,ans,opts=null,num=false,vals=null;
 const by=(f,mx)=>H.reduce((a,b)=>(mx?f(b)>f(a):f(b)<f(a))?b:a);
 const near=(v,step,fm)=>{ const set=new Set([v]); while(set.size<4){ const d=(Math.floor(Math.random()*4)+1)*step*(Math.random()<.5?-1:1); set.add(r1(v+d)); } return shuffle([...set]); };
 if(kd==="hotday"){ q="У який день у теплиці було найтепліше? (червона лінія)"; ans=by(r=>r.T,1).day; opts=days.map(d=>"День "+d); }
 else if(kd==="coldday"){ q="У який день надворі було найхолодніше? (сіра лінія)"; ans=by(r=>r.out,0).day; opts=days.map(d=>"День "+d); }
 else if(kd==="lightmin"){ q="У який день світло горіло найменше годин? Подивись у таблицю у вкладці «Дані» — або згадай свої налаштування."; ans=by(r=>r.lamp,0).day; opts=days.map(d=>"День "+d); }
 else if(kd==="humid"){ q="У який день вологість повітря була найвищою? (синя пунктирна лінія)"; ans=by(r=>r.H,1).day; opts=days.map(d=>"День "+d); }
 else if(kd==="dry"){ q="Який лоток зараз найсухіший? Подивись на стовпчики ґрунту."; const ms=st.trays.map(t=>t.fakeSensor?999:Math.round(t.m)); ans=ms.indexOf(Math.min(...ms))+1; opts=st.trays.map((_,i)=>"Лоток "+(i+1)); }
 else if(kd==="wet"){ q="У якому лотку ґрунт зараз найвологіший?"; const ms=st.trays.map(t=>Math.round(t.m)); ans=ms.indexOf(Math.max(...ms))+1; opts=st.trays.map((_,i)=>"Лоток "+(i+1)); }
 else if(kd==="readT"){ q=`Яка температура була в теплиці в день ${D.day}? (червона лінія)`; ans=r1(D.T); vals=near(ans,1.5); }
 else if(kd==="readOut"){ q=`Яка температура була надворі в день ${D.day}? (сіра лінія)`; ans=D.out; vals=near(ans,2); }
 else if(kd==="avg"){ const L=H.slice(-3); q=`Яка середня температура в теплиці за останні 3 дні (дні ${L.map(r=>r.day).join(", ")})? Округли до десятих.`; ans=r1(L.reduce((a,r)=>a+r.T,0)/3); num=true; }
 else if(kd==="diff"){ const a=H[H.length-2], b=H[H.length-1]; q=`На скільки відсотків змінилась вологість повітря з дня ${a.day} на день ${b.day}? (зменшення — з мінусом)`; ans=b.H-a.H; num=true; }
 else if(kd==="count"){ q="Скільки з останніх 5 днів температура в теплиці була вищою за 24°?"; ans=H.filter(r=>r.T>24).length; num=true; }
 if(vals){ opts=vals.map(v=>fmt(v)+"°"); }
 const chart=`<div style="text-align:left">${dataHTML().split('<div class="sec"><h3>📋')[0]}</div>`;
 showOv(`<h2>❓ Ранкова планірка</h2><p><b>${esc(q)}</b></p>${chart}${num?`<p><input class="qin" id="qin" inputmode="decimal" autocomplete="off"> <button class="pr" data-a="qok" type="button">Відповісти</button></p>`:`<div class="opts">${opts.map((o,i)=>`<button type="button" data-a="q${vals?vals[i]:(kd==="dry"||kd==="wet")?i+1:days[i]}">${o}</button>`).join("")}</div>`}`,
  (a)=>{ let v; if(a==="qok"){ v=parseFloat(($("#qin")?.value||"").replace(",",".")); } else v=+a.slice(1); quizN++;
   const right=num?Math.abs(v-ans)<=.11:Math.abs(v-ans)<1e-6; if(right) quizOk++;
   toast(right?"✅ Правильно!":`❌ Правильна відповідь: ${(kd==="dry"||kd==="wet")?"лоток "+ans:(num||vals)?String(ans).replace(".",",")+(vals?"°":""):"день "+ans}`,3500); render(); if(mis.goal.quiz&&quizOk>=mis.goal.quiz) setTimeout(endMission,900); },{keep:true});
 setTimeout(drawCharts,30); if(num) setTimeout(()=>$("#qin")?.focus(),200); }

/* ---------- розслідування цвілі ---------- */
function investigate(){ const rows=st.trays.map((t,i)=>{ const hist=st.hist.slice(-3); const near=hist.map(r=>Math.min(99,r.H+(i===2?20:Math.round(rnd(-3,3))))); const m=t.fakeSensor?[138,141,140]:i===2?[84,87,88]:hist.map(r=>Math.round(r.m[i]));
  const gr=t.crop?(i===2?"-3%":"+"+Math.round(rnd(9,13))+"%"):"—"; return {i,near,m,gr}; });
 const fake=K>=7;
 showOv(`<h2>🔍 Розслідування</h2><p>Дані датчиків за 3 останні дні. Познач лоток із цвіллю${fake?" і лоток, де <b>датчик несправний</b>":""}.</p>
  <table class="sheet"><tr><th>Лоток</th><th>Вологість біля лотка, %</th><th>Ґрунт, %</th><th>Ріст за добу</th><th>Відповідь</th></tr>${rows.map(r=>`<tr><td class="lb">${r.i+1}. ${st.trays[r.i].crop?CROPS[st.trays[r.i].crop].e:""}</td><td>${r.near.join(" · ")}</td><td>${r.m.join(" · ")}</td><td>${r.gr}</td><td><select data-inv="${r.i}"><option value="ok">норма</option><option value="mould">цвіль</option>${fake?'<option value="fake">датчик несправний</option>':""}</select></td></tr>`).join("")}</table>
  <div class="row"><button class="pr" data-a="inv" type="button">Перевірити</button></div>`,()=>{
   const v={}; document.querySelectorAll("[data-inv]").forEach(s=>v[s.dataset.inv]=s.value);
   const okM=v[2]==="mould"&&Object.entries(v).filter(([k,x])=>x==="mould").length===1; const okF=!fake||v[4]==="fake";
   if(okM&&okF){ toast("✅ Точно! Лоток 3 прибрано й пересіяно. Тепер не дай цвілі повернутись.",4200); clean(st,2); sow(st,2,"redys"); if(fake){ st.trays[4].fakeSensor=false; } render(); }
   else { errs++; toast(!okM?"❌ Подивись, де вологість біля лотка найбільша, а ріст — мінусовий.":"❌ Вологість ґрунту 140 % неможлива — це несправний датчик.",4500); setTimeout(investigate,600); } },{keep:true}); }

/* ---------- автоматизація ---------- */
const CARDS=[ {c1:{s:"T",op:">",v:27},a:"fan",ok:1,t:"ЯКЩО температура > 27° ТО увімкнути вентилятор"},{c1:{s:"m",op:"<",v:45},a:"water",ok:1,t:"ЯКЩО найсухіший лоток < 45% ТО полити сухі лотки"},
 {c1:{s:"T",op:">",v:31},a:"mist",ok:1,t:"ЯКЩО температура > 31° ТО увімкнути туман"},{c1:{s:"T",op:"<",v:17},a:"heat",ok:1,t:"ЯКЩО температура < 17° ТО увімкнути обігрів"},
 {c1:{s:"T",op:">",v:27},a:"heat",ok:0,t:"ЯКЩО температура > 27° ТО увімкнути обігрів"},{c1:{s:"H",op:"<",v:99},a:"waterall",ok:0,t:"ЯКЩО вологість повітря < 99% ТО полити всі лотки"},
 {c1:{s:"T",op:"<",v:40},a:"lamp10",ok:0,t:"ЯКЩО температура < 40° ТО світло 10 год"},{c1:{s:"m",op:">",v:60},a:"water",ok:0,t:"ЯКЩО найсухіший лоток > 60% ТО полити сухі лотки"} ];
let cardOrder=null;
function rulesHTML(){ let h=`<div class="sec"><h3>🤖 Правила автопілота</h3><p style="margin:0 0 6px;font-size:14px">Щоранку автопілот дивиться на вчорашні дані датчиків і виконує правила, умова яких справджується. Світло за замовчуванням 12 год.</p>`;
 if(K<=6){ cardOrder=cardOrder||shuffle(CARDS.map((_,i)=>i)); h+=`<p style="font-size:14px;margin:4px 0"><b>Обери до 5 правил</b>, які допоможуть теплиці пережити тиждень:</p>`+cardOrder.map(i=>`<button type="button" class="card2 ${pickedCards.has(i)?"on":""}" data-a="card" data-i="${i}">${pickedCards.has(i)?"✅":"⬜"} ${CARDS[i].t}</button>`).join(""); }
 else { h+=rules.map((r,i)=>`<div class="rule" data-ri="${i}">ЯКЩО ${condSel(r.c1,i,1)} ${r.c2?"<b>І</b> "+condSel(r.c2,i,2):""} ${K>=9?`<button type="button" data-a="and" data-i="${i}" class="tg" style="padding:3px 8px">${r.c2?"− І":"+ І"}</button>`:""} ТО <select data-f="a">${Object.entries(ACTS).map(([k,v])=>`<option value="${k}" ${r.a===k?"selected":""}>${v}</option>`).join("")}</select><button type="button" class="x" data-a="delrule" data-i="${i}">✕</button></div>`).join("")+(rules.length<6?`<div class="acts"><button data-a="addrule">➕ Додати правило</button></div>`:""); }
 h+=`</div><div class="sec"><h3>🌡️ Прогноз на тиждень</h3><p style="margin:0;font-family:'JetBrains Mono',monospace">${mis.out.map((t,i)=>`д${i+1}: ${t}°`).join(" · ")}</p></div>`;
 if(autoLog.length) h+=`<div class="sec"><h3>📜 Журнал автопілота</h3><div class="log">${autoLog.join("<br>")}</div></div>`;
 return h; }
function condSel(c,i,n){ return `<select data-f="s${n}">${Object.entries(SENS).filter(([k])=>k!=="lamp").map(([k,v])=>`<option value="${k}" ${c.s===k?"selected":""}>${v}</option>`).join("")}</select><select data-f="o${n}"><option ${c.op==="<"?"selected":""}>&lt;</option><option ${c.op===">"?"selected":""}>&gt;</option></select><input data-f="v${n}" type="number" value="${c.v}" inputmode="numeric">`; }
function readRules(){ document.querySelectorAll(".rule[data-ri]").forEach(el=>{ const r=rules[+el.dataset.ri]; const g=f=>el.querySelector(`[data-f="${f}"]`); r.c1={s:g("s1").value,op:g("o1").value,v:+g("v1").value}; if(r.c2&&g("s2")) r.c2={s:g("s2").value,op:g("o2").value,v:+g("v2").value}; r.a=g("a").value; }); }
document.addEventListener("input",e=>{ if(e.target.closest(".rule")) readRules(); });
let autoLog=[];
async function runAuto(){ if(auto) return; if(K>=7) readRules(); const R=K<=6?[...pickedCards].map(i=>CARDS[i]):rules; if(!R.length){ toast("Спершу додай правила"); return; }
 auto=true; autoLog=[]; const snapshot=JSON.stringify({st,cards:[...pickedCards]}); tab="pult"; render();
 for(let d=0;d<mis.days;d++){ const {set:s,fired,val}=applyRules(st,R); today=s; s.water.forEach(i=>water(i)); render();
  const acts=fired.map(i=>ACTS[R[i].a]); autoLog.push(`<b>День ${dIdx+1}</b> (учора ${fmt(val.T)}°, ${val.H}%, сухий лоток ${Math.round(val.m)}%): ${acts.length?acts.join(", "):"нічого"}`);
  await new Promise(r=>setTimeout(r,500)); await nextDay(s,true); }
 auto=false; today=defaultSet(); tab="rules";
 const ok=aliveN()>=mis.goal.aliveMin; if(!ok){ const keep=autoLog; const p=JSON.parse(snapshot); }
 finish(ok,[`живих лотків ${aliveN()} з ${mis.goal.aliveMin}`],`<div class="log" style="margin:8px 0">${autoLog.join("<br>")}</div>`);
 if(!ok){ const lg=autoLog; startMissionQuiet(); autoLog=lg; } }
function startMissionQuiet(){ const keepRules=rules, keepCards=pickedCards; const ov=$("#ov").innerHTML; startMission(MI); $("#ov").innerHTML=ov; rules=keepRules; pickedCards=keepCards; }

/* ---------- журнал-таблиця ---------- */
function makeSheet(){ const rows=[]; for(let d=1;d<=7;d++){ const T=[21.5,23,24.5,27,29.5,26,22][d-1], H=[62,60,58,66,74,79,70][d-1], kg=[0,.5,.7,0,1.2,.6,.9][d-1]; rows.push([d,T,H,kg,Math.round(kg*170)]); }
 const tasks=[{l:"Загальний урожай, кг",ans:3.9,fn:"SUM"},{l:"Найвища температура, °C",ans:29.5,fn:"MAX"},{l:"Виручка за тиждень, грн",ans:rows.reduce((a,r)=>a+r[4],0),fn:"SUM"}];
 if(K>=7){ tasks.push({l:"Середня температура, °C (=ROUND(…;1))",ans:24.8,fn:"AVG",tol:.05},{l:"Найменша вологість, %",ans:58,fn:"MIN"}); }
 if(K>=8) tasks.push({l:"Прибуток: виручка мінус витрати 450 грн",ans:rows.reduce((a,r)=>a+r[4],0)-450,ref:true});
 if(K>=9){ tasks.push({l:"Скільки днів температура > 25° (COUNTIF)",ans:3,fn:"COUNTIF"},{l:"IF: середня вологість > 65 → «ризик цвілі», інакше «норма»",ans:"ризик цвілі",fn:"IF"}); }
 return {rows,tasks,vals:{},src:{},cur:0}; }
function cellVal(c,r){ const S=sheetState; if(r===1) return null; if(r>=2&&r<=8) return S.rows[r-2][c]; if(c===1&&r>=10) return S.vals[r]; return null; }
function sheetHTML(){ const S=sheetState; const cols="ABCDE";
 let h=`<div class="sec" style="position:sticky;top:-12px;z-index:2"><h3>✏️ Клітинка <span style="font-family:'JetBrains Mono',monospace">B${10+S.cur}</span>: ${esc(S.tasks[S.cur].l)}</h3><div class="fx"><b>fx</b><input id="fxi" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.src[10+S.cur]||"")}" placeholder="${K<=6?"=SUM(D2:D8) або число":"=SUM(D2:D8)"}"><button class="tg on" data-a="fxok" type="button">↵</button></div><small style="color:#5c6f62">${K<=6?"Можна ввести число, але формула — краще: вона сама перерахується.":"Пиши саме формулу: =SUM, =AVERAGE, =MAX, =MIN, =COUNTIF, =IF, =ROUND (українські назви теж працюють)."}</small></div>
 <div class="sec" style="overflow:auto"><table class="sheet"><tr><th></th>${[...cols].map(c=>`<th>${c}</th>`).join("")}</tr><tr><th>1</th><td class="lb">День</td><td class="lb">Темп., °C</td><td class="lb">Волог., %</td><td class="lb">Урожай, кг</td><td class="lb">Виручка, грн</td></tr>
 ${S.rows.map((r,i)=>`<tr><th>${i+2}</th>${r.map(v=>`<td>${String(v).replace(".",",")}</td>`).join("")}</tr>`).join("")}<tr><th>9</th><td colspan="5"></td></tr>
 ${S.tasks.map((t,i)=>{ const R=10+i, v=S.vals[R], st2=S.res&&S.res[i]; return `<tr><th>${R}</th><td class="lb" colspan="1" style="white-space:normal;font-size:12px">${esc(t.l)}</td><td class="in ${st2==null?"":st2?"ok":"no"}" data-cell="${i}">${v==null?"":esc(typeof v==="number"?String(r1h(v)).replace(".",","):v)}</td><td colspan="3" style="text-align:left;font-size:11.5px;color:#5c6f62">${esc(S.src[R]||"")}</td></tr>`; }).join("")}</table></div>`;
 return h; }
const r1h=v=>Math.round(v*100)/100;
document.addEventListener("click",e=>{ const c=e.target.closest("[data-cell]"); if(c){ sheetState.cur=+c.dataset.cell; render(); setTimeout(()=>$("#fxi")?.focus(),50); return; } if(e.target.closest('[data-a="fxok"]')) commitCell(); });
document.addEventListener("keydown",e=>{ if(e.target.id==="fxi"&&e.key==="Enter"){ e.preventDefault(); commitCell(); } });
function commitCell(){ const S=sheetState; const inp=$("#fxi"); if(!inp) return; const src=inp.value.trim(); const R=10+S.cur; S.src[R]=src;
 try{ const r=evalFormula(src,(c,row)=>cellVal(c,row)); S.vals[R]=typeof r==="object"?r.v:r; S.used=S.used||{}; S.used[R]=r.used?[...r.used]:[]; }catch(err){ S.vals[R]="#ПОМИЛКА"; toast("⚠️ "+err.message,3000); }
 if(S.cur<S.tasks.length-1) S.cur++; render(); setTimeout(()=>$("#fxi")?.focus(),50); }
function checkSheet(){ const S=sheetState; S.res=S.tasks.map((t,i)=>{ const R=10+i, v=S.vals[R], src=S.src[R]||""; if(v==null) return false;
  const valOk = typeof t.ans==="string"? String(v).trim().toLowerCase()===t.ans : Math.abs(+v-t.ans)<=(t.tol||.011);
  const fOk = K<=6 || (src.startsWith("=") && (!t.fn || (S.used&&S.used[R]||[]).includes(t.fn)) && (!t.ref || /[A-Ea-e]\d/.test(src)));
  return valOk&&fOk; });
 const n=S.res.filter(Boolean).length; render();
 if(n===S.tasks.length){ finish(true,[],`<p>Усі ${n} підсумки пораховано ${K<=6?"":"формулами"}! 📊</p>`); }
 else { errs++; toast(`Правильно ${n} з ${S.tasks.length}. Червоні клітинки — переглянь${K>=7?" (потрібна саме формула з потрібною функцією)":""}.`,4000); } }

/* ---------- оверлеї й навігація ---------- */
function showOv(html,cb,opt){ const ov=$("#ov"); ov.innerHTML=`<div class="cd">${html}</div>`; ov.hidden=false; ov.onclick=e=>{ const b=e.target.closest("button[data-a],button[data-m]"); if(!b) return; ov.hidden=true; cb&&cb(b.dataset.a||"",b.dataset.m); }; }
function openMissions(){ const a=starsOf(K), u=unlocked(); showOv(`<h2>🗺️ Місії · ${K} клас</h2><div class="row" style="margin:0 0 6px"><button type="button" data-a="free">🌿 Вільно: без місій</button></div><div class="mis">${MISSIONS.map((m,i)=>`<button type="button" data-m="${i}" class="${m.boss?"boss":""} ${i===MI?"cur":""}" ${i>u?"disabled":""}><i>${i>u?"🔒":m.e}</i><span><b>${i+1}. ${m.n}</b><br><small>${a[i]?"⭐".repeat(a[i]):m.boss?"⚡ випробування":""}</small></span></button>`).join("")}</div><div class="row"><button data-a="close">Закрити</button></div>`,(x,m)=>{ if(x==="free") startFree(); else if(m!=null) startMission(+m); }); }
$("#msb").onclick=()=>{ if(!auto&&!busyDay) openMissions(); };
const ks=$("#ksel"); ks.value=K; ks.onchange=()=>{ if(auto||busyDay){ ks.value=K; return; } K=+ks.value; ls.set("ferma-k",K); const u=new URL(location); u.searchParams.set("k",K); history.replaceState(null,"",u); cardOrder=null; glInit(); if(FREE) startFree(); else startMission(Math.min(ls.get("ferma-cur",{})[K]||0,unlocked())); };

window.__ferma={ free(){ startFree(); }, get isFree(){ return FREE }, get autoOn(){ return [...autoOn] }, get harvested(){ return harvested }, get FXF(){ return FXF }, photo(){ return photoToBag(); }, get leafN(){ let n=0; const m=new THREE.Matrix4(); for(let i=0;i<leaves.count;i++){ leaves.getMatrixAt(i,m); if(Math.abs(m.elements[0])+Math.abs(m.elements[10])>1e-3) n++; } return n; }, get st(){return st}, get mis(){return mis}, get day(){return dIdx}, start(i){ startMission(i); }, today(){ return today; }, next(){ return $("#nx").click(); }, sheet(){ return sheetState; }, quiz(){ return {quizOk,quizN}; } };

resize(); requestAnimationFrame(frame); glInit(); modeAsk();
function modeAsk(){ let pre=null; try{ pre=sessionStorage.getItem("ferma-mode") }catch(e){}
 startMission(MI); $("#ov").hidden=true;
 showOv(`<div style="font-size:52px">🌱</div><h2>Цифрова ферма</h2><p>Як граємо?</p><div class="modes"><button type="button" class="pr ${pre==="1"?"":"sel"}" data-a="mis"><b>🎯 Місії</b><small>8 місій: спека, цвіль, автопілот, замовлення. Йде в залік учителю.</small></button><button type="button" class="${pre==="1"?"sel":""}" data-a="free"><b>🌿 Вільно</b><small>Без місій і без кінця. Автоматика відкривається за врожаї.</small></button></div>`,
  a=>{ if(a==="free") startFree(); else startMission(MI); }); }
