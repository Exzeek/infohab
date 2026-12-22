/* ✨ Краса МультСтудії: якість під пристрій, тіні, світло сцени, живі очі й рот, хутро, луска, блиск, трава, листя, вода.
   Рівень якості: 2 — усе; 1 — тіні й фони без хутра; 0 — як було раніше (слабкий шкільний комп'ютер). Знижується сам. */
import * as THREE from "../../site/vendor/three.module.min.js";
const TAU=Math.PI*2,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
export const uT={value:0};

/* ---------- якість ---------- */
export const Q={level:2,forced:false,on:null};
{const f=new URLSearchParams(location.search).get("q");if(f!==null&&/^[012]$/.test(f)){Q.level=+f;Q.forced=true}
 else{try{const s=JSON.parse(localStorage.getItem("ms-q")||"null");if(s&&Date.now()-s.t<14*864e5)Q.level=s.l}catch(e){}const m=navigator.deviceMemory,c=navigator.hardwareConcurrency;if(Q.level===2&&((m&&m<=2)||(c&&c<=2)||matchMedia("(pointer: coarse)").matches))Q.level=1}}
/* міряємо кадри: якщо сцена йде ривками (менше 24 кадрів за секунду), вимикаємо найважче й запам'ятовуємо */
let fr=[],lastF=0,wait=performance.now()+3500;
export function measure(){const n=performance.now(),d=n-lastF;lastF=n;if(Q.forced||!Q.level||document.hidden||n<wait||d>4000){if(d>4000)fr.length=0;return}fr.push(d);
 /* зовсім слабкий пристрій видно вже за 10 кадрів — одразу найпростіша графіка */
 const mid=()=>[...fr].sort((a,b)=>a-b)[fr.length>>1];let slow=fr.length===10&&mid()>160;if(!slow&&fr.length<70)return;const m=mid();fr.length=0;
 if(m>42){Q.level=slow?0:Q.level-1;wait=n+4000;try{localStorage.setItem("ms-q",JSON.stringify({l:Q.level,t:Date.now()}))}catch(e){}if(Q.on)Q.on()}}
export function pause(ms){wait=Math.max(wait,performance.now()+ms)}

/* ---------- текстури, намальовані кодом ---------- */
const TX={};
function rnd(seed){let s=seed*9301+49297;return()=>(s=(s*9301+49297)%233280)/233280}
function cv(w,h,f){const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);return c}
function tex(key,w,h,f,srgb,rx,ry){if(TX[key])return TX[key];const t=new THREE.CanvasTexture(cv(w,h,f));t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return TX[key]=t}
/* м'які плями, щоб земля не була однотонною (множиться на колір ґрунту) */
const patchy=(amp,sd)=>(x,w,h)=>{x.fillStyle="#fff";x.fillRect(0,0,w,h);const r=rnd(sd);for(let i=0;i<260;i++){const X=r()*w,Y=r()*h,q=6+r()*34,k=r()>.5?0:255,g=x.createRadialGradient(X,Y,0,X,Y,q);g.addColorStop(0,`rgba(${k},${k},${k},${amp})`);g.addColorStop(1,`rgba(${k},${k},${k},0)`);x.fillStyle=g;for(const a of[-w,0,w])for(const b of[-h,0,h]){x.setTransform(1,0,0,1,a,b);x.fillRect(X-q,Y-q,q*2,q*2)}x.setTransform(1,0,0,1,0,0)}};
const grains=(n,sd)=>(x,w,h)=>{x.fillStyle="#808080";x.fillRect(0,0,w,h);const r=rnd(sd);for(let i=0;i<n;i++){const v=90+r()*110|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)}};
/* нормалі з карти висот */
function normalTex(key,n,hf,str,rx){if(TX[key])return TX[key];const H=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++)H[y*n+x]=hf(x/n,y/n);const c=cv(n,n,x=>{const im=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=(H[j*n+(i+1)%n]-H[j*n+(i+n-1)%n])*str,b=(H[((j+1)%n)*n+i]-H[((j+n-1)%n)*n+i])*str,l=Math.hypot(a,b,1),o=(j*n+i)*4;im.data[o]=(-a/l*.5+.5)*255;im.data[o+1]=(b/l*.5+.5)*255;im.data[o+2]=(1/l*.5+.5)*255;im.data[o+3]=255}x.putImageData(im,0,0)});
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,rx);t.anisotropy=4;return TX[key]=t}
const waveN=()=>normalTex("wave",128,(u,v)=>{let h=0;[[1,2,.3],[2,-1,1.7],[3,1,2.6],[-2,3,.9],[4,3,4.1],[-3,5,5.2]].forEach(([a,b,p],i)=>h+=Math.sin(TAU*(a*u+b*v)+p)/(1.6+i*.7));return h},1.5,14);
const scaleN=()=>normalTex("scale",128,(u,v)=>{let m=0;const X=u*4,Y=v*4;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const r=Math.floor(Y)+b,cx=Math.floor(X)+a+(r&1?.5:0),dx=X-cx-.5,dy=Y-r-.5,d=Math.hypot(dx,dy);if(d<.6)m=Math.max(m,Math.sqrt(1-d*d/.36))}return m},3.2,3);

/* віддзеркалення для металу, скла й води: маленьке «небо», намальоване кодом */
let ENV=null;export function envMap(renderer){if(ENV)return ENV;const s=new THREE.Scene(),dome=new THREE.Mesh(new THREE.SphereGeometry(20,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"varying vec3 p;void main(){float y=p.y;vec3 c=mix(vec3(.62,.7,.86),vec3(.2,.42,.95),smoothstep(0.,.8,y));c=mix(vec3(.32,.28,.3),c,smoothstep(-.12,.08,y));c+=vec3(3.2,2.9,2.4)*smoothstep(.93,.985,dot(p,normalize(vec3(.4,.75,.55))));c+=vec3(1.3)*smoothstep(.9,.97,dot(p,normalize(vec3(-.8,.45,.4))));gl_FragColor=vec4(c,1.);}"}));s.add(dome);
 const g=new THREE.PMREMGenerator(renderer);ENV=g.fromScene(s,.03).texture;g.dispose();dome.geometry.dispose();dome.material.dispose();return ENV}

/* ---------- світло сцени ---------- */
export const LIGHTS={day:{e:"☀️",n:"День"},morning:{e:"🌅",n:"Ранок"},evening:{e:"🌇",n:"Вечір"},night:{e:"🌙",n:"Ніч"}};
const LV={day:{h:[0xffffff,0x8a7f99,1.25],s:[0xfff1dc,2.1,[4,9,6]],r:[0x9ec5ff,.9],bg:1},
 morning:{h:[0xfff0e6,0x8fa3b8,1.05],s:[0xffc98a,2.2,[8,4.2,5]],r:[0xa9d0ff,1],bg:.98,t:["#ffb37a",.34,"#ffe3c2",.5]},
 evening:{h:[0xffd3bd,0x5a4a7a,.8],s:[0xff8a4a,2.4,[-8,3.4,4]],r:[0xb58cff,1.1],bg:.8,t:["#5b3a8c",.5,"#ff8b4d",.62]},
 night:{h:[0x93a9ea,0x2c3160,1.05],s:[0xb4c6ff,1.5,[-4,8,5]],r:[0x6d8bff,.9],bg:.34,t:["#0a1030",.86,"#24346e",.72]}};
const mixC=(a,b,k)=>"#"+new THREE.Color(a).lerp(new THREE.Color(b),k).getHexString();
/* кольори неба: верх і низ під обране світло */
export function skyCols(top,bot,l){const t=(LV[l]||LV.day).t;return t?[mixC(top,t[0],t[1]),mixC(bot,t[2],t[3])]:[top,bot]}
export function setLight(scene,hemi,sun,rim,l){const v=LV[l]||LV.day;hemi.color.setHex(v.h[0]);hemi.groundColor.setHex(v.h[1]);hemi.intensity=v.h[2];sun.color.setHex(v.s[0]);sun.intensity=v.s[1];sun.position.set(...v.s[2]);rim.color.setHex(v.r[0]);rim.intensity=v.r[1];
 scene.backgroundIntensity=scene.background&&scene.background.userData&&scene.background.userData.sky?1:v.bg}
export function shadows(renderer,sun){const on=Q.level>0,z=Q.level>1?2048:1024;renderer.shadowMap.enabled=on;renderer.shadowMap.type=THREE.PCFSoftShadowMap;sun.castShadow=on;const c=sun.shadow.camera;c.left=-9;c.right=9;c.top=9;c.bottom=-8;c.near=.5;c.far=34;c.updateProjectionMatrix();sun.shadow.bias=-.0006;sun.shadow.normalBias=.035;sun.shadow.radius=3;
 if(sun.shadow.mapSize.x!==z){sun.shadow.mapSize.set(z,z);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}
/* хто кидає тінь: усе непрозоре, крім неба, ламп і землі */
export function castAll(root){root.traverse(o=>{if(!o.isMesh||o.userData.nosh)return;const m=o.material;if(Array.isArray(m)||m.transparent||m.isMeshBasicMaterial||m.isShaderMaterial)return;o.castShadow=!(m.emissiveIntensity>.9&&m.emissive&&m.emissive.getHex());o.receiveShadow=true})}
/* зірки, коли на сцені ніч */
export function nightStars(g,far){const n=420,p=new Float32Array(n*3),r=rnd(5);for(let i=0;i<n;i++){const a=r()*TAU,y=.06+r()*.94,q=Math.sqrt(1-y*y);p.set([Math.cos(a)*q*far,y*far*.7+2,-Math.abs(Math.sin(a)*q*far)],i*3)}const b=new THREE.BufferGeometry();b.setAttribute("position",new THREE.BufferAttribute(p,3));const s=new THREE.Points(b,new THREE.PointsMaterial({color:"#fff",size:.2,fog:false,transparent:true,opacity:.9}));s.userData.deco=1;g.add(s);
 const m=new THREE.Mesh(new THREE.SphereGeometry(1.5,24,16),new THREE.MeshBasicMaterial({color:"#fff7d6",fog:false}));m.position.set(-9,11,-24);m.userData.deco=m.userData.nosh=1;g.add(m)}

/* ---------- живі очі й рот ---------- */
const MD=()=>new THREE.MeshStandardMaterial({color:"#7a1f2b",roughness:.6}),TG=()=>new THREE.MeshStandardMaterial({color:"#ff8c9a",roughness:.5}),SM=()=>new THREE.MeshStandardMaterial({color:"#3b2a2a",roughness:.6});
let mD,mT,mS,gS,gT,gL;
/* рот: заплющений — маленька усмішка, під час мови — відкривається. w — ширина; own — у героя вже є своя усмішка */
export function mouth(par,y,z,w,own){mD=mD||MD();mT=mT||TG();mS=mS||SM();gS=gS||new THREE.SphereGeometry(1,20,14);gT=gT||new THREE.TorusGeometry(1,.16,8,20,Math.PI);
 const g=new THREE.Group();g.position.set(0,y,z);const a=new THREE.Mesh(gS,mD),b=new THREE.Mesh(gS,mT);a.scale.set(w,w*.9,w*.35);b.position.set(0,-w*.42,w*.12);b.scale.set(w*.62,w*.4,w*.3);const o=new THREE.Group();o.add(a,b);o.visible=false;g.add(o);let c=null;if(!own){c=new THREE.Mesh(gT,mS);c.scale.setScalar(w*.85);c.rotation.z=Math.PI;c.position.y=w*.3;g.add(c)}par.add(g);g.userData.mouth={o,c};return g}
export function faceScan(P){P.eyeG=[];P.mouthG=[];P.smileG=[];P.root.traverse(o=>{if(o.userData.eye)P.eyeG.push(o);if(o.userData.mouth)P.mouthG.push(o.userData.mouth);if(o.userData.smile)P.smileG.push(o)});P.bl=Math.random()*4}
export function face(P,s,t){if(!P.eyeG)return;const c=(t*.9+P.bl+s.x*.37)%4.2,k=RM?1:s.say&&/💤/.test(s.say)?.08:c<.16?Math.max(.08,Math.abs(c-.08)/.08):c>.42&&c<.54&&(P.bl*7|0)%2?Math.max(.08,Math.abs(c-.48)/.06):1;P.eyeG.forEach(e=>e.scale.y=k);
 const talk=s.say&&/[a-zа-яіїєґ]/i.test(s.say)&&!/💤/.test(s.say),m=!talk?0:RM?.6:.22+.78*Math.abs(Math.sin(t*10.5+P.bl)*Math.sin(t*6.1+1));P.mouthG.forEach(q=>{q.o.visible=m>0;q.o.scale.set(1-.18*m,Math.max(.05,m),1);if(q.c)q.c.visible=!m});P.smileG.forEach(q=>q.visible=!m)}

/* ---------- хутро: тонкі «шари» над тілом, у кожному вирізано волосинки ---------- */
const FM={};const LAY=7;
function furMat(col){if(FM[col])return FM[col];const m=new THREE.MeshStandardMaterial({color:col,roughness:.95});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nattribute float aL;varying float vL;varying vec3 vF;").replace("#include <begin_vertex>","vec3 transformed=vec3(position);vL=aL;vF=normalize(position+.0001);transformed+=normal*aL*FURL;transformed.y-=aL*aL*FURL*.35;".replace(/FURL/g,".15"));
  s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying float vL;varying vec3 vF;float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}").replace("#include <color_fragment>","#include <color_fragment>\nvec3 q=vF*30.;q.y+=vL*.9;vec3 c=floor(q),f=fract(q)-.5;float rn=h31(c);f-=(vec3(h31(c+7.),h31(c+13.),h31(c+19.))-.5)*.42;float d=length(f);if(rn<vL*.55||d>.62-.5*vL)discard;diffuseColor.rgb*=.66+.5*vL+.1*(rn-.5);")};
 m.customProgramCacheKey=()=>"fur";return FM[col]=m}
let fSph=null;const furLs=(()=>{const a=new Float32Array(LAY);for(let i=0;i<LAY;i++)a[i]=(i+1)/LAY;return a})();
export function addFur(mesh,col){if(!fSph){fSph=new THREE.SphereGeometry(1,28,20)}const src=mesh.userData.furGeo||(mesh.geometry.type==="SphereGeometry"?fSph:mesh.geometry),g=src.clone();g.setAttribute("aL",new THREE.InstancedBufferAttribute(furLs,1));const im=new THREE.InstancedMesh(g,furMat(col),LAY),I=new THREE.Matrix4();for(let i=0;i<LAY;i++)im.setMatrixAt(i,I);im.raycast=()=>{};im.receiveShadow=true;im.userData.nosh=1;im.frustumCulled=false;mesh.add(im)}

/* гарніші матеріали готових героїв */
const KM={};
export function heroLook(P,kind,renderer){if(!Q.level||P.ghost)return;const hex=o=>o.material&&o.material.color?"#"+o.material.color.getHexString():"";
 if((kind==="cat"||kind==="fox")&&Q.level>1){const L=[];P.root.traverse(o=>{if(!o.isMesh||o===P.shadow||o.material.transparent)return;const c=hex(o),ok=kind==="cat"?["#ffa94d","#fff4e6","#e8590c"]:["#ff7a1a","#fff9f0","#3b2a20"],t=o.geometry.type;if(!ok.includes(c)||(t!=="SphereGeometry"&&t!=="CapsuleGeometry"))return;if(o===P.legL||o===P.legR)return;const ws=new THREE.Vector3();o.getWorldScale(ws);if(Math.max(ws.x,ws.y,ws.z)<.2)return;L.push([o,c])});L.forEach(([o,c])=>addFur(o,c));return}
 const E=()=>envMap(renderer),mk=(k,f)=>KM[k]||(KM[k]=f());
 P.root.traverse(o=>{if(!o.isMesh||o===P.shadow||!o.material.isMeshStandardMaterial||o.material.transparent)return;const c=hex(o),m=o.material;
  if(kind==="dragon"&&c==="#51cf66")o.material=mk("dr",()=>new THREE.MeshStandardMaterial({color:"#46c45c",roughness:.42,normalMap:scaleN(),normalScale:new THREE.Vector2(.8,.8),envMap:E(),envMapIntensity:.35}));
  else if(kind==="dragon"&&c==="#e599f7")o.material=mk("dw",()=>new THREE.MeshStandardMaterial({color:"#e599f7",roughness:.35,envMap:E(),envMapIntensity:.4}));
  else if(kind==="robot"&&(c==="#74c0fc"||c==="#1c7ed6"))o.material=mk("rb"+c,()=>new THREE.MeshStandardMaterial({color:c==="#74c0fc"?"#4fa9f5":"#1b6fd0",roughness:.24,metalness:.5,envMap:E(),envMapIntensity:.8}));
  else if(kind==="bug"&&c==="#fa5252")o.material=mk("bg",()=>new THREE.MeshStandardMaterial({color:"#f03e3e",roughness:.12,envMap:E(),envMapIntensity:.7}));
  else if(kind==="ufo"&&m.metalness>.3)o.material=mk("uf"+c,()=>new THREE.MeshStandardMaterial({color:c,roughness:.16,metalness:.8,envMap:E(),envMapIntensity:1.2}));
  else if((kind==="gift"||kind==="ball")&&m.roughness<.5)o.material=mk("gf"+c+m.roughness,()=>{const q=m.clone();q.roughness=.25;q.envMap=E();q.envMapIntensity=.45;return q})})}

/* ---------- фони ---------- */
const deco=o=>{o.userData.deco=1;o.raycast=()=>{};return o};
export function groundLook(m,kind){if(!Q.level)return m;const q=m.clone();q.map=tex("g-"+kind,256,256,patchy(kind==="grass"?.1:.055,kind.length+3),false,3);if(kind!=="grass"){q.bumpMap=tex("b-"+kind,256,256,grains(kind==="sand"?9000:4200,7),false,5);q.bumpScale=kind==="moon"?2.2:1.1}return q}
export function planks(col){const q=new THREE.MeshStandardMaterial({color:col,roughness:.55});if(!Q.level)return q;q.map=tex("planks",512,512,(x,w,h)=>{const r=rnd(11);for(let i=0;i<8;i++){const v=205+r()*50|0;x.fillStyle=`rgb(${v},${v-6},${v-14})`;x.fillRect(0,i*64,w,64);for(let j=0;j<26;j++){x.strokeStyle=`rgba(80,40,10,${.05+r()*.09})`;x.lineWidth=1+r();x.beginPath();const y=i*64+r()*64;x.moveTo(0,y);x.bezierCurveTo(w*.3,y+r()*8-4,w*.6,y+r()*8-4,w,y);x.stroke()}x.fillStyle="rgba(40,18,6,.55)";x.fillRect(0,i*64,w,2.5);const a=r()*w;x.fillRect(a,i*64,2.5,64)}},true,2);return q}
/* колихання від вітру: амплітуда росте з висотою */
function windy(m,k){m.onBeforeCompile=s=>{twoSide(s);s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nuniform float uT;").replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 iw=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float wv=sin(uT*1.9+iw.x*1.3+iw.z*.9)+.5*sin(uT*3.7+iw.x*2.7);transformed.x+=wv*${k}*position.y;transformed.z+=wv*${k}*.4*position.y;`)};m.customProgramCacheKey=()=>"w"+k;return m}
/* тонкі листки й травинки світимо з обох боків однаково, інакше половина чорніє */
const twoSide=s=>{s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>","#include <normal_fragment_begin>\nnormal=normalize(vNormal);")};
let gBlade=null;function blade(){if(gBlade)return gBlade;const p=[],c=[],ix=[],N=[];for(let i=0;i<=3;i++){const y=i/3,w=.5*(1-y*y)*.1+.004,z=y*y*.22;for(const s of[-1,1]){p.push(s*w,y,z);const g=.72+.5*y;c.push(g*.95,g,g*.85);N.push(0,1,.25)}if(i<3){const a=i*2;ix.push(a,a+1,a+3,a,a+3,a+2)}}const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(p,3));g.setAttribute("color",new THREE.Float32BufferAttribute(c,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));g.setIndex(ix);return gBlade=g}
export function grass(g,r,n,col){const m=windy(new THREE.MeshStandardMaterial({color:col,vertexColors:true,roughness:.8,side:THREE.DoubleSide}),".09"),im=new THREE.InstancedMesh(blade(),m,n),M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),R=rnd(17),C=new THREE.Color();
 for(let i=0;i<n;i++){const a=R()*TAU,d=Math.sqrt(R())*r,h=.05+R()*.075+(d>r*.75?.13*R():0);e.set((R()-.5)*.5,R()*TAU,0);M.compose(new THREE.Vector3(Math.cos(a)*d,-.005,Math.sin(a)*d),q.setFromEuler(e),new THREE.Vector3(.75+R()*.6,h,h*1.4));im.setMatrixAt(i,M);C.setHSL(.34+R()*.04,.55+R()*.12,.36+R()*.1);im.setColorAt(i,C)}im.receiveShadow=true;im.userData.nosh=1;g.add(deco(im))}
/* квітка: пелюстки, серединка, стебло — одна геометрія на колір */
const FG={};export function flowerGeo(col){if(FG[col])return FG[col];const P=[],N=[],C=[],I=[],add=(geo,c,f)=>{const b=P.length/3,k=new THREE.Color(c),v=new THREE.Vector3();for(let i=0;i<geo.attributes.position.count;i++){v.fromBufferAttribute(geo.attributes.position,i);f(v);P.push(v.x,v.y,v.z);v.fromBufferAttribute(geo.attributes.normal,i);N.push(v.x,v.y,v.z);C.push(k.r,k.g,k.b)}const ix=geo.index.array;for(let i=0;i<ix.length;i++)I.push(ix[i]+b)};
 const s=new THREE.SphereGeometry(1,10,8),st=new THREE.CylinderGeometry(.012,.016,.16,5);add(st,"#2f9e44",v=>v.setY(v.y-.04));for(let i=0;i<6;i++){const a=i/6*TAU;add(s,col,v=>{v.set(v.x*.052,v.y*.02,v.z*.036);v.x+=.06;v.y+=.045+v.x*.12;v.applyAxisAngle(new THREE.Vector3(0,1,0),a)})}add(s,col==="#ffd43b"?"#e8590c":"#ffd43b",v=>v.set(v.x*.034,v.y*.026+.058,v.z*.034));
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));g.setAttribute("color",new THREE.Float32BufferAttribute(C,3));g.setIndex(I);return FG[col]=g}
let fMat=null;export function flowerMat(){return fMat||(fMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6}))}
/* крона з листя: темна основа й сотні листочків, що тремтять на вітрі */
let gLeaf=null;function leafGeo(){if(gLeaf)return gLeaf;const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute([0,0,0,-.5,.5,.12,0,.45,0,.5,.5,.12,0,1.15,.05],3));g.setAttribute("normal",new THREE.Float32BufferAttribute([0,.2,1,-.4,.2,.9,0,.2,1,.4,.2,.9,0,.3,1],3));g.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]);return gLeaf=g}
export function leaves(g,blobs,n,hue,seed){const m=windy(new THREE.MeshStandardMaterial({color:"#ffffff",roughness:.62,side:THREE.DoubleSide}),".1"),im=new THREE.InstancedMesh(leafGeo(),m,n),M=new THREE.Matrix4(),R=rnd(seed||3),d=new THREE.Vector3(),q=new THREE.Quaternion(),u=new THREE.Quaternion(),z=new THREE.Vector3(0,0,1),C=new THREE.Color(),tot=blobs.reduce((s,b)=>s+b[3]*b[3],0);let k=0;
 blobs.forEach((b,bi)=>{const cnt=bi===blobs.length-1?n-k:Math.round(n*b[3]*b[3]/tot);for(let i=0;i<cnt&&k<n;i++,k++){const y=1-R()*1.75,a=R()*TAU,r=Math.sqrt(Math.max(0,1-y*y));d.set(Math.cos(a)*r,y,Math.sin(a)*r);q.setFromUnitVectors(z,d);u.setFromAxisAngle(z,R()*TAU);q.multiply(u);const s=.15+R()*.1;M.compose(new THREE.Vector3(b[0]+d.x*b[3]*(.95+R()*.12),b[1]+d.y*b[3]*(.93+R()*.12),b[2]+d.z*b[3]*(.95+R()*.12)),q,new THREE.Vector3(s,s*1.15,s));im.setMatrixAt(k,M);C.setHSL(hue+R()*.05+.01,.5+R()*.14,.24+.2*(y*.5+.5)+R()*.07);im.setColorAt(k,C)}});
 im.userData.nosh=0;im.castShadow=false;im.receiveShadow=true;im.raycast=()=>{};g.add(im)}
/* далекі пагорби з рядами дерев — глибина за сценою */
export function farHills(g,cols,trees){cols.forEach((c,i)=>{[-1,1].forEach(s=>{const h=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),new THREE.MeshStandardMaterial({color:c,roughness:1}));h.position.set(s*(9+i*5)+(i%2?3:-2),-5.2-i*.4,-15-i*5);h.scale.set(12+i*2,7.2+i*1.5,6);h.userData.nosh=1;g.add(deco(h))})});
 if(!trees)return;const n=46,geo=new THREE.ConeGeometry(1,2.6,7);geo.translate(0,1.3,0);const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({roughness:1}),n),M=new THREE.Matrix4(),R=rnd(23),C=new THREE.Color();for(let i=0;i<n;i++){const x=-22+i*44/n+R(),z=-14-R()*7,s=.42+R()*.4;M.makeScale(s,s*(1+R()*.4),s).setPosition(x,.2+Math.cos((Math.abs(x)-11)*.22)*1.1-(z+14)*.05,z);im.setMatrixAt(i,M);C.set(trees).offsetHSL(R()*.04-.02,0,R()*.1-.05);im.setColorAt(i,C)}im.userData.nosh=1;g.add(deco(im))}
/* жива вода: хвилі світла, віддзеркалення неба й піна біля берега */
export function waterMat(renderer){const n=waveN();const m=new THREE.MeshStandardMaterial({color:"#1aa7c4",roughness:.14,metalness:.05,normalMap:n,normalScale:new THREE.Vector2(.5,.5),envMap:envMap(renderer),envMapIntensity:.9,transparent:true,opacity:.94});m.userData.tick=t=>n.offset.set(t*.012,t*.02);return m}
export function foam(g,r){const c=cv(512,64,(x,w,h)=>{const R=rnd(9);for(let i=0;i<520;i++){const y=h*(.25+R()*.55),q=2+R()*6;x.fillStyle=`rgba(255,255,255,${.12+R()*.4})`;x.beginPath();x.arc(R()*w,y,q,0,TAU);x.fill()}}),t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.x=3;
 const mk=(a,b)=>{const geo=new THREE.RingGeometry(a,b,96,1),u=geo.attributes.uv,p=geo.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,Math.atan2(p.getY(i),p.getX(i))/TAU*1,Math.hypot(p.getX(i),p.getY(i))>(a+b)/2?1:0);const f=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));f.rotation.x=-Math.PI/2;f.position.y=-.035;g.add(deco(f));return f},A=mk(r-.12,r+.62),B=mk(r+.2,r+.8);
 return t=>{const k=RM?.5:Math.sin(t*.9)*.5+.5;A.scale.setScalar(1+k*.035);A.material.opacity=.95-k*.35;const q=RM?.4:(t*.16)%1;B.scale.setScalar(1.1-q*.1);B.material.opacity=Math.sin(q*Math.PI)*.6}}
/* пальмовий лист: зігнутий, з прорізами */
let gPalm=null;export function palmLeaf(){if(gPalm)return gPalm;const p=[],c=[],ix=[],n=12;for(let i=0;i<=n;i++){const k=i/n,x=k*1.9,y=.32*Math.sin(k*1.5)-k*k*1.05,w=.34*Math.sin(Math.min(1,k*1.15+.12)*Math.PI)*(i%2?1:.62);p.push(x,y,0,x-.1,y-w*.45,w,x-.1,y-w*.45,-w);const g=.6+.4*k;c.push(g*1.1,g*1.1,g, g*.8,g*.86,g*.7,g*.8,g*.86,g*.7);if(i<n){const a=i*3;ix.push(a,a+1,a+4,a,a+4,a+3,a,a+5,a+2,a,a+3,a+5)}}const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(p,3));g.setAttribute("color",new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();return gPalm=g}
let pMat=null;export function palmMat(){return pMat||(pMat=new THREE.MeshStandardMaterial({color:"#37b24d",vertexColors:true,roughness:.55,side:THREE.DoubleSide}))}
/* конус світла прожектора */
export function beam(g,x,z,tx,tz,col){const a=new THREE.Vector3(x,8.6,z),b=new THREE.Vector3(tx,0,tz),d=b.clone().sub(a),L=d.length(),geo=new THREE.CylinderGeometry(.16,1.9,L,32,1,true),m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(col)}},vertexShader:"varying float v;varying vec3 n,e;void main(){v=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;varying float v;varying vec3 n,e;void main(){float f=pow(abs(dot(n,e)),1.6);gl_FragColor=vec4(c,f*(.05+.3*v*v));}"}),o=new THREE.Mesh(geo,m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),d.normalize());o.userData.nosh=1;g.add(deco(o))}
/* місячний кратер з валиком */
let gCr=null;export function crater(){if(gCr)return gCr;const pr=[[1.35,-.004],[1.12,.03],[.95,.13],[.84,.15],[.72,.05],[.45,.008],[0,.006]].map(p=>new THREE.Vector2(...p));return gCr=new THREE.LatheGeometry(pr,40)}
/* тінь на пласкому фоні-картинці: невидима підлога, на якій видно лише тінь */
export function shadowFloor(g){const m=new THREE.Mesh(new THREE.PlaneGeometry(30,18),new THREE.ShadowMaterial({opacity:.32}));m.rotation.x=-Math.PI/2;m.position.y=.005;m.receiveShadow=true;m.userData.nosh=1;g.add(deco(m))}
/* далекі силуети будинків з вогниками */
export function skyline(g,col,lit){const n=26,geo=new THREE.BoxGeometry(1,1,1);geo.translate(0,.5,0);const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:col,roughness:1}),n),M=new THREE.Matrix4(),R=rnd(31),W=[];for(let i=0;i<n;i++){const x=-24+i*1.9,h=4+R()*8,z=-19-R()*3,w=1.5+R()*1.2;M.makeScale(w,h,1.6).setPosition(x,-.5,z);im.setMatrixAt(i,M);for(let k=0;k<7;k++)if(R()<(lit?.75:.35))W.push([x+(R()-.5)*w*.7,1+R()*(h-2),z+.82])}im.userData.nosh=1;g.add(deco(im));
 const wm=new THREE.InstancedMesh(new THREE.PlaneGeometry(.22,.3),new THREE.MeshBasicMaterial({color:"#ffe9a8"}),W.length);W.forEach((p,i)=>wm.setMatrixAt(i,M.makeTranslation(...p)));g.add(deco(wm))}
