/* 🎭 Жива сцена уроку «Герой за одне заняття»: той самий 3D-рушій, що в МультСтудії (кістки з малюнка) й Ательє (лялька).
   Stage(canvas) → draw(малюнок) | doll(образ) → {parts}; act("wave"|"walk"|…); stop()/go(). */
import * as THREE from "../site/vendor/three.module.min.js";
import {fromDrawing,heroBody,heroPose,drawnFace,faceTick,dressed} from "../seredovyshcha/multstudiia/geroi3d.js?v=3";
export const CALM=matchMedia("(prefers-reduced-motion: reduce)").matches;
let A3=null;const a3=()=>A3?Promise.resolve(A3):import("../site/heroi3d.js").then(m=>A3=m);
const PART=["head","legL","legR","armL","armR"];
export class Stage{
 constructor(cv,col){this.cv=cv;this.k="stand";this.t0=performance.now();this.rot=0;this.vis=true;
  const r=this.r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,1.6));
  const s=this.s=new THREE.Scene(),c=this.c=new THREE.PerspectiveCamera(30,1,.1,50);c.position.set(0,1.45,6.1);c.lookAt(0,1.02,0);
  s.add(new THREE.HemisphereLight("#ffffff","#b9a7d6",2.1));const d=new THREE.DirectionalLight("#ffffff",1.7);d.position.set(2.4,4,4);s.add(d);
  const M=(q,o)=>new THREE.MeshStandardMaterial({color:q,roughness:.8,...o}),cyl=(a,b,h,y,m)=>{const x=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,48),m);x.position.y=y;s.add(x);return x};
  cyl(1.42,1.42,.12,-.07,M("#fff8e8"));cyl(1.5,1.5,.2,-.2,M(col||"#c2255c"));
  const g=document.createElement("canvas");g.width=g.height=64;const x=g.getContext("2d"),G=x.createRadialGradient(32,32,2,32,32,31);G.addColorStop(0,"#0008");G.addColorStop(1,"#0000");x.fillStyle=G;x.fillRect(0,0,64,64);
  this.sh=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(g),transparent:true,depthWrite:false}));this.sh.rotation.x=-Math.PI/2;this.sh.position.y=.002;s.add(this.sh);
  this.w=new THREE.Group();s.add(this.w);
  /* крутити пальцем чи мишкою; гортання сторінки вгору-вниз лишається сторінці */
  let px=null;cv.addEventListener("pointerdown",e=>{px=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(_){}});cv.addEventListener("pointermove",e=>{if(px==null)return;this.rot+=(e.clientX-px)*.012;px=e.clientX;this.hold=performance.now()});["pointerup","pointercancel"].forEach(n=>cv.addEventListener(n,()=>px=null));
  if(window.ResizeObserver)new ResizeObserver(()=>this.fit()).observe(cv);this.fit();
  if(window.IntersectionObserver)new IntersectionObserver(q=>{this.vis=q[q.length-1].isIntersecting}).observe(cv);
  const loop=()=>{this.id=requestAnimationFrame(loop);const n=performance.now();if(this.off||!this.vis||document.hidden||n-(this.last||0)<(this.slow?60:24))return;const a=performance.now();this.last=n;this.tick((n-this.t0)/1000);this.ms=(this.ms||0)*.9+(performance.now()-a)*.1;this.slow=this.ms>14};loop()}
 fit(){const w=this.cv.clientWidth,h=this.cv.clientHeight;if(!w||!h)return;this.r.setSize(w,h,false);this.c.aspect=w/h;/* вузька сцена на телефоні: відходимо, щоб руки не обрізало */const k=Math.max(1,1.02/this.c.aspect);this.c.position.z=6.1*k;this.c.updateProjectionMatrix();this.tick((performance.now()-this.t0)/1000)}
 clear(){while(this.w.children.length){const o=this.w.children[0];this.w.remove(o);o.traverse(q=>{if(q.geometry)q.geometry.dispose();if(q.material)[].concat(q.material).forEach(m=>{m.map&&m.map.dispose();m.dispose()})})}this.b=this.D=null;this.look=null}
 /* малюнок: повертає, які частини знайшлися */
 draw(img){const q=fromDrawing(img);if(!q||!q.m)return null;this.clear();const b=heroBody(q.m,new THREE.MeshStandardMaterial({map:q.m.tex,roughness:.72}));drawnFace(b,q.cv,null,q.neck);this.b=b;this.w.add(b.mesh);this.h=1.96;this.hold=0;this.rot=0;
  const p={};PART.forEach(n=>p[n]=!!b[n]);p.face=!!b.fc;return p}
 async doll(look){const m=await a3(),L=m.okLook(look);if(!L)return null;const R=await m.ready(L);this.clear();
  if(L.h==="mine"){const b=dressed(m,R,t=>new THREE.MeshStandardMaterial({map:t,roughness:.72}),true);if(!b)return null;this.b=b;this.w.add(b.mesh);this.h=1.96;const p={};PART.forEach(n=>p[n]=!!b[n]);p.face=!!b.fc;return p}
  const D=m.doll(THREE,R),k=1.96/(D.h*m.K),g=new THREE.Group();g.scale.setScalar(Math.min(1,k));g.add(D.g);this.D=D;this.w.add(g);return{head:true,legL:true,legR:true,armL:true,armR:true,face:true,doll:true}}
 act(k,sec){this.k=k;this.t0=performance.now();clearTimeout(this.tm);if(sec)this.tm=setTimeout(()=>{this.k="stand"},sec*1000)}
 tick(t){const w=this.w,m=A3;if(this.b||this.D){const s=m?m.act(this.k,CALM?.35:t):{y:0,hx:0,hy:0,talk:0,tilt:0,em:"ok"},b=this.b;
   /* окремих рук немає: рух переходить на все тіло, як у студії */
   const lost=b?(b.armL?0:s.aL||0)+(b.armR?0:s.aR||0):0,noL=b&&!b.legL&&s.lg?s.lg:0;
   w.position.y=s.y;w.position.x=noL*.14;w.rotation.z=(s.tilt||0)+lost*.12;
   const idle=performance.now()-(this.hold||0)<4000||CALM?0:Math.sin(t*.7)*.22;w.rotation.y+=(this.rot+idle-w.rotation.y)*.2;
   if(b){heroPose(b,{hx:s.hx,hy:s.hy,l:s.lg||0,aL:s.aL||0,aR:s.aR||0,cl:s.cl||0,fx:1});if(b.gear)b.gear.pose(s);faceTick(b,t,!!s.talk,false,CALM)}
   else{const D=this.D;D.head.rotation.set(s.hx,s.hy,0);D.pose(s);D.face.set(s.em,s.talk,CALM?1:m.blink(t,1))}
   this.sh.material.opacity=1/(1+s.y*1.6)}
  this.sh.visible=!!(this.b||this.D);this.r.render(this.s,this.c)}
 shot(w=320,h=180){this.tick((performance.now()-this.t0)/1000);const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),k=Math.max(w/this.cv.width,h/this.cv.height);x.fillStyle="#fff8e8";x.fillRect(0,0,w,h);x.drawImage(this.cv,(w-this.cv.width*k)/2,(h-this.cv.height*k)/2,this.cv.width*k,this.cv.height*k);return c.toDataURL("image/jpeg",.8)}}
a3().catch(()=>{});

/* ---------- Глек: пробний малюнок, де руки й ноги можна відсунути. p = {aL,aR — кут рук від тулуба, lg — розведення ніг} ---------- */
export const G0={aL:.1,aR:.1,lg:0},LIM=2.3;
const SH={x:62,y:236},ARM=150,HIP=404,FOOT=486;
export function hands(p){return{L:[256-SH.x-Math.sin(p.aL)*ARM,SH.y+Math.cos(p.aL)*ARM],R:[256+SH.x+Math.sin(p.aR)*ARM,SH.y+Math.cos(p.aR)*ARM],FL:[256-22-p.lg*62,FOOT],FR:[256+22+p.lg*62,FOOT]}}
/* ручки для пальця: ступні стоять тісно, тому їхні ручки розсунуті */
export const grips=p=>{const H=hands(p);return[H.L,H.R,[H.FL[0]-34,H.FL[1]-16],[H.FR[0]+34,H.FR[1]-16]]};
export function glek(x,p,o={}){const INK="#1b1e28",H=hands(p);x.save();x.lineJoin=x.lineCap="round";
 const stroke=(f,w,c)=>{x.beginPath();f();x.lineWidth=w;x.strokeStyle=c;x.stroke()},limb=(f,w,c)=>{stroke(f,w+14,INK);stroke(f,w,c)};
 /* ноги */limb(()=>{x.moveTo(236-p.lg*26,HIP);x.lineTo(...H.FL)},30,"#8a4a2b");limb(()=>{x.moveTo(276+p.lg*26,HIP);x.lineTo(...H.FR)},30,"#8a4a2b");
 /* тулуб-глечик */const jug=()=>{x.beginPath();x.moveTo(222,196);x.lineTo(290,196);x.bezierCurveTo(296,232,356,256,356,326);x.bezierCurveTo(356,390,316,424,256,424);x.bezierCurveTo(196,424,156,390,156,326);x.bezierCurveTo(156,256,216,232,222,196);x.closePath()};
 jug();x.fillStyle="#d9773f";x.fill();x.save();jug();x.clip();x.fillStyle="#fff3d6";x.fillRect(100,300,312,58);x.strokeStyle="#c2255c";x.lineWidth=9;x.beginPath();for(let i=0;i<=16;i++)x.lineTo(150+i*14,i%2?342:316);x.stroke();x.restore();jug();x.lineWidth=9;x.strokeStyle=INK;x.stroke();
 /* руки */limb(()=>{x.moveTo(256-SH.x,SH.y);x.lineTo(...H.L)},28,"#d9773f");limb(()=>{x.moveTo(256+SH.x,SH.y);x.lineTo(...H.R)},28,"#d9773f");
 /* голова */x.lineWidth=9;x.strokeStyle=INK;x.beginPath();x.ellipse(256,112,86,82,0,0,7);x.fillStyle="#f0a878";x.fill();x.stroke();x.beginPath();x.moveTo(172,84);x.quadraticCurveTo(256,-34,340,84);x.quadraticCurveTo(256,46,172,84);x.closePath();x.fillStyle="#2f5bea";x.fill();x.stroke();
 x.fillStyle=INK;[-32,32].forEach(q=>{x.beginPath();x.arc(256+q,112,11,0,7);x.fill()});x.lineWidth=8;x.beginPath();x.arc(256,126,30,.45,Math.PI-.45);x.stroke();x.restore();
 if(o.grips){grips(p).forEach(([a,b],i)=>{x.save();x.beginPath();x.arc(a,b,o.r||34,0,7);x.fillStyle=o.on===i?"#ffb020":"#ffffffe6";x.fill();x.lineWidth=7;x.strokeStyle="#2f5bea";x.stroke();x.fillStyle="#2f5bea";x.font="800 38px Nunito,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("↔",a,b+2);x.restore()})}}
