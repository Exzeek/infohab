/* 🧸 Об'ємний герой МультСтудії: малюнок учня (Барвинка, Малювалка, рюкзак) → справжня 3D-фігура.
   Форму надуває BVCore.heroMesh (голова, руки, ноги округлюються окремо), а тут герой отримує «кістки»:
   голова киває, ноги крокують, руки машуть, і шкіра плавно гнеться без розрізів.
   Якщо малюнок замалий або пристрій не впорався, студія показує паперового героя, як раніше. */
import * as THREE from "../../site/vendor/three.module.min.js";
import {findFace,faceFrames,headBox} from "../../site/oblychchia.js";
const S=512,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wx=px=>px/256-1,wy=py=>2.02-py/256;

/* порожній усередині контур (незафарбований малюнок) стає білим тілом, а не дротиком */
function solidify(src){const n=128,c=document.createElement("canvas");c.width=c.height=n;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(src,0,0,n,n);const d=x.getImageData(0,0,n,n).data,out=new Uint8Array(n*n),q=[];let body=0;
 const on=i=>d[i*4+3]>70,push=i=>{if(!on(i)&&!out[i]){out[i]=1;q.push(i)}};for(let i=0;i<n;i++){push(i);push((n-1)*n+i);push(i*n);push(i*n+n-1)}
 while(q.length){const i=q.pop(),X=i%n,Y=(i/n)|0;if(X)push(i-1);if(X<n-1)push(i+1);if(Y)push(i-n);if(Y<n-1)push(i+n)}
 let hole=0;for(let i=0;i<n*n;i++){if(on(i))body++;else if(!out[i])hole++}if(hole<body*.35)return src;
 const f=x.createImageData(n,n);for(let i=0;i<n*n;i++)if(!out[i]){f.data[i*4]=f.data[i*4+1]=f.data[i*4+2]=255;f.data[i*4+3]=255}x.putImageData(f,0,0);
 const r=document.createElement("canvas");r.width=r.height=S;const y=r.getContext("2d");y.imageSmoothingEnabled=true;y.drawImage(c,0,0,S,S);const g=y.getImageData(0,0,S,S);for(let i=3;i<g.data.length;i+=4)g.data[i]=g.data[i]>150?255:0;y.putImageData(g,0,0);y.drawImage(src,0,0,S,S);return r}
/* ручки й ніжки в одну тонку лінію: сітка героя їх рве, тож лінії, тонші за 9 пікселів із 512, стають товстішими на 3 з кожного боку */
function thicken(src){const c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(src,0,0,S,S);const g=x.getImageData(0,0,S,S),d=g.data,N=S*S,run=new Uint8Array(N).fill(255),T=9;
 const pass=(st,step)=>{for(let l=0;l<S;l++){let n=0;for(let i=0;i<=S;i++){const p=l*st+i*step;if(i<S&&d[p*4+3]>40)n++;else if(n){if(n<T)for(let j=1;j<=n;j++)run[p-j*step]=0;n=0}}}};pass(S,1);pass(1,S);
 let k=0;for(let p=0;p<N;p++)if(run[p])d[p*4+3]=0;else if(d[p*4+3]>40){k++;d[p*4+3]=255}if(k<60)return src;x.putImageData(g,0,0);
 const r=document.createElement("canvas");r.width=r.height=S;const y=r.getContext("2d");for(let a=0;a<12;a++)y.drawImage(c,Math.cos(a*Math.PI/6)*3,Math.sin(a*Math.PI/6)*3);y.drawImage(src,0,0,S,S);return r}

/* руки: вузькі частини збоку тулуба (те, що зникає, коли з фігури лишити тільки «товсте») */
function findArms(M,w,h,neck,hip){const N=w*h,INF=1e6,k=S/w,D=(on)=>{const d=new Float32Array(N);for(let i=0;i<N;i++)d[i]=on(i)?0:INF;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let v=d[i];if(x)v=Math.min(v,d[i-1]+1);if(y){v=Math.min(v,d[i-w]+1);if(x)v=Math.min(v,d[i-w-1]+1.414);if(x<w-1)v=Math.min(v,d[i-w+1]+1.414)}d[i]=v}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;let v=d[i];if(x<w-1)v=Math.min(v,d[i+1]+1);if(y<h-1){v=Math.min(v,d[i+w]+1);if(x<w-1)v=Math.min(v,d[i+w+1]+1.414);if(x)v=Math.min(v,d[i+w-1]+1.414)}d[i]=v}return d};
 let top=h,bot=0,area=0;for(let i=0;i<N;i++)if(M[i]){area++;const y=(i/w)|0;if(y<top)top=y;if(y>bot)bot=y}const H=bot-top;if(H<20)return{};
 const y0=neck?neck.y/k:top+H*.22,y1=hip?hip/k:bot-H*.22,din=D(i=>!M[i]);let R=0,cx=0,cn=0;for(let i=0;i<N;i++){const y=(i/w)|0;if(!M[i]||y<y0||y>y1)continue;if(din[i]>R)R=din[i]}if(R<4)return{};
 for(let i=0;i<N;i++){const y=(i/w)|0;if(din[i]>R*.7&&y>=y0&&y<=y1){cx+=i%w;cn++}}cx/=cn||1;
 const ro=R*.55,core=D(i=>din[i]>=ro),lb=new Int32Array(N),q=new Int32Array(N),res={};let id=0;
 for(let s=0;s<N;s++){if(!M[s]||core[s]<=ro+1.2||lb[s])continue;id++;let qh=0,qt=0,rx=0,ry=0,rn=0;q[qt++]=s;lb[s]=id;
  while(qh<qt){const p=q[qh++],x=p%w,y=(p/w)|0;let near=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const o=Y*w+X;if(!M[o])continue;if(core[o]<=ro+1.2)near=1;else if(!lb[o]){lb[o]=id;q[qt++]=o}}if(near){rx+=x;ry+=y;rn++}}
  if(qt<area*.008||!rn)continue;rx/=rn;ry/=rn;let td=0,tx=rx,ty=ry;for(let j=0;j<qt;j++){const x=q[j]%w,y=(q[j]/w)|0,d=Math.hypot(x-rx,y-ry);if(d>td){td=d;tx=x;ty=y}}
  if(td<H*.1||ry<y0-H*.05||ry>y1+H*.02||Math.abs(tx-cx)<Math.abs(rx-cx)*.9||Math.abs(tx-rx)<td*.22)continue;
  const side=tx<cx?"L":"R";if(!res[side]||res[side].len<td)res[side]={id,len:td,x:rx,y:ry,
    /* кут руки від «звисає вниз» назовні: 0 — опущена, π/2 — вбік, π — вгору */a:Math.atan2(Math.abs(tx-rx),ty-ry)}}
 return{L:res.L,R:res.R,lb}}

/* руки вже відомі (Ательє знає, де вони під одягом): cells — сітка n×n зі знаками 0 — ні, 1 — ліва, 2 — права */
function givenArms(A,M,w,h){const n=Math.round(Math.sqrt(A.cells.length)),k=S/w,lb=new Int32Array(w*h);for(let i=0;i<w*h;i++)if(M[i]){const X=(i%w+.5)/w*n|0,Y=(((i/w)|0)+.5)/h*n|0;lb[i]=+A.cells[Y*n+X]}
 const q=(o,id)=>o&&{id,x:o.x/k,y:o.y/k,a:o.a};return{L:q(A.L,1),R:q(A.R,2),lb}}
/* геометрія, текстура й кістки для одного малюнка; рахуємо один раз і ділимо між героєм і калькою */
export function heroModel(canvas,rig){const C=window.BVCore;if(!C||!C.heroMesh||!canvas)return null;const src=thicken(solidify(canvas)),m=C.heroMesh(src,{size:168});if(!m)return null;
 const w=m.w,h=m.h,k=S/w,nv=m.nv,tot=m.verts,pos=new Float32Array(m.pos),M=new Uint8Array(w*h);m.cell.forEach(c=>M[c]=1);
 /* товщина з верхньою межею: великий колобок не має випирати з пів сцени */
 const Z=.6;for(let i=0;i<tot;i++){pos[i*3]*=2;pos[i*3+1]=pos[i*3+1]*2+1.02;const z=pos[i*3+2]*2;pos[i*3+2]=Z*Math.tanh(z/Z)}
 const neck=rig&&rig.neck||null,legs=rig&&rig.legs||null,arms=rig&&rig.arms?givenArms(rig.arms,M,w,h):findArms(M,w,h,neck,legs&&legs.hip),B=5,W=Array.from({length:B},()=>new Float32Array(w*h));
 for(let i=0;i<w*h;i++){if(!M[i])continue;const x=(i%w+.5)*k,y=(((i/w)|0)+.5)*k,l=arms.lb?arms.lb[i]:0;
  if(l&&arms.L&&l===arms.L.id)W[3][i]=1;else if(l&&arms.R&&l===arms.R.id)W[4][i]=1;else if(neck&&y<neck.y)W[0][i]=1;else if(legs&&y>legs.hip)W[x<legs.split?1:2][i]=1}
 /* плавний перехід на суглобах: розмиваємо ваги всередині фігури */
 const tmp=new Float32Array(w*h);W.forEach((a,b)=>{const it=b>2?26:b?12:22;for(let n=0;n<it;n++){for(let i=0;i<w*h;i++){if(!M[i])continue;let s=a[i]*2,c=2;const x=i%w;if(x&&M[i-1]){s+=a[i-1];c++}if(x<w-1&&M[i+1]){s+=a[i+1];c++}if(i>=w&&M[i-w]){s+=a[i-w];c++}if(i<w*(h-1)&&M[i+w]){s+=a[i+w];c++}tmp[i]=s/c}a.set(tmp)}});
 const si=new Uint16Array(tot*4),sw=new Float32Array(tot*4),cellOf=v=>v<nv?m.cell[v]:v<nv*2?m.cell[v-nv]:m.cell[m.bl[((v-nv*2)/3)|0]];
 for(let v=0;v<tot;v++){const c=cellOf(v),L=[];let s=0;for(let b=0;b<B;b++)if(W[b][c]>.002)L.push([b+1,W[b][c]]);L.sort((a,b)=>b[1]-a[1]);L.length=Math.min(3,L.length);L.forEach(q=>s+=q[1]);if(s>1){L.forEach(q=>q[1]/=s);s=1}
  L.forEach((q,j)=>{si[v*4+j]=q[0];sw[v*4+j]=q[1]});si[v*4+3]=0;sw[v*4+3]=1-s}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setAttribute("uv",new THREE.BufferAttribute(m.uv,2));g.setAttribute("skinIndex",new THREE.BufferAttribute(si,4));g.setAttribute("skinWeight",new THREE.BufferAttribute(sw,4));g.setIndex(new THREE.BufferAttribute(m.idx,1));
 g.setAttribute("normal",new THREE.BufferAttribute(C.heroNormals(m,pos),3));
 const t=new THREE.CanvasTexture(m.tex);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
 const hw=(a,b)=>legs?(a+b)/2:0,ext=(a,b,y)=>{let x0=1e9,x1=-1;const Y=Math.min(h-1,Math.round((y+14)/k));for(let x=0;x<w;x++)if(M[Y*w+x]){const X=x*k;if(X>=a&&X<b){x0=Math.min(x0,X);x1=Math.max(x1,X)}}return x1<0?hw(a,b):(x0+x1)/2};
 return{geo:g,tex:t,joints:[neck&&[wx(neck.x),wy(neck.y)],legs&&[wx(ext(0,legs.split,legs.hip)),wy(legs.hip)],legs&&[wx(ext(legs.split,S,legs.hip)),wy(legs.hip)],arms.L&&[wx((arms.L.x+.5)*k),wy((arms.L.y+.5)*k)],arms.R&&[wx((arms.R.x+.5)*k),wy((arms.R.y+.5)*k)]],armA:[arms.L?arms.L.a:0,arms.R?arms.R.a:0]}}
/* фігура з кістками: 0 тіло, 1 голова, 2–3 ноги, 4–5 руки */
export function heroBody(model,material){const mesh=new THREE.SkinnedMesh(model.geo,material),base=new THREE.Bone(),bones=[base];
 model.joints.forEach(j=>{const b=new THREE.Bone();if(j)b.position.set(j[0],j[1],0);b.userData.y=b.position.y;base.add(b);bones.push(b)});mesh.add(base);mesh.updateMatrixWorld(true);mesh.bind(new THREE.Skeleton(bones));mesh.frustumCulled=false;
 const on=i=>model.joints[i]?bones[i+1]:null;return{mesh,head:on(0),legL:on(1),legR:on(2),armL:on(3),armR:on(4),armA:model.armA}}
/* рух кісток. st: {hx,hy — голова; l — крок −1…1; lift — «Місячна хода»; aL,aR — руки (як у готових героїв); cl — плеск; fx — дзеркало} */
export function heroPose(b,st){const set=(o,x,y,z)=>o&&o.rotation.set(x,y,z);set(b.head,st.hx,st.hy*st.fx,0);
 const l=st.l,hl=st.lift?Math.max(0,l):0,hr=st.lift?Math.max(0,-l):0;
 if(b.legL){b.legL.rotation.set(st.lift?hl*.5:-l*.45,0,st.lift?-hl*.25:l*.22);b.legR.rotation.set(st.lift?hr*.5:l*.45,0,st.lift?hr*.25:l*.22);b.legL.position.y=b.legL.userData.y+(st.lift?hl*.12:Math.max(0,l)*.05);b.legR.position.y=b.legR.userData.y+(st.lift?hr*.12:Math.max(0,-l)*.05)}
 /* рука піднімається від того кута, як її намалювали, до «вгору»; опускається лише трохи, щоб не зайти в тіло */
 const up=(a,a0)=>a>0?a*clamp((2.75-a0)/2.6,.05,1):Math.max(a*.5,-a0*.6);
 if(b.armL)b.armL.rotation.set(st.cl?-.2:0,st.cl?.35+.55*(st.cl-1):0,-up(st.aL,b.armA[0]));if(b.armR)b.armR.rotation.set(st.cl?-.2:0,st.cl?-.35-.55*(st.cl-1):0,up(-st.aR,b.armA[1]))}

/* 👗 свій малюнок, одягнений в Ательє (образ L, L.im — тіло з уже зафарбованим одягом): тіло надуваємо, а убір, спідниця, плащ і річ у руці — окремі 3D-речі на кістках.
   A3 — рушій site/heroi3d.js, mk(текстура) → матеріал тіла */
export function dressed(A3,L,mk,live){if(!L.m3){const c=document.createElement("canvas");c.width=c.height=S;c.getContext("2d").drawImage(L.im,0,0,S,S);const R=L.R;L.src3=c;L.m3=heroModel(c,{neck:{x:256+R.cx*L.k,y:500+R.ys*L.k},legs:L.lg||null,arms:L.ar||null})||0}if(!L.m3)return null;
 const b=heroBody(L.m3,mk(L.m3.tex)),p=L.m3.geo.attributes.position.array,J=L.m3.joints,B=b.mesh.skeleton.bones,dep=(x,y)=>{let z=0;for(let i=0;i<p.length;i+=3)if(p[i+2]>z&&Math.abs(p[i]-x)<.05&&Math.abs(p[i+1]-y)<.05)z=p[i+2];return z};
 b.gear=A3.gear(THREE,L,{s:L.k/256,y0:2.02-500/256,base:B[0],head:b.head,hj:J[0],arm:b.armR,aj:J[4],dep});if(live)drawnFace(b,L.src3,L);return b}
/* 🙂 намальований герой кліпає й говорить: на малюнку міняються лише очі й рот. Очей не знайшли — обличчя лишається як намальоване */
export function drawnFace(b,cv,look,neck){b.fc=null;try{let f=look?look.fc:null;if(!look){let x=headBox(cv,neck&&neck.y);f=x&&findFace(cv,x);if(!f&&neck){x=headBox(cv);f=x&&findFace(cv,x)}}if(!f)return;const n=b.mesh.material.map,q=faceFrames(n.image,f),T=c=>{if(!c)return null;const t=new THREE.CanvasTexture(c);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};b.fc={n,blink:T(q.blink),talk:T(q.talk),o:Math.random()*4}}catch(e){b.fc=null}}
export function faceTick(b,t,talk,sleep,calm){const f=b.fc;if(!f)return;const c=(t*.9+f.o)%4.2,m=talk&&f.talk&&!calm&&Math.sin(t*10.5+f.o)*Math.sin(t*6.1+1)>-.25&&Math.sin(t*17)>-.4?f.talk:sleep||!calm&&c<.17?f.blink:f.n;if(b.mesh.material.map!==m)b.mesh.material.map=m}

/* 🦵 ноги намальованого героя: знизу малюнка шукаємо дві окремі «колони» (ліва й права нога). Повертає {hip,split} у пікселях 512×512 або null */
export function findLegs(cv){const d=solidify(cv).getContext("2d").getImageData(0,0,512,512).data,A=(x,y)=>d[(y*512+x)*4+3]>40;
 let yB=-1,yT=512;for(let y=511;y>=0&&yB<0;y--)for(let x=0;x<512;x+=2)if(A(x,y)){yB=y;break}if(yB<0)return null;
 for(let y=0;y<512&&yT===512;y++)for(let x=0;x<512;x+=2)if(A(x,y)){yT=y;break}const H=yB-yT;if(H<60)return null;
 const runs=y=>{const r=[];let st=-1,gap=0;for(let x=0;x<512;x++){if(A(x,y)){if(st<0)st=x;gap=0}else if(st>=0&&++gap>6){r.push([st,x-gap]);st=-1;gap=0}}if(st>=0)r.push([st,511]);return r.filter(q=>q[1]-q[0]>=2)}; /* ноги-палички теж ноги */
 let top=-1,miss=0,gaps=[];for(let y=yB-2;y>yT+H*.35;y-=2){const r=runs(y);if(r.length>=2){top=y;miss=0;const c=(r[0][0]+r[r.length-1][1])/2;let best=null;for(let i=0;i+1<r.length;i++){const g=(r[i][1]+r[i+1][0])/2;if(!best||Math.abs(g-c)<Math.abs(best-c))best=g}gaps.push(best)}else if(top>0&&++miss>3)break;else if(top<0&&y<yB-H*.15)break}
 if(top<0||yB-top<H*.1)return null;gaps.sort((a,b)=>a-b);return{hip:Math.max(yT+H*.35,top-4),split:gaps[gaps.length>>1]}}
/* 🙂 шия намальованого героя: найвужче місце між головою й тулубом. Повертає {y,x} у пікселях 512×512 або null (колобок без шиї киває всією карткою) */
export function findNeck(cv){const d=solidify(cv).getContext("2d").getImageData(0,0,512,512).data,A=(x,y)=>d[(y*512+x)*4+3]>40,R=[];let yT=-1,yB=0,prev=null;
 for(let y=0;y<512;y++){const r=[];let st=-1,gap=0;for(let x=0;x<=512;x++){if(x<512&&A(x,y)){if(st<0)st=x;gap=0}else if(st>=0&&(++gap>4||x===512)){r.push([st,x-gap]);st=-1;gap=0}}
  if(!r.length){R[y]=null;continue}if(yT<0)yT=y;yB=y;
  /* ідемо вниз по тій самій «колоні»: руки, вуха й предмети збоку не рахуємо */
  const ov=q=>prev?Math.min(q[1],prev[1])-Math.max(q[0],prev[0]):q[1]-q[0];r.sort((a,b)=>ov(b)-ov(a));prev=R[y]=r[0]}
 const H=yB-yT;if(yT<0||H<80)return null;const w=y=>R[y]?R[y][1]-R[y][0]+1:0,mx=(a,b)=>{let m=0;for(let y=Math.max(yT,a|0);y<=Math.min(yB,b|0);y++)m=Math.max(m,w(y));return m};
 let best=null;for(let y=Math.round(yT+H*.14);y<yT+H*.62;y++){const c=w(y),up=mx(yT,y-1),dn=mx(y+1,y+H*.25);/* шия-паличка або щілина між головою й тулубом: лише під справжньою головою */if(c<8&&(up<H*.18||dn<H*.1))continue;if(up<c*1.3||dn<c*1.2||up<H*.12)continue;const q=c/Math.min(up,dn);if(!best||q<best.q-.01){let j=y;while(!R[j])j--;best={q,y,x:(R[j][0]+R[j][1])/2}}}
 return best&&{y:best.y,x:best.x}}
/* малюнок → те саме, що робить студія: обрізаємо, ставимо «на ноги» у полі 512×512, шукаємо шию, ноги й руки.
   Повертає {cv, neck, legs, m} (m — модель для heroBody або null). Урок «Герой за одне заняття» так бачить, що в героя ворушиться */
export function fromDrawing(img){const w0=img.naturalWidth||img.width,h0=img.naturalHeight||img.height,q=Math.min(1,1024/Math.max(w0,h0)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(w0*q));a.height=Math.max(1,Math.round(h0*q));const ax=a.getContext("2d",{willReadFrequently:true});ax.drawImage(img,0,0,a.width,a.height);
 const d=ax.getImageData(0,0,a.width,a.height).data;let x0=a.width,y0=a.height,x1=-1,y1=-1;for(let y=0;y<a.height;y+=2)for(let x=0;x<a.width;x+=2)if(d[(y*a.width+x)*4+3]>20){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<=x0)return null;const w=x1-x0+2,h=y1-y0+2,k=Math.min(460/w,460/h),cv=document.createElement("canvas");cv.width=cv.height=S;cv.getContext("2d",{willReadFrequently:true}).drawImage(a,x0,y0,w,h,(S-w*k)/2,500-h*k,w*k,h*k);
 const neck=findNeck(cv),legs=findLegs(cv);let m=null;try{m=heroModel(cv,{neck,legs})}catch(e){}return{cv,neck,legs,m}}
