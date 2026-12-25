/* 🌱 6 клас: мікроферма. Споруди (8 частин + золота), герой Бульбик, місця прикрас */
import{T,M,G,add,B,C,S,R,W,GOLD,anim,part}from"./prym.js";
export const BUILD=[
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
/* герой Бульбик: росте разом із містом */
export function hero(rank){const h=new T.Group(),b=new T.Group();h.add(b);S(b,.62,0xe03131,0,.72,-.05,{},2).scale.set(1,.86,1.12);B(b,.03,.1,1.25,0x222222,0,1.2,-.05);[[-.35,1.02,.2],[.35,1.02,.2],[-.42,.98,-.4],[.42,.98,-.4]].forEach(p=>S(b,.13,0x222222,...p));S(b,.38,0x222222,0,.85,.68,{},2);[-.16,.16].forEach(x=>{S(b,.13,0xffffff,x,.96,.97);S(b,.065,0x111111,x,.97,1.08)});[-.2,.2].forEach(x=>{const a=C(b,.025,.025,.4,0x222222,x,1.15,.7,5);a.rotation.z=-x*1.6;S(b,.06,0xffb020,x*1.55,1.55,.7)});
 const leg=[-1,1].flatMap(s=>[-.35,.05,.4].map(z=>{const l=B(b,.09,.42,.09,0x222222,s*.48,0,z);return l}));
 if(rank>0){C(b,.52,.56,.06,0xe0b060,0,1.16,.62,14);C(b,.28,.34,.26,0xe0b060,0,1.2,.62,12);C(b,.35,.36,.07,0x2f9e44,0,1.21,.62,12)}
 if(rank>1){B(b,.7,.62,.34,0x1c7ed6,0,.75,-.82);B(b,.5,.24,.12,0x74c0fc,0,.82,-1.02)}
 if(rank>2){[-.17,.17].forEach(x=>{const r=add(b,G("gl",()=>new T.TorusGeometry(.17,.03,6,14)),M(0xffd43b,GOLD),x,.97,1.1)});B(b,.12,.7,.12,0x868e96,.75,.3,.4);B(b,.34,.2,.14,0xadb5bd,.75,.98,.4)}
 if(rank>3){const m=add(b,G("cape",()=>new T.CylinderGeometry(.5,1,1.15,10,1,true,Math.PI*.62,Math.PI*.76)),new T.MeshStandardMaterial({color:0x7048e8,side:T.DoubleSide,flatShading:true}),0,.72,-.5);anim.push(t=>m.rotation.x=.12+Math.sin(t*3)*.05)}
 if(rank>4){C(b,.34,.3,.24,0xffc531,0,1.5,.62,8,GOLD);for(let i=0;i<6;i++){const a=i*Math.PI/3;add(b,G("cr",()=>new T.ConeGeometry(.09,.24,4)),M(0xffc531,GOLD),Math.cos(a)*.29,1.84,.62+Math.sin(a)*.29)}}
 h.scale.setScalar(1.05+rank*.08);h.userData={b,leg};return h}
export const SL=[{r:[-2.3,4.12,-.5],w:[-1.7,3.75],y:[.9,3.85]},{r:[0,2.62,0],w:[-1.6,3.75],y:[1.2,3.85]},{r:[-1.3,2.3,.8],w:[-1.5,3.7],y:[1,3.75]},{r:[-2.2,3.2,-1.6],w:[-3.6,2.4],y:[1.1,3.75]},{r:[-1.75,3.02,1.3],w:[-1.9,4.05],y:[1.5,4.05]}];
/* двері, у які можна зайти: i — споруда, d — двері, h — висота таблички, o — де стати після виходу, t — кімната */
export const inside=[{i:0,d:[-.3,1.25],h:2.75,o:[-.2,2.9],t:"gal"},{i:4,d:[0,2.15],h:3.55,o:[0,2.6],t:"trof"}];
export const theme={centre(land){
 C(land,1.5,1.6,.45,0xdee2e6,0,.05,0,14);C(land,1.3,1.3,.1,0x4dabf7,0,.44,0,14);C(land,.2,.3,1.2,0xf1f3f5,0,.4,0,8);C(land,.7,.25,.2,0xf1f3f5,0,1.55,0,12);const drops=[...Array(8)].map((_,i)=>{const d=S(land,.1,0xa5d8ff,0,0,0,{},0);d.castShadow=false;anim.push(t=>{const k=(t*.7+i/8)%1,a=i*Math.PI/4;d.position.set(Math.cos(a)*k*1.1,1.8+k*1.1-k*k*2.4,Math.sin(a)*k*1.1)});return d});}};
/* золота статуя героя й фігурка флюгера (для dekor.js) */
export function statue(q){S(q,.5,0xffc531,0,1.1,0,GOLD,2).scale.set(1,.85,1.1);S(q,.32,0xffd96b,0,1.25,.5,GOLD,2);[-.15,.15].forEach(x=>{const a=C(q,.03,.03,.35,0xffc531,x,1.5,.5,5,GOLD);a.rotation.z=-x*1.8;S(q,.06,0xffc531,x*1.7,1.85,.5,GOLD)});[[-.28,1.42,.05],[.28,1.42,.05],[0,1.5,-.2]].forEach(p=>S(q,.1,0xc98a00,...p));}
export function vane(q){S(q,.3,0xe03131,0,.32,0,{},2).scale.set(1.15,.85,.7);S(q,.17,0x222222,.34,.32,0);[-.12,.12].forEach(x=>S(q,.08,0x222222,x,.48,.14));}
