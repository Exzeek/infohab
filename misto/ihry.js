/* 🎮 Куточки ігор у «Місті класу»: акваріум (Рибалка), ринок (Цифрова ферма), кінотеатр (мультики й кадри з рюкзака).
   Стоять у проміжках між спорудами, з'являються, щойно є що показати. Числа бере ui.js, тут лише вигляд. */
import{T,V,RM,M,G,add,B,C,S,glow}from"./prym.js";
import{canvas,tex}from"./krasa.js";
/* місце: який проміжок між спорудами (0 — спереду, 1 — ліворуч, −1 — праворуч) */
export const KUT=[["aq",0],["ry",1],["ki",-1]];
export const kutPos=N=>KUT.map(([k,q])=>{const a=q*Math.PI*2/N;const r=q?14.1:12.9;return V(-Math.sin(a)*r,0,Math.cos(a)*r)});
/* види з Рибалки: [спина, черево, розмір] */
export const FISH={plitka:["Плітка",0x5c6f80,0xe8eef3,.2],karas:["Карась",0x9a7020,0xf2d27a,.22],okun:["Окунь",0x4f7022,0xe8592c,.23],lyashch:["Лящ",0x6b5836,0xd8c9a4,.27],korop:["Короп",0x7a5012,0xe2b257,.28],sudak:["Судак",0x57664f,0xd7dccd,.27],shchuka:["Щука",0x35592a,0xdfe8b8,.32],som:["Сом",0x3a372c,0xa59c86,.36],zolota:["Золота рибка",0xf06010,0xffd166,.2]};
export const CROP={"Редиска":0xe03170,"Горох":0x74b816,"Соняшник":0xffc020,"Броколі":0x2b8a3e};
const sign=(g,t,x,y,z,w=2.5)=>{const h=.5,m=add(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(canvas(Math.round(w*150),Math.round(h*150),(k,a,b)=>{k.fillStyle="#1b2233";k.beginPath();k.roundRect(0,0,a,b,18);k.fill();k.strokeStyle="#ffd43b";k.lineWidth=6;k.beginPath();k.roundRect(4,4,a-8,b-8,14);k.stroke();k.fillStyle="#fff";k.textAlign="center";k.textBaseline="middle";let s=44;do k.font=`800 ${s}px Nunito,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;while(k.measureText(t).width>a-30&&--s>20);k.fillText(t,a/2,b*.54)})),toneMapped:false,transparent:true}),x,y,z);m.castShadow=false;return m};
const fish=(g,k,s,crown)=>{const[,a,b]=FISH[k]||FISH.karas,q=new T.Group(),o=S(q,1,a,0,0,0,{roughness:.45,emissive:a,emissiveIntensity:.35},1);o.scale.set(s*1.35,s*.72,s*.42);const u=S(q,1,b,0,-s*.16,0,{roughness:.5,emissive:b,emissiveIntensity:.25},1);u.scale.set(s*1.15,s*.56,s*.44);
 const t=add(q,G("ft",()=>{const e=new T.ConeGeometry(.5,.8,4);e.rotateZ(-Math.PI/2);e.scale(1,1,.25);return e}),M(a),-s*1.55,0,0);t.scale.setScalar(s*1.25);const f=add(q,G("ff",()=>{const e=new T.ConeGeometry(.35,.6,3);e.scale(1,1,.2);return e}),M(b),-s*.1,s*.78,0);f.scale.setScalar(s);
 [-1,1].forEach(z=>{S(q,s*.13,0xffffff,s*.85,s*.14,z*s*.3);S(q,s*.07,0x111111,s*.92,s*.15,z*s*.38)});if(crown)[-1,0,1].forEach(i=>add(q,G("fk",()=>new T.ConeGeometry(.12,.3,4)),M(0xffc531,glow(0xffa800,.6)),s*.5+i*s*.16,s*.86,0).scale.setScalar(s*1.6));
 q.traverse(m=>{m.castShadow=false});g.add(q);return[q,t]};
/* k — куточок, d — дані; повертає {g, a: рух} */
export function kut(k,d){const g=new T.Group(),a=[];
 if(k==="aq"){B(g,3.7,.5,1.9,0x4a5672,0,0,0);B(g,3.9,.12,2.1,0xe9ecf4,0,.44,0);
  B(g,3.4,.12,1.6,0xe8cf95,0,.56,0);const w=B(g,3.38,1.62,1.58,0x3aa6e0,0,.62,0,{transparent:true,opacity:.17,roughness:.1,depthWrite:false});w.castShadow=false;
  [[-1.7,-.8],[1.7,-.8],[-1.7,.8],[1.7,.8]].forEach(([x,z])=>B(g,.09,1.8,.09,0x343b4d,x,.56,z));[-.8,.8].forEach(z=>B(g,3.5,.1,.1,0x343b4d,0,2.32,z));[-1.7,1.7].forEach(x=>B(g,.1,.1,1.7,0x343b4d,x,2.32,0));
  [[-1.3,-.4,.9],[-1.05,.35,.6],[1.35,-.3,1.05],[.95,.4,.55],[.1,-.55,.75]].forEach(([x,z,h],i)=>{const p=new T.Group();p.position.set(x,.68,z);[-.07,.07].forEach((o,j)=>add(p,G("wd",()=>{const e=new T.ConeGeometry(.09,1,5);e.translate(0,.5,0);return e}),M([0x2f9e44,0x51cf66][j]),o,0,o).scale.y=h*(1-j*.25));g.add(p);a.push(t=>p.rotation.z=Math.sin(t*1.1+i*1.7)*.1)});
  [[-.5,.45,.17],[.45,-.35,.22],[1.2,.45,.13]].forEach(([x,z,r])=>S(g,r,0x868e96,x,.7,z,{},0));
  const F=d.fish.map(q=>[q,FISH[q][3],0]).concat(d.boss?[["korop",.42,1]]:[]).slice(0,10);F.forEach(([q,s,b],i)=>{const[f,tl]=fish(g,q,s*1.18,b),y=.98+((i*.37)%1)*1,r=1.05-(i%3)*.16,v=(.34+((i*.23)%.3))*(i%2?1:-1),z=.36;a.push(t=>{const u=t*v+i*2.1;f.position.set(Math.cos(u)*r,y+Math.sin(t*.8+i)*.07,Math.sin(u)*z);f.rotation.y=Math.atan2(-Math.cos(u)*z*v,-Math.sin(u)*r*v);tl.rotation.y=Math.sin(t*7+i)*.5})});
  [0,1,2,3].forEach(i=>{const b=S(g,.045,0xffffff,0,1,0,{transparent:true,opacity:.75});b.castShadow=false;a.push(t=>{const u=(t*.35+i*.25)%1;b.position.set(-.55+i*.45+Math.sin(t*2+i)*.05,.75+u*1.4,.2-i*.12)})});
  sign(g,"🐠 "+d.t,0,.27,1.07)}
 else if(k==="ry"){const L=d.crops.slice(0,4),n=L.length;[-1.75,1.75].forEach(x=>[-.7,.7].forEach(z=>C(g,.06,.07,z>0?2.1:2.4,0x8a5a34,x,0,z,6)));
  for(let i=0;i<8;i++){const m=B(g,.47,.07,1.95,i%2?0xffffff:0xe8590c,-1.65+i*.47,2.2,0);m.rotation.x=.16}B(g,3.8,.75,.95,0xc98f56,0,0,.05);B(g,3.95,.08,1.1,0x8a5a34,0,.75,.05);
  L.forEach(([nm,kg],i)=>{const x=(i-(n-1)/2)*.92;B(g,.8,.3,.72,0xe0b57c,x,.83,.05);B(g,.68,.04,.6,0x5f3d1f,x,1.12,.05);const N=Math.max(3,Math.min(14,Math.round(kg*4)));for(let j=0;j<N;j++){const q=j*2.4,r=.07*Math.sqrt(j),y=1.2+(j<7?0:.13);const s=S(g,.1,CROP[nm]||0x51cf66,x+Math.cos(q)*r*1.15,y,.05+Math.sin(q)*r,{},0);if(j%3===0)add(g,G("lf",()=>new T.ConeGeometry(.05,.16,4)),M(0x2f9e44),s.position.x,y+.12,s.position.z)}});
  /* продавець */const p=new T.Group();C(p,.24,.32,.75,0x2f9e44,0,0,0,9);S(p,.25,0xffd8b0,0,1,0,{},1);C(p,.36,.36,.05,0xf2cc6b,0,1.14,0,12);C(p,.2,.22,.18,0xf2cc6b,0,1.16,0,10);[-.09,.09].forEach(x=>S(p,.03,0x222222,x,1.03,.22));p.position.set(.2,.55,-.55);g.add(p);a.push(t=>{p.rotation.y=Math.sin(t*.7)*.35;p.position.y=.55+Math.abs(Math.sin(t*1.8))*.05});
  sign(g,"🥬 "+d.t,0,.42,.545)}
 else{[-1.75,1.75].forEach(x=>B(g,.16,2.9,.16,0x343b4d,x,0,-.5));B(g,3.8,2.35,.14,0x1b2233,0,.75,-.5);
  const scr=add(g,new T.PlaneGeometry(3.5,1.97),new T.MeshBasicMaterial({map:d.tx,toneMapped:false}),0,1.98,-.42);scr.castShadow=false;if(d.n>1&&!RM){let last=-1;a.push(t=>{const i=Math.floor(t*3)%d.n;if(i!==last){last=i;d.tx.offset.x=i/d.n}})}
  for(let i=0;i<9;i++)[3.14].forEach(y=>{const l=S(g,.08,0xffe08a,-1.75+i*.4375,y,-.42,glow(0xffb81f,1));l.castShadow=false;a.push(t=>l.scale.setScalar(Math.sin(t*4+i*1.3)>0?1.3:.75))});
  [[.75,0xe03131],[1.45,0x7048e8]].forEach(([z,c])=>{B(g,2.9,.12,.4,c,0,.34,z);B(g,2.9,.38,.09,c,0,.46,z+.18);[-1.2,1.2].forEach(x=>B(g,.12,.34,.34,0x343b4d,x,0,z))});
  sign(g,"🎬 "+d.t,0,.5,-.41,3)}
 return{g,a}}
/* екран кінотеатру з картинки (мультик) чи смужки кадрів */
export function ekran(img,n){const c=canvas(320*(n>1?Math.min(n,12):1),180,(k,w,h)=>{const N=n>1?Math.min(n,12):1,fw=img.width/(n>1?n:1);for(let i=0;i<N;i++){const X=i*320;k.save();k.beginPath();k.rect(X,0,320,h);k.clip();k.fillStyle=n>1?"#fff":"#0d1330";k.fillRect(X,0,320,h);const s=n>1?Math.min(320/fw,h/img.height)*.94:Math.max(320/fw,h/img.height);k.drawImage(img,i*fw,0,fw,img.height,X+160-fw*s/2,h/2-img.height*s/2,fw*s,img.height*s);k.restore()}});
 const t=tex(c);t.repeat.set(1/(n>1?Math.min(n,12):1),1);return{tx:t,n:n>1?Math.min(n,12):1}}
