/* 🏰 Прості форми для «Міст класів»: коробка, циліндр, куля, дах, вікно, екран… Спільні для всіх k5…k9.js */
import * as T from "/site/vendor/three.module.min.js";
const V=(x,y,z)=>new T.Vector3(x,y,z),RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const mats=new Map(),geos=new Map();
const M=(c,o={})=>{const k=c+JSON.stringify(o);if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness:.85,flatShading:true,...o}));return mats.get(k)};
const G=(k,f)=>{if(!geos.has(k))geos.set(k,f());return geos.get(k)};
const add=(g,geo,mat,x,y,z,s=1)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(s)g.add(m);return m};
const B=(g,w,h,d,c,x,y,z,o)=>add(g,G(`b${w},${h},${d}`,()=>new T.BoxGeometry(w,h,d)),M(c,o),x,y+h/2,z);
const C=(g,a,b,h,c,x,y,z,n=10,o)=>add(g,G(`c${a},${b},${h},${n}`,()=>new T.CylinderGeometry(a,b,h,n)),M(c,o),x,y+h/2,z);
const S=(g,r,c,x,y,z,o,n=1)=>add(g,G(`s${r},${n}`,()=>new T.IcosahedronGeometry(r,n+1)),M(c,o),x,y,z);
const R=(g,w,h,d,c,x,y,z,o)=>add(g,G(`r${w},${h},${d}`,()=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});e.translate(0,0,-d/2);return e}),M(c,o),x,y,z);
const LIT={emissive:0xffc861,emissiveIntensity:.25},wins=[];
const W=(g,w,h,x,y,z,ry=0)=>{const m=add(g,G(`w${w},${h}`,()=>new T.BoxGeometry(w,h,.08)),winM,x,y,z);m.rotation.y=ry;m.castShadow=false;return m};
const winM=new T.MeshStandardMaterial({color:0x9bd3ff,roughness:.3,emissive:0xffc861,emissiveIntensity:0});
const GOLD={metalness:0,roughness:.45,emissive:0xc98a00,emissiveIntensity:.42};
const anim=[];
const part=()=>new T.Group();
/* додаткові форми: конус, кільце, циліндр уздовж x або z, зірка, екран із намальованою картинкою, світіння */
const K=(g,r,h,c,x,y,z,n=8,o)=>add(g,G(`k${r},${h},${n}`,()=>new T.ConeGeometry(r,h,n)),M(c,o),x,y+h/2,z);
const O=(g,r,w,c,x,y,z,o,a=Math.PI*2)=>add(g,G(`o${r},${w},${a}`,()=>new T.TorusGeometry(r,w,8,Math.max(8,Math.round(26*a/6.28)),a)),M(c,o),x,y,z);
const X=(g,r,l,c,x,y,z,n=10,o)=>{const m=C(g,r,r,l,c,x,y-l/2,z,n,o);m.rotation.z=Math.PI/2;return m};
const Z=(g,r,l,c,x,y,z,n=10,o)=>{const m=C(g,r,r,l,c,x,y-l/2,z,n,o);m.rotation.x=Math.PI/2;return m};
const glow=(c,i=.7)=>({emissive:c,emissiveIntensity:i});
const grp=(g,x=0,y=0,z=0)=>{const q=new T.Group();q.position.set(x,y,z);g.add(q);return q};
const star=(g,r,d,c,x,y,z,o,n=5)=>add(g,G(`st${r},${d},${n}`,()=>{const s=new T.Shape();for(let i=0;i<n*2;i++){const a=i*Math.PI/n+Math.PI/2,q=i%2?r*.45:r;s[i?"lineTo":"moveTo"](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();const e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});e.translate(0,0,-d/2);return e}),M(c,o),x,y,z);
/* pic: дошка w×h; f(ctx,w,h) малює на полотні. Повертає меш із m.redraw(f) */
const pic=(g,w,h,x,y,z,f,ry=0,lit=.55)=>{const cv=document.createElement("canvas");cv.width=Math.round(w*110);cv.height=Math.round(h*110);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const dr=q=>{const k=cv.getContext("2d");k.save();q(k,cv.width,cv.height);k.restore();t.needsUpdate=true};dr(f);const m=add(g,G(`p${w},${h}`,()=>new T.BoxGeometry(w,h,.1)),[0,1,2,3].map(()=>M(0x343b4d)).concat(new T.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:lit,roughness:.6}),M(0x343b4d)),x,y+h/2,z);m.rotation.y=ry;m.redraw=dr;return m};
const fill=(k,w,h,c)=>{k.fillStyle=c;k.fillRect(0,0,w,h)};
const word=(k,t,x,y,s,c,f="Unbounded,Nunito,sans-serif",w=800)=>{k.fillStyle=c;k.font=`${w} ${s}px ${f}`;k.textAlign="center";k.textBaseline="middle";k.fillText(t,x,y)};
export{T,V,RM,mats,geos,M,G,add,B,C,S,R,W,winM,LIT,GOLD,anim,part,K,O,X,Z,glow,grp,star,pic,fill,word};
