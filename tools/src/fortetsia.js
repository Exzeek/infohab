// Гра «Кібер-фортеця» — безпека в Інтернеті, 3D (three.js). Збірка: bash tools/build_fortetsia.sh
import * as THREE from 'three';
import { legenda } from "./legenda.js";
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TAC, SIGNS, MSG, DRAGONS, BANK, FAKE, GRADE, STAGES } from './fortetsia_data.js';

const $ = s => document.querySelector(s);
const ls = {get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const Q = new URLSearchParams(location.search); const ALL=Q.get("all")==="1";
let K = +(Q.get("k")||ls.get("fort-k",6)); if(!GRADE[K]) K=6;
const SAVE = Object.assign({stars:{},signs:{}}, ls.get("fort-save",{}));
const starsOf=k=>SAVE.stars[k]||(SAVE.stars[k]=[]);
const unlocked=()=>{ if(ALL) return 11; const a=starsOf(K); let i=0; while(i<11&&a[i]) i++; return i; };
let SI = Math.min(ls.get("fort-cur",{})[K]||0, unlocked());
const save=()=>ls.set("fort-save",SAVE);
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function toast(t,ms){ const el=$("#toast"); el.textContent=t; clearTimeout(toast.h); toast.h=setTimeout(()=>el.textContent="",ms||2600); }
const esc=s=>String(s).replace(/[<&>"]/g,c=>({"<":"&lt;","&":"&amp;",">":"&gt;",'"':"&quot;"}[c]));

/* ================== ЗВУК ================== */
let AC=null, soundOn=ls.get("fort-sound",false);
function ac(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } return AC; }
function tone(f,d,type,vol,slide){ if(!soundOn) return; const a=ac(); if(!a) return; const o=a.createOscillator(),g=a.createGain(); o.type=type||"sine"; o.frequency.value=f; if(slide) o.frequency.exponentialRampToValueAtTime(slide,a.currentTime+d); g.gain.value=vol||.1; g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime+d); }
function noise(d,vol,freq){ if(!soundOn) return; const a=ac(); if(!a) return; const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0); for(let i=0;i<x.length;i++) x[i]=(Math.random()*2-1)*(1-i/x.length); const s=a.createBufferSource(); s.buffer=b; const f=a.createBiquadFilter(); f.type="lowpass"; f.frequency.value=freq||800; const g=a.createGain(); g.gain.value=vol||.2; s.connect(f).connect(g).connect(a.destination); s.start(); }
const SFX={ laser:()=>tone(1400,.25,"sawtooth",.05,200), boom:()=>{noise(.6,.35,300);tone(70,.5,"sine",.15,30)}, good:()=>{tone(880,.15,"triangle",.07);setTimeout(()=>tone(1320,.2,"triangle",.06),90)}, bad:()=>tone(180,.4,"sawtooth",.07,90), gate:()=>noise(.4,.08,500), win:()=>[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>tone(f,.25,"triangle",.08),i*100)), msg:()=>tone(990,.06,"sine",.05), click:()=>tone(1600,.03,"square",.02) };

/* ================== 3D ================== */
const canvas=$("#gl"); let renderer;
try{ renderer=new THREE.WebGLRenderer({canvas,antialias:true}); }catch(e){ $("#nogl").hidden=false; throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene(); scene.fog=new THREE.FogExp2("#0a1236",.010);
const camera=new THREE.PerspectiveCamera(50,1,.1,600);
const CAM=new THREE.Vector3(0,9.2,19.5), LOOK=new THREE.Vector3(0,1.4,-14);

// небо з полярним сяйвом і зорями
const sky=new THREE.Mesh(new THREE.SphereGeometry(400,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:0}},
 vertexShader:`varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 vP;uniform float t;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){float y=vP.y;vec3 c=mix(vec3(.05,.08,.22),vec3(.01,.02,.07),smoothstep(0.,.7,y));
  float a=atan(vP.x,vP.z);float band=sin(a*3.+t*.15+sin(a*7.+t*.3)*.6)*.08+.32;
  float au=exp(-pow((y-band)*14.,2.))*smoothstep(.0,.2,y);c+=au*mix(vec3(.1,1.,.6),vec3(.6,.3,1.),.5+.5*sin(a*2.+t*.2))*.55;
  vec2 g=floor(vec2(a*120.,y*120.));float s=step(.996,h(g));c+=s*vec3(.9)*smoothstep(.05,.3,y)*(.6+.4*sin(t*3.+h(g)*40.));
  gl_FragColor=vec4(c,1.);}`}));
scene.add(sky);
scene.add(new THREE.HemisphereLight("#6a8cff","#0a0f2a",.9));
const moon=new THREE.DirectionalLight("#bcd4ff",1.4); moon.position.set(-20,30,10); scene.add(moon);

// земля з сяйливою сіткою
const ground=new THREE.Mesh(new THREE.PlaneGeometry(400,400).rotateX(-Math.PI/2),new THREE.ShaderMaterial({fog:true,uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{t:{value:0}}]),
 vertexShader:`varying vec3 wP;
 #include <fog_pars_vertex>
 void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
 }`,
 fragmentShader:`varying vec3 wP;uniform float t;
 #include <fog_pars_fragment>
 void main(){vec2 g=abs(fract(wP.xz/2.)-.5);float l=1.-smoothstep(0.,.04,min(g.x,g.y));
  float pulse=.5+.5*sin(wP.z*.2+t*2.);vec3 c=vec3(.02,.04,.12)+l*vec3(.1,.5,1.)*(.25+.35*pulse);
  gl_FragColor=vec4(c,1.);
 #include <fog_fragment>
 }`,fog:true}));
scene.add(ground);

// дорога
const road=new THREE.CatmullRomCurve3([new THREE.Vector3(-5,0,-46),new THREE.Vector3(4,0,-32),new THREE.Vector3(-4,0,-18),new THREE.Vector3(2,0,-7),new THREE.Vector3(0,0,1),new THREE.Vector3(0,0,6)]);
{ const N=200, pos=[], idx=[]; for(let i=0;i<=N;i++){ const p=road.getPointAt(i/N), tg=road.getTangentAt(i/N); const nx=-tg.z, nz=tg.x; pos.push(p.x+nx*1.8,.02,p.z+nz*1.8, p.x-nx*1.8,.02,p.z-nz*1.8); if(i<N){ const a=i*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); } }
 const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals();
 scene.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:"#141d45",roughness:.6,metalness:.4,side:THREE.DoubleSide})));
 [1.8,-1.8].forEach(o=>{ const pts=[]; for(let i=0;i<=N;i++){ const p=road.getPointAt(i/N), tg=road.getTangentAt(i/N); pts.push(new THREE.Vector3(p.x-tg.z*o,.05,p.z+tg.x*o)); }
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),200,.05,4),new THREE.MeshBasicMaterial({color:"#22d3ee"}))); }); }
// стовпи-пілони вздовж дороги
const pylons=[];
for(let i=1;i<10;i+=2){ const p=road.getPointAt(i/11), tg=road.getTangentAt(i/11); [-1,1].forEach(s=>{ const m=new THREE.Mesh(new THREE.OctahedronGeometry(.45,0),new THREE.MeshStandardMaterial({color:"#7ee0ff",emissive:"#1c7ed6",emissiveIntensity:1.5,metalness:.3,roughness:.2}));
 m.scale.set(.8,1.8,.8); m.position.set(p.x-tg.z*4.8*s,1.4,p.z+tg.x*4.8*s); scene.add(m); pylons.push(m); }); }
// летючі шестикутники-«дані»
const hexes=new THREE.InstancedMesh(new THREE.CylinderGeometry(.6,.6,.08,6),new THREE.MeshBasicMaterial({color:"#4dabf7",transparent:true,opacity:.35}),60); const hexD=[];
for(let i=0;i<60;i++){ hexD.push({x:(Math.random()-.5)*120,y:3+Math.random()*18,z:-90+Math.random()*80,s:.5+Math.random()*1.5,r:Math.random()*6}); } scene.add(hexes);

// ---------- фортеця ----------
const castle=new THREE.Group(); scene.add(castle);
const stone=new THREE.MeshStandardMaterial({color:"#2b3a78",roughness:.7,metalness:.2});
const edge=new THREE.MeshBasicMaterial({color:"#22d3ee"});
function wall(x1,x2,z){ const w=x2-x1; const m=new THREE.Mesh(new THREE.BoxGeometry(w,3.6,1.2),stone); m.position.set((x1+x2)/2,1.8,z); castle.add(m);
 for(let x=x1+.4;x<x2-.2;x+=1.1){ const c=new THREE.Mesh(new THREE.BoxGeometry(.6,.6,1.25),stone); c.position.set(x,3.9,z); castle.add(c); }
 const l=new THREE.Mesh(new THREE.BoxGeometry(w,.06,.06),edge); l.position.set((x1+x2)/2,3.62,z-.62); castle.add(l); }
wall(-13,-2.1,6); wall(2.1,13,6); wall(-13,-12,12);
const towerTops=[];
function tower(x,z,h,r){ const t=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.1,h,12),stone); t.position.set(x,h/2,z); castle.add(t);
 const roof=new THREE.Mesh(new THREE.ConeGeometry(r*1.3,2.4,12),new THREE.MeshStandardMaterial({color:"#5f3dc4",roughness:.5,metalness:.3,emissive:"#2b1a6b",emissiveIntensity:.5})); roof.position.set(x,h+1.2,z); castle.add(roof);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(r*1.02,.05,6,24),edge); ring.rotation.x=Math.PI/2; ring.position.set(x,h-.3,z); castle.add(ring);
 const orb=new THREE.Mesh(new THREE.SphereGeometry(.28,16,12),new THREE.MeshBasicMaterial({color:"#7ee0ff"})); orb.position.set(x,h+2.6,z); castle.add(orb); towerTops.push(orb); }
tower(-2.6,6,4.4,.8); tower(2.6,6,4.4,.8); tower(-13,6,6,1.4); tower(13,6,6,1.4);
// ворота
const gate=new THREE.Group(); castle.add(gate); gate.position.set(0,0,6);
for(let i=-2;i<=2;i++){ const b=new THREE.Mesh(new THREE.BoxGeometry(.12,3.4,.12),new THREE.MeshStandardMaterial({color:"#7ee0ff",emissive:"#1c7ed6",emissiveIntensity:.9})); b.position.set(i*.42,1.7,0); gate.add(b); }
for(let j=0;j<4;j++){ const b=new THREE.Mesh(new THREE.BoxGeometry(2,.1,.1),new THREE.MeshStandardMaterial({color:"#7ee0ff",emissive:"#1c7ed6",emissiveIntensity:.9})); b.position.set(0,.5+j*.85,0); gate.add(b); }
const arch=new THREE.Mesh(new THREE.TorusGeometry(2.1,.25,8,24,Math.PI),stone); arch.position.set(0,3.4,6); castle.add(arch);
// донжон з емблемою
const keep=new THREE.Mesh(new THREE.BoxGeometry(5,5.5,4),stone); keep.position.set(-8.5,2.75,11); castle.add(keep);
const keep2=new THREE.Mesh(new THREE.BoxGeometry(5,4.5,4),stone); keep2.position.set(8.5,2.25,11); castle.add(keep2);
const embC=document.createElement("canvas"); embC.width=embC.height=256; { const g=embC.getContext("2d"); g.fillStyle="#0b1640"; g.fillRect(0,0,256,256); g.strokeStyle="#22d3ee"; g.lineWidth=12; g.beginPath(); g.moveTo(128,24); g.lineTo(220,64); g.quadraticCurveTo(220,180,128,232); g.quadraticCurveTo(36,180,36,64); g.closePath(); g.stroke(); g.fillStyle="#ffd43b"; g.fillRect(96,120,64,52); g.strokeStyle="#ffd43b"; g.lineWidth=10; g.beginPath(); g.arc(128,118,22,Math.PI,0); g.stroke(); }
const emb=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(embC)})); emb.position.set(-8.5,3.2,13.02); castle.add(emb);
let GT0=null; function glowTex0(){ if(GT0) return GT0; const c=document.createElement("canvas"); c.width=c.height=64; const g=c.getContext("2d"), r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,"rgba(255,255,255,.9)"); r.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=r; g.fillRect(0,0,64,64); return GT0=new THREE.CanvasTexture(c); }
// світло у вікнах: теплі вікна на донжонах, вежах і стінах; блимають, а при влучанні в купол спалахують червоним
const winMat=new THREE.MeshBasicMaterial({color:"#ffc46b",toneMapped:false}), winDim=new THREE.MeshBasicMaterial({color:"#5a3a14",toneMapped:false}), wins=[];
{ const wg=new THREE.PlaneGeometry(.42,.62), add=(x,y,z,ry)=>{ const w=new THREE.Mesh(wg,Math.random()<.2?winDim:winMat); w.position.set(x,y,z); if(ry) w.rotation.y=ry; castle.add(w); wins.push(w);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex0(),color:"#ffae42",transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending})); h.scale.set(1.5,1.7,1); h.position.set(x,y,z+.05); castle.add(h); };
 [-10.3,-6.7].forEach(x=>[1.4,4.2].forEach(y=>add(x,y,13.02)));                       // донжон з емблемою
 [7.1,8.5,9.9].forEach(x=>[1.4,2.9].forEach(y=>add(x,y,13.02)));                        // другий донжон
 [[-13,1.4],[13,1.4]].forEach(([x,r])=>[2.2,3.8].forEach(y=>add(x,y,6+r+.02)));            // великі вежі
 [-2.6,2.6].forEach(x=>add(x,3.1,6.82));                                                // вежі біля воріт
 [-11,-8.6,-6.2,-3.9,3.9,6.2,8.6,11].forEach(x=>add(x,2.2,6.62));                       // стіни
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({color:"#ffb84d",transparent:true,opacity:.0,depthWrite:false})); glow.visible=false; }
// захисний купол
const dome=new THREE.Mesh(new THREE.SphereGeometry(12,48,24,0,Math.PI*2,0,Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:{value:0},col:{value:new THREE.Color("#22d3ee")},hp:{value:1},hit:{value:0}},
 vertexShader:`varying vec3 vN;varying vec3 vP;varying vec3 vW;void main(){vN=normalize(normalMatrix*normal);vP=position;vec4 w=modelViewMatrix*vec4(position,1.);vW=-w.xyz;gl_Position=projectionMatrix*w;}`,
 fragmentShader:`varying vec3 vN;varying vec3 vP;varying vec3 vW;uniform float t,hp,hit;uniform vec3 col;
 void main(){float fr=pow(1.-abs(dot(normalize(vN),normalize(vW))),2.5);vec2 q=vec2(atan(vP.x,vP.z)*6.,vP.y*1.2);vec2 hx=abs(fract(q+vec2(0.,mod(floor(q.x),2.)*.5))-.5);float l=1.-smoothstep(.0,.05,min(hx.x,hx.y));
  float a=(fr*.55+l*.12*(.6+.4*sin(t*2.+vP.y)))*(.35+.65*hp);vec3 c=mix(col,vec3(1.,.2,.2),hit);gl_FragColor=vec4(c,a+hit*.25);}`}));
dome.position.set(0,0,9); scene.add(dome);

// частинки
const starC=document.createElement("canvas");starC.width=starC.height=64;{const g=starC.getContext("2d");const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)");r.addColorStop(.3,"rgba(255,255,255,.6)");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(0,0,64,64);}
const glowTex=new THREE.CanvasTexture(starC); const parts=[];
function burst(pos,color,n,spd,up,life){ const g=new THREE.BufferGeometry(); const p=new Float32Array(n*3),v=[]; for(let i=0;i<n;i++){ p[i*3]=pos.x;p[i*3+1]=pos.y;p[i*3+2]=pos.z; const a=Math.random()*Math.PI*2,e=Math.random()*2-1; v.push([Math.cos(a)*spd*Math.random(),up*(Math.random()*.8+.2)+e,Math.sin(a)*spd*Math.random()]); }
 g.setAttribute("position",new THREE.BufferAttribute(p,3)); const m=new THREE.Points(g,new THREE.PointsMaterial({size:.35,map:glowTex,color,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); scene.add(m); parts.push({m,v,t:0,life:life||1.2}); }
let beams=[];
function beam(from,to,color){ const d=to.clone().sub(from); const L=d.length(); const g=new THREE.CylinderGeometry(.07,.07,L,6); g.translate(0,L/2,0); g.rotateX(Math.PI/2); const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color,transparent:true,blending:THREE.AdditiveBlending})); m.position.copy(from); m.lookAt(to); scene.add(m); beams.push({m,t:0}); }

// ---------- гінці ----------
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.2},o||{}));
function tex(draw,w=128,h=128){ const c=document.createElement("canvas"); c.width=w; c.height=h; draw(c.getContext("2d"),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
const envTex=tex((g,w,h)=>{ g.fillStyle="#f8f9fa"; g.fillRect(0,0,w,h); g.strokeStyle="#adb5bd"; g.lineWidth=4; g.beginPath(); g.moveTo(0,0); g.lineTo(w/2,h*.55); g.lineTo(w,0); g.stroke(); g.fillStyle="#e03131"; g.beginPath(); g.arc(w/2,h*.55,10,0,7); g.fill(); });
const qrTex=tex((g,w,h)=>{ g.fillStyle="#fff"; g.fillRect(0,0,w,h); g.fillStyle="#000"; for(let y=0;y<16;y++) for(let x=0;x<16;x++) if(Math.random()<.45) g.fillRect(8+x*7,8+y*7,7,7); [[8,8],[85,8],[8,85]].forEach(([x,y])=>{ g.fillRect(x,y,35,35); g.fillStyle="#fff"; g.fillRect(x+6,y+6,23,23); g.fillStyle="#000"; g.fillRect(x+11,y+11,13,13); }); });
const webTex=tex((g,w,h)=>{ g.fillStyle="#fff"; g.fillRect(0,0,w,h); g.fillStyle="#dee2e6"; g.fillRect(0,0,w,20); ["#fa5252","#fab005","#40c057"].forEach((c,i)=>{ g.fillStyle=c; g.beginPath(); g.arc(10+i*12,10,4,0,7); g.fill(); }); g.fillStyle="#4dabf7"; g.fillRect(10,32,w-20,30); g.fillStyle="#ced4da"; for(let i=0;i<4;i++) g.fillRect(10,72+i*12,w-20-(i%2)*30,6); });
const docTex=tex((g,w,h)=>{ g.fillStyle="#fff"; g.fillRect(0,0,w,h); g.fillStyle="#ced4da"; for(let i=0;i<7;i++) g.fillRect(14,20+i*14,w-28-(i%3)*18,6); g.fillStyle="#4c6ef5"; g.fillRect(14,h-26,40,14); });
function wingPair(col){ const g=new THREE.Group(); [-1,1].forEach(s=>{ const sh=new THREE.Shape(); sh.moveTo(0,0); sh.quadraticCurveTo(.6*s,.5,1.1*s,.2); sh.quadraticCurveTo(.7*s,-.05,0,0); const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),M(col,{side:THREE.DoubleSide,emissive:col,emissiveIntensity:.3})); m.rotation.x=-Math.PI/2; const p=new THREE.Group(); p.add(m); p.userData.s=s; g.add(p); }); return g; }
function makeCourier(c){ const g=new THREE.Group(); const body=new THREE.Group(); g.add(body); g.userData.body=body; let wings=null;
 if(c==="mail"){ const e=new THREE.Mesh(new THREE.BoxGeometry(1.4,.9,.08),[M("#e9ecef"),M("#e9ecef"),M("#e9ecef"),M("#e9ecef"),new THREE.MeshStandardMaterial({map:envTex}),new THREE.MeshStandardMaterial({map:envTex})]); e.position.y=1.6; body.add(e); wings=wingPair("#a5d8ff"); wings.position.set(0,1.6,0); body.add(wings); }
 else if(c==="sms"){ const p=new THREE.Mesh(new RoundedBoxGeometry(.8,1.4,.16,3,.1),M("#212529",{metalness:.6})); p.position.y=1.3; body.add(p); const s=new THREE.Mesh(new THREE.PlaneGeometry(.66,1.2),new THREE.MeshBasicMaterial({color:"#4dabf7"})); s.position.set(0,1.3,.09); body.add(s);
  const b=new THREE.Mesh(new RoundedBoxGeometry(.5,.22,.02,2,.05),new THREE.MeshBasicMaterial({color:"#fff"})); b.position.set(0,1.5,.1); body.add(b);
  [-.2,.2].forEach(x=>{ const l=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.6),M("#495057")); l.position.set(x,.3,0); body.add(l); l.userData.leg=x; }); }
 else if(c==="tg"){ const sh=new THREE.BufferGeometry(); sh.setAttribute("position",new THREE.Float32BufferAttribute([0,0,-1, -.8,0,.6, 0,.15,.4, 0,0,-1, .8,0,.6, 0,.15,.4, 0,0,-1, 0,.15,.4, 0,-.3,.5],3)); sh.computeVertexNormals();
  const m=new THREE.Mesh(sh,M("#4dabf7",{side:THREE.DoubleSide,emissive:"#1c7ed6",emissiveIntensity:.4})); m.position.y=1.8; m.scale.setScalar(1.2); body.add(m); }
 else if(c==="game"){ const b=new THREE.Mesh(new RoundedBoxGeometry(1,1,1,2,.15),M("#9775fa",{emissive:"#5f3dc4",emissiveIntensity:.3})); b.position.y=.9; body.add(b);
  [-.22,.22].forEach(x=>{ const e=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),new THREE.MeshBasicMaterial({color:"#fff"})); e.position.set(x,1.05,.5); body.add(e); const p=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:"#000"})); p.position.set(x,1.05,.6); body.add(p); });
  const a=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.4),M("#fcc419")); a.position.set(0,1.6,0); body.add(a); }
 else if(c==="qr"||c==="site"||c==="file"){ const t=c==="qr"?qrTex:c==="site"?webTex:docTex; const w=c==="site"?1.6:1.1, h=c==="file"?1.4:1.1; const p=new THREE.Mesh(new THREE.BoxGeometry(w,h,.06),[M("#ced4da"),M("#ced4da"),M("#ced4da"),M("#ced4da"),new THREE.MeshStandardMaterial({map:t,emissive:"#ffffff",emissiveIntensity:.15,emissiveMap:t}),M("#ced4da")]); p.position.y=1.7; body.add(p);
  const prop=new THREE.Group(); const bl=new THREE.Mesh(new THREE.BoxGeometry(1.2,.03,.12),M("#868e96")); prop.add(bl); const bl2=bl.clone(); bl2.rotation.y=Math.PI/2; prop.add(bl2); prop.position.y=1.7+h/2+.2; body.add(prop); g.userData.prop=prop; }
 else if(c==="dragon"){ const col=["#e03131","#7048e8","#2f9e44","#f08c00"][Math.floor(Math.random()*4)]; const mm=M(col,{emissive:col,emissiveIntensity:.25,flatShading:true});
  const b=new THREE.Mesh(new THREE.CapsuleGeometry(.45,1.4,4,8),mm); b.rotation.x=Math.PI/2; b.position.y=2; body.add(b);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.18,.3,1,6),mm); neck.position.set(0,2.5,.9); neck.rotation.x=.8; body.add(neck);
  const head=new THREE.Mesh(new THREE.ConeGeometry(.3,.9,6),mm); head.position.set(0,2.95,1.45); head.rotation.x=Math.PI/2; body.add(head);
  [-.12,.12].forEach(x=>{ const e=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:"#ffe066"})); e.position.set(x,3.05,1.3); body.add(e); });
  const tail=new THREE.Mesh(new THREE.ConeGeometry(.2,1.4,6),mm); tail.position.set(0,1.9,-1.4); tail.rotation.x=-Math.PI/2; body.add(tail);
  wings=wingPair(col); wings.scale.setScalar(1.8); wings.position.set(0,2.2,0); body.add(wings); }
 else if(c==="golem"){ const mm=M("#495057",{flatShading:true,roughness:.9}); const b=new THREE.Mesh(new THREE.DodecahedronGeometry(1.3,0),mm); b.position.y=2.4; body.add(b);
  const h=new THREE.Mesh(new THREE.DodecahedronGeometry(.6,0),mm); h.position.y=4; body.add(h); [-.22,.22].forEach(x=>{ const e=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:"#ff6b6b"})); e.position.set(x,4.05,.5); body.add(e); });
  [-1.5,1.5].forEach(x=>{ const a=new THREE.Mesh(new THREE.DodecahedronGeometry(.55,0),mm); a.position.set(x,2.2,0); body.add(a); }); [-.6,.6].forEach(x=>{ const l=new THREE.Mesh(new THREE.BoxGeometry(.6,1.2,.6),mm); l.position.set(x,.6,0); body.add(l); });
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.6),new THREE.MeshBasicMaterial({map:tex((g,w,h)=>{ g.fillStyle="#000"; g.fillRect(0,0,w,h); g.fillStyle="#40c057"; g.font="bold 30px monospace"; g.fillText("123456 qwerty",8,42); },256,64)})); sign.position.set(0,2.4,1.32); body.add(sign); }
 else if(c==="hood"){ const mm=M("#212529",{roughness:.9}); const b=new THREE.Mesh(new THREE.ConeGeometry(.9,2.6,10),mm); b.position.y=1.3; body.add(b); const h=new THREE.Mesh(new THREE.SphereGeometry(.45,16,12),mm); h.position.y=2.7; body.add(h);
  const face=new THREE.Mesh(new THREE.CircleGeometry(.3,16),new THREE.MeshBasicMaterial({color:"#000"})); face.position.set(0,2.65,.4); body.add(face); [-.1,.1].forEach(x=>{ const e=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:"#fa5252"})); e.position.set(x,2.7,.45); body.add(e); });
  const ph=new THREE.Mesh(new RoundedBoxGeometry(.25,.45,.05,2,.04),M("#adb5bd")); ph.position.set(.4,2.6,.35); body.add(ph); }
 if(wings) g.userData.wings=wings;
 const col=CCOL[c]||"#7ee0ff";
 body.traverse(o=>{ if(o.isMesh&&o.material&&o.material.emissive&&!o.material.map){ o.material=o.material.clone(); o.material.emissive.lerp(new THREE.Color(col),.35); o.material.emissiveIntensity=Math.max(o.material.emissiveIntensity||0,.45); } });
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:col,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending})); glow.scale.setScalar(3.4); glow.position.y=1.5; g.add(glow);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.7,.95,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending})); ring.position.y=.04; g.add(ring); g.userData.ring=ring;
 const lt=new THREE.PointLight(col,14,9,1.4); lt.position.set(0,2.2,1.2); g.add(lt);
 g.scale.setScalar(c==="golem"||c==="hood"?1.3:2.7);
 if(BADGE[c]){ const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:BADGE[c],depthWrite:false,transparent:true})); sp.scale.setScalar(1.1); sp.position.y=c==="dragon"?3.9:2.9; g.add(sp); }
 scene.add(g); return g; }
const CCOL={mail:"#74c0fc",sms:"#63e6be",tg:"#3bc9db",game:"#b197fc",qr:"#ffd43b",site:"#ff922b",file:"#f783ac",dragon:"#ff6b6b",golem:"#adb5bd",hood:"#ff6b6b"};
const BADGE={}; Object.entries({mail:"📧",sms:"💬",tg:"✈️",game:"🎮",qr:"🔳",site:"🌐",file:"📎",dragon:"🐉"}).forEach(([k,e])=>{ BADGE[k]=tex((g,w,h)=>{ g.fillStyle="rgba(10,20,60,.85)"; g.beginPath(); g.arc(64,64,58,0,7); g.fill(); g.strokeStyle=CCOL[k]||"#7ee0ff"; g.lineWidth=8; g.stroke(); g.font="64px serif"; g.textAlign="center"; g.textBaseline="middle"; g.fillText(e,64,70); }); });

/* знак на спині: справжній гінець несе ✅, шахрай — ознаку свого трюку. Видно, коли гінця розвертають */
function plateTex(m){ const bad=!!m.bad, sg=SIGNS[m.sg||(bad?"file":"ok")]||SIGNS.ok;
 return tex((g,w,h)=>{ g.fillStyle=bad?"#3b0d14":"#0d3320"; g.fillRect(0,0,w,h); g.strokeStyle=bad?"#ff6b6b":"#69db7c"; g.lineWidth=14; g.strokeRect(7,7,w-14,h-14);
  g.textAlign="center"; g.font="120px serif"; g.textBaseline="middle"; g.fillText(bad?sg.e:"✅",w/2,h*.42); g.fillStyle="#fff"; g.font="bold 34px Nunito,sans-serif"; g.fillText(bad?"ШАХРАЙ":"СПРАВЖНІЙ",w/2,h*.82); },256,256); }
function addPlate(o,m){ const b=o.userData.body; b.updateMatrixWorld(true); const bb=new THREE.Box3(); b.traverse(x=>{ if(x.isMesh){ x.geometry.computeBoundingBox(); const q=x.geometry.boundingBox.clone().applyMatrix4(x.matrix); bb.union(q); } });
 if(bb.isEmpty()) return; const s=Math.max(.7,Math.min(1.3,(bb.max.y-bb.min.y)*.6)); const p=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshBasicMaterial({map:plateTex(m),side:THREE.FrontSide}));
 p.rotation.y=Math.PI; p.position.set(0,(bb.min.y+bb.max.y)/2,bb.min.z-.06); b.add(p); o.userData.plate=p; }
async function unmask(o){ if(!o||!o.visible) return; const r0=o.rotation.y; SFX.click(); await tween(380,k=>{ o.rotation.y=r0+Math.PI*(1-Math.pow(1-k,3)); }); await wait(420); }
/* викритий шахрай стає 3D-карткою ознаки й летить у Книгу ознак */
const cards3=[];
function cardTex(m,caught,back){ const sg=SIGNS[m.sg||"file"]||SIGNS.file; return tex((g,w,h)=>{ const gr=g.createLinearGradient(0,0,0,h); gr.addColorStop(0,back?"#1b2a6b":"#2a0e3d"); gr.addColorStop(1,back?"#0b1233":"#120a26"); g.fillStyle=gr; g.fillRect(0,0,w,h);
  g.strokeStyle=back?"#7ee0ff":caught?"#ffd43b":"#ff6b6b"; g.lineWidth=18; g.strokeRect(9,9,w-18,h-18); g.textAlign="center"; g.textBaseline="middle"; g.fillStyle="#fff";
  if(back){ g.font="200px serif"; g.fillText("🛡️",w/2,h*.45); g.font="bold 40px Nunito,sans-serif"; g.fillText("Кібер-фортеця",w/2,h*.8); return; }
  g.font="bold 40px Nunito,sans-serif"; g.fillStyle=caught?"#ffd43b":"#ff8787"; g.fillText(caught?"ВИКРИТО!":"ПРОПУЩЕНО",w/2,70);
  g.font="190px serif"; g.fillStyle="#fff"; g.fillText(sg.e,w/2,h*.4);
  g.font="bold 44px Nunito,sans-serif"; const words=sg.n.split(" "); let ln="",ly=h*.66; const lines=[]; words.forEach(x=>{ if((ln+" "+x).trim().length>14){ lines.push(ln.trim()); ln=x; } else ln+=" "+x; }); lines.push(ln.trim());
  lines.slice(0,3).forEach((t,i)=>g.fillText(t,w/2,ly+i*52)); },360,512); }
function flyCard(m,from,caught){ if(!m||!m.bad||m.drag) return; const g=new RoundedBoxGeometry(1.8,2.56,.07,3,.08);
 const fm=new THREE.MeshBasicMaterial({map:cardTex(m,caught)}), bm=new THREE.MeshBasicMaterial({map:cardTex(m,caught,1)}), em=new THREE.MeshStandardMaterial({color:caught?"#ffd43b":"#ff6b6b",emissive:caught?"#ffb000":"#ff3030",emissiveIntensity:.8});
 const c=new THREE.Mesh(g,[em,em,em,em,fm,bm]); c.position.copy(from); c.scale.setScalar(.01); scene.add(c);
 const por=camera.aspect<1, dir=new THREE.Vector3(por?0:.28,por?.42:.08,.5).unproject(camera).sub(camera.position).normalize(), mid=camera.position.clone().addScaledVector(dir,por?8:7.5), A=from.clone(); cards3.push(c); FXC.card++;
 (async()=>{ await tween(700,k=>{ const e=1-Math.pow(1-k,3); c.position.lerpVectors(A,mid,e); c.rotation.y=(1-e)*Math.PI*4; c.scale.setScalar(.01+e*1.2); });
  await tween(900,k=>{ c.rotation.y=Math.sin(k*Math.PI*2)*.25; c.position.y=mid.y+Math.sin(k*Math.PI)*.15; });
  const to=new THREE.Vector3(.92,.9,.5).unproject(camera), B=c.position.clone(); to.lerp(camera.position,.55);
  await tween(600,k=>{ const e=k*k; c.position.lerpVectors(B,to,e); c.scale.setScalar(1.2*(1-e)+.02); c.rotation.y=e*Math.PI*2; });
  scene.remove(c); g.dispose(); const bk=$("#bk"); if(bk){ bk.classList.remove("pulse"); void bk.offsetWidth; bk.classList.add("pulse"); } SFX.msg(); })(); }
const FXC={card:0,unmask:0};

/* ---------- кадр ---------- */
let cur=null;   // поточний гінець {obj, p, dur, m, state}
let shake=0, domeHit=0, hp=3, hpMax=3;
/* ⚡ сила трофея (site/syla.js). vhp/vres рахують, як ішло б без сили: учителеві йде саме цей результат, тож на оцінку сила не впливає */
let SY="",vhp=3,vres=0,late=0,run5=0;
const sila=()=>window.SYLA?SYLA.kind("fortetsia"):"", chipS=()=>window.SYLA?SYLA.chip("fortetsia"):"";
function hurtHp(){ hp--; run5=0; if(--vhp<=0){ vhp=3; vres++; } updHp(); }
let cp=0, respawns=0, lastHint=""; /* Бульбик-чекпоінт */
const tweens=[]; const tween=(dur,fn)=>new Promise(r=>tweens.push({t:0,dur,fn,r}));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function resize(){ renderer.setSize(innerWidth,innerHeight,false); camera.aspect=innerWidth/innerHeight; camera.fov=camera.aspect<.8?66:camera.aspect<1.2?58:50; camera.updateProjectionMatrix(); }
addEventListener("resize",resize);
const CF={x:0,z:0,lz:0}; let last=performance.now(); const m4=new THREE.Matrix4(), q4=new THREE.Quaternion(), v3=new THREE.Vector3();
/* 🏆 легендарна річ: на стіні праворуч від воріт, на вузькому екрані ліворуч */
const legTick=legenda(scene,(g,a)=>{ if(a<1){ g.scale.setScalar(1.4); g.position.set(-4.4,3.6,6); g.rotation.y=.3; } else { g.scale.setScalar(2); g.position.set(5.7,3.6,6); g.rotation.y=-.35; } });
function frame(now){ const dt=Math.min(.05,(now-last)/1000); last=now; const t=now/1000; legTick(t,camera.aspect);
 sky.material.uniforms.t.value=t; ground.material.uniforms.t.value=t; dome.material.uniforms.t.value=t;
 domeHit=Math.max(0,domeHit-dt*1.2); dome.material.uniforms.hit.value=domeHit; dome.material.uniforms.hp.value=hp/hpMax;
 for(let i=tweens.length-1;i>=0;i--){ const w=tweens[i]; w.t+=dt*1000; const k=Math.min(1,w.t/w.dur); w.fn(k); if(k>=1){ tweens.splice(i,1); w.r(); } }
 pylons.forEach((p,i)=>{ p.rotation.y=t*.8+i; p.position.y=1.4+Math.sin(t*1.5+i)*.15; });
 hexD.forEach((h,i)=>{ h.z+=dt*1.5; if(h.z>10) h.z=-90; m4.compose(v3.set(h.x,h.y+Math.sin(t+i)*.4,h.z),q4.setFromAxisAngle(new THREE.Vector3(1,0,0),h.r+t*.3),new THREE.Vector3(h.s,h.s,h.s)); hexes.setMatrixAt(i,m4); }); hexes.instanceMatrix.needsUpdate=true;
 towerTops.forEach((o,i)=>o.scale.setScalar(1+Math.sin(t*3+i)*.12));
 winMat.color.setRGB(1,.77-.5*domeHit,.42-.3*domeHit); if(Math.random()<.01){ const w=wins[(Math.random()*wins.length)|0]; w.material=w.material===winMat?winDim:winMat; }
 if(cur&&cur.obj&&cur.obj.userData.ring){ const s=1+Math.sin(t*5)*.12; cur.obj.userData.ring.scale.set(s,1,s); }
 // гінець
 if(cur&&cur.obj){ const o=cur.obj, b=o.userData.body;
  if(cur.state==="walk"){ cur.p=Math.min(1,cur.p+dt/cur.dur); const pt=road.getPointAt(cur.p*.93), tg=road.getTangentAt(cur.p*.93); o.position.copy(pt); o.rotation.y=Math.atan2(tg.x,tg.z); updTimer(1-cur.p); if(cur.p>=1) onTimeout(); }
  b.position.y=Math.abs(Math.sin(t*6))*.12; if(o.userData.wings) o.userData.wings.children.forEach(w=>w.rotation.z=Math.sin(t*12)*.6*w.userData.s); if(o.userData.prop) o.userData.prop.rotation.y=t*14;
  b.children.forEach(ch=>{ if(ch.userData.leg!=null) ch.rotation.x=Math.sin(t*10+ch.userData.leg*20)*.5; }); }
 for(let i=parts.length-1;i>=0;i--){ const P=parts[i]; P.t+=dt; const p=P.m.geometry.attributes.position; for(let j=0;j<P.v.length;j++){ P.v[j][1]-=dt*4; p.setXYZ(j,p.getX(j)+P.v[j][0]*dt,p.getY(j)+P.v[j][1]*dt,p.getZ(j)+P.v[j][2]*dt); } p.needsUpdate=true; P.m.material.opacity=1-P.t/P.life; if(P.t>P.life){ scene.remove(P.m); P.m.geometry.dispose(); parts.splice(i,1); } }
 for(let i=beams.length-1;i>=0;i--){ const B=beams[i]; B.t+=dt; B.m.material.opacity=1-B.t/.4; if(B.t>.4){ scene.remove(B.m); beams.splice(i,1); } }
 { const o=cur&&cur.obj&&cur.state==="walk"?cur.obj:null, cz=o?o.position.z:-14, cx=o?o.position.x:0, k=1-Math.exp(-dt*1.6);
  CF.z+=(Math.min(0,(cz+14))*.2-CF.z)*k; CF.lz+=((cz-(-14))*.55-CF.lz)*k; CF.x+=(cx*.35-CF.x)*k; }
 shake=Math.max(0,shake-dt*1.4); camera.position.set(CAM.x+CF.x+Math.sin(t*.2)*.3+(Math.random()-.5)*shake,CAM.y+CF.z*.12+(Math.random()-.5)*shake,CAM.z+CF.z); camera.lookAt(LOOK.x+CF.x*1.4,LOOK.y,LOOK.z+CF.lz);
 renderer.render(scene,camera); requestAnimationFrame(frame); }

async function gateOpen(open){ const y0=gate.position.y, y1=open?3.2:0; SFX.gate(); await tween(350,k=>gate.position.y=y0+(y1-y0)*k); }
function removeCur(){ if(cur&&cur.obj){ scene.remove(cur.obj); } }
async function animAllow(bad){ const o=cur.obj, m=cur.m; cur.state="anim"; await gateOpen(true); const a=o.position.clone(), b=new THREE.Vector3(0,0,10);
 await tween(700,k=>{ o.position.lerpVectors(a,b,k); }); gateOpen(false);
 if(bad){ SFX.boom(); burst(o.position.clone().setY(1.5),"#ff4d4d",70,6,6,1.4); shake=.6; domeHit=1; o.visible=false; flyCard(m,o.position.clone().setY(2),false); } else { SFX.good(); burst(o.position.clone().setY(1.5),"#69db7c",40,3,4,1.1); await tween(300,k=>o.scale.setScalar(1-k)); } }
async function animBlock(bad){ const o=cur.obj, m=cur.m; cur.state="anim"; if(!m.drag){ FXC.unmask++; await unmask(o); } SFX.laser(); const target=o.position.clone().setY(1.6); towerTops.slice(0,2).forEach(tt=>{ const p=new THREE.Vector3(); tt.getWorldPosition(p); beam(p,target,bad?"#7ee0ff":"#ffa94d"); });
 await wait(180); burst(target,bad?"#7ee0ff":"#adb5bd",60,4,3,1.1); o.visible=false; if(!bad){ SFX.bad(); domeHit=.7; } else { SFX.boom(); flyCard(m,target.clone(),true); } }

/* ================== ЛОГІКА ================== */
const CH={mail:"📧",sms:"💬",tg:"✈️",game:"🎮",qr:"🔳",site:"🌐",file:"📎",dragon:"🐉"};
let glW={};
const glInit=()=>window.GL&&GL.init({id:"fortetsia",title:"Кібер-фортеця",k:K,set:K+" клас",total:12,unit:"етапів"});
const glMiss=t=>{ t=String(t||"помилка").slice(0,60); glW[t]=(glW[t]||0)+1; };
let stage=null, queue=[], qi=0, mistakes=0, looked=false, busy=false, autoNext=null;
/* 🌿 Вільно: без кінця й без життів; щодня одне нове правило, яке спершу показуємо окремо */
let FREE=false; const FR={day:0,caught:0,streak:0,best:ls.get("fort-free-best",0)};
const RULES=["link","file","code","prize","urg","money","hack","data","qr"];
function freeDay(){ const d=FR.day, nw=RULES[Math.min(d,RULES.length-1)], known=RULES.slice(0,Math.min(d+1,RULES.length)), fresh=d<RULES.length;
 const near=m=>m.g<=Math.max(5,K+1); const of=f=>{ const a=MSG.filter(m=>f(m)&&near(m)); return a.length?a:MSG.filter(f); };
 const nb=shuffle(of(m=>m.bad&&m.sg===nw)).slice(0,fresh?3:2), ob=shuffle(of(m=>m.bad&&known.includes(m.sg)&&m.sg!==nw)).slice(0,fresh?d?2:0:3), ok=shuffle(of(m=>!m.bad)).slice(0,8-nb.length-ob.length);
 return { rule:nw, fresh, q:shuffle(nb.concat(ob,ok)) }; }
function startFree(){ FREE=true; try{ sessionStorage.setItem("fort-mode","1") }catch(e){} FR.day=0; FR.caught=0; FR.streak=0; hp=hpMax=3; SY=sila(); updHp(); $("#stb").innerHTML="🌿 ∞"; dayIntro(); }
function dayIntro(){ removeCur(); cur=null; card.hidden=true; clearTimeout(autoNext); const D=freeDay(); stage={k:"wave",n:"Вільно"}; mistakes=0; const sg=SIGNS[D.rule];
 showOv(`<div style="font-size:50px">🌿</div><h2>День ${FR.day+1}</h2>${D.fresh?`<p>Нове правило на сьогодні:</p><div class="rule"><span>${sg.e}</span><div><b>${esc(sg.n)}</b><small>${esc(sg.d)}</small></div></div>`:`<p>Сьогодні всі правила разом. Розглядай кожного гінця 🔍</p>`}<p style="font-size:14px;opacity:.85">Вільний режим: без життів і без кінця. Викрито шахраїв: <b>${FR.caught}</b> · найдовша серія: <b>${FR.best}</b></p>${FR.day===0&&(SY==="chas"||SY==="pid")?chipS():""}<div class="row"><button type="button" class="pr" data-a="go">Почати день</button></div>`,
  a=>{ if(a==="go"){ queue=D.q; qi=0; nextCourier(); } }); }
const card=$("#card");
function pool(){ // переважно повідомлення свого класу й на клас нижче, трохи простіших для розминки
 const top=MSG.filter(m=>m.g===K||m.g===K-1||(K===4&&m.g===5)), low=MSG.filter(m=>m.g<K-1);
 const seen=ls.get("fort-seen-"+K,[]); const fr=a=>a.filter(m=>!seen.includes(MSG.indexOf(m)));
 let T=fr(top), Lw=fr(low); if(T.length<GRADE[K].n-1){ ls.set("fort-seen-"+K,[]); T=top; Lw=low; }
 const n=GRADE[K].n, nLow=K<=5?0:1; const pick=shuffle(T).slice(0,n-nLow).concat(shuffle(Lw).slice(0,nLow));
 return shuffle(pick); }
function markSeen(m){ const s=ls.get("fort-seen-"+K,[]); const i=MSG.indexOf(m); if(i>=0&&!s.includes(i)){ s.push(i); ls.set("fort-seen-"+K,s); } }
function updHp(){ $("#hp").textContent=FREE?"🛡️ ∞":"🛡️ "+"💙".repeat(Math.max(0,hp))+"🖤".repeat(Math.max(0,hpMax-hp)); }
function updTimer(f){ const i=card.querySelector(".timer i"); if(i) i.style.width=(f*100)+"%"; }

function startStage(i){ FREE=false; try{ sessionStorage.setItem("fort-mode","0") }catch(e){} SI=i; if(!$("#stn")) $("#stb").innerHTML='🗺️ <span id="stn">1</span>/12'; const c=ls.get("fort-cur",{}); c[K]=i; ls.set("fort-cur",c); ls.set("fort-k",K); $("#stn").textContent=i+1;
 stage=STAGES[i]; mistakes=0; glW={}; cp=0; respawns=0; lastHint=""; SY=sila(); vhp=3; vres=late=run5=0; hp=hpMax=SY==="zah"?4:3; updHp(); removeCur(); cur=null; card.hidden=true; clearTimeout(autoNext);
 const intro={wave:"Гінці йдуть до воріт. Розглянь кожного й виріши: пропустити чи заблокувати.",pw:"До фортеці йде Зламник паролів! Встанови пароль, який він не зламає.",drag:"Летить зграя вірусів-драконів! На кожному — назва файлу чи сайту. Сортуй швидко.",bank:"Біля воріт — «працівник банку» з телефоном. Не дай себе обдурити.",fake:"Хтось телефонує по відео… Схоже на друга. Але чи це справді він?"}[stage.k];
 const boss=stage.k!=="wave";
 showOv(`<div style="font-size:50px">${boss?{pw:"🗿",drag:"🐉",bank:"🕵️",fake:"🎭"}[stage.k]:"🏰"}</div><h2>${boss?"⚡ БОС: ":""}${stage.n}</h2><p>Етап ${i+1} з 12 · ${K} клас</p><p>${intro}</p>${chipS()}<div class="row"><button type="button" class="pr" data-a="go">${boss?"До бою!":"Почати"}</button></div>`, a=>{ if(a==="go") begin(); });
}
function begin(){ if(stage.k==="wave"){ queue=pool().slice(0,GRADE[K].n); qi=0; nextCourier(); }
 else if(stage.k==="drag"){ queue=shuffle(DRAGONS).slice(0,12).map(d=>Object.assign({c:"dragon",drag:1},d)); qi=0; nextCourier(); }
 else if(stage.k==="pw") bossPw(); else if(stage.k==="bank") bossChat("bank"); else if(stage.k==="fake") bossChat("fake"); }

/* Бульбик-чекпоінт (GameGene: відродження біля чекпоінта з підказкою, прогрес зберігається): кожні 4 гінці — чекпоінт */
function respawnOrEnd(){ if(respawns<2&&window.GG){ respawns++; GG.respawn({title:"Щит тріснув — Бульбик латає!",where:`Повертаю тебе до чекпоінта: ${stage.k==="drag"?"дракон":"гінець"} ${cp+1} з ${queue.length}. Щит відновлено.`,hint:lastHint||"Перед рішенням натисни 🔍 і порівняй справжню адресу з тим, ким назвався гінець.",keep:"Ознаки в 📖 Книзі збережено. Помилки рахуються лише для зірок, XP не знімаю.",onGo:()=>{ hp=hpMax; updHp(); qi=cp; nextCourier(); }}); return; } stageEnd(false); }
function nextCourier(){ clearTimeout(autoNext); removeCur(); if(FREE){ if(qi>=queue.length){ FR.day++; return dayIntro(); } } else { if(hp<=0) return respawnOrEnd(); if(qi>=queue.length) return stageEnd(true); }
 if(qi%4===0) cp=qi;
 const m=queue[qi++]; looked=false; busy=false;
 const base=GRADE[K].sec*(m.drag?.42:1)*(FREE?1.4:1), sec=base*(SY==="chas"?1.33:1); if(SY==="pid"&&qi===1&&!m.drag) looked=true;
 cur={m,obj:makeCourier(m.c),p:0,dur:sec,base,state:"walk"}; cur.obj.position.copy(road.getPointAt(0)); if(!m.drag) addPlate(cur.obj,m); SFX.msg();
 renderCard(); }
function renderCard(){ const m=cur.m; card.hidden=false;
 if(m.drag){ card.innerHTML=`<div class="hdr"><span class="ch">🐉</span><div><div class="from">Дракон ${qi} з ${queue.length}</div><div class="addr hid">Небезпечний файл чи сайт — або звичайний?</div></div></div><div class="big">${esc(m.t)}</div><div class="timer"><i></i></div><div class="acts"><button class="bOk" data-a="ok">✅ Пропустити</button><button class="bNo" data-a="no">🛡️ Блок</button></div>`; return; }
 card.innerHTML=`<div class="hdr"><span class="ch">${CH[m.c]}</span><div style="min-width:0"><div class="from">${esc(m.f)}</div><div class="addr ${looked?"":"hid"}">${looked?esc(m.a):"натисни 🔍, щоб побачити справжню адресу"}</div></div><span style="margin-left:auto;font-weight:800;opacity:.7">${FREE?`День ${FR.day+1} · ${qi}/${queue.length}`:`${qi}/${queue.length}`}</span></div>
  ${m.s?`<div class="subj">${esc(m.s)}</div>`:""}<div class="txt">${esc(m.t)}</div>
  <div class="chips">${m.l?`<span class="chip lnk" data-a="link">🔗 ${esc(m.l[0])}${looked?`<span class="real">→ ${esc(m.l[1])}</span>`:""}</span>`:""}${m.x?`<span class="chip">📎 ${esc(m.x)}</span>`:""}</div>
  <div class="timer"><i></i></div>
  <div class="acts"><button class="bOk" data-a="ok">✅ Пропустити</button><button class="bLook" data-a="look">🔍 Розглянути</button><button class="bNo" data-a="no">🛡️ Блок</button></div>`;
 updTimer(1-cur.p); }
card.addEventListener("click",e=>{ const b=e.target.closest("[data-a]"); if(!b||!cur) return; const a=b.dataset.a;
 if(a==="look"||a==="link"){ if(!looked){ looked=true; SFX.click(); renderCard(); } return; }
 if(a==="next"){ nextCourier(); return; }
 if((a==="ok"||a==="no")&&cur.state==="walk"&&!busy) decide(a==="ok"); });
function onTimeout(){ if(busy) return; toast("⏰ Гінець дійшов до воріт — ворота відчинились самі!"); decide(true,true); }
async function decide(allow,timeout){ busy=true; const m=cur.m; const right = allow ? !m.bad : !!m.bad;
 if(!m.drag) markSeen(m);
 if(right && m.sg && m.sg!=="ok"){ SAVE.signs[m.sg]=(SAVE.signs[m.sg]||0)+1; save(); }
 if(right&&m.sg==="ok"){ SAVE.signs.ok=(SAVE.signs.ok||0)+1; save(); }
 if(FREE){ if(right){ FR.streak++; if(m.bad) FR.caught++; if(FR.streak>FR.best){ FR.best=FR.streak; ls.set("fort-free-best",FR.best); } } else FR.streak=0; }
 if(right&&!FREE){ if(m.bad&&cur.p*cur.dur>cur.base) late++; if(SY==="uda"&&++run5>=5){ run5=0; if(hp<hpMax){ hp++; updHp(); SYLA.say("П'ять правильних поспіль: серце повернулося"); } } }
 if(!right&&!FREE){ mistakes++; hurtHp(); const sg0=SIGNS[m.sg||(m.bad?"file":"ok")]; glMiss(allow?"пропустив "+(sg0?sg0.n:"пастку"):"заблокував справжнє"); lastHint=(sg0?sg0.e+" "+sg0.n+": ":"")+(m.why||""); }
 // результат на картці
 const sg=SIGNS[m.sg||(m.bad?"file":"ok")];
 const title = right ? (allow?"✅ Правильно — це справжнє повідомлення":"🛡️ Влучно! Загрозу зупинено") : (allow?(timeout?"⏰ Не встиг — і всередину пробралась загроза!":"💥 Ой! Це була пастка"):"😕 Це було справжнє повідомлення");
 card.querySelector(".acts").outerHTML=`<div class="res ${right?"ok":"bad"}"><b class="t">${title}</b><br>${m.drag?"":`<span class="sgn">${sg.e} ${sg.n}</span><br>`}${esc(m.why)}${!m.drag&&m.a?`<div style="margin-top:6px;font-size:13.5px;opacity:.85">Справжня адреса: <span style="font-family:'JetBrains Mono',monospace;color:#ffd43b">${esc(m.a)}</span>${m.l?` · посилання → <span style="font-family:'JetBrains Mono',monospace;color:#ffd43b">${esc(m.l[1])}</span>`:""}</div>`:""}</div><div class="acts" style="margin-top:8px"><button class="bLook" data-a="next" style="flex:1!important">Далі ▶</button></div>`;
 const tm=card.querySelector(".timer"); if(tm) tm.remove();
 if(allow) await animAllow(!!m.bad); else await animBlock(!!m.bad);
 if(right) SFX.good();
 if(m.drag) autoNext=setTimeout(nextCourier,1800);
}
function stageEnd(win){ clearTimeout(autoNext); removeCur(); cur=null; card.hidden=true;
 { const e=mistakes+late, helped=win&&(SY==="zah"||SY==="uda")&&vres>(stage.k==="pw"?0:2); if(helped) glW["допомогла сила трофея"]=1;
  window.GL&&GL.lv(SI,win&&!helped?{ok:true,s:e===0?3:e===1?2:1,e,w:glW}:{ok:false,e,w:glW}); }
 if(win){ const s=mistakes===0?3:mistakes===1?2:1; const a=starsOf(K); a[SI]=Math.max(a[SI]||0,s); save(); SFX.win(); if(SY==="sts") SYLA.salut(); burst(new THREE.Vector3(0,8,9),"#ffd43b",120,8,8,2);
  showOv(`<div class="stars">${"⭐".repeat(s)}${"<s>⭐</s>".repeat(3-s)}</div><h2>${stage.k==="wave"?"Хвилю відбито!":"🏆 Боса переможено!"}</h2><p>Помилок: <b>${mistakes}</b>. ${s<3?"Спробуй без жодної — розглядай уважно 🔍":"Бездоганна оборона! 🛡️"}</p>${SI===11?`<p>🎉 Ти пройшов усю кампанію ${K} класу! Тепер ти справжній кібервартовий.</p>`:""}
   <div class="row"><button type="button" data-a="again">🔁 Спробуй ще</button>${SI<11?`<button type="button" class="pr" data-a="next">Далі ▶</button>`:`<button type="button" class="pr" data-a="book">📖 Книга ознак</button>`}</div>`,a=>{ if(a==="next") startStage(SI+1); else if(a==="again") startStage(SI); else if(a==="book") openBook(); });
 } else { SFX.bad(); showOv(`<div style="font-size:50px">💔</div><h2>Щит зруйновано</h2><p>Фортеця пропустила забагато загроз. Перечитай пояснення в 📖 Книзі ознак і спробуй ще раз.</p><div class="row"><button type="button" data-a="book">📖 Книга ознак</button><button type="button" class="pr" data-a="again">🔁 Спробуй ще</button></div>`,a=>{ if(a==="again") startStage(SI); else if(a==="book") openBook(()=>startStage(SI)); }); }
}

/* ---------- бос: пароль ---------- */
const COMMON=["123","234","345","456","567","678","789","890","qwe","wer","ert","asd","zxc","йцу","фів","password","pass","пароль","admin","login","1111","0000","love","кохан","football","футбол","minecraft","roblox","школ","school","iloveyou","qwerty","abc","ukraine","україна","kyiv","lviv","львів","київ"];
function crack(pw){ if(!pw) return {sec:0,checks:{}}; let cs=0; const ch={low:/[a-z]/.test(pw),up:/[A-Z]/.test(pw),cyr:/[а-яіїєґ]/.test(pw),CYR:/[А-ЯІЇЄҐ]/.test(pw),dig:/\d/.test(pw),sym:/[^a-zA-Zа-яА-ЯіїєґІЇЄҐ0-9]/.test(pw)};
 if(ch.low) cs+=26; if(ch.up) cs+=26; if(ch.cyr) cs+=33; if(ch.CYR) cs+=33; if(ch.dig) cs+=10; if(ch.sym) cs+=33;
 let len=[...pw].length; const low=pw.toLowerCase(); let common=false; COMMON.forEach(w=>{ if(low.includes(w)){ common=true; len-= (w.length-1); } });
 if(/(19|20)\d\d/.test(pw)){ common=true; len-=3; }
 const uniq=new Set(pw).size; if(uniq<len*.5) len=Math.max(1,Math.round(len*.6));
 len=Math.max(1,len); const guesses=Math.pow(Math.max(cs,10),len); const sec=guesses/2/1e10;
 return {sec,checks:{len:[...pw].length>=12,mix:(ch.low||ch.cyr)&&(ch.up||ch.CYR),dig:ch.dig,sym:ch.sym,common:!common}}; }
function human(sec){ if(sec<1) return "миттєво ⚡"; const U=[[60,"секунд"],[60,"хвилин"],[24,"годин"],[365,"днів"],[1000,"років"],[1000,"тисяч років"],[1000,"мільйонів років"],[1e9,"мільярдів років"]]; let v=sec;
 for(let i=0;i<U.length;i++){ if(i===U.length-1&&v>=1000) return "довше, ніж існує Всесвіт 🌌"; if(v<U[i][0]||i===U.length-1) return (v<10?Math.round(v*10)/10:Math.round(v))+" "+U[i][1]; v/=U[i][0]; } }
let golem=null;
function bossPw(){ golem={obj:makeCourier("golem"),p:0}; golem.obj.position.copy(road.getPointAt(.35)); golem.obj.scale.setScalar(1.2);
 const need=GRADE[K].pw;
 const ov=$("#ov"); ov.classList.add("pwov"); ov.hidden=false;
 ov.innerHTML=`<div class="cd pw"><h2>🗿 Зламник паролів</h2><p style="font-size:14.5px">Він перебирає <b>10 мільярдів</b> паролів за секунду. Придумай пароль, на злам якого піде щонайменше <b>${human(need)}</b>.<br><span style="color:#ffd43b">⚠️ Не вводь свій справжній пароль — придумай новий для гри.</span></p>
  <input id="pwi" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Наприклад: три-слова-та-число" maxlength="40">
  <div class="meter"><i id="pwm"></i></div><div class="cracks" id="pwt">Час зламу: —</div>
  <ul class="ck" id="pwc"></ul>
  <p style="font-size:13.5px;opacity:.85">💡 Порада: кілька випадкових слів поспіль («жираф-хмара-банан-47!») — довгий пароль, який легко запам'ятати.</p>
  <div class="row"><button type="button" class="pr" id="pwgo">🛡️ Встановити пароль</button></div></div>`;
 const inp=$("#pwi"); const upd=()=>{ const r=crack(inp.value); const f=Math.min(1,Math.log10(r.sec+1)/Math.log10(need*10)); const m=$("#pwm"); m.style.width=(f*100)+"%"; m.style.background=r.sec>=need?"#40c057":f>.5?"#fab005":"#fa5252";
  $("#pwt").innerHTML=`Час зламу: <span style="color:${r.sec>=need?"#69db7c":"#ff8787"}">${inp.value?human(r.sec):"—"}</span>`;
  const C=r.checks; $("#pwc").innerHTML=[["len","12 і більше символів"],["mix","великі й малі літери"],["dig","цифри"],["sym","символи (!-_?#)"],["common","без 123, qwerty, років, назв ігор"]].map(([k,t])=>`<li>${C[k]?"✅":"⬜"} ${t}</li>`).join(""); };
 inp.addEventListener("input",upd); upd(); setTimeout(()=>inp.focus(),300);
 $("#pwgo").onclick=async()=>{ const r=crack(inp.value); if(!inp.value){ inp.focus(); return; } ov.hidden=true; ov.classList.remove("pwov");
  const o=golem.obj; const a=o.position.clone(), b=new THREE.Vector3(0,0,3.5); await tween(1600,k=>o.position.lerpVectors(a,b,k));
  if(r.sec>=need){ for(let i=0;i<3;i++){ SFX.laser(); towerTops.forEach(tt=>{ const p=new THREE.Vector3(); tt.getWorldPosition(p); beam(p,o.position.clone().setY(2.5),"#7ee0ff"); }); await wait(250); }
   SFX.boom(); burst(o.position.clone().setY(2.5),"#adb5bd",120,6,5,1.6); shake=.5; scene.remove(o); SAVE.signs.code=(SAVE.signs.code||0)+1; save(); toast(`Пароль ламали б ${human(r.sec)} — Зламник розсипався!`,3500); await wait(900); stageEnd(true); }
  else { SFX.boom(); shake=.8; domeHit=1; hurtHp(); mistakes++; glMiss("слабкий пароль"); burst(new THREE.Vector3(0,3,6),"#ff4d4d",60,5,5,1.2); toast(`Зламано за ${human(r.sec)}! Потрібно щонайменше ${human(need)}.`,3800); await wait(1200);
   if(hp<=0){ scene.remove(o); stageEnd(false); return; } await tween(800,k=>o.position.lerpVectors(b,a,k)); ov.hidden=false; ov.classList.add("pwov"); inp.value=""; upd(); inp.focus(); } };
}

/* ---------- боси: діалоги ---------- */
async function bossChat(kind){ const steps=kind==="bank"?BANK:FAKE; const fig=makeCourier("hood"); fig.position.set(0,0,2.5); cur={obj:fig,state:"anim"};
 if(kind==="fake") fig.visible=false;
 let si=0; const ov=$("#ov"); ov.hidden=false;
 ov.innerHTML=`<div class="chat"><div class="ch-h"><span class="av">${kind==="bank"?"🏦":"🙂"}</span><div>${kind==="bank"?"Служба безпеки банку<br><small style=\"opacity:.7\">+380 44 *** ** 00 · невідомий номер</small>":"Максим (відеодзвінок)<br><small style=\"opacity:.7\">новий номер</small>"}</div></div>
  ${kind==="fake"?'<canvas class="vid" id="vid" width="320" height="240"></canvas>':""}<div class="ch-b" id="chb"></div><div class="ch-o" id="cho"></div></div>`;
 const chb=$("#chb"), cho=$("#cho"); let glitch=0, reveal=0, vidOn=kind==="fake";
 if(vidOn){ const cv=$("#vid"), g=cv.getContext("2d"); (function draw(){ if(!vidOn||!cv.isConnected) return; const t=performance.now()/1000; g.fillStyle="#2b3a55"; g.fillRect(0,0,320,240);
   g.fillStyle=reveal?"#868e96":"#f1c27d"; g.beginPath(); g.ellipse(160,130,70,85,0,0,7); g.fill(); g.fillStyle="#5c3d1e"; g.beginPath(); g.ellipse(160,70,74,40,0,Math.PI,0); g.fill();
   g.fillStyle=reveal?"#ff3b3b":"#222"; [-28,28].forEach(x=>{ g.beginPath(); g.arc(160+x,120+(reveal?0:Math.sin(t*2)*1),reveal?10:7,0,7); g.fill(); });
   g.strokeStyle="#7a2e12"; g.lineWidth=4; g.beginPath(); g.arc(160,165,22,.1*Math.PI,.9*Math.PI*(1+Math.abs(Math.sin(t*9))*.15)); g.stroke();
   if(reveal){ g.strokeStyle="#7ee0ff"; g.lineWidth=2; for(let i=0;i<6;i++){ g.beginPath(); g.moveTo(100+i*20,60); g.lineTo(110+i*20,200); g.stroke(); } }
   const gl=.08+glitch; if(Math.random()<gl){ const y=Math.random()*220; const h=6+Math.random()*24; const img=g.getImageData(0,y,320,h); g.putImageData(img,(Math.random()-.5)*30,y); g.fillStyle="rgba(0,255,255,.12)"; g.fillRect(0,y,320,h); }
   g.fillStyle="#fff"; g.font="bold 12px sans-serif"; g.fillText("● LIVE  🔈 голос трохи «металевий»",8,232); requestAnimationFrame(draw); })(); }
 const bub=(t,c)=>{ const d=document.createElement("div"); d.className="bub "+c; d.textContent=t; chb.appendChild(d); chb.scrollTop=1e5; };
 const tel=()=>{ const T=(TAC[kind]||[])[si]; if(!T) return; const d=document.createElement("div"); d.className="tel"; d.setAttribute("role","status"); d.innerHTML=`<span class="ic">${T[0]}</span><div><b>⚡ Наступний хід боса: ${esc(T[1])}</b>${esc(T[2])}</div>`; chb.appendChild(d); chb.scrollTop=1e5; };
 const ask=()=>{ const s=steps[si]; tel(); bub(s.q,"l"); SFX.msg(); cho.innerHTML=shuffle(s.o).map(o=>`<button type="button" data-i="${s.o.indexOf(o)}">${esc(o.t)}</button>`).join(""); };
 cho.onclick=async e=>{ const b=e.target.closest("button"); if(!b) return; const o=steps[si].o[+b.dataset.i]; cho.innerHTML="";
  bub(o.t,"r"+(o.s?"":" bad")); await wait(500); bub((o.s?"✅ ":"⚠️ ")+o.r,"n");
  if(!o.s){ mistakes++; hurtHp(); glMiss("повірив шахраю"); SFX.bad(); domeHit=.8; glitch=.3; if(hp<=0){ await wait(1600); if(respawns<2&&window.GG){ respawns++; ov.hidden=true; GG.respawn({title:"Щит тріснув — Бульбик латає!",where:`Повертаю тебе до чекпоінта: крок ${si+1} з ${steps.length} розмови. Щит відновлено.`,hint:o.r+" Подивись на табличку «Наступний хід боса» — вона підказує прийом.",keep:"Пройдені кроки розмови збережено. Помилки рахуються лише для зірок, XP не знімаю.",onGo:()=>{ hp=hpMax; updHp(); ov.hidden=false; ask(); }}); return; } vidOn=false; ov.hidden=true; scene.remove(fig); stageEnd(false); return; } await wait(1400); ask(); return; }
  SFX.good(); si++; glitch+=.12;
  if(si>=steps.length){ await wait(1200); if(kind==="fake"){ reveal=1; glitch=.6; bub("🤖 Обличчя «Максима» розсипалось на пікселі — це був діпфейк!","n"); await wait(2200); vidOn=false; }
   ov.hidden=true; if(kind==="bank"){ SFX.laser(); towerTops.slice(0,2).forEach(tt=>{ const p=new THREE.Vector3(); tt.getWorldPosition(p); beam(p,fig.position.clone().setY(2),"#7ee0ff"); }); await wait(200); burst(fig.position.clone().setY(2),"#7ee0ff",90,5,5,1.4); }
   SAVE.signs[kind==="bank"?"code":"money"]=(SAVE.signs[kind==="bank"?"code":"money"]||0)+1; save(); scene.remove(fig); cur=null; stageEnd(true); return; }
  await wait(1100); ask(); };
 await wait(600); ask(); }

/* ---------- оверлеї ---------- */
function showOv(html,cb){ const ov=$("#ov"); ov.classList.remove("pwov"); ov.innerHTML=`<div class="cd">${html}</div>`; ov.hidden=false; ov.onclick=e=>{ const b=e.target.closest("button[data-a],button[data-s]"); if(!b) return; ov.hidden=true; cb&&cb(b.dataset.a||"", b.dataset.s); }; }
function openBook(after){ const html=`<h2>📖 Книга ознак</h2><p style="font-size:14.5px">Кожна відбита атака відкриває ознаку. Знаючи їх, шахрая видно здалеку.</p><div class="book">${Object.entries(SIGNS).map(([k,s])=>{ const n=SAVE.signs[k]||0; return n?`<div><b>${s.e} ${s.n} <small>×${n}</small></b><small>${s.d}</small></div>`:`<div class="lk"><b>❔ ???</b><small>Ще не зустрічалось</small></div>`; }).join("")}</div><div class="row"><button type="button" class="pr" data-a="close">Закрити</button></div>`;
 const wasCard=!card.hidden; showOv(html,()=>{ after&&after(); }); }
function openStages(){ const a=starsOf(K), u=unlocked(); showOv(`<h2>🗺️ Етапи · ${K} клас</h2><div class="row" style="margin:0 0 10px"><button type="button" data-a="free">🌿 Вільно: без життів і без кінця</button></div><div class="stg">${STAGES.map((s,i)=>`<button type="button" data-s="${i}" class="${s.k!=="wave"?"boss":""} ${i===SI?"cur":""}" ${i>u?"disabled":""}>${i>u?"🔒":s.k!=="wave"?"⚡":"🏰"} ${i+1}<small>${s.n}</small><small>${a[i]?"⭐".repeat(a[i]):""}</small></button>`).join("")}</div><p style="font-size:13.5px;opacity:.8">Зірок: ${a.reduce((x,y)=>x+(y||0),0)} з 36</p><div class="row"><button type="button" data-a="close">Закрити</button></div>`,(a,s)=>{ if(a==="free") startFree(); else if(s!=null) startStage(+s); });
}
$("#stb").onclick=()=>{ if(!busy||!cur) openStages(); };
$("#bk").onclick=()=>openBook();
const snd=$("#snd"); const us=()=>{ snd.textContent=soundOn?"🔊":"🔇"; snd.setAttribute("aria-pressed",soundOn); }; us(); snd.onclick=()=>{ soundOn=!soundOn; ls.set("fort-sound",soundOn); us(); if(soundOn){ ac()?.resume?.(); SFX.good(); } };
const ks=$("#ksel"); ks.value=K; ks.onchange=()=>{ K=+ks.value; ls.set("fort-k",K); const u=new URL(location); u.searchParams.set("k",K); history.replaceState(null,"",u); glInit(); if(FREE) startFree(); else startStage(Math.min(ls.get("fort-cur",{})[K]||0,unlocked())); };
document.addEventListener("keydown",e=>{ if(e.target.tagName==="INPUT"){ if(e.key==="Enter") $("#pwgo")?.click(); return; } if(!cur||card.hidden) return;
 if(cur.state==="walk"&&!busy){ if(e.key==="ArrowLeft"||e.key==="1") decide(true); else if(e.key==="ArrowRight"||e.key==="2") decide(false); else if(e.key===" "||e.key==="3"){ e.preventDefault(); if(!looked){ looked=true; renderCard(); } } }
 else if(e.key==="Enter"||e.key===" "){ e.preventDefault(); nextCourier(); } });

window.__fort={ get obj(){ return cur&&cur.obj?{p:cur.obj.position.toArray(),v:cur.obj.visible,s:cur.obj.scale.x,inScene:!!cur.obj.parent,kids:cur.obj.userData.body.children.length}:null }, get stage(){return SI}, get cur(){return cur&&cur.m}, get hp(){return hp}, decide(a){ decide(a); }, next(){ nextCourier(); }, start(i){ startStage(i); }, free(){ startFree(); }, get isFree(){ return FREE }, get FR(){ return FR }, get FXC(){ return FXC }, get day(){ return FR.day }, get queue(){ return queue.map(m=>({sg:m.sg,bad:!!m.bad})) }, get turned(){ return cur&&cur.obj?cur.obj.rotation.y:null }, crack, fast(){ GRADE[K].sec=60; } };

resize(); requestAnimationFrame(frame);
glInit(); modeAsk();
function modeAsk(){ let pre=null; try{ pre=sessionStorage.getItem("fort-mode") }catch(e){}
 showOv(`<div style="font-size:50px">🏰</div><h2>Кібер-фортеця</h2><p>Як граємо?</p><div class="modes"><button type="button" class="pr ${pre==="1"?"":"sel"}" data-a="mis"><b>🎯 Місії</b><small>12 етапів, 3 щити, боси. Йде в залік учителю.</small></button><button type="button" class="pr ${pre==="1"?"sel":""}" data-a="free"><b>🌿 Вільно</b><small>Без життів і без кінця. Щодня одне нове правило.</small></button></div>`,
  a=>{ if(a==="free") startFree(); else startStage(SI); }); }
