/* ФотоЛаб — urokinfo.com.ua: 3D-фотостудія, пікселі, глибина кольору, розмір файлу, піксель-арт. Three.js (MIT). */
import * as THREE from "../../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
import {build,mat,mesh,G} from "./subjects.js";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),W=1280,H=720,TAU=Math.PI*2;
const hex=(r,g,b)=>"#"+[r,g,b].map(v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();
const bin8=v=>v.toString(2).padStart(8,"0");
let D,L,tab="studio",SH=[],cur=-1;
const SUBJ={cat:"🐱 Котик",robot:"🤖 Робот",fox:"🦊 Лисичка",bug:"🐞 Бульбик",bird:"🐦 Пташка",dragon:"🐲 Дракончик"};
const BGC=["#ffffff","#ced4da","#1b1e28","#74c0fc","#ffd43b","#ff8787","#b197fc","#63e6be"];
const GEL={white:["⚪ Біле","#ffffff"],warm:["🟠 Тепле","#ffc078"],cool:["🔵 Холодне","#91c9ff"],pink:["🩷 Рожеве","#ff8fc7"],green:["🟢 Зелене","#8ce99a"],violet:["🟣 Фіолетове","#b197fc"]};
const RES=[[16,9],[32,18],[64,36],[160,90],[320,180],[1280,720]];
const DEPTH={1:"1 біт · 2 кольори",4:"4 біти · 16 кольорів",8:"8 бітів · 256 кольорів",24:"24 біти · 16,7 млн"};
const freshD=()=>({subj:"cat",bg:"#74c0fc",key:5,keyA:-40,gel:"white",fill:false,rim:false,exp:1,zoom:34,orb:0,hgt:1.6,fx:0,fy:0,res:"64x36",depth:24,artN:8,art:{},sub:freshSub(),objs:[],nid:1,back:null});
const freshL=()=>({shots:[],zoomMax:0,pix:0,depths:{},calc:0,art8:0,dl:0,artDl:0});
/* закрили чи оновили вкладку одразу після дії: дописуємо, не чекаючи паузи */
const save=(()=>{let t=0;const go=()=>{clearTimeout(t);t=0;try{KIT.store({D,L})}catch(e){}};addEventListener("pagehide",()=>t&&go());document.addEventListener("visibilitychange",()=>document.hidden&&t&&go());return()=>{clearTimeout(t);t=setTimeout(go,300)}})();
const touch=()=>{try{KIT.touch()}catch(e){}},chk=()=>{try{KIT.refresh()}catch(e){}};

/* ===================== 3D-студія ===================== */
const out=$("#out"),octx=out.getContext("2d",{willReadFrequently:true});
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setSize(W,H,false);
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,W/H,.1,100);
const amb=new THREE.HemisphereLight(0xffffff,0x666677,.35);scene.add(amb);
const key=new THREE.DirectionalLight(0xffffff,3);scene.add(key);key.target.position.set(0,1,0);scene.add(key.target);
const fill=new THREE.DirectionalLight(0xdbe4ff,.9);scene.add(fill);fill.target.position.set(0,1,0);scene.add(fill.target);
const rim=new THREE.DirectionalLight(0xffffff,2.6);rim.position.set(0,4,-5);scene.add(rim);rim.target.position.set(0,1.2,0);scene.add(rim.target);
/* циклорама: підлога, плавний вигин і стіна */
const cycM=new THREE.MeshStandardMaterial({color:"#74c0fc",roughness:1});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,14),cycM);floor.rotation.x=-Math.PI/2;floor.position.z=2;scene.add(floor);
const curve=new THREE.Mesh(new THREE.CylinderGeometry(4,4,30,32,1,true,Math.PI,Math.PI/2),cycM);curve.rotation.z=Math.PI/2;curve.position.set(0,4,-5);curve.material.side=THREE.DoubleSide;scene.add(curve);
const wall=new THREE.Mesh(new THREE.PlaneGeometry(30,20),cycM);wall.position.set(0,14,-9);scene.add(wall);
scene.add(mesh(new THREE.CylinderGeometry(.9,1,.25,40),mat("#f8f9fa",{roughness:.4}),[0,.12,0]));
/* софтбокс — видно, звідки світло */
const box=new THREE.Group();box.add(mesh(G.box,mat("#212529"),[0,0,-.12],[1.2,1.2,.25]),mesh(new THREE.PlaneGeometry(1.1,1.1),new THREE.MeshBasicMaterial({color:"#ffffff"}),[0,0,.02]));
box.add(mesh(G.cyl,mat("#343a40"),[0,-1.5,-.12],[.04,3,.04]));scene.add(box);
let subj=null;
function setSubj(){if(subj)scene.remove(subj.root);subj=build(D.subj);subj.root.position.set(0,.25,0);subj.root.scale.setScalar(.95);scene.add(subj.root);place("subj")}
function applyLights(){const a=D.keyA*Math.PI/180,col=new THREE.Color(GEL[D.gel][1]);key.position.set(Math.sin(a)*5,4.2,Math.cos(a)*5);key.intensity=D.key*.6;key.color.copy(col);
 box.position.set(Math.sin(a)*4.6,2.9,Math.cos(a)*4.6);box.lookAt(0,1,0);box.children[1].material.color.copy(col).multiplyScalar(.35+D.key/10);box.visible=D.key>0;
 fill.visible=D.fill;fill.position.set(-Math.sin(a)*5,2.5,Math.cos(a)*5+1);rim.visible=D.rim;cycM.color.set(D.bg);renderer.toneMappingExposure=D.exp;
 camera.fov=D.zoom;camera.updateProjectionMatrix();const o=D.orb*Math.PI/180;const c=Math.cos(o),sn=Math.sin(o);camera.position.set(sn*7.2+c*D.fx,D.hgt+D.fy,c*7.2-sn*D.fx);camera.lookAt(c*D.fx,1.05+D.fy,-sn*D.fx)}
/* ===================== свої герої й предмети: тягнути, крутити, розмір, ↶ ↷ ===================== */
const MAXO=5,DG=Math.PI/180,freshSub=()=>({x:0,z:0,ry:0,rx:0,s:1,flip:false});
const OM=new Map();let selId="subj",HI=[],HJ=[],backM=null;
const ring=new THREE.Mesh(new THREE.RingGeometry(.62,.72,48),new THREE.MeshBasicMaterial({color:"#ffd43b",transparent:true,opacity:.9,depthTest:false}));ring.rotation.x=-Math.PI/2;ring.renderOrder=9;scene.add(ring);
const tgt=(id=selId)=>id==="subj"?D.sub:(D.objs||[]).find(o=>o.id===id);
const baseY=(x,z)=>Math.hypot(x,z)<.95?.25:0;
function place(id){const t=tgt(id);if(!t)return;const g=id==="subj"?subj&&subj.root:OM.get(id)&&OM.get(id).g;if(!g)return;
 const k=id==="subj"?.95:1;g.position.set(t.x,baseY(t.x,t.z)+(id==="subj"?0:.01),t.z);g.rotation.set(t.rx*DG,t.ry*DG,0,"YXZ");g.scale.set(k*t.s*(t.flip?-1:1),k*t.s,k*t.s)}
function ringAt(){const t=tgt();ring.visible=!!t&&(selId!=="subj"||(D.objs||[]).length>0);if(t){ring.position.set(t.x,baseY(t.x,t.z)+.015,t.z);ring.scale.setScalar(Math.max(.6,t.s))}}
/* картинка → маска → «надутий» об'єм (той самий спосіб, що в Барвинці) */
function imgOf(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
function cutBg(c){const x=c.getContext("2d",{willReadFrequently:true}),w=c.width,h=c.height,id=x.getImageData(0,0,w,h),d=id.data,N=w*h,bg=new Uint8Array(N);
 const fill=ok=>{const st=[];for(let i=0;i<w;i++)st.push(i,N-w+i);for(let j=0;j<h;j++)st.push(j*w,j*w+w-1);
  while(st.length){const i=st.pop();if(bg[i]||!ok(i))continue;bg[i]=1;const px=i%w;if(px>0)st.push(i-1);if(px<w-1)st.push(i+1);if(i>=w)st.push(i-w);if(i<N-w)st.push(i+w)}};
 fill(i=>d[i*4+3]<128);
 /* біле тло без прозорості: якщо край малюнка майже весь світлий — прибираємо й світле тло */
 let edge=0,light=0;for(let i=0;i<N;i++){if(bg[i])continue;const px=i%w;if((px>0&&bg[i-1])||(px<w-1&&bg[i+1])||(i>=w&&bg[i-w])||(i<N-w&&bg[i+w])||px===0||px===w-1||i<w||i>=N-w){edge++;if(d[i*4]>225&&d[i*4+1]>225&&d[i*4+2]>225)light++}}
 if(edge&&light/edge>.6)fill(i=>d[i*4+3]<128||(d[i*4]>225&&d[i*4+1]>225&&d[i*4+2]>225));
 for(let i=0;i<N;i++)if(bg[i])d[i*4+3]=0;x.putImageData(id,0,0);return bg}
async function buildObj(o){const im=await imgOf(o.img),S=Math.max(im.naturalWidth,im.naturalHeight)||1;
 const tc=document.createElement("canvas");tc.width=Math.round(im.naturalWidth*384/S);tc.height=Math.round(im.naturalHeight*384/S);tc.getContext("2d").drawImage(im,0,0,tc.width,tc.height);cutBg(tc);
 const M=200,k=M/Math.max(tc.width,tc.height),w=Math.max(8,Math.round(tc.width*k)),h=Math.max(8,Math.round(tc.height*k)),mc=document.createElement("canvas");mc.width=w;mc.height=h;
 const mx=mc.getContext("2d",{willReadFrequently:true});mx.drawImage(tc,0,0,w,h);const md=mx.getImageData(0,0,w,h).data,mask=new Uint8Array(w*h);for(let i=0;i<mask.length;i++)mask[i]=md[i*4+3]>127?255:0;
 const m=window.BVCore&&BVCore.inflate(mask,w,h,{k:.7});if(!m)return null;
 const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(m.pos,3));geo.setAttribute("uv",new THREE.BufferAttribute(m.uv,2));geo.setIndex(new THREE.BufferAttribute(m.idx,1));
 geo.computeBoundingBox();const b=geo.boundingBox,sz=1.7/Math.max(b.max.x-b.min.x,b.max.y-b.min.y,.01);geo.translate(-(b.min.x+b.max.x)/2,-b.min.y,0);geo.scale(sz,sz,sz);geo.computeVertexNormals();
 const tex=new THREE.CanvasTexture(tc);tex.flipY=false;tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
 const me=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tex,roughness:.55,metalness:0,alphaTest:.1,side:THREE.DoubleSide})),g=new THREE.Group();g.add(me);return{g,geo,tex,mat:me.material}}
let needCore=null;function core(){return window.BVCore?Promise.resolve():needCore||(needCore=new Promise((ok,no)=>{const s=document.createElement("script");s.src="/barvynka/core.js";s.onload=ok;s.onerror=no;document.head.append(s)}))}
async function syncObjs(){const ids=new Set((D.objs||[]).map(o=>o.id));
 for(const [id,m] of OM)if(!ids.has(id)){scene.remove(m.g);m.geo.dispose();m.tex.dispose();m.mat.dispose();OM.delete(id)}
 for(const o of D.objs||[]){if(OM.has(o.id)||o._busy)continue;o._busy=1;try{await core();const m=await buildObj(o);if(m&&(D.objs||[]).includes(o)&&!OM.has(o.id)){OM.set(o.id,m);scene.add(m.g);place(o.id)}else if(!m){KIT.toast("Не вийшло зробити «"+o.name+"» об'ємним — спробуй картинку з чіткими краями")}}catch(e){KIT.toast("Не вийшло відкрити картинку з рюкзака")}delete o._busy}
 drawObar()}
/* ↶ ↷ для сцени */
const stOf=()=>({sub:{...D.sub},objs:(D.objs||[]).map(o=>({...o})),sel:selId});
function push(){HI.push(stOf());if(HI.length>40)HI.shift();HJ=[];undoUI()}
function restore(st){D.sub={...st.sub};D.objs=st.objs.map(o=>({...o}));selId=tgt(st.sel)?st.sel:"subj";place("subj");syncObjs().then(()=>{(D.objs||[]).forEach(o=>place(o.id))});(D.objs||[]).forEach(o=>place(o.id));drawObar();save()}
function undo(){if(!HI.length)return;HJ.push(stOf());restore(HI.pop());undoUI()}
function redo(){if(!HJ.length)return;HI.push(stOf());restore(HJ.pop());undoUI()}
function undoUI(){$("#oUndo").disabled=!HI.length;$("#oRedo").disabled=!HJ.length}
function selObj(id){selId=id;drawObar()}
function drawObar(){const t=tgt()||(selId="subj",D.sub);
 $("#olist").innerHTML=[`<button data-o="subj" aria-pressed="${selId==="subj"}">${SUBJ[D.subj]}</button>`].concat((D.objs||[]).map(o=>`<button data-o="${o.id}" aria-pressed="${selId===o.id}">${OM.has(o.id)?"🧸":"⏳"} ${o.name.replace(/[<>&"]/g,"")}</button>`)).join("");
 $$("#olist [data-o]").forEach(b=>b.onclick=()=>selObj(b.dataset.o==="subj"?"subj":+b.dataset.o));
 [["oRy","ry",v=>v+"°"],["oRx","rx",v=>v+"°"],["oS","s",v=>"×"+(+v).toFixed(2).replace(/0$/,"").replace(".",",")]].forEach(([e,k,f])=>{$("#"+e).value=t[k];$("#"+e+"V").textContent=f(t[k])});
 $("#oFlip").setAttribute("aria-pressed",!!t.flip);$("#oDel").disabled=$("#oCopy").disabled=selId==="subj";
 $("#oAdd").disabled=(D.objs||[]).length>=MAXO;$("#oBgX").hidden=!D.back;undoUI();ringAt()}
let sliding=false;
[["oRy","ry"],["oRx","rx"],["oS","s"]].forEach(([e,k])=>{const el=$("#"+e);el.oninput=()=>{const t=tgt();if(!t)return;if(!sliding){push();sliding=true}touch();t[k]=+el.value;place(selId);drawObar();save()};el.onchange=()=>{sliding=false}});
$("#oFlip").onclick=()=>{const t=tgt();push();t.flip=!t.flip;place(selId);drawObar();save()};
$("#oCopy").onclick=()=>{const t=tgt();if(selId==="subj"||!t)return;if(D.objs.length>=MAXO){KIT.toast("У кадрі вже "+MAXO+" своїх героїв");return}push();const c={...t,id:D.nid++,x:clamp(t.x+.7,-3.5,3.5),z:clamp(t.z+.3,-3,2.5)};delete c._busy;D.objs.push(c);selId=c.id;syncObjs();save()};
$("#oDel").onclick=()=>{if(selId==="subj")return;push();D.objs=D.objs.filter(o=>o.id!==selId);selId="subj";syncObjs();save()};
$("#oUndo").onclick=undo;$("#oRedo").onclick=redo;
/* з рюкзака */
function needSkr(){return window.SKR?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="/site/skrynia.js";s.onload=ok;s.onerror=no;document.head.append(s)})}
async function recUrl(r,max,type){const u=URL.createObjectURL(r.blob);try{const im=await imgOf(u),w=im.naturalWidth,h=im.naturalHeight,c=document.createElement("canvas"),x=c.getContext("2d");
 if(type==="png"){const k=Math.min(1,max/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(im,0,0,c.width,c.height);return c.toDataURL("image/png")}
 const k=Math.min(1,max/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(im,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.82)}finally{URL.revokeObjectURL(u)}}
async function addObj(r){if((D.objs||[]).length>=MAXO){KIT.toast("У кадрі вже "+MAXO+" своїх героїв — прибери когось 🗑️");return}
 touch();push();const n=(D.objs||[]).length,o={id:D.nid++,name:(r.name||"Мій герой").slice(0,18),skr:r.id,img:await recUrl(r,384,"png"),x:[-1.9,1.9,-1.2,1.2,0][n],z:[.4,.4,1.3,1.3,1.6][n],ry:0,rx:0,s:.8,flip:false};
 D.objs.push(o);selId=o.id;L.objs=Math.max(L.objs||0,D.objs.length);drawObar();await syncObjs();save();chk();if(OM.has(o.id))KIT.toast("🧸 «"+o.name+"» у студії! Тягни його пальцем")}
function setBack(){if(backM){scene.remove(backM);backM.geometry.dispose();backM.material.map&&backM.material.map.dispose();backM.material.dispose();backM=null}
 if(!D.back){drawObar();return}imgOf(D.back.img).then(im=>{if(!D.back)return;const tex=new THREE.Texture(im);tex.colorSpace=THREE.SRGBColorSpace;tex.needsUpdate=true;
  const a=im.naturalWidth/im.naturalHeight||16/9,h=14,w=Math.max(26,h*a);backM=new THREE.Mesh(new THREE.PlaneGeometry(w,w/a),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));backM.position.set(0,w/a/2-.02,-5);scene.add(backM);drawObar()},()=>{});drawObar()}
async function takeBg(r){touch();D.back={name:(r.name||"Мій фон").slice(0,20),skr:r.id,img:await recUrl(r,1280)};L.back=1;setBack();save();chk();KIT.toast("🖼️ Фон «"+D.back.name+"» у студії")}
function takeRec(r){if(!r)return;(r.kind==="bg"||r.kind==="poster"?takeBg:addObj)(r)}
$("#oAdd").onclick=()=>needSkr().then(()=>SKR.pick({kinds:["hero","item"],title:"🎒 Герой або предмет у студію"})).then(r=>r&&addObj(r),()=>KIT.toast("Рюкзак не відкрився — онови сторінку"));
$("#oBg").onclick=()=>needSkr().then(()=>SKR.pick({kinds:["bg","poster"],title:"🎒 Свій фон у студію"})).then(r=>r&&takeBg(r),()=>KIT.toast("Рюкзак не відкрився — онови сторінку"));
$("#oBgX").onclick=()=>{D.back=null;setBack();save()};
/* пальцем по кадру: герой — тягнемо по підлозі, порожнє місце — камера, два пальці — зум */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),flr=new THREE.Plane(new THREE.Vector3(0,1,0),0),hp=new THREE.Vector3(),pts=new Map();let go=null;
function toNdc(e){const r=out.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera)}
function pickAt(e){toNdc(e);let best=null;const list=[["subj",subj&&subj.root],...[...OM].map(([id,m])=>[id,m.g])];for(const [id,g] of list){if(!g)continue;const h=ray.intersectObject(g,true)[0];if(h&&(!best||h.distance<best.d))best={id,d:h.distance}}return best&&best.id}
function floorAt(e,y){toNdc(e);flr.constant=-y;return ray.ray.intersectPlane(flr,hp)}
function camUI(){[["orb",v=>v+"°"],["hgt",v=>v.toFixed(1)],["zoom",v=>v+"°"]].forEach(([k,f])=>{$("#"+k).value=D[k];$("#"+k+"V").textContent=f(D[k])})}
out.addEventListener("pointerdown",e=>{if(tab!=="studio")return;out.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);touch();
 if(pts.size>1){go={m:"zoom"};return}const id=pickAt(e);
 if(id!=null){selObj(id);const t=tgt(),p=floorAt(e,baseY(t.x,t.z));go={m:"move",id,ox:p?t.x-p.x:0,oz:p?t.z-p.z:0,did:0};out.style.cursor="grabbing"}else go={m:"orb"}});
out.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId)||!go)return;const p=pts.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];
 if(go.m==="zoom"&&pts.size===2){const o=[...pts].find(q=>q[0]!==e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(d0>0&&d1>0){D.zoom=Math.round(clamp(D.zoom*d0/d1,18,60));applyLights();camUI()}}
 else if(go.m==="move"){const t=tgt(go.id),q=t&&floorAt(e,baseY(t.x,t.z));if(q){if(!go.did){push();go.did=1}t.x=+clamp(q.x+go.ox,-3.5,3.5).toFixed(2);t.z=+clamp(q.z+go.oz,-3,2.5).toFixed(2);place(go.id);ringAt();L.moved=1}}
 else if(go.m==="orb"){const r=out.getBoundingClientRect();D.orb=Math.round(clamp(D.orb-dx*240/r.width,-70,70));D.hgt=+clamp(D.hgt+dy*3/r.height,.4,4).toFixed(2);applyLights();camUI()}
 pts.set(e.pointerId,[e.clientX,e.clientY])});
const upO=e=>{pts.delete(e.pointerId);if(!pts.size){if(go&&go.m!=="move"||go&&go.did)save();go=null;out.style.cursor=""}};out.addEventListener("pointerup",upO);out.addEventListener("pointercancel",upO);
out.addEventListener("wheel",e=>{if(tab!=="studio")return;e.preventDefault();D.zoom=Math.round(clamp(D.zoom+(e.deltaY>0?2:-2),18,60));applyLights();camUI();save()},{passive:false});
addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey)||/INPUT|TEXTAREA/.test((e.target.tagName||""))&&e.target.type!=="range")return;const z=e.key.toLowerCase()==="z",y=e.key.toLowerCase()==="y";if(!z&&!y)return;e.preventDefault();
 if(tab==="art")(z&&!e.shiftKey?aUndo:aRedo)();else if(tab==="studio")(z&&!e.shiftKey?undo:redo)()});
/* гістограма */
const hc=document.createElement("canvas");hc.width=64;hc.height=36;const hx=hc.getContext("2d",{willReadFrequently:true});let HS={over:0,dark:0,mean:128};
function histo(){hx.drawImage(renderer.domElement,0,0,64,36);const d=hx.getImageData(0,0,64,36).data,bins=new Array(32).fill(0);let over=0,dark=0,sum=0,n=d.length/4;
 for(let i=0;i<d.length;i+=4){const l=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];bins[Math.min(31,l>>3)]++;if(l>=242)over++;if(l<=12)dark++;sum+=l}
 HS={over:over/n,dark:dark/n,mean:sum/n};const c=$("#hist"),x=c.getContext("2d"),mx=Math.max(...bins);x.clearRect(0,0,256,70);
 bins.forEach((v,i)=>{const h=v/mx*64;x.fillStyle=i>=31?"#ff6b6b":i<=1?"#748ffc":`hsl(0,0%,${30+i*2}%)`;x.fillRect(i*8,70-h,7,h)});
 const w=$("#hw");if(HS.over>.2){w.textContent="⚠️ Пересвічено: "+Math.round(HS.over*100)+"% кадру — чисто білі пікселі";w.style.color="#e03131"}else if(HS.mean<55){w.textContent="⚠️ Затемно — додай світла або експозиції";w.style.color="#5c7cfa"}else{w.textContent="✅ Експозиція в нормі";w.style.color="#2b8a3e"}}
let frame=0;
function vf(){octx.save();octx.strokeStyle="rgba(255,255,255,.85)";octx.lineWidth=4;const m=30,l=60;[[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]].forEach(([x,y,sx,sy])=>{octx.beginPath();octx.moveTo(x,y+sy*l);octx.lineTo(x,y);octx.lineTo(x+sx*l,y);octx.stroke()});
 if(D.thirds){octx.lineWidth=2;octx.strokeStyle="rgba(255,255,255,.6)";[1,2].forEach(i=>{octx.beginPath();octx.moveTo(W*i/3,0);octx.lineTo(W*i/3,H);octx.moveTo(0,H*i/3);octx.lineTo(W,H*i/3);octx.stroke()});[1,2].forEach(i=>[1,2].forEach(j=>{octx.beginPath();octx.arc(W*i/3,H*j/3,10,0,TAU);octx.stroke()}))}
 octx.fillStyle="rgba(0,0,0,.5)";const z=out.clientWidth<600?2:1;octx.fillRect(m,H-m-40*z,420*z*(z>1?.86:1),40*z);octx.fillStyle="#fff";octx.font=`800 ${20*z}px JetBrains Mono, monospace`;const[rw,rh]=D.res.split("x");octx.fillText(`${rw}×${rh}  EV ${D.exp.toFixed(1)}  ${D.zoom}°`,m+12*z,H-m-13*z);
 octx.fillStyle="#fa5252";octx.beginPath();octx.arc(W-m-20,m+24,9,0,TAU);octx.fill();octx.restore()}
function loop(t){if(tab==="studio"){if(subj){subj.head&&(subj.head.rotation.z=Math.sin(t/700)*.05);if(subj.tail)subj.tail.rotation.y=Math.sin(t/300)*.3}
  renderer.render(scene,camera);octx.drawImage(renderer.domElement,0,0);vf();if(++frame%12===0)histo()}requestAnimationFrame(loop)}

/* ===================== знімок ===================== */
function snap(){touch();const[w,h]=D.res.split("x").map(Number);const rv=ring.visible;ring.visible=false;renderer.render(scene,camera);ring.visible=rv;histo();
 const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
 /* поступове зменшення — чесне усереднення кольорів */
 let src=renderer.domElement,sw=W,sh=H;while(sw/2>w*1.2){const t=document.createElement("canvas");t.width=Math.round(sw/2);t.height=Math.round(sh/2);const tx=t.getContext("2d");tx.imageSmoothingQuality="high";tx.drawImage(src,0,0,t.width,t.height);src=t;sw=t.width;sh=t.height}
 x.drawImage(src,0,0,w,h);
 const hp=new THREE.Vector3(),om=selId!=="subj"&&OM.get(selId);if(om){new THREE.Box3().setFromObject(om.g).getCenter(hp)}else{(subj.head||subj.root).getWorldPosition(hp);hp.y-=.15}const p=hp.project(camera),sx=(p.x+1)/2,sy=(1-p.y)/2;
 const th=[[1/3,1/3],[2/3,1/3],[1/3,2/3],[2/3,2/3]].some(([a,b])=>Math.abs(sx-a)<.09&&Math.abs(sy-b)<.11);
 const meta={t:Date.now(),w,h,over:+HS.over.toFixed(3),mean:Math.round(HS.mean),key:D.key,gel:D.gel,fill:D.fill,rim:D.rim,bg:D.bg,thirds:th,subj:D.subj,objs:(D.objs||[]).length,back:!!D.back};
 SH.unshift({c,url:c.toDataURL("image/png"),meta});if(SH.length>12)SH.pop();cur=0;L.shots.push(meta);if(L.shots.length>30)L.shots.shift();
 const s=$(".screen");s.animate([{filter:"brightness(3)"},{filter:"none"}],{duration:260});shutter();
 $("#snapInfo").textContent=`Знято ${w}×${h} = ${(w*h).toLocaleString("uk-UA")} пікселів`;drawFilm();save();chk()}
let AC=null;function shutter(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const T=AC.currentTime,b=AC.createBuffer(1,AC.sampleRate*.08,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.25;s.buffer=b;s.connect(g).connect(AC.destination);s.start(T);const s2=AC.createBufferSource();s2.buffer=b;const g2=AC.createGain();g2.gain.value=.18;s2.connect(g2).connect(AC.destination);s2.start(T+.09)}catch(e){}}
function drawFilm(){const h=SH.length?SH.map((s,i)=>`<button data-i="${i}" class="${i===cur?"on":""}" aria-label="фото ${s.meta.w}×${s.meta.h}"><img src="${s.url}" alt=""><b>${s.meta.w}×${s.meta.h}</b></button>`).join(""):'<span class="note" style="padding:12px">Тут з\'являться твої фото</span>';
 ["#film","#film2"].forEach(id=>{$(id).innerHTML=h;$$(id+" [data-i]").forEach(b=>b.onclick=()=>{cur=+b.dataset.i;drawFilm();if(tab==="pix"){pz=1;pan=null;drawPix()}})})}

/* ===================== пікселі ===================== */
const pxc=$("#px"),pctx=pxc.getContext("2d");let pz=1,pan=null,sel=null,grid=true;
const VGA=[[0,0,0],[0,0,170],[0,170,0],[0,170,170],[170,0,0],[170,0,170],[170,85,0],[170,170,170],[85,85,85],[85,85,255],[85,255,85],[85,255,255],[255,85,85],[255,85,255],[255,255,85],[255,255,255]];
function quant(r,g,b,d){if(d===24)return[r,g,b,null];if(d===1){const l=.2126*r+.7152*g+.0722*b>=128?1:0;return[l*255,l*255,l*255,String(l)]}
 if(d===4){let bi=0,bd=1e9;VGA.forEach((c,i)=>{const e=(c[0]-r)**2+(c[1]-g)**2+(c[2]-b)**2;if(e<bd){bd=e;bi=i}});return[...VGA[bi],bi.toString(2).padStart(4,"0")]}
 const R=Math.round(r/255*7),Gq=Math.round(g/255*7),B=Math.round(b/255*3);return[Math.round(R*255/7),Math.round(Gq*255/7),Math.round(B*255/3),R.toString(2).padStart(3,"0")+" "+Gq.toString(2).padStart(3,"0")+" "+B.toString(2).padStart(2,"0")]}
let qc=null,qKey="";
function quantImg(s){const k=s.meta.t+"|"+D.depth;if(qKey===k)return qc;const c=document.createElement("canvas");c.width=s.meta.w;c.height=s.meta.h;const x=c.getContext("2d");x.drawImage(s.c,0,0);
 if(D.depth!==24){const id=x.getImageData(0,0,c.width,c.height),d=id.data;for(let i=0;i<d.length;i+=4){const q=quant(d[i],d[i+1],d[i+2],D.depth);d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}x.putImageData(id,0,0)}qc=c;qKey=k;return c}
function view(){const s=SH[cur];const cw=pxc.width,ch=pxc.height,fit=Math.min(cw/s.meta.w,ch/s.meta.h),sc=fit*pz;if(!pan)pan={x:s.meta.w/2,y:s.meta.h/2};
 const vw=cw/sc,vh=ch/sc;pan.x=clamp(pan.x,Math.min(vw/2,s.meta.w/2),Math.max(s.meta.w-vw/2,s.meta.w/2));pan.y=clamp(pan.y,Math.min(vh/2,s.meta.h/2),Math.max(s.meta.h-vh/2,s.meta.h/2));
 return{sc,ox:cw/2-pan.x*sc,oy:ch/2-pan.y*sc}}
function drawPix(){const r=$("#pxw").getBoundingClientRect();pxc.width=Math.round(r.width*devicePixelRatio);pxc.height=Math.round(r.height*devicePixelRatio);pctx.clearRect(0,0,pxc.width,pxc.height);
 const s=SH[cur];$("#pxe").hidden=!!s;$("#pxe").onclick=()=>showTab("studio");if(!s){$("#fsize").innerHTML="";return}
 const v=view(),q=quantImg(s);pctx.imageSmoothingEnabled=false;pctx.drawImage(q,v.ox,v.oy,s.meta.w*v.sc,s.meta.h*v.sc);
 if(grid&&v.sc>=8){pctx.strokeStyle="rgba(0,0,0,.35)";pctx.lineWidth=1;pctx.beginPath();const x0=Math.max(0,Math.floor(-v.ox/v.sc)),x1=Math.min(s.meta.w,Math.ceil((pxc.width-v.ox)/v.sc)),y0=Math.max(0,Math.floor(-v.oy/v.sc)),y1=Math.min(s.meta.h,Math.ceil((pxc.height-v.oy)/v.sc));
  for(let x=x0;x<=x1;x++){pctx.moveTo(v.ox+x*v.sc+.5,v.oy+y0*v.sc);pctx.lineTo(v.ox+x*v.sc+.5,v.oy+y1*v.sc)}for(let y=y0;y<=y1;y++){pctx.moveTo(v.ox+x0*v.sc,v.oy+y*v.sc+.5);pctx.lineTo(v.ox+x1*v.sc,v.oy+y*v.sc+.5)}pctx.stroke()}
 if(sel&&sel.s===cur){pctx.strokeStyle="#ffd43b";pctx.lineWidth=Math.max(2,v.sc/8);pctx.strokeRect(v.ox+sel.x*v.sc,v.oy+sel.y*v.sc,v.sc,v.sc)}
 if(v.sc/devicePixelRatio>=6&&s.meta.w*s.meta.h>=2000)L.zoomMax=Math.max(L.zoomMax,pz);L.depths[D.depth]=1;L.zoomRes=L.zoomRes||{};if(v.sc/devicePixelRatio>=10)L.zoomRes[s.meta.w+"x"+s.meta.h]=1;
 fsize();save();chk()}
function fsize(){const s=SH[cur];if(!s)return;const w=s.meta.w,h=s.meta.h,b=D.depth,bytes=w*h*b/8;
 $("#fsize").innerHTML=`<code>${w}</code> × <code>${h}</code> пікселів × <code>${b}</code> біт ÷ 8 =<br><span class="big">${bytes<1024?Math.round(bytes)+" Б":bytes<1048576?(bytes/1024).toFixed(1).replace(".",",")+" КБ":(bytes/1048576).toFixed(2).replace(".",",")+" МБ"}</span><br><span class="note">${(w*h).toLocaleString("uk-UA")} пікселів, кожен — ${b} біт. Без стиснення. Формати PNG і JPG стискають дані, тому файл зазвичай менший.</span>
 <div class="row" style="margin-top:8px"><label class="note">✍️ Порахуй сам: фото <b>320×180</b>, <b>24 біти</b>, скільки КБ?</label><input id="calc" inputmode="decimal" style="width:90px;font:800 15px var(--f-body);padding:6px 8px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)"><button class="tb" id="calcB">Перевірити</button><span id="calcM" class="note"></span></div>`;
 $("#calcB").onclick=()=>{const v=parseFloat(($("#calc").value||"").replace(",","."));const ok=Math.abs(v-168.75)<=.6;$("#calcM").textContent=ok?"✅ Так! 320·180·24/8 = 172 800 Б ≈ 168,75 КБ":"❌ Ще раз: помнож ширину на висоту, на біти, поділи на 8 і на 1024";if(ok){L.calc=1;save();chk()}}}
function pickPix(e){const s=SH[cur];if(!s)return;const r=pxc.getBoundingClientRect(),v=view(),x=Math.floor(((e.clientX-r.left)*devicePixelRatio-v.ox)/v.sc),y=Math.floor(((e.clientY-r.top)*devicePixelRatio-v.oy)/v.sc);if(x<0||y<0||x>=s.meta.w||y>=s.meta.h)return;
 const d=s.c.getContext("2d").getImageData(x,y,1,1).data,q=quant(d[0],d[1],d[2],D.depth);sel={s:cur,x,y};L.pix++;L.pixDepth=L.pixDepth||{};L.pixDepth[D.depth]=1;
 $("#pinfo").innerHTML=`<div class="row"><span style="width:54px;height:54px;border-radius:12px;border:2px solid var(--line);background:rgb(${q[0]},${q[1]},${q[2]})"></span><div>Стовпець <b>${x+1}</b>, рядок <b>${y+1}</b><br>Піксель №${(y*s.meta.w+x+1).toLocaleString("uk-UA")} з ${(s.meta.w*s.meta.h).toLocaleString("uk-UA")}</div></div>
 <div style="margin-top:8px">R <b style="color:#e03131">${q[0]}</b> · G <b style="color:#2f9e44">${q[1]}</b> · B <b style="color:#1c7ed6">${q[2]}</b> · HEX <code>${hex(q[0],q[1],q[2])}</code></div>
 <div class="bits" style="margin-top:6px">${D.depth===24?`<span style="color:#e03131">${bin8(q[0])}</span> <span style="color:#2f9e44">${bin8(q[1])}</span> <span style="color:#1c7ed6">${bin8(q[2])}</span>`:q[3]}</div><div class="note">${D.depth===24?"24 біти: по 8 на червоний, зелений і синій":D.depth===1?"1 біт: 0 — чорний, 1 — білий":D.depth===4?"4 біти — номер кольору в палітрі з 16":"8 бітів: 3 на червоний, 3 на зелений, 2 на синій"}</div>`;drawPix()}
let drag=null;pxc.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,m:0};pxc.setPointerCapture(e.pointerId)});
pxc.addEventListener("pointermove",e=>{if(!drag||!SH[cur])return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.m=1;if(drag.m){const v=view();pan.x-=dx*devicePixelRatio/v.sc;pan.y-=dy*devicePixelRatio/v.sc;drag.x=e.clientX;drag.y=e.clientY;drawPix()}});
pxc.addEventListener("pointerup",e=>{if(drag&&!drag.m)pickPix(e);drag=null});
pxc.addEventListener("wheel",e=>{e.preventDefault();pz=clamp(pz+(e.deltaY<0?2:-2),1,40);$("#pz").value=pz;$("#pzV").textContent="×"+pz;drawPix()},{passive:false});
$("#pz").oninput=e=>{pz=+e.target.value;$("#pzV").textContent="×"+pz;if(sel&&sel.s===cur)pan={x:sel.x+.5,y:sel.y+.5};drawPix()};
$("#grid").onclick=()=>{grid=!grid;$("#grid").setAttribute("aria-pressed",grid);drawPix()};
$("#dl").onclick=()=>{const s=SH[cur];if(!s)return;const k=Math.max(1,Math.floor(1280/s.meta.w)),c=document.createElement("canvas");c.width=s.meta.w*k;c.height=s.meta.h*k;const x=c.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(quantImg(s),0,0,c.width,c.height);const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download=`фото_${s.meta.w}x${s.meta.h}_${D.depth}біт.png`;a.click();L.dl++;save();chk()};
function drawDepth(){$("#depth").innerHTML=Object.entries(DEPTH).map(([k,v])=>`<button data-d="${k}" aria-pressed="${+k===D.depth}">${v}</button>`).join("");$$("#depth [data-d]").forEach(b=>b.onclick=()=>{touch();D.depth=+b.dataset.d;drawDepth();drawPix();if(sel&&sel.s===cur){const s=SH[cur];const r=pxc.getBoundingClientRect();}save()})}

/* ===================== піксель-арт ===================== */
const PAL=["#000000","#ffffff","#e03131","#f76707","#fcc419","#2f9e44","#1c7ed6","#7048e8","#f783ac","#8d5524"];
const HEART=["01100110","11111111","11111111","11111111","01111110","00111100","00011000","00000000"];
let col=[224,49,49],fillM=false,paint=false;
function setCol(c){col=c;["R","G","B"].forEach((k,i)=>{$("#c"+k).value=c[i];$("#c"+k+"V").textContent=c[i]});$("#cSw").style.background=`rgb(${c})`;$("#cHex").textContent=hex(...c);$("#cBin").innerHTML=`<span style="color:#e03131">${bin8(c[0])}</span> <span style="color:#2f9e44">${bin8(c[1])}</span> <span style="color:#1c7ed6">${bin8(c[2])}</span>`}
["R","G","B"].forEach((k,i)=>$("#c"+k).oninput=e=>{const c=col.slice();c[i]=+e.target.value;setCol(c)});
function drawArt(){const n=D.artN,g=$("#art");g.style.gridTemplateColumns=`repeat(${n},1fr)`;g.innerHTML="";for(let i=0;i<n*n;i++){const d=document.createElement("div");d.dataset.i=i;d.style.background=D.art[n+":"+i]||"#ffffff";g.appendChild(d)}
 $("#asz").innerHTML=[8,16].map(v=>`<button data-n="${v}" aria-pressed="${v===n}">${v}×${v}</button>`).join("");$$("#asz [data-n]").forEach(b=>b.onclick=()=>{D.artN=+b.dataset.n;drawArt();save()});
 $("#artT").textContent=`✏️ Піксель-арт ${n}×${n} = ${n*n} пікселів`;}
function put(i){const n=D.artN,h=hex(...col).toLowerCase();if(fillM){const k=n+":",from=D.art[k+i]||"#ffffff";if(from===h)return;const st=[i],seen=new Set();while(st.length){const j=st.pop();if(seen.has(j))continue;seen.add(j);if((D.art[k+j]||"#ffffff")!==from)continue;D.art[k+j]=h;const x=j%n,y=j/n|0;if(x>0)st.push(j-1);if(x<n-1)st.push(j+1);if(y>0)st.push(j-n);if(y<n-1)st.push(j+n)}drawArt()}
 else{D.art[n+":"+i]=h;const c=$(`#art [data-i="${i}"]`);if(c)c.style.background=h}
 const k8=HEART.join("").split("").every((v,j)=>{const c=D.art["8:"+j]||"#ffffff",r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16),red=r>170&&g<110&&b<130;return v==="1"?red:!red});if(k8)L.art8=1;save();chk()}
$("#art").addEventListener("pointerdown",e=>{const c=e.target.closest("[data-i]");if(!c)return;touch();aPush();paint=true;stroke(+c.dataset.i);$("#art").setPointerCapture(e.pointerId)});
$("#art").addEventListener("pointermove",e=>{if(!paint||fillM)return;const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest("#art [data-i]");if(c)stroke(+c.dataset.i)});
addEventListener("pointerup",()=>paint=false);
$("#aClr").onclick=()=>{const n=D.artN;aPush();Object.keys(D.art).forEach(k=>{if(k.startsWith(n+":"))delete D.art[k]});drawArt();save()};
$("#aFill").onclick=()=>{fillM=!fillM;$("#aFillV").textContent=fillM?"так":"ні";$("#aFill").setAttribute("aria-pressed",fillM)};
$("#aDl").onclick=()=>{const n=D.artN,k=Math.floor(512/n),c=document.createElement("canvas");c.width=c.height=n*k;const x=c.getContext("2d");for(let i=0;i<n*n;i++){x.fillStyle=D.art[n+":"+i]||"#ffffff";x.fillRect((i%n)*k,(i/n|0)*k,k,k)}const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download=`піксель-арт_${n}x${n}.png`;a.click();L.artDl=1;save();chk()};
/* ↶ ↷, дзеркальне малювання, зсув і «У рюкзак» для піксель-арту */
let AH=[],AJ=[],symM=false;
const artOf=()=>({...D.art});
function aPush(){AH.push(artOf());if(AH.length>60)AH.shift();AJ=[];aUI()}
function aUI(){$("#aUndo").disabled=!AH.length;$("#aRedo").disabled=!AJ.length}
function aUndo(){if(!AH.length)return;AJ.push(artOf());D.art=AH.pop();drawArt();aUI();save()}
function aRedo(){if(!AJ.length)return;AH.push(artOf());D.art=AJ.pop();drawArt();aUI();save()}
function stroke(i){put(i);if(symM){const n=D.artN,x=i%n,j=i-x+(n-1-x);if(j!==i)put(j)}}
$("#aUndo").onclick=aUndo;$("#aRedo").onclick=aRedo;
$("#aSym").onclick=()=>{symM=!symM;$("#aSymV").textContent=symM?"так":"ні";$("#aSym").setAttribute("aria-pressed",symM)};
$$("[data-sh]").forEach(b=>b.onclick=()=>{const[dx,dy]=b.dataset.sh.split(",").map(Number),n=D.artN,k=n+":",nw={};aPush();
 Object.keys(D.art).forEach(key=>{if(!key.startsWith(k)){nw[key]=D.art[key];return}const i=+key.slice(k.length),x=(i%n+dx+n)%n,y=((i/n|0)+dy+n)%n;nw[k+(y*n+x)]=D.art[key]});D.art=nw;drawArt();save()});
function artCanvas(px,clear){const n=D.artN,k=Math.floor(px/n),c=document.createElement("canvas");c.width=c.height=n*k;const x=c.getContext("2d");for(let i=0;i<n*n;i++){const v=D.art[n+":"+i]||"#ffffff";if(clear&&v==="#ffffff")continue;x.fillStyle=v;x.fillRect((i%n)*k,(i/n|0)*k,k,k)}return c}
$("#aSkr").onclick=()=>{const n=D.artN,cells=Object.keys(D.art).filter(k=>k.startsWith(n+":")&&D.art[k]!=="#ffffff").length;if(cells<4){KIT.toast("Спершу намалюй щось ✏️");return}
 needSkr().then(()=>SKR.putDialog({img:artCanvas(512,true),from:"fotolab",kinds:["item","hero","poster"],name:"Піксель-арт"})).then(id=>{if(id){L.artSkr=1;save();KIT.toast("🎒 Піксель-арт у рюкзаку. Його можна поставити в студію як героя")}},()=>KIT.toast("Рюкзак не відкрився — онови сторінку"))};
function drawPal(){$("#apal").innerHTML=PAL.map(c=>`<button class="sw" style="background:${c}" data-c="${c}" aria-label="колір ${c}"></button>`).join("");$$("#apal [data-c]").forEach(b=>b.onclick=()=>{const h=b.dataset.c;setCol([1,3,5].map(i=>parseInt(h.slice(i,i+2),16)))})}
function drawRef(){$("#refBox").innerHTML=SET&&SET.heart?`<p class="note" style="margin:0 0 4px">Зразок для 8×8:</p><div class="ref" style="grid-template-columns:repeat(8,1fr)">${HEART.join("").split("").map(v=>`<div style="background:${v==="1"?"#e03131":"#fff"}"></div>`).join("")}</div>`:""}

/* ===================== вкладки й керування ===================== */
function showTab(t){tab=t;$$(".tab").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));$("#tStudio").hidden=t!=="studio";$("#tPix").hidden=t!=="pix";$("#tArt").hidden=t!=="art";if(t==="pix")requestAnimationFrame(drawPix);if(t==="art")drawArt();$("#tRep").hidden=t!=="rep";if(t==="rep")repo()}
/* 📰 режим «Репортер» вантажиться, лише коли його відкрили */
let RP=null;function repo(){RP=RP||import("./reporter.js?v=1").then(m=>{m.mount($("#tRep"),{toast:KIT.toast});return m},()=>{RP=null;KIT.toast("«Репортер» не завантажився, спробуй ще раз")})}
$$(".tab").forEach(b=>b.onclick=()=>showTab(b.dataset.t));
function bindCtl(){[["key",v=>v],["keyA",v=>v+"°"],["exp",v=>v.toFixed(1)],["zoom",v=>v+"°"],["orb",v=>v+"°"],["hgt",v=>v.toFixed(1)],["fx",v=>v.toFixed(1)],["fy",v=>v.toFixed(1)]].forEach(([k,f])=>{const el=$("#"+k);el.value=D[k];$("#"+k+"V").textContent=f(D[k]);el.oninput=()=>{touch();D[k]=+el.value;$("#"+k+"V").textContent=f(D[k]);applyLights();save()}});
 $("#fill").checked=D.fill;$("#rim").checked=D.rim;$("#fill").onchange=()=>{D.fill=$("#fill").checked;applyLights();save()};$("#rim").onchange=()=>{D.rim=$("#rim").checked;applyLights();save()};
 $("#subj").innerHTML=Object.entries(SUBJ).map(([k,v])=>`<button data-k="${k}" aria-pressed="${k===D.subj}">${v}</button>`).join("");$$("#subj [data-k]").forEach(b=>b.onclick=()=>{D.subj=b.dataset.k;setSubj();bindCtl();save()});
 $("#bgc").innerHTML=BGC.map(c=>`<button class="sw" style="background:${c}" data-c="${c}" aria-pressed="${c===D.bg}" aria-label="фон"></button>`).join("");$$("#bgc [data-c]").forEach(b=>b.onclick=()=>{D.bg=b.dataset.c;applyLights();bindCtl();save()});
 $("#gel").innerHTML=Object.entries(GEL).map(([k,v])=>`<button data-k="${k}" aria-pressed="${k===D.gel}">${v[0]}</button>`).join("");$$("#gel [data-k]").forEach(b=>b.onclick=()=>{D.gel=b.dataset.k;applyLights();bindCtl();save()});
 $("#res").innerHTML=RES.map(([w,h])=>`<button data-r="${w}x${h}" aria-pressed="${D.res===w+"x"+h}">${w}×${h}</button>`).join("");$$("#res [data-r]").forEach(b=>b.onclick=()=>{D.res=b.dataset.r;bindCtl();save()});
 $("#thirds").setAttribute("aria-pressed",!!D.thirds);}
$("#thirds").onclick=()=>{D.thirds=!D.thirds;$("#thirds").setAttribute("aria-pressed",D.thirds);save()};
$("#snap").onclick=()=>{const f=document.createElement("div");f.className="flash";$(".screen").append(f);setTimeout(()=>f.remove(),500);snap()};addEventListener("resize",()=>{if(tab==="pix")drawPix()});

/* ===================== набори ===================== */
const S=()=>L.shots||[];let SET=null;
const SETS={
 f3:{name:"Картинка з крапочок",cls:3,lvl:1,norm:15,heart:1,story:"Будь-яке фото на екрані складається з крихітних кольорових квадратиків — пікселів. Зроби фото в студії, збільш його й подивись, із чого воно зроблене!",tasks:[
  {t:"Обери героя, фон і зроби <b>📸 фото</b>.",ok:()=>S().length>=1},
  {t:"Зроби два фото: <b>16×9</b> і <b>320×180</b>. Порівняй їх.",ok:()=>S().some(s=>s.w===16)&&S().some(s=>s.w===320)},
  {t:"Вкладка <b>🔍 Пікселі</b>: збільш фото, поки не побачиш квадратики-пікселі.",ok:()=>L.zoomRes&&Object.keys(L.zoomRes).length>=1},
  {t:"Клацни на будь-який піксель і подивись, якого він кольору.",ok:()=>L.pix>=1},
  {bit:{say:"Фото з 16×9 пікселів таке ж чітке, як фото 320×180.",ok:false,why:"Що більше пікселів, то дрібніші деталі видно. 16×9 — це лише 144 пікселі, а 320×180 — понад 57 тисяч!"},t:"<b>✏️ Піксель-арт</b>: намалюй червоне сердечко 8×8 за зразком.",ok:()=>!!L.art8},
  {t:"Збережи свій піксель-арт ⬇ — покажи вдома!",ok:()=>!!L.artDl}]},
 f5:{name:"Фотостудія: світло й композиція",cls:5,lvl:2,norm:18,story:"Ти — фотограф у студії. Навчися керувати світлом, експозицією і композицією, а потім подивись, як фото зберігається в пікселях.",tasks:[
  {t:"Фото з <b>правильною експозицією</b>: без пересвіту й не темне (дивись гістограму).",ok:()=>S().some(s=>s.over<=.2&&s.mean>=55)},
  {t:"Навмисно зроби <b>пересвічене</b> фото (гістограма впирається вправо).",ok:()=>S().some(s=>s.over>.2)},
  {t:"<b>Трисвітлова схема</b>: основне + заповнювальне + контурне світло — і фото.",ok:()=>S().some(s=>s.fill&&s.rim&&s.key>0)},
  {t:"<b>Правило третин</b>: увімкни сітку й зніми героя на перетині ліній.",hint:"Посунь кадр повзунками 📐 і змін зум 🔭, щоб голова героя опинилась біля кружечка сітки.",ok:()=>S().some(s=>s.thirds)},
  {t:"Фото з <b>кольоровим світлом</b> на кольоровому фоні.",ok:()=>S().some(s=>s.gel!=="white"&&!["#ffffff","#ced4da"].includes(s.bg))},
  {bit:{say:"Що більша роздільність фото, то менший файл.",ok:false,why:"Навпаки: більше пікселів — більше даних. Фото 1280×720 у 24 бітах займає майже 2,7 МБ без стиснення."},t:"<b>🔍 Пікселі</b>: переглянь фото в <b>1 біті</b> і <b>24 бітах</b> та порівняй розмір файлу.",ok:()=>L.depths[1]&&L.depths[24]},
  {t:"<b>Піксель-арт 16×16</b>: щонайменше 5 кольорів і 40 зафарбованих пікселів.",ok:()=>{const v=Object.entries(D.art).filter(([k,c])=>k.startsWith("16:")&&c!=="#ffffff").map(x=>x[1]);return v.length>=40&&new Set(v).size>=5}}]},
 f8:{name:"Як фото стає числами",cls:8,lvl:3,norm:20,story:"Растрове зображення — це таблиця пікселів, а кожен піксель — це число. Дослідь, як роздільність і глибина кольору впливають на якість і розмір файлу.",tasks:[
  {t:"Зроби фото <b>64×36</b> і збільш його до окремих пікселів.",ok:()=>L.zoomRes&&L.zoomRes["64x36"]},
  {t:"Дізнайся <b>RGB, HEX і двійковий код</b> трьох пікселів (24 біти).",ok:()=>L.pix>=3&&L.pixDepth&&L.pixDepth[24]},
  {t:"Переглянь одне фото в <b>1, 4, 8 і 24 бітах</b> і клацни піксель хоча б у двох режимах.",ok:()=>[1,4,8,24].every(d=>L.depths[d])&&L.pixDepth&&Object.keys(L.pixDepth).length>=2},
  {bit:{say:"8 бітів на піксель дають 256 різних кольорів.",ok:true,why:"Так: 2⁸ = 256. А 24 біти — це 2²⁴ ≈ 16,7 млн кольорів."},t:"<b>Порахуй сам</b> розмір фото 320×180 у 24 бітах (поле в панелі «Розмір файлу»).",ok:()=>!!L.calc},
  {t:"<b>Піксель-арт</b>: встанови повзунками колір <b>#FF8800</b> (R=255, G=136, B=0) і намалюй ним піксель.",ok:()=>Object.values(D.art).includes("#ff8800")},
  {t:"Збережи фото ⬇ у вибраній глибині кольору.",ok:()=>L.dl>=1}]}
};
function load(k,fresh){const d=!fresh&&KIT.load(null);D=d&&d.D?Object.assign(freshD(),d.D):freshD();L=d&&d.L?Object.assign(freshL(),d.L):freshL();SET=SETS[k];SH=[];cur=-1;sel=null;qKey="";D.sub=Object.assign(freshSub(),D.sub);D.objs=(D.objs||[]).filter(o=>o&&o.img);D.nid=Math.max(D.nid||1,...D.objs.map(o=>o.id+1));selId="subj";HI=[];HJ=[];AH=[];AJ=[];aUI();
 setSubj();syncObjs();setBack();applyLights();bindCtl();drawDepth();drawPal();setCol(col);drawArt();drawRef();drawFilm();showTab(k==="f3"&&false?"art":"studio");$("#pinfo").textContent="Клацни будь-який піксель на фото.";$("#fsize").innerHTML=""}
KIT.start({id:"fotolab",deep:/(^|[#&])rep\b/.test(location.hash),title:"ФотоЛаб",sub:"фотостудія і пікселі",cls:3,sets:SETS,onSet(k,fresh){load(k,fresh)},skrynia:{take:{kinds:["hero","item","bg","poster"],label:"Взяти в студію",title:"🎒 Що поставити в студію?",fn:takeRec}}});
requestAnimationFrame(loop);if(/(^|[#&])rep\b/.test(location.hash))showTab("rep");
window.__FL={get D(){return D},get L(){return L},snap,showTab,get SH(){return SH},OM,place,undo,redo,addObjImg:async(img,name)=>{push();const o={id:D.nid++,name:name||"Тест",img,x:1.6,z:.5,ry:0,rx:0,s:.8,flip:false};D.objs.push(o);selId=o.id;await syncObjs();return o},get sel(){return selId},camera,pickAt};
/* ---------- галерея ---------- */
function galPhoto(){const rv=ring.visible;ring.visible=false;renderer.render(scene,camera);ring.visible=rv;const c=document.createElement("canvas");c.width=W;c.height=H;c.getContext("2d").drawImage(renderer.domElement,0,0);return{env:"foto",envName:"ФотоЛаб",title:"",img:c}}
function galArt(){const n=D.artN,cells=Object.keys(D.art).filter(k=>k.startsWith(n+":")&&D.art[k]&&D.art[k]!=="#ffffff").length;if(cells<6){KIT.toast("Спершу намалюй піксель-арт ✏️");return null}
 const k=Math.floor(768/n),c=document.createElement("canvas");c.width=c.height=n*k;const x=c.getContext("2d");for(let i=0;i<n*n;i++){x.fillStyle=D.art[n+":"+i]||"#ffffff";x.fillRect((i%n)*k,(i/n|0)*k,k,k)}return{env:"pix",envName:"ФотоЛаб",title:"",img:c}}
(window.GALQ=window.GALQ||[]).push(()=>{GAL.button($("#snap").parentNode,galPhoto,"🖼 Фото в галерею").className="tb";GAL.button($("#aDl").parentNode,galArt).className="tb"});
