/* 🧍 Об'ємний герой з «Ательє героя»: той самий образ (тіло, крій, тканина), але зліплений у 3D.
   Руки, ноги, голова, хвіст, спідниця й плащ рухаються окремо, очі кліпають, рот говорить, брови показують настрій.
   Користуються МультСтудія й Простір 3D: doll() ліпить ляльку, gear() вдягає 3D-речі на намальованого героя, faceOf() оживляє йому обличчя.
   Одиниці ті самі, що в Ательє: герой заввишки близько 330, земля y=0, тут угору — плюс. */
import{BODY,bodyOf,SKIN,HAIRC,EYEC}from"../atelie/lialka.js";import{GRIP,D3}from"../atelie/trof.js";import{wear as trWear}from"./trofei3d.js";
import{tile,cell,pal,mix,lum}from"../atelie/tkanyna.js";
const PI=Math.PI,{sin,cos,min,max,abs,hypot,sqrt}=Math,lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>max(a,min(b,v)),tk=v=>(v||0)/10,INK="#1b1e28";
export const K=1/150;
const U=480,TS=512;
/* дрібність сіток: слабкому комп'ютеру вистачає грубіших */
export const LOD={k:1};const sg=n=>max(6,Math.round(n*LOD.k));

/* ---------- тканина: одна текстура на річ, без повторів за межами 0…1 (так вона переживає й збереження у GLB) ---------- */
const TX=new Map();
function fabTex(T,F,ey,ew){const emb=F.r==="emb",k=F.n+F.d+(F.c?F.c.join(""):F.p)+F.r+F.s+(emb?"@"+(ey|0)+"/"+(ew|0):"");let t=TX.get(k);if(t)return t;
 const c=document.createElement("canvas");c.width=c.height=TS;const x=c.getContext("2d"),q=TS/U;x.setTransform(q,0,0,q,0,0);
 if(emb){x.fillStyle=pal(F)[+F.d[0]];x.fillRect(0,0,U,U);const w=min([40,56,74][F.s],ew||99);x.imageSmoothingEnabled=w<60;x.drawImage(tile(F),U/2-w/2,(ey||60)-w/2,w,w)}
 else{const s=cell(F),P=x.createPattern(tile(F),"repeat"),z=s/(F.n===16?8:16);P.setTransform(new DOMMatrix([z,0,0,z,U/2-F.n*s/2,0]));x.fillStyle=P;x.fillRect(0,0,U,U)}
 t=new T.CanvasTexture(c);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(TX.size>60)TX.delete(TX.keys().next().value);TX.set(k,t);return t}

/* ---------- форми: {p,n,u,i} ---------- */
function weld(p,i,w,full){const n=new Float32Array(p.length);for(let t=0;t<i.length;t+=3){const a=i[t]*3,b=i[t+1]*3,c=i[t+2]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],X=uy*vz-uz*vy,Y=uz*vx-ux*vz,Z=ux*vy-uy*vx;for(const o of[a,b,c]){n[o]+=X;n[o+1]+=Y;n[o+2]+=Z}}
 if(full)for(let r=0;r<p.length/3;r+=w)for(let q=0;q<3;q++){const s=n[r*3+q]+n[(r+w-1)*3+q];n[r*3+q]=n[(r+w-1)*3+q]=s}
 for(let q=0;q<n.length;q+=3){const l=hypot(n[q],n[q+1],n[q+2])||1;n[q]/=l;n[q+1]/=l;n[q+2]/=l}return n}
function net(R,S,f){const p=[],u=[],i=[];for(let j=0;j<=R;j++)for(let s=0;s<=S;s++){const q=f(j/R,s/S,j);p.push(q[0],q[1],q[2]);u.push(q[3],q[4])}
 for(let j=0;j<R;j++)for(let s=0;s<S;s++){const a=j*(S+1)+s,b=a+S+1;i.push(a,b,b+1,a,b+1,a+1)}return{p,u,i,w:S+1}}
/* труба з перерізів, згори вниз: [y, пів ширини, пів глибини, зсув x, зсув z]; k — «квадратність» */
function loft(rows,o={}){const S=o.wave?o.seg||24:sg(o.seg||24),k=o.k||2,a0=o.a0??-PI,a1=o.a1??PI,ru=o.ru||max(...rows.map(r=>(r[1]+r[2])/2)),y0=o.y0??max(...rows.map(r=>r[0]));
 const g=net(rows.length-1,S,(j,s,J)=>{const r=rows[J],a=lerp(a0,a1,s);let x=sin(a),z=cos(a);if(k!==2){const q=(abs(x)**k+abs(z)**k)**(-1/k);x*=q;z*=q}const w=o.wave?o.wave(a,j):1;return[(r[3]||0)+r[1]*x*w,r[0],(r[4]||0)+r[2]*z*w,cl(.5+a*ru/U,0,1),cl((y0-r[0])/U+.012,0,1)]});
 g.n=weld(g.p,g.i,g.w,a0===-PI&&a1===PI);return g}
/* шапка-купол: до якої висоти сягає, каже lim(кут): 1 — маківка, −1 — підборіддя */
function cap(X,Y,Z,lim,o={}){const S=typeof lim==="number"?sg(o.seg||28):o.seg||28,R=typeof lim==="number"?sg(o.r||10):o.r||10,f=typeof lim==="number"?()=>lim:lim,pw=o.k;
 const g=net(R,S,(j,s)=>{const a=(s-.5)*2*PI,h=Math.acos(cl(f(a),-1,1))*j;let x=sin(h)*sin(a),y=cos(h),z=sin(h)*cos(a);if(pw){const q=(abs(x)**pw+abs(y)**pw+abs(z)**pw)**(-1/pw);x*=q;y*=q;z*=q}return[x*X,y*Y,z*Z,cl(.5+a*(X+Z)/2*(o.un||1)/U,0,1),cl(h*Y/U+.012,0,1)]});
 g.n=[];for(let i=0;i<g.p.length;i+=3){let x=g.p[i]/X,y=g.p[i+1]/Y,z=g.p[i+2]/Z;if(pw){x=Math.sign(x)*abs(x)**(pw-1);y=Math.sign(y)*abs(y)**(pw-1);z=Math.sign(z)*abs(z)**(pw-1)}x/=X;y/=Y;z/=Z;const l=hypot(x,y,z)||1;g.n.push(x/l,y/l,z/l)}return g}
const ball=(X,Y,Z,o)=>cap(X,Y??X,Z??X,-1,{seg:20,r:12,...o}),rbox=(X,Y,Z,k=6)=>cap(X,Y,Z,-1,{seg:32,r:16,k});
/* плоска фігура з товщиною: точки [x,y] за контуром */
function plate(T,pts,d,o={}){const sh=new T.Shape(pts.map(q=>new T.Vector2(q[0],q[1]))),G=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:o.b??1.5,bevelThickness:o.b??1.5,bevelSegments:2,curveSegments:8});G.translate(0,0,-d/2);const g=raw(G),x0=o.x0??0,y0=o.y0??max(...pts.map(q=>q[1]));for(let i=0;i<g.p.length/3;i++){g.u[i*2]=cl(.5+(g.p[i*3]-x0)/U,0,1);g.u[i*2+1]=cl((y0-g.p[i*3+1])/U+.012,0,1)}G.dispose();return g}
function raw(G,lu,lv){const a=G.attributes,g={p:[...a.position.array],n:[...a.normal.array],u:a.uv?[...a.uv.array]:new Array(a.position.count*2).fill(0),i:G.index?[...G.index.array]:[...Array(a.position.count).keys()]};if(lu)for(let i=0;i<g.u.length;i+=2){g.u[i]=.5+(g.u[i]-.5)*lu/U;g.u[i+1]=g.u[i+1]*lv/U}return g}
const bez=(p0,...c)=>{const P=[p0];let a=p0;for(const q of c){if(q.length===2){P.push(q);a=q;continue}const n=9,[x1,y1,x2,y2,x3,y3]=q.length===6?q:[lerp(a[0],q[0],2/3),lerp(a[1],q[1],2/3),lerp(q[2],q[0],2/3),lerp(q[3],q[1],2/3),q[2],q[3]];for(let i=1;i<=n;i++){const t=i/n,s=1-t;P.push([s*s*s*a[0]+3*s*s*t*x1+3*s*t*t*x2+t*t*t*x3,s*s*s*a[1]+3*s*s*t*y1+3*s*t*t*y2+t*t*t*y3])}a=P[P.length-1]}return P};
const Y=P=>P.map(q=>[q[0],-q[1]]); /* контур з Ательє (вниз — плюс) */

/* ---------- кошик: усе, що рухається разом, зливаємо в одну-дві сітки, щоб слабкий комп'ютер не спинявся ---------- */
class Bin{constructor(T,par){this.T=T;this.par=par;this.b=new Map();this.C=new T.Color();this.M=new T.Matrix4();this.N=new T.Matrix3();this.V=new T.Vector3();this.Q=new T.Quaternion();this.E=new T.Euler()}
 add(g,f,pos,rot,sc){const T=this.T,tx=f&&f.isTexture,gl=typeof f==="object"&&!tx?f:null,key=tx?f.uuid:gl?"g"+gl.c+gl.o+(gl.e||""):"c";let B=this.b.get(key);if(!B)this.b.set(key,B={p:[],n:[],u:[],c:[],i:[],tx:tx?f:null,gl});
  this.V.set(...(pos||[0,0,0]));this.Q.setFromEuler(this.E.set(...(rot||[0,0,0])));const s=Array.isArray(sc)?sc:[sc||1,sc||1,sc||1];this.M.compose(this.V,this.Q,new T.Vector3(...s));this.N.getNormalMatrix(this.M);const o=B.p.length/3,v=this.V,fl=s[0]*s[1]*s[2]<0;
  for(let i=0;i<g.p.length;i+=3){v.set(g.p[i],g.p[i+1],g.p[i+2]).applyMatrix4(this.M);B.p.push(v.x,v.y,v.z);v.set(g.n[i],g.n[i+1],g.n[i+2]).applyMatrix3(this.N).normalize();B.n.push(v.x,v.y,v.z)}
  if(tx)for(const q of g.u)B.u.push(q);else{const c=this.C.set(gl?gl.c:f);for(let i=0;i<g.p.length;i+=3)B.c.push(c.r,c.g,c.b)}
  for(let i=0;i<g.i.length;i+=3)B.i.push(g.i[i]+o,g.i[i+(fl?2:1)]+o,g.i[i+(fl?1:2)]+o);return this}
 done(){const T=this.T;for(const B of this.b.values()){const G=new T.BufferGeometry(),A=(k,a,n)=>G.setAttribute(k,new T.BufferAttribute(new Float32Array(a),n));A("position",B.p,3);A("normal",B.n,3);if(B.tx)A("uv",B.u,2);else if(!B.gl)A("color",B.c,3);G.setIndex(B.i);
   const m=B.tx?new T.MeshStandardMaterial({map:B.tx,roughness:.85,side:T.DoubleSide}):B.gl?Object.assign(new T.MeshStandardMaterial({color:B.gl.c,roughness:.12,transparent:B.gl.o<1,opacity:B.gl.o,depthWrite:B.gl.o>=1,emissive:B.gl.e?B.gl.c:"#000000",emissiveIntensity:B.gl.e||1}),{userData:{keep:1}}):new T.MeshStandardMaterial({vertexColors:true,roughness:.62,side:T.DoubleSide}),M=new T.Mesh(G,m);if(B.gl&&B.gl.o<1)M.renderOrder=3;this.par.add(M)}this.b.clear();return this.par}}

const cols=F=>[...new Set(F.d)].map(i=>pal(F)[+i]);
const grp=(T,par,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);par.add(g);return g};
const torus=(T,R,r,arc=2*PI,seg=28)=>raw(new T.TorusGeometry(R,r,r<2.5||LOD.k<1?6:8,sg(seg),arc),R*arc,r*6),rod=(T,a,b,h,s=16)=>raw(new T.CylinderGeometry(a,b,h,sg(s)),6*max(a,b),h),cone=(T,r,h,s=18)=>raw(new T.ConeGeometry(r,h,s),6*r,h);
const pipe=(T,P,r,n=16)=>raw(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(...q))),n,r,LOD.k<1?5:6,false));

/* ================= речі, спільні для ляльки й намальованого героя =================
   fr = {Ys,Yh,cx,sh,hi, rx(y), rz(y), k, X,Yr,Z — пів розміру голови, mine} */

/* убір: початок координат — центр голови */
function hat(T,bin,G,fr,up){const{X,Yr:H,Z}=fr,F=G.f,s=cols(F),t=(y,w)=>fabTex(T,F,y,w),k=G.k,hq=fr.hq,lo=o=>hq?{...o,k:5}:o,dome=(a,b,c,l)=>cap(a,b,c,l,hq?{k:4}:{}),c1=s[1]||s[0],y=up*H;
 if(k==="kep"){bin.add(dome(X*1.13,H*1.16,Z*1.13,.3),t(H*.62,X*.8),[0,y,0]).add(ball(4.5),mix(s[0],"#14102b",.2),[0,y+H*1.16,0]);
  bin.add(net2(X*.92,Z*.95,H),mix(c1,"#14102b",.22),[0,y+H*.36,Z*.66])}
 if(k==="sha"){bin.add(dome(X*1.13,H*1.24,Z*1.13,.3),t(H*.7,X*.6),[0,y,0]);const cf=mix(s[0],"#ffffff",.3);bin.add(loft([[H*.6,X*1.08,Z*1.08],[H*.58,X*1.2,Z*1.2],[H*.3,X*1.24,Z*1.24],[H*.24,X*1.17,Z*1.17],[H*.27,X*1.06,Z*1.06]],lo({seg:48,wave:a=>1+.018*cos(a*24)})),cf,[0,y,0]).add(ball(X*.24),s[1]||mix(s[0],"#ffffff",.4),[0,y+H*1.36,0])}
 if(k==="kap"){const w=1.35+.05*(G.v?G.v[2]:5);bin.add(loft([[H*.5,X*.8,Z*.8],[H*.47,X*w,Z*w*1.05],[H*.43,X*w,Z*w*1.05],[H*.44,X*.8,Z*.8]],hq?{ru:X,k:3}:{ru:X}),t(H*.62,X*.7),[0,y,0]).add(loft([[H*1.42,1,1],[H*1.5,X*.42,Z*.5],[H*1.46,X*.62,Z*.7],[H*1.1,X*.86,Z*.9],[H*.45,X*1.06,Z*1.06]],lo({})),t(H*.62,X*.7),[0,y,0]).add(loft([[H*.72,X*1.03,Z*1.03],[H*.7,X*1.08,Z*1.08],[H*.5,X*1.12,Z*1.12],[H*.46,X*1.05,Z*1.05]],lo({})),mix(c1,"#14102b",.3),[0,y,0])}
 if(k==="ban"){const P=Y(bez([0,0],[14,-26,46,-30,44,-4],[46,24,14,22,0,0])),q=plate(T,P,9,{b:4,x0:0});for(const z of[1,-1])bin.add(q,t(28),[X*.5,y+H*.95,Z*.32],[-.15,z>0?-.25:.25,-.2],[z,1,1]);bin.add(ball(9.5),c1,[X*.5,y+H*.95,Z*.32+4])}
 if(k==="nav"){bin.add(torus(T,1,.1,PI,30),s[0],[0,0,0],[0,0,0],[X*1.13,H*1.13,60]);for(const z of[-1,1])bin.add(rod(T,H*.36,H*.36,20,24),t(12,22),[z*X*1.08,-H*.04,0],[0,0,PI/2]).add(torus(T,H*.32,5),mix(s[0],"#14102b",.3),[z*(X*1.08-11),-H*.04,0],[0,PI/2,0])}
 if(k==="vin"){for(let i=0;i<14;i++){const a=i/14*2*PI,x=sin(a)*X*1.07,z=cos(a)*Z*1.09,h=y+H*(.44+.05*cos(a)),r=i%2?8.5:10.5;bin.add(ball(10,3.5,6),"#2f9e44",[x*1.02,h-7,z*1.02],[0,a,.5]);for(let p=0;p<5;p++){const A=p*1.257+i;bin.add(ball(r*.55,r*.55,r*.34,{seg:8,r:6}),s[i%s.length],[x+cos(A)*r*.6*cos(a),h+sin(A)*r*.6,z-cos(A)*r*.6*sin(a)],[0,a,0])}bin.add(ball(r*.36,r*.36,r*.36,{seg:8,r:6}),"#ffd43b",[x+sin(a)*3.5,h,z+cos(a)*3.5])}
  for(const z of[-1,1])for(let i=0;i<3;i++)bin.add(ribbon(H*(1.45+i*.12),7),s[i%s.length],[z*X*(.62+i*.16),y+H*.36,-Z*(.95-i*.22)],[.1,0,z*.08])}
 if(k==="kor"){const n=5,w=X*.86,z=Z*.86,zz=a=>{const q=((a+PI)/(2*PI)*n)%1;return 1-abs(q-.5)*2};bin.add(net(6,60,(j,s1)=>{const a=(s1-.5)*2*PI,h=lerp(H*(.86+.62*zz(a)),H*.62,j),r=1+.16*(h/H-.62);return[sin(a)*w*r,h,cos(a)*z*r,.5+a*w/U,(H*1.5-h)/U]}),t(H*.62,X*.5),[0,y,0]).add(loft([[H*.7,w*1.02,z*1.02],[H*.68,w*1.07,z*1.07],[H*.58,w*1.07,z*1.07],[H*.56,w*1.01,z*1.01]]),"#ffd43b",[0,y,0]);for(let i=0;i<n;i++){const a=(i+.5)/n*2*PI-PI;bin.add(ball(5.5),"#ffd43b",[sin(a)*w*1.15,y+H*1.52,cos(a)*z*1.15])}}
 if(k==="sho"){const r=max(X,H)*1.34;bin.add(ball(r,r,r,{seg:32,r:20}),{c:"#cfeaff",o:.2},[0,H*.04,0]).add(torus(T,r*.8,8),s[0],[0,-r*.62,0],[PI/2,0,0]).add(torus(T,r*1.01,3.4,PI*.64,40),s[0],[0,H*.04,0],[0,PI/2,0]);for(const z of[-1,1])bin.add(rod(T,17,17,18,20),t(12,22),[z*r,0,0],[0,0,PI/2]);bin.add(rod(T,2.4,2.4,30),INK,[r*.72,r*.86,0],[0,0,-.5]).add(ball(6),s[1]||"#fa5252",[r*.8,r*.86+15,0])}}
/* козирок */
function net2(w,l,H){const g=net(4,18,(j,s)=>{const a=(s-.5)*PI*.94,r=j;return[sin(a)*w*lerp(.86,.96,r),-r*r*H*.13,cos(a)*lerp(.32,1.12,r)*l-l*.18,0,0]});g.n=weld(g.p,g.i,g.w);return g}
const ribbon=(l,w)=>{const g=net(8,2,(j,s)=>[(s-.5)*w*(1+j*.3),-l*j,-sin(j*3)*7,0,0]);g.n=weld(g.p,g.i,g.w);return g};
/* смужка зубчастої корони й стрічки мають плоскі нормалі від weld */
{const n0=net;/* корона без n: дораховуємо в кошику */const add=Bin.prototype.add;Bin.prototype.add=function(g,...a){if(!g.n)g.n=weld(g.p,g.i,g.w,true);return add.call(this,g,...a)}}

/* спина: лямки, плащ, крила… cp — рухома група плаща чи крил */
function back(T,body,bin,G,fr,A){const k=G.k,F=G.f,v=G.v||[],s=cols(F),{Ys,Yh,cx,sh}=fr,zb=y=>-fr.rz(y),t=(y,w)=>fabTex(T,F,y,w);
 if(k==="pla"){const y1=lerp(Yh-6,14,tk(v[0])),w=sh+12+tk(v[2])*46,L=Ys-y1,g=grp(T,body,cx,Ys-4,0),b=new Bin(T,g),D=fr.rz(Ys-20);
  const q=net(14,30,(j,s1)=>{const m=fr.mine?1.42:1.75,a=lerp(-m,m,s1),W=lerp(sh*(fr.mine?1.02:.9),w+(fr.mine?16:0),j**.8),dz=lerp(D*1.02,D*1.25+18+tk(v[2])*22,j),rp=1+.09*sin(a*7)*j;return[sin(a)*W*rp,-L*j+(j<.08?3:0),-cos(a)*dz*rp-(j>.05?3:0)+(abs(a)>1.5?2:0),.5-a*lerp(sh,w,.6)/U,L*j/U+.012]});b.add(q,t(L*.55));b.done();A.cape=g;
  bin.add(loft([[Ys+7,sh*.5,fr.rz(Ys)*.62],[Ys+4,sh*.66,fr.rz(Ys)*.86],[Ys-6,sh*.94+4,fr.rz(Ys-6)+6],[Ys-15,sh*.98+6,fr.rz(Ys-12)+8]],{k:fr.k}),t(L*.55),[cx,0,0]).add(ball(7,7,4),"#ffd43b",[cx,Ys-10,fr.rz(Ys-10)+9])}
 if(k==="kry"){const q=(.8+tk(v[2])*.55)*cl(sh/45,.8,1.2),P=Y(bez([0,0],[26,-66,92,-92,122,-62],[116,-40,112,-26,96,-14],[108,2,98,18,78,22],[78,42,50,56,28,44],[8,34,0,14])),pl=plate(T,P,3,{x0:60,y0:80});A.wings=[];for(const z of[-1,1]){const g=grp(T,body,cx+z*sh*.3,Ys-30,zb(Ys-30)-3),b=new Bin(T,g);b.add(pl,t(62),[0,0,0],[0,0,0],[z*q,q,1]);for(const[x,y]of[[96,14],[78,-22]])b.add(pipe(T,[[8,-6,2.6],[x*.55,y*.4-1,3.4],[x-6,y,2.6]],1.5,8),mix(s[0],"#14102b",.4),[0,0,0],[0,0,0],[z*q,q,1]).add(pipe(T,[[8,-6,-2.6],[x*.55,y*.4-1,-3.4],[x-6,y,-2.6]],1.5,8),mix(s[0],"#14102b",.4),[0,0,0],[0,0,0],[z*q,q,1]);b.done();A.wings.push([g,z])}}
 if(k==="nap"){const w=sh*.86,h=(Ys-Yh)*.5,y=lerp(Ys,Yh,.46),d=22,z=zb(y)-d*.8;bin.add(rbox(w,h,d),t(h*.6),[cx,y,z]).add(rbox(w*.66,h*.36,8),mix(s[1]||s[0],"#14102b",.12),[cx,y-h*.42,z-d]).add(torus(T,9,3),INK,[cx,y+h+3,z]);A.dep=d}
 if(k==="jet"){A.fire=A.fire||[];for(const z of[-1,1]){const x=cx+z*sh*.42,y=lerp(Ys,Yh,.4),q=zb(y)-13;bin.add(rod(T,14,14,54,20),t(34,26),[x,y,q]).add(ball(14,15,14),s[1]||s[0],[x,y+27,q]).add(rod(T,8,13,14,16),"#495057",[x,y-33,q]);const f=grp(T,body,x,y-40,q);new Bin(T,f).add(cone(T,11,44),{c:"#ff922b",o:.95,e:.9},[0,-20,0],[PI,0,0]).add(cone(T,6,28),{c:"#ffe066",o:1,e:1},[0,-13,0],[PI,0,0]).done();f.visible=false;A.fire.push(f)}bin.add(rbox(sh*.3,12,6),"#adb5bd",[cx,lerp(Ys,Yh,.4),zb(Ys-40)-9])}
 if(k==="nap"||k==="jet"){const c=s[1]||mix(s[0],"#14102b",.35);for(const z of[-1,1]){const x=z*sh*.58,P=[];for(let i=0;i<=8;i++){const a=i/8,y=a<.5?lerp(Ys-(Ys-Yh)*.62,Ys-8,a*2):a<.75?Ys+3:Ys-8;P.push(a)}const y1=lerp(Ys,Yh,.62),ze=y=>fr.surf(x,y)+3.5;const Q=[];for(let i=0;i<=5;i++){const y=lerp(y1,Ys-9,i/5);Q.push([cx+x,y,ze(y)])}Q.push([cx+x*.98,Ys+4,2]);Q.push([cx+x,Ys-12,-fr.surf(x,Ys-12)-3]);const Lw=[[cx+x,y1,ze(y1)],[cx+z*(fr.rx(y1)+4),y1-5,0],[cx+x*.8,y1-4,-fr.surf(x,y1)-2]];bin.add(pipe(T,Q,4.6),c).add(pipe(T,Lw,3.4,10),c)}}
 if(k==="sha"){const bx=fr.k>3,w=bx?sh*.98:min(sh*.86,fr.X*.8),z=bx?fr.rz(Ys)*1.02:max(fr.rz(Ys)*.86,w*.62),l=lerp(24,96,tk(v[0])),d=bx?-8:0;bin.add(loft([[Ys+12+d,w*.72,z*.8],[Ys+11+d,w,z*1.02],[Ys+2+d,w*1.12,z*1.16],[Ys-8+d,w*1.04,z*1.1],[Ys-10+d,w*.72,z*.8]],{k:bx?4:2}),t(l*.4,24),[cx,0,0]);const g=grp(T,body,cx-w*.42,Ys-4,z*1.1),b=new Bin(T,g);b.add(rbox(12,l/2+4,3.6,5),t(l*.4,22),[0,-l/2,1]);for(let i=0;i<4;i++)b.add(rod(T,2,2,9,8),s[1]||s[0],[-9+i*6,-l-7,1]);b.done();A.scarf=g}}
/* спідниця: група, що гойдається */
function skirt(T,body,G,fr,y0,y1,fl,ey,A){const g=grp(T,body,fr.cx,y0,0),b=new Bin(T,g),w0=fr.rx(y0)+4,z0=fr.rz(y0)+4,L=y0-y1,w1=fr.hi+5+fl*L/60,zq=max(.8,z0/w0),n=12,rows=[];for(let i=0;i<=n;i++){const j=i/n,q=sin(min(1,j*1.5)*PI/2)*.25+j*.75;rows.push([-L*j,lerp(w0,max(w1,w0+2),q),lerp(z0,max(w1*zq,z0+4),q)])}
 b.add(loft(rows,{seg:54,wave:(a,j)=>1+.055*sin(a*9)*j}),fabTex(T,G.f,L*.58,w1*1.2));b.done();A.skirts.push(g);A.sl=max(A.sl||0,L);return g}

/* річ у руці: початок — долоня, угору — плюс */
function hand(T,g,G,fr,A,up){const k=G.k,b=new Bin(T,g),F=G.f,s=F?cols(F):[],t=(y,w)=>fabTex(T,F,y,w);
 if(k==="myach"){const q=ball(21,21,21,{seg:28,r:18,un:1});b.add(q,t(33,38),[0,-17,6]);b.done()}
 if(k==="par"){const D=max(0,hypot(up.x,up.y)-108),R=96;g.rotation.order="ZXY";A.tilt=Math.atan2(up.x,up.y)*(up.k||.92);b.add(rod(T,2.6,2.6,124+D,10),"#dee2e6",[0,51+D/2,0]).add(torus(T,7,3,PI,14),INK,[-7,-11,0],[0,0,PI]).add(net(9,48,(j,q)=>{const a=(q-.5)*2*PI,h=PI/2*.94*j,sc=1-.13*abs(sin(a*4))*0;return[sin(a)*R*sin(h),108+D+66*cos(h)-(j>.9?0:0)+(j===1?6*abs(sin(a*4)):0),cos(a)*R*sin(h)*sc,.5+a*R*sin(h)*.55/U,(1-cos(h))*66/U+j*50/U]}),t(56,46)).add(cone(T,4,14,10),INK,[0,179+D,0]);for(let i=0;i<8;i++){const a=i/8*2*PI+PI/8*0,P=[];for(let j=0;j<=6;j++){const h=PI/2*.94*j/6;P.push([sin(a)*(R+1)*sin(h),108+D+67*cos(h),cos(a)*(R+1)*sin(h)])}b.add(pipe(T,P,1.1,12),mix(s[0],"#14102b",.45))}b.done()}
 if(k==="lih"){b.add(rod(T,8,8,38,18),t(18,14),[0,2,10],[PI/2,0,0]).add(raw(new T.CylinderGeometry(14,9,14,20)),"#ffe066",[0,2,35],[PI/2,0,0]).add(ball(12,12,3),{c:"#fff9db",o:1,e:1},[0,2,41]);b.done();const q=grp(T,g,0,2,42);new Bin(T,q).add(raw(new T.CylinderGeometry(10,52,170,24,1,true)),{c:"#fff3b0",o:.26,e:.7},[0,0,85],[-PI/2,0,0]).done();A.beam=q}
 if(k==="pal"){b.add(rod(T,2.6,3.2,66,10),"#ffffff",[0,16,0]).add(ball(4),INK,[0,-17,0]);b.done();const P=[];for(let i=0;i<10;i++){const r=i%2?9:21,a=i*PI/5+PI/2;P.push([cos(a)*r,sin(a)*r])}const q=grp(T,g,0,62,0);new Bin(T,q).add(plate(T,P,6,{b:2.4}),t(21,30)).done();A.star=q;const e=grp(T,g,0,58,0);const B=new Bin(T,e);for(let i=0;i<4;i++){const a=i*1.6;B.add(ball(3,3,3,{seg:8,r:6}),{c:"#ffe066",o:1,e:1},[cos(a)*30,sin(a*2)*12,sin(a)*30])}B.done();A.spark=e}
 if(k==="pra"){b.add(rod(T,2.8,2.8,124,10),"#f4d8a8",[0,44,0]).add(ball(4.5),"#ffd43b",[0,108,0]);b.done();const q=grp(T,g,2,82,0);new Bin(T,q).add(net(8,16,(j,q1)=>[q1*68,21-42*j,sin(q1*5)*6*q1,.5+(q1*68-34)/U,j*42/U+.012]),t(21,36)).done();A.flag=q}}
/* предмет із рюкзака: картонка з малюнком з обох боків */
function card(T,par,im,w0,x,y,z,ry){const w=im.width||im.naturalWidth,h=im.height||im.naturalHeight,s=w0/max(w,h),c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0);const t=new T.CanvasTexture(c);t.flipY=false;t.colorSpace=T.SRGBColorSpace;const g=grp(T,par,x,y,z);
 const G=new T.PlaneGeometry(w*s,h*s),u=G.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,1-u.getY(i));const m=new T.MeshStandardMaterial({map:t,transparent:true,alphaTest:.35,side:T.DoubleSide,roughness:.7});for(const q of[-2,0,2]){const M=new T.Mesh(G,m);M.position.z=q;g.add(M)}if(ry)g.rotation.y=ry;return{g,h:h*s,w:w*s}}
function item(T,I,fr,at){const z=I.z??5,pl=I.pl||"hand",im=I.im;if(!im)return;
 if(pl==="hand"){const q=card(T,at.hold,im,38+z*9,0,0,8);q.g.position.y=q.h*.22}
 else if(pl==="chest")card(T,at.body,im,fr.sh*1.5*(.55+z*.09),fr.cx,lerp(fr.Ys,fr.Yh,.52),fr.rz(lerp(fr.Ys,fr.Yh,.52))+7);
 else if(pl==="spyna")card(T,at.body,im,fr.sh*4.2*(.55+z*.09),fr.cx,lerp(fr.Ys,fr.Yh,.4),-fr.rz(lerp(fr.Ys,fr.Yh,.4))-9);
 else{const q=card(T,at.head,im,fr.X*2.5*(.55+z*.09),0,0,0);q.g.position.y=fr.Yr*.92+q.h*.42}}

/* ---------- трофеї з інших ігор ---------- */
/* місце, зайняте трофеєм, звільняємо від звичайної речі; on — самі трофеї */
const noTr=w=>{const on={...(w.tr&&w.tr.on||{})};for(const p in on)if(!D3.includes(on[p].k)&&!on[p].im)delete on[p];const o={...w,on};if(on.head)o.head=null;if(on.hand)o.hand=null;if(on.back)o.back=null;return o};
const HK=t=>t?{fririder:"sho",kodstudiia:"nav"}[t.k]||"kor":"";
/* річ розміром size: об'ємна модель або фігурка з малюнка. Повертає групу, ширину й висоту */
function trof(T,par,t,size,A){const g=grp(T,par);let w,h,d=6;if(D3.includes(t.k)){const r=trWear(T,t.k);r.g.scale.setScalar(size);g.add(r.g);const b=new T.Box3().setFromObject(r.g.children[0]),v=b.getSize(new T.Vector3()),q=new T.Vector3();par.getWorldScale(q);const f=size/max(v.x,v.y,1e-6);w=v.x*f;h=v.y*f;d=v.z*f;r.g.traverse(o=>{if(!o.isMesh)return;const m=o.material;m.userData.keep=1;/* у шоломі візор піднято: обличчя має бути видно */if(t.k==="fririder"&&(m.transparent||[0x1b1e30,0x2b86ee].includes(m.color.getHex())))o.visible=false});(A.tk||(A.tk=[])).push(r.tick)}
A.n=(A.n||0)+1;
 if(!D3.includes(t.k)){const im=t.im,s=size/max(im.width,im.height),c=document.createElement("canvas");c.width=im.width;c.height=im.height;c.getContext("2d").drawImage(im,0,0);w=im.width*s;h=im.height*s;const x=new T.CanvasTexture(c);x.flipY=false;x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;const P=[],N=[],V=[],I=[],n=9;d=max(6,size*.13);for(let i=0;i<n;i++){const z=(i/(n-1)-.5)*d,o=P.length/3;for(const[a,b]of[[0,0],[1,0],[1,1],[0,1]]){P.push((a-.5)*w,(b-.5)*h,z);N.push(0,0,i<n/2?-1:1);V.push(a,1-b)}I.push(o,o+1,o+2,o,o+2,o+3)}const G=new T.BufferGeometry(),B=(k,a,q)=>G.setAttribute(k,new T.BufferAttribute(new Float32Array(a),q));B("position",P,3);B("normal",N,3);B("uv",V,2);G.setIndex(I);const M=new T.MeshStandardMaterial({map:x,alphaTest:.5,side:T.DoubleSide,roughness:.55});M.userData.keep=1;g.add(new T.Mesh(G,M))}
 return{g,w,h,d}}
const tz=t=>.55+(t.z??5)*.09;
/* at = {head, body, hold}; e — товщина одягу */
function trofs(T,on,fr,at,A,e){const{X,Yr:H,Z}=fr;let t;
 if((t=on.head)&&at.head){const k=t.k,m=tz(t);if(k==="kodstudiia"){const q=trof(T,at.head,t,X*2.9*m,A);q.g.position.set(0,H*.16,0)}else if(k==="fririder"){const q=trof(T,at.head,t,max(X,H)*(fr.hq?3.3:2.75)*m,A);q.g.position.set(0,H*.1,0)}else if(k==="dvobii"){const q=trof(T,at.head,t,X*2.05*m,A);q.g.position.y=H*.52+q.h*.5}else{const q=trof(T,at.head,t,X*1.6*m,A);q.g.position.y=H*.86+q.h*.5}}
 if((t=on.hand)&&at.hold){const g=GRIP[t.k]||[.5,.72],q=trof(T,at.hold,t,(38+(t.z??5)*9)*(g[2]||1),A);q.g.position.set((.5-g[0])*q.w,(g[1]-.5)*q.h,8)}
 if((t=on.chest)&&at.body){const q=trof(T,at.body,t,max(fr.sh,30)*1.45*tz(t),A),y=lerp(fr.Ys,fr.Yh,.58),z=fr.rz(y)+e+q.d*.5+2;q.g.position.set(fr.cx,y,z);const b=new Bin(T,at.body);for(const s of[-1,1])b.add(pipe(T,[[fr.cx+s*fr.sh*.4,fr.Ys+4+e*.4,2],[fr.cx+s*fr.sh*.34,fr.Ys-10,fr.surf(s*fr.sh*.34,fr.Ys-12)+e+3],[fr.cx+s*3,y+q.h*.42,z+1]],1.9,12),"#ffd43b");b.done()}
 if((t=on.back)&&at.body){const q=trof(T,at.body,t,max(fr.sh,34)*3.4*tz(t),A),y=lerp(fr.Ys,fr.Yh,.34);q.g.position.set(fr.cx-fr.sh*.6,y,-fr.rz(y)-e-q.d*.5-3);q.g.rotation.set(0,PI,-.34)}}
/* ================= лялька ================= */
const HUP={kid:0,robot:.2,zvir:.2},COV={kep:1,sha:1,kap:1,sho:1},HOLD={par:2.05,lih:.5,pal:.9,pra:1,myach:.35,item:.6};
export function doll(T,L,o={}){const h=BODY[L.h]?L.h:"kid",b=L.b||{},B=bodyOf(h,b),w=noTr(L.w||{}),tr=w.on,ro=h==="robot",zv=h==="zvir",sk=SKIN[h][(b.c|0)%6],met=ro?mix(sk,"#14102b",.3):sk,hc=HAIRC[(b.hc|0)%HAIRC.length],ey=EYEC[(b.ey|0)%6];
 const Yh=B.leg,Ys=B.leg+B.tor,Yw=lerp(Ys,Yh,.6),dz={kid:.7,robot:.78,zvir:.88}[h],kq=ro?5:2.3,rx=y=>{const t=cl((Ys-y)/(Ys-Yh),0,1);return t<.6?lerp(B.sh,B.wa,t/.6*(2-t/.6)):lerp(B.wa,B.hi,(t-.6)/.4)},rz=y=>max(rx(y),B.wa*.98)*dz;
 const X=B.hx,H=B.hy,Z=B.hx*(ro?.82:zv?.92:.94),fr={Ys,Yh,cx:0,sh:B.sh,hi:B.hi,rx,rz,k:kq,X,Yr:H,Z,hq:ro,surf:(x,y)=>rz(y)*max(.05,1-abs(x/rx(y))**kq)**(1/kq)};
 const A={skirts:[],hold:tr.hand?"item":w.hand&&(w.hand.k!=="item"||!w.hand.pl||w.hand.pl==="hand")?w.hand.k:null},root=new T.Group();root.scale.setScalar(K);const body=grp(T,root),bb=new Bin(T,body),ft=(F,y,q)=>fabTex(T,F,y,q);
 const T1=w.top,Bt=w.bot,S=w.shoe,pants=Bt&&/sht|sho|shr/.test(Bt.k),lw=B.legW/2,drk=c=>mix(c,"#14102b",.28);
 /* тулуб: e — запас на товщину одягу */
 const tor=(e,y1,q={})=>{const R=[],n=q.nk??14,up=e*.5;if(q.y0==null){R.push([Ys+5+up,n,n*.9],[Ys+2+up,B.sh*.66,rz(Ys)*.7],[Ys-3+up*.6,B.sh*.88+e*.7,rz(Ys)*.92+e*.7]);for(let y=Ys-11;y>y1+4;y-=10)R.push([y,rx(y)+e+(y<Yw?(q.fl||0)*(Yw-y)/60:0),rz(y)+e+(y<Yw?(q.fl||0)*(Yw-y)/60:0)])}else for(let y=q.y0;y>y1+4;y-=8)R.push([y,rx(y)+e,rz(y)+e]);const f=y1<Yw?(q.fl||0)*(Yw-y1)/60:0;R.push([y1,rx(y1)+e+f,rz(y1)+e+f]);if(q.shut)R.push([y1-3,rx(y1)*.6,rz(y1)*.6],[y1-4,1,1]);return loft(R,{k:kq,seg:32,y0:Ys})};
 bb.add(tor(0,Yh-6,{shut:1}),sk).add(rod(T,ro?16:13,ro?18:15,26),ro?met:sk,[0,Ys+4,0]);
 if(zv&&!T1)bb.add(ball(B.wa*.66,B.tor*.36,14),mix(sk,"#ffffff",.55),[0,lerp(Ys,Yh,.62),rz(lerp(Ys,Yh,.62))-9]);
 if(ro&&!T1){const y=Ys-43;bb.add(rbox(26,17,4),"#171b2c",[0,y,rz(y)]);["#ff6b6b","#ffd43b","#69db7c"].forEach((c,i)=>bb.add(ball(4.5),{c,o:1,e:.7},[-13+i*13,y,rz(y)+4]))}
 if(h==="kid"&&!T1)bb.add(tor(1.4,Yh+14,{nk:19}),"#ffffff");if(h==="kid"&&!Bt&&!(T1&&T1.k==="suk"))bb.add(tor(2,Yh-9,{y0:Yh+18,shut:1}),"#ffffff");
 const tE=T1?3+tk(T1.v[2])*6:0,tY=T1?T1.k==="suk"?1e3:lerp(Yh+22,Yh-B.leg*.36,tk(T1.v[0])):1e3,out=T1&&T1.k!=="suk"&&tY<Yh+15;/* верх навипуск */
 if(pants){const e=out?max(1.2,tE-2):max(4+tk(Bt.v[2])*4,tE+1.4);bb.add(tor(e,Yh-13,{y0:Yh+(out?14:20),shut:1}),ft(Bt.f,30));if(!out)bb.add(tor(e+1.4,Yh+13,{y0:Yh+22}),drk(pal(Bt.f)[+Bt.f.d[0]]))}
 if(Bt&&Bt.k==="spi"){const y=out?tY+2:Yh+20,e=T1?tE-(out?1.5:-1.5):1;skirt(T,body,Bt,{...fr,rx:q=>rx(q)+e-4+(out?0:1),rz:q=>rz(q)+e-4+(out?0:1)},y,min(y-22,lerp(Yh-16,14,tk(Bt.v[0]))),6+tk(Bt.v[2])*38,0,A);if(!out)bb.add(tor(e+2,Yh+13,{y0:Yh+22}),drk(pal(Bt.f)[+Bt.f.d[0]]))}
 const sleeve=T1&&T1.v[1]>=0;
 if(T1){const v=T1.v,k=T1.k,e=3+tk(v[2])*6,s=cols(T1.f);
  if(k==="suk"){skirt(T,body,T1,fr,Yw-4,lerp(Yh-16,10,tk(v[0])),6+tk(v[2])*36,0,A);bb.add(tor(3,Yw-9,{nk:20}),ft(T1.f,(Ys-Yw)*.6,B.sh*1.2)).add(tor(4.6,Yw-9,{y0:Yw+2}),mix(s[1]||s[0],"#14102b",.15))}
  else{const y1=lerp(Yh+22,Yh-B.leg*.36,tk(v[0])),W=lum(s[0])>.5?mix(s[0],"#14102b",.35):mix(s[0],"#ffffff",.55),zf=(x,y)=>fr.surf(x,y)+e,tq=ft(T1.f,(Ys-y1)*.52,B.sh*1.5);
   bb.add(tor(e,y1,{nk:k==="mai"?25:k==="tee"?18:19,fl:tk(v[2])*5}),tq);bb.add(tor(e+.9,y1-1,{y0:y1+5}),drk(s[0]));const nz=rz(Ys)*.62;
   if(k==="tee"||k==="mai")bb.add(torus(T,1,.1),W,[0,Ys+4+e*.5,1],[PI/2,0,0],[k==="mai"?26:19,(k==="mai"?26:19)*.9,28]);
   if(k==="sor"){for(let y=Ys-24;y>y1+6;y-=19)bb.add(ball(3.6,3.6,2.4),"#ffffff",[0,y,zf(0,y)+1]);bb.add(rbox(1.2,(Ys-y1)/2-6,1.2),drk(s[0]),[0,(Ys+y1)/2-4,zf(0,(Ys+y1)/2)]);for(const z of[-1,1])bb.add(plate(T,[[0,0],[z*23,6],[z*19,22],[z*3,16]].slice()[z>0?"slice":"reverse"](),3,{b:1.4}),W,[0,Ys-13,zf(0,Ys-8)*.86],[-.42,z*.28,0])}
   if(k==="hud"){bb.add(raw(new T.TorusGeometry(1,.34,10,26),150,60),tq,[0,Ys+4,-4],[PI/2-.28,0,0],[25,nz*.95,26]).add(ball(26,17,13),tq,[0,Ys-6,-rz(Ys-6)-e-1]);for(const z of[-1,1])bb.add(pipe(T,[[z*9,Ys-6,zf(9,Ys-14)+1],[z*10,Ys-24,zf(10,Ys-24)+1.6],[z*10,Ys-42,zf(10,Ys-42)+1.6]],1.7,8),"#ffffff").add(ball(3.2),"#ffffff",[z*10,Ys-44,zf(10,Ys-44)+1.6]);
    const p=lerp(Ys,y1,.76),W2=B.sh*.6,hh=min(13,(Ys-y1)*.12);if(hh>5)bb.add(loft([[p+hh,rx(p)*.55+e,1],[p+hh-.1,rx(p)+e+2.4,rz(p)+e+2.4],[p-hh,rx(p)+e+2.4,rz(p)+e+2.4],[p-hh-.1,rx(p)+e,rz(p)+e]].slice(1),{k:kq,a0:-.62,a1:.62,seg:10,y0:Ys}),tq)}
   if(k==="kur"){const n=9;for(let i=0;i<n;i++){const ya=lerp(Ys-10,y1+2,i/n),yb=lerp(Ys-10,y1+2,(i+1)/n);bb.add(pipe(T,[[0,ya,zf(0,ya)+.6],[0,yb,zf(0,yb)+.6]],2.6,2),"#ffd43b")}bb.add(rbox(3.4,5.5,2),"#ffd43b",[0,Ys-26,zf(0,Ys-26)+3]).add(raw(new T.TorusGeometry(1,.3,10,26)),mix(s[1]||s[0],"#14102b",.25),[0,Ys+4,0],[PI/2-.1,0,0],[24,nz*.95,26]);for(const z of[-1,1]){const p=lerp(Ys,y1,.66),q=B.sh*.6;bb.add(pipe(T,[[z*q*.55,p,zf(q*.55,p)+.4],[z*q,p-11,zf(q,p-11)+.4]],1.5,4),drk(s[0]))}}}}
 if(w.back)back(T,body,bb,w.back,{...fr,rz:y=>rz(y)+(T1?3+tk(T1.v[2])*6:0),surf:(x,y)=>fr.surf(x,y)+(T1?3+tk(T1.v[2])*6:0),sh:B.sh+(T1?2:0)},A);
 bb.done();
 /* хвіст */
 let tail=null;if(zv){tail=grp(T,body,0,Yh+12,-rz(Yh+12)+4);const q=new Bin(T,tail),st=b.st||"kit",lt=mix(sk,"#ffffff",.6);
  if(st==="kit")q.add(pipe(T,[[0,0,0],[0,2,-26],[4,24,-42],[2,56,-36],[-6,74,-44]],8.5,22),sk).add(ball(8.5),mix(sk,"#14102b",.2),[-6,74,-44]);
  if(st==="lys")q.add(ball(17,17,42),sk,[0,20,-36],[.75,0,0]).add(ball(13,13,18),"#ffffff",[0,45,-61],[.75,0,0]);if(st==="zai")q.add(ball(16),lt,[0,2,-10]);if(st==="ved")q.add(ball(12),sk,[0,0,-6]);
  if(st==="pes")q.add(pipe(T,[[0,0,0],[0,12,-20],[2,36,-28]],7,14),sk).add(ball(7),sk,[2,36,-28]);if(st==="drak"){q.add(pipe(T,[[0,0,0],[0,-18,-26],[0,-24,-54],[4,-8,-80]],10,20),sk).add(cone(T,14,22,4),mix(sk,"#ff922b",.55),[4,-2,-88],[-1.1,0,0])}q.done()}
 /* ноги */
 const leg=z=>{const g=grp(T,body,z*B.hip,Yh-4,0),q=new Bin(T,g),len=B.leg-4,f=B.foot;q.add(loft([[8,lw*.7,lw*.7],[3,lw,lw],[-len+14,lw*.92,lw*.92],[-len+6,lw*.8,lw*.8]]),met);if(ro)for(let y=14;y<len-22;y+=13)q.add(torus(T,lw*.98,1.7,2*PI,16),mix(met,"#14102b",.35),[0,-y,0],[PI/2,0,0]);
  const boot=S&&(S.k==="cho"||S.k==="rak"),shc=S?S.k==="san"?sk:null:h==="kid"?"#ffffff":ro?mix(sk,"#14102b",.45):sk,FX=f*.58,FZ=f*.98,foot=(g1,c,e=0)=>q.add(cap(FX+e,17+e,FZ+e,0,{seg:22,r:7}),c,[z*2,-len+1,f*.32]);if(shc)foot(0,shc);
  if(S){const s=cols(S.f),t=(y,x)=>ft(S.f,y,x),sole=(hh,c)=>q.add(rbox(FX+3,hh/2,FZ+3,5),c,[z*2,-len+hh/2-2,f*.32]);
   if(S.k==="kro"){foot(0,t(14,18),2.5);sole(8,"#ffffff");for(let i=0;i<3;i++)q.add(pipe(T,[[z*2-7,-len+17-i*3.2,f*(.52+i*.19)],[z*2,-len+19.5-i*3.4,f*(.54+i*.2)],[z*2+7,-len+17-i*3.2,f*(.52+i*.19)]],1.4,6),"#ffffff")}
   if(S.k==="san"){sole(7,mix(s[0],"#7a4a21",.5));for(const[zz,r]of[[f*.72,.86],[f*.2,1]])q.add(raw(new T.TorusGeometry(1,.17,8,18,PI),40,20),t(6,8),[z*2,-len+3,zz],[0,0,0],[(FX+1.5)*r,(zz>f*.5?14:19),22])}
   if(boot){const bw=pants?(Bt.k==="shr"?lw+9:lw+3.5+tk(Bt.v[2])*9+1.6):lw*1.2;const top=S.k==="cho"?26+tk(S.v[0])*len*.52:44;foot(0,t(top*.45,24),2.6);q.add(loft([[-len+top,bw,bw],[-len+22,bw*.96,bw*.98],[-len+6,bw*.94,bw*1.03,0,1]]),t(top*.45,24));sole(S.k==="cho"?7:9,S.k==="cho"?"#2b2f45":"#adb5bd");if(S.k==="cho")q.add(torus(T,bw,3.6),mix(s[1]||s[0],"#ffffff",.35),[0,-len+top,0],[PI/2,0,0]);
    else{for(const a of[z*.9,z*2.3])q.add(plate(T,[[0,0],[13,-14],[1,-24]],2.4,{b:1}),"#fa5252",[sin(a)*bw*.96,-len+38,cos(a)*bw*.96],[0,a-PI/2,0]);A.fire=A.fire||[];const fl=grp(T,g,z*2,-len-1,0);new Bin(T,fl).add(cone(T,10,36),{c:"#ff922b",o:.95,e:.9},[0,-16,0],[PI,0,0]).add(cone(T,5,22),{c:"#ffe066",o:1,e:1},[0,-10,0],[PI,0,0]).done();fl.visible=false;A.fire.push(fl)}}}
  if(pants){const e=3.5+tk(Bt.v[2])*9,l=lerp(B.leg*.24,len-10,tk(Bt.v[0]));if(Bt.k==="shr"){const W=lw+6+tk(Bt.v[2])*15,R=[];for(let i=0;i<=10;i++){const j=i/10;R.push([6-(l+6)*j,lerp(lw+4,lw+3,j)+(W-lw)*sin(j*PI)**.7])}q.add(loft(R.map(r=>[r[0],r[1],r[1]]),{seg:30,wave:(a,j)=>1+.03*sin(a*8)*sin(j*PI),y0:20}),ft(Bt.f,l*.5+20)).add(torus(T,lw+4,4),drk(pal(Bt.f)[+Bt.f.d[0]]),[0,-l,0],[PI/2,0,0])}
   else q.add(loft([[9,lw*.8,lw*.8],[4,lw+3.4,lw+3.4],[-l*.5,lw+3.5+(e-3.5)*.5,lw+3.5+(e-3.5)*.5],[-l,lw+e,lw+e],[-l-.5,lw+e-2.6,lw+e-2.6]],{y0:20}),ft(Bt.f,l*.5+20))}
  q.done();return g};const legL=leg(-1),legR=leg(1);
 /* руки */
 const aw=B.armW/2,arm=z=>{const g=grp(T,body,z*(B.sh-aw*.35),Ys-aw-3,0),q=new Bin(T,g),l=B.arm;q.add(loft([[aw,1,1],[aw*.82,aw*.62,aw*.62],[aw*.3,aw*.96,aw*.96],[-aw*.4,aw,aw],[-l+8,aw*.88,aw*.88],[-l,aw*.6,aw*.6]]),met);if(ro)for(let y=12;y<l-12;y+=12)q.add(torus(T,aw*.98,1.6,2*PI,16),mix(met,"#14102b",.35),[0,-y,0],[PI/2,0,0]);
  const hc2=ro?mix(sk,"#14102b",.45):sk;q.add(ball(B.hand,B.hand*1.05,B.hand),hc2,[0,-l,0]).add(ball(4.6,7,4.6,{seg:10,r:8}),hc2,[-z*B.hand*.7,-l+3,B.hand*.55],[.4,0,z*.5]);
  if(sleeve){const k=T1.k,sl=lerp(aw+9,l-B.hand*.35,tk(T1.v[1])),e=3+tk(T1.v[2])*(k==="hud"||k==="kur"?4.5:2.5),p=k==="suk"?6:0,r0=aw+3;q.add(loft([[r0+1,1,1],[r0*.84,r0*.6,r0*.6],[r0*.3,r0*.97+p*.6,r0*.97+p*.6],[-r0*.4,r0+p,r0+p],[-sl+1,aw+e+p*.4,aw+e+p*.4],[-sl,aw+e-2,aw+e-2]],{y0:30}),ft(T1.f,(Ys-Yh)*.5,1));if((k==="hud"||k==="kur"||k==="sor")&&T1.v[1]>4)q.add(torus(T,aw+e-.5,3.2,2*PI,20),drk(pal(T1.f)[+T1.f.d[0]]),[0,-sl+1,0],[PI/2,0,0])}
  q.done();return g};const armL=arm(-1),armR=arm(1);
 /* голова */
 const head=grp(T,body,0,Ys+B.nk+H-8,0),hb=new Bin(T,head),hk=tr.head?HK(tr.head):w.head&&w.head.k,cov=!!COV[hk];
 if(ro){hb.add(rbox(X,H,Z,7),sk).add(rbox(X*.82,H*.62,6,6),"#171b2c",[0,-H*.02,Z*.965]);const g=mix(ey,"#ffffff",.3),n={c:g,o:1,e:.8},st=b.st||"ant";
  for(const z of[-1,1])hb.add(rod(T,H*(st==="vuh"?.42:.27),H*(st==="vuh"?.42:.27),16),drk(sk),[z*X*1.05,0,0],[0,0,PI/2]);
  if(!cov&&hk!=="kor"){if(st==="ant")hb.add(rod(T,3,3,30),INK,[0,H+13,0]).add(ball(9),n,[0,H+30,0]);if(st==="dva")for(const z of[-1,1])hb.add(rod(T,3,3,32),INK,[z*X*.6,H+13,0],[0,0,-z*.4]).add(ball(8),n,[z*X*.72,H+30,0]);if(st==="rad"){hb.add(rod(T,3,3,20),INK,[X*.3,H+8,0]).add(cap(24,15,24,0),mix(sk,"#ffffff",.5),[X*.3,H+20,0],[PI-.5,0,0]).add(ball(5),"#fa5252",[X*.3,H+30,6])}if(st==="gre")for(let i=-2;i<=2;i++)hb.add(rbox(5,H*(.3-abs(i)*.05),12,5),i%2?n:"#ff6b8b",[0,H*1.12,i*X*.22],[0,PI/2,0])}}
 else{hb.add(ball(X,H,Z,{seg:34,r:22}),sk);if(h==="kid"){if(!/kar|dov|kuch/.test(b.st)&&hk!=="sha")for(const z of[-1,1])hb.add(ball(6,10.5,9),sk,[z*X*.99,-H*.12,0]);hair(T,hb,b.st||"kor",hc,X,H,Z,hk,cov)}else{hb.add(ball(X*.44,H*.36,Z*.3),"#fffaf2",[0,-H*.36,Z*.72]).add(ball(9,6.5,6),"#3a2a3a",[0,-H*.17,Z*.985]);ears(T,hb,b.st||"kit",sk,X,H,Z,cov)}}
 if(w.head)hat(T,hb,w.head,fr,hk==="nav"||hk==="sho"?0:HUP[h]);hb.done();
 const F=face(T,head,h,{X,H,Z,ey,g:b.g});
 /* річ у руці */
 const hold=grp(T,armR,0,-B.arm,0);if(w.hand&&A.hold&&A.hold!=="item"){const a=HOLD[A.hold];hand(T,hold,w.hand,fr,A,{x:B.sh+sin(a)*B.arm-8,y:cos(PI-a)*B.arm+B.nk+B.hy*2-6})}if(w.hand&&w.hand.k==="item")item(T,w.hand,fr,{hold,body,head});trofs(T,tr,fr,{hold,body,head},A,T1?3+tk(T1.v[2])*6:0);
 const D={g:root,body,head,armL,armR,legL,legR,tail,hold,A,face:F,h:B.leg+B.tor+B.nk+H*2};D.pose=st=>poseDoll(T,D,st);D.pose({t:0});return D}

/* зачіски: шапка волосся з вирізом для обличчя + хвости, коси, чуб */
function hair(T,q,s,h,X,H,Z,hk,cov){const f=cov?1.03:1.075,A=cov?1.03:1.1,back={dov:-.75,kar:-.82,kuch:-.55,iro:2,puc:-.35,kos:-.45,hvo:-.4,hvi:-.35,izh:-.4,pro:-.45}[s]??-.5,side={dov:-.62,kar:-.74,kuch:-.3,kos:-.2,hvo:-.15,puc:-.1,hvi:-.08,izh:-.02}[s]??-.12,frn={kar:.4,hvo:.42,kos:.42,dov:.56,puc:.52,hvi:.46,izh:.58,pro:.44}[s]??.42;
 if(s!=="iro")q.add(cap(X*f,H*A,Z*f,a=>{const k=abs(a)/PI;/* 0 чоло … 1 потилиця */if(k<.3){let y=frn;if(s==="kor"||s==="chub")y+=.1*abs(((a*5/PI+10)%1)-.5)*2-.05;if(s==="dov"||s==="puc")y+=.26*(1-min(1,abs(a-.25)*1.6));if(s==="pro"||s==="hvi")y+=.34*max(0,1-abs(a-(s==="pro"?.5:-.1))*2.2);return y}if(k<.42)return lerp(frn,side,(k-.3)/.12);return lerp(side,back,min(1,(k-.42)/.3))},{seg:56,r:14}),h);
 if(s==="chub"&&!cov)q.add(ball(X*.5,H*.3,Z*.42),h,[X*.1,H*1.08,Z*.5],[.3,0,-.2]);
 if(s==="puc"&&!cov&&hk!=="kor")q.add(ball(X*.36),h,[0,H*1.32,-Z*.1]).add(torus(T,X*.24,4),"#ff6b8b",[0,H*1.08,-Z*.08],[PI/2,0,0]);
 if(s==="dov")q.add(ball(X*1.04,H*1.05,Z*.42),h,[0,-H*.72,-Z*.66]).add(ball(X*.26,H*.8,Z*.34),h,[-X*.88,-H*.62,-Z*.28]).add(ball(X*.26,H*.8,Z*.34),h,[X*.88,-H*.62,-Z*.28]);
 if(s==="hvo")for(const z of[-1,1])q.add(ball(X*.3,H*.68,Z*.3),h,[z*X*1.38,-H*.12,-Z*.25],[0,0,z*.34]).add(torus(T,X*.13,5),"#ff6b8b",[z*X*1.07,H*.34,-Z*.2],[0,PI/2,z*.4]);
 if(s==="kos")for(const z of[-1,1]){for(let i=0;i<5;i++)q.add(ball(13.5-i*.9),h,[z*X*(.92+i*.03),-H*(.42+i*.3),-Z*.18+i*3]);q.add(torus(T,7,3.4),"#ffd43b",[z*X*1.05,-H*1.78,-Z*.18+14],[PI/2,0,0])}
 if(s==="hvi")q.add(torus(T,X*.17,5),"#ff6b8b",[X*(cov?0:.22),H*(cov?.18:.98),-Z*(cov?1.02:.5)],[cov?0:1.1,0,0]).add(ball(X*.3,H*.36,Z*.34),h,[X*(cov?.04:.66),H*(cov?.12:1.08),-Z*(cov?1.18:.56)],[.4,0,cov?0:-.9]).add(ball(X*.3,H*.76,Z*.27),h,[X*(cov?.1:1.16),H*(cov?-.5:.42),-Z*(cov?1.36:.62)],[-.12,0,cov?-.06:.28]);
 if(s==="izh"&&!cov&&hk!=="kor")for(let i=0;i<30;i++){const y=.55+.45*((i*7)%30)/29,a=i*2.4,r=sqrt(max(0,1-y*y));if(cos(a)*r>.72)continue;q.add(cone(T,X*.13,H*.34,7),h,[sin(a)*r*X*1.1,y*H*1.16,cos(a)*r*Z*1.1],[cos(a)*r*1.1,0,-sin(a)*r*1.1])}
 if(s==="pro"&&!cov)q.add(ball(X*.62,H*.2,Z*.4),h,[-X*.22,H*.78,Z*.62],[.62,0,.24]);
 if(s==="kuch"){const n=22;for(let i=0;i<n;i++){const y=cov?-.1-.5*(i%3)/2:.95-1.5*i/n,a=i*2.4,r=sqrt(max(0,1-min(1,y*y)));if(cos(a)*r>.42&&y<.45)continue;q.add(ball(X*.29,X*.29,X*.29,{seg:14,r:9}),h,[sin(a)*r*X*1.02,y*H*1.02,cos(a)*r*Z*1.0])}for(let i=-2;i<=2;i++)if(!cov)q.add(ball(X*.24,X*.22,X*.2,{seg:14,r:9}),h,[i*X*.32,H*(.74-abs(i)*.09),Z*(.72-abs(i)*.12)])}
 if(s==="iro"){q.add(cap(X*1.02,H*1.02,Z*1.02,a=>abs(a)<.5||abs(a)>2.3?-.1+(abs(a)<.5?.62:0):.99,{seg:40}),h);if(!cov&&hk!=="kor")for(let i=0;i<6;i++){const a=.75-i*.42;q.add(cone(T,X*.2,H*.62,10),h,[0,cos(a)*H*1.2,sin(a)*Z*1.12],[a,0,0],[.55,1,1.3])}}}
/* вуха звірят */
function ears(T,q,s,c,X,H,Z,cov){const lo=cov?-.1:0;for(const z of[-1,1]){
  if(s==="kit"||s==="lys"){const l=H*(s==="lys"?.92:.78),in_=s==="lys"?"#3b2417":"#ffb3c6";q.add(cone(T,X*.36,l,20),c,[z*X*.62,H*(1.02+lo*.4),0],[0,0,-z*.32],[1,1,.6]).add(cone(T,X*.23,l*.7,18),in_,[z*X*.62,H*(.98+lo*.4),Z*.12],[.06,0,-z*.32],[1,1,.55])}
  if(s==="zai")q.add(ball(X*.19,H*.82,X*.13),c,[z*X*(cov?.86:.42),H*(cov?.9:1.52),-Z*.05],[cov?-.3:-.08,0,-z*(cov?1:.16)]).add(ball(X*.1,H*.6,X*.08),"#ffb3c6",[z*X*(cov?.86:.42),H*(cov?.9:1.52),Z*.04],[cov?-.3:-.08,0,-z*(cov?1:.16)]);
  if(s==="ved")q.add(ball(X*.29,X*.29,X*.17),c,[z*X*.76,H*(.8+lo),0]).add(ball(X*.17,X*.17,X*.1),mix(c,"#ffffff",.5),[z*X*.76,H*(.8+lo),X*.1]);
  if(s==="pes")q.add(ball(X*.22,H*.58,X*.13),mix(c,"#3b2417",.45),[z*X*1.02,H*.08,0],[0,0,z*.16]);
  if(s==="drak")q.add(cone(T,X*.15,H*.8,14),"#ffe8a3",[z*X*.55,H*1.12,-Z*.1],[-.25,0,-z*.3]).add(cone(T,H*.26,X*.5,4),mix(c,"#ff922b",.55),[z*X*1.12,0,-Z*.1],[0,0,-z*PI/2],[1,1,.3])}
 if(s==="drak")for(let i=0;i<4;i++){const a=.35-i*.55;if(cov&&i<2)continue;q.add(cone(T,X*.15,H*.42,4),mix(c,"#ff922b",.55),[0,cos(a)*H*1.12,sin(a)*Z*1.1],[a,0,0],[.45,1,1])}}

/* обличчя: очі кліпають, брови й рот показують настрій */
function face(T,head,h,{X,H,Z,ey,g:sx}){const ro=h==="robot",zv=h==="zvir",sf=(x,y)=>ro?Z*.965+6:Z*sqrt(max(.05,1-(x/X)**2-(y/H)**2)),F={eyes:[],brow:[],m:{}},ex=X*(ro?.36:.4),eyy=zv?H*.12:ro?H*.08:-H*.04,g0=mix(ey,"#ffffff",.45),gl={c:g0,o:1,e:.9};
 for(const z of[-1,1]){const g=grp(T,head,z*ex,eyy,sf(ex,eyy)-(ro?0:1.5));if(!ro)g.rotation.set(-eyy/H*.4,z*.42,0);const q=new Bin(T,g);if(ro)q.add(rbox(9,13,2,4),gl);else{const rx=zv?9:9.8,ry=zv?11.5:12.8;q.add(ball(rx,ry,4.4),INK).add(ball(rx*.74,ry*.6,3.6),ey,[0,-ry*.26,1.7]).add(ball(rx*.42,ry*.46,3.4),INK,[0,-ry*.06,2.9]).add(ball(3.4,3.4,2),"#ffffff",[-rx*.3,ry*.42,3.7]).add(ball(1.9,1.9,1.4),"#ffffff",[rx*.36,-ry*.38,4.6])}if(sx==="d")for(const[a,b,l,r]of[[8.6,7.4,4.2,.62],[6.2,10.6,4.2,1.0]])q.add(rbox(l,1.5,1.5,4),INK,[z*a,b,1.4],[0,0,z*r]);q.done();F.eyes.push(g);
  if(!ro){const y=eyy+(zv?21:22),b=grp(T,head,z*ex,y,sf(ex,y)+.5);b.rotation.set(-.25,z*.42,0);const c=grp(T,b);new Bin(T,c).add(rbox(8.5,sx==="h"?2.7:sx==="d"?1.4:1.9,1.9,4),"#3b2f36").done();F.brow.push([c,z])}}
 const cy=eyy-(zv?19:20);if(!ro){const q=new Bin(T,head);for(const z of[-1,1])q.add(ball(9,5.4,2.4),"#ff9fb0",[z*X*.63,cy,sf(X*.63,cy)-1],[0,z*.75,0]);q.done()}
 const my=zv?-H*.44:ro?-H*.3:-H*.44,mz=zv?Z*.72+Z*.3*.96:sf(0,my),mg=grp(T,head,0,my,mz-.6),MC=ro?gl:"#3b2a2a",add=(k,f)=>{const g=grp(T,mg);const q=new Bin(T,g);f(q);q.done();g.visible=false;F.m[k]=g};if(!ro)mg.rotation.x=.22;
 add("ok",q=>q.add(torus(T,11,ro?2.2:1.8,PI*.8,18),MC,[0,7,0],[0,0,PI*1.1]));add("sad",q=>q.add(torus(T,10,ro?2.2:1.8,PI*.7,18),MC,[0,-9,0],[0,0,PI*.15]));
 const open=(q,w,l)=>{if(ro)q.add(rbox(w,l,2,3),gl);else q.add(ball(w,l,4),"#7a1f2b").add(ball(w*.62,l*.42,3.6),"#ff8c9a",[0,-l*.42,1.4])};
 add("wow",q=>open(q,7,9));add("joy",q=>{if(ro)return open(q,14,7);q.add(cap(14,12,4.5,0,{seg:22,r:6}),"#7a1f2b",[0,3,0],[0,0,PI]).add(ball(7.6,4.4,3.4),"#ff8c9a",[0,-5,1.6]).add(rbox(10.5,1.9,1.8,4),"#ffffff",[0,1.6,2.6])});add("talk",q=>open(q,9.5,8.5));
 F.set=(em,talk,bl)=>{const k=talk>0?"talk":F.m[em]?em:"ok";for(const n in F.m)F.m[n].visible=n===k;if(talk>0)F.m.talk.scale.set(1-.18*talk,max(.12,talk),1);
  const sq=em==="joy"&&!talk?.82:em==="wow"?1.16:1;F.eyes.forEach(g=>g.scale.set(em==="wow"?1.1:1,max(.08,bl*sq),1));F.brow.forEach(([b,z])=>{b.rotation.z=em==="sad"?-z*.42:em==="wow"?z*.12:em==="mad"?z*.4:-z*.06;b.position.y=em==="wow"?6:em==="joy"?2.5:em==="mad"?-3:0})};F.set("ok",0,1);return F}

/* те, що рухається саме: плащ, шарф, крила, вогонь, зірочка, прапорець; річ у руці стоїть рівно, куди б рука не повернулась */
function acc(A,hold,arm,st,high){const t=st.still?0:st.t||0,lg=st.lg||0;if(hold){if(arm)hold.quaternion.copy(arm.quaternion).invert();if(A.tilt)hold.rotateZ(A.tilt*(high?1:.3))}
 const sw=lg*.1+(st.still?0:sin(t*1.7)*.02);for(const g of A.skirts){g.rotation.set(-abs(lg)*.05,0,-(st.tilt||0)*.4+sin(t*3)*.012);g.scale.z=1+abs(lg)*.16}
 if(A.cape)A.cape.rotation.x=.06+abs(lg)*.34+(st.air?.5:0)+(st.still?0:sin(t*2.6)*.035);if(A.scarf)A.scarf.rotation.set(-.08+sw*.6-(st.air?.5:0),0,sw);
 if(A.wings)for(const[g,z]of A.wings)g.rotation.y=z*(.32+(st.still?0:sin(t*(st.air?16:5))*(st.air?.5:.16)));
 if(A.fire)for(const f of A.fire){f.visible=!!st.air;f.scale.y=.85+.3*abs(sin(t*31))}
 if(A.tk&&!st.still)for(const f of A.tk)f(t);if(A.star)A.star.rotation.y=t*1.8;if(A.spark)A.spark.rotation.y=t*2;if(A.flag){A.flag.rotation.y=.25+sin(t*4)*.22;A.flag.scale.z=1+sin(t*6)*.5}if(A.beam)A.beam.visible=!st.off;}
/* ---------- рух ---------- st: {t, aL,aR — руки як у готових героїв, lg — крок −1…1, cl — плеск, lift — «Місячна хода», air — чи в польоті, still} */
function poseDoll(T,D,st){const A=D.A,t=st.still?0:st.t||0,lg=st.lg||0,cl0=st.cl||0;let oL=st.aL||0,oR=-(st.aR||0),xL=0,xR=0;
 /* хода: руки гойдаються вперед і назад, а не крізь тулуб */
 if(abs(lg)>.02&&oL*oR<0&&abs(abs(oL)-abs(oR))<.02){xL=-oL*.95;xR=-oR*.95;oL=oR=0}
 const side=o=>o<0?[max(o*.12,-.12),-abs(o)*.75]:[o,0];let[zL,fL]=side(oL),[zR,fR]=side(oR);xL+=fL;xR+=fR;const br=st.still?0:sin(t*2.1)*.025;zL+=max(0,.17-zL*.3)+br;let hz=0;
 if(A.hold&&zR<.9){hz=HOLD[A.hold];zR=max(zR,hz);xR=A.hold==="par"?0:xR*.35-(A.hold==="lih"?.7:A.hold==="myach"?.35:.25)}else zR+=max(0,.17-zR*.3)+br;
 if(cl0){const q=cl0-1;D.armL.rotation.set(-1.45,0,.62*q-.1);D.armR.rotation.set(-1.45,0,.1-.62*q)}else{D.armL.rotation.set(xL,0,-min(zL,2.95));D.armR.rotation.set(xR,0,min(zR,2.95))}
 acc(A,D.hold,D.armR,st,zR>1.6);
 const sm=A.sl?.8:1;if(st.lift){const a=max(0,lg),b=max(0,-lg);D.legL.rotation.set(a*.5,0,0);D.legR.rotation.set(b*.5,0,0);D.legL.position.z=-a*14;D.legR.position.z=-b*14}else{const q=cl(lg,-1.2,1.2)*.62*sm;D.legL.rotation.x=-q;D.legR.rotation.x=q;D.legL.position.z=D.legR.position.z=0}
 if(D.tail)D.tail.rotation.set(sin(t*2.1)*.08,sin(t*3)*.35,0)}
/* ================= 3D-речі на намальованому герої =================
   Тіло надуває МультСтудія чи Простір 3D (малюнок з уже зафарбованим одягом), а тут убір, спідниця, плащ і річ у руці стають об'ємними й тримаються за кістки.
   rg = {s — одиниця Ательє у світі, y0, base, head, arm — кістки (або null), hj, aj — де їхні суглоби, dep(x,y) — товщина фігури в цьому місці} */
export function gear(T,L,rg){const w=noTr(L.w||{}),tr=w.on,R=L.R,s=rg.s,Ys=-R.ys,Yh=-R.yh,H=R.head,wy=y=>y*s+rg.y0,A={skirts:[],hold:null},base=new T.Group();base.scale.setScalar(s);base.position.y=rg.y0;rg.base.add(base);
 const dc=new Map(),dep=(x,y)=>{const k=(x/6|0)+"/"+(y/6|0);let v=dc.get(k);if(v==null)dc.set(k,v=max(8,rg.dep(x*s,wy(y))/s));return v},rz=y=>dep(R.cx,cl(y,Yh+4,Ys-4)),Z=max(dep(H.x,-H.y),H.rx*.62),fr={Ys,Yh,cx:R.cx,sh:R.sh,hi:R.sh,rx:()=>R.sh,rz,k:2.4,X:H.rx,Yr:H.ry,Z,surf:(x,y)=>rz(y)*max(.35,sqrt(max(0,1-(x/(R.sh*1.15))**2))),mine:1};
 const at=(bone,j,x,y,z)=>{const g=new T.Group();g.scale.setScalar(s);const b=bone||rg.base,q=bone?j:[0,0];g.position.set(x*s-q[0],wy(y)-q[1],(z||0)*s);b.add(g);return g};
 const bb=new Bin(T,base);if(w.back)back(T,base,bb,w.back,fr,A);bb.done();
 const sk=(G,y0)=>skirt(T,base,G,fr,y0,lerp(Yh*.75,8,tk(G.v[0])),6+tk(G.v[2])*37,0,A);if(w.bot&&w.bot.k==="spi")sk(w.bot,Yh+8);if(w.top&&w.top.k==="suk")sk(w.top,Yh+8);
 const head=at(rg.head,rg.hj,H.x,-H.y);if(w.head){const hb=new Bin(T,head);hat(T,hb,w.head,fr,w.head.k==="nav"||w.head.k==="sho"?0:.12);hb.done()}
 let hold=null;const G=w.hand;if(tr.hand)hold=at(rg.arm,rg.aj,R.hand.x,-R.hand.y,dep(R.hand.x,-R.hand.y)*.4);trofs(T,tr,fr,{hold,body:base,head},A,2);if(G){const hz=dep(R.hand.x,-R.hand.y);hold=at(rg.arm,rg.aj,R.hand.x,-R.hand.y,hz*.4);if(G.k==="item")item(T,G,fr,{hold,body:base,head});else{A.hold=G.k;hand(T,hold,G,fr,A,{k:.4,x:R.hand.x-H.x,y:max(118,R.hand.y-(H.y-H.ry)+16)})}}
 return{A,pose:st=>acc(A,hold,rg.arm,st,true)}}

/* настрій за дією героя */
export const EMO={sad:"sad",nope:"sad",sleep:"ok",scared:"wow",tele:"wow",flip:"wow",strong:"joy",laugh:"joy",win:"joy",dance:"joy",floss:"joy",dab:"joy",heart:"joy",wave:"joy",jump:"joy",spring:"joy",hop:"joy",clap:"joy",fly:"wow",hero:"joy",circle:"joy",tornado:"wow",look:"ok",point:"joy",up:"joy",hug:"joy",down:"sad"};
/* готові рухи на місці (Простір 3D): стан для pose() + підстрибування y, настрій em і чи говорить */
export const ACTS=[["stand","🧍","стоїть"],["wave","👋","махає"],["say","💬","говорить"],["walk","🚶","крокує"],["dance","💃","танцює"],["jump","⤴️","стрибає"],["clap","👏","плескає"],["sad","😢","сумує"]];
export function act(k,t){const o={t,y:0,em:"ok",talk:0,hx:0,hy:sin(t*.8)*.12,tilt:0};
 if(k==="wave"){o.aR=-2.4+sin(t*9)*.4;o.em="joy"}else if(k==="say"){o.talk=speak(t,0);o.aL=.5+sin(t*2.3)*.3;o.aR=-.5+sin(t*1.9)*.3;o.hx=sin(t*2.7)*.08}else if(k==="walk"){o.lg=sin(t*6.5)*.9;o.aL=o.aR=o.lg*.7;o.y=abs(cos(t*6.5))*.05;o.em="joy"}
 else if(k==="dance"){const q=sin(t*6);o.aL=1.7+q*.9;o.aR=-1.7+q*.9;o.tilt=q*.14;o.lg=q*.35;o.y=abs(q)*.08;o.em="joy"}else if(k==="jump"){const q=abs(sin(t*4));o.y=q*.42;o.aL=.4+q*1.9;o.aR=-.4-q*1.9;o.air=q>.55;o.em="joy"}else if(k==="clap"){o.cl=1+abs(sin(t*7));o.em="joy"}else if(k==="sad"){o.hx=.3;o.hy=0;o.em="sad"}return o}
/* кліпання: спільне для всіх */
export const blink=(t,o)=>{const c=(t*.9+o)%4.2;return c<.16?max(.08,abs(c-.08)/.08):1};
export const speak=(t,o)=>.22+.78*abs(sin(t*10.5+o)*sin(t*6.1+1));
/* образ → те, що можна зберегти: без картинок у пам'яті */
export const okLook=L=>{try{if(typeof L==="string")L=JSON.parse(L);return L&&L.v===1&&(BODY[L.h]||L.h==="mine"&&L.img&&L.R)?L:null}catch(e){return null}};
/* малюнок предмета в образі зберігаємо рядком, тут повертаємо картинку */
export async function ready(L){const w=L.w&&L.w.hand,ld=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});const o={...L,w:{...L.w}};if(w&&w.src)o.w.hand={...w,im:await ld(w.src)};if(L.img)o.im=await ld(L.img);const tr=L.w&&L.w.tr&&L.w.tr.on;if(tr){const on={};for(const p in tr)on[p]=tr[p].src?{...tr[p],im:await ld(tr[p].src)}:tr[p];o.w.tr={on}}return o}
