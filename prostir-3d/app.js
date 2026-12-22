/* Простір 3D — окреме середовище: об'ємні лінії, фігури, «Контур → 3D» (висота, закрутка, звуження, пузо),
   3D-герой з Барвинки (через рюкзак і передачу GLB), GLB / STL / PNG, автозбереження на пристрої.
   Рушій three — спільний файл сайту (/site/vendor/three.module.min.js), без збірки. window.P3 — для тестів. */
(function(){
"use strict";
const C=window.BVCore,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const toBlob=(c,t,q)=>new Promise(r=>c.toBlob(r,t||"image/png",q));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const BASE=(location.pathname.match(/^\/Exzeek\/infohab\/[0-9a-f]{40}/)||[""])[0];
const SET=Object.assign({snd:true,theme:""},(()=>{try{return JSON.parse(localStorage.getItem("p3-set")||"{}")}catch(e){return{}}})());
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

/* ---------- 3D-герой з картинки (як «🧸 3D-герой» у Барвинці): малюнок «надувається» ---------- */
function heroInflate(t){const M=220,k=Math.min(1,M/Math.max(t.width,t.height)),w=Math.max(8,Math.round(t.width*k)),h=Math.max(8,Math.round(t.height*k)),c=mk(w,h),x=c.getContext("2d",{willReadFrequently:true});
  x.drawImage(t,0,0,w,h);const d=x.getImageData(0,0,w,h).data,m=new Uint8Array(w*h);let n=0;for(let i=0;i<m.length;i++){m[i]=d[i*4+3]>127?255:0;if(m[i])n++}if(n<30)return null;return C.inflate(m,w,h,{k:.7})}
function bleedTex(t){const W0=t.width,H0=t.height,b=mk(W0,H0),x=b.getContext("2d",{willReadFrequently:true}),n=Math.max(4,Math.ceil(Math.max(W0,H0)/220*2)+2);x.drawImage(t,0,0);x.globalCompositeOperation="destination-over";
  for(let r=1;r<=n;r++)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]])x.drawImage(t,dx*r,dy*r);
  const im=x.getImageData(0,0,W0,H0),dd=im.data;for(let i=3;i<dd.length;i+=4)if(dd[i])dd[i]=255;x.putImageData(im,0,0);return b}
/* біле тло навколо малюнка → прозоре (якщо в рюкзаку лежить герой із фоном) */
function clearWhite(c){const w=c.width,h=c.height,x=c.getContext("2d",{willReadFrequently:true}),im=x.getImageData(0,0,w,h),d=im.data;let tr=0;for(let i=3;i<d.length;i+=4)if(d[i]<16)tr++;if(tr>w*h*.05)return c;
  const seen=new Uint8Array(w*h),st=[];const white=p=>{const i=p*4;return d[i+3]<16||(d[i]>232&&d[i+1]>232&&d[i+2]>232)};for(let i=0;i<w;i++)st.push(i,(h-1)*w+i);for(let j=0;j<h;j++)st.push(j*w,j*w+w-1);
  while(st.length){const p=st.pop();if(seen[p])continue;seen[p]=1;if(!white(p))continue;d[p*4+3]=0;const px=p%w;if(px>0)st.push(p-1);if(px<w-1)st.push(p+1);if(p>=w)st.push(p-w);if(p<w*(h-1))st.push(p+w)}x.putImageData(im,0,0);return c}

/* ---------- передача героя з Барвинки: GLB лежить в IndexedDB «urokinfo-prostir» ---------- */
function passTake(){return new Promise(res=>{if(!window.indexedDB){res(null);return}const r=indexedDB.open("urokinfo-prostir",1);r.onupgradeneeded=()=>r.result.createObjectStore("pass");
  r.onerror=()=>res(null);r.onsuccess=()=>{try{const tx=r.result.transaction("pass","readwrite"),s=tx.objectStore("pass"),g=s.get("in");let v=null;g.onsuccess=()=>{v=g.result||null;if(v)s.delete("in")};tx.oncomplete=()=>res(v&&Date.now()-(v.t||0)<10*60*1000?v:null);tx.onerror=()=>res(null)}catch(e){res(null)}}})}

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
  const mat=col=>new T.MeshStandardMaterial({color:col,roughness:.45,metalness:.05});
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
  const addO=o=>{(o.userData.host||g).add(o);o.traverse(x=>{if((x===o||x.userData.ss)&&!me.strokes.includes(x))me.strokes.push(x)});o.userData.ss=1},delO=o=>{if(o.parent)o.parent.remove(o);me.strokes=me.strokes.filter(x=>!isIn(x,o));if(me.sel&&isIn(me.sel,o))me.sel=null};
  const own=(m,o)=>{while(m&&!me.strokes.includes(m))m=m.parent;return m===o};const mats=o=>{const s=new Set();o.traverse(m=>{if(m.isMesh&&own(m,o)&&m.material&&!m.material.map)(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>x.color&&!x.map&&s.add(x))});return[...s]};
  const reform=(o,f)=>{const m=o.children[0];m.geometry.dispose();m.geometry=loftGeo(T,o.userData.P,f);o.userData.f=Object.assign({},f)};
  const rec=a=>{me.hist.push(a);if(me.hist.length>200)me.hist.shift();me.fut=[];updH();saveSoon()};
  const run=(a,back)=>{if(a.t==="add")back?delO(a.o):addO(a.o);else if(a.t==="del")back?addO(a.o):delO(a.o);
    else if(a.t==="clear")(back?a.list.slice().reverse():a.list).forEach(o=>back?addO(o):delO(o));else if(a.t==="move")a.o.position.copy(back?a.a:a.b);else if(a.t==="scale")a.o.scale.setScalar(back?a.a:a.b);
    else if(a.t==="form")reform(a.o,back?a.a:a.b);else if(a.t==="paint"){a.prev.forEach(([m,h])=>back?m.color.setHex(h):m.color.set(a.nc));a.o.userData.col=back?a.pc:a.nc}};
  me.undo=()=>{const a=me.hist.pop();if(!a){say("Більше немає що скасовувати.","tip",1600);return}run(a,true);me.fut.push(a);sfx("undo");updH();saveSoon()};
  me.redo=()=>{const a=me.fut.pop();if(!a)return;run(a,false);me.hist.push(a);updH();saveSoon()};
  me.clear=btn=>{if(!me.strokes.length){say("Аркуш і так чистий.","tip",1600);return}
    if(btn&&!btn.dataset.sure){btn.dataset.sure="1";const t0=btn.textContent;btn.textContent="Стерти все? Натисни ще раз";btn.classList.add("warn");clearTimeout(btn._t);btn._t=setTimeout(()=>{delete btn.dataset.sure;btn.textContent=t0;btn.classList.remove("warn")},3500);return}
    if(btn){clearTimeout(btn._t);delete btn.dataset.sure;btn.textContent="🧹 Чистий аркуш";btn.classList.remove("warn")}
    const list=me.strokes.filter(o=>!o.userData.host);list.forEach(delO);rec({t:"clear",list});me.tr={rx:0,ry:0};say("Аркуш чистий. Передумав? Натисни «↶».","ok",2600)};
  let nAdd=0;const added=o=>{rec({t:"add",o});me.select(o);sfx("pop");nAdd++;if(nAdd===3)xp("prostir:start",15);if(o.userData.solid&&!added.s){added.s=1;xp("prostir:solid",15)}};
  /* свої файли: картинка стає площиною, GLB — моделлю */
  const fit=(o,size)=>{const b=new T.Box3().setFromObject(o),s=new T.Vector3(),c=new T.Vector3();b.getSize(s);o.scale.multiplyScalar(size/Math.max(s.x,s.y,s.z,1e-6));new T.Box3().setFromObject(o).getCenter(c);o.position.sub(c)};
  const place=o=>{const k=planeOf(),N=NRM[k];o.position.set(N[0]*me.off,N[1]*me.off,N[2]*me.off);if(k==="floor")o.rotation.x=-Math.PI/2;else if(k==="wall")o.rotation.y=Math.PI/2};
  me.addImage=(src,name)=>new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1024/Math.max(im.width,im.height)),c=mk(im.width*k,im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const a=c.width/c.height,w=a>=1?1:a,h=a>=1?1/a:1;
      const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.04,side:T.DoubleSide}));const grp=new T.Group();grp.add(m);grp.userData={img:1,col:"#ffffff",name:name||"Картинка"};place(grp);addO(grp);added(grp);res(true)};
    im.onerror=()=>{say("Цю картинку не вдалося відкрити. Спробуй PNG чи JPG.","tip");res(false)};im.src=src});
  me.addModel=async(buf,name,opt)=>{try{const L=await loadGLTF(),gl=await new Promise((ok,no)=>new L.GLTFLoader().parse(buf,"",ok,no));const o=gl.scene||gl.scenes[0];fit(o,(opt&&opt.size)||1);
      const grp=new T.Group();grp.add(o);grp.userData={model:1,col:"#ffffff",name:name||"Модель",hero:!!(opt&&opt.hero)};place(grp);grp.rotation.set(0,0,0);addO(grp);added(grp);return grp}
    catch(e){say("Цю 3D-модель не вдалося відкрити. Потрібен файл .glb.","tip");return null}};
  /* картинка героя → об'ємний герой (як «🧸 3D-герой» у Барвинці) */
  me.addHero=async(canvas,name)=>{const t=clearWhite(canvas),m=heroInflate(t);if(!m){say("Не вийшло зробити 3D: на картинці замало малюнка.","tip");return null}
    const tb=bleedTex(t),geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(m.pos,3));geo.setAttribute("uv",new T.BufferAttribute(m.uv,2));geo.setIndex(new T.BufferAttribute(m.idx,1));geo.computeVertexNormals();
    const tex=new T.CanvasTexture(tb);tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({map:tex,roughness:.55,metalness:0,alphaTest:.1,side:T.DoubleSide}));
    const inner=new T.Group();inner.add(mesh);fit(inner,1.1);const grp=new T.Group();grp.add(inner);grp.userData={model:1,hero:1,col:"#ffffff",name:name||"Мій герой",heroSrc:m,heroTex:tb};place(grp);grp.rotation.set(0,0,0);addO(grp);added(grp);return grp};
  /* ---------- малювання пальцем ---------- */
  box.addEventListener("pointerdown",e=>{box.setPointerCapture(e.pointerId);me.tr=null;
    if(me.mode==="paint"||me.mode==="erase"){const o=pick(e);if(!o){say(me.mode==="paint"?"Торкнись деталі, яку хочеш перефарбувати.":"Торкнись деталі, яку хочеш прибрати.","tip");return}
      if(me.mode==="paint"){const ms=mats(o);if(!ms.length){say("Картинку чи героя з малюнка фарба не перефарбовує. Домалюй на ньому лінії.","tip");return}rec({t:"paint",o,prev:ms.map(m=>[m,m.color.getHex()]),pc:o.userData.col,nc:me.col});ms.forEach(m=>m.color.set(me.col));o.userData.col=me.col;sfx("pop")}
      else{delO(o);rec({t:"del",o});sfx("undo")}return}
    if(me.mode==="move"){ray.setFromCamera(ndc(e),cam);g.updateMatrixWorld(true);const o=pick(e);if(!o){me.select(null);drag=[e.clientX,e.clientY];me.drag=true;return}me.select(o);const w=o.getWorldPosition(new T.Vector3()),P=new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new T.Vector3()).negate(),w),v=new T.Vector3();if(!ray.ray.intersectPlane(P,v))return;mv={o,P,w0:o.parent.worldToLocal(v.clone()),a:o.position.clone()};me.drag=true;return}
    if(me.mode==="shape"){const p=toP(e,shSize(me.th)*.9);if(!p){if(me.pl==="surf"||me.pl==="grow")say("Торкнись фігури: нова стане прямо на неї.","tip");return}const s=shape(me.sh,me.col,me.th,[p.x,p.y,p.z],$("#spMir").checked);addO(s);added(s);return}
    if(me.mode==="solid"&&me.out!=="free"){const p=toP(e);if(!p)return;const k=planeOf(),c=to2(p,k),R=Math.max(.12,shSize(me.th)*2.4),P=outline(me.out,R).map(q=>[q[0]+c[0],q[1]+c[1]]);const s=makeSolid(P,k);addO(s);added(s);say("Готово! Повзунками нижче зміни висоту, закрутку й форму.","ok",2600);return}
    me.host=null;me.gp=null;const p=toP(e);if(!p){if(me.mode==="draw"&&me.pl==="grow"){say("Почни лінію прямо на фігурі й веди її в повітря.","tip");return}if(me.mode==="draw"&&me.pl!=="surf"){drag=[e.clientX,e.clientY];me.drag=true;return}pts=[];me.drag=true;return}pts=[p];me.drag=true});
  box.addEventListener("pointermove",e=>{if(mv){ray.setFromCamera(ndc(e),cam);const v=new T.Vector3();if(ray.ray.intersectPlane(mv.P,v)){const l=mv.o.parent.worldToLocal(v);mv.o.position.copy(mv.a).add(l.sub(mv.w0))}return}
    if(drag){me.ry+=(e.clientX-drag[0])*.01;me.rx=Math.max(-1.55,Math.min(1.55,me.rx+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];return}
    if(!pts)return;const p=toP(e);if(!p||pts.length&&p.distanceTo(pts[pts.length-1])<.012)return;pts.push(p);
    if(pts.length>=2){if(live){if(live.parent)live.parent.remove(live);live.traverse(o=>o.geometry&&o.geometry.dispose())}
      if(me.mode==="solid"){live=build(pts.concat([pts[0]]),me.col,Math.max(.008,me.th*.5),false);g.add(live);return}
      const gr=me.pl==="grow"&&me.host;live=build(gr?pts.map(q=>me.host.worldToLocal(g.localToWorld(q.clone()))):pts,me.col,me.th,!gr&&$("#spMir").checked);if(gr)live.userData.host=me.host;(gr?me.host:g).add(live)}});
  const up=()=>{drag=null;me.drag=false;if(mv){if(!mv.o.position.equals(mv.a)){rec({t:"move",o:mv.o,a:mv.a,b:mv.o.position.clone()});sfx("pop")}mv=null;return}me.gp=null;
    if(me.mode==="solid"){if(live){if(live.parent)live.parent.remove(live);live.traverse(o=>o.geometry&&o.geometry.dispose())}const k=planeOf();let P=pts&&pts.length>5?cleanOutline(resample(pts.map(p=>to2(p,k)),64)):null;
      if(P&&Math.abs(area(P))<.004)P=null;if(P){const s=makeSolid(P,k);addO(s);added(s);say("Контур став об'ємним! Зміни висоту, закрутку й форму повзунками.","ok",3000)}else if(pts)say("Обведи більший замкнений контур: кінець лінії з'єднається з початком.","tip",3000);pts=null;live=null;return}
    if(pts&&live){addO(live);added(live)}else if(pts&&pts.length===1){const s=build([pts[0],pts[0].clone().add(new T.Vector3(.001,0,0))],me.col,me.th,$("#spMir").checked);addO(s);added(s)}else if(pts&&!pts.length)say(me.strokes.length?"Проведи лінію прямо по фігурі: вона ляже на поверхню.":"Спершу постав фігуру або обери «Де малювати» → «Перед».","tip");pts=null;live=null};
  box.addEventListener("pointerup",up);box.addEventListener("pointercancel",up);
  box.addEventListener("wheel",e=>{e.preventDefault();cam.position.z=Math.max(1,Math.min(7,cam.position.z*(e.deltaY>0?1.08:.93)))},{passive:false});
  /* ---------- панель ---------- */
  const fl=$("#spFl");fl.onchange=()=>{floor.visible=fl.checked;grid.visible=!fl.checked;saveSoon()};$("#spGrid").onchange=()=>helper();
  const off=$("#spOff");off.oninput=()=>{me.off=+off.value;helper()};const thS=$("#spTh");thS.oninput=()=>{me.th=+thS.value};
  const szS=$("#spSz");let sz0=null;
  const F={h:$("#fH"),tw:$("#fTw"),tp:$("#fTp"),bu:$("#fBu")};let f0=null;
  function selUI(){const o=me.sel&&me.strokes.includes(me.sel)&&isIn(me.sel,g)?me.sel:null;const sz=o&&!o.userData.arr&&!o.userData.solid;$("#szL").hidden=!sz;
    if(sz&&document.activeElement!==szS)szS.value=o.scale.x;if(sz)$("#szN").textContent="⤢ Розмір: "+(o.userData.shape?{sphere:"куля",box:"кубик",cone:"конус",cyl:"циліндр",torus:"бублик"}[o.userData.shape]||"фігура":o.userData.img?"картинка":o.userData.hero?"герой":"модель");
    const so=o&&o.userData.solid?o:null;$("#formBox").hidden=!so;if(so){const f=so.userData.f;for(const k in F)if(document.activeElement!==F[k])F[k].value=f[k]}
    $("#solidHint").textContent=me.out==="free"?"Намалюй замкнений контур на сітці, і він стане об'ємним. Або постав готовий:":"Торкнись сітки, і там з'явиться об'ємна фігура:"}
  me.select=o=>{me.sel=o;selUI()};
  szS.oninput=()=>{const o=me.sel;if(!o)return;if(sz0===null)sz0=o.scale.x;o.scale.setScalar(+szS.value)};szS.onchange=()=>{const o=me.sel;if(o&&sz0!==null&&sz0!==o.scale.x)rec({t:"scale",o,a:sz0,b:o.scale.x});sz0=null};
  Object.entries(F).forEach(([k,el])=>{el.oninput=()=>{const o=me.sel;if(!o||!o.userData.solid)return;if(!f0)f0=Object.assign({},o.userData.f);const f=Object.assign({},o.userData.f,{[k]:+el.value});reform(o,f)};
    el.onchange=()=>{const o=me.sel;if(o&&f0){rec({t:"form",o,a:f0,b:Object.assign({},o.userData.f)});if(k==="tw"&&Math.abs(+el.value)>=90)xp("prostir:twist",10)}f0=null}});
  $("#fReset").onclick=()=>{const o=me.sel;if(!o||!o.userData.solid)return;const a=Object.assign({},o.userData.f),b=Object.assign({},a,{tw:0,tp:1,bu:0});reform(o,b);rec({t:"form",o,a,b});selUI()};
  const sRX=$("#spRX"),sRY=$("#spRY"),D=Math.PI/180;
  sRX.oninput=()=>{me.tr=null;me.rx=+sRX.value*D;$("#spRot").checked=false};sRY.oninput=()=>{me.tr=null;me.ry=+sRY.value*D;$("#spRot").checked=false};
  const wrapDeg=v=>{v=(v/D)%360;if(v>180)v-=360;if(v<-180)v+=360;return Math.round(v)};
  const syncTurn=()=>{const a=document.activeElement;if(a!==sRX){const v=wrapDeg(me.rx);if(+sRX.value!==v)sRX.value=v}if(a!==sRY){const v=wrapDeg(me.ry);if(+sRY.value!==v)sRY.value=v}};
  me.setPl=k=>{me.pl=k;me.off=0;off.value="0";$$("[data-pl]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.pl===k));helper();
    if(k==="grow")say("Почни лінію на фігурі й веди в повітря: вона виросте з фігури й рухатиметься разом із нею.","tip",3200);else if(k==="surf")say("Тепер лінії й фігури ляжуть прямо на поверхню.","tip",2200);else look();chips()};
  me.setMode=m=>{me.mode=m;$$("[data-sm]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.sm===m));$("#spSh").hidden=m!=="shape";$("#solidBox").hidden=m!=="solid";$("#plW").hidden=!(m==="draw"||m==="shape"||m==="solid");
    $$("[data-pl=surf],[data-pl=grow]").forEach(b=>b.hidden=m==="solid");if(m==="solid"&&!NRM[me.pl]){me.setPl("front")}helper();box.style.cursor=m==="move"?"grab":m==="paint"||m==="erase"?"pointer":"crosshair";
    if(m==="solid")say(me.out==="free"?"Обведи пальцем замкнений контур на сітці, як у Doodle3D: він стане об'ємним.":"Торкнись сітки, і там з'явиться об'ємна фігура.","tip",3400);if(m==="move")say("Торкнись деталі, щоб вибрати й посунути її. Порожнє місце крутить сцену.","tip",3000);selUI();chips()};
  function chips(){const M={draw:"✏️ Лінія",solid:"✍️ Контур → 3D",shape:"🧱 Фігура",paint:"🪣 Фарба",erase:"🧽 Гумка",move:"✋ Вибрати"},PL={front:"▯ Перед",floor:"▱ Підлога",wall:"◫ Збоку",surf:"🔵 На фігурі",grow:"🌱 Від фігури"};
    const a=[M[me.mode]];if(me.mode==="draw"||me.mode==="shape"||me.mode==="solid")a.push(PL[me.mode==="solid"?planeOf():me.pl]);a.push("деталей: "+me.strokes.filter(o=>!o.userData.host).length);$("#chips").innerHTML=a.map(t=>"<span>"+esc(t)+"</span>").join("")}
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
  const loop=()=>{if(me.tr){me.rx+=(me.tr.rx-me.rx)*.16;me.ry+=(me.tr.ry-me.ry)*.16;if(Math.abs(me.tr.rx-me.rx)+Math.abs(me.tr.ry-me.ry)<.002){me.rx=me.tr.rx;me.ry=me.tr.ry;me.tr=null}}
    else if(!me.drag&&$("#spRot").checked&&!RM)me.ry+=.008;g.rotation.set(me.rx,me.ry,0);hg.rotation.copy(g.rotation);syncTurn();
    {const w=box.clientWidth,h=box.clientHeight;if(w&&h&&(w!==me.bw||h!==me.bh)){me.bw=w;me.bh=h;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}}r.render(sc,cam);requestAnimationFrame(loop)};requestAnimationFrame(loop);
  me.build=build;me.shape=shape;me.solid=solid;me.makeSolid=makeSolid;me.addO=addO;me.added=added;
  /* ---------- автозбереження: лінії, фігури й об'єми (картинки й моделі — лише у рюкзаку чи файлі) ---------- */
  const ser=o=>{const u=o.userData,b={p:o.position.toArray().map(v=>+v.toFixed(4)),s:+o.scale.x.toFixed(4),col:u.col};
    if(u.arr)Object.assign(b,{t:"l",arr:u.arr.map(p=>p.map(v=>+v.toFixed(4))),th:u.th,mir:u.mir});else if(u.shape)Object.assign(b,{t:"s",sh:u.shape,th:u.th,mir:u.mir,pos:u.pos});else if(u.solid)Object.assign(b,{t:"o",P:u.P,f:u.f,k:u.k});else return null;
    const kids=[];o.children.forEach(c=>{if(c.userData.host===o&&me.strokes.includes(c)){const x=ser(c);if(x)kids.push(x)}});if(kids.length)b.kids=kids;return b};
  const deser=(b,host)=>{let o=null;if(b.t==="l")o=build(b.arr.map(p=>new T.Vector3(...p)),b.col,b.th,b.mir);else if(b.t==="s")o=shape(b.sh,b.col,b.th,b.pos,b.mir);else if(b.t==="o")o=solid(b.P,b.f,b.col,b.k,b.p);if(!o)return null;
    o.position.fromArray(b.p);o.scale.setScalar(b.s||1);if(host)o.userData.host=host;addO(o);(b.kids||[]).forEach(k=>deser(k,o));return o};
  let svT=0;function saveSoon(){clearTimeout(svT);svT=setTimeout(saveNow,600)}
  function saveNow(){try{const list=me.strokes.filter(o=>!o.userData.host&&isIn(o,g)).map(ser).filter(Boolean);localStorage.setItem("p3-scene",JSON.stringify({v:1,t:Date.now(),fl:floor.visible,list}))}catch(e){}}
  try{const s=JSON.parse(localStorage.getItem("p3-scene")||"null");if(s&&s.list&&s.list.length){s.list.forEach(b=>deser(b));if(s.fl){fl.checked=true;floor.visible=true;grid.visible=false}updH();say("Твоя попередня робота на місці. Почати знову — «🧹 Чистий аркуш».","ok",3600)}}catch(e){}
  /* ---------- 3D-герой з Барвинки ---------- */
  if(/vid=barvynka/.test(location.hash)){let got=null;for(let i=0;i<40&&!got;i++){got=await passTake();if(!got)await new Promise(r=>setTimeout(r,300))}
    history.replaceState(null,"",location.pathname+location.search);
    if(got){me.setPl("front");const o=await me.addModel(got.bytes.buffer?got.bytes.buffer.slice(got.bytes.byteOffset,got.bytes.byteOffset+got.bytes.byteLength):got.bytes,got.name||"Мій герой",{hero:true,size:1.1});
      if(o){me.setMode("draw");me.setPl("surf");say("«"+(got.name||"Твій герой")+"» тут! Домалюй йому лінії («🔵 На фігурі»), волосся («🌱 Від фігури») чи постав фігури.","ok",6000);xp("prostir:hero",15)}}
    else say("Героя не знайшлося. Візьми його кнопкою «🎒 З рюкзака».","tip",4000)}
  else if(!me.strokes.length)say("Малюй пальцем у просторі. Спробуй «✍️ Контур → 3D»: обведи форму, і вона стане об'ємною.","tip",5000);
  window.P3=me;dispatchEvent(new Event("p3:ready"))}

/* ---------- збереження ---------- */
function spaceShot(){const me=sp;if(!me.r||!me.strokes.length)return null;const gv=me.grid.visible,fv=me.floor.visible,hv=me.hg.visible;me.grid.visible=false;me.floor.visible=false;me.hg.visible=false;me.r.render(me.sc,me.cam);
  const src=me.r.domElement,c=mk(src.width,src.height);c.getContext("2d").drawImage(src,0,0);me.grid.visible=gv;me.floor.visible=fv;me.hg.visible=hv;
  const d=c.getContext("2d").getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;x0=Math.max(0,x0-10);y0=Math.max(0,y0-10);x1=Math.min(c.width-1,x1+10);y1=Math.min(c.height-1,y1+10);const t=mk(x1-x0+1,y1-y0+1);t.getContext("2d").drawImage(c,x0,y0,t.width,t.height,0,0,t.width,t.height);return t}
function spaceBg(){const me=sp,gv=me.grid.visible,hv=me.hg.visible;me.grid.visible=false;me.hg.visible=false;me.r.render(me.sc,me.cam);const src=me.r.domElement,c=mk(src.width,src.height),x=c.getContext("2d"),gr=x.createRadialGradient(c.width/2,c.height/2,0,c.width/2,c.height/2,Math.max(c.width,c.height)*.7);gr.addColorStop(0,"#2c2f5a");gr.addColorStop(1,"#15172b");x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0);me.grid.visible=gv;me.hg.visible=hv;return c}
function whatNext(text,items){if(!window.SKR||!SKR.next)return;SKR.next({env:"prostir",text,items,force:1})}
/* усі сітки сцени у системі малюнка; картинки (площини з фото) у 3D-файл не йдуть */
function meshParts(){const me=sp,parts=[];let skipped=0;me.g.updateMatrixWorld(true);const inv=me.g.matrixWorld.clone().invert();
  me.strokes.forEach(s=>{if(s.userData.img){skipped++;return}s.traverse(o=>{if(!o.isMesh)return;let q=o;while(q&&!me.strokes.includes(q))q=q.parent;if(q!==s)return;const m=Array.isArray(o.material)?o.material[0]:o.material;
    parts.push({o,mw:o.matrixWorld.clone().premultiply(inv),col:"#"+(m&&m.color?m.color.getHexString():"ffffff"),map:m&&m.map?m.map:null})})});return{parts,skipped}}
async function spaceGLB(){const me=sp;if(!me.strokes.length){say("Спершу намалюй щось у просторі.","tip");return}const{parts,skipped}=meshParts();
  if(!parts.length){say("Картинки з комп'ютера в GLB не переносяться. Збережи PNG або поклади малюнок у рюкзак.","tip",4000);return}
  /* кольорові деталі — смужка кольорів; текстура героя — поруч у тому самому атласі */
  const cols=[...new Set(parts.filter(p=>!p.map).map(x=>x.col))],maps=[...new Set(parts.filter(p=>p.map).map(p=>p.map))];
  const MS=512,aw=Math.max(16*cols.length,MS*maps.length,16),ah=maps.length?MS+16:16,tc=mk(aw,ah),x=tc.getContext("2d");cols.forEach((c,i)=>{x.fillStyle=c;x.fillRect(i*16,0,16,16)});
  maps.forEach((t,i)=>{const im=t.image;if(im)x.drawImage(im,i*MS,16,MS,MS)});
  const P=[],U=[],I=[],v=new me.T.Vector3();
  parts.forEach(pp=>{const geo=pp.o.geometry,pos=geo.attributes.position,uv=geo.attributes.uv,base=P.length/3,mi=pp.map?maps.indexOf(pp.map):-1,u0=(cols.indexOf(pp.col)*16+8)/aw;
    for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(pp.mw);P.push(v.x,v.y,v.z);if(mi>=0&&uv){const a=uv.getX(i),b=uv.getY(i);U.push((mi*MS+Math.min(1,Math.max(0,a))*MS)/aw,(16+Math.min(1,Math.max(0,b))*MS)/ah)}else U.push(u0,8/ah)}
    if(geo.index){const ix=geo.index.array;for(let i=0;i<ix.length;i++)I.push(ix[i]+base)}else for(let i=0;i<pos.count;i++)I.push(base+i)});
  const png=new Uint8Array(await (await toBlob(tc)).arrayBuffer()),bytes=C.glb({pos:new Float32Array(P),uv:new Float32Array(U),idx:new Uint32Array(I)},png,"Мій простір");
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
  download(new Blob([buf],{type:"model/stl"}),"prostir-3d-"+Date.now()+".stl");EV("stl");xp("prostir:stl",10);say("STL збережено (до 8 см). Його відкриває програма 3D-принтера. Тонкі лінії краще робити товщими.","ok",4200)}
function spaceSkr(){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}const t=spaceShot();if(!t){say("Спершу намалюй щось у просторі.","tip");return}
  SKR.putDialog({img:t,imgs:{bg:spaceBg()},name:"Мій 3D-малюнок",from:"prostir",kinds:["hero","item","bg"],kind:"hero",clean:false}).then(id=>{if(id){EV("skr");xp("prostir:skr",10);whatNext("Твоя 3D-робота в рюкзаку. Куди її візьмемо?",["film","game","pilot"])}})}
function fromSkr(){if(!window.SKR){say("Зачекай секунду і спробуй ще раз.","tip");return}SKR.pick({kinds:["hero","item","bg"],title:"🎒 Взяти в Простір 3D"}).then(placeRec)}
async function placeRec(r0){if(!r0||!sp.r)return;
  const u=URL.createObjectURL(r0.blob),name=r0.name||"Робота";
  if(r0.kind==="bg"){await sp.addImage(u,name);setTimeout(()=>URL.revokeObjectURL(u),4000);return}
  openDlg('<h3 id="dlgH">🎒 '+esc(name)+'</h3><p>Як поставити цю роботу в простір?</p><div class="pick"><button class="b main" data-how="hero">🧸 Об\'ємним героєм<br><small>малюнок «надується»</small></button><button class="b" data-how="flat">🖼️ Пласкою картинкою<br><small>щоб обвести контур</small></button></div><div class="acts"><button class="b" data-x>Скасувати</button></div>');
  $("#dlgBox").onclick=async e=>{const b=e.target.closest("[data-how]");if(!b)return;const how=b.dataset.how;closeDlg();
    if(how==="flat"){await sp.addImage(u,name);setTimeout(()=>URL.revokeObjectURL(u),4000);return}
    const im=new Image();im.onload=async()=>{const c=mk(im.naturalWidth,im.naturalHeight);c.getContext("2d").drawImage(im,0,0);URL.revokeObjectURL(u);sp.setPl("front");const o=await sp.addHero(c,name);if(o){sp.setPl("surf");say("«"+name+"» тепер об'ємний! Домалюй лінії «🔵 На фігурі» чи «🌱 Від фігури».","ok",4200);xp("prostir:hero",15)}};im.src=u}}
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
  '<li><b>✋ Вибрати</b>: торкнись деталі, щоб посунути її чи змінити розмір. Порожнє місце крутить сцену. Клавіша Delete прибирає вибране.</li>'+
  '<li><b>🎒 З рюкзака</b>: героя з Барвинки чи іншого середовища можна «надути» в 3D і домалювати. З Барвинки є кнопка «🧊 Допрацювати в Просторі 3D».</li>'+
  '<li><b>Зберегти</b>: у рюкзак (для МультСтудії й ГраМайстерні), GLB (3D-світи, Blender), STL (3D-принтер), PNG.</li></ul><p class="note">Робота сама зберігається на цьому пристрої й чекає наступного разу.</p><div class="acts"><button class="b main" data-x>Зрозуміло</button></div>');
start().catch(e=>{console.error(e);say("Щось пішло не так. Онови сторінку.","tip",5000)});
})();
