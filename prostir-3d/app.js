/* Простір 3D — окреме середовище: об'ємні лінії, фігури, «Контур → 3D» (висота, закрутка, звуження, пузо),
   3D-герой з Барвинки (через рюкзак і передачу GLB), GLB / STL / PNG, автозбереження на пристрої.
   Рушій three — спільний файл сайту (/site/vendor/three.module.min.js), без збірки. window.P3 — для тестів. */
(function(){
"use strict";
const C=window.BVCore,HL=window.P3Hlyna,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const toBlob=(c,t,q)=>new Promise(r=>c.toBlob(r,t||"image/png",q));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const CALM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const BASE=(location.pathname.match(/^\/Exzeek\/infohab\/[0-9a-f]{40}/)||[""])[0];
const SET=Object.assign({snd:true,theme:"",mg:true},(()=>{try{return JSON.parse(localStorage.getItem("p3-set")||"{}")}catch(e){return{}}})());
const saveSet=()=>{try{localStorage.setItem("p3-set",JSON.stringify(SET))}catch(e){}};
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
let sayT=0;
function say(t,kind,ms){const s=$("#say");s.textContent=t;s.className="say on "+(kind||"");clearTimeout(sayT);sayT=setTimeout(()=>s.classList.remove("on"),ms||3200)}
let AC=null;
function sfx(k){if(!SET.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;
  o.type=k==="undo"?"triangle":"sine";o.frequency.setValueAtTime(k==="undo"?420:660,t);o.frequency.exponentialRampToValueAtTime(k==="undo"?260:990,t+.09);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.16)}catch(e){}}
function xp(key,n){try{if(window.XP&&XP.gain)XP.gain(key,n,"prostir")}catch(e){}}
const EV=k=>{try{dispatchEvent(new CustomEvent("p3:ev",{detail:{ev:k}}))}catch(e){}};
function openDlg(h){$("#dlgBox").innerHTML=h;$("#dlg").classList.add("on");const f=$("#dlgBox button");if(f)f.focus()}
function closeDlg(){$("#dlg").classList.remove("on");$("#dlgBox").innerHTML=""}
$("#dlg").addEventListener("click",e=>{if(e.target.id==="dlg"||e.target.closest("[data-x]"))closeDlg()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#dlg").classList.contains("on"))closeDlg()});

/* ---------- рушій ---------- */
async function loadThree(){if(loadThree.m)return loadThree.m;for(const u of[BASE+"/site/vendor/three.module.min.js","/site/vendor/three.module.min.js","https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js"]){try{loadThree.m=await import(u);loadThree.u=u;return loadThree.m}catch(e){}}throw new Error("three")}
/* GLTFLoader із бібліотеки сайту чекає модуль «three» — підставляємо ту саму адресу, звідки завантажено рушій */
async function loadGLTF(){if(loadGLTF.m)return loadGLTF.m;await loadThree();
  const src=await (await fetch(BASE+"/site/vendor/three-gltf.js")).text(),tu=new URL(loadThree.u,location.href).href;
  const u=URL.createObjectURL(new Blob([src.split('from"three"').join('from"'+tu+'"')],{type:"text/javascript"}));try{loadGLTF.m=await import(u)}finally{URL.revokeObjectURL(u)}return loadGLTF.m}

/* ---------- готові контури (Doodle3D: коло, зірка, серце, багатокутник) ---------- */
function outline(k,r){const P=[];
  if(k==="circle")for(let i=0;i<48;i++){const a=i/48*Math.PI*2;P.push([Math.cos(a)*r,Math.sin(a)*r])}
  else if(k==="star")for(let i=0;i<10;i++){const a=Math.PI/2+i/10*Math.PI*2,q=i%2?r*.45:r;P.push([Math.cos(a)*q,Math.sin(a)*q])}
  else if(k==="poly")for(let i=0;i<6;i++){const a=Math.PI/2+i/6*Math.PI*2;P.push([Math.cos(a)*r,Math.sin(a)*r])}
  else if(k==="square"){const s=r*.85;P.push([-s,-s],[s,-s],[s,s],[-s,s])}
  else if(k==="heart"){for(let i=0;i<64;i++){const t=i/64*Math.PI*2,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);P.push([x/17*r,y/17*r+r*.1])}P.reverse()}
  return P}
const area=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return a/2};
/* вільний контур: рівні кроки вздовж лінії, без повторів, проти годинникової стрілки */
function resample(P,n){const L=[0];for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const tot=L[L.length-1];if(tot<1e-6)return P;
  const out=[];let j=0;for(let k=0;k<n;k++){const d=k/n*tot;while(L[j+1]<d)j++;const a=P[j],b=P[(j+1)%P.length],t=(d-L[j])/Math.max(1e-9,L[j+1]-L[j]);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}return out}
function cleanOutline(P){if(P.length<3)return null;if(area(P)<0)P=P.slice().reverse();return P}

/* ---------- «Контур → 3D»: кільця вздовж висоти з закруткою, звуженням і пузом ---------- */
function loftGeo(T,P0,f){const n=P0.length,L=24,h=Math.max(.01,f.h),tw=(f.tw||0)*Math.PI/180,tp=Math.max(.02,f.tp==null?1:f.tp),bu=f.bu||0;
  /* гострі кути (зірка, квадрат) мають окремі вершини, щоб світло не розмивалось */
  const sharp=P0.map((p,i)=>{const a=P0[(i-1+n)%n],b=P0[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],d=(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)||1);return d<Math.cos(35*Math.PI/180)});
  const cols=[],noQ=[];for(let j=0;j<n;j++){if(sharp[j]&&j>0){cols.push(j);noQ.push(true)}cols.push(j);noQ.push(false)}const wrap=!sharp[0];if(!wrap){cols.push(0);noQ.push(false)}
  const ring=(t)=>{const a=tw*t,s=(1+(tp-1)*t)*(1+bu*Math.sin(Math.PI*t)),c=Math.cos(a),si=Math.sin(a);return p=>[(p[0]*c-p[1]*si)*s,(p[0]*si+p[1]*c)*s,h*t]};
  const pos=[],idx=[],m=cols.length;
  for(let i=0;i<=L;i++){const R=ring(i/L);for(let k=0;k<m;k++)pos.push(...R(P0[cols[k]]))}
  const quad=(k,k2)=>{for(let i=0;i<L;i++){const a=i*m+k,b=i*m+k2,c=(i+1)*m+k,d=(i+1)*m+k2;idx.push(a,b,d,a,d,c)}};
  for(let k=0;k<m-1;k++)if(!noQ[k])quad(k,k+1);if(wrap)quad(m-1,0);
  const tri=T.ShapeUtils.triangulateShape(P0.map(p=>new T.Vector2(p[0],p[1])),[]);
  for(const[t,up]of[[0,false],[1,true]]){const R=ring(t),base=pos.length/3;P0.forEach(p=>pos.push(...R(p)));
    tri.forEach(([a,b,c])=>{const A=P0[a],B=P0[b],Cc=P0[c],cw=(B[0]-A[0])*(Cc[1]-A[1])-(B[1]-A[1])*(Cc[0]-A[0])>0;(cw===up)?idx.push(base+a,base+b,base+c):idx.push(base+a,base+c,base+b)})}
  const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(pos),3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();return g}

/* біле тло навколо малюнка → прозоре (якщо в рюкзаку лежить герой із фоном) */
function clearWhite(c){const w=c.width,h=c.height,x=c.getContext("2d",{willReadFrequently:true}),im=x.getImageData(0,0,w,h),d=im.data;let tr=0;for(let i=3;i<d.length;i+=4)if(d[i]<16)tr++;if(tr>w*h*.05)return c;
  const seen=new Uint8Array(w*h),st=[];const white=p=>{const i=p*4;return d[i+3]<16||(d[i]>232&&d[i+1]>232&&d[i+2]>232)};for(let i=0;i<w;i++)st.push(i,(h-1)*w+i);for(let j=0;j<h;j++)st.push(j*w,j*w+w-1);
  while(st.length){const p=st.pop();if(seen[p])continue;seen[p]=1;if(!white(p))continue;d[p*4+3]=0;const px=p%w;if(px>0)st.push(p-1);if(px<w-1)st.push(p+1);if(p>=w)st.push(p-w);if(p<w*(h-1))st.push(p+w)}x.putImageData(im,0,0);return c}

/* ---------- передача героя з Барвинки: GLB лежить в IndexedDB «urokinfo-prostir» ---------- */
function idb(){return new Promise(res=>{if(!window.indexedDB)return res(null);try{const r=indexedDB.open("urokinfo-prostir",1);r.onupgradeneeded=()=>r.result.createObjectStore("pass");r.onerror=r.onblocked=()=>res(null);r.onsuccess=()=>res(r.result)}catch(e){res(null)}})}
async function passTake(){const d=await idb();if(!d)return null;return new Promise(res=>{try{const tx=d.transaction("pass","readwrite"),s=tx.objectStore("pass"),g=s.get("in");let v=null;g.onsuccess=()=>{v=g.result||null;if(v)s.delete("in")};tx.oncomplete=()=>{d.close();res(v&&Date.now()-(v.t||0)<10*60*1000?v:null)};tx.onerror=()=>{d.close();res(null)}}catch(e){res(null)}})}
/* герої, картинки, моделі й зліплена глина: у localStorage не вміщаються, тож лежать в IndexedDB під ключем «p3-vazhke» */
async function heavyPut(v){const d=await idb();if(!d)return false;return new Promise(res=>{try{const tx=d.transaction("pass","readwrite");tx.objectStore("pass").put(v,"p3-vazhke");tx.oncomplete=()=>{d.close();res(true)};tx.onerror=tx.onabort=()=>{d.close();res(false)}}catch(e){res(false)}})}
async function heavyGet(){const d=await idb();if(!d)return null;return new Promise(res=>{try{const g=d.transaction("pass").objectStore("pass").get("p3-vazhke");g.onsuccess=()=>{d.close();res(g.result||null)};g.onerror=()=>{d.close();res(null)}}catch(e){res(null)}})}

/* ---------- сцена ---------- */
const sp={mode:"draw",sh:"sphere",out:"free",col:"#4dabf7",th:.025,strokes:[],rx:0,ry:0,drag:false,pl:"front",off:0,tr:null,hist:[],fut:[],sel:null};
const PALC=["#e03131","#f59f00","#fcc419","#40c057","#4dabf7","#7048e8","#f06595","#ffffff","#8d5524","#1b1e28"],CN={"#e03131":"червоний","#f59f00":"помаранчевий","#fcc419":"жовтий","#40c057":"зелений","#4dabf7":"блакитний","#7048e8":"фіолетовий","#f06595":"рожевий","#ffffff":"білий","#8d5524":"коричневий","#1b1e28":"чорний"};
$("#pal").innerHTML=PALC.map((c,i)=>'<button class="sw" data-sc="'+c+'" style="background:'+c+'" aria-label="'+CN[c]+'" aria-pressed="'+(i===4)+'"></button>').join("");

async function start(){
  const box=$("#sp3");let T;
  try{T=await loadThree()}catch(e){box.innerHTML='<p class="note" style="padding:20px;color:#fff">Простір 3D зараз недоступний: не вдалося завантажити 3D-рушій. Перевір інтернет і онови сторінку.</p>';return}
  let r;try{r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){if(window.IH3D){IH3D.fail();IH3D.card(box,{alt:"/barvynka/",altT:"🎨 Малювати в Барвинці",what:"ліпити 3D-фігури"})}else box.innerHTML='<p class="note" style="padding:20px;color:#fff">Цей пристрій не показує 3D. Спробуй на іншому планшеті чи комп\'ютері.</p>';return}
  const W3=box.clientWidth||700,H3=box.clientHeight||480;r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(W3,H3);r.outputColorSpace=T.SRGBColorSpace;box.appendChild(r.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W3/H3,.01,50);cam.position.set(0,0,2.6);
  sc.add(new T.HemisphereLight(0xffffff,0x445577,1.5));const dl=new T.DirectionalLight(0xffffff,1.8);dl.position.set(1,2,2);sc.add(dl);const dl2=new T.DirectionalLight(0xffeedd,.5);dl2.position.set(-1.5,-.5,-1.5);sc.add(dl2);
  const g=new T.Group();sc.add(g);const grid=new T.GridHelper(2,10,0x6f63c9,0x3b3f6a);grid.position.y=-.8;sc.add(grid);
  const floor=new T.Mesh(new T.CircleGeometry(1.25,48),new T.MeshStandardMaterial({color:0x8fd18b,roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.y=-.81;floor.visible=false;sc.add(floor);
  /* площина для малювання: видима сітка, крутиться разом із малюнком */
  const hg=new T.Group(),hi=new T.Group();hg.add(hi);sc.add(hg);
  hi.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({color:0x8c7bff,transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false})));
  const hgr=new T.GridHelper(2,10,0xb3a6ff,0xb3a6ff);hgr.material.transparent=true;hgr.material.opacity=.4;hgr.material.depthWrite=false;hgr.rotation.x=Math.PI/2;hi.add(hgr);
  Object.assign(sp,{T,r,sc,cam,g,grid,floor,hg});const me=sp;let pts=null,drag=null,live=null,mv=null;const ray=new T.Raycaster(),pl=new T.Plane();
  const NRM={front:[0,0,1],floor:[0,1,0],wall:[1,0,0]};
  const planeOf=()=>NRM[me.pl]?me.pl:"front";
  const helper=()=>{const k=me.mode==="solid"?planeOf():me.pl;hi.rotation.set(0,0,0);hi.position.set(0,0,0);if(k==="floor"){hi.rotation.x=-Math.PI/2;hi.position.y=me.off}else if(k==="wall"){hi.rotation.y=Math.PI/2;hi.position.x=me.off}else hi.position.z=me.off;
    const fs=(k==="surf"||k==="grow");hg.visible=(me.mode==="draw"||me.mode==="shape"||me.mode==="solid")&&!fs&&$("#spGrid").checked;$("#offL").hidden=fs};
  const look=()=>{const k=me.mode==="solid"?planeOf():me.pl,A={front:[0,0],floor:[Math.PI/2*.97,0],wall:[0,-Math.PI/2],surf:[me.rx,me.ry],grow:[me.rx,me.ry]}[k];let ry=A[1];ry+=Math.round((me.ry-ry)/(Math.PI*2))*Math.PI*2;me.tr={rx:A[0],ry};$("#spRot").checked=false};
  const ndc=e=>{const b=box.getBoundingClientRect();return new T.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1)};
  const isIn=(o,grp)=>{while(o){if(o===grp)return true;o=o.parent}return false};
  /* точка під пальцем: на площині, на поверхні фігури (з відступом назовні) або «від фігури» */
  const toP=(e,lift)=>{ray.setFromCamera(ndc(e),cam);g.updateMatrixWorld(true);const k=me.mode==="solid"?planeOf():me.pl;
    if(k==="grow"&&me.mode==="draw"){if(me.gp){const v=new T.Vector3();if(!ray.ray.intersectPlane(me.gp,v))return null;return g.worldToLocal(v)}
      const hit=ray.intersectObjects(g.children,true).find(h=>h.face&&!h.object.userData.line);if(!hit)return null;let o=hit.object;while(o&&!me.strokes.includes(o))o=o.parent;if(!o)return null;
      const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);if(n.dot(ray.ray.direction)>0)n.negate();const w=hit.point.clone().addScaledVector(n,-me.th*.6);
      me.host=o;me.gp=new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new T.Vector3()).negate(),hit.point);return g.worldToLocal(w)}
    if(k==="surf"||k==="grow"){const hit=ray.intersectObjects(g.children,true).find(h=>h.face&&!h.object.userData.line&&!(live&&isIn(h.object,live)));if(!hit)return null;
      const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);if(n.dot(ray.ray.direction)>0)n.negate();return g.worldToLocal(hit.point.clone().addScaledVector(n,lift==null?me.th*1.1:lift))}
    const N=new T.Vector3(...NRM[k]);pl.setFromNormalAndCoplanarPoint(N,N.clone().multiplyScalar(me.off)).applyMatrix4(g.matrixWorld);const v=new T.Vector3();if(!ray.ray.intersectPlane(pl,v))return null;const p=g.worldToLocal(v);return p.length()>3?null:p};
  /* матеріал одним дотиком (як у Womp): звичайний, глина, глянець, метал, скло, неон */
  let ENV=null;const env=()=>{if(ENV)return ENV;const s=new T.Scene(),b=(c,k,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};s.background=new T.Color("#4a5288");b("#ffffff",6,0,6,2,6,3);b("#cfe0ff",3,-6,1.5,2,2,6);b("#ffe3c4",3,6,1,3,2,5);b("#20243f",1,0,-6,0,14,14);const g=new T.PMREMGenerator(r);ENV=g.fromScene(s,.04).texture;g.dispose();return ENV};
  const MT={plain:["🎨","Звичайний"],clay:["🏺","Глина"],gloss:["🍬","Глянець"],metal:["🔩","Метал"],glass:["💎","Скло"],neon:["💡","Неон"]};
  const mat=(col,mt,o)=>{const m=new T.MeshStandardMaterial(Object.assign({color:col,roughness:.45,metalness:.05},o||{}));look3(m,mt);return m};
  function look3(m,mt){m.userData.mt=mt||"";const base=m.map?.55:.45;Object.assign(m,{roughness:base,metalness:m.map?0:.05,envMap:null,envMapIntensity:1,transparent:!!m.userData.img,opacity:1,depthWrite:true,emissiveIntensity:1,emissiveMap:null});m.emissive.setHex(0);
    if(mt==="clay")m.roughness=1;else if(mt==="gloss"){m.roughness=.08;m.envMap=env();m.envMapIntensity=.75}else if(mt==="metal"){m.roughness=.2;m.metalness=.95;m.envMap=env();m.envMapIntensity=1.5}else if(mt==="glass"){m.roughness=.04;m.metalness=.1;m.envMap=env();m.envMapIntensity=1.3;m.transparent=true;m.opacity=.42;m.depthWrite=false}else if(mt==="neon"){m.emissive.copy(m.map||m.vertexColors?new T.Color("#fff"):m.color);m.emissiveMap=m.map;m.emissiveIntensity=m.map?.55:.85;m.roughness=.5}m.needsUpdate=true}
  const tube=(arr,col,th)=>{const cur=new T.CatmullRomCurve3(arr),geo=new T.TubeGeometry(cur,Math.max(4,arr.length*3),th,8,false);const m=new T.Mesh(geo,mat(col));m.userData.line=1;
    const cap=new T.SphereGeometry(th,10,8);[arr[0],arr[arr.length-1]].forEach(p=>{const s=new T.Mesh(cap,m.material);s.userData.line=1;s.position.copy(p);m.add(s)});return m};
  const build=(arr,col,th,mir)=>{const grp=new T.Group();grp.add(tube(arr,col,th));if(mir)grp.add(tube(arr.map(p=>new T.Vector3(-p.x,p.y,p.z)),col,th));grp.userData={arr:arr.map(p=>[p.x,p.y,p.z]),col,th,mir};return grp};
  const GEO={sphere:s=>new T.SphereGeometry(s,24,16),box:s=>new T.BoxGeometry(s*1.6,s*1.6,s*1.6),cone:s=>new T.ConeGeometry(s,s*2,24),cyl:s=>new T.CylinderGeometry(s*.8,s*.8,s*1.8,24),torus:s=>new T.TorusGeometry(s*.8,s*.32,12,32)};
  const shSize=th=>Math.max(.06,th*5);
  const shape=(sh,col,th,pos,mir)=>{const s=shSize(th),m0=mat(col),grp=new T.Group();
    const two=mir&&Math.abs(pos[0])>.01;grp.position.set(two?0:pos[0],pos[1],pos[2]);const one=x=>{const m=new T.Mesh((GEO[sh]||GEO.sphere)(s),m0);m.position.set(x,0,0);grp.add(m)};one(two?pos[0]:0);if(two)one(-pos[0]);
    grp.userData={shape:sh,pos,col,th,mir};return grp};
  /* об'єм із контуру: 2D-точки на площині + форма; площина задає, куди росте висота */
  const PLROT={front:[0,0,0],floor:[-Math.PI/2,0,0],wall:[0,Math.PI/2,0]};
  const solid=(P,f,col,k,c3)=>{const grp=new T.Group(),m=new T.Mesh(loftGeo(T,P,f),mat(col));grp.add(m);grp.rotation.set(...PLROT[k]);grp.position.set(...c3);
    grp.userData={solid:1,P:P.map(p=>[+p[0].toFixed(4),+p[1].toFixed(4)]),f:Object.assign({},f),col,k};return grp};
  /* точка площини (3D, у системі малюнка) → 2D на площині і навпаки */
  const to2=(p,k)=>k==="floor"?[p.x,-p.z]:k==="wall"?[-p.z,p.y]:[p.x,p.y];
  const to3=(u,v,k,off)=>k==="floor"?[u,off,-v]:k==="wall"?[off,v,-u]:[u,v,off];
  const DEF={h:.4,tw:0,tp:1,bu:0};
  const makeSolid=(P2,k)=>{let cx=0,cy=0;P2.forEach(p=>{cx+=p[0];cy+=p[1]});cx/=P2.length;cy/=P2.length;const P=P2.map(p=>[p[0]-cx,p[1]-cy]);
    const f=Object.assign({},DEF,{h:Math.max(.12,Math.min(.8,Math.sqrt(Math.abs(area(P)))*.9))});return solid(P,f,me.col,k,to3(cx,cy,k,me.off))};
  const pick=e=>{ray.setFromCamera(ndc(e),cam);const hit=ray.intersectObjects(g.children,true).find(h=>!h.object.userData.helper);if(!hit)return null;let o=hit.object;while(o&&!me.strokes.includes(o))o=o.parent;return o||null};
  /* історія дій: назад і вперед */
  const updH=()=>{selUI();$("#bUndo").disabled=!me.hist.length;$("#bRedo").disabled=!me.fut.length;chips()};
  const addO=o=>{(o.userData.host||g).add(o);o.traverse(x=>{if((x===o||x.userData.ss)&&!me.strokes.includes(x))me.strokes.push(x)});o.userData.ss=1},delO=o=>{if(o.parent)o.parent.remove(o);me.strokes=me.strokes.filter(x=>!isIn(x,o));if(me.sel&&isIn(me.sel,o))me.sel=null;me.box=null};
  const own=(m,o)=>{while(m&&!me.strokes.includes(m))m=m.parent;return m===o};const mats=o=>{const s=new Set();o.traverse(m=>{if(m.isMesh&&own(m,o)&&m.material&&!m.material.map&&!m.userData.helper)(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>x.color&&!x.map&&s.add(x))});return[...s]};
  const reform=(o,f)=>{me.box=null;const m=o.children[0];m.geometry.dispose();m.geometry=loftGeo(T,o.userData.P,f);o.userData.f=Object.assign({},f)};
  const rec=a=>{me.hist.push(a);me.box=null;if(me.hist.length>200)me.hist.shift();me.fut=[];updH();saveSoon()};
  const run=(a,back)=>{if(a.t==="add")back?delO(a.o):addO(a.o);else if(a.t==="del")back?addO(a.o):delO(a.o);
    else if(a.t==="clear")(back?a.list.slice().reverse():a.list).forEach(o=>back?addO(o):delO(o));
    else if(a.t==="form")reform(a.o,back?a.a:a.b);else if(a.t==="paint"){a.prev.forEach(([m,h,v])=>{back?m.color.setHex(h):m.color.set(a.nc);m.vertexColors=back?v:false;look3(m,m.userData.mt)});a.o.userData.col=back?a.pc:a.nc;a.o.userData.vc=back?a.pv:false}
    else if(a.t==="tf")setTf(a.o,back?a.a:a.b);else if(a.t==="mt")setMt(a.o,back?a.a:a.b);else if(a.t==="swap"){(back?a.add:a.del).forEach(delO);(back?a.del:a.add).forEach(addO);me.select((back?a.del:a.add)[0]||null)}
    else if(a.t==="geo"){const P=a.g.attributes.position;for(const[i,v]of back?a.a:a.b)P.setXYZ(i,v[0],v[1],v[2]);P.needsUpdate=true;reNorm(a.g)}};
  me.undo=()=>{const a=me.hist.pop();if(!a){say("Більше немає що скасовувати.","tip",1600);return}run(a,true);me.fut.push(a);sfx("undo");me.box=null;updH();saveSoon()};
  me.redo=()=>{const a=me.fut.pop();if(!a)return;run(a,false);me.hist.push(a);me.box=null;updH();saveSoon()};
  me.clear=btn=>{if(!me.strokes.length){say("Аркуш і так чистий.","tip",1600);return}
    if(btn&&!btn.dataset.sure){btn.dataset.sure="1";const t0=btn.textContent;btn.textContent="Стерти все? Натисни ще раз";btn.classList.add("warn");clearTimeout(btn._t);btn._t=setTimeout(()=>{delete btn.dataset.sure;btn.textContent=t0;btn.classList.remove("warn")},3500);return}
    if(btn){clearTimeout(btn._t);delete btn.dataset.sure;btn.textContent="🧹 Чистий аркуш";btn.classList.remove("warn")}
    const list=me.strokes.filter(o=>!o.userData.host);list.forEach(delO);rec({t:"clear",list});me.tr={rx:0,ry:0};say("Аркуш чистий. Передумав? Натисни «↶».","ok",2600)};
  let nAdd=0;const added=o=>{rec({t:"add",o});me.select(o);sfx("pop");cnt(o.userData.shape||(o.userData.solid?"solid":o.userData.arr?"line":"obj"));nAdd++;if(nAdd===3)xp("prostir:start",15);if(o.userData.solid&&!added.s){added.s=1;xp("prostir:solid",15)}};
  /* свої файли: картинка стає площиною, GLB — моделлю */
  const fit=(o,size)=>{const b=new T.Box3().setFromObject(o),s=new T.Vector3(),c=new T.Vector3();b.getSize(s);o.scale.multiplyScalar(size/Math.max(s.x,s.y,s.z,1e-6));new T.Box3().setFromObject(o).getCenter(c);o.position.sub(c)};
  const place=o=>{const k=planeOf(),N=NRM[k];o.position.set(N[0]*me.off,N[1]*me.off,N[2]*me.off);if(k==="floor")o.rotation.x=-Math.PI/2;else if(k==="wall")o.rotation.y=Math.PI/2};
  const picture=(c,name)=>{const a=c.width/c.height,w=a>=1?1:a,h=a>=1?1/a:1,m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texOf(c,true),transparent:true,alphaTest:.04,side:T.DoubleSide})),grp=new T.Group();grp.add(m);grp.userData={img:1,col:"#ffffff",name:name||"Картинка"};return grp};
  me.addImage=(src,name)=>new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1024/Math.max(im.width,im.height)),c=mk(im.width*k,im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);
            const grp=picture(c,name);place(grp);addO(grp);added(grp);res(true)};
    im.onerror=()=>{say("Цю картинку не вдалося відкрити. Спробуй PNG чи JPG.","tip");res(false)};im.src=src});
  me.addModel=async(buf,name,opt)=>{try{const L=await loadGLTF(),gl=await new Promise((ok,no)=>new L.GLTFLoader().parse(buf.slice(0),"",ok,no));const o=gl.scene||gl.scenes[0];
      /* герой з Барвинки — одна сітка з малюнком: беремо її напряму, щоб його можна було різати й ліпити */
      if(opt&&opt.hero){const L=[];o.updateMatrixWorld(true);o.traverse(m=>m.isMesh&&L.push(m));const q=L[0],tx=L.length===1&&q.material.map;if(tx&&q.geometry.index){const G=q.geometry.clone().applyMatrix4(q.matrixWorld),im=tx.image,c=mk(im.width,im.height),a=new T.Vector3(),b=new T.Vector3();c.getContext("2d").drawImage(im,0,0);G.setIndex(new T.BufferAttribute(new Uint32Array(G.index.array),1));G.computeBoundingBox();G.boundingBox.getCenter(a);G.boundingBox.getSize(b);G.translate(-a.x,-a.y,-a.z);const k=(opt.size||1)/Math.max(b.x,b.y,b.z);G.scale(k,k,k);const h=skin(G,{hero:1,name:name||"Мій герой",map:texOf(c,tx.flipY)});if(opt.raw)return h;place(h);h.rotation.set(0,0,0);addO(h);added(h);return h}}
      fit(o,(opt&&opt.size)||1);
      const grp=new T.Group();grp.add(o);grp.userData={model:1,col:"#ffffff",name:name||"Модель",hero:!!(opt&&opt.hero),bytes:buf,size:(opt&&opt.size)||1};if(opt&&opt.raw)return grp;place(grp);grp.rotation.set(0,0,0);addO(grp);added(grp);return grp}
    catch(e){say("Цю 3D-модель не вдалося відкрити. Потрібен файл .glb.","tip");return null}};
  /* картинка героя → об'ємний герой (як «🧸 3D-герой» у Барвинці) */
  const texOf=(c,flip)=>{const t=new T.CanvasTexture(c);t.flipY=!!flip;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
  me.addHero=async(canvas,name)=>{const m=C.heroMesh(clearWhite(canvas),{size:200});if(!m){say("Не вийшло зробити 3D: на картинці замало малюнка.","tip");return null}
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(m.pos,3));geo.setAttribute("uv",new T.BufferAttribute(m.uv,2));geo.setAttribute("normal",new T.BufferAttribute(C.heroNormals(m),3));geo.setIndex(new T.BufferAttribute(m.idx,1));geo.computeBoundingBox();
    /* розмір і центр записуємо в саму сітку: далі фігуру однаково зручно крутити, різати й ліпити */
    const c=new T.Vector3(),q=new T.Vector3();geo.boundingBox.getCenter(c);geo.boundingBox.getSize(q);geo.translate(-c.x,-c.y,-c.z);const k=1.1/Math.max(q.x,q.y,q.z);geo.scale(k,k,k);
    const grp=skin(geo,{hero:1,col:"#ffffff",name:name||"Мій герой",map:texOf(m.tex)});place(grp);grp.rotation.set(0,0,0);addO(grp);added(grp);return grp};
  /* 🕺 живий герой: образ з Ательє або намальований герой. Руки, ноги й обличчя рухаються; рух вибирають кнопкою «Рухи» */
  let A3=null,G3=null;const lookMods=async()=>{if(!A3)A3=await import(BASE+"/site/heroi3d.js");if(!G3)G3=await import(BASE+"/seredovyshcha/multstudiia/geroi3d.js?v=2")};
  const lookGrp=(L,src,name,act)=>{const grp=new T.Group(),w=new T.Group(),mv=new T.Group();let D=null,b=null,h;if(L.h==="mine"){b=G3.dressed(A3,L,m=>new T.MeshStandardMaterial({map:m,roughness:.72}),true);if(!b)return null;mv.add(b.mesh);h=1.96}else{D=A3.doll(T,L);mv.add(D.g);h=D.h*A3.K}
    const k=1.1/h;w.scale.setScalar(k);mv.userData.y=-h/2;mv.position.y=-h/2;w.add(mv);grp.add(w);grp.userData={model:1,hero:true,look:src,L,act:act||"stand",col:"#ffffff",name:name||"Мій герой"};grp.userData.tick=t=>{const a=grp.userData.act,s=A3.act(a,CALM?.35:t);mv.position.y=mv.userData.y+s.y;mv.rotation.z=s.tilt||0;const bl=CALM?1:A3.blink(t,h*3);if(D){D.head.rotation.set(s.hx,s.hy,0);D.pose(s);D.face.set(s.em,s.talk,bl)}else{G3.heroPose(b,{hx:s.hx,hy:s.hy,l:s.lg||0,aL:s.aL||0,aR:s.aR||0,cl:s.cl||0,fx:1});b.gear.pose(s);G3.faceTick(b,t,!!s.talk,false,CALM)}};grp.userData.tick(.35);return grp};
  me.addLook=async(src,name,opt)=>{try{await lookMods();const L=A3.okLook(src);if(!L)throw 0;const o=lookGrp(await A3.ready(L),L,name,opt&&opt.act);if(!o)throw 0;if(opt&&opt.raw)return o;place(o);o.rotation.set(0,0,0);addO(o);added(o);return o}catch(e){return null}};
  me.setAct=(o,a)=>{o.userData.act=a;me.box=null;saveSoon();bar()};
  /* готова сітка (герой, глина, вирізана фігура) → деталь сцени */
  const skin=(geo,u)=>{const m=new T.Mesh(geo,u.map?new T.MeshStandardMaterial({map:u.map}):mat(u.vc?"#ffffff":u.col,u.mt,{vertexColors:!!u.vc}));if(u.map)m.material.vertexColors=!!u.vc;look3(m.material,u.mt);const grp=new T.Group();grp.add(m);grp.userData={mesh:1,col:u.col||"#ffffff",name:u.name||"Глина",hero:!!u.hero,mt:u.mt||"",vc:!!u.vc,clay:!!u.clay};return grp};
  /* ---------- малювання пальцем ---------- */
  /* два пальці: збільшити, зменшити й покрутити сцену в будь-якому режимі; почата одним пальцем лінія не лишається */
  const PT=new Map();let pin=null;
  const drop=()=>{if(live){if(live.parent)live.parent.remove(live);live.traverse(o=>o.geometry&&o.geometry.dispose())}live=null;pts=null;me.gp=null;drag=null;if(mv){setTf(mv.o,mv.tf);mv=null;guide()}if(pull){setTf(pull.o,pull.tf);if(pull.f)reform(pull.o,pull.f);pull=null}if(clay)endClay();me.box=null};
  const pinch=()=>{const[a,b]=[...PT.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1]),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}};
  box.addEventListener("contextmenu",e=>e.preventDefault());
  box.addEventListener("pointerdown",e=>{try{box.setPointerCapture(e.pointerId)}catch(x){}me.tr=null;PT.set(e.pointerId,[e.clientX,e.clientY]);
    if(PT.size===2){drop();pin=pinch();me.drag=true;return}if(PT.size>2||pin)return;
    if(e.button===2||e.button===1||e.shiftKey){drag=[e.clientX,e.clientY];me.drag=true;return}
    if(me.mode==="clay"&&me.sel){if(startClay(e))return;drag=[e.clientX,e.clientY];me.drag=true;return}
    if(me.mode==="move"&&me.sel){const h=dotAt(e);if(h){startPull(h,e);return}}
    if(me.mode==="paint"||me.mode==="erase"){const o=pick(e);if(!o){say(me.mode==="paint"?"Торкнись деталі, яку хочеш перефарбувати.":"Торкнись деталі, яку хочеш прибрати.","tip");return}
      if(me.mode==="paint"){const ms=mats(o);if(o.userData.look){say("Одяг цього героя перефарбовують в Ательє. Тут домалюй на ньому лінії.","tip");return}if(!ms.length){say("Картинку чи героя з малюнка фарба не перефарбовує. Домалюй на ньому лінії.","tip");return}const a={t:"paint",o,prev:ms.map(m=>[m,m.color.getHex(),m.vertexColors]),pc:o.userData.col,nc:me.col,pv:o.userData.vc};run(a,false);rec(a);sfx("pop")}
      else{delO(o);rec({t:"del",o});sfx("undo")}return}
    if(me.mode==="move"){ray.setFromCamera(ndc(e),cam);g.updateMatrixWorld(true);const o=pick(e);if(!o){me.select(null);drag=[e.clientX,e.clientY];me.drag=true;return}me.select(o);const w=o.getWorldPosition(new T.Vector3()),P=new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new T.Vector3()).negate(),w),v=new T.Vector3();if(!ray.ray.intersectPlane(P,v))return;mv={o,P,w0:g.worldToLocal(v.clone()),tf:getTf(o),c0:null};me.drag=true;return}
    if(me.mode==="shape"){const p=toP(e,shSize(me.th)*.9);if(!p){if(me.pl==="surf"||me.pl==="grow")say("Торкнись фігури: нова стане прямо на неї.","tip");return}const s=shape(me.sh,me.col,me.th,[p.x,p.y,p.z],$("#spMir").checked);addO(s);added(s);return}
    if(me.mode==="solid"&&me.out!=="free"){const p=toP(e);if(!p)return;const k=planeOf(),c=to2(p,k),R=Math.max(.12,shSize(me.th)*2.4),P=outline(me.out,R).map(q=>[q[0]+c[0],q[1]+c[1]]);const s=makeSolid(P,k);addO(s);added(s);say("Готово! Повзунками нижче зміни висоту, закрутку й форму.","ok",2600);return}
    me.host=null;me.gp=null;const p=toP(e);if(!p){if(me.mode==="draw"&&(me.pl==="grow"||me.pl==="surf"))say(me.pl==="grow"?"Почни лінію прямо на фігурі й веди її в повітря.":me.strokes.length?"Проведи лінію прямо по фігурі: вона ляже на поверхню.":"Спершу постав фігуру або обери «Де малювати» → «Перед».","tip");drag=[e.clientX,e.clientY];me.drag=true;return}pts=[p];me.drag=true});
  box.addEventListener("pointermove",e=>{if(PT.has(e.pointerId))PT.set(e.pointerId,[e.clientX,e.clientY]);
    if(pin){if(PT.size===2){const q=pinch();if(q.d>8&&pin.d>8)cam.position.z=Math.max(.7,Math.min(7,cam.position.z*pin.d/q.d));me.ry+=(q.x-pin.x)*.01;me.rx=Math.max(-1.55,Math.min(1.55,me.rx+(q.y-pin.y)*.008));pin=q}return}
    if(clay){moveClay(e);return}if(pull){movePull(e);return}
    if(mv){ray.setFromCamera(ndc(e),cam);const v=new T.Vector3();if(ray.ray.intersectPlane(mv.P,v)){const l=g.worldToLocal(v).sub(mv.w0);setTf(mv.o,mv.tf);shift(mv.o,l);snapMove(mv.o);me.box=null}return}
    if(drag){me.ry+=(e.clientX-drag[0])*.01;me.rx=Math.max(-1.55,Math.min(1.55,me.rx+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];return}
    if(!pts)return;const p=toP(e);if(!p||pts.length&&p.distanceTo(pts[pts.length-1])<.012)return;pts.push(p);
    if(pts.length>=2){if(live){if(live.parent)live.parent.remove(live);live.traverse(o=>o.geometry&&o.geometry.dispose())}
      if(me.mode==="solid"){live=build(pts.concat([pts[0]]),me.col,Math.max(.008,me.th*.5),false);g.add(live);return}
      const gr=me.pl==="grow"&&me.host;live=build(gr?pts.map(q=>me.host.worldToLocal(g.localToWorld(q.clone()))):pts,me.col,me.th,!gr&&$("#spMir").checked);if(gr)live.userData.host=me.host;(gr?me.host:g).add(live)}});
  const up=e=>{if(e)PT.delete(e.pointerId);if(pin){if(!PT.size){pin=null;me.drag=false}return}drag=null;me.drag=false;if(clay){endClay();return}if(pull){endPull();return}
    if(mv){const b=getTf(mv.o);guide();if(!sameTf(mv.tf,b)){rec({t:"tf",o:mv.o,a:mv.tf,b});sfx("pop");cnt("move")}mv=null;return}me.gp=null;
    if(me.mode==="solid"){if(live){if(live.parent)live.parent.remove(live);live.traverse(o=>o.geometry&&o.geometry.dispose())}const k=planeOf();let P=pts&&pts.length>5?cleanOutline(resample(pts.map(p=>to2(p,k)),64)):null;
      if(P&&Math.abs(area(P))<.004)P=null;if(P){const s=makeSolid(P,k);addO(s);added(s);say("Контур став об'ємним! Зміни висоту, закрутку й форму повзунками.","ok",3000)}else if(pts)say("Обведи більший замкнений контур: кінець лінії з'єднається з початком.","tip",3000);pts=null;live=null;return}
    if(pts&&live){addO(live);added(live)}else if(pts&&pts.length===1){const s=build([pts[0],pts[0].clone().add(new T.Vector3(.001,0,0))],me.col,me.th,$("#spMir").checked);addO(s);added(s)}pts=null;live=null};
  box.addEventListener("pointerup",up);box.addEventListener("pointercancel",up);
  box.addEventListener("wheel",e=>{e.preventDefault();cam.position.z=Math.max(.7,Math.min(7,cam.position.z*(e.deltaY>0?1.08:.93)))},{passive:false});
  /* ---------- вибрана деталь: рамка, крапки-витягувачі, панель поруч (Tinkercad, SketchUp, Womp, Leopoly — по-нашому) ---------- */
  const V3=(x,y,z)=>new T.Vector3(x,y,z),AX=[V3(1,0,0),V3(0,1,0),V3(0,0,1)];
  function getTf(o){const t={p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()};if(o.userData.solid)t.f=Object.assign({},o.userData.f);return t}
  function setTf(o,t){o.position.copy(t.p);o.quaternion.copy(t.q);o.scale.copy(t.s);if(t.f&&o.userData.solid&&JSON.stringify(t.f)!==JSON.stringify(o.userData.f))reform(o,t.f);o.updateMatrixWorld(true)}
  function sameTf(a,b){return a.p.distanceTo(b.p)<1e-5&&a.s.distanceTo(b.s)<1e-5&&Math.abs(a.q.dot(b.q))>1-1e-9&&JSON.stringify(a.f)===JSON.stringify(b.f)}
  function meanS(o){return Math.cbrt(Math.abs(o.scale.x*o.scale.y*o.scale.z))||1}
  const ownM=o=>{const L=[];o.traverse(m=>{if(m.isMesh&&own(m,o))L.push(m)});return L};
  /* межі деталі у її власних осях (без ліній, що з неї виросли) */
  function lbox(o){if(me.box&&me.boxO===o)return me.box;o.updateMatrixWorld(true);const inv=o.matrixWorld.clone().invert(),B=new T.Box3(),b=new T.Box3();ownM(o).forEach(m=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();b.copy(m.geometry.boundingBox).applyMatrix4(inv.clone().multiply(m.matrixWorld));B.union(b)});if(o===me.sel){me.box=B;me.boxO=o}return B}
  /* зміна розміру чи повороту навколо середини деталі, а не навколо початку координат */
  function about(o,fn){const c=lbox(o).getCenter(V3()),a=c.clone(),b=c.clone();o.updateMatrix();a.applyMatrix4(o.matrix);fn();o.updateMatrix();b.applyMatrix4(o.matrix);o.position.add(a.sub(b));o.updateMatrixWorld(true)}
  function shift(o,l){const p=g.worldToLocal(o.parent.localToWorld(o.position.clone())).add(l);o.position.copy(o.parent.worldToLocal(g.localToWorld(p)));o.updateMatrixWorld(true)}
  /* точні межі в осях сцени */
  function gbox(o){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),B=new T.Box3(),v=V3(),M=new T.Matrix4();ownM(o).forEach(m=>{M.multiplyMatrices(inv,m.matrixWorld);const P=m.geometry.attributes.position,st=P.count>9000?3:1;for(let i=0;i<P.count;i+=st)B.expandByPoint(v.fromBufferAttribute(P,i).applyMatrix4(M))});return B}
  const roots=()=>me.strokes.filter(o=>!o.userData.host&&isIn(o,g)),FL=-.8;

  /* ---------- 🧲 магніт: середини, краї, підлога, клітинки ---------- */
  const ug=new T.Group();sc.add(ug);me.ug=ug;
  const gl=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xff8cc8,depthTest:false,transparent:true}));gl.renderOrder=9;gl.frustumCulled=false;ug.add(gl);
  function guide(L){gl.visible=!!(L&&L.length);if(L&&L.length)gl.geometry.setAttribute("position",new T.Float32BufferAttribute(L,3))}
  function snapMove(o){if(!SET.mg)return;if(!mv.bb){const t=getTf(o);setTf(o,mv.tf);mv.bb=gbox(o);mv.p0=g.worldToLocal(o.getWorldPosition(V3()));setTf(o,t);mv.near=roots().filter(x=>x!==o&&!isIn(o,x)).slice(-40).map(gbox)}
    const d=g.worldToLocal(o.getWorldPosition(V3())).sub(mv.p0),B=mv.bb.clone().translate(d),dir=cam.getWorldDirection(V3()).applyQuaternion(g.quaternion.clone().invert()),tol=.02*cam.position.z/2.6+.012,fix=V3(),L=[],K=["x","y","z"],c=B.getCenter(V3());
    K.forEach(k=>{if(Math.abs(dir[k])>.85)return;let best=null;const m=[B.min[k],c[k],B.max[k]],tr=(a,b,q)=>{const e=b-a;if(Math.abs(e)<tol&&(!best||Math.abs(e)<Math.abs(best.e)))best={e,q}};
      mv.near.forEach(q=>{const n=[q.min[k],(q.min[k]+q.max[k])/2,q.max[k]];tr(m[1],n[1],q);tr(m[0],n[0],q);tr(m[2],n[2],q);tr(m[0],n[2],q);tr(m[2],n[0],q)});if(k==="y")tr(m[0],FL,null);
      if(best){fix[k]=best.e;if(best.q)L.push(k,best.q)}else fix[k]=Math.round(c[k]/.05)*.05-c[k]});
    shift(o,fix);const cc=c.add(fix),P=[];for(let i=0;i<L.length;i+=2){const q=L[i+1].getCenter(V3());P.push(cc.x,cc.y,cc.z,q.x,q.y,q.z)}guide(P)}

  /* ---------- рамка й крапки на гранях ---------- */
  const bxg=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),new T.LineBasicMaterial({color:0xffd43b,transparent:true,opacity:.85}));bxg.matrixAutoUpdate=false;bxg.visible=false;ug.add(bxg);
  const dots=[];for(let k=0;k<3;k++)for(const s of[1,-1]){const d=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:[0xff6b6b,0x69db7c,0x74c0fc][k],depthTest:false,transparent:true}));d.renderOrder=10;d.userData={k,s};d.visible=false;ug.add(d);dots.push(d)}
  function drawSel(){const o=me.sel;if(!o||!me.strokes.includes(o)||!isIn(o,g)){bxg.visible=false;dots.forEach(d=>d.visible=false);return}
    const show=me.mode!=="draw"&&me.mode!=="paint"&&me.mode!=="erase"&&me.mode!=="clay";bxg.visible=show;const B=lbox(o),c=B.getCenter(V3()),z=B.getSize(V3());o.updateMatrixWorld(true);const M=g.matrixWorld.clone().invert().multiply(o.matrixWorld);
    bxg.matrix.copy(M).multiply(new T.Matrix4().compose(c,new T.Quaternion(),V3(z.x+.012/o.scale.x,z.y+.012/o.scale.y,z.z+.012/o.scale.z)));bxg.matrixWorldNeedsUpdate=true;
    const on=show&&me.mode==="move"&&!mv;dots.forEach(d=>{const{k,s}=d.userData,q=["x","y","z"][k];d.visible=on&&z[q]>1e-4;if(!d.visible)return;const p=c.clone();p[q]+=s*z[q]/2;p.applyMatrix4(M);const n=AX[k].clone().multiplyScalar(s).transformDirection(M);d.position.copy(p).addScaledVector(n,.045);d.scale.setScalar(.017*cam.position.z/2.6*(me.hot===d?1.5:1))});
    const ctx=$("#ctx");if(!ctx.hidden&&ctx.parentNode===box.parentNode){let y0=1e9,y1=-1e9,x=0;for(let i=0;i<8;i++){const p=V3(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(o.matrixWorld).project(cam);x+=p.x/8;y0=Math.min(y0,-p.y);y1=Math.max(y1,-p.y)}
      const w=box.clientWidth,h=box.clientHeight,cw=ctx.offsetWidth,ch=ctx.offsetHeight,sx=(x+1)/2*w,b=(y1+1)/2*h+26,t=(y0+1)/2*h-ch-26;let X=Math.max(8,Math.min(w-cw-8,sx-cw/2)),Y=b+ch<h-74?b:t>44?t:h-ch-74;if(!me.drag){const k=Math.round(X)+","+Math.round(Y);if(me.ck!==k){me.ck=k;ctx.style.left=box.offsetLeft+X+"px";ctx.style.top=box.offsetTop+Y+"px"}}ctx.style.opacity=me.drag&&!clay?.25:1}}
  let pull=null;
  function dotAt(e){const b=box.getBoundingClientRect(),R=e.pointerType==="mouse"?15:26;let best=null,bd=R;for(const d of dots){if(!d.visible)continue;const p=d.getWorldPosition(V3()).project(cam),q=Math.hypot((p.x+1)/2*b.width+b.left-e.clientX,(1-p.y)/2*b.height+b.top-e.clientY);if(q<bd){bd=q;best=d}}return best}
  /* де промінь пальця найближчий до осі витягування */
  function along(e,p,n){ray.setFromCamera(ndc(e),cam);const u=ray.ray.direction,w=p.clone().sub(ray.ray.origin),b=n.dot(u),d=1-b*b;return d<1e-4?null:(b*w.dot(u)-w.dot(n))/d}
  function startPull(d,e){const o=me.sel,{k,s}=d.userData,q=["x","y","z"][k],B=lbox(o).clone(),n=AX[k].clone().multiplyScalar(s).transformDirection(o.matrixWorld),p=d.getWorldPosition(V3()),t=along(e,p,n);if(t===null)return;pull={o,k,s,q,B,n,p,t,tf:getTf(o),L:(B.max[q]-B.min[q])*o.scale[q]};me.drag=true;me.hot=d}
  function movePull(e){const P=pull,t=along(e,P.p,P.n);if(t===null)return;let L=Math.max(.03,P.L+(t-P.t));if(SET.mg)L=Math.max(.05,Math.round(L/.05)*.05);const o=P.o;setTf(o,P.tf);const a=V3();P.B.getCenter(a);a[P.q]=P.s>0?P.B.min[P.q]:P.B.max[P.q];const was=a.clone().applyMatrix4(o.matrix);
    if(o.userData.solid&&P.k===2){reform(o,Object.assign({},P.tf.f,{h:L/o.scale.z}));if(P.s<0)a.z=L/o.scale.z}else o.scale[P.q]*=L/P.L;o.updateMatrix();o.position.add(was.sub(a.applyMatrix4(o.matrix)));o.updateMatrixWorld(true);me.box=null}
  function endPull(){const P=pull;pull=null;me.hot=null;const b=getTf(P.o);if(!sameTf(P.tf,b)){rec({t:"tf",o:P.o,a:P.tf,b});sfx("pop");cnt("pull")}}

  /* ---------- сітка деталі в осях сцени: для отворів і глини ---------- */
  const lin=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);
  function sampler(tx){if(tx.userData.smp)return tx.userData.smp;const im=tx.image,k=Math.min(1,512/Math.max(im.width,im.height)),c=mk(im.width*k,im.height*k),x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data;return tx.userData.smp=(u,v)=>{if(tx.flipY)v=1-v;const o=(Math.max(0,Math.min(c.height-1,v*c.height|0))*c.width+Math.max(0,Math.min(c.width-1,u*c.width|0)))*4;return[lin(d[o]/255),lin(d[o+1]/255),lin(d[o+2]/255)]}}
  function flat(o){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),L=ownM(o).filter(m=>{for(let q=m;q&&q!==o;q=q.parent)if(!q.visible)return false;return true}),maps=[...new Set(L.map(m=>m.material.map).filter(Boolean))],one=maps.length===1&&L.every(m=>m.material.map)?maps[0]:null,vc=!one&&(maps.length||L.some(m=>m.material.vertexColors)),P=[],I=[],U=[],K=[],NN=[],v=V3(),NM=new T.Matrix3();let rgb=[1,1,1];
    L.forEach(m=>{const G=m.geometry,p=G.attributes.position,b=P.length/3,M=inv.clone().multiply(m.matrixWorld),uv=G.attributes.uv,cl=G.attributes.color,na=G.attributes.normal,c=m.material.color,sm=m.material.map&&!one?sampler(m.material.map):null;if(!one)rgb=[c.r,c.g,c.b];NM.getNormalMatrix(M);
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);P.push(v.x,v.y,v.z);if(na){v.fromBufferAttribute(na,i).applyMatrix3(NM).normalize();NN.push(v.x,v.y,v.z)}else NN.push(0,0,1);if(one)U.push(uv.getX(i),uv.getY(i));else if(vc){if(sm&&uv)K.push(...sm(uv.getX(i),uv.getY(i)));else if(cl&&m.material.vertexColors)K.push(cl.getX(i),cl.getY(i),cl.getZ(i));else K.push(c.r,c.g,c.b)}}
      if(G.index)for(let i=0;i<G.index.count;i++)I.push(b+G.index.getX(i));else for(let i=0;i<p.count;i++)I.push(b+i);
      /* лінія — труба з відкритими кінцями: закриваємо їх */
      if(G.type==="TubeGeometry"){const r=G.parameters.radialSegments,n=p.count-(r+1);for(let i=1;i<r-1;i++){I.push(b,b+i+1,b+i);I.push(b+n,b+n+i,b+n+i+1)}}});
    const m={pos:new Float32Array(P),idx:new Uint32Array(I),uv:one?new Float32Array(U):null,col:vc?new Float32Array(K):null,nrm:new Float32Array(NN),rgb,map:one};
    /* грані мають дивитися назовні; якщо деталь вивернута — перевертаємо */
    let vol=0;for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;vol+=P[a]*(P[b+1]*P[c+2]-P[b+2]*P[c+1])-P[a+1]*(P[b]*P[c+2]-P[b+2]*P[c])+P[a+2]*(P[b]*P[c+1]-P[b+1]*P[c])}if(vol<0)for(let t=0;t<m.idx.length;t+=3){const q=m.idx[t+1];m.idx[t+1]=m.idx[t+2];m.idx[t+2]=q}return m}
  /* сітка в осях сцени → деталь із центром посередині */
  function toO(m,u,nrm){const G=new T.BufferGeometry();G.setAttribute("position",new T.BufferAttribute(m.pos,3));if(m.uv)G.setAttribute("uv",new T.BufferAttribute(m.uv,2));if(m.col)G.setAttribute("color",new T.BufferAttribute(m.col,3));G.setIndex(new T.BufferAttribute(m.idx,1));if(nrm)G.setAttribute("normal",new T.BufferAttribute(nrm,3));else reNorm(G);G.computeBoundingBox();const c=G.boundingBox.getCenter(V3());G.translate(-c.x,-c.y,-c.z);const o=skin(G,u);o.position.copy(c);return o}
  function reNorm(G){const P=G.attributes.position.array,I=G.index.array,L=G.userData.cl||(G.userData.cl={pos:P,idx:I}),{W}=HL.links(L),N=new Float32Array(P.length);for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(let j=0;j<3;j++){const w=W[I[t+j]]*3;N[w]+=x;N[w+1]+=y;N[w+2]+=z}}
    for(let i=0;i<W.length;i++){const w=W[i]*3;if(W[i]!==i){N[i*3]=N[w];N[i*3+1]=N[w+1];N[i*3+2]=N[w+2]}else{const l=Math.hypot(N[w],N[w+1],N[w+2])||1;N[w]/=l;N[w+1]/=l;N[w+2]/=l}}G.setAttribute("normal",new T.BufferAttribute(N,3))}
  /* копія деталі разом з лініями, що з неї ростуть */
  function clone(o,host){const u=o.userData;let n;if(u.arr)n=build(u.arr.map(p=>V3(...p)),u.col,u.th,u.mir);else if(u.shape)n=shape(u.shape,u.col,u.th,u.pos,u.mir);else if(u.solid)n=solid(u.P,u.f,u.col,u.k,[0,0,0]);
    else if(u.mesh){const m=o.children[0],G=m.geometry.clone();G.userData={};n=skin(G,Object.assign({},u,{map:m.material.map}))}else if(u.img)n=picture(o.children[0].material.map.image,u.name);else if(u.look)n=lookGrp(u.L,u.look,u.name,u.act);else{n=new T.Group();n.add(o.children[0].clone(true));n.userData=Object.assign({},u);delete n.userData.ss;delete n.userData.host}
    setTf(n,getTf(o));if(u.mt)setMt(n,u.mt);if(host)n.userData.host=host;o.children.filter(c=>c.userData.host===o).forEach(c=>{const k=clone(c,n);n.add(k)});return n}
  function setMt(o,mt){o.userData.mt=mt;ownM(o).forEach(m=>{if(m.material.isMeshStandardMaterial&&!m.material.userData.keep)look3(m.material,mt)})}
  const nm=o=>o.userData.name||"Фігура";

  /* ---------- дії панелі ---------- */
  me.act={
    /* повторна копія повторює й рух: копія → посунь → ще копія = рівний ряд */
    copy(){const o=me.sel,D=me.dup;let M=null;if(D&&D.o===o&&D.src.parent===o.parent){D.src.updateMatrix();o.updateMatrix();M=o.matrix.clone().multiply(D.m.clone().invert())}const n=clone(o,o.userData.host);if(M){o.updateMatrix();const m=M.multiply(o.matrix);m.decompose(n.position,n.quaternion,n.scale)}else{const b=gbox(o);n.position.x+=Math.min(.6,(b.max.x-b.min.x)+.05)}
      o.updateMatrix();me.dup={src:o,o:n,m:o.matrix.clone()};addO(n);rec({t:"add",o:n});me.select(n);sfx("pop");cnt("copy");if(!me.dupS){me.dupS=1;say("Копія готова. Посунь її й натисни «Копія» ще раз: наступна стане на такій самій відстані.","ok",4200)}},
    del(){const o=me.sel;delO(o);rec({t:"del",o});sfx("undo")},
    down(){place3(o=>{const b=gbox(o);shift(o,V3(0,FL-b.min.y,0))});cnt("align")},
    mid(){place3(o=>{const c=gbox(o).getCenter(V3());shift(o,V3(-c.x,0,-c.z))});cnt("align")},
    top(){const q=near();if(!q)return;place3(o=>{const b=gbox(o),c=b.getCenter(V3()),n=gbox(q),d=n.getCenter(V3());shift(o,V3(d.x-c.x,n.max.y-b.min.y,d.z-c.z))});cnt("align");cnt("stack")},
    even(){const q=near();if(!q)return;place3(o=>{const c=gbox(o).getCenter(V3()),d=gbox(q).getCenter(V3()),e=d.sub(c),k=["x","y","z"].sort((a,b)=>Math.abs(e[a])-Math.abs(e[b]));/* найбільшу відстань лишаємо, решту вирівнюємо */e[k[2]]=0;shift(o,e)});cnt("align")},
    mt(k){const o=me.sel,a=o.userData.mt||"";if(o.userData.img){say("Картинка завжди пласка й матова. Матеріал є у фігур, ліній і героїв.","tip");return}k=k==="plain"?"":k;if(a===k)return;setMt(o,k);rec({t:"mt",o,a,b:k});sfx("pop");cnt("mt");bar()},
    hole(){const B=me.sel;if(B.userData.img){say("Картинкою отвір не зробиш. Візьми фігуру, об'єм чи лінію.","tip");return}const bb=gbox(B),T0=roots().filter(o=>o!==B&&!isIn(B,o)&&!o.userData.img&&gbox(o).intersectsBox(bb));if(!T0.length){say("Спершу засунь цю фігуру в іншу. Де вони перетнуться, там і буде отвір.","tip",4200);return}
      busy("Вирізаю отвір…",()=>{const m=flat(B),del=[B],add=[];T0.forEach(o=>{const a=flat(o),r=HL.subtract(a,m,a.rgb.map(v=>v*.62));if(!r||!r.pos.length)return;const u=o.userData;if(a.map)wallUv(a,r);
          const n=toO({pos:r.pos,idx:r.idx,uv:a.map?r.uv:null,col:a.map?null:(()=>{const c=r.col;if(!a.col)for(let i=0;i<r.walls*3;i++)c[i]=a.rgb[i%3];return c})()},{map:a.map,col:u.col,mt:u.mt,vc:!a.map,name:nm(o),hero:u.hero},r.nrm||HL.softNormals(r.pos));
          o.children.filter(c=>c.userData.host===o).forEach(c=>{const k=clone(c,n);k.updateMatrix();n.updateMatrix();o.updateMatrix();n.matrix.clone().invert().multiply(o.matrix).multiply(k.matrix).decompose(k.position,k.quaternion,k.scale);n.add(k)});del.push(o);add.push(n)});
        if(!add.length){say("Фігури не перетинаються. Засунь одну в іншу глибше.","tip",3600);return}del.forEach(delO);add.forEach(addO);rec({t:"swap",del,add});me.select(add[0]);sfx("pop");cnt("hole");say("Отвір готовий! Передумав? Натисни «↶».","ok",2800)})},
    blend(){const o=me.sel;if(o.userData.img){say("Картинку зліпити не можна, лише фігури, лінії й героїв.","tip");return}let S=[o],q=[o];const all=roots().filter(x=>x!==o&&!x.userData.img).map(x=>[x,gbox(x).expandByScalar(.012)]);while(q.length){const b=gbox(q.pop());all.forEach(a=>{if(a&&!S.includes(a[0])&&a[1].intersectsBox(b)){S.push(a[0]);q.push(a[0])}})}
      if(S.length<2){say("Присунь фігури одну до одної, щоб торкалися, і вони зростуться.","tip",3800);return}if(S.length>16){say("Забагато деталей за раз. Зліпи спершу частину.","tip");return}
      busy("Зліплюю…",()=>{const r=HL.blend(S.map(x=>Object.assign(flat(x),{}) ).map(m=>Object.assign(m,m.map?{sample:sampler(m.map)}:{})),{n:S.some(x=>x.userData.arr)?104:88});if(!r){say("Не вийшло. Спробуй більші фігури.","tip");return}const n=toO(r,{vc:1,clay:1,col:o.userData.col,mt:o.userData.mt,name:"Глина"});S.forEach(delO);addO(n);rec({t:"swap",del:S,add:[n]});me.select(n);sfx("pop");cnt("blend");say("Зрослося! Тепер це одна фігура. Її можна далі ліпити: «🤏 Ліпити».","ok",3400)})},
    clay(){let o=me.sel;if(o.userData.img){say("Картинка пласка, її не зліпиш. Обведи її контуром і зроби об'єм.","tip",3600);return}const go=()=>{me.sub="clay";me.setMode("clay");say("Веди пальцем по фігурі: вона тягнеться, як глина. Поза фігурою крутиться сцена.","tip",3800)};
      if(o.userData.mesh&&(o.userData.clay||o.userData.hero)){go();return}busy("Розминаю глину…",()=>{const m=flat(o),r=HL.blend([Object.assign(m,m.map?{sample:sampler(m.map)}:{})],{n:o.userData.arr?100:72,relax:2});if(!r){say("Ця деталь затонка для ліплення. Зроби її товщою.","tip");return}const n=toO(r,{vc:1,clay:1,col:o.userData.col,mt:o.userData.mt,name:"Глина"});o.children.filter(c=>c.userData.host===o).forEach(c=>{const k=clone(c,n);k.updateMatrix();n.updateMatrix();o.updateMatrix();n.matrix.clone().invert().multiply(o.matrix).multiply(k.matrix).decompose(k.position,k.quaternion,k.scale);n.add(k)});delO(o);addO(n);rec({t:"swap",del:[o],add:[n]});me.select(n);go()})},
    done(){me.sub="";me.setMode("move")}};
  function busy(t,f){say(t,"tip",9000);box.style.cursor="progress";setTimeout(()=>{try{f()}catch(e){console.error(e);say("Не вийшло. Спробуй трохи посунути фігуру.","tip")}box.style.cursor=me.mode==="move"||me.mode==="clay"?"grab":"crosshair"},40)}
  /* стінки отвору в намальованого героя беруть колір найближчого місця малюнка */
  function wallUv(a,r){const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9],n=r.pos.length/3;for(let i=r.walls;i<n;i++)for(let k=0;k<3;k++){const v=r.pos[i*3+k];b[k]=Math.min(b[k],v-.05);b[k+3]=Math.max(b[k+3],v+.05)}const N=[];for(let i=0;i<a.pos.length/3;i+=2){const x=a.pos[i*3],y=a.pos[i*3+1],z=a.pos[i*3+2];if(x>b[0]&&x<b[3]&&y>b[1]&&y<b[4]&&z>b[2]&&z<b[5])N.push(i)}for(let i=r.walls;i<n;i++){let bd=1e9,q=N[0]||0;for(const j of N){const d=(a.pos[j*3]-r.pos[i*3])**2+(a.pos[j*3+1]-r.pos[i*3+1])**2+(a.pos[j*3+2]-r.pos[i*3+2])**2;if(d<bd){bd=d;q=j}}r.uv[i*2]=a.uv[q*2];r.uv[i*2+1]=a.uv[q*2+1]}}
  function place3(f){const o=me.sel,a=getTf(o);f(o);me.box=null;const b=getTf(o);if(!sameTf(a,b)){rec({t:"tf",o,a,b});sfx("pop")}}
  function near(){const o=me.sel,c=gbox(o).getCenter(V3());let best=null,bd=1e9;roots().forEach(q=>{if(q===o||isIn(o,q))return;const d=gbox(q).distanceToPoint(c)+gbox(q).getCenter(V3()).distanceTo(c)*.2;if(d<bd){bd=d;best=q}});if(!best)say("Поруч немає іншої фігури. Постав ще одну.","tip");return best}
  /* поворот: вісь і повзунок з кроком 15° */
  let tn=null;function turnTo(v){const o=me.sel;if(!o)return;if(!tn)tn={o,a:getTf(o)};setTf(o,tn.a);about(o,()=>o.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(AX[me.ax||1],v*Math.PI/180)));me.box=null}
  function turnEnd(){if(!tn)return;const b=getTf(tn.o);if(!sameTf(tn.a,b)){rec({t:"tf",o:tn.o,a:tn.a,b});cnt("turn")}tn=null}

  /* ---------- 🤏 ліпити ---------- */
  let clay=null;me.brush="pull";me.br=.16;
  function clayHit(e){ray.setFromCamera(ndc(e),cam);const m=me.sel.children[0],h=ray.intersectObject(m,false)[0];return h?{p:h.point.clone(),n:h.face.normal.clone()}:null}
  function startClay(e){const h=clayHit(e);if(!h)return false;const m=me.sel.children[0],G=m.geometry;if(!G.userData.cl)G.userData.cl={pos:G.attributes.position.array,idx:G.index.array};clay={m,G,seen:new Map(),e};me.drag=true;G.computeBoundingSphere();G.boundingSphere.radius*=2;dab();clay.t=setInterval(dab,48);return true}
  function moveClay(e){clay.e=e;dab()}
  function dab(){if(!clay)return;const h=clayHit(clay.e);if(!h)return;const{m,G}=clay,k=1/meanS(me.sel),l=m.worldToLocal(h.p),r=me.br*k,n=HL.sculpt(G.userData.cl,me.brush,[l.x,l.y,l.z],[h.n.x,h.n.y,h.n.z],r,me.brush==="smooth"?.55:r*.06,clay.seen);if(n){G.attributes.position.needsUpdate=true;reNorm(G)}}
  function endClay(){const c=clay;clay=null;if(!c)return;clearInterval(c.t);me.drag=false;c.G.computeBoundingSphere();c.G.computeBoundingBox();if(!c.seen.size)return;const P=c.G.attributes.position,a=[...c.seen],b=a.map(([i])=>[i,[P.getX(i),P.getY(i),P.getZ(i)]]);rec({t:"geo",g:c.G,a,b});cnt("clay")}

  /* ---------- панель біля вибраної фігури ---------- */
  const ctx=$("#ctx"),MQ=matchMedia("(max-width:820px)"),dock=()=>{const h=MQ.matches?$("#side"):box.parentNode;if(ctx.parentNode!==h){MQ.matches?$("#solidBox").after(ctx):h.appendChild(ctx);me.ck="";ctx.style.left=ctx.style.top=""}ctx.classList.toggle("dock",MQ.matches)};dock();MQ.addEventListener("change",dock);
  const B1=(a,e,t,on)=>'<button type="button" data-a="'+a+'"'+(on==null?"":' aria-pressed="'+!!on+'"')+'><i aria-hidden="true">'+e+"</i>"+t+"</button>";
  function bar(){const o=me.sel,on=o&&me.strokes.includes(o)&&isIn(o,g)&&!["draw","paint","erase"].includes(me.mode);if(!on){if(!ctx.hidden){ctx.hidden=true;ctx.innerHTML="";me.bk=""}return}const s=me.sub||"",k=[o.uuid,s,o.userData.mt,o.userData.act,me.ax,me.brush,SET.mg,me.mode==="clay"].join();if(me.bk===k&&!ctx.hidden)return;me.bk=k;ctx.hidden=false;let h="";
    if(s==="clay"){h='<div class="cr">'+B1("b:pull","👆","Тягнути",me.brush==="pull")+B1("b:push","👇","Вдавити",me.brush==="push")+B1("b:smooth","〰️","Гладити",me.brush==="smooth")+B1("done","✓","Готово")+'</div><label class="cs">Пензель <input type="range" id="cBr" min="0.05" max="0.4" step="0.01" value="'+me.br+'" aria-label="Розмір пензля для ліплення"></label>'}
    else{h='<div class="cr">'+(o.userData.look?B1("s:act","🕺","Рухи",s==="act"):"")+B1("copy","📑","Копія")+B1("s:turn","🔄","Поворот",s==="turn")+B1("s:align","🧲","Рівно",s==="align")+B1("s:mt","✨","Матеріал",s==="mt")+B1("hole","🕳️","Отвір")+B1("blend","🫧","Зліпити")+B1("clay","🤏","Ліпити")+B1("del","🗑️","Прибрати")+"</div>";
      if(s==="turn")h+='<div class="cr s">'+B1("ax:1","↻","Навколо",(me.ax==null?1:me.ax)===1)+B1("ax:0","⤵️","Уперед",me.ax===0)+B1("ax:2","⤴️","Набік",me.ax===2)+'</div><label class="cs"><b id="cAv">0°</b> <input type="range" id="cAn" min="-180" max="180" step="15" value="0" aria-label="Кут повороту, крок 15 градусів"></label>';
      if(s==="align")h+='<div class="cr s">'+B1("down","⬇️","На підлогу")+B1("mid","⌖","По центру")+B1("top","⏫","На сусіда")+B1("even","🟰","Рівно з ним")+B1("mg","🧲",SET.mg?"Магніт є":"Без магніту",SET.mg)+"</div>";
      if(s==="act"&&A3)h+='<div class="cr s">'+A3.ACTS.map(([q,e,n])=>B1("w:"+q,e,n[0].toUpperCase()+n.slice(1),o.userData.act===q)).join("")+"</div>";
      if(s==="mt")h+='<div class="cr s">'+Object.entries(MT).map(([q,v])=>B1("m:"+q,v[0],v[1],(o.userData.mt||"plain")===q)).join("")+"</div>"}
    ctx.innerHTML=h;me.ck="";const an=$("#cAn");if(an){an.oninput=()=>{$("#cAv").textContent=an.value+"°";turnTo(+an.value)};an.onchange=()=>{turnEnd();an.value=0;setTimeout(()=>{const v=$("#cAv");if(v&&!tn)v.textContent="0°"},900)}}const br=$("#cBr");if(br)br.oninput=()=>me.br=+br.value}
  ctx.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||!me.sel)return;const[a,v]=b.dataset.a.split(":");
    if(a==="s"){me.sub=me.sub===v?"":v;bar()}else if(a==="ax"){me.ax=+v;bar()}else if(a==="m")me.act.mt(v);else if(a==="w")me.setAct(me.sel,v);else if(a==="b"){me.brush=v;bar()}else if(a==="mg"){SET.mg=!SET.mg;saveSet();bar();say(SET.mg?"Магніт увімкнено: фігури самі стають рівно.":"Магніт вимкнено: рухай вільно.","ok",2200)}else me.act[a]()});
  addEventListener("keydown",e=>{if(e.target.matches("input[type=text],textarea")||$("#dlg").classList.contains("on")||!me.sel)return;const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="d"||k==="в")){e.preventDefault();me.act.copy()}});

  /* ---------- 🎯 короткі завдання (за ідеєю Makers Empire): кроки зараховуються самі ---------- */
  const TK=[["cup","🥤","Чашка",[["Постав 🧱 Фігуру → 🥫 Циліндр",c=>c.cyl>0],["Постав у нього менший циліндр вище й натисни «🕳️ Отвір»",c=>c.hole>0],["Додай ручку: 🍩 бублик чи лінію",c=>c.torus>0||c.line>0]]],
    ["snow","⛄","Сніговик",[["Постав три ⚪ кулі різного розміру",c=>c.sphere>2],["Склади їх: вибери кулю → «🧲 Рівно» → «⏫ На сусіда», двічі",c=>c.stack>1],["Додай ніс: 🔺 конус",c=>c.cone>0]]],
    ["house","🏠","Будинок",[["Постав 🟦 кубик, це стіни",c=>c.box>0],["Проріж вікно: засунь менший кубик і натисни «🕳️ Отвір»",c=>c.hole>0],["Постав дах: 🔺 конус або «✍️ Контур → 3D»",c=>c.cone>0||c.solid>0]]],
    ["rocket","🚀","Ракета",[["Постав 🥫 циліндр, це корпус",c=>c.cyl>0],["Постав 🔺 конус зверху",c=>c.cone>0],["Зроби крило й дві його «📑 Копії»",c=>c.copy>1]]],
    ["bug","🐛","Гусениця",[["Постав ⚪ кулю",c=>c.sphere>0],["Зроби чотири «📑 Копії» в ряд, щоб торкалися",c=>c.copy>3],["Натисни «🫧 Зліпити», і вона стане однією",c=>c.blend>0]]],
    ["key","🔑","Брелок",[["«✍️ Контур → 3D»: намалюй свою форму",c=>c.solid>0],["Проріж дірочку для кільця: тонкий циліндр → «🕳️ Отвір»",c=>c.hole>0],["Збережи «🖨️ STL для 3D-друку»",c=>c.stl>0]]]];
  let tk=null,tkDone={};try{tkDone=JSON.parse(localStorage.getItem("p3-zavd")||"{}")||{}}catch(e){}
  function cnt(k){if(!tk)return;tk.c[k]=(tk.c[k]||0)+1;tick()}me.cnt=cnt;
  const zero=()=>new Proxy({},{get:(o,k)=>k in o?o[k]:0});
  function tick(){const S=tk.t[3];while(tk.i<S.length&&S[tk.i][1](tk.c)){tk.i++;sfx("pop")}if(tk.i>=S.length){const t=tk.t;tk=null;tkDone[t[0]]=1;try{localStorage.setItem("p3-zavd",JSON.stringify(tkDone))}catch(e){}xp("prostir:zavd-"+t[0],20);setTimeout(()=>say(t[1]+" «"+t[2]+"» готово! Прикрась по-своєму й поклади в 🎒 рюкзак.","ok",5200),300)}taskUI()}
  function taskUI(){const b=$("#bTask");b.innerHTML=tk?"<b>"+tk.t[1]+" "+(tk.i+1)+"/"+tk.t[3].length+"</b> "+esc(tk.t[3][tk.i][0]):"🎯 Завдання";b.classList.toggle("on",!!tk)}
  $("#bTask").onclick=()=>{openDlg('<h3 id="dlgH">🎯 Що зробимо?</h3><p>Короткі завдання на три кроки. Кожен крок зарахується сам.</p><div class="pick">'+TK.map(t=>'<button class="b" data-tk="'+t[0]+'"><span style="font-size:28px" aria-hidden="true">'+t[1]+"</span><span>"+t[2]+(tkDone[t[0]]?" ✅":"")+"</span></button>").join("")+'</div><div class="acts">'+(tk?'<button class="b" data-tk="">Завершити «'+tk.t[2]+"»</button>":"")+'<button class="b" data-x>Ліпитиму своє</button></div>');
    $("#dlgBox").onclick=e=>{const b=e.target.closest("[data-tk]");if(!b)return;const t=TK.find(q=>q[0]===b.dataset.tk);closeDlg();tk=t?{t,i:0,c:zero()}:null;taskUI();if(t)say(t[1]+" "+t[3][0][0]+".","tip",4600)}};
  function taskChip(){return""}
  /* ---------- панель ---------- */
  const fl=$("#spFl");fl.onchange=()=>{floor.visible=fl.checked;grid.visible=!fl.checked;saveSoon()};$("#spGrid").onchange=()=>helper();
  const off=$("#spOff");off.oninput=()=>{me.off=+off.value;helper()};const thS=$("#spTh");thS.oninput=()=>{me.th=+thS.value};
  const szS=$("#spSz");let sz0=null;
  const F={h:$("#fH"),tw:$("#fTw"),tp:$("#fTp"),bu:$("#fBu")};let f0=null;
  function selUI(){const o=me.sel&&me.strokes.includes(me.sel)&&isIn(me.sel,g)?me.sel:null;const sz=!!o;$("#szL").hidden=!sz;bar();
    if(sz&&document.activeElement!==szS)szS.value=meanS(o);if(sz)$("#szN").textContent="⤢ Розмір: "+(o.userData.shape?{sphere:"куля",box:"кубик",cone:"конус",cyl:"циліндр",torus:"бублик"}[o.userData.shape]||"фігура":o.userData.arr?"лінія":o.userData.solid?"об'єм":o.userData.clay?"глина":o.userData.mesh&&!o.userData.hero?"фігура":o.userData.img?"картинка":o.userData.hero?"герой":"модель");
    const so=o&&o.userData.solid?o:null;$("#formBox").hidden=!so;if(so){const f=so.userData.f;for(const k in F)if(document.activeElement!==F[k])F[k].value=f[k]}
    $("#solidHint").textContent=me.out==="free"?"Намалюй замкнений контур на сітці, і він стане об'ємним. Або постав готовий:":"Торкнись сітки, і там з'явиться об'ємна фігура:"}
  me.select=o=>{if(me.sel!==o){me.sub="";me.box=null}me.sel=o;selUI()};
  szS.oninput=()=>{const o=me.sel;if(!o)return;if(sz0===null)sz0=getTf(o);setTf(o,sz0);about(o,()=>o.scale.multiplyScalar(+szS.value/meanS(o)));me.box=null};szS.onchange=()=>{const o=me.sel;if(o&&sz0){const b=getTf(o);if(!sameTf(sz0,b))rec({t:"tf",o,a:sz0,b})}sz0=null};
  Object.entries(F).forEach(([k,el])=>{el.oninput=()=>{const o=me.sel;if(!o||!o.userData.solid)return;if(!f0)f0=Object.assign({},o.userData.f);const f=Object.assign({},o.userData.f,{[k]:+el.value});reform(o,f)};
    el.onchange=()=>{const o=me.sel;if(o&&f0){rec({t:"form",o,a:f0,b:Object.assign({},o.userData.f)});if(k==="tw"&&Math.abs(+el.value)>=90)xp("prostir:twist",10)}f0=null}});
  $("#fReset").onclick=()=>{const o=me.sel;if(!o||!o.userData.solid)return;const a=Object.assign({},o.userData.f),b=Object.assign({},a,{tw:0,tp:1,bu:0});reform(o,b);rec({t:"form",o,a,b});selUI()};
  const sRX=$("#spRX"),sRY=$("#spRY"),D=Math.PI/180;
  sRX.oninput=()=>{me.tr=null;me.rx=+sRX.value*D;$("#spRot").checked=false};sRY.oninput=()=>{me.tr=null;me.ry=+sRY.value*D;$("#spRot").checked=false};
  const wrapDeg=v=>{v=(v/D)%360;if(v>180)v-=360;if(v<-180)v+=360;return Math.round(v)};
  const syncTurn=()=>{const a=document.activeElement;if(a!==sRX){const v=wrapDeg(me.rx);if(+sRX.value!==v)sRX.value=v}if(a!==sRY){const v=wrapDeg(me.ry);if(+sRY.value!==v)sRY.value=v}};
  me.setPl=k=>{me.pl=k;me.off=0;off.value="0";$$("[data-pl]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.pl===k));helper();
    if(k==="grow")say("Почни лінію на фігурі й веди в повітря: вона виросте з фігури й рухатиметься разом із нею.","tip",3200);else if(k==="surf")say("Тепер лінії й фігури ляжуть прямо на поверхню.","tip",2200);else look();chips()};
  me.setMode=m=>{if(m!=="clay")me.sub="";me.mode=m;$$("[data-sm]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.sm===m));$("#spSh").hidden=m!=="shape";$("#solidBox").hidden=m!=="solid";$("#plW").hidden=!(m==="draw"||m==="shape"||m==="solid");
    $$("[data-pl=surf],[data-pl=grow]").forEach(b=>b.hidden=m==="solid");if(m==="solid"&&!NRM[me.pl]){me.setPl("front")}helper();box.style.cursor=m==="move"||m==="clay"?"grab":m==="paint"||m==="erase"?"pointer":"crosshair";
    if(m==="solid")say(me.out==="free"?"Обведи пальцем замкнений контур на сітці, як у Doodle3D: він стане об'ємним.":"Торкнись сітки, і там з'явиться об'ємна фігура.","tip",3400);if(m==="move")say("Торкнись деталі, щоб вибрати й посунути її. Порожнє місце крутить сцену.","tip",3000);selUI();chips()};
  function chips(){const M={draw:"✏️ Лінія",solid:"✍️ Контур → 3D",shape:"🧱 Фігура",paint:"🪣 Фарба",erase:"🧽 Гумка",move:"✋ Вибрати",clay:"🤏 Ліплення"},PL={front:"▯ Перед",floor:"▱ Підлога",wall:"◫ Збоку",surf:"🔵 На фігурі",grow:"🌱 Від фігури"};
    const a=[M[me.mode]];if(me.mode==="draw"||me.mode==="shape"||me.mode==="solid")a.push(PL[me.mode==="solid"?planeOf():me.pl]);a.push("деталей: "+me.strokes.filter(o=>!o.userData.host).length);$("#chips").innerHTML=a.map(t=>"<span>"+esc(t)+"</span>").join("")+taskChip()}
  $("#side").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
    if(d.sm)me.setMode(d.sm);else if(d.sh){me.sh=d.sh;$$("[data-sh]").forEach(x=>x.setAttribute("aria-pressed",x===b))}
    else if(d.out){me.out=d.out;$$("[data-out]").forEach(x=>x.setAttribute("aria-pressed",x===b));selUI();say(d.out==="free"?"Обведи пальцем замкнений контур на сітці.":"Торкнись сітки, і там з'явиться об'ємна фігура.","tip",2400)}
    else if(d.pl)me.setPl(d.pl);else if(d.sc){me.col=d.sc;$$("[data-sc]").forEach(x=>x.setAttribute("aria-pressed",x===b))}});
  $("#bLook").onclick=()=>look();$("#bClear").onclick=e=>me.clear(e.currentTarget);$("#bUndo").onclick=()=>me.undo();$("#bRedo").onclick=()=>me.redo();
  addEventListener("keydown",e=>{if(e.target.matches("input[type=text],textarea"))return;const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&k==="z"){e.preventDefault();e.shiftKey?me.redo():me.undo()}else if((e.ctrlKey||e.metaKey)&&k==="y"){e.preventDefault();me.redo()}
    else if((k==="delete"||k==="backspace")&&me.sel&&!$("#dlg").classList.contains("on")&&document.activeElement.tagName!=="INPUT"){const o=me.sel;delO(o);rec({t:"del",o});sfx("undo")}});
  const fi=$("#spFile");$("#bFile").onclick=()=>fi.click();
  fi.onchange=async()=>{const f=fi.files&&fi.files[0];fi.value="";if(!f)return;if(f.size>25e6){say("Файл завеликий. Візьми менший за 25 МБ.","tip");return}const nm=f.name.replace(/\.[^.]+$/,"");
    if(/\.(glb|gltf)$/i.test(f.name)){if(/\.gltf$/i.test(f.name)){say("Потрібен один файл .glb (у .gltf текстури лежать окремо).","tip");return}if(await me.addModel(await f.arrayBuffer(),nm))say("Модель на місці. На ній можна малювати: «Де малювати» → «🔵 На фігурі».","ok",3000)}
    else{const u=URL.createObjectURL(f);if(await me.addImage(u,nm))say("Картинка на місці. Обведи її: «✍️ Контур → 3D» зробить з контуру об'ємну фігуру.","ok",3400);setTimeout(()=>URL.revokeObjectURL(u),4000)}};
  me.helper=helper;me.look=look;me.selUI=selUI;me.saveNow=saveNow;helper();updH();me.setMode("draw");
  /* розмір під екран: поворот планшета, телефон */
  const loop=()=>{const nw=performance.now()/1000;for(const o of me.strokes)if(o.userData.tick)o.userData.tick(nw);if(me.tr){me.rx+=(me.tr.rx-me.rx)*.16;me.ry+=(me.tr.ry-me.ry)*.16;if(Math.abs(me.tr.rx-me.rx)+Math.abs(me.tr.ry-me.ry)<.002){me.rx=me.tr.rx;me.ry=me.tr.ry;me.tr=null}}
    else if(!me.drag&&$("#spRot").checked&&!RM)me.ry+=.008;g.rotation.set(me.rx,me.ry,0);hg.rotation.copy(g.rotation);ug.rotation.copy(g.rotation);syncTurn();drawSel();
    {const w=box.clientWidth,h=box.clientHeight;if(w&&h&&(w!==me.bw||h!==me.bh)){me.bw=w;me.bh=h;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}}r.render(sc,cam);requestAnimationFrame(loop)};requestAnimationFrame(loop);
  me.build=build;me.shape=shape;me.solid=solid;me.makeSolid=makeSolid;me.addO=addO;me.added=added;
  /* ---------- автозбереження: лінії, фігури й об'єми — у localStorage; герої, картинки, моделі й глина — в IndexedDB ---------- */
  const r4=v=>+v.toFixed(4),tfB=(o,b)=>{b.p=o.position.toArray().map(r4);b.s=r4(o.scale.x);if(Math.abs(o.scale.x-o.scale.y)+Math.abs(o.scale.x-o.scale.z)>1e-4)b.s3=o.scale.toArray().map(r4);b.q=o.quaternion.toArray().map(v=>+v.toFixed(5));if(o.userData.mt)b.mt=o.userData.mt;return b};
  const isLight=o=>{const u=o.userData;return!!(u.arr||u.shape||u.solid)};
  const ser=o=>{const u=o.userData,b=tfB(o,{col:u.col});
    if(u.arr)Object.assign(b,{t:"l",arr:u.arr.map(p=>p.map(r4)),th:u.th,mir:u.mir});else if(u.shape)Object.assign(b,{t:"s",sh:u.shape,th:u.th,mir:u.mir,pos:u.pos});else if(u.solid)Object.assign(b,{t:"o",P:u.P,f:u.f,k:u.k});else return null;
    const kids=kidsOf(o);if(kids.length)b.kids=kids;return b};
  const kidsOf=o=>o.children.filter(c=>c.userData.host===o&&me.strokes.includes(c)).map(ser).filter(Boolean);
  const finish=(o,b,host)=>{o.position.fromArray(b.p);if(b.s3)o.scale.fromArray(b.s3);else o.scale.setScalar(b.s||1);if(b.q)o.quaternion.fromArray(b.q);if(b.mt)setMt(o,b.mt);if(host)o.userData.host=host;addO(o);(b.kids||[]).forEach(k=>deser(k,o));return o};
  const deser=(b,host)=>{let o=null;if(b.t==="l")o=build(b.arr.map(p=>new T.Vector3(...p)),b.col,b.th,b.mir);else if(b.t==="s")o=shape(b.sh,b.col,b.th,b.pos,b.mir);else if(b.t==="o")o=solid(b.P,b.f,b.col,b.k,b.p);return o?finish(o,b,host):null};
  /* важкі деталі: сітка масивами, малюнок — PNG (кодуємо один раз), модель — її ж файлом */
  const pngOf=async t=>t.userData.png||(t.userData.png=await toBlob(t.image)),imgOf=b=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=mk(i.naturalWidth,i.naturalHeight);c.getContext("2d").drawImage(i,0,0);URL.revokeObjectURL(i.src);ok(c)};i.onerror=no;i.src=URL.createObjectURL(b)});
  const serH=async o=>{const u=o.userData,b=tfB(o,{col:u.col,name:u.name,hero:!!u.hero});
    if(u.mesh){const m=o.children[0],G=m.geometry,A=k=>G.attributes[k]?new Float32Array(G.attributes[k].array):null;Object.assign(b,{t:"m",vc:!!u.vc,clay:!!u.clay,pos:A("position"),nrm:A("normal"),uv:m.material.map?A("uv"):null,cl:A("color"),idx:new Uint32Array(G.index.array),png:m.material.map?await pngOf(m.material.map):null,flip:!!(m.material.map&&m.material.map.flipY)})}
    else if(u.look)Object.assign(b,{t:"k",look:u.look,act:u.act});else if(u.img)Object.assign(b,{t:"i",png:await pngOf(o.children[0].material.map)});else if(u.model&&u.bytes)Object.assign(b,{t:"g",bytes:u.bytes,size:u.size});else return null;const kids=kidsOf(o);if(kids.length)b.kids=kids;return b};
  const deserH=async b=>{let o=null;if(b.t==="m"){const G=new T.BufferGeometry(),A=(k,a,n)=>a&&G.setAttribute(k,new T.BufferAttribute(a,n));A("position",b.pos,3);A("normal",b.nrm,3);A("uv",b.uv,2);A("color",b.cl,3);G.setIndex(new T.BufferAttribute(b.idx,1));o=skin(G,{map:b.png?texOf(await imgOf(b.png),b.flip):null,col:b.col,vc:b.vc,clay:b.clay,name:b.name,hero:b.hero})}
    else if(b.t==="k"){o=await me.addLook(b.look,b.name,{raw:1,act:b.act});if(!o)return null}else if(b.t==="i")o=picture(await imgOf(b.png),b.name);else if(b.t==="g"){o=await me.addModel(b.bytes,b.name,{size:b.size,hero:b.hero,raw:1});if(!o)return null}return o?finish(o,b):null};
  let svT=0,svH=0,hadH=false,ready=false,saving=null;function saveSoon(){clearTimeout(svT);svT=setTimeout(saveNow,600)}
  function saveNow(){clearTimeout(svT);try{const list=roots().filter(isLight).map(ser).filter(Boolean);localStorage.setItem("p3-scene",JSON.stringify({v:1,t:Date.now(),fl:floor.visible,list}))}catch(e){}
    if(!ready)return;const hv=roots().filter(o=>!isLight(o));if(!hv.length&&!hadH)return;clearTimeout(svH);svH=setTimeout(saveHeavy,500)}
  /* записи йдуть по черзі, щоб старіший не перезаписав новіший */
  function saveHeavy(){return saving=(saving||Promise.resolve()).then(async()=>{const hv=roots().filter(o=>!isLight(o)),list=[];for(const o of hv){try{const b=await serH(o);if(b)list.push(b)}catch(e){}}const ok=await heavyPut({t:Date.now(),list});hadH=list.length>0;if(!ok&&list.length&&!saveHeavy.w){saveHeavy.w=1;say("На цьому пристрої мало місця: героя й картинки збережи кнопкою «🎒 У рюкзак».","tip",5200)}})}
  document.addEventListener("visibilitychange",()=>{if(document.hidden){saveNow();if(ready&&(hadH||roots().some(o=>!isLight(o)))){clearTimeout(svH);saveHeavy()}}});
  {let n=0;try{const s=JSON.parse(localStorage.getItem("p3-scene")||"null");if(s&&s.list&&s.list.length){s.list.forEach(b=>deser(b));n+=s.list.length}if(s&&s.fl){fl.checked=true;floor.visible=true;grid.visible=false}}catch(e){}me.sel=null;updH();me.wait=true;
    me.restored=(async()=>{try{const v=await heavyGet();if(v&&v.list)for(const b of v.list){try{const q=me.sel;if(await deserH(b)){n++;hadH=true}me.sel=q}catch(e){}}}catch(e){}ready=true;me.wait=false;updH();if(n&&!/vid=barvynka/.test(location.hash))say("Твоя попередня робота на місці. Почати знову — «🧹 Чистий аркуш».","ok",3600);else if(!me.strokes.length&&!/vid=barvynka/.test(location.hash))say("Малюй пальцем у просторі. Спробуй «✍️ Контур → 3D»: обведи форму, і вона стане об'ємною.","tip",5000)})()}
  /* ---------- 3D-герой з Барвинки ---------- */
  if(/vid=barvynka/.test(location.hash)){let got=null;for(let i=0;i<40&&!got;i++){got=await passTake();if(!got)await new Promise(r=>setTimeout(r,300))}
    history.replaceState(null,"",location.pathname+location.search);
    if(got){me.setPl("front");const o=await me.addModel(got.bytes.buffer?got.bytes.buffer.slice(got.bytes.byteOffset,got.bytes.byteOffset+got.bytes.byteLength):got.bytes,got.name||"Мій герой",{hero:true,size:1.1});
      if(o){me.setMode("draw");me.setPl("surf");say("«"+(got.name||"Твій герой")+"» тут! Домалюй йому лінії («🔵 На фігурі»), волосся («🌱 Від фігури») чи постав фігури.","ok",6000);xp("prostir:hero",15)}}
    else say("Героя не знайшлося. Візьми його кнопкою «🎒 З рюкзака».","tip",4000)}
  else if(!me.strokes.length&&!me.wait)say("Малюй пальцем у просторі. Спробуй «✍️ Контур → 3D»: обведи форму, і вона стане об'ємною.","tip",5000);
  window.P3=me;dispatchEvent(new Event("p3:ready"))}

/* ---------- збереження ---------- */
function spaceShot(){const me=sp;if(!me.r||!me.strokes.length)return null;const gv=me.grid.visible,fv=me.floor.visible,hv=me.hg.visible;me.grid.visible=false;me.floor.visible=false;me.hg.visible=false;me.ug.visible=false;me.r.render(me.sc,me.cam);
  const src=me.r.domElement,c=mk(src.width,src.height);c.getContext("2d").drawImage(src,0,0);me.grid.visible=gv;me.floor.visible=fv;me.hg.visible=hv;me.ug.visible=true;
  const d=c.getContext("2d").getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;x0=Math.max(0,x0-10);y0=Math.max(0,y0-10);x1=Math.min(c.width-1,x1+10);y1=Math.min(c.height-1,y1+10);const t=mk(x1-x0+1,y1-y0+1);t.getContext("2d").drawImage(c,x0,y0,t.width,t.height,0,0,t.width,t.height);return t}
function spaceBg(){const me=sp,gv=me.grid.visible,hv=me.hg.visible;me.grid.visible=false;me.hg.visible=false;me.ug.visible=false;me.r.render(me.sc,me.cam);const src=me.r.domElement,c=mk(src.width,src.height),x=c.getContext("2d"),gr=x.createRadialGradient(c.width/2,c.height/2,0,c.width/2,c.height/2,Math.max(c.width,c.height)*.7);gr.addColorStop(0,"#2c2f5a");gr.addColorStop(1,"#15172b");x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0);me.grid.visible=gv;me.hg.visible=hv;me.ug.visible=true;return c}
function whatNext(text,items){if(!window.SKR||!SKR.next)return;SKR.next({env:"prostir",text,items,force:1})}
/* усі сітки сцени у системі малюнка; картинки (площини з фото) у 3D-файл не йдуть */
function meshParts(){const me=sp,parts=[];let skipped=0;me.g.updateMatrixWorld(true);const inv=me.g.matrixWorld.clone().invert();
  me.strokes.forEach(s=>{if(s.userData.img){skipped++;return}s.traverse(o=>{if(!o.isMesh)return;let q=o;while(q&&!me.strokes.includes(q)){if(!q.visible)return;q=q.parent}if(q!==s)return;const m=Array.isArray(o.material)?o.material[0]:o.material;
    parts.push({o,mt:m&&m.userData.mt||"",vc:!!(m&&m.vertexColors&&o.geometry.attributes.color),mw:o.matrixWorld.clone().premultiply(inv),col:"#"+(m&&m.color?m.color.getHexString():"ffffff"),map:m&&m.map?m.map:null})})});return{parts,skipped}}
async function spaceGLB(){const me=sp;if(!me.strokes.length){say("Спершу намалюй щось у просторі.","tip");return}const{parts,skipped}=meshParts();
  if(!parts.length){say("Картинки з комп'ютера в GLB не переносяться. Збережи PNG або поклади малюнок у рюкзак.","tip",4000);return}
  /* кольорові деталі — смужка кольорів; текстура героя — поруч у тому самому атласі */
  const cols=[...new Set(parts.filter(p=>!p.map).map(x=>x.col))],maps=[...new Set(parts.filter(p=>p.map).map(p=>p.map))];
  const MS=512,aw=Math.max(16*cols.length,MS*maps.length,16),ah=maps.length?MS+16:16,tc=mk(aw,ah),x=tc.getContext("2d");cols.forEach((c,i)=>{x.fillStyle=c;x.fillRect(i*16,0,16,16)});
  maps.forEach((t,i)=>{const im=t.image;if(im)x.drawImage(im,i*MS,16,MS,MS)});
  const P=[],U=[],I=[],K=[],v=new me.T.Vector3(),any=parts.some(p=>p.vc),grp=[],LK={clay:{name:"Глина",rough:1},gloss:{name:"Глянець",rough:.1},metal:{name:"Метал",rough:.22,metal:.95},glass:{name:"Скло",rough:.05,alpha:.45},neon:{name:"Неон",rough:.5,glow:[.45,.45,.45]}};
  parts.sort((a,b)=>a.mt<b.mt?-1:a.mt>b.mt?1:0);
  parts.forEach(pp=>{if(!grp.length||grp[grp.length-1].mt!==pp.mt)grp.push(Object.assign({mt:pp.mt,start:I.length,count:0},LK[pp.mt]||{}));const geo=pp.o.geometry,pos=geo.attributes.position,uv=geo.attributes.uv,cl=pp.vc?geo.attributes.color:null,base=P.length/3,mi=pp.map?maps.indexOf(pp.map):-1,u0=(cols.indexOf(pp.col)*16+8)/aw;
    for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(pp.mw);P.push(v.x,v.y,v.z);if(any)cl?K.push(cl.getX(i),cl.getY(i),cl.getZ(i)):K.push(1,1,1);if(mi>=0&&uv){const a=uv.getX(i),b=uv.getY(i);U.push((mi*MS+Math.min(1,Math.max(0,a))*MS)/aw,(16+Math.min(1,Math.max(0,b))*MS)/ah)}else U.push(u0,8/ah)}
    if(geo.index){const ix=geo.index.array;for(let i=0;i<ix.length;i++)I.push(ix[i]+base)}else for(let i=0;i<pos.count;i++)I.push(base+i);const q=grp[grp.length-1];q.count=I.length-q.start});
  const png=new Uint8Array(await (await toBlob(tc)).arrayBuffer()),bytes=C.glb({pos:new Float32Array(P),uv:new Float32Array(U),idx:new Uint32Array(I),col:any?new Float32Array(K):null,parts:grp},png,"Мій простір");
  download(new Blob([bytes],{type:"model/gltf-binary"}),"prostir-3d-"+Date.now()+".glb");EV("glb");say(skipped?"Модель збережено. Картинки з комп'ютера в GLB не потрапили, їх видно лише в PNG.":"Модель збережено. Її можна відкрити в 3D-середовищах і Blender.","ok",3500);
  whatNext("3D-модель збережено. Її можна поставити в гру чи мультик:",["film","game","box"])}
/* STL для 3D-принтера: Z угору, розмір у міліметрах (найбільший бік ≈ 80 мм) */
function spaceSTL(){const me=sp;if(!me.strokes.length){say("Спершу намалюй щось у просторі.","tip");return}const{parts}=meshParts();if(!parts.length){say("Картинки не друкуються на 3D-принтері. Зроби об'єм із контуру чи фігур.","tip",3500);return}
  const tris=[],v=new me.T.Vector3();let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
  parts.forEach(pp=>{const geo=pp.o.geometry,pos=geo.attributes.position,ix=geo.index?geo.index.array:null,n=ix?ix.length:pos.count,q=[];
    for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(pp.mw);const p=[v.x,-v.z,v.y];q.push(p);for(let k=0;k<3;k++){if(p[k]<mn[k])mn[k]=p[k];if(p[k]>mx[k])mx[k]=p[k]}}
    for(let i=0;i+2<n;i+=3)tris.push([q[ix?ix[i]:i],q[ix?ix[i+1]:i+1],q[ix?ix[i+2]:i+2]])});
  const k=80/Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2],1e-6),buf=new ArrayBuffer(84+tris.length*50),dv=new DataView(buf);const hd="urokinfo Prostir 3D";for(let i=0;i<hd.length;i++)dv.setUint8(i,hd.charCodeAt(i));dv.setUint32(80,tris.length,true);
  let o=84;const S=p=>[(p[0]-mn[0])*k,(p[1]-mn[1])*k,(p[2]-mn[2])*k];tris.forEach(t=>{const a=S(t[0]),b=S(t[1]),c=S(t[2]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],nn=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...nn)||1;
    [nn[0]/l,nn[1]/l,nn[2]/l,...a,...b,...c].forEach(f=>{dv.setFloat32(o,f,true);o+=4});dv.setUint16(o,0,true);o+=2});
  download(new Blob([buf],{type:"model/stl"}),"prostir-3d-"+Date.now()+".stl");EV("stl");if(sp.cnt)sp.cnt("stl");xp("prostir:stl",10);say("STL збережено (до 8 см). Його відкриває програма 3D-принтера. Тонкі лінії краще робити товщими.","ok",4200)}
function spaceSkr(){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}const t=spaceShot();if(!t){say("Спершу намалюй щось у просторі.","tip");return}
  SKR.putDialog({img:t,imgs:{bg:spaceBg()},name:"Мій 3D-малюнок",from:"prostir",kinds:["hero","item","bg"],kind:"hero",clean:false,look:(q=>q.length===1&&q[0].userData.look)(sp.strokes)||undefined}).then(id=>{if(id){EV("skr");xp("prostir:skr",10);whatNext("Твоя 3D-робота в рюкзаку. Куди її візьмемо?",["film","game","pilot"])}})}
function fromSkr(){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}SKR.pick({kinds:["hero","item","bg"],title:"🎒 Взяти в Простір 3D"}).then(placeRec)}
async function placeRec(r0){if(!r0||!sp.r)return;
  const u=URL.createObjectURL(r0.blob),name=r0.name||"Робота";
  if(r0.kind==="bg"){await sp.addImage(u,name);setTimeout(()=>URL.revokeObjectURL(u),4000);return}
  openDlg('<h3 id="dlgH">🎒 '+esc(name)+'</h3><p>Як поставити цю роботу в простір?</p><div class="pick one"><button class="b main" data-how="live">🕺 Живим героєм<br><small>рухає руками й ногами, кліпає</small></button><button class="b" data-how="hero">🧸 Об\'ємним героєм<br><small>щоб ліпити й різати</small></button><button class="b" data-how="flat">🖼️ Пласкою картинкою<br><small>щоб обвести контур</small></button></div><div class="acts"><button class="b" data-x>Скасувати</button></div>');
  $("#dlgBox").onclick=async e=>{const b=e.target.closest("[data-how]");if(!b)return;const how=b.dataset.how;closeDlg();
    if(how==="flat"){await sp.addImage(u,name);setTimeout(()=>URL.revokeObjectURL(u),4000);return}
    const im=new Image();im.onload=async()=>{if(how==="live"){say("Оживляю героя…","tip",9000);let L=null;try{const full=r0.look||!window.SKR||!r0.id?r0:await SKR.get(r0.id);L=full&&full.look||(await import(BASE+"/atelie/obraz.js")).drawnLook(im)}catch(e){}sp.setPl("front");const o=L&&await sp.addLook(L,name);if(o){URL.revokeObjectURL(u);sp.setMode("move");sp.select(o);try{sp.r.domElement.parentNode.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}say("«"+name+"» ожив! Кнопка «🕺 Рухи» вчить його махати, танцювати й говорити.","ok",5200);xp("prostir:hero",15);return}say("Оживити цей малюнок не вийшло, тому герой стоїть нерухомо.","tip",4200)}
      const c=mk(im.naturalWidth,im.naturalHeight);c.getContext("2d").drawImage(im,0,0);URL.revokeObjectURL(u);sp.setPl("front");const o=await sp.addHero(c,name);if(o){sp.setPl("surf");say("«"+name+"» тепер об'ємний! Домалюй лінії «🔵 На фігурі» чи «🌱 Від фігури».","ok",4200);xp("prostir:hero",15)}};im.src=u}}
$("#bGlb").onclick=()=>spaceGLB();$("#bStl").onclick=()=>spaceSTL();$("#bToSkr").onclick=()=>spaceSkr();$("#bFromSkr").onclick=()=>fromSkr();
$("#bPng").onclick=()=>{const t=spaceShot();if(!t){say("Спершу намалюй щось у просторі.","tip");return}t.toBlob(bl=>download(bl,"prostir-"+Date.now()+".png"));EV("png");whatNext("Картинку збережено. Поклади героя в рюкзак, і він оживе в мультику чи грі.",["film","game","box"])};
$("#bSkr").onclick=()=>{if(!window.SKR){say("Рюкзак ще завантажується.","tip");return}SKR.menu({env:"prostir",title:"Простір 3D",put:()=>spaceShot(),putKinds:["hero","item","bg"],putName:"Мій 3D-малюнок",take:{kinds:["hero","item","bg"],title:"🎒 Взяти в Простір 3D",fn:r=>setTimeout(()=>placeRec(r),60)}})};
/* ---------- шапка: звук, тема, довідка ---------- */
const snd=()=>{$("#bSnd").textContent=SET.snd?"🔊":"🔈";$("#bSnd").setAttribute("aria-pressed",SET.snd)};snd();$("#bSnd").onclick=()=>{SET.snd=!SET.snd;saveSet();snd()};
const thm=()=>{if(SET.theme)document.documentElement.dataset.theme=SET.theme;else delete document.documentElement.dataset.theme};thm();
$("#bTheme").onclick=()=>{const dark=SET.theme?SET.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;SET.theme=dark?"light":"dark";saveSet();thm()};
$("#bHelp").onclick=()=>openDlg('<h3 id="dlgH">❔ Як працює Простір 3D</h3><ul>'+
  '<li><b>✏️ Лінія</b>: веди пальцем, і лінія ляже на фіолетову сітку. «Де малювати» міняє сітку: перед, підлога чи бік. «Ближче · далі» посуває її.</li>'+
  '<li><b>✍️ Контур → 3D</b>: обведи замкнену форму, і вона стане об\'ємною. Повзунки міняють висоту, закрутку, ширину верху й «пузо». Є готові контури: коло, зірка, серце, шестикутник, квадрат.</li>'+
  '<li><b>🧱 Фігура</b>: куля, кубик, конус, циліндр, бублик. <b>🔵 На фігурі</b> ставить нову деталь прямо на поверхню, <b>🌱 Від фігури</b> вирощує з неї лінію, як волосся.</li>'+
  '<li><b>✋ Вибрати</b>: торкнись деталі, щоб посунути її. Кольорові крапки на гранях витягують її вшир, угору й углиб. Порожнє місце крутить сцену.</li>'+
  '<li><b>Панель біля фігури</b>: 📑 копія, 🔄 поворот, 🧲 рівно, ✨ матеріал. 🕳️ «Отвір» вирізає цією фігурою все, у що вона заходить. 🫧 «Зліпити» зрощує фігури, що торкаються. 🤏 «Ліпити» тягне, вдавлює й гладить, як глину.</li>'+
  '<li><b>Два пальці</b>: зведи чи розведи, щоб віддалити або наблизити, поведи разом, щоб покрутити. На комп\'ютері те саме роблять колесо й права кнопка миші.</li>'+
  '<li><b>🎒 З рюкзака</b>: героя з Барвинки чи іншого середовища можна «надути» в 3D і домалювати. З Барвинки є кнопка «🧊 Допрацювати в Просторі 3D».</li>'+
  '<li><b>Зберегти</b>: у рюкзак (для МультСтудії й ГраМайстерні), GLB (3D-світи, Blender), STL (3D-принтер), PNG.</li></ul><p class="note">Робота сама зберігається на цьому пристрої й чекає наступного разу.</p><div class="acts"><button class="b main" data-x>Зрозуміло</button></div>');
start().catch(e=>{console.error(e);say("Щось пішло не так. Онови сторінку.","tip",5000)});
})();
