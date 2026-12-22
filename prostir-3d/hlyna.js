/* Простір 3D · «глина»: отвори (одна фігура вирізає іншу), зліплювання з плавним швом, ліплення пальцем.
   Чиста математика без three і без DOM, тож перевіряється і в node. Сітка: {pos,idx,uv?,col?,rgb?|sample?} */
(function(root){
"use strict";
/* ---------- «всередині чи зовні»: рахуємо перетини променя з урахуванням напряму граней ---------- */
function inside(m){const P=m.pos,I=m.idx,n=I.length/3,X=.0137,Y=.0211,G=48,N=P.length/3,U=new Float64Array(N),V=new Float64Array(N);let u0=1e9,v0=1e9,u1=-1e9,v1=-1e9;
  /* трохи скошений промінь угору по z: не потрапляє точно в ребра рівних фігур */
  for(let i=0;i<N;i++){const u=U[i]=P[i*3]-P[i*3+2]*X,v=V[i]=P[i*3+1]-P[i*3+2]*Y;if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v}
  const su=G/Math.max(1e-9,u1-u0),sv=G/Math.max(1e-9,v1-v0),B=Array.from({length:G*G},()=>[]),c=(a,s)=>Math.max(0,Math.min(G-1,Math.floor(a*s)));
  for(let t=0;t<n;t++){const a=I[t*3],b=I[t*3+1],d=I[t*3+2],x0=c(Math.min(U[a],U[b],U[d])-u0,su),x1=c(Math.max(U[a],U[b],U[d])-u0,su),y0=c(Math.min(V[a],V[b],V[d])-v0,sv),y1=c(Math.max(V[a],V[b],V[d])-v0,sv);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)B[y*G+x].push(t)}
  return(x,y,z)=>{const u=x-z*X,v=y-z*Y;if(u<u0||u>u1||v<v0||v>v1)return false;let w=0;const L=B[c(v-v0,sv)*G+c(u-u0,su)];
    for(let k=0;k<L.length;k++){const t=L[k]*3,a=I[t],b=I[t+1],d=I[t+2],e0=(U[b]-U[a])*(v-V[a])-(V[b]-V[a])*(u-U[a]),e1=(U[d]-U[b])*(v-V[b])-(V[d]-V[b])*(u-U[b]),e2=(U[a]-U[d])*(v-V[d])-(V[a]-V[d])*(u-U[d]);
      if(!((e0>=0&&e1>=0&&e2>=0)||(e0<=0&&e1<=0&&e2<=0)))continue;const s=e0+e1+e2;if(!s)continue;if((e1*P[a*3+2]+e2*P[b*3+2]+e0*P[d*3+2])/s>z)w+=s>0?1:-1}return w>0}}
/* ---------- сітка кубиків для пошуку сусідніх граней ---------- */
function boxOf(P,I,t){const r=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let j=0;j<3;j++)for(let k=0;k<3;k++){const v=P[I[t*3+j]*3+k];if(v<r[k])r[k]=v;if(v>r[k+3])r[k+3]=v}return r}
function hit(a,b){return a[0]<=b[3]&&a[3]>=b[0]&&a[1]<=b[4]&&a[4]>=b[1]&&a[2]<=b[5]&&a[5]>=b[2]}
function gridOf(m,bb){const n=m.idx.length/3,G=14,s=[0,1,2].map(k=>G/Math.max(1e-9,bb[k+3]-bb[k])),H=new Map(),c=(v,k)=>Math.max(0,Math.min(G-1,Math.floor((v-bb[k])*s[k]))),box=new Array(n);
  const each=(b,f)=>{for(let z=c(b[2],2);z<=c(b[5],2);z++)for(let y=c(b[1],1);y<=c(b[4],1);y++)for(let x=c(b[0],0);x<=c(b[3],0);x++)f((z*G+y)*G+x)};
  for(let t=0;t<n;t++){const b=box[t]=boxOf(m.pos,m.idx,t);if(!hit(b,bb))continue;each(b,k=>{let a=H.get(k);if(!a)H.set(k,a=[]);a.push(t)})}
  return b=>{const S=new Set();if(hit(b,bb))each(b,k=>{const a=H.get(k);if(a)for(const t of a)if(!S.has(t)&&hit(box[t],b))S.add(t)});return S}}
const bbox=P=>{const r=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<P.length;i+=3)for(let k=0;k<3;k++){if(P[i+k]<r[k])r[k]=P[i+k];if(P[i+k]>r[k+3])r[k+3]=P[i+k]}return r};
/* вершина для різання: x,y,z,u,v,r,g,b,nx,ny,nz */
function vert(m,i){const u=m.uv,c=m.col,n=m.nrm;return[m.pos[i*3],m.pos[i*3+1],m.pos[i*3+2],u?u[i*2]:0,u?u[i*2+1]:0,c?c[i*3]:1,c?c[i*3+1]:1,c?c[i*3+2]:1,n?n[i*3]:0,n?n[i*3+1]:0,n?n[i*3+2]:0]}
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function planeOf(P,I,t){const a=I[t*3]*3,b=I[t*3+1]*3,c=I[t*3+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z);if(l<1e-14)return null;x/=l;y/=l;z/=l;return[x,y,z,x*P[a]+y*P[a+1]+z*P[a+2]]}
/* чи справді грань перетинає многокутник (а не лише її нескінченна площина): відрізок перетину має зачепити трикутник */
function split(poly,q,E){const d=poly.map(v=>q[0]*v[0]+q[1]*v[1]+q[2]*v[2]-q[3]);let p=0,n=0;for(const v of d){if(v>E)p++;else if(v<-E)n++}if(!p||!n)return[poly];const A=[],B=[];
  for(let i=0;i<poly.length;i++){const j=(i+1)%poly.length,a=poly[i],b=poly[j],x=d[i],y=d[j];if(x>=-E)A.push(a);if(x<=E)B.push(a);if((x>E&&y<-E)||(x<-E&&y>E)){const m=lerp(a,b,x/(x-y));A.push(m);B.push(m)}}
  return[A,B].filter(r=>r.length>2)}
function cutBy(m,o,keepIn,flip,out){const bo=bbox(o.pos),bm=bbox(m.pos),pad=1e-3,bb=[0,1,2].map(k=>Math.max(bo[k],bm[k])-pad).concat([3,4,5].map(k=>Math.min(bo[k],bm[k])+pad));const near=gridOf(o,bb),isIn=inside(o),n=m.idx.length/3,E=1e-6,big=Math.max(bo[3]-bo[0],bo[4]-bo[1],bo[5]-bo[2]);let cut=0;
  for(let t=0;t<n;t++){const b=boxOf(m.pos,m.idx,t),tri=[0,1,2].map(j=>vert(m,m.idx[t*3+j]));let L=[tri];
    if(hit(b,bb)){const S=near(b);for(const k of S){const q=planeOf(o.pos,o.idx,k);if(!q)continue;const kb=boxOf(o.pos,o.idx,k),R=[];for(const p of L){const pb=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const v of p)for(let i=0;i<3;i++){pb[i]=Math.min(pb[i],v[i]);pb[i+3]=Math.max(pb[i+3],v[i])}if(hit(pb,kb))R.push(...split(p,q,E));else R.push(p)}L=R;if(L.length>400)break}}
    for(const p of L){let x=0,y=0,z=0;for(const v of p){x+=v[0];y+=v[1];z+=v[2]}x/=p.length;y/=p.length;z/=p.length;const q=planeOf(m.pos,m.idx,t),e=big*2e-5;if(q){x-=q[0]*e;y-=q[1]*e;z-=q[2]*e}
      const i=hit([x,y,z,x,y,z],bo)&&isIn(x,y,z);if(i!==keepIn){cut++;continue}for(let j=1;j+1<p.length;j++)out.push(flip?[p[0],p[j+1],p[j]]:[p[0],p[j],p[j+1]])}}return cut}
/* A мінус B: отвір. Повертає сітку без спільних вершин (рівні грані лишаються рівними) або null, якщо фігури не перетинаються */
function subtract(A,B,rgb){/* на волосинку більший інструмент: грані в одній площині не залишають плівок */{const b=bbox(B.pos),c=[0,1,2].map(k=>(b[k]+b[k+3])/2),P=new Float32Array(B.pos);for(let i=0;i<P.length;i++)P[i]=c[i%3]+(P[i]-c[i%3])*1.0007;B=Object.assign({},B,{pos:P})}
  const T=[],W=[];const cut=cutBy(A,B,false,false,T);const all=B.idx.length/3,c2=cutBy(B,A,true,true,W);if(!cut&&!W.length)return null;const n=T.length+W.length,pos=new Float32Array(n*9),uv=A.uv?new Float32Array(n*6):null,col=new Float32Array(n*9),nrm=A.nrm&&B.nrm?new Float32Array(n*9):null;let k=0;
  const put=(t,wall)=>{for(const v of t){pos[k*3]=v[0];pos[k*3+1]=v[1];pos[k*3+2]=v[2];if(uv){uv[k*2]=v[3];uv[k*2+1]=v[4]}for(let j=0;j<3;j++)col[k*3+j]=wall?rgb[j]:v[5+j];if(nrm){const l=(Math.hypot(v[8],v[9],v[10])||1)*(wall?-1:1);for(let j=0;j<3;j++)nrm[k*3+j]=v[8+j]/l}k++}};T.forEach(t=>put(t,0));W.forEach(t=>put(t,1));
  return{pos,uv,col,nrm,walls:T.length*3,idx:Uint32Array.from({length:n*3},(_,i)=>i),all,c2}}
/* нормалі: вершини в одній точці згладжуємо, якщо грані майже в одній площині; гострі ребра лишаються гострими */
function softNormals(P,ang){const n=P.length/3,F=new Float32Array(n*3),N=new Float32Array(n*3),H=new Map(),co=Math.cos((ang||38)*Math.PI/180);for(let i=0;i<n;i+=3){const a=i*3,ux=P[a+3]-P[a],uy=P[a+4]-P[a+1],uz=P[a+5]-P[a+2],vx=P[a+6]-P[a],vy=P[a+7]-P[a+1],vz=P[a+8]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(let j=0;j<3;j++){F[a+j*3]=x;F[a+j*3+1]=y;F[a+j*3+2]=z}}
  for(let i=0;i<n;i++){const k=Math.round(P[i*3]*5e3)+","+Math.round(P[i*3+1]*5e3)+","+Math.round(P[i*3+2]*5e3);let a=H.get(k);if(!a)H.set(k,a=[]);a.push(i)}
  for(const L of H.values())for(const i of L){const ax=F[i*3],ay=F[i*3+1],az=F[i*3+2],la=Math.hypot(ax,ay,az)||1;let x=0,y=0,z=0;for(const j of L){const bx=F[j*3],by=F[j*3+1],bz=F[j*3+2],lb=Math.hypot(bx,by,bz);if(lb&&(ax*bx+ay*by+az*bz)/(la*lb)>=co){x+=bx;y+=by;z+=bz}}const l=Math.hypot(x,y,z)||1;N[i*3]=x/l;N[i*3+1]=y/l;N[i*3+2]=z/l}return N}

/* ---------- зліпити: фігури → «кубики» → розмити шов → гладка шкіра (surface nets) ---------- */
function blur(F,nx,ny,nz,r){const T=new Float32Array(F.length),w=2*r+1,run=(S,D,n,st,cnt,off)=>{for(let q=0;q<cnt;q++){const o=off(q);let s=0;for(let i=-r;i<=r;i++)if(i>=0&&i<n)s+=S[o+i*st];for(let i=0;i<n;i++){D[o+i*st]=s/w;const a=i-r,b=i+r+1;if(a>=0)s-=S[o+a*st];if(b<n)s+=S[o+b*st]}}};
  run(F,T,nx,1,ny*nz,q=>q*nx);run(T,F,ny,nx,nx*nz,q=>((q/nx)|0)*nx*ny+q%nx);run(F,T,nz,nx*ny,nx*ny,q=>q);return T}
function blend(list,opt){opt=opt||{};let bb=[1e9,1e9,1e9,-1e9,-1e9,-1e9];list.forEach(m=>{const b=bbox(m.pos);for(let k=0;k<3;k++){bb[k]=Math.min(bb[k],b[k]);bb[k+3]=Math.max(bb[k+3],b[k+3])}});
  const big=Math.max(bb[3]-bb[0],bb[4]-bb[1],bb[5]-bb[2]),n=opt.n||84,s=big/n,pad=5,nx=Math.ceil((bb[3]-bb[0])/s)+pad*2,ny=Math.ceil((bb[4]-bb[1])/s)+pad*2,nz=Math.ceil((bb[5]-bb[2])/s)+pad*2,N=nx*ny*nz,ox=bb[0]-pad*s,oy=bb[1]-pad*s,oz=bb[2]-pad*s;
  const F=new Float32Array(N),C=[0,1,2].map(()=>new Float32Array(N));
  list.forEach(m=>{const cols=new Array(nx*ny),P=m.pos,I=m.idx,e=1e-5*s;for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ax=(P[a*3]-ox)/s-.5+.00131,ay=(P[a*3+1]-oy)/s-.5+.00217,bx=(P[b*3]-ox)/s-.5+.00131,by=(P[b*3+1]-oy)/s-.5+.00217,cx=(P[c*3]-ox)/s-.5+.00131,cy=(P[c*3+1]-oy)/s-.5+.00217,ar=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(Math.abs(ar)<1e-12)continue;
      const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(nx-1,Math.floor(Math.max(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(ny-1,Math.floor(Math.max(ay,by,cy)));
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const w2=((bx-ax)*(y-ay)-(by-ay)*(x-ax))/ar,w0=((cx-bx)*(y-by)-(cy-by)*(x-bx))/ar,w1=1-w0-w2;if(w0<0||w1<0||w2<0)continue;const z=(w0*P[a*3+2]+w1*P[b*3+2]+w2*P[c*3+2]-oz)/s-.5;let r;
        if(m.sample&&m.uv)r=m.sample(w0*m.uv[a*2]+w1*m.uv[b*2]+w2*m.uv[c*2],w0*m.uv[a*2+1]+w1*m.uv[b*2+1]+w2*m.uv[c*2+1]);else if(m.col)r=[0,1,2].map(k=>w0*m.col[a*3+k]+w1*m.col[b*3+k]+w2*m.col[c*3+k]);else r=m.rgb||[1,1,1];
        (cols[y*nx+x]||(cols[y*nx+x]=[])).push([z,ar>0?1:-1,r])}}
    for(let q=0;q<cols.length;q++){const L=cols[q];if(!L)continue;L.sort((a,b)=>a[0]-b[0]);let w=0,st=null;for(const h of L){const was=w;w-=h[1];/* знизу вгору: входимо крізь грань, що дивиться вниз */if(was<=0&&w>0)st=h;else if(was>0&&w<=0&&st){const z0=st[0],z1=h[0];for(let z=Math.max(0,Math.floor(z0));z<=Math.min(nz-1,Math.ceil(z1));z++){const cv=Math.max(0,Math.min(1,Math.min(z+.5,z1)-Math.max(z-.5,z0)));if(!cv)continue;const i=z*nx*ny+q,r=z-z0<z1-z?st[2]:h[2],f=Math.max(F[i],cv);F[i]=f;for(let k=0;k<3;k++)C[k][i]=r[k]}st=null}}}});
  const W=new Float32Array(N);for(let i=0;i<N;i++)if(F[i]>0)W[i]=1;else for(let k=0;k<3;k++)C[k][i]=0;
  const R=Math.max(1,Math.round((opt.soft==null?.045:opt.soft)*n)),A=blur(blur(F.slice(),nx,ny,nz,1),nx,ny,nz,1);let S=A;if(list.length>1&&R>1){const D=blur(blur(F.slice(),nx,ny,nz,R),nx,ny,nz,Math.max(1,R-1));S=new Float32Array(N);for(let i=0;i<N;i++)S[i]=Math.max(A[i],D[i]*.985)}
  const cr=Math.max(2,Math.round(n*.03)),Wb=blur(W,nx,ny,nz,cr);for(let k=0;k<3;k++)C[k]=blur(C[k],nx,ny,nz,cr);
  /* surface nets */
  const iso=.5,vid=new Int32Array(N).fill(-1),pos=[],col=[],at=(x,y,z)=>S[(z*ny+y)*nx+x],cor=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){const v=cor.map(c=>at(x+c[0],y+c[1],z+c[2]));let m=0;for(let i=0;i<8;i++)if(v[i]>iso)m|=1<<i;if(m===0||m===255)continue;let px=0,py=0,pz=0,k=0;for(const[a,b]of ed){if((v[a]>iso)===(v[b]>iso))continue;const t=(iso-v[a])/(v[b]-v[a]);px+=cor[a][0]+(cor[b][0]-cor[a][0])*t;py+=cor[a][1]+(cor[b][1]-cor[a][1])*t;pz+=cor[a][2]+(cor[b][2]-cor[a][2])*t;k++}
    const i=(z*ny+y)*nx+x;vid[i]=pos.length/3;pos.push(ox+(x+px/k+.5)*s,oy+(y+py/k+.5)*s,oz+(z+pz/k+.5)*s);const w=Wb[i]||1e-9;for(let q=0;q<3;q++)col.push(C[q][i]/w)}
  const idx=[],Q=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?idx.push(a,b,c,a,c,d):idx.push(a,c,b,a,d,c)},I3=(x,y,z)=>vid[(z*ny+y)*nx+x];
  for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const a=at(x,y,z)>iso;if(a!==at(x+1,y,z)>iso)Q(I3(x,y-1,z-1),I3(x,y,z-1),I3(x,y,z),I3(x,y-1,z),a);if(a!==at(x,y+1,z)>iso)Q(I3(x-1,y,z-1),I3(x-1,y,z),I3(x,y,z),I3(x,y,z-1),a);if(a!==at(x,y,z+1)>iso)Q(I3(x-1,y-1,z),I3(x,y-1,z),I3(x,y,z),I3(x-1,y,z),a)}
  if(!idx.length)return null;const m={pos:new Float32Array(pos),idx:new Uint32Array(idx),col:new Float32Array(col)};relax(m,opt.relax==null?3:opt.relax);return m}
function links(m){if(m.nb)return m.nb;const n=m.pos.length/3,W=new Int32Array(n),H=new Map(),P=m.pos;/* вершини в одній точці (шви) — одна група */
  for(let i=0;i<n;i++){const k=Math.round(P[i*3]*2e4)+","+Math.round(P[i*3+1]*2e4)+","+Math.round(P[i*3+2]*2e4);let g=H.get(k);if(g===undefined)H.set(k,g=i);W[i]=g}
  const S=new Array(n);for(let i=0;i<n;i++)if(W[i]===i)S[i]=new Set();for(let t=0;t<m.idx.length;t+=3)for(let j=0;j<3;j++){const a=W[m.idx[t+j]],b=W[m.idx[t+(j+1)%3]];if(a!==b){S[a].add(b);S[b].add(a)}}
  m.nb={W,S:S.map(s=>s?Int32Array.from(s):null)};return m.nb}
function relax(m,it){const{S}=links(m),n=m.pos.length/3,T=new Float32Array(m.pos.length);for(let k=0;k<it*2;k++){const l=k%2?-.52:.5;for(let i=0;i<n;i++){const s=S[i];let x=0,y=0,z=0;if(s&&s.length){for(const j of s){x+=m.pos[j*3];y+=m.pos[j*3+1];z+=m.pos[j*3+2]}x=x/s.length-m.pos[i*3];y=y/s.length-m.pos[i*3+1];z=z/s.length-m.pos[i*3+2]}T[i*3]=m.pos[i*3]+l*x;T[i*3+1]=m.pos[i*3+1]+l*y;T[i*3+2]=m.pos[i*3+2]+l*z}m.pos.set(T)}}
/* ---------- ліпити: k — "pull" | "push" | "smooth"; c — точка, nrm — куди тягнути, r — радіус, f — сила. Повертає змінені вершини ---------- */
function sculpt(m,k,c,nrm,r,f,seen){const{W,S}=links(m),P=m.pos,n=P.length/3,r2=r*r,L=[];for(let i=0;i<n;i++){if(W[i]!==i)continue;const dx=P[i*3]-c[0],dy=P[i*3+1]-c[1],dz=P[i*3+2]-c[2],d=dx*dx+dy*dy+dz*dz;if(d<r2){const q=1-d/r2;L.push(i,q*q)}}
  const D=new Map();for(let a=0;a<L.length;a+=2){const i=L[a],w=L[a+1];if(k==="smooth"){const s=S[i];if(!s||!s.length)continue;let x=0,y=0,z=0;for(const j of s){x+=P[j*3];y+=P[j*3+1];z+=P[j*3+2]}const q=w*f;D.set(i,[(x/s.length-P[i*3])*q,(y/s.length-P[i*3+1])*q,(z/s.length-P[i*3+2])*q])}else{const q=w*f*(k==="push"?-1:1);D.set(i,[nrm[0]*q,nrm[1]*q,nrm[2]*q])}}
  if(!D.size)return 0;for(let i=0;i<n;i++){const d=D.get(W[i]);if(!d)continue;if(seen&&!seen.has(i))seen.set(i,[P[i*3],P[i*3+1],P[i*3+2]]);P[i*3]+=d[0];P[i*3+1]+=d[1];P[i*3+2]+=d[2]}return D.size}
const api={inside,subtract,softNormals,blend,links,sculpt,bbox};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.P3Hlyna=api;
})(typeof window!=="undefined"?window:globalThis);
