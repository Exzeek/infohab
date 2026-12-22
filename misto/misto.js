/* 🏰 Місто класу: 3D-острів, що росте лише від навчання (three.js, MIT). Дані й правила — у index.html (window.CITY).
   Кожна будівля = розділ підручника: 8 частин, частини відкриваються пройденими темами; проєкт розділу дає «золоту» версію. */
import * as T from "/site/vendor/three.module.min.js";
import{make}from"./dekor.js";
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
/* частина будівлі: p(n)→група; повертаємо 8 груп + «золоту» */
const part=()=>new T.Group();
const BUILD=[
 /* 1. Студія презентацій */
 c=>{const P=[...Array(9)].map(part);let g=P[0];B(g,6,.35,5,0xc9b08a,0,0,0);B(g,1.6,.2,1,0xb99b70,0,0,2.9);
  g=P[1];B(g,4.4,2.3,3.2,0xfff4e0,-.3,.35,-.5);B(g,4.6,.3,3.4,c,-.3,.35,-.5);
  g=P[2];B(g,.9,1.5,.12,0x7a4a24,-.3,.35,1.12);[-1.7,1.1].forEach(x=>W(g,.9,.8,x,1.7,1.12));W(g,.9,.8,-2.52,1.7,-.5,Math.PI/2);W(g,.9,.8,1.92,1.7,-.5,Math.PI/2);
  g=P[3];{const r=R(g,3.9,1.5,5,c,-.3,2.65,-.5);r.rotation.y=Math.PI/2}
  g=P[4];[2.1,3.9].forEach(x=>C(g,.08,.08,2.6,0x5b6578,x,.0,1.6,6));B(g,2.5,1.6,.14,0x1b2233,3,1.1,1.6);[[0xffb020,.5],[0x4dabf7,.85],[0x51cf66,1.1]].forEach(([k,h],i)=>{const m=B(g,.42,h,.06,k,2.35+i*.62,1.2,1.7,{emissive:k,emissiveIntensity:.5});anim.push(t=>m.scale.y=.75+.25*Math.sin(t*1.6+i*1.5))});
  g=P[5];[2.9,3.9].forEach(z=>{B(g,2.2,.14,.42,0xa9713f,3,.42,z);[-.9,.9].forEach(x=>B(g,.14,.42,.36,0x6b4423,3+x,0,z))});
  g=P[6];[-3.1,2.5].forEach(x=>{C(g,.06,.06,2.4,0x5b6578,x,.0,2.7,6);const l=C(g,.12,.28,.4,0x343b4d,x,2.3,2.7,8);l.rotation.x=.9;S(g,.13,0xfff3bf,x,2.35,2.92,{emissive:0xffe066,emissiveIntensity:.9})});
  g=P[7];for(let i=0;i<9;i++){const f=add(g,G("fl",()=>new T.ConeGeometry(.17,.36,3)),M([0xffb020,0xe64980,0x4dabf7,0x51cf66][i%4]),-3.1+i*.7,2.25-Math.sin(i/8*Math.PI)*.45,2.7);f.rotation.x=Math.PI}
  g=P[8];{const s=new T.Group();s.position.set(-.3,5.1,-.5);const sh=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.42:.95;sh[i?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r)}sh.closePath();const e=new T.ExtrudeGeometry(sh,{depth:.28,bevelEnabled:false});e.translate(0,0,-.14);add(s,e,M(0xffc531,GOLD),0,0,0);g.add(s);anim.push(t=>{s.rotation.y=t*.8;s.position.y=5.1+Math.sin(t*1.4)*.12})}
  return P},
 /* 2. Розумна теплиця */
 c=>{const P=[...Array(9)].map(part);let g=P[0];B(g,5.8,.3,4.6,0xb8bfcc,0,0,0);
  g=P[1];[-1.2,0,1.2].forEach(z=>{B(g,4.4,.35,.7,0x8a5a34,0,.3,z);for(let i=0;i<8;i++)S(g,.2,[0x51cf66,0x37b24d,0x94d82d][i%3],-1.9+i*.55,.8,z)});
  g=P[2];[-2.3,-.75,.75,2.3].forEach(x=>{const a=add(g,G("arc",()=>new T.TorusGeometry(2,.07,6,14,Math.PI)),M(0xf1f3f5),x,.3,0);a.rotation.y=Math.PI/2;a.scale.y=1.15});B(g,4.7,.1,.1,0xf1f3f5,0,2.58,0);
  g=P[3];{const m=add(g,new T.CylinderGeometry(1.97,1.97,4.6,16,1,true,0,Math.PI),new T.MeshStandardMaterial({color:0xbfe9ff,transparent:true,opacity:.34,roughness:.15,side:T.DoubleSide,depthWrite:false}),0,.3,0);m.rotation.set(0,0,Math.PI/2);m.scale.x=1.15;m.castShadow=false}
  g=P[4];B(g,.12,1.5,.9,c,2.38,.3,0);[-.9,.5].forEach(z=>{const p=B(g,1.5,.07,1.1,0x1c4f9c,-3.7,1.1,z,{metalness:.4,roughness:.3});p.rotation.z=.5;C(g,.06,.06,1.1,0x868e96,-3.7,0,z,6)});
  g=P[5];C(g,.75,.75,1.5,0x4dabf7,3.8,.7,-1.3,12);C(g,.8,.8,.12,0x1c7ed6,3.8,2.2,-1.3,12);[-.5,.5].forEach(x=>[-.5,.5].forEach(z=>C(g,.07,.07,.7,0x868e96,3.8+x,0,-1.3+z,5)));B(g,1,.12,.12,0x868e96,2.9,.8,-1.3);
  g=P[6];[[-2.3,2.7],[0,2.9],[2.3,2.7]].forEach(([x,z],i)=>{C(g,.05,.05,1.2,0x495057,x,0,z,5);B(g,.34,.3,.2,0xffffff,x,1.2,z);const l=S(g,.09,0x69db7c,x,1.62,z,{emissive:0x40c057,emissiveIntensity:1});anim.push(t=>l.visible=Math.sin(t*3+i*2)>-.3)});
  g=P[7];C(g,.95,.95,.12,0x343b4d,3.7,0,1.6,16);C(g,.6,.6,.03,0xffb020,3.7,.12,1.6,16);{const d=new T.Group();B(d,.6,.18,.6,0xffffff,0,0,0);[-.45,.45].forEach(x=>[-.45,.45].forEach(z=>{const r=C(d,.26,.26,.03,0x4dabf7,x,.2,z,10);r.castShadow=false}));d.position.set(3.7,.6,1.6);g.add(d);anim.push(t=>d.position.set(3.7+Math.sin(t*.5)*1.2,1.6+Math.sin(t)*.7,1.6+Math.cos(t*.5)*1))}
  g=P[8];C(g,.1,.2,5,0xffc531,-3,0,-2.4,8,GOLD);{const h=new T.Group();h.position.set(-3,5,-2.2);S(h,.22,0xffc531,0,0,0,GOLD);for(let i=0;i<3;i++){const b=B(h,.22,1.9,.07,0xffe08a,0,.1,0,GOLD),q=new T.Group();h.remove(b);q.add(b);q.rotation.z=i*Math.PI*2/3;h.add(q)}g.add(h);anim.push(t=>h.rotation.z=t*1.3)}
  return P},
 /* 3. Вежа зв'язку */
 c=>{const P=[...Array(9)].map(part);let g=P[0];C(g,2.9,3.1,.4,0xaab2c0,0,0,0,12);
  g=P[1];B(g,2.2,1.7,2,0xf8f9fa,-1.2,.4,.9);B(g,2.4,.2,2.2,c,-1.2,2.1,.9);W(g,.8,.6,-1.5,1.4,1.93);B(g,.6,1.1,.1,0x364fc7,-.6,.4,1.92);
  const lat=(g,y,h,a,b)=>{[-1,1].forEach(i=>[-1,1].forEach(j=>{const m=C(g,.08,.1,h,i*j>0?0xf03e3e:0xffffff,.7+i*(a+b)/2,y,-.6+j*(a+b)/2,5);m.rotation.set(-j*(a-b)/h*.5,0,i*(a-b)/h*.5)}));for(let k=0;k<3;k++){const r=a+(b-a)*(k+.5)/3;[-1,1].forEach(j=>{B(g,r*2,.08,.08,0xdee2e6,.7,y+h*(k+.5)/3,-.6+j*r);B(g,.08,.08,r*2,0xdee2e6,.7+j*r,y+h*(k+.5)/3,-.6)})}};
  lat(P[2],.4,2.6,1,.65);lat(P[3],3,2.6,.65,.3);
  g=P[4];B(g,1,.12,1,0x495057,.7,5.6,-.6);{const d=add(g,new T.SphereGeometry(.85,12,6,0,Math.PI*2,0,1),new T.MeshStandardMaterial({color:0xf8f9fa,side:T.DoubleSide,flatShading:true}),.7,4.4,.55);d.rotation.x=-1.25;S(g,.12,c,.7,4.65,1.05)}
  g=P[5];C(g,.05,.05,1.6,0xf03e3e,.7,5.7,-.6,5);{const l=S(g,.18,0xff6b6b,.7,7.4,-.6,{emissive:0xff2d2d,emissiveIntensity:1.2});anim.push(t=>l.scale.setScalar(1+.35*Math.max(0,Math.sin(t*2.5))))}[-.35,.35].forEach(x=>B(g,.12,.7,.2,0xffffff,.7+x,5.75,-.6));
  g=P[6];C(g,.07,.07,1,0x6b4423,2.6,0,2.4,6);B(g,.5,.42,.7,0x1c7ed6,2.6,1,2.4);B(g,.05,.35,.12,0xf03e3e,2.88,1.3,2.6);B(g,1.5,1,.1,0xa9713f,-3.3,.7,2.2);[-3.9,-2.7].forEach(x=>C(g,.06,.06,1.7,0x6b4423,x,0,2.15,5));[[0xffe066,-3.7],[0xff8787,-3.25],[0x74c0fc,-2.85]].forEach(([k,x],i)=>B(g,.32,.32,.05,k,x,.95+i%2*.3,2.27));
  g=P[7];[[3.6,-1.5],[3.9,.7]].forEach(([x,z])=>{C(g,.08,.1,2.6,0x6b4423,x,0,z,6);B(g,.1,.1,.9,0x6b4423,x,2.3,z)});[-.35,.35].forEach(o=>{const m=B(g,.03,.03,2.25,0x343b4d,3.75,2.36,-.4+o*.0);m.position.x+=o*.0;m.rotation.y=.13;m.position.z+=o*.3});
  g=P[8];for(let i=0;i<3;i++){const r=add(g,G("ring",()=>new T.TorusGeometry(1,.06,6,28)),new T.MeshStandardMaterial({color:0xffc531,emissive:0xffa800,emissiveIntensity:.8,transparent:true}),.7,7.4,-.6);r.rotation.x=Math.PI/2;r.castShadow=false;anim.push(t=>{const k=(t*.35+i/3)%1;r.scale.setScalar(.4+k*3.2);r.material.opacity=1-k})}{const s=new T.Group();B(s,.4,.35,.4,0xffc531,0,0,0,GOLD);[-.75,.75].forEach(x=>B(s,.9,.05,.45,0x1c4f9c,x,.15,0));g.add(s);anim.push(t=>{s.position.set(.7+Math.cos(t*.6)*3.4,8.1+Math.sin(t*.9)*.3,-.6+Math.sin(t*.6)*3.4);s.rotation.y=-t*.6})}
  return P},
 /* 4. Майстерня роботів */
 c=>{const P=[...Array(9)].map(part);let g=P[0];B(g,6.2,.3,5,0x9aa3b2,0,0,0);
  g=P[1];B(g,4.6,2.6,3.4,0xffe8cc,-.4,.3,-.5);[-2.65,1.85].forEach(x=>B(g,.24,2.7,3.6,c,x,.3,-.5));
  g=P[2];B(g,2,1.8,.12,0x5b6578,-1.1,.3,1.24);for(let i=0;i<4;i++)B(g,2,.05,.05,0x343b4d,-1.1,.65+i*.42,1.31);W(g,.9,.9,.9,1.7,1.23);
  g=P[3];B(g,5.1,.3,3.9,0x343b4d,-.4,2.9,-.5);{const q=new T.Group();q.position.set(-.4,3.95,1);const m=C(q,.6,.6,.22,0xffb020,0,-.11,0,14);for(let i=0;i<8;i++){const t=B(q,.26,.22,.3,0xffb020,Math.cos(i*Math.PI/4)*.7,-.11,Math.sin(i*Math.PI/4)*.7);t.rotation.y=-i*Math.PI/4}C(q,.22,.22,.24,0x343b4d,0,-.12,0,10);const o=new T.Group();o.position.copy(q.position);q.position.set(0,0,0);o.add(q);o.rotation.x=Math.PI/2;g.add(o);anim.push(t=>q.rotation.y=t*.5)}
  g=P[4];C(g,.28,.34,1.7,0xc92a2a,1.1,3.2,-1.4,8);for(let i=0;i<3;i++){const s=S(g,.24,0xf1f3f5,1.1,5,-1.4,{transparent:true,opacity:.8},0);s.castShadow=false;anim.push(t=>{const k=(t*.25+i/3)%1;s.position.y=5+k*1.8;s.position.x=1.1+k*.7;s.scale.setScalar(.6+k*1.3)})}
  g=P[5];C(g,.14,.18,3.6,0xffb020,3.3,.0,-1.5,6);{const a=new T.Group();a.position.set(3.3,3.6,-1.5);B(a,2.6,.2,.2,0xffb020,.7,0,0);B(a,.04,1.3,.04,0x343b4d,1.8,-1.3,0);B(a,.5,.4,.5,0x4dabf7,1.8,-1.7,0);g.add(a);anim.push(t=>a.rotation.y=.6+Math.sin(t*.4)*.8)}
  g=P[6];[[0xffab19,0,0],[0x4c97ff,.0,1],[0x59c059,.0,2]].forEach(([k,x,i])=>{B(g,1.7,.42,.5,k,3.4,i*.44,2.3);B(g,.35,.12,.52,k,3,i*.44+.42,2.3)});
  g=P[7];{const r=new T.Group();B(r,.62,.7,.46,0x74c0fc,0,.35,0);B(r,.52,.42,.42,0xf1f3f5,0,1.12,0);[-.13,.13].forEach(x=>S(r,.07,0x1b2233,x,1.35,.22));C(r,.03,.03,.3,0x495057,0,1.54,0,5);S(r,.08,0xf03e3e,0,1.88,0);[-.2,.2].forEach(x=>B(r,.2,.36,.3,0x495057,x,0,0));const arm=new T.Group();arm.position.set(.42,.95,0);B(arm,.14,.6,.16,0x4dabf7,0,-.1,0);r.add(arm);g.add(r);anim.push(t=>{r.position.set(-1.8+Math.sin(t*.35)*1.3,0,3.1);r.rotation.y=Math.cos(t*.35)>0?.6:-.6;arm.rotation.z=2.4+Math.sin(t*5)*.4})}
  g=P[8];{const r=new T.Group();r.position.set(-.4,3.2,-.9);B(r,1.5,1.5,1,0xffc531,0,.7,0,GOLD);B(r,1.15,.95,.9,0xffe08a,0,2.3,0,GOLD);[-.28,.28].forEach(x=>S(r,.15,0x4dabf7,x,2.85,.48,{emissive:0x4dabf7,emissiveIntensity:1}));[-.4,.4].forEach(x=>B(r,.45,.7,.6,0xb88700,x,0,0,GOLD));[-1,1].forEach(s=>{const a=new T.Group();a.position.set(s*.95,2,0);B(a,.35,1.3,.4,0xffc531,0,-1.2,0,GOLD);r.add(a);anim.push(t=>a.rotation.z=s*(s>0?2.5+Math.sin(t*2.4)*.35:.12))});g.add(r)}
  return P},
 /* 5. Обсерваторія даних */
 c=>{const P=[...Array(9)].map(part);let g=P[0];C(g,3.1,3.3,.4,0xced4da,0,0,0,20);C(g,2.6,2.7,.2,0xe9ecef,0,.4,0,20);
  g=P[1];C(g,2,2,2.2,0xf3f0ff,0,.6,0,16);C(g,2.12,2.12,.25,c,0,.6,0,16);
  g=P[2];for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;C(g,.15,.18,2.2,0xffffff,Math.cos(a)*2.35,.6,Math.sin(a)*2.35,8)}C(g,2.6,2.6,.22,0xffffff,0,2.8,0,20);B(g,.8,1.3,.2,0x5f3dc4,0,.6,2);
  g=P[3];add(g,new T.SphereGeometry(2,18,8,0,Math.PI*2,0,Math.PI/2),M(c,{metalness:.2}),0,3,0);
  g=P[4];{const t=C(g,.34,.42,2.4,0xf8f9fa,.55,4,.7,10);t.rotation.set(.75,0,-.45);const l=C(g,.36,.36,.12,0x4dabf7,1.1,5.35,1.65,10);l.rotation.copy(t.rotation)}
  g=P[5];for(let i=0;i<20;i++){const a=i*Math.PI/10,m=B(g,.62,.07,.5,[0xffb020,0xe64980,0x4dabf7,0x51cf66,0x845ef7][i%5],Math.cos(a)*3.75,0,Math.sin(a)*3.75);m.rotation.y=-a+Math.PI/2}
  g=P[6];[.7,1.3,1.9,1.2].forEach((h,i)=>B(g,.42,h,.42,[0x4dabf7,0x51cf66,0xffb020,0xe64980][i],-4.4+i*.52,0,2.5));B(g,2.3,.1,.7,0x868e96,-3.6,0,2.5);
  g=P[7];[[3.4,2.6,-.5],[4.3,.6,-1.2]].forEach(([x,z,r],i)=>{const q=new T.Group();C(q,.06,.06,1.1,0x495057,0,0,0,5);const b=B(q,1.1,.75,.08,0xffffff,0,.9,0);b.rotation.x=-.3;[0x4dabf7,0xff8787,0xffd43b].forEach((k,j)=>{const m=B(q,.22,.2+j*.12,.05,k,-.3+j*.3,1.02,.07);m.rotation.x=-.3});q.position.set(x,0,z);q.rotation.y=.4;g.add(q)});
  g=P[8];{const h=new T.Group();h.position.set(0,6.5,0);[[0,2.6,0xffc531],[2.75,1.9,0x4dabf7],[4.8,1.35,0xe64980]].forEach(([a,l,k])=>{const m=add(h,new T.CylinderGeometry(1.15,1.15,.35,18,1,false,a,l),new T.MeshStandardMaterial({color:k,emissive:k,emissiveIntensity:.35,flatShading:true,side:T.DoubleSide}),Math.sin(a+l/2)*.12,0,Math.cos(a+l/2)*.12)});g.add(h);anim.push(t=>{h.rotation.set(.35,t*.7,0);h.position.y=6.4+Math.sin(t)*.15})}
  return P}
];
const ghostM=new T.MeshBasicMaterial({color:0x2f7fe0,transparent:true,opacity:.1,depthWrite:false});
/* герой Бульбик: росте разом із містом */
function hero(rank){const h=new T.Group(),b=new T.Group();h.add(b);S(b,.62,0xe03131,0,.72,-.05,{},2).scale.set(1,.86,1.12);B(b,.03,.1,1.25,0x222222,0,1.2,-.05);[[-.35,1.02,.2],[.35,1.02,.2],[-.42,.98,-.4],[.42,.98,-.4]].forEach(p=>S(b,.13,0x222222,...p));S(b,.38,0x222222,0,.85,.68,{},2);[-.16,.16].forEach(x=>{S(b,.13,0xffffff,x,.96,.97);S(b,.065,0x111111,x,.97,1.08)});[-.2,.2].forEach(x=>{const a=C(b,.025,.025,.4,0x222222,x,1.15,.7,5);a.rotation.z=-x*1.6;S(b,.06,0xffb020,x*1.55,1.55,.7)});
 const leg=[-1,1].flatMap(s=>[-.35,.05,.4].map(z=>{const l=B(b,.09,.42,.09,0x222222,s*.48,0,z);return l}));
 if(rank>0){C(b,.52,.56,.06,0xe0b060,0,1.16,.62,14);C(b,.28,.34,.26,0xe0b060,0,1.2,.62,12);C(b,.35,.36,.07,0x2f9e44,0,1.21,.62,12)}
 if(rank>1){B(b,.7,.62,.34,0x1c7ed6,0,.75,-.82);B(b,.5,.24,.12,0x74c0fc,0,.82,-1.02)}
 if(rank>2){[-.17,.17].forEach(x=>{const r=add(b,G("gl",()=>new T.TorusGeometry(.17,.03,6,14)),M(0xffd43b,GOLD),x,.97,1.1)});B(b,.12,.7,.12,0x868e96,.75,.3,.4);B(b,.34,.2,.14,0xadb5bd,.75,.98,.4)}
 if(rank>3){const m=add(b,G("cape",()=>new T.CylinderGeometry(.5,1,1.15,10,1,true,Math.PI*.62,Math.PI*.76)),new T.MeshStandardMaterial({color:0x7048e8,side:T.DoubleSide,flatShading:true}),0,.72,-.5);anim.push(t=>m.rotation.x=.12+Math.sin(t*3)*.05)}
 if(rank>4){C(b,.34,.3,.24,0xffc531,0,1.5,.62,8,GOLD);for(let i=0;i<6;i++){const a=i*Math.PI/3;add(b,G("cr",()=>new T.ConeGeometry(.09,.24,4)),M(0xffc531,GOLD),Math.cos(a)*.29,1.84,.62+Math.sin(a)*.29)}}
 h.scale.setScalar(1.05+rank*.08);h.userData={b,leg};return h}
export function start(box,opt){
 const N=opt.colors.length;let rn;try{rn=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"})}catch(e){return null}
 const dusk=opt.dusk;rn.setPixelRatio(Math.min(devicePixelRatio||1,1.75));rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFShadowMap;box.prepend(rn.domElement);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(34,1,1,200);sc.background=new T.Color(dusk?0x1c2447:0xbfe6ff);
 sc.add(new T.HemisphereLight(dusk?0x8ea2ff:0xffffff,dusk?0x2a2f4f:0x9ac28a,dusk?1.25:1.9));const sun=new T.DirectionalLight(dusk?0xffc9a0:0xfff2d8,dusk?1.5:2.5);sun.position.set(16,26,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-21,right:21,top:21,bottom:-21,far:70});sun.shadow.bias=-.0015;sc.add(sun);
 winM.emissiveIntensity=dusk?1.1:0;
 /* острів */
 const land=new T.Group();sc.add(land);C(land,17.5,17,1.2,0x74c15a,0,-1.2,0,40);C(land,17,12,3.4,0x9a6b43,0,-4.6,0,22);C(land,12,4,4.5,0x7d5433,0,-9.1,0,14);
 {const w=add(land,new T.CircleGeometry(90,40),new T.MeshStandardMaterial({color:dusk?0x24427c:0x4fb3e8,roughness:.4}),0,-6,0);w.rotation.x=-Math.PI/2;w.castShadow=false;const f=add(land,new T.RingGeometry(13.6,15.4,40),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}),0,-5.95,0);f.rotation.x=-Math.PI/2;f.castShadow=false;anim.push(t=>f.scale.setScalar(1+Math.sin(t*.8)*.015))}
 const pos=[...Array(N)].map((_,i)=>{const a=(i+.5)*Math.PI*2/N;return V(-Math.sin(a)*10.8,0,Math.cos(a)*10.8)}); /* 0 — ліворуч спереду, далі за годинниковою стрілкою */
 /* площа й доріжки */
 C(land,3.4,3.4,.08,0xe6cf9f,0,0,0,24);pos.forEach(p=>{const n=8;for(let i=1;i<=n;i++){const k=.3+.36*i/n,s=C(land,.42,.46,.07,i%2?0xe6cf9f:0xd9be86,p.x*k*1.08+(i%2?.16:-.16),0,p.z*k*1.08,7);s.castShadow=false}});
 /* фонтан */
 C(land,1.5,1.6,.45,0xdee2e6,0,.05,0,14);C(land,1.3,1.3,.1,0x4dabf7,0,.44,0,14);C(land,.2,.3,1.2,0xf1f3f5,0,.4,0,8);C(land,.7,.25,.2,0xf1f3f5,0,1.55,0,12);const drops=[...Array(8)].map((_,i)=>{const d=S(land,.1,0xa5d8ff,0,0,0,{},0);d.castShadow=false;anim.push(t=>{const k=(t*.7+i/8)%1,a=i*Math.PI/4;d.position.set(Math.cos(a)*k*1.1,1.8+k*1.1-k*k*2.4,Math.sin(a)*k*1.1)});return d});
 /* дерева, кущі, хмари */
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0,k=0;i<400&&k<46;i++){const a=rnd()*6.283,r=5+rnd()*11.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(pos.some(p=>Math.hypot(p.x-x,p.z-z)<5.4)||pos.some(p=>{const q=p.clone().normalize();return Math.abs(q.x*z-q.z*x)<1.1&&q.x*x+q.z*z>0}))continue;k++;const s=.7+rnd()*.6;if(rnd()<.55){C(land,.12*s,.17*s,.7*s,0x7a4a24,x,0,z,6);const cc=[0x3a9d4a,0x2f8a44,0x55b24f][k%3];for(let j=0;j<3;j++){const c=add(land,G("tr"+j,()=>new T.ConeGeometry(.95-j*.24,.95,7)),M(cc),x,(.95+j*.55)*s,z);c.scale.setScalar(s)}}else{C(land,.13*s,.18*s,.8*s,0x7a4a24,x,0,z,6);const c=S(land,.8,[0x5cb85a,0x7cc65a,0x4aa35a][k%3],x,1.45*s,z);c.scale.setScalar(s)}}
 for(let i=0;i<40;i++){const a=rnd()*6.283,r=4+rnd()*12.6,m=S(land,.13,[0xffd43b,0xff8787,0xffffff,0xb197fc][i%4],Math.cos(a)*r,.12,Math.sin(a)*r,{},0);m.castShadow=false}
 const cl=[...Array(6)].map((_,i)=>{const g=new T.Group();[[0,0,1.1],[1.1,-.1,.8],[-1.1,-.15,.75],[.3,.4,.8]].forEach(([x,y,s])=>{const m=S(g,1,0xffffff,x,y,0,{transparent:true,opacity:dusk?.35:.9},1);m.scale.setScalar(s);m.castShadow=m.receiveShadow=false});g.position.set(-26+i*10.5,7+i%3*2,-24-i%2*6);sc.add(g);return g});anim.push(t=>cl.forEach((g,i)=>g.position.x+=.004+(i%3)*.001),t=>cl.forEach(g=>{if(g.position.x>40)g.position.x=-40}));
 /* будівлі */
 const BL=opt.colors.map((c,i)=>{const g=new T.Group(),P=BUILD[i](c);g.position.copy(pos[i]);g.scale.setScalar(1.12);g.rotation.y=-pos[i].x*.035;sc.add(g);
  const plot=new T.Group();const e=C(plot,4.7,4.9,.1,0xc9a870,0,-.02,0,22);e.castShadow=false;g.add(plot);
  const gh=P.map(p=>{const q=p.clone(true);q.traverse(m=>{if(m.isMesh){m.material=ghostM;m.castShadow=m.receiveShadow=false}});g.add(q);return q});
  const main=M(c).clone();P.forEach(p=>{p.traverse(m=>{if(m.isMesh&&(m.material===M(c)||m.material===M(c,{metalness:.2})))m.material=main});p.visible=false;g.add(p)});const hit=new T.Mesh(new T.CylinderGeometry(4.6,4.6,6,10),new T.MeshBasicMaterial({visible:false}));hit.position.y=3;hit.userData.i=i;g.add(hit);
  return{g,P,gh,hit,main,n:0,gold:false}});
 const show=(i,n,gold,ghost=true)=>{const b=BL[i];b.n=n;b.gold=gold;b.P.forEach((p,k)=>{const on=k<8?k<n:gold;p.visible=on;p.position.y=0;p.scale.setScalar(1);b.gh[k].visible=ghost&&!on&&k<8})};
 const tw=[];const tween=(ms,f,done)=>tw.push({s:performance.now(),ms:RM?1:ms,f,done});
 const drop=(i,k)=>new Promise(r=>{const b=BL[i],p=b.P[k];p.visible=true;b.gh[k].visible=false;tween(620,x=>{const e=1-Math.pow(1-x,3),bo=x<1?Math.sin(x*Math.PI)*.12:0;p.position.y=(1-e)*5;p.scale.setScalar(Math.max(.01,.4+.6*e+bo))},()=>{p.position.y=0;p.scale.setScalar(1);puff(b.g.position);r()})});
 const puffs=[...Array(14)].map(()=>{const m=S(sc,.3,0xffffff,0,-50,0,{transparent:true,opacity:.7},0);m.castShadow=false;return m});
 function puff(p){puffs.forEach((m,i)=>{const a=i/14*6.283;tween(600,x=>{m.position.set(p.x+Math.cos(a)*(2.5+x*2.6),.3+x*.8,p.z+Math.sin(a)*(2.5+x*2.6));m.scale.setScalar(1.3*(1-x)+.01)},()=>m.position.y=-50)})}
 /* прапор: одна текстура й одна хвиля на все місто */
 const fC=document.createElement("canvas");fC.width=192;fC.height=128;const fT=new T.CanvasTexture(fC);fT.colorSpace=T.SRGBColorSpace;const flagMat=new T.MeshStandardMaterial({map:fT,side:T.DoubleSide,roughness:.8,emissive:0xffffff,emissiveMap:fT,emissiveIntensity:.3}),fG=new T.PlaneGeometry(1.5,1,10,2);fG.translate(.75,0,0);
 {const p=fG.attributes.position,X0=Array.from(p.array);anim.push(t=>{for(let i=0;i<p.count;i++){const x=X0[i*3];p.setZ(i,Math.sin(x*3.4-t*3.2)*.13*x)}p.needsUpdate=true})}
 const flagMesh=s=>{const m=new T.Mesh(fG,flagMat);m.scale.setScalar(s);m.position.set(.05,2.3-.55*s,0);m.castShadow=true;return m};
 {const p=new T.Group();C(p,.09,.12,6,0x5b6578,0,0,0,8);C(p,.5,.6,.25,0xdee2e6,0,0,0,10);S(p,.17,0xffc531,0,6.1,0,GOLD);const f=flagMesh(2.1);f.position.set(.08,4.85,0);p.add(f);p.position.set(0,.05,-2.35);land.add(p)}
 /* місця прикрас: дах, вивіска, подвір'я (координати споруди) */
 const SL=[{r:[-2.3,4.12,-.5],w:[-1.7,3.75],y:[.9,3.85]},{r:[0,2.62,0],w:[-1.6,3.75],y:[1.2,3.85]},{r:[-1.3,2.3,.8],w:[-1.5,3.7],y:[1,3.75]},{r:[-2.2,3.2,-1.6],w:[-3.6,2.4],y:[1.1,3.75]},{r:[-1.75,3.02,1.3],w:[-1.9,4.05],y:[1.5,4.05]}];
 const H0={T,B,C,S,R,M,add,G,GOLD,flagMesh,flagMat};
 function put(i,k,id,cv){const b=BL[i];b.d=b.d||{};const o=b.d[k];if(o){b.g.remove(o.g);o.a.forEach(f=>{const q=anim.indexOf(f);q>=0&&anim.splice(q,1)})}delete b.d[k];if(!id)return;const a=[],p=SL[i][k];let g;
  if(k==="w"){g=new T.Group();[-.75,.75].forEach(x=>C(g,.06,.07,1.7,0x6b4423,x,0,-.09,6));const tx=id==="gerb"?fT:new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;const m=B(g,1.95,1.3,.09,0xffffff,0,.75,0);m.material=[0,1,2,3].map(()=>M(0x6b4423)).concat(new T.MeshStandardMaterial({map:tx,roughness:.8,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.28}),M(0x8a5a34));g.position.set(p[0],0,p[1])}
  else{g=make(id,{...H0,anim:a});k==="r"?g.position.set(...p):g.position.set(p[0],0,p[1])}
  anim.push(...a);b.g.add(g);b.d[k]={g,a,id};const y0=g.position.y;tween(480,x=>{const e=1-Math.pow(1-x,3);g.position.y=y0+(1-e)*3;g.scale.setScalar(Math.max(.01,e+Math.sin(x*Math.PI)*.15))},()=>{g.position.y=y0;g.scale.setScalar(1)})}
 const paint=(i,c)=>BL[i].main.color.set(c||opt.colors[i]);
 const snap=()=>{const r=rn.getPixelRatio();rn.setPixelRatio(Math.max(1.5,r));rn.setSize(w,h,false);rn.render(sc,cam);const c=document.createElement("canvas");c.width=rn.domElement.width;c.height=rn.domElement.height;c.getContext("2d").drawImage(rn.domElement,0,0);rn.setPixelRatio(r);rn.setSize(w,h,false);return c};
 /* герой */
 let H=hero(opt.rank||0),at=V(0,0,4.2),to=null;sc.add(H);H.position.copy(at);
 const go=i=>{const p=pos[i].clone().normalize();to=[V(p.x*3.2,0,p.z*3.2),V(p.x*5.7,0,p.z*5.7)];const c=at.clone().normalize();if(c.dot(p)<.9)to.unshift(c.multiplyScalar(2.9))};
 const setRank=r=>{sc.remove(H);const o=H.position.clone();H=hero(r);H.position.copy(o);sc.add(H)};
 /* камера */
 let yaw=0,yawT=0,zoom=1,zT=1,cx=V(0,0,0),cT=V(0,0,0),dirty=2,w=1,h=1;const size=()=>{w=box.clientWidth;h=box.clientHeight;rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=2};new ResizeObserver(size).observe(box);size();
 const base=()=>w/h<1?64:w/h<1.35?56:47;
 let P0=new Map(),mv=0,dist=0;const cv=rn.domElement;cv.style.touchAction="pan-y";
 cv.addEventListener("pointerdown",e=>{P0.set(e.pointerId,[e.clientX,e.clientY]);mv=0;dist=0});
 addEventListener("pointermove",e=>{const o=P0.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0];if(P0.size===1){yawT+=dx*.006;mv+=Math.abs(dx)+Math.abs(e.clientY-o[1])}P0.set(e.pointerId,[e.clientX,e.clientY]);if(P0.size===2){const[a,b]=[...P0.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(dist)zT=Math.min(2.2,Math.max(.8,zT*d/dist));dist=d;mv=99}});
 const up=e=>{if(P0.delete(e.pointerId)&&mv<9&&e.type==="pointerup"){const r=cv.getBoundingClientRect(),q=new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),rc=new T.Raycaster();rc.setFromCamera(q,cam);const x=rc.intersectObjects(BL.map(b=>b.hit))[0];if(x)opt.pick(x.object.userData.i)}dist=0};addEventListener("pointerup",up);addEventListener("pointercancel",up);
 cv.addEventListener("wheel",e=>{if(!e.ctrlKey)return;e.preventDefault();zT=Math.min(2.2,Math.max(.8,zT*(1-e.deltaY*.002)))},{passive:false});
 const focus=i=>{if(i==null){cT.set(0,0,0);zT=1;return}yawT=Math.round(yawT/6.2832)*6.2832;cT.copy(pos[i]).multiplyScalar(.9);cT.y=1.4;zT=w/h<.9?2.1:1.9;go(i)};
 const lab=opt.labels||[],tmp=V();let vis=true,last=0,slow=0,fr=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(box);
 function frame(now){requestAnimationFrame(frame);if(now-last<(slow?48:30))return;if(!vis){while(tw.length){const q=tw.pop();if(q.s<=now||RM){q.f(1);q.done&&q.done()}}last=now;return}/* сцени не видно — не малюємо, але рух не зависає */const dt=Math.min(.1,(now-last)/1000);last=now;const t=RM?0:now/1000;
  for(let i=tw.length-1;i>=0;i--){const q=tw[i],x=Math.min(1,(now-q.s)/q.ms);if(x<0)continue;q.f(x);if(x===1){tw.splice(i,1);q.done&&q.done()}}
  anim.forEach(f=>f(t));
  if(to&&to.length){const d=to[0].clone().sub(at),l=d.length();if(l<.12){to.shift()}else{d.multiplyScalar(Math.min(1,dt*3.4/l));at.add(d);const a=Math.atan2(d.x,d.z);let q=a-H.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));H.rotation.y+=q*.25}H.userData.leg.forEach((m,i)=>m.rotation.x=Math.sin(now/70+i*2)*.5);H.userData.b.position.y=Math.abs(Math.sin(now/110))*.09;H.position.copy(at)}else{H.userData.b.position.y=RM?0:Math.sin(now/500)*.03;let q=-yaw-H.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));H.rotation.y+=q*.06}
  yaw+=(yawT-yaw)*.12;zoom+=(zT-zoom)*.1;cx.lerp(cT,.1);const D=base()/zoom,el=.62;cam.position.set(cx.x-Math.sin(yaw)*D*Math.cos(el),D*Math.sin(el)+1,cx.z+Math.cos(yaw)*D*Math.cos(el));cam.lookAt(cx.x,1.2+cx.y,cx.z);
  rn.render(sc,cam);const c0=performance.now();
  lab.forEach((e,i)=>{tmp.copy(pos[i]).setY(-.2);tmp.x+=-Math.sin(yaw)*4.6;tmp.z+=Math.cos(yaw)*4.6;if(Math.abs(yaw%6.2832)<.3&&zT<1.2)tmp.x+=Math.abs(pos[i].z)<5?Math.sign(pos[i].x)*2.6:0;tmp.project(cam);e.style.transform=`translate(-50%,-10%) translate(${((tmp.x+1)/2*w).toFixed(1)}px,${((1-tmp.y)/2*h).toFixed(1)}px)`});
  if(++fr===50){const a=performance.now();if(dt>.075&&!slow){slow=1;rn.setPixelRatio(1);rn.shadowMap.enabled=false;sun.castShadow=false;mats.forEach(m=>m.needsUpdate=true);size()}fr=0}}
 requestAnimationFrame(frame);
 return{put,paint,snap,flag:f=>{f(fC);fT.needsUpdate=true},show,drop,focus,setRank,go,turn:d=>{yawT+=d},get info(){return rn.info.render}}}
