/* 🏰 Місто класу: 3D-острів, що росте лише від навчання (three.js, MIT). Дані й правила — у index.html (window.CITY).
   Кожна будівля = розділ підручника: 8 частин, частини відкриваються пройденими темами; проєкт розділу дає «золоту» версію.
   Тут спільний рушій; споруди, герой і вигляд острова кожного класу — у k5.js…k9.js (opt.kit). */
import{T,V,RM,mats,M,G,add,B,C,S,R,winM,GOLD,anim,pic}from"./prym.js";
import{make}from"./dekor.js";
import{isLite,probe,bake,edges,ground,contact,tufts,sky,waves,tex,isles}from"./krasa.js";
import{raion}from"./raion.js";
import{KUT,kutPos,kut}from"./ihry.js";
const ghostM=new T.MeshBasicMaterial({color:0x2f7fe0,transparent:true,opacity:.1,depthWrite:false});
export function start(box,opt){
 const N=opt.colors.length,{BUILD,hero,SL,theme:TH}=opt.kit;let rn;try{rn=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"})}catch(e){return null}
 const lite=isLite(rn),phone=matchMedia("(pointer:coarse)").matches,dusk=opt.dusk||TH.night,dn=(q,a,b)=>q?q[dusk?1:0]:dusk?b:a;let pr=Math.min(devicePixelRatio||1,lite?1:1.75);rn.setPixelRatio(pr);rn.shadowMap.enabled=!lite;rn.shadowMap.type=T.PCFShadowMap;box.prepend(rn.domElement);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(34,1,1,260);sc.background=new T.Color(dn(TH.sky,0xbfe6ff,0x1c2447));
 sc.add(new T.HemisphereLight(dusk?(TH.moon||0x8ea2ff):0xffffff,dusk?(TH.shade||0x2a2f4f):0x9ac28a,dusk?(TH.lum||1.25):1.45));const sun=new T.DirectionalLight(dusk?0xffc9a0:0xfff2d8,dusk?(TH.sun||1.5):3.1);sun.position.set(18,22,12);sun.castShadow=!lite;const SM=phone?1536:2048;sun.shadow.mapSize.set(SM,SM);sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-21,right:21,top:21,bottom:-21,far:70});sun.shadow.bias=-.0006;sc.add(sun);
 const LC0=TH.land||[0x74c15a,0x9a6b43,0x7d5433];winM.emissiveIntensity=dusk?1.1:TH.lit||0;if(TH.sea!==null){const c=dn(TH.sky,0xbfe6ff,0x1c2447),a=new T.Color(c).lerp(new T.Color(dusk?0x0a0f26:0x3f9be6),.72),b=new T.Color(c).lerp(new T.Color(dusk?0x55507e:0xffffff),.35);sky(sc,a,b);if(!lite)isles(sc,LC0);sc.fog=new T.Fog(b,78,150)}const LC=TH.land||[0x74c15a,0x9a6b43,0x7d5433],PC=TH.path||[0xe6cf9f,0xd9be86];
 /* острів */
 const land=new T.Group();sc.add(land);C(land,17.5,17,1.2,LC[0],0,-1.2,0,40);C(land,17,12,3.4,LC[1],0,-4.6,0,22);C(land,12,4,4.5,LC[2],0,-9.1,0,14);
 if(TH.sea!==null){const w=add(land,new T.CircleGeometry(150,48),new T.MeshStandardMaterial({color:dn(TH.sea,0x43b4ee,0x24427c),roughness:lite?.4:.22,normalMap:lite?null:waves()}),0,-6,0);if(!lite){const q=w.material.normalMap;w.material.normalScale.set(.5,.5);anim.push(t=>q.offset.set(t*.012,t*.018))}w.userData.keep=1;w.rotation.x=-Math.PI/2;w.castShadow=false;const f=add(land,new T.RingGeometry(13.6,15.4,40),new T.MeshBasicMaterial({color:TH.foam||0xffffff,transparent:true,opacity:.5}),0,-5.95,0);f.rotation.x=-Math.PI/2;f.castShadow=false;anim.push(t=>f.scale.setScalar(1+Math.sin(t*.8)*.015))}
 {const G0=tex(ground(TH.grass!==0),7),e=new T.CircleGeometry(17.42,56);e.rotateX(-Math.PI/2);const m=add(land,e,new T.MeshStandardMaterial({map:G0,color:new T.Color(LC[0]).multiplyScalar(1.12),roughness:.95}),0,.012,0);m.castShadow=false;m.userData.nog=1}
 const pos=[...Array(N)].map((_,i)=>{const a=(i+.5)*Math.PI*2/N;const q=TH.R||10.8;return V(-Math.sin(a)*q,0,Math.cos(a)*q)}); /* 0 — ліворуч спереду, далі за годинниковою стрілкою */
 const KP=kutPos(N); /* куточки ігор між спорудами: ihry.js */
 /* площа й доріжки */
 C(land,3.4,3.4,.08,PC[0],0,0,0,24);{const L=TH.R||10.8,e=new T.PlaneGeometry(1.35,L-3);e.rotateX(-Math.PI/2);const mt=new T.MeshStandardMaterial({map:tex(ground(0),1),color:new T.Color(PC[1]).multiplyScalar(.98),roughness:.95});mt.map.repeat.set(.6,2.6);pos.forEach(p=>{const m=add(land,e,mt,p.x*.5+p.x/L*1.2,.024,p.z*.5+p.z/L*1.2);m.rotation.y=Math.atan2(p.x,p.z);m.castShadow=false;m.userData.nog=1})}pos.forEach(p=>{const n=8;for(let i=1;i<=n;i++){const k=.3+.36*i/n,s=C(land,.42,.46,.07,PC[i%2],p.x*k*1.08+(i%2?.16:-.16),0,p.z*k*1.08,7);s.castShadow=false}});
 /* середина площі: у кожного класу своя */
 TH.centre(land);
 /* дерева, кущі, хмари */
 const TR=[];let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0,k=0;i<400&&k<46;i++){const a=rnd()*6.283,r=5+rnd()*11.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(pos.some(p=>Math.hypot(p.x-x,p.z-z)<5.4)||pos.some(p=>{const q=p.clone().normalize();return Math.abs(q.x*z-q.z*x)<1.1&&q.x*x+q.z*z>0}))continue;if(TH.R&&r<7&&TH.track)continue;k++;const s=.7+rnd()*.6;const L=KP.some(p=>Math.hypot(p.x-x,p.z-z)<3)?new T.Group():land;/* на місці куточка дерева немає, решта стоїть як стояла */L===land&&TR.push([x,z,2.1*s]);if(TH.tree)TH.tree(L,x,z,s,k,rnd);else if(rnd()<.55){C(L,.12*s,.17*s,.7*s,0x7a4a24,x,0,z,6);const cc=[0x3a9d4a,0x2f8a44,0x55b24f][k%3];for(let j=0;j<3;j++){const c=add(L,G("tr"+j,()=>new T.ConeGeometry(.95-j*.24,.95,7)),M(cc),x,(.95+j*.55)*s,z);c.scale.setScalar(s)}}else{C(L,.13*s,.18*s,.8*s,0x7a4a24,x,0,z,6);const c=S(L,.8,[0x5cb85a,0x7cc65a,0x4aa35a][k%3],x,1.45*s,z);c.scale.setScalar(s);const k2=[0x5cb85a,0x7cc65a,0x4aa35a][(k+1)%3];[[.5,1.2,.25,.55],[-.42,1.25,-.3,.6],[.05,1.95,-.05,.55]].forEach(([a,b,d,e])=>{const q=S(L,.8,k2,x+a*s,b*s,z+d*s);q.scale.setScalar(e*s)})}}
 const FL=TH.dots||[0xffd43b,0xff8787,0xffffff,0xb197fc];for(let i=0;i<40;i++){const a=rnd()*6.283,r=4+rnd()*12.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(TH.grass===0){S(land,.13,FL[i%FL.length],x,.12,z,{},0).castShadow=false;continue}const h=.2+(i%4)*.05,c=FL[i%FL.length],f=(e,k,X,y,Z)=>{const m=add(land,e,M(k),X,y,Z);m.castShadow=false;return m};f(G("fs",()=>new T.CylinderGeometry(.012,.016,1,4)),0x3f9b45,x,h/2,z).scale.y=h;for(let j=0;j<5;j++){const q=j*1.2566+i;f(G("fp",()=>new T.IcosahedronGeometry(.055,0)),c,x+Math.cos(q)*.07,h+.01,z+Math.sin(q)*.07).scale.y=.45}f(G("fc",()=>new T.IcosahedronGeometry(.045,0)),c===0xffd43b?0xe8590c:0xffd43b,x,h+.03,z)}
 const cl=[...Array(TH.sea===null?0:6)].map((_,i)=>{const g=new T.Group();[[0,0,1.1],[1.1,-.1,.8],[-1.1,-.15,.75],[.3,.4,.8]].forEach(([x,y,s])=>{const m=S(g,1,0xffffff,x,y,0,{transparent:true,opacity:dusk?.35:.9},1);m.scale.setScalar(s);m.castShadow=m.receiveShadow=false});g.position.set(-26+i*10.5,7+i%3*2,-24-i%2*6);sc.add(g);return g});anim.push(t=>cl.forEach((g,i)=>g.position.x+=.004+(i%3)*.001),t=>cl.forEach(g=>{if(g.position.x>40)g.position.x=-40}));
 contact(land,TR);
 if(!lite&&TH.grass!==0)tufts(land,phone?170:330,[new T.Color(LC[0]).multiplyScalar(.8),new T.Color(LC[0]).multiplyScalar(1.25),new T.Color(LC[0])],(x,z)=>!KP.some(p=>Math.hypot(p.x-x,p.z-z)<2.6)&&!pos.some(p=>Math.hypot(p.x-x,p.z-z)<5.3||(Math.abs(p.x*z-p.z*x)/(TH.R||10.8)<.95&&p.x*x+p.z*z>0)));
 TH.extra&&TH.extra(land,sc,dusk);
 /* будівлі */
 const BL=opt.colors.map((c,i)=>{const g=new T.Group(),P=BUILD[i](c);g.position.copy(pos[i]);g.scale.setScalar(TH.scale||1.12);g.rotation.y=-pos[i].x*.035;sc.add(g);
  const plot=new T.Group();const e=C(plot,4.7,4.9,.1,TH.plot||0xc9a870,0,-.02,0,22);e.castShadow=false;g.add(plot);
  const sh=contact(g,[[0,0,9.6,.1]]);sh.visible=false;const gh=[],main=M(c).clone();main.userData.own=1;P.forEach(p=>{p.traverse(m=>{if(m.isMesh&&(m.material===M(c)||m.material===M(c,{metalness:.2})))m.material=main});g.add(p)});const hit=new T.Mesh(new T.CylinderGeometry(4.6,4.6,6,10),new T.MeshBasicMaterial({visible:false}));hit.position.y=3;hit.userData.i=i;g.add(hit);
  return{g,P,gh,hit,main,sh,n:0,gold:false}});
 const show=(i,n,gold,ghost=true)=>{const b=BL[i];b.n=n;b.gold=gold;b.sh.visible=n>1;b.P.forEach((p,k)=>{const on=k<8?k<n:gold;p.visible=on;p.position.y=0;p.scale.setScalar(1);b.gh[k].visible=ghost&&!on&&k<8})};
 const tw=[];const tween=(ms,f,done)=>tw.push({s:performance.now(),ms:RM?1:ms,f,done});
 const drop=(i,k)=>new Promise(r=>{const b=BL[i],p=b.P[k];p.visible=true;b.gh[k].visible=false;tween(620,x=>{const e=1-Math.pow(1-x,3),bo=x<1?Math.sin(x*Math.PI)*.12:0;p.position.y=(1-e)*5;p.scale.setScalar(Math.max(.01,.4+.6*e+bo))},()=>{p.position.y=0;p.scale.setScalar(1);puff(b.g.position);r()})});
 const puffs=[...Array(14)].map(()=>{const m=S(sc,.3,0xffffff,0,-50,0,{transparent:true,opacity:.7},0);m.castShadow=false;return m});
 function puff(p){puffs.forEach((m,i)=>{const a=i/14*6.283;tween(600,x=>{m.position.set(p.x+Math.cos(a)*(2.5+x*2.6),.3+x*.8,p.z+Math.sin(a)*(2.5+x*2.6));m.scale.setScalar(1.3*(1-x)+.01)},()=>m.position.y=-50)})}
 /* прапор: одна текстура й одна хвиля на все місто */
 const fC=document.createElement("canvas");fC.width=192;fC.height=128;const fT=new T.CanvasTexture(fC);fT.colorSpace=T.SRGBColorSpace;const flagMat=new T.MeshStandardMaterial({map:fT,side:T.DoubleSide,roughness:.8,emissive:0xffffff,emissiveMap:fT,emissiveIntensity:.3}),fG=new T.PlaneGeometry(1.5,1,10,2);fG.translate(.75,0,0);
 {const p=fG.attributes.position,X0=Array.from(p.array);anim.push(t=>{for(let i=0;i<p.count;i++){const x=X0[i*3];p.setZ(i,Math.sin(x*3.4-t*3.2)*.13*x)}p.needsUpdate=true})}
 const flagMesh=s=>{const m=new T.Mesh(fG,flagMat);m.scale.setScalar(s);m.position.set(.05,2.3-.55*s,0);m.castShadow=true;return m};
 {const p=new T.Group();C(p,.09,.12,6,0x5b6578,0,0,0,8);C(p,.5,.6,.25,0xdee2e6,0,0,0,10);S(p,.17,0xffc531,0,6.1,0,GOLD);const f=flagMesh(2.1);f.position.set(.08,4.85,0);p.add(f);p.position.set(0,.05,-2.35);land.add(p)}
 /* місця прикрас: дах, вивіска, подвір'я (координати споруди) — SL у файлі класу */
 /* дах без точної висоти [x,null,z]: шукаємо верх перших чотирьох частин */
 sc.updateMatrixWorld(true);SL.forEach((q,i)=>{if(q.r[1]!==null)return;const b=BL[i],rc=new T.Raycaster(),o=V(q.r[0],30,q.r[2]).applyMatrix4(b.g.matrixWorld);rc.set(o,V(0,-1,0));const h=rc.intersectObjects(b.P.slice(0,4),true)[0];q.r[1]=h?b.g.worldToLocal(h.point.clone()).y-.03:2});
 TH.flag&&TH.flag(land,sc,flagMat,flagMesh);
 /* нерухоме спікаємо: рухоме (дрони, крани, мешканці) лишається окремо */
 probe([land,...BL.map(b=>b.g)],anim);BL.forEach(b=>{b.P.forEach(p=>{bake(p);const q=p.clone(true);q.traverse(m=>{if(m.isMesh){m.material=ghostM;m.castShadow=m.receiveShadow=false}});b.gh.push(q);b.g.add(q);p.visible=false})});bake(land);
 if(!lite)BL.forEach((b,i)=>setTimeout(()=>b.P.forEach(p=>edges(p)),500+i*180));
 const H0={T,B,C,S,R,M,add,G,GOLD,flagMesh,flagMat,kit:opt.kit};
 function put(i,k,id,cv){const b=BL[i];b.d=b.d||{};const o=b.d[k];if(o){b.g.remove(o.g);o.a.forEach(f=>{const q=anim.indexOf(f);q>=0&&anim.splice(q,1)})}delete b.d[k];if(!id)return;const a=[],p=SL[i][k];let g;
  if(k==="w"){g=new T.Group();[-.75,.75].forEach(x=>C(g,.06,.07,1.7,0x6b4423,x,0,-.09,6));const tx=id==="gerb"?fT:new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;const m=B(g,1.95,1.3,.09,0xffffff,0,.75,0);m.material=[0,1,2,3].map(()=>M(0x6b4423)).concat(new T.MeshStandardMaterial({map:tx,roughness:.8,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.28}),M(0x8a5a34));g.position.set(p[0],0,p[1])}
  else{g=make(id,{...H0,anim:a});k==="r"?g.position.set(...p):g.position.set(p[0],0,p[1])}
  probe([g],a);bake(g);anim.push(...a);b.g.add(g);b.d[k]={g,a,id};const y0=g.position.y;tween(480,x=>{const e=1-Math.pow(1-x,3);g.position.y=y0+(1-e)*3;g.scale.setScalar(Math.max(.01,e+Math.sin(x*Math.PI)*.15))},()=>{g.position.y=y0;g.scale.setScalar(1)})}
 /* 🧑‍🌾 мешканці (практики) і 🏮 ліхтарі (ігри) біля споруди: site/shliakh.js */
 const RA=[38,-72,58,-90,78,-108,98,118],LA=[48,-81,68,-99,88,-117,108,28],RC=[0xe8590c,0x1c7ed6,0xc2255c,0x2f9e44,0x7048e8,0xf08c00,0x0b7285,0x495057];
 function life(i,r,l){const b=BL[i];if(b.lf){b.g.remove(b.lf);b.la.forEach(f=>{const q=anim.indexOf(f);q>=0&&anim.splice(q,1)})}const g=b.lf=new T.Group();b.la=[];const at=(m,d,q)=>{const a=d*Math.PI/180;m.position.set(Math.sin(a)*q,0,Math.cos(a)*q)};
  for(let j=0;j<Math.min(r,8);j++){const m=new T.Group();C(m,.2,.3,.62,RC[(i+j)%8],0,.12,0,8);S(m,.24,0xffd8b0,0,.96,0,{},1);C(m,.27,.27,.1,RC[(i+j+3)%8],0,1.06,0,8);[-.1,.1].forEach(x=>C(m,.07,.07,.14,0x343a46,x,0,0,6));at(m,RA[j],4.35);m.scale.setScalar(1.15);m.rotation.y=j;m.userData.lu=1;g.add(m);b.la.push(t=>{const s=Math.sin(t*.5+j*1.7);at(m,RA[j]+s*5,4.35);m.position.y=Math.abs(Math.sin(t*3+j))*.07;m.rotation.y=Math.cos(t*.5+j*1.7)>0?1.4:-1.4})}
  for(let j=0;j<Math.min(l,8);j++){const m=new T.Group();C(m,.05,.08,1.5,0x4a5263,0,0,0,6);C(m,.2,.12,.1,0x4a5263,0,1.42,0,6);S(m,.2,0xffe08a,0,1.68,0,{emissive:0xffb81f,emissiveIntensity:dusk?1.3:.75},1);at(m,LA[j],4.72);g.add(m)}
  b.la.length&&probe([g],b.la);bake(g);b.g.add(g);anim.push(...b.la)}
 /* 🔧 район: st 0 — ще не працює, 1 — місію виконано, null — споруди ще немає (misii.js) */
 function raionSet(i,q,st,big){const b=BL[i];if(b.mk===st&&!big)return;if(b.mi){b.g.remove(b.mi);b.ma.forEach(f=>{const x=anim.indexOf(f);x>=0&&anim.splice(x,1)})}b.mi=null;b.ma=[];b.mk=st;if(st==null||!q)return;const L=v=>b.g.worldToLocal(v.clone()).setY(0);b.g.updateMatrixWorld(true);
  const r=raion(q.t,st,{c:L(V()),n:N>2?[pos[(i+1)%N],pos[(i+N-1)%N]].map(L):[],col:opt.colors[i],s:q.s});r.a.length&&probe([r.g],r.a);bake(r.g);b.g.add(r.g);b.mi=r.g;b.ma=r.a;anim.push(...r.a);
  if(big&&st){puff(b.g.position);r.g.scale.set(1,.01,1);tween(900,x=>{const e=1-Math.pow(1-x,3);r.g.scale.y=Math.max(.01,e+Math.sin(x*Math.PI)*.12)},()=>r.g.scale.y=1)}}
 /* 🎮 куточок гри: d — дані (ihry.js) або null; big — щойно з'явився чи виріс */
 const KG={};function kutSet(k,d,big){const o=KG[k];if(o){sc.remove(o.g);o.a.forEach(f=>{const x=anim.indexOf(f);x>=0&&anim.splice(x,1)});delete KG[k]}if(!d)return;const i=KUT.findIndex(q=>q[0]===k),p=KP[i],r=kut(k,d);r.g.position.copy(p).setY(.02);r.g.rotation.y=-p.x*.03;probe([r.g],r.a);bake(r.g);
  const hit=new T.Mesh(G("kh",()=>new T.CylinderGeometry(2.3,2.3,3.4,8)),new T.MeshBasicMaterial({visible:false}));hit.position.y=1.7;hit.userData.k=k;hit.userData.nog=1;r.g.add(hit);sc.add(r.g);if(!lite&&!d.f)contact(r.g,[[0,0,4.6,.06]]);anim.push(...r.a);KG[k]={g:r.g,a:r.a,hit,t:d.say,p};
  if(big){puff(p);r.g.scale.set(1,.01,1);tween(800,x=>{const e=1-Math.pow(1-x,3);r.g.scale.y=Math.max(.01,e+Math.sin(x*Math.PI)*.12)},()=>r.g.scale.y=1)}}
 const paint=(i,c)=>BL[i].main.color.set(c||opt.colors[i]);
 const snap=()=>{const r=rn.getPixelRatio();rn.setPixelRatio(Math.max(1.5,r));rn.setSize(w,h,false);rn.render(sc,cam);const c=document.createElement("canvas");c.width=rn.domElement.width;c.height=rn.domElement.height;c.getContext("2d").drawImage(rn.domElement,0,0);rn.setPixelRatio(r);rn.setSize(w,h,false);return c};
 /* герой */
 let H=hero(opt.rank||0),at=V(0,0,4.2),to=null;sc.add(H);H.position.copy(at);
 const go=i=>{const p=pos[i].clone().normalize();to=[V(p.x*3.2,0,p.z*3.2),V(p.x*5.7,0,p.z*5.7)];const c=at.clone().normalize();if(c.dot(p)<.9)to.unshift(c.multiplyScalar(2.9))};
 const setRank=r=>{sc.remove(H);const o=H.position.clone();H=hero(r);H.position.copy(o);sc.add(H)};
 /* камера */
 let W=null,yaw=0,yawT=0,zoom=1,zT=1,cx=V(0,0,0),cT=V(0,0,0),w=1,h=1;/* W — прогулянка (prohulianka.js) */const size=()=>{w=box.clientWidth;h=box.clientHeight;rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();W&&W.size()};new ResizeObserver(size).observe(box);size();
 const base=()=>w/h<1?64:w/h<1.35?56:47;
 let P0=new Map(),mv=0,dist=0;const cv=rn.domElement;cv.style.touchAction="pan-y";
 cv.addEventListener("pointerdown",e=>{if(W)return;P0.set(e.pointerId,[e.clientX,e.clientY]);mv=0;dist=0});
 addEventListener("pointermove",e=>{const o=P0.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0];if(P0.size===1){yawT+=dx*.006;mv+=Math.abs(dx)+Math.abs(e.clientY-o[1])}P0.set(e.pointerId,[e.clientX,e.clientY]);if(P0.size===2){const[a,b]=[...P0.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dist)zT=Math.min(3.4,Math.max(.8,zT*d/dist));dist=d;mv=99}});
 const up=e=>{if(P0.delete(e.pointerId)&&mv<9&&e.type==="pointerup"){const r=cv.getBoundingClientRect(),q=new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),rc=new T.Raycaster();rc.setFromCamera(q,cam);const x=rc.intersectObjects([...BL.map(b=>b.hit),...Object.values(KG).map(b=>b.hit)])[0];if(x)x.object.userData.k?opt.pickG&&opt.pickG(x.object.userData.k):opt.pick(x.object.userData.i)}dist=0};addEventListener("pointerup",up);addEventListener("pointercancel",up);
 cv.addEventListener("wheel",e=>{if(!e.ctrlKey)return;e.preventDefault();zT=Math.min(3.4,Math.max(.8,zT*(1-e.deltaY*.002)))},{passive:false});
 const focus=i=>{if(i==null){cT.set(0,0,0);zT=1;return}yawT=Math.round(yawT/6.2832)*6.2832;cT.copy(pos[i]).multiplyScalar(.9);cT.y=1.4;zT=w/h<.9?2.1:1.9;go(i)};
 const look=k=>{const p=KP[KUT.findIndex(q=>q[0]===k)];yawT=Math.round(yawT/6.2832)*6.2832;cT.copy(p).multiplyScalar(.95);cT.y=1;zT=w/h<.9?2.9:2.6};
 const lab=opt.labels||[],tmp=V();let vis=true,last=0,slow=lite?2:0,fr=0,acc=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(box);
 function frame(now){requestAnimationFrame(frame);if(now-last<(W?14:slow?48:30))return;if(!vis&&!W){while(tw.length){const q=tw.pop();if(q.s<=now||RM){q.f(1);q.done&&q.done()}}last=now;return}/* сцени не видно — не малюємо, але рух не зависає */const dt=Math.min(.1,(now-last)/1000);last=now;const t=RM?0:now/1000;
  for(let i=tw.length-1;i>=0;i--){const q=tw[i],x=Math.min(1,(now-q.s)/q.ms);if(x<0)continue;q.f(x);if(x===1){tw.splice(i,1);q.done&&q.done()}}
  anim.forEach(f=>f(t));
  if(to&&to.length){const d=to[0].clone().sub(at),l=d.length();if(l<.12){to.shift()}else{d.multiplyScalar(Math.min(1,dt*3.4/l));at.add(d);const a=Math.atan2(d.x,d.z);let q=a-H.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));H.rotation.y+=q*.25}H.userData.leg.forEach((m,i)=>m.rotation.x=Math.sin(now/70+i*2)*.5);H.userData.b.position.y=Math.abs(Math.sin(now/110))*.09;H.position.copy(at)}else{H.userData.b.position.y=RM?0:Math.sin(now/500)*.03;let q=-yaw-H.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));H.rotation.y+=q*.06}
  if(W){W.step(dt,t);rn.render(W.scene,W.cam)}else{yaw+=(yawT-yaw)*.12;zoom+=(zT-zoom)*.1;cx.lerp(cT,.1);const D=base()/zoom,el=.62;cam.position.set(cx.x-Math.sin(yaw)*D*Math.cos(el),D*Math.sin(el)+1,cx.z+Math.cos(yaw)*D*Math.cos(el));cam.lookAt(cx.x,1.2+cx.y,cx.z);
  rn.render(sc,cam);
  lab.forEach((e,i)=>{tmp.copy(pos[i]).setY(-.2);tmp.x+=-Math.sin(yaw)*4.6;tmp.z+=Math.cos(yaw)*4.6;if(Math.abs(yaw%6.2832)<.3&&zT<1.2)tmp.x+=Math.abs(pos[i].z)<5?Math.sign(pos[i].x)*2.6:0;tmp.project(cam);let lx=(tmp.x+1)/2*w;const hw=e.offsetWidth/2+4;if(lx>-20&&lx<w+20)lx=Math.max(hw,Math.min(w-hw,lx));let ly=(1-tmp.y)/2*h;const my=h-(innerWidth>900?62:6)-e.offsetHeight*.9;/* напис не ховається під кнопками карти */if(ly<h+40)ly=Math.min(ly,my);e.style.transform=`translate(-50%,-10%) translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`});}
  /* гальмує — спершу менша чіткість, далі без тіней і дрібних деталей */
  acc+=dt;if(++fr===40){if(acc/40>(W?.05:.07)&&slow<3){slow++;if(slow===1&&pr>1)pr=1;else if(slow<3){slow=2;pr=Math.min(pr,1);rn.shadowMap.enabled=false;sun.castShadow=false;sc.traverse(o=>{if(o.userData.ed||(o.isInstancedMesh&&o.receiveShadow))o.visible=false;[].concat(o.material||[]).forEach(m=>m.needsUpdate=true)})}else pr=.75;rn.setPixelRatio(pr);size()}fr=0;acc=0}}
 requestAnimationFrame(frame);
 return{at:pos,put,life,raion:raionSet,kut:kutSet,look,paint,snap,flag:f=>{f(fC);fT.needsUpdate=true},show,drop,focus,setRank,go,turn:d=>{yawT+=d},zoom:k=>{zT=Math.min(3.4,Math.max(.8,zT*k))},lite,
  /* прогулянка: o={sel,info,say,exit} */
  async walk(o){if(W)return W;const m=await import("./prohulianka.js");if(W)return W;H.visible=false;cv.style.touchAction="none";W=m.start({...o,sc,rn,box,BL,land,kit:opt.kit,KG,R0:TH.track?17.2:17.2});acc=fr=0;return W},stopWalk(){if(!W)return;W.off();W=null;H.visible=true;cv.style.touchAction="pan-y";acc=fr=0},get W(){return W},rn,get info(){return rn.info.render}}}
