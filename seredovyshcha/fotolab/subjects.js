/* Герої для ФотоЛабу — спільні з МультСтудією (urokinfo.com.ua). */
import * as THREE from "../../site/vendor/three.module.min.js"; /* не "three": importmap не працює в Safari до 16.4 */
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches,TAU=Math.PI*2;
let heroTex=()=>null;
const MATS={};
function mat(c,o){const k=c+(o?JSON.stringify(o):"");return MATS[k]||(MATS[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.62,metalness:0},o||{})))}
const G={sph:new THREE.SphereGeometry(1,40,28),cap:new THREE.CapsuleGeometry(.5,1,10,24),cyl:new THREE.CylinderGeometry(1,1,1,32),cone:new THREE.ConeGeometry(1,1,32),box:new THREE.BoxGeometry(1,1,1,2,2,2),tor:new THREE.TorusGeometry(1,.28,16,40),ico:new THREE.IcosahedronGeometry(1,0),circ:new THREE.CircleGeometry(1,48),smile:new THREE.TorusGeometry(1,.22,8,24,Math.PI)};
function mesh(g,m,p,s,r){const o=new THREE.Mesh(g,m);if(p)o.position.set(...p);if(s!=null)Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);if(r)o.rotation.set(...r);return o}
function eyes(par,y,z,sp,sz){const w=mat("#ffffff",{roughness:.25}),b=mat("#1b1e28",{roughness:.2}),h=mat("#ffffff",{emissive:"#ffffff",emissiveIntensity:1});
 [-1,1].forEach(s=>{const g=new THREE.Group();g.position.set(s*sp,y,z);g.add(mesh(G.sph,w,[0,0,0],sz),mesh(G.sph,b,[0,0,sz*.55],sz*.62),mesh(G.sph,h,[sz*.25,sz*.28,sz*.95],sz*.2));par.add(g)});}
function cheeks(par,y,z,sp,s){const m=mat("#ff8fab",{roughness:.9,transparent:true,opacity:.75});[-1,1].forEach(k=>par.add(mesh(G.sph,m,[k*sp,y,z],[s,s*.6,s*.3])))}
const shadowTex=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,"rgba(0,0,0,.42)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const shadowMat=new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false});

/* герої: root(позиція/поворот) → body(стрибок/масштаб) → частини */
function build(kind,ghost){
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);const P={root,body};
 const sh=mesh(G.circ,shadowMat,[0,.02,0],[.75,.75,1],[-Math.PI/2,0,0]);root.add(sh);P.shadow=sh;
 if(kind==="cat"){const c=mat("#ffa94d"),w=mat("#fff4e6"),d=mat("#e8590c");
  body.add(mesh(G.sph,c,[0,.78,0],[.62,.62,.55]),mesh(G.sph,w,[0,.72,.32],[.4,.42,.3]));
  const head=new THREE.Group();head.position.set(0,1.62,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.6,.52,.52]),mesh(G.cone,c,[-.36,.5,0],[.2,.34,.16],[0,0,.35]),mesh(G.cone,c,[.36,.5,0],[.2,.34,.16],[0,0,-.35]),mesh(G.cone,mat("#ffc9c9"),[-.35,.47,.05],[.1,.2,.08],[0,0,.35]),mesh(G.cone,mat("#ffc9c9"),[.35,.47,.05],[.1,.2,.08],[0,0,-.35]),mesh(G.sph,w,[0,-.14,.36],[.3,.2,.2]),mesh(G.sph,mat("#ff6b6b"),[0,-.04,.5],.06));
  eyes(head,.06,.43,.22,.13);cheeks(head,-.12,.45,.34,.09);
  P.armL=new THREE.Group();P.armL.position.set(-.5,1.05,.1);P.armL.add(mesh(G.cap,c,[0,-.25,0],[.32,.42,.32]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.5,1.05,.1);P.armR.add(mesh(G.cap,c,[0,-.25,0],[.32,.42,.32]));body.add(P.armR);
  P.legL=mesh(G.sph,w,[-.26,.16,.12],[.2,.16,.26]);P.legR=mesh(G.sph,w,[.26,.16,.12],[.2,.16,.26]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.6,-.5);tail.add(mesh(G.cap,d,[0,.35,-.15],[.18,.7,.18],[-.5,0,0]));body.add(tail);P.tail=tail;}
 else if(kind==="robot"){const c=mat("#74c0fc",{roughness:.35,metalness:.25}),d=mat("#1c7ed6",{roughness:.4,metalness:.2}),s=mat("#1b1e28",{roughness:.2}),g=mat("#69db7c",{emissive:"#40c057",emissiveIntensity:.8});
  body.add(mesh(G.box,c,[0,.9,0],[1,.95,.7]),mesh(G.box,s,[0,.95,.36],[.6,.4,.02]),mesh(G.sph,g,[-.12,.95,.38],.06),mesh(G.sph,mat("#ffd43b",{emissive:"#fab005",emissiveIntensity:.8}),[.12,.95,.38],.06));
  const head=new THREE.Group();head.position.set(0,1.75,0);body.add(head);P.head=head;
  head.add(mesh(G.box,c,[0,0,0],[.95,.7,.75]),mesh(G.box,s,[0,0,.36],[.78,.48,.04]),mesh(G.cyl,d,[0,.45,0],[.04,.3,.04]),mesh(G.sph,mat("#ff6b6b",{emissive:"#fa5252",emissiveIntensity:1}),[0,.66,0],.1),mesh(G.cyl,d,[-.52,0,0],[.12,.08,.12],[0,0,Math.PI/2]),mesh(G.cyl,d,[.52,0,0],[.12,.08,.12],[0,0,Math.PI/2]));
  const ey=mat("#63e6be",{emissive:"#20c997",emissiveIntensity:1.4});head.add(mesh(G.sph,ey,[-.18,.03,.39],[.1,.12,.04]),mesh(G.sph,ey,[.18,.03,.39],[.1,.12,.04]),mesh(G.smile,ey,[0,-.08,.39],[.13,.13,.13],[0,0,Math.PI]));
  P.armL=new THREE.Group();P.armL.position.set(-.62,1.25,0);P.armL.add(mesh(G.cyl,d,[0,-.3,0],[.1,.55,.1]),mesh(G.sph,c,[0,-.62,0],.15));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.62,1.25,0);P.armR.add(mesh(G.cyl,d,[0,-.3,0],[.1,.55,.1]),mesh(G.sph,c,[0,-.62,0],.15));body.add(P.armR);
  P.legL=mesh(G.box,d,[-.25,.2,0],[.3,.4,.4]);P.legR=mesh(G.box,d,[.25,.2,0],[.3,.4,.4]);body.add(P.legL,P.legR);}
 else if(kind==="fox"){const c=mat("#ff7a1a"),w=mat("#fff9f0"),d=mat("#3b2a20");
  body.add(mesh(G.sph,c,[0,.8,0],[.55,.62,.5]),mesh(G.sph,w,[0,.72,.3],[.36,.42,.26]));
  const head=new THREE.Group();head.position.set(0,1.6,0);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.58,.5,.5]),mesh(G.cone,c,[0,-.08,.48],[.26,.42,.26],[Math.PI/2,0,0]),mesh(G.sph,w,[0,-.18,.4],[.32,.18,.3]),mesh(G.sph,d,[0,-.06,.86],.07),mesh(G.cone,c,[-.32,.52,0],[.2,.45,.12],[0,0,.25]),mesh(G.cone,c,[.32,.52,0],[.2,.45,.12],[0,0,-.25]),mesh(G.cone,d,[-.32,.68,0],[.1,.16,.08],[0,0,.25]),mesh(G.cone,d,[.32,.68,0],[.1,.16,.08],[0,0,-.25]));
  eyes(head,.1,.42,.2,.12);cheeks(head,-.08,.44,.34,.08);
  P.armL=new THREE.Group();P.armL.position.set(-.46,1.05,.1);P.armL.add(mesh(G.cap,d,[0,-.22,0],[.26,.38,.26]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.46,1.05,.1);P.armR.add(mesh(G.cap,d,[0,-.22,0],[.26,.38,.26]));body.add(P.armR);
  P.legL=mesh(G.sph,d,[-.24,.15,.1],[.18,.15,.24]);P.legR=mesh(G.sph,d,[.24,.15,.1],[.18,.15,.24]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.6,-.45);tail.add(mesh(G.sph,c,[0,.3,-.35],[.3,.3,.6],[.6,0,0]),mesh(G.sph,w,[0,.62,-.72],[.2,.2,.24]));body.add(tail);P.tail=tail;}
 else if(kind==="bug"){const r=mat("#fa5252",{roughness:.3}),k=mat("#1b1e28",{roughness:.4});
  body.add(mesh(G.sph,r,[0,.75,0],[.85,.7,.95]),mesh(G.box,k,[0,1.2,0],[.04,.2,1.7]));
  [[-.4,.95,.35],[.4,.95,.35],[-.5,.85,-.3],[.5,.85,-.3],[0,1.15,-.55]].forEach(p=>body.add(mesh(G.sph,k,p,.17)));
  const head=new THREE.Group();head.position.set(0,1.05,.85);body.add(head);P.head=head;
  head.add(mesh(G.sph,k,[0,0,0],[.48,.42,.42]),mesh(G.cyl,k,[-.18,.45,0],[.03,.35,.03],[0,0,.3]),mesh(G.cyl,k,[.18,.45,0],[.03,.35,.03],[0,0,-.3]),mesh(G.sph,r,[-.27,.62,0],.08),mesh(G.sph,r,[.27,.62,0],.08));
  eyes(head,.08,.35,.17,.12);cheeks(head,-.1,.38,.28,.07);
  P.armL=new THREE.Group();P.armL.position.set(-.7,.5,.3);P.armL.add(mesh(G.cyl,k,[0,-.2,0],[.06,.4,.06]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.7,.5,.3);P.armR.add(mesh(G.cyl,k,[0,-.2,0],[.06,.4,.06]));body.add(P.armR);
  P.legL=mesh(G.sph,k,[-.45,.12,-.2],.14);P.legR=mesh(G.sph,k,[.45,.12,-.2],.14);body.add(P.legL,P.legR);}
 else if(kind==="bird"){const c=mat("#4dabf7"),w=mat("#fff3bf"),o=mat("#ff922b");
  body.add(mesh(G.sph,c,[0,.95,0],[.62,.66,.6]),mesh(G.sph,w,[0,.85,.32],[.42,.44,.32]));
  const head=new THREE.Group();head.position.set(0,1.5,.1);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,.05,0],[.42,.4,.4]),mesh(G.cone,o,[0,-.02,.45],[.12,.26,.12],[Math.PI/2,0,0]),mesh(G.sph,c,[0,.42,-.05],[.08,.18,.08]));
  eyes(head,.12,.34,.16,.1);cheeks(head,-.05,.35,.26,.06);
  P.armL=new THREE.Group();P.armL.position.set(-.55,1.05,0);P.armL.add(mesh(G.sph,c,[-.15,-.1,0],[.18,.42,.3],[0,0,.4]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.55,1.05,0);P.armR.add(mesh(G.sph,c,[.15,-.1,0],[.18,.42,.3],[0,0,-.4]));body.add(P.armR);
  P.legL=mesh(G.cyl,o,[-.18,.22,0],[.05,.4,.05]);P.legR=mesh(G.cyl,o,[.18,.22,0],[.05,.4,.05]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.85,-.55);tail.add(mesh(G.cone,c,[0,0,-.12],[.22,.4,.08],[-1.3,0,0]));body.add(tail);P.tail=tail;}
 else if(kind==="dragon"){const c=mat("#51cf66"),y=mat("#ffe066"),p=mat("#e599f7");
  body.add(mesh(G.sph,c,[0,.85,0],[.66,.75,.62]),mesh(G.sph,y,[0,.8,.35],[.44,.55,.3]));
  [.3,.7,1.05].forEach((z,i)=>body.add(mesh(G.cone,p,[0,1.3-i*.25,-.45-i*.12],[.12,.25,.12],[-.6,0,0])));
  const head=new THREE.Group();head.position.set(0,1.75,.05);body.add(head);P.head=head;
  head.add(mesh(G.sph,c,[0,0,0],[.6,.52,.55]),mesh(G.sph,c,[0,-.12,.42],[.42,.3,.3]),mesh(G.sph,mat("#2b8a3e"),[-.12,-.06,.7],.05),mesh(G.sph,mat("#2b8a3e"),[.12,-.06,.7],.05),mesh(G.cone,y,[-.3,.5,-.05],[.1,.3,.1],[-.3,0,.3]),mesh(G.cone,y,[.3,.5,-.05],[.1,.3,.1],[-.3,0,-.3]));
  eyes(head,.14,.46,.22,.13);cheeks(head,-.1,.47,.36,.08);
  P.armL=new THREE.Group();P.armL.position.set(-.6,1.25,-.25);P.armL.add(mesh(G.cone,p,[-.35,.1,0],[.5,.7,.06],[0,0,1.2]));body.add(P.armL);
  P.armR=new THREE.Group();P.armR.position.set(.6,1.25,-.25);P.armR.add(mesh(G.cone,p,[.35,.1,0],[.5,.7,.06],[0,0,-1.2]));body.add(P.armR);
  P.legL=mesh(G.sph,c,[-.3,.18,.1],[.22,.2,.28]);P.legR=mesh(G.sph,c,[.3,.18,.1],[.22,.2,.28]);body.add(P.legL,P.legR);
  const tail=new THREE.Group();tail.position.set(0,.5,-.55);tail.add(mesh(G.cone,c,[0,0,-.4],[.22,.9,.22],[-1.6,0,0]));body.add(tail);P.tail=tail;}
 else if(kind==="ball"){const g=new THREE.Group();g.position.y=.55;body.add(g);P.spinner=g;
  g.add(mesh(G.sph,mat("#ffffff",{roughness:.4}),[0,0,0],.55));const k=mat("#1b1e28",{roughness:.5});
  [[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[.7,.7,0],[-.7,-.7,0],[.7,0,.7],[-.7,0,-.7],[0,.7,-.7],[0,-.7,.7]].forEach(v=>{const n=new THREE.Vector3(...v).normalize().multiplyScalar(.5);const m=mesh(G.sph,k,[n.x,n.y,n.z],[.16,.16,.08]);m.lookAt(n.clone().multiplyScalar(3));g.add(m)});
  const head=new THREE.Group();head.position.set(0,.6,0);body.add(head);P.head=head;sh.scale.set(.6,.6,1);}
 else if(kind==="hero"){const g=new THREE.Group();body.add(g);P.card=g;
  const tex=heroTex();const m=new THREE.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.4,side:THREE.DoubleSide,roughness:.8});
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);pl.position.y=1.02;g.add(pl);P.plane=pl;
  const head=new THREE.Group();head.position.set(0,1.6,0);body.add(head);P.head=head;}
 if(ghost)root.traverse(o=>{if(o.isMesh&&o!==P.shadow){o.material=o.material.map?new THREE.MeshBasicMaterial({map:o.material.map,transparent:true,opacity:.28,alphaTest:.3,depthWrite:false,side:THREE.DoubleSide}):GHOST}});
 if(ghost)P.shadow.visible=false;
 return P;
}
const GHOST=new THREE.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.28,depthWrite:false});


export {build,mat,mesh,G,eyes};
