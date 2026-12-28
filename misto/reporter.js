/* 📰 Місто як знімальний майданчик для «Репортера» у ФотоЛабі: /misto/…/?rep=1 усередині вікна ФотоЛабу.
   Місто стоїть таким, яким його збудували, учень ходить від першої особи (prohulianka.js), біля споруди щось сталося (podii.js).
   Нічого не зберігає. ФотоЛаб кличе window.REP: put(подія, споруда…), zoom, shot(), hint(). */
import{T,V,RM,anim}from"./prym.js";
import{canvas,tex}from"./krasa.js";
import{PODII}from"./podii.js";
import{look,points,rect}from"/seredovyshcha/fotolab/kadr.js";
const D2=Math.PI/180;
export async function start({A,Y,X,info,name,future}){
 const N=Y.b.length,built=X.map((x,i)=>future||x.p>=4?i:-1).filter(i=>i>=0);
 document.documentElement.classList.add("rep");document.querySelector(".vw").classList.add("walk");
 let z=1,base=52;const W=await A.walk({info,nodoors:true,exit(){},slow:()=>1/Math.max(1,z*.8)}),sc=W.scene,rn=A.rn,cv=rn.domElement;
 const lens=()=>{W.size();base=W.cam.fov;zoom(z)},zoom=k=>{z=Math.max(1,Math.min(5,k));W.cam.fov=2*Math.atan(Math.tan(base*D2/2)/z)/D2;W.cam.updateProjectionMatrix()};new ResizeObserver(()=>setTimeout(lens)).observe(cv.parentNode);lens();
 let E=[];const mark=(()=>{const c=canvas(256,256,k=>{k.font='190px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';k.textAlign="center";k.textBaseline="middle";k.fillText("📣",128,140)}),s=new T.Sprite(new T.SpriteMaterial({map:tex(c),transparent:true,depthTest:false,toneMapped:false,fog:false}));s.scale.set(1.1,1.1,1);s.renderOrder=9;s.visible=false;sc.add(s);return s})();
 /* де поставити сценку біля споруди i: рівне вільне місце, звідки є куди відійти з камерою */
 function spot(i){const b=A.at[i],a0=Math.atan2(-b.x,-b.z);let best=null;for(let r=5.9;r<8.3;r+=.4)for(let k=-9;k<=9;k++){if(Math.abs(k)<2)continue;/* доріжкою до споруди ходять перехожі */const a=a0+k*12*D2,x=b.x+Math.sin(a)*r,z0=b.z+Math.cos(a)*r;if(Math.hypot(x,z0)>15||Math.hypot(x,z0)<4.6||E.some(e=>Math.hypot(e.p.x-x,e.p.z-z0)<4))continue;let free=0;for(let q=0;q<12;q++)for(const d of[.7,1.35,1.8])if(!W.blocked(x+Math.sin(q*.5236)*d,z0+Math.cos(q*.5236)*d))free+=d<1.5?1:.5;if(free<24)continue;
   for(let f=-4;f<=4;f++){const y=a+f*20*D2;let open=0;for(let u=-3;u<=3;u++)for(const d of[2,2.8,3.6,4.6]){const e=y+u*12*D2,X0=x+Math.sin(e)*d,Z0=z0+Math.cos(e)*d;let ok=!W.blocked(X0,Z0);for(let s=.35;s<.95&&ok;s+=.12)if(W.blocked(x+(X0-x)*s,z0+(Z0-z0)*s))ok=false;if(ok)open+=1}const v=open+free*.35-Math.abs(f)*.9-Math.abs(k)*.12;if(!best||v>best.v)best={x,z:z0,y,v}}}
  return best}
 function clear(){E.forEach(e=>{sc.remove(e.g);const q=anim.indexOf(e.f);q>=0&&anim.splice(q,1)});E=[];mark.visible=false;folk()}
 /* перехожі не стоять між героями й камерою: біля сценки для них місця немає */
 const LU=[];sc.traverse(m=>m.userData.lu&&LU.push(m));const wp=V(),folk=()=>LU.forEach(m=>{m.getWorldPosition(wp);m.visible=!E.some(e=>Math.hypot(wp.x-e.p.x,wp.z-e.p.z)<3.8)})
 function put(id,i){const s=spot(i);if(!s)return null;const g=new T.Group(),o=PODII[id].make(g);g.position.set(s.x,0,s.z);g.rotation.y=s.y;g.updateMatrixWorld(true);sc.add(g);
  g.traverse(m=>{if(m.isMesh&&!m.userData.nk){m.castShadow=m.receiveShadow=!A.lite}});
  /* трава не росте крізь сценку */
  sc.traverse(m=>{if(!m.isInstancedMesh||!m.receiveShadow)return;const q=new T.Matrix4(),v=V();let ch=0;for(let j=0;j<m.count;j++){m.getMatrixAt(j,q);v.setFromMatrixPosition(q).applyMatrix4(m.matrixWorld);if(Math.hypot(v.x-s.x,v.z-s.z)<1.7){q.elements[0]=q.elements[5]=q.elements[10]=0;m.setMatrixAt(j,q);ch=1}}if(ch)m.instanceMatrix.needsUpdate=true});
  const e={id,i,g,o,p:V(s.x,0,s.z),y:s.y,f:t=>o.tick(RM?0:t)};o.tick(0);anim.push(e.f);E.push(e);folk();return e}
 /* крізь сценку не проходимо; камера показує, куди йти, лише якщо довго не знаходять */
 anim.push(t=>{E.forEach(e=>{const dx=W.pos.x-e.p.x,dz=W.pos.z-e.p.z,l=Math.hypot(dx,dz)||.01;if(l<1.75&&!W.room){const x=e.p.x+dx/l*1.76,z0=e.p.z+dz/l*1.76;if(!W.blocked(x,z0)){W.pos.x=x;W.pos.z=z0}}});if(mark.visible&&E[0])mark.position.set(E[0].p.x,3.5+(RM?0:Math.sin(t*3)*.15),E[0].p.z)});
 /* знімок: fh — яку частину висоти екрана займає рамка видошукача. Виміри — до малювання, сцена та сама */
 const measure=(c,all=true)=>E.map(e=>{const own=[e.o.main.root,e.o.two.root],b=A.at[e.i],bp=[];for(let k=0;k<24;k++)bp.push(V(b.x+Math.sin(k*.785)*2.1,.6+(k%3)*1.2,b.z+Math.cos(k*.785)*2.1));return{id:e.id,b:e.i,main:look(c,own[0],sc),two:look(c,own[1],sc,[own[1]],all),detail:look(c,e.o.detail,sc,[e.o.detail],all),all:rect(c,points(e.g,10)),place:+rect(c,bp).in.toFixed(2)}});
 function frame(fh,asp,f){const c=W.cam,f0=c.fov,a0=c.aspect;c.aspect=asp;c.fov=2*Math.atan(Math.tan(f0*D2/2)*fh)/D2;c.updateProjectionMatrix();try{return f(c)}finally{c.fov=f0;c.aspect=a0;c.updateProjectionMatrix()}}
 function shot(fh=1,w=1280,h=960,all=true){const pr=rn.getPixelRatio(),hid=[],s0=rn.getSize(new T.Vector2());sc.updateMatrixWorld(true);sc.traverse(o=>{if(o.isSprite&&o.visible){hid.push(o);o.visible=false}});
  const o=document.createElement("canvas");o.width=w;o.height=h;const ev=frame(fh,w/h,c=>{rn.setPixelRatio(1);rn.setSize(w,h,false);rn.render(sc,c);o.getContext("2d").drawImage(cv,0,0);return all===null?[]:measure(c,all)});
  hid.forEach(q=>q.visible=true);rn.setPixelRatio(pr);rn.setSize(s0.x,s0.y,false);return{img:o,ev}}
 cv.addEventListener("wheel",e=>{e.preventDefault();zoom(z*(e.deltaY<0?1.12:1/1.12));window.REP.onzoom&&REP.onzoom(z)},{passive:false});
 window.REP={kind:"city",k:Y.k,name,future:!!future,b:Y.b.map(b=>({n:b.n,s:b.s,e:b.e})),built:built.length?built:[...Array(N).keys()],put:(id,i)=>{const e=put(id,i);return e?{x:e.p.x,z:e.p.z,y:e.y}:null},
  /* поставити подію там, де її справді можна зняти: приміряємося камерою з кількох місць. L — споруди за бажанням */
  fit(id,L){const s={x:W.pos.x,z:W.pos.z,y:W.yaw},z0=z;let r=null;for(const i of L){const e=put(id,i);if(!e)continue;let a=0,b=0,d=0;zoom(1);for(const l of[2.3,3,3.8])for(const u of[-.7,-.35,0,.35,.7]){const x=e.p.x+Math.sin(e.y+u)*l,q=e.p.z+Math.cos(e.y+u)*l;if(W.blocked(x,q))continue;W.put(x,q,e.y+u,-.08);W.step(0,1);sc.updateMatrixWorld(true);const m=frame(1,1.5,c=>measure(c).find(o=>o.id===id));if(m.main.see>.6){a++;if(m.two.see>.55)b++}if(m.detail.see>.75)d++}
   if(a>2&&b>1&&d>1){r=i;break}const q=E.pop();sc.remove(q.g);anim.splice(anim.indexOf(q.f),1);folk()}W.put(s.x,s.z,s.y,0);zoom(z0);return r},clear,zoom,get z(){return z},shot,test:(fh,asp)=>{sc.updateMatrixWorld(true);return frame(fh,asp,measure)},W,
  hint(){mark.visible=true},get ep(){return E[0]&&E[0].p},home(i){/* стати на площі, обличчям від події, щоб її треба було знайти */const e=E[0];if(e){const a=Math.atan2(-e.p.x,-e.p.z);let r=4;for(let q=0;q<24;q++){const x=Math.sin(a+q*.26)*r,z0=Math.cos(a+q*.26)*r;if(!W.blocked(x,z0)){W.put(x,z0,Math.atan2(-x,-z0)+Math.PI,0);return}}}},
  near:()=>E[0]?Math.hypot(W.pos.x-E[0].p.x,W.pos.z-E[0].p.z):99};
 dispatchEvent(new Event("rep-ready"))}
