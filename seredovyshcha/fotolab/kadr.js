/* 📐 Що видно в кадрі: де герой, скільки місця займає, чи не затуляє його щось і чи видно обличчя.
   Вимірюємо саму 3D-сцену, а не картинку, тож оцінка завжди однакова. Для міста (misto/reporter.js) і МультСтудії (?rep=1). */
import*as T from"/site/vendor/three.module.min.js";
const v=new T.Vector3(),q=new T.Vector3();
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
const real=o=>o.isMesh&&!o.isSprite&&!o.userData.nk&&shown(o)&&![].concat(o.material).every(m=>m.visible===false||(m.transparent&&m.opacity<.45));
/* точки поверхні групи (у координатах світу), рівномірно з кожного меша */
export function points(g,per=36){const P=[];g.updateWorldMatrix(true,true);g.traverse(o=>{if(!real(o))return;const p=o.geometry.attributes.position,n=p.count,s=Math.max(1,Math.floor(n/per));for(let i=0;i<n;i+=s)P.push(new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld))});return P}
/* межі групи в кадрі: x,y,w,h частками кадру (0…1, y згори); in — яка частка героя вмістилася */
export function rect(cam,P){cam.updateMatrixWorld();let x0=9,x1=-9,y0=9,y1=-9,n=0,inn=0;for(const p of P){q.copy(p).applyMatrix4(cam.matrixWorldInverse);if(q.z>-cam.near)continue;n++;v.copy(p).project(cam);const x=(v.x+1)/2,y=(1-v.y)/2;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(x>=0&&x<=1&&y>=0&&y<=1)inn++}
 return P.length&&n?{x:x0,y:y0,w:x1-x0,h:y1-y0,in:inn/P.length}:{x:0,y:0,w:0,h:0,in:0}}
/* яку частку героя видно, а не затулено деревом чи стіною; own — групи, які не рахуємо перешкодою */
const rc=new T.Raycaster();
export function seen(cam,P,root,own,k=9){const o=new T.Vector3().setFromMatrixPosition(cam.matrixWorld),s=Math.max(1,Math.floor(P.length/k)),mine=new Set();own.forEach(g=>g.traverse(m=>mine.add(m)));let n=0,ok=0;rc.camera=cam;
 for(let i=0;i<P.length;i+=s){v.copy(P[i]).project(cam);if(v.x<-1||v.x>1||v.y<-1||v.y>1)continue;n++;q.copy(P[i]).sub(o);const d=q.length();rc.set(o,q.multiplyScalar(1/d));rc.near=.05;rc.far=d-.12;if(!rc.intersectObject(root,true).some(h=>!mine.has(h.object)&&real(h.object)))ok++}
 return n?ok/n:0}
/* дев'ять променів, а коли героя видно лише частково — ще двадцять, щоб не помилитися */
const sure=(c,P0,root,own)=>{/* самі п'яти стоять у траві: вони не рахуються */const Q=P0.filter(p=>p.y>.14),P=Q.length>12?Q:P0,a=seen(c,P,root,own);return a>.25&&a<.85?(a*9+seen(c,P.slice(3),root,own,20)*20)/29:a};
/* кут між «обличчям» героя (його +z) і камерою: 0 — дивиться на нас, 180 — спина */
export function facing(cam,g){g.updateWorldMatrix(true,false);const f=new T.Vector3(0,0,1).transformDirection(g.matrixWorld),c=new T.Vector3().setFromMatrixPosition(cam.matrixWorld).sub(new T.Vector3().setFromMatrixPosition(g.matrixWorld));f.y=c.y=0;return Math.round(f.angleTo(c)*180/Math.PI)}
/* усе разом для одного героя */
export function look(cam,g,root,own=[g],ray=true){const P=points(g),r=rect(cam,P);return{x:+r.x.toFixed(3),y:+r.y.toFixed(3),w:+r.w.toFixed(3),h:+r.h.toFixed(3),in:+r.in.toFixed(2),see:r.in>.05&&ray?+sure(cam,P,root,own).toFixed(2):0,ang:facing(cam,g)}}
