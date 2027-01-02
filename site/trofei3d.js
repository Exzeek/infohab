/* 🏆 Об'ємні легендарні трофеї. Власні форми urokinfo з простих тіл, без файлів-моделей.
   build(T, key, lite) — група розміром ~2 (центр у нулі); T — будь-який three.js (сайту чи вбудований у гру), lite — менше трикутників і без металу (для ігор).
   g.userData.tick(t) — рух частин. view(місце, key, {lock, c}) — картка, яку крутять пальцем, мишкою чи стрілками; повертає {off} або null, якщо 3D немає.
   wear(T, key) — річ для героя гри: {g, head} (head: одягається на голову, інакше летить поруч). Новий трофей — новий рядок у MK. */
const PI=Math.PI;
function kit(T,lite){
 const mm=new Map(),tk=[];
 /* m: метал, r: шорсткість, e: світіння, o: прозорість */
 const M=(c,q={})=>{const k=c+JSON.stringify(q);if(!mm.has(k)){const o={color:c,roughness:q.r??.42,metalness:lite?0:(q.m||0)};if(q.e){o.emissive=q.ec??c;o.emissiveIntensity=q.e}if(q.o){o.transparent=true;o.opacity=q.o;o.depthWrite=false}if(q.s)o.side=T.DoubleSide;if(q.f)o.flatShading=true;if(q.v)o.vertexColors=true;mm.set(k,new T.MeshStandardMaterial(o))}return mm.get(k)};
 const n=v=>lite?Math.max(6,Math.round(v*.5)):v;
 const add=(g,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m};
 const Grp=(g,x=0,y=0,z=0)=>{const q=new T.Group();q.position.set(x,y,z);g&&g.add(q);return q};
 const S=(g,r,mat,x,y,z,sx=1,sy=1,sz=1)=>{const m=add(g,new T.SphereGeometry(r,n(30),n(20)),mat,x,y,z);m.scale.set(sx,sy,sz);return m};
 const C=(g,a,b,h,mat,x,y,z,k=28,open)=>add(g,new T.CylinderGeometry(a,b,h,n(k),1,!!open),mat,x,y,z);
 const O=(g,r,w,mat,x,y,z,a=2*PI)=>add(g,new T.TorusGeometry(r,w,n(12),n(44),a),mat,x,y,z);
 const sh=(p,c)=>{const s=new T.Shape();p.forEach((q,i)=>i?(q.length===2?s.lineTo(...q):q.length===4?s.quadraticCurveTo(...q):s.bezierCurveTo(...q)):s.moveTo(...q));s.closePath();if(c)s.holes.push(c);return s};
 const E=(g,s,d,mat,x,y,z,b=.03)=>{const e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:lite?1:3,curveSegments:n(16)});e.translate(0,0,-d/2);return add(g,e,mat,x,y,z)};
 /* коробка з округлими краями */
 const B=(g,w,h,d,mat,x,y,z,r=.06)=>{const a=w/2-r,b=h/2-r,s=new T.Shape();s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:lite?1:4});e.translate(0,0,-(d-2*r)/2);return add(g,e,mat,x,y,z)};
 const L=(g,p,mat,x,y,z,k=40)=>add(g,new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n(k)),mat,x,y,z);
 const V=(...a)=>new T.Vector3(...a);
 const U=(g,p,r,mat,k=40)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>V(...q))),n(k),r,n(10)),mat);
 /* колір уздовж форми: f(x,y,z) → колір */
 const paint=(m,f)=>{const g=m.geometry,p=g.attributes.position,c=new Float32Array(p.count*3),q=new T.Color();for(let i=0;i<p.count;i++){q.set(f(p.getX(i),p.getY(i),p.getZ(i),i));c.set([q.r,q.g,q.b],i*3)}g.setAttribute("color",new T.BufferAttribute(c,3));return m};
 const mix=(a,t)=>{t=Math.max(0,Math.min(.9999,t))*(a.length-1);const i=t|0;return new T.Color(a[i]).lerp(new T.Color(a[i+1]),t-i)};
 const pic=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
 const many=(g,geo,mat,a)=>{const m=new T.InstancedMesh(geo,mat,a.length),o=new T.Object3D(),q=new T.Color();a.forEach((v,i)=>{o.position.set(...v.p);o.rotation.set(...(v.r||[0,0,0]));if(v.look)o.lookAt(...v.look);o.scale.set(...(v.s||[1,1,1]));o.updateMatrix();m.setMatrixAt(i,o.matrix);if(v.c!=null)m.setColorAt(i,q.set(v.c))});g.add(m);return m};
 return{T,M,add,Grp,S,C,O,sh,E,B,L,V,U,paint,mix,pic,many,tk,lite}}
const RB=[0xff6b6b,0xffa94d,0xffe066,0x69db7c,0x4dabf7,0xb197fc],GO={m:.45,r:.24,e:.28},IN=0x20243a;
const MK={
ekspedytsiia(g,k){const{T,M,C,O,Grp,E,S,sh,pic,add,tk}=k,go=M(0xffc42e,GO),q=Grp(g,0,-.1,0);
 C(q,.92,.92,.26,go,0,0,0,48).rotation.x=PI/2;O(q,.86,.09,go,0,0,.13);O(q,.86,.09,go,0,0,-.13);O(q,.2,.06,go,0,1.06,0);
 const f=add(q,new T.CircleGeometry(.8,44),new T.MeshStandardMaterial({map:pic(256,256,x=>{const r=x.createRadialGradient(128,128,10,128,128,128);r.addColorStop(0,"#e7f5ff");r.addColorStop(1,"#74c0fc");x.fillStyle=r;x.fillRect(0,0,256,256);x.fillStyle="#1b1e28";x.font="800 34px Unbounded,sans-serif";x.textAlign="center";x.textBaseline="middle";[["Пн",0,-1],["Сх",1,0],["Пд",0,1],["Зх",-1,0]].forEach(d=>x.fillText(d[0],128+d[1]*92,128+d[2]*94));x.strokeStyle="#1b1e28";for(let i=0;i<24;i++){const a=i*PI/12,l=i%6?10:0;if(!l)continue;x.lineWidth=i%3?2:5;x.beginPath();x.moveTo(128+Math.cos(a)*122,128+Math.sin(a)*122);x.lineTo(128+Math.cos(a)*(122-l),128+Math.sin(a)*(122-l));x.stroke()}}),roughness:.35,emissive:0x4dabf7,emissiveIntensity:.12}),0,0,.135);
 const n=Grp(q,0,0,.2),a=(c,s)=>{const m=E(n,sh([[-.11,0],[.11,0],[0,.6*s]]),.05,M(c,{e:.25}),0,0,0,.01);return m};a(0xe03131,1);a(0xffffff,-1);S(n,.075,go,0,0,.05,1,1,.6);
 tk.push(t=>n.rotation.z=-.5+Math.sin(t*1.3)*.5+Math.sin(t*3.1)*.12)},
multstudiia(g,k){const{M,C,B,E,Grp,sh,tk}=k,go=M(0xffc42e,GO),dk=M(0x2b3048,{m:.35,r:.4}),wh=M(0xfff6d8,{r:.4,e:.15});
 B(g,1.7,1.02,.2,dk,0,-.32,0,.05);B(g,1.72,.27,.24,go,0,.06,0,.04);
 const bar=q=>{for(let i=0;i<4;i++)[1,-1].forEach(s=>E(q,sh([[-.11,-.115],[.07,-.115],[.13,.115],[-.05,.115]]),.012,M(0x1b1e28),-.6+i*.4,0,s*.128,0))},lo=Grp(g,0,.06,0);bar(lo);
 const up=Grp(g,-.84,.22,0),b=Grp(up,.86,.14,0);B(b,1.72,.25,.24,go,0,0,0,.04);bar(b);C(g,.1,.1,.32,M(0xdfe3ee,{m:.6,r:.25}),-.8,.17,0,18).rotation.x=PI/2;
 const st=[];for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.14:.32;st.push([Math.cos(a)*r,Math.sin(a)*r])}[1,-1].forEach(s=>E(g,sh(st),.05,go,0,-.42,s*.125,.02));
 [[-.62,-.3,.3],[-.66,-.46,.22],[.62,-.38,.3],[.66,-.56,.22]].forEach(([x,y,w])=>[1,-1].forEach(s=>B(g,w,.045,.02,wh,x*s,y,s*.108,.008)));
 tk.push(t=>{const u=t*.55%1;up.rotation.z=u<.72?.42+Math.sin(t*2)*.03:u<.78?.42*(1-(u-.72)/.06):u<.84?0:.42*Math.min(1,(u-.84)/.12)})},
prezentatsiia(g,k){const{M,S,C,O,Grp,paint,mix,tk}=k,h=paint(S(g,.56,M(0xffffff,{v:1,r:.35,m:.3,e:.18,ec:0xb15cff}),0,.52,0),(x,y)=>mix([0x5b3cc4,0xb15cff,0xff8de1],(y+.56)/1.12));
 const w=M(0xffe3fb,{m:.6,r:.3});for(let i=1;i<6;i++){const y=-.56+i*.187,r=Math.sqrt(.5625*.5625-y*y);O(g,r,.012,w,0,.52+y,0).rotation.x=PI/2}for(let i=0;i<6;i++)O(g,.562,.012,w,0,.52,0).rotation.y=i*PI/6;
 O(g,.5,.07,M(0xdfe3ee,GO),0,.27,0).rotation.x=PI/2;C(g,.42,.36,.16,M(0xc9cede,GO),0,.1,0);C(g,.33,.2,.86,M(0x23263a,{m:.5,r:.3}),0,-.4,0);
 [[.3,-.12,0x00f5d4],[.275,-.3,0xff4ecd],[.25,-.48,0xffd43b]].forEach(([r,y,c])=>O(g,r+.012,.026,M(c,{e:1.3}),0,y,0).rotation.x=PI/2);S(g,.055,M(0x51ff9a,{e:1.4}),0,-.2,.3,1,1,.5);
 C(g,.06,.06,.22,M(0x3a3f55,{m:.6}),0,-.9,0,12);C(g,.42,.48,.09,M(0x23263a,{m:.5,r:.3}),0,-1.02,0);
 const r=Grp(g,0,.52,0);for(let i=0;i<9;i++){const a=O(r,.76,.034,M(i%2?0xff4ecd:0x00f5d4,{e:1.4}),0,0,0,.36);a.rotation.set(0,0,i*2*PI/9)}tk.push(t=>r.rotation.set(1.15+Math.sin(t*.7)*.25,0,t*.9))},
dokument(g,k){const{T,M,Grp,U,C,V,many,mix,tk,lite}=k,q=Grp(g);const cv=new T.CatmullRomCurve3([V(-.78,-1.02,0),V(-.42,-.46,.05),V(.04,.1,.06),V(.46,.62,0),V(.62,1.06,-.1)]);
 U(q,cv.getPoints(8).map(p=>[p.x,p.y,p.z]),.026,M(0xfff3d0,{r:.3}));const n=lite?22:56,a=[],e=new T.SphereGeometry(1,lite?6:10,lite?5:8);
 for(let i=0;i<n;i++)[-1,1].forEach(s=>{const u=i/(n-1),p=cv.getPoint(.3+u*.7),t=cv.getTangent(.3+u*.7),w=Math.sin(Math.min(1,u*1.08+.1)*PI*.94)*.46+.1,an=Math.atan2(t.y,t.x)+s*(.95-u*.5),o=w*.5*(1+(i%5===0?-.18:0));
  a.push({p:[p.x+Math.cos(an)*o,p.y+Math.sin(an)*o,p.z-.05*w+(i%2)*.012],r:[0,s*.3,an],s:[w*.62,.052,.02],c:mix([0xe8323c,0xff7a1c,0xffb52e,0xfff0a0],u*.75+(i%4)*.06)})});
 many(q,e,M(0xffffff,{r:.45,e:.22,ec:0xff6a00}),a);
 const nb=C(q,.05,.012,.3,M(0xf2b500,GO),-.86,-1.14,0,10);nb.rotation.z=-.58;
 tk.push(t=>q.rotation.z=Math.sin(t*1.2)*.05)},
tablytsi(g,k){const{T,M,C,Grp,add,pic,tk}=k,f={r:.08,m:.2,f:1,o:.8,e:.3,ec:0x0fa3c4},q=Grp(g);
 const core=Grp(q),tx=pic(128,256,(c,w,h)=>{c.fillStyle="#fff";c.font="800 40px monospace";c.textAlign="center";["1011","0100","1101","0110","101","01"].forEach((s,i)=>c.fillText(s,w/2,42+i*40))});
 [0,PI/2].forEach(r=>{const m=add(core,new T.PlaneGeometry(.62,1.24),new T.MeshBasicMaterial({map:tx,transparent:true,side:T.DoubleSide,depthWrite:false,color:0xe8feff}),0,0,0);m.rotation.y=r});
 C(q,.36,.72,.24,M(0x7fe9fb,f),0,.86,0,8);C(q,.72,.02,1.5,M(0x18b6d4,f),0,-.02,0,8);C(q,.28,.5,.18,M(0xf0feff,{...f,o:.5}),0,.84,0,8);
 const e=new T.LineSegments(new T.EdgesGeometry(new T.CylinderGeometry(.73,.02,1.51,k.lite?6:8)),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));e.position.y=-.02;q.add(e);
 const s=Grp(g);for(let i=0;i<5;i++){const a=i*2*PI/5,m=add(s,new T.OctahedronGeometry(.11+i%2*.05),M([0x66d9e8,0x74f0c8][i%2],{r:.1,f:1,e:.35}),Math.cos(a)*.98,Math.sin(i*2.3)*.4,Math.sin(a)*.98);m.scale.y=1.7}
 tk.push(t=>{s.rotation.y=-t*.55;core.rotation.y=t*.8;q.position.y=Math.sin(t*1.3)*.04})},
dyzain(g,k){const{M,L,C,U,Grp,S,paint,mix,tk}=k,b=Grp(g,.2,.12,0);b.rotation.set(0,0,-.62);
 L(b,[[0,1.02],[.07,1],[.1,.9],[.085,.6],[.12,.2],[.13,.02],[.11,-.02]],M(0xb8692e,{r:.3}),0,.12,0);C(b,.135,.16,.36,M(0xe9ecf4,GO),0,-.06,0);[-.16,0,.1].forEach(y=>{const o=k.O(b,.155,.014,M(0xaab2c5,GO),0,-.02+y,0);o.rotation.x=PI/2});
 paint(L(b,[[.15,0],[.21,-.16],[.19,-.36],[.1,-.52],[0,-.64]].reverse(),M(0xffffff,{v:1,r:.55,e:.12,ec:0xffffff}),0,-.22,0),(x,y,z)=>mix([...RB,RB[0]],(Math.atan2(z,x)+PI)/(2*PI)));
 [0,1,2,3,4,5].forEach(i=>{const d=(i-2.5)*.062;U(g,[[-.28,-.52+d*.4,d],[-.62,-.86+d,d*.5],[-.98,-.62+d,0],[-1.02,-.2+d,-.1],[-.72,-.06+d,-.25],[-.42,-.3+d,-.36],[0,-.66+d,-.4],[.5,-.72+d,-.3],[.92,-.42+d*1.2,-.1]],.036,M(RB[i],{r:.25,e:.25}),70)});
 const D=[[.78,.02,.3],[-.7,.42,.2],[.3,-1,.2]].map((p,i)=>S(g,.075+i*.02,M(RB[i*2],{r:.12}),...p));tk.push(t=>D.forEach((m,i)=>m.position.y+=Math.sin(t*2+i*2)*.0012))},
kodstudiia(g,k){const{T,M,O,S,C,E,sh,U,Grp,tk}=k,dk=M(0x2a2d44,{m:.4,r:.35}),n1=M(0xff4ecd,{e:.7,r:.3}),n2=M(0x00f5d4,{e:1,r:.3}),hu=[];
 const q=Grp(g,0,.05,0);O(q,.78,.105,dk,0,0,0,PI);for(let i=0;i<9;i++){const m=new T.MeshStandardMaterial({color:0x111111,emissive:0xff4ecd,emissiveIntensity:1,roughness:.4}),a=k.add(q,new T.TorusGeometry(.79,.075,k.lite?6:10,8,PI/9.6),m,0,0,.05);a.rotation.z=i*PI/9+.02;hu.push(m)}
 O(q,.68,.06,M(0x46496b,{r:.8}),0,.02,0,PI);
 [-1,1].forEach(s=>{const e=Grp(q,s*.46,.7,0);e.rotation.z=-s*.42;E(e,sh([[-.24,0],[.24,0],[s*.03,.52]]),.13,M(0xff4ecd,{r:.35,e:.2}),0,0,0,.04);E(e,sh([[-.13,.05],[.13,.05],[s*.015,.36]]),.02,M(0xffe0f6,{r:.6}),0,0,.115,.015);
  const c=Grp(q,s*.86,-.3,0);c.rotation.z=s*PI/2;C(c,.3,.36,.2,dk,0,-.12,0);C(c,.36,.36,.1,M(0x3b3f5e,{m:.4,r:.3}),0,.02,0);C(c,.31,.36,.06,dk,0,.1,0);const r=O(c,.27,.03,s>0?n2:n1,0,-.225,0);r.rotation.x=PI/2;C(c,.12,.12,.03,s>0?n1:n2,0,-.225,0);const p=O(c,.27,.1,M(0x3a3550,{r:.95}),0,.16,0);p.rotation.x=PI/2;C(q,.05,.05,.28,M(0xc9cede,GO),s*.79,-.02,0,10)});
 U(q,[[-.95,-.55,.05],[-.86,-.86,.3],[-.5,-.95,.55],[-.2,-.86,.66]],.03,dk);S(q,.085,M(0x15172a,{r:.8}),-.16,-.84,.68);O(q,.085,.016,n2,-.16,-.84,.68);
 tk.push(t=>hu.forEach((m,i)=>m.emissive.setHSL((t*.12+i/12)%1,.95,.55)))},
dvobii(g,k){const{T,M,O,S,add,B,Grp,tk}=k,go=M(0xffc42e,{...GO,s:1}),N=k.lite?40:100,P=5,ht=a=>{const u=((a/(2*PI)*P)%1+1)%1,z=Math.abs(u-.5)*2;return .28+.78*Math.pow(z,1.15)};
 [[.8,.88],[.74,.82]].forEach(([r0,r1],j)=>{const e=new T.CylinderGeometry(r1,r0,1,N,6,true),p=e.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)+.5,a=Math.atan2(p.getZ(i),p.getX(i))-PI/2,h=ht(a)*v,f=1+h*.13;p.setXYZ(i,p.getX(i)*f,h-.5,p.getZ(i)*f)}e.computeVertexNormals();add(g,e,j?M(0xe09a10,{...GO,s:1}):go)});
 [[-.5,.07],[-.2,.045]].forEach(([y,w])=>{O(g,y<-.4?.8:.835,w,go,0,y,0).rotation.x=PI/2});
 for(let i=0;i<P;i++){const a=i*2*PI/P+PI/2,h=ht(a-PI/2),r=.88*(1+h*.13);S(g,.105,M([0xb197fc,0xff6b6b,0x51cf66,0xffd43b,0x4dabf7][i],{r:.1,e:.35}),Math.cos(a)*r,h-.44,Math.sin(a)*r)}
 for(let i=0;i<10;i++){const a=i*2*PI/10-PI/2,m=add(g,new T.OctahedronGeometry(i%2?.075:.1),M([0xff3b5c,0x22b8cf,0x51cf66][i%3],{r:.08,f:1,e:.4}),-Math.cos(a)*.86,-.35,-Math.sin(a)*.86);m.rotation.y=-a;m.scale.z=.6}
 {const m=add(g,new T.OctahedronGeometry(.17),M(0x7048e8,{r:.06,f:1,e:.45}),0,.02,.9);m.scale.set(.9,1.25,.5)}
 const c=add(g,new T.SphereGeometry(.76,N>50?36:16,10,0,2*PI,0,PI/2),M(0x7b2590,{r:.95}),0,-.44,0);c.scale.y=.7;S(g,.09,go,0,.12,0);g.rotation.x=.1},
fortetsia(g,k){const{T,M,B,O,C,S,Grp,add,tk,lite}=k;
 /* опуклий щит: сітка рядків, ширина рядка — за обрисом */
 const R=lite?10:26,H=lite?8:18,wd=v=>v<.12?.86*(.82+.18*Math.sin(v/.12*PI/2)):.86*Math.pow(Math.cos((v-.12)/.88*PI/2),.62),top=u=>.8+.22*Math.pow(1-Math.abs(u),1.3);
 const shell=(q,d,z0,m)=>{const v=[],ix=[],W=H+1;[1,-1].forEach(sd=>{for(let i=0;i<=R;i++)for(let j=0;j<=H;j++){const a=i/R,u=j/H*2-1,x=u*wd(a)*q,ed=Math.max(Math.abs(u),a<.06?1:0,a>.97?1:0),yt=top(u)*q,y=yt+(-1.08*q-yt)*a;v.push(x,y,z0-x*x*.28+sd*(d/2)*(ed>.96?.25:1))}});const N=(R+1)*W;
  for(let i=0;i<R;i++)for(let j=0;j<H;j++){const a=i*W+j,b=a+W;ix.push(a,b,a+1,b,b+1,a+1,N+a,N+a+1,N+b,N+b,N+a+1,N+b+1)}
  const st=(a,b)=>ix.push(a,b,N+a,b,N+b,N+a);for(let j=0;j<H;j++){st(j,j+1);st(R*W+j+1,R*W+j)}for(let i=0;i<R;i++){st((i+1)*W,i*W);st(i*W+H,(i+1)*W+H)}
  const e=new T.BufferGeometry();e.setAttribute("position",new T.Float32BufferAttribute(v,3));e.setIndex(ix);e.computeVertexNormals();return add(g,e,m)};
 shell(1,.16,-.04,M(0xdfe9f7,{...GO,s:1}));shell(.87,.16,.03,M(0x1d6fd8,{m:.45,r:.28,s:1}));shell(.7,.1,.11,M(0x2f8df0,{m:.4,r:.22,s:1}));
 [.3,-.3].forEach(y=>{const o=O(g,.2,.045,M(0x7a4a24,{r:.8}),0,y,-.12,PI);o.rotation.set(-PI/2,0,0)});
 const n=M(0x00f5d4,{e:1.5}),ln=(p)=>{const o=p.map(([x,y])=>[x,y,.2-x*x*.28]);for(let i=1;i<o.length;i++){const a=new T.Vector3(...o[i-1]),b=new T.Vector3(...o[i]),m=C(g,.014,.014,a.distanceTo(b),n,...a.clone().add(b).multiplyScalar(.5).toArray(),6);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())}S(g,.034,n,...o[0])};
 [-1,1].forEach(s=>{ln([[s*.55,.5],[s*.4,.5],[s*.28,.36]]);ln([[s*.6,.12],[s*.42,.12],[s*.34,.04]]);ln([[s*.46,-.3],[s*.34,-.3],[s*.2,-.2]])});ln([[0,-.72],[0,-.36]]);
 const l=Grp(g,0,-.02,.28);B(l,.52,.42,.2,M(0xffc42e,GO),0,-.06,0,.05);const a=O(l,.16,.048,M(0xf4f6fb,GO),0,.2,0,PI);[-1,1].forEach(s=>C(l,.048,.048,.1,M(0xf4f6fb,GO),s*.16,.16,0,12));C(l,.055,.055,.05,M(IN),0,-.02,.1,16).rotation.x=PI/2;B(l,.05,.14,.05,M(IN),0,-.1,.1,.01);
 for(let i=0;i<10;i++){const y=[.78,.4,-.02,-.4,-.72][i>>1],x=[.62,.8,.76,.6,.32][i>>1]*(i%2?1:-1);S(g,.036,M(0xffd43b,GO),x*.95,y+.02,.05-x*x*.28)}
 tk.push(t=>n.emissiveIntensity=1.1+Math.sin(t*2.6)*.6)},
kosmos(g,k){const{M,B,C,S,O,Grp,U,tk}=k,q=Grp(g,0,.05,0),go=M(0xffc42e,GO),dk=M(0x2b2f45,{r:.7}),W=[];
 B(q,1.3,.32,.72,go,0,-.12,0,.08);B(q,1.12,.06,.6,M(0xfff0b8,{m:.5,r:.3}),0,.07,0,.02);[-.44,0,.44].forEach((x,i)=>[-1,1].forEach(s=>{const w=Grp(q,x*1.2,-.56,s*.5);const c=C(w,.23,.23,.2,dk,0,0,0,20);c.rotation.x=PI/2;C(w,.11,.11,.22,go,0,0,0,14).rotation.x=PI/2;for(let j=0;j<(k.lite?6:12);j++){const a=j*2*PI/(k.lite?6:12);B(w,.05,.07,.21,M(0x454a68,{r:.8}),Math.cos(a)*.23,Math.sin(a)*.23,0,.015).rotation.z=a+PI/2}W.push(w);U(q,[[x*1.2,-.56,s*.4],[x*.9,-.34,s*.4],[x*.6,-.2,s*.34]],.032,M(0xb0b7cc,GO),10)}));
 const p=Grp(q,-.26,.42,0);p.rotation.z=.2;B(p,1.05,.05,.92,M(0xe8ebf4,GO),0,0,0,.02);for(let i=0;i<4;i++)for(let j=0;j<3;j++)B(p,.235,.03,.27,M(0x1f6fe0,{m:.6,r:.18,e:.12}),-.375+i*.25,.035,-.29+j*.29,.01);C(q,.045,.045,.34,M(0xb0b7cc,GO),-.26,.22,0,10);
 const h=Grp(q,.52,.72,0);C(q,.045,.05,.6,M(0xb0b7cc,GO),.52,.36,0,12);B(h,.36,.26,.5,go,0,.04,0,.07);[-.13,.13].forEach(z=>{C(h,.1,.1,.08,dk,.19,.05,z,18).rotation.z=PI/2;S(h,.066,M(0x7fe9ff,{e:.9,r:.1}),.225,.05,z,.5,1,1)});U(h,[[0,.16,-.1],[0,.34,-.12]],.016,M(0xc9cede,GO),6);S(h,.045,M(0xff5a5a,{e:1.2}),0,.37,-.12);
 const d=k.add(q,new k.T.OctahedronGeometry(.11),M(0x38d9e8,{r:.08,f:1,e:.4}),.32,-.12,.4);d.scale.z=.5;S(q,.06,M(0xff5a5a,{e:.6}),.52,-.1,.37,1,1,.5);
 const b=C(g,1.06,1.18,.16,M(0xd9562f,{r:.95,f:1}),0,-.86,0,22);[[.8,.4],[-.75,-.55],[-.2,.85],[.6,-.75]].forEach(([x,z],i)=>k.add(g,new k.T.IcosahedronGeometry(.1+i%2*.05,0),M(0xb8431f,{r:1,f:1}),x,-.76,z));
 tk.push(t=>{W.forEach(w=>w.rotation.z=-t*1.2);h.rotation.y=Math.sin(t*.8)*.5;q.position.y=.05+Math.abs(Math.sin(t*3))*.012});g.scale.setScalar(.98)},
rybalka(g,k){const{T,M,S,E,sh,many,Grp,O,mix,tk,lite}=k,q=Grp(g),R=x=>{const u=(x+.95)/1.75;return u<=0||u>=1?0:.54*Math.pow(Math.sin(PI*Math.pow(u,.8)),.72)};
 const p=[];for(let i=0;i<=30;i++){const x=-.95+1.75*i/30;p.push([Math.max(.001,R(x)),x])}const b=k.L(q,p,M(0xffb21e,{m:.55,r:.3}),0,0,0,36);b.rotation.z=PI/2*-1;b.rotation.order="ZYX";b.scale.set(1,1,.62);
 /* форма обертання йде вздовж осі x: ніс ліворуч */
 const a=[],nx=lite?8:15,na=lite?10:18;for(let i=0;i<nx;i++)for(let j=0;j<na;j++){const x=-.42+i*(1.06/nx),r=R(x),t=(j+(i%2)*.5)*2*PI/na;if(r<.08)continue;const y=Math.cos(t)*r,z=Math.sin(t)*r*.62;a.push({p:[x,y*.985,z*.985],look:[x-.55,y*2,z*2.6],s:[.1*(.5+r),.1*(.5+r),.035],c:mix([0xfff0a0,0xffc42e,0xff9a1c],i/nx*.8+(j%3)*.08)})}
 many(q,new T.SphereGeometry(1,lite?6:12,lite?5:8),M(0xffffff,{m:.6,r:.26}),a);
 const or=M(0xff8a1f,{r:.35,m:.25,s:1}),tl=Grp(q,.74,0,0);E(tl,sh([[-.06,-.04],[.2,-.2,.5,-.56],[.36,0,.5,.56],[.2,.2,-.06,.04]]),.03,or,0,0,0,.02);[-1,0,1].forEach(i=>k.U(tl,[[0,i*.02,.03],[.22,i*.16,.045],[.4,i*.38,.035]],.012,M(0xffd43b,GO),8));
 E(q,sh([[-.34,0],[-.1,.38,.32,.36],[.2,.16,.3,-.04]]),.03,or,0,.46,0,.02);E(q,sh([[-.1,0],[.06,-.3,.24,-.26],[.16,-.1,.16,.02]]),.03,or,0,-.46,0,.02);
 const f=[-1,1].map(s=>{const o=Grp(q,-.18,-.12,s*.3);const m=E(o,sh([[0,.08],[.3,.12,.4,-.12],[.2,-.2,0,-.08]]),.02,or,0,0,0,.015);o.rotation.y=-s*.7;S(q,.135,M(0xffffff,{r:.15}),-.6,.1,s*.215,1,1,.55);S(q,.07,M(0x15172a,{r:.05}),-.62,.1,s*.28,1,1,.5);S(q,.025,M(0xffffff,{e:1}),-.64,.13,s*.312);return[o,s]});
 O(q,.075,.022,M(0xd9480f),-.93,-.1,0).rotation.y=PI/2;const bb=[0,1,2,3].map(i=>S(g,.05+i%2*.03,M(0xbdf0ff,{o:.55,r:.05,e:.3}),0,0,0));
 tk.push(t=>{tl.rotation.y=Math.sin(t*4)*.38;q.rotation.y=Math.sin(t*4+1.4)*.06;f.forEach(([o,s])=>o.rotation.y=-s*(.7+Math.sin(t*5)*.25));bb.forEach((m,i)=>{const u=(t*.3+i/4)%1;m.position.set(-1.02-Math.sin(u*9+i)*.05,-.05+u*1,.1*(i-1.5));m.scale.setScalar(.4+u)})})},
ferma(g,k){const{M,S,C,O,U,Grp,E,sh,tk}=k,f=M(0xb8763f,{r:.9}),d=M(0x8f5628,{r:.9}),l=M(0xd49a62,{r:.9}),b=Grp(g,0,-.06,0);
 S(b,.72,f,0,-.38,-.14,1,.82,1.12);S(b,.5,l,0,-.44,.3,1,.86,.7);const h=Grp(b,0,.28,.24);S(h,.46,f,0,.02,0,1,.86,.98);S(h,.35,f,0,-.1,.32,1.02,.82,.95);S(h,.27,l,0,-.13,.47,1.02,.74,.78);
 S(h,.13,M(0x4a2a14,{r:.4}),0,.01,.66,1.3,.62,.6);[-.055,.055].forEach(x=>S(h,.022,M(0x1d0f07),x,.0,.735));const m=O(h,.075,.013,M(0x4a2a14),0,-.12,.67,PI);m.rotation.z=PI;
 [-1,1].forEach(s=>{const e=O(h,.075,.017,M(0x2c170a),s*.27,.1,.375,PI);e.rotation.set(-.1,s*.55,0);S(h,.13,d,s*.36,.36,-.1,.9,1,.5);S(h,.075,M(0xe79a86,{r:.9}),s*.36,.36,-.045,.8,.9,.4);S(h,.075,M(0xff8f7a,{o:.6,r:1}),s*.33,-.06,.38,1,.7,.5);
  const p=S(b,.17,d,s*.34,-.86,.42,1,.62,1.35);[-1,0,1].forEach(i=>S(b,.03,M(0x4a2a14),s*.34+i*.07,-.88,.63));S(b,.2,d,s*.56,-.84,-.28,1,.6,1.3)});
 const o=Grp(h,0,.52,.03);S(o,.2,M(0xff922b,{r:.5}),0,0,0,1,.88,1);C(o,.018,.022,.07,M(0x4f7a28),0,.19,0,8);const lf=E(o,sh([[0,0],[.1,.12,.24,.05],[.12,-.05,0,0]]),.012,M(0x51cf66,{r:.5}),.02,.2,0,.008);lf.rotation.x=-.4;
 C(g,.98,1.06,.1,M(0x6cc24a,{r:1}),0,-1.02,0,30);[[.8,.45],[-.82,.36],[.62,-.66],[-.5,-.78]].forEach(([x,z],i)=>{S(g,.05,M([0xffd43b,0xff8787,0xffffff,0xb197fc][i],{r:.6}),x,-.93,z)});
 tk.push(t=>{h.position.y=.28+Math.sin(t*1.6)*.012;h.rotation.z=Math.sin(t*.8)*.04;b.scale.y=1+Math.sin(t*1.6)*.008;o.rotation.z=Math.sin(t*.8+.5)*-.06})},
fririder(g,k){const{T,M,S,O,C,B,U,Grp,add,pic,tk,lite}=k,n=lite?20:48,seg=(r,p0,p1,t0,t1,m)=>add(g,new T.SphereGeometry(r,n,lite?12:30,p0,p1,t0,t1),m);
 /* лице дивиться на +z: у SphereGeometry це φ=π/2·3… повертаємо нижче */
 const q=Grp(g);const at=(m)=>{q.add(m);return m},red=M(0xe5303c,{r:.2,m:.25,s:1}),A=1.02,cz=3*PI/2;
 const F=(r,w,t0,t1,m)=>at(seg(r,PI*1.5-PI-w/2,w,t0,t1,m));
 F(.86,2*PI,0,PI*.36,red);at(seg(.86,PI/2+A,2*PI-2*A,PI*.36,PI*.3,red));F(.86,2*PI,PI*.66,PI*.1,red);
 F(.8,2*PI,0,PI*.76,M(0x1b1e30,{r:.95,s:1}));
 F(.835,2*A+.1,PI*.35,PI*.32,M(0x2b86ee,{m:.7,r:.06,e:.12,ec:0x4dabf7}));F(.842,A*.9,PI*.385,PI*.05,M(0xffffff,{o:.55,r:.1}));
 const rim=(t)=>{const r=.87*Math.sin(t),y=.87*Math.cos(t),p=[];for(let i=0;i<=16;i++){const a=-A+2*A*i/16;p.push([Math.sin(a)*r,y,Math.cos(a)*r])}U(q,p,.032,M(0x23263a,{m:.4,r:.3}),30)};rim(PI*.355);rim(PI*.665);[-1,1].forEach(s=>{U(q,[.355,.46,.56,.665].map(t=>{const r=.87*Math.sin(PI*t);return[s*Math.sin(A)*r,.87*Math.cos(PI*t),Math.cos(A)*r]}),.032,M(0x23263a,{m:.4,r:.3}),12);C(q,.12,.12,.06,M(0xffd43b,GO),s*.84,.1,.12,20).rotation.z=PI/2;C(q,.05,.05,.08,M(IN),s*.85,.1,.12,12).rotation.z=PI/2});
 [-.17,.17].forEach(x=>{const p=[];for(let i=0;i<=14;i++){const a=-1.02+i*(2.62/14),r=Math.sqrt(.875*.875-x*x);p.push([x,Math.cos(a)*r,-Math.sin(a)*r])}const m=U(q,p,.03,M(0xffffff,{r:.3}),30)});
 const v=Grp(q,0,.52,.62);v.rotation.x=.12;const w=add(v,new T.CylinderGeometry(.86,.86,.05,n,1,false,-.82,1.64),M(0x1f7be6,{m:.3,r:.25}),0,0,-.42);w.scale.set(.84,1,1.12);
 const tx=pic(128,128,c=>{c.fillStyle="#fff";c.beginPath();c.arc(64,64,62,0,7);c.fill();c.lineWidth=7;c.strokeStyle="#20243a";c.stroke();c.fillStyle="#e5303c";c.font="900 84px Unbounded,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("1",62,70)});
 [-1,1].forEach(s=>{const m=add(q,new T.CircleGeometry(.24,28),new T.MeshStandardMaterial({map:tx,roughness:.4}),0,0,0);const d=new T.Vector3(s*.86,.2,-.36).normalize();m.position.copy(d.clone().multiplyScalar(.885));m.lookAt(d.clone().multiplyScalar(3))});
 O(q,.63,.09,M(0x23263a,{r:.7}),0,-.6,0).rotation.x=PI/2;for(let i=0;i<14;i++){const a=i*2*PI/14+.1;B(q,.12,.09,.05,M(0xffd43b,{r:.4,e:.15}),Math.sin(a)*.7,-.6,Math.cos(a)*.7,.012).rotation.y=a}
 [[.5,.6,.36,.5],[-.42,.68,.34,-.4],[.62,.44,-.42,1]].forEach(([x,y,z,r])=>{const m=B(q,.2,.014,.014,M(0xffc9cd),x,y,z,.004);const u=new T.Vector3(x,y,z).normalize().multiplyScalar(.868);m.position.copy(u);m.lookAt(0,0,0);m.rotateZ(r)});g.rotation.x=.06},
korabel(g,k){const{T,M,S,C,O,B,U,E,sh,Grp,add,pic,L,tk,lite}=k,q=Grp(g,0,.02,0),wd=M(0xb06a34,{r:.7}),wl=M(0xf0b35e,{r:.6});
 const hl=add(q,new T.SphereGeometry(1,lite?20:40,lite?8:18,0,2*PI,PI/2,PI/2),wd,0,-.32,0);hl.scale.set(.98,.56,.42);{const p=hl.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setY(i,p.getY(i)+Math.pow(Math.abs(x),2.6)*.22*(1-Math.abs(p.getY(i))));}hl.geometry.computeVertexNormals()}
 const dk=C(q,1,1,.05,M(0xd9964e,{r:.8}),0,-.34,0,40);dk.scale.set(.93,1,.38);const rl=O(q,1,.05,wl,0,-.24,0);rl.rotation.x=PI/2;rl.scale.set(.96,.41,1.6);[-.42,-.56].forEach((y,i)=>{const o=O(q,1,.018,M(0x7a431c),0,y,0);o.rotation.x=PI/2;o.scale.set([.965,.9][i],[.41,.375][i],1)});
 [-.34,0,.34].forEach(x=>{const z=.41*Math.sqrt(1-x*x)-.0;[-1,1].forEach(s=>{C(q,.075,.075,.05,M(0xffd43b,GO),x,-.45,s*(z-.02),18).rotation.x=PI/2;C(q,.05,.05,.06,M(0x2b1d4f),x,-.45,s*(z-.02),16).rotation.x=PI/2})});
 C(q,.035,.045,1.5,M(0xc98a53,{r:.6}),-.05,.4,0,12);S(q,.05,M(0xffd43b,GO),-.05,1.16,0);const fl=E(q,sh([[0,0],[-.32,.08],[0,.18]]),.012,M(0xff5a5a,{r:.5}),-.06,.95,0,.006);
 const sail=(w,h,x,y,d,tx)=>{const e=new T.PlaneGeometry(w,h,12,12),p=e.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/w+.5,v=p.getY(i)/h+.5,W=1-v*.72;p.setXYZ(i,(d>0?u*W:-(1-u)*W)*w,p.getY(i),Math.sin(u*PI)*Math.sin((v*.8+.1)*PI)*.17)}e.computeVertexNormals();return add(q,e,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,roughness:.75}),x,y,0)};
 const star=pic(256,256,(c,w)=>{c.fillStyle="#ffd9d9";c.fillRect(0,0,w,w);c.fillStyle="#ffb3b3";for(let i=0;i<8;i+=2)c.fillRect(0,i*32,w,32);c.translate(162,170);c.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?22:50;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle="#fff";c.fill();c.lineWidth=9;c.strokeStyle="#e03131";c.stroke()}),rb=pic(256,256,(c,w)=>{c.fillStyle="#f4fbff";c.fillRect(0,0,w,w);["#ff6b6b","#ffd43b","#51cf66","#4dabf7"].forEach((q,i)=>{c.lineWidth=15;c.strokeStyle=q;c.beginPath();c.arc(96,214,82-i*17,PI,2*PI);c.stroke()})});
 const s1=sail(.78,1.02,.02,.42,1,rb),s2=sail(.56,.8,-.12,.36,-1,star);
 const lh=Grp(q,.72,-.18,0);L(lh,[[.13,0],[.095,.42]],M(0xffffff,{r:.5}),0,-.04,0,20);[.06,.24].forEach((y,i)=>C(lh,.119-i*.014,.124-i*.014,.08,M(0xe03131),0,y,0,20));C(lh,.13,.13,.04,M(0x364fc7),0,.4,0,20);C(lh,.07,.07,.13,M(0xfff1a8,{e:1.4,ec:0xffc83b}),0,.48,0,16);C(lh,.005,.12,.11,M(0xe03131),0,.6,0,20);
 const bm=Grp(lh,0,.48,0);[0,PI].forEach(r=>{const c=add(bm,new T.ConeGeometry(.13,.55,18,1,true),new T.MeshBasicMaterial({color:0xffe98a,transparent:true,opacity:.34,side:T.DoubleSide,depthWrite:false}),Math.cos(r)*.32,0,0);c.rotation.z=r?-PI/2:PI/2});
 const en=Grp(q,-.76,-.12,0);B(en,.26,.3,.3,M(0x3f97ee,{r:.4}),0,0,0,.05);C(en,.045,.055,.28,M(0x5b6278,GO),0,.27,0,14);C(en,.07,.07,.04,M(0xff922b),0,.42,0,14);const gr=Grp(en,0,.01,.17);C(gr,.085,.085,.04,M(0xffd43b,GO),0,0,0,18).rotation.x=PI/2;for(let i=0;i<8;i++){const a=i*PI/4;B(gr,.045,.045,.04,M(0xffd43b,GO),Math.cos(a)*.1,Math.sin(a)*.1,0,.008).rotation.z=a}
 const pr=Grp(q,-.98,-.62,0);for(let i=0;i<3;i++){const b=S(pr,.1,M(0xff7a1f,{r:.35}),0,Math.cos(i*2*PI/3)*.1,Math.sin(i*2*PI/3)*.1,.25,1,.55);b.rotation.x=i*2*PI/3}S(pr,.045,M(0xffffff,GO),0,0,0);
 const wh=Grp(q,-.36,-.06,.02);wh.rotation.y=-PI/2+.5;O(wh,.13,.022,M(0x9a5a28,{r:.5}),0,0,0);for(let i=0;i<4;i++){const c=C(wh,.012,.012,.36,M(0xe0a050),0,0,0,6);c.rotation.z=i*PI/4}
 const wt=add(g,new T.CylinderGeometry(1.14,1.14,.22,lite?24:56,1),M(0x2f8df0,{r:.12,o:.8}),0,-.92,0),fo=O(g,1.0,.025,M(0xffffff,{o:.7}),0,-.8,0);fo.rotation.x=PI/2;fo.scale.set(1,.5,1);
 tk.push(t=>{q.rotation.z=Math.sin(t*1.1)*.045;q.position.y=.02+Math.sin(t*1.5)*.025;bm.rotation.y=t*.9;gr.rotation.z=t*1.6;pr.rotation.x=t*6;fl.rotation.y=Math.sin(t*3)*.35;wh.rotation.z=Math.sin(t*.9)*.6;fo.scale.set(1+Math.sin(t*1.5)*.04,.5+Math.sin(t*1.5)*.03,1);s1.scale.z=s2.scale.z=1+Math.sin(t*1.8)*.25})},
raketa(g,k){const{T,M,S,C,O,B,E,U,L,sh,Grp,add,tk}=k,q=Grp(g,0,.06,0),wh=M(0xf4f7fc,{r:.28,m:.12}),rd=M(0xe5303c,{r:.28,m:.12});
 L(q,[[.3,-.62],[.4,-.36],[.44,0],[.41,.3],[.36,.5]],wh,0,0,0,44);L(q,[[.362,.5],[.3,.72],[.18,.92],[.06,1.04],[0,1.07]],rd,0,0,0,44);O(q,.372,.045,M(0x2b86ee,{m:.4,r:.3}),0,.48,0).rotation.x=PI/2;S(q,.045,M(0xffd43b,{e:1}),0,1.1,0);
 C(q,.3,.25,.12,M(0x59607a,GO),0,-.68,0);C(q,.22,.3,.12,M(0x3c425a,GO),0,-.79,0);O(q,.395,.03,M(0x2b86ee,{m:.4,r:.3}),0,-.4,0).rotation.x=PI/2;
 O(q,.18,.045,M(0xffc42e,GO),0,.2,.4);S(q,.17,M(0x8fd8ff,{r:.05,m:.3,e:.25,ec:0x4dabf7}),0,.2,.37,1,1,.35);for(let i=0;i<8;i++){const a=i*PI/4;S(q,.016,M(IN),Math.cos(a)*.18,.2+Math.sin(a)*.18,.44)}
 for(let i=0;i<4;i++){const f=Grp(q);f.rotation.y=i*PI/2+PI/4;E(f,sh([[.32,.04],[.64,-.12,.8,-.78],[.58,-.6,.27,-.58]]),.05,rd,0,0,0,.03);E(f,sh([[.44,-.24],[.56,-.36,.62,-.56],[.5,-.5,.4,-.5]]),.1,M([0xffd43b,0x4dabf7][i%2],{r:.4}),0,0,0,.012)}
 const m=Grp(q,0,-.2,.42);B(m,.34,.2,.1,M(0x1c6fd6,{r:.35}),0,0,0,.04);B(m,.24,.03,.03,M(IN),0,.03,.05,.008);const lt=Grp(m,.02,.1,.045);lt.rotation.z=-.14;B(lt,.23,.16,.02,M(0xffffff),0,0,0,.008);E(lt,sh([[-.105,.07],[.105,.07],[0,-.015]]),.008,M(0xff6b6b),0,0,.014,.002);
 const d=Grp(q,.44,.36,-.05);d.rotation.set(0,.4,-.9);const ds=add(d,new T.SphereGeometry(.2,20,10,0,2*PI,0,1.1),M(0x9fd6ff,{s:1,r:.3,m:.3}),0,.02,0);ds.rotation.x=PI;ds.position.y=.24;C(d,.02,.02,.16,M(0x8a92a8,GO),0,.02,0,8);S(d,.035,M(0xff5a5a,{e:1}),0,.2,0);
 const wv=[0,1,2].map(i=>{const o=O(d,.12+i*.09,.014,new T.MeshBasicMaterial({color:0x6f8bff,transparent:true}),0,.3+i*.1,0,1.4);o.rotation.set(0,0,PI/2-.7);return o});
 const fr=Grp(q,0,-.85,0),fa=add(fr,new T.ConeGeometry(.2,.5,18),new T.MeshBasicMaterial({color:0xff8a1f,transparent:true,opacity:.92}),0,-.22,0),fb=add(fr,new T.ConeGeometry(.12,.32,18),new T.MeshBasicMaterial({color:0xffe98a}),0,-.14,0);fa.rotation.x=fb.rotation.x=PI;
 tk.push(t=>{const u=1+Math.sin(t*17)*.09+Math.sin(t*29)*.06;fr.scale.set(1,u,1);q.position.y=.1+Math.sin(t*1.4)*.035;wv.forEach((o,i)=>o.material.opacity=.25+.75*Math.max(0,Math.sin(t*3-i*.8)))})},
robotmuz(g,k){const{M,B,C,S,O,U,E,sh,Grp,tk}=k,q=Grp(g,0,-.02,0),vl=M(0x8f6bf0,{m:.35,r:.3}),lv=M(0xd9ccff,{m:.3,r:.3}),dk=M(0x4a2fb0,{m:.35,r:.35}),gy=M(0x9aa1b8,GO),or=M(0xff7a1f,{r:.4});
 B(q,.84,.82,.5,vl,0,-.1,0,.1);const h=Grp(q,0,.62,0);B(h,.8,.52,.52,lv,0,0,0,.13);B(h,.62,.25,.08,M(0x1f2433,{r:.12}),0,.03,.25,.05);const ey=[-1,1].map(s=>{B(h,.09,.22,.22,dk,s*.44,0,0,.03);const e=S(h,.072,M(0x7dff9a,{e:1.4}),s*.15,.03,.295,1,1,.4);return e});const mo=O(h,.09,.014,dk,0,-.13,.265,PI);mo.rotation.z=PI;C(h,.02,.02,.16,gy,0,.32,0,8);const an=k.add(h,new k.T.OctahedronGeometry(.075),M(0xffd43b,{e:.8,f:1}),0,.44,0);C(q,.13,.15,.12,gy,0,.33,0,16);
 B(q,.46,.44,.06,M(0x1a7a3a,{r:.4}),0,-.02,.25,.04);const hr=E(q,sh([[0,-.14],[-.02,-.12,-.17,-.02,-.15,.07],[-.13,.16,-.02,.14,0,.06],[.02,.14,.13,.16,.15,.07],[.17,-.02,.02,-.12,0,-.14]]),.05,M(0xff4b5c,{e:.5,r:.25}),0,0,.31,.02);[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b])=>{U(q,[[a*.2,-.02+b*.18,.285],[a*.14,-.02+b*.18,.285],[a*.1,-.02+b*.13,.285]],.009,M(0xffd43b,{e:.8}),6);S(q,.018,M(0xffffff,{e:.6}),a*.2,-.02+b*.18,.285)});
 B(q,.6,.17,.04,M(0xf3f0ff),0,-.37,.25,.03);C(q,.05,.05,.04,M(0xff922b),0,-.37,.285,18).rotation.x=PI/2;C(q,.055,.055,.04,M(0x4dabf7),-.17,-.37,.285,6).rotation.x=PI/2;C(q,.06,.06,.04,M(0x51cf66),.17,-.37,.285,3).rotation.set(PI/2,PI,0);
 [-1,1].forEach(s=>{C(q,.1,.1,.24,gy,s*.2,-.6,0,16);B(q,.32,.2,.46,dk,s*.21,-.78,.06,.07)});
 const claw=(p,r)=>{const c=Grp(p,0,-.42,0);c.rotation.z=r;S(c,.1,gy,0,.06,0);[-1,1].forEach(s=>{const o=O(c,.11,.042,or,0,-.07,0,2.1);o.rotation.z=s>0?-PI/2+.42:PI/2-.42+PI*.0+(PI-2.1);if(s<0)o.rotation.z=PI/2+ .6})};
 const arm=(s)=>{const a=Grp(q,s*.52,.16,0);S(a,.13,lv,0,0,0);for(let i=0;i<5;i++)S(a,.085,i%2?lv:vl,0,-.09-i*.065,0,1,.62,1);claw(a,0);return a};const L=arm(-1),R=arm(1);L.rotation.z=-.42;
 C(g,.72,.8,.08,M(0x3b2f73,{m:.4,r:.4}),0,-.96,0,36);O(g,.74,.02,M(0xffd43b,{e:.7}),0,-.92,0).rotation.x=PI/2;
 tk.push(t=>{R.rotation.z=2.35+Math.sin(t*3.2)*.28;h.rotation.y=Math.sin(t*.7)*.22;h.rotation.z=Math.sin(t*1.1)*.03;const b=(t%3.6)<.12?.12:1;ey.forEach(e=>e.scale.y=b);hr.scale.setScalar(1+Math.max(0,Math.sin(t*4))*.08);an.rotation.y=t*2})}
};
/* 🏮 штормовий ліхтар: Рибалка на час */
MK.likhtar=(g,k)=>{const{T,M,C,O,S,L,U,Grp,tk}=k,q=Grp(g,0,-.08,0),go=M(0xffc42e,GO),bl=M(0x1c7ed6,{m:.35,r:.3,e:.15}),st=M(0xdee2e6,{m:.5,r:.25,e:.12});
 C(q,.56,.7,.28,bl,0,-.84,0,36);O(q,.63,.05,go,0,-.7,0).rotation.x=PI/2;C(q,.5,.5,.1,go,0,-.62,0,36);
 L(q,[[.34,-.56],[.5,-.3],[.55,0],[.48,.28],[.3,.46]],M(0xfff3bf,{r:.08,o:.38,e:.35,ec:0xffe066,s:1}),0,0,0,36);
 for(let i=0;i<4;i++){const a=i*PI/2+PI/4,c=Math.cos(a),s=Math.sin(a);U(q,[[c*.46,-.58,s*.46],[c*.64,0,s*.64],[c*.36,.5,s*.36]],.028,st,20)}
 const f=Grp(q,0,-.16,0);S(f,.19,M(0xff6b35,{e:.9}),0,-.06,0,1,1.25,1);S(f,.11,M(0xffe066,{e:1}),0,-.1,0,1,1.3,1);const tp=C(f,0,.13,.34,M(0xff6b35,{e:.9}),0,.26,0,18);
 C(q,.2,.42,.26,go,0,.6,0,36);C(q,.14,.2,.14,go,0,.79,0,30);S(q,.1,go,0,.9,0);U(q,[[-.6,-.1,0],[-.78,.62,0],[-.42,1.14,0],[0,1.26,0],[.42,1.14,0],[.78,.62,0],[.6,-.1,0]],.035,st,40);
 tk.push(t=>{const w=1+Math.sin(t*9)*.07+Math.sin(t*5.3)*.06;f.scale.set(2-w,w,2-w);tp.rotation.z=Math.sin(t*4)*.16;g.rotation.z=Math.sin(t*1.6)*.07})};
/* 📰 камера репортера: режим «Репортер» у ФотоЛабі */
MK.reporter=(g,k)=>{const{T,M,B,C,O,S,U,E,Grp,sh,tk}=k,q=Grp(g,0,-.16,0),red=M(0xe03131,{r:.38,e:.14}),st=M(0xdee2e6,{m:.5,r:.25,e:.12}),go=M(0xffc42e,GO),dk=M(0x1b1e28,{r:.3});
 B(q,1.9,1.16,.56,red,0,-.1,0,.13);B(q,1.92,.13,.58,st,0,.22,0,.03);E(q,sh([[-.4,0],[.4,0],[.27,.27],[-.27,.27]]),.4,st,0,.46,0,.04);
 const fl=B(q,.34,.15,.06,M(0xfff3bf,{e:.5,ec:0xffe066}),0,.6,.24,.02).material;B(q,.3,.14,.26,go,-.62,.54,0,.05);S(q,.065,M(0x69db7c,{e:.8}),.76,.36,.27);
 const l=Grp(q,0,-.14,.28);[[.52,.2,st,.1],[.47,.16,red,.26],[.44,.16,dk,.38]].forEach(([r,h,m,z])=>C(l,r,r,h,m,0,0,z,40).rotation.x=PI/2);O(l,.44,.045,go,0,0,.46);S(l,.38,M(0x4dabf7,{r:.08,m:.2,e:.25,ec:0x3b2fb8}),0,0,.4,1,1,.35);S(l,.07,M(0xffffff,{e:.9}),-.13,.14,.53,1,1,.4);
 U(q,[[-.95,.2,0],[-1.02,.75,-.1],[-.5,1.24,-.2],[0,1.32,-.22],[.5,1.24,-.2],[1.02,.75,-.1],[.95,.2,0]],.045,go,50);
 const p=[];for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.1:.23;p.push([Math.cos(a)*r,Math.sin(a)*r])}E(q,sh(p),.05,go,.7,-.42,.32,.02);
 /* спалах раз на кілька секунд */tk.push(t=>{fl.emissiveIntensity=t%3.4<.18&&t>1?2.4:.45})};
export const KEYS=Object.keys(MK);
/* трофеї без окремої моделі: товста золота медаль, на обох боках малюнок трофея */
const has=key=>!!(MK[key]||window.TROF&&TROF.by(key));
function medal(g,k,T,key){const m=(c,r,e)=>new T.MeshStandardMaterial({color:c,metalness:.75,roughness:r,emissive:c,emissiveIntensity:e||0}),add=(q,a)=>{const x=new T.Mesh(q,a);g.add(x);return x},au=m(0xffc42e,.22,.08),dk=m(0x9d8cf5,.5,.18);
 add(new T.CylinderGeometry(.98,.98,.17,k.lite?28:64),dk).rotation.x=PI/2;add(new T.TorusGeometry(.98,.115,k.lite?8:18,k.lite?28:72),au);const n=k.lite?12:20,b=new T.InstancedMesh(new T.SphereGeometry(.05,k.lite?6:12,k.lite?5:10),au,n*2),o=new T.Object3D();for(let i=0;i<n*2;i++){const a=(i%n)*2*PI/n;o.position.set(Math.cos(a)*.8,Math.sin(a)*.8,i<n?.095:-.095);o.updateMatrix();b.setMatrixAt(i,o.matrix)}g.add(b);
 const c=document.createElement("canvas");c.width=c.height=k.lite?128:512;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const im=new Image();im.onload=()=>{const s=c.width;c.getContext("2d").drawImage(im,s*.04,s*.04,s*.92,s*.92);t.needsUpdate=true};im.src=TROF.url(key);
 const f=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.35,metalness:.05,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.28,alphaTest:.02});[0,PI].forEach(y=>{const q=add(new T.PlaneGeometry(1.5,1.5),f);q.userData.med=1;q.position.z=y?-.1:.1;q.rotation.y=y})}
export function build(T,key,lite){if(!has(key))return null;const g=new T.Group(),k=kit(T,lite);MK[key]?MK[key](g,k):medal(g,k,T,key);g.userData.tick=t=>k.tk.forEach(f=>f(t));return g}
/* річ на героєві гри: {g — група розміром 1 (центр у нулі, лице до +z), head — чи одягається на голову, tick(t)}. Решта — маленький супутник поруч.
   Нерухомі частини злито за матеріалами: річ додає грі 5–15 малювань, а не пів сотні */
const HEAD={fririder:1,dvobii:1,kodstudiia:1},YAW={rybalka:PI/2,kosmos:-PI/2,korabel:-PI/2};
function pack(T,r){const L=[],st=o=>[...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray()];r.traverse(o=>{if(o!==r)L.push(o)});let a=null;const dy=new Set();[0,.4,1.7,3.3].forEach(t=>{r.userData.tick(t);const b=L.map(st);a&&b.forEach((q,i)=>q.some((v,j)=>Math.abs(v-a[i][j])>1e-5)&&dy.add(L[i]));a=b});r.updateMatrixWorld(true);const inv=r.matrixWorld.clone().invert(),B=new Map();
 (function go(q){[...q.children].forEach(m=>{if(dy.has(m))return;go(m);if(m.isMesh&&!m.isInstancedMesh&&!m.children.length){const k=m.material.uuid;(B.get(k)||B.set(k,[]).get(k)).push(m)}})})(r);
 B.forEach(A=>{if(A.length<2)return;const G=A.map(m=>{const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();return g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld))}),o=new T.BufferGeometry();Object.keys(G[0].attributes).filter(n=>G.every(g=>g.attributes[n])).forEach(n=>{const s=G[0].attributes[n].itemSize,F=new Float32Array(G.reduce((q,g)=>q+g.attributes[n].count*s,0));let i=0;G.forEach(g=>{F.set(g.attributes[n].array,i);i+=g.attributes[n].array.length});o.setAttribute(n,new T.BufferAttribute(F,s))});r.add(new T.Mesh(o,A[0].material));A.forEach(m=>m.parent.remove(m))})}
export function wear(T,key){const r=build(T,key,true);if(!r)return null;pack(T,r);const b=new T.Box3().setFromObject(r),v=b.getSize(new T.Vector3()),g=new T.Group();r.position.sub(b.getCenter(new T.Vector3()));const q=new T.Group();q.add(r);q.scale.setScalar(1/Math.max(v.x,v.y,v.z));q.rotation.y=YAW[key]||0;g.add(q);return{g,head:!!HEAD[key],key,tick:r.userData.tick}}
/* stand(T, key) — річ на підставці для ігор без фігурки героя: g розміром ~1.35 у висоту, низ у нулі */
export function stand(T,key){const w=wear(T,key);if(!w)return null;const g=new T.Group(),m=(c,e)=>new T.MeshStandardMaterial({color:c,roughness:.85,emissive:c,emissiveIntensity:e}),cy=(a,b,h,y,q)=>{const x=new T.Mesh(new T.CylinderGeometry(a,b,h,20),q);x.position.y=y;x.castShadow=true;g.add(x)};
 cy(.42,.5,.16,.08,m(0x4a3d96,.12));cy(.46,.46,.05,.18,m(0xd08a12,.3));const q=new T.Group(),y0=-(YAW[key]||0)*.8,sn=new Set();q.position.y=.86;q.add(w.g);g.add(q);w.g.traverse(x=>{if(!x.isMesh)return;x.castShadow=true;const a=x.material;if(a.emissive&&!sn.has(a)){sn.add(a);if(!a.map&&a.emissiveIntensity*(a.emissive.r+a.emissive.g+a.emissive.b)<.3){a.emissive.copy(a.color);a.emissiveIntensity=.32}}});return{g,key,tick:t=>{w.tick(t);q.rotation.y=y0+Math.sin(t*.55)*.75;q.position.y=.86+Math.sin(t*1.8)*.04}}}
/* ---------- картка: сцена з подіумом, промінням і сяйвом кольору сили ---------- */
let TH=null,ENV=null;
export async function view(box,key,o={}){
 if(!has(key))return null;const T=TH||(TH=await import(new URL("vendor/three.module.min.js",import.meta.url).href)),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
 let rn;try{rn=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"})}catch(e){return null}
 if(!box.isConnected){rn.dispose();return null}
 const cv=rn.domElement,sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,40),pv=new T.Group(),sp=new T.Group(),col=new T.Color(o.c||"#ffd43b");
 let pr=Math.min(devicePixelRatio||1,2);rn.setPixelRatio(pr);rn.toneMapping=T.NeutralToneMapping;rn.toneMappingExposure=1;
 cv.className="t3d";cv.tabIndex=0;cv.setAttribute("role","img");cv.setAttribute("aria-label",(o.name||"Трофей")+": об'ємна модель. Крути пальцем, мишкою або стрілками");
 /* студія для відблисків: м'яке світло згори, дві лампи збоку, теплий відсвіт знизу */
 {const s=new T.Scene(),b=(w,h,d,c,x,y,z,k=T.FrontSide)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c,side:k}));m.material.color.multiplyScalar(c===0x2a2550?1:3.2);m.position.set(x,y,z);s.add(m)};b(20,12,20,0x2a2550,0,0,0,T.BackSide);b(9,.2,7,0xffffff,0,5.6,1);b(.2,6,4,0xdfeaff,-9,1,3);b(.2,5,3,0xffe9c8,9,1.5,2);b(6,3,.2,0xffffff,0,2,9);b(8,.2,8,0x6a4a9a,0,-5.6,0);const p=new T.PMREMGenerator(rn);ENV=p.fromScene(s,.035).texture;sc.environment=ENV;p.dispose();s.traverse(m=>{m.geometry&&m.geometry.dispose();m.material&&m.material.dispose()})}
 sc.environmentIntensity=.8;const sun=new T.DirectionalLight(0xfff4e0,1.7);sun.position.set(2.5,4,4);sc.add(sun);const rim=new T.DirectionalLight(col,2.4);rim.position.set(-3,2,-4);sc.add(rim,new T.HemisphereLight(0xffffff,0x5a4a9a,.5));
 const g=build(T,key);sc.add(sp);sp.add(pv);pv.add(g);
 const bb=new T.Box3().setFromObject(g),R=bb.getSize(new T.Vector3());g.position.sub(bb.getCenter(new T.Vector3()));pv.scale.setScalar(2.1/Math.max(R.x,R.y,R.z));
 /* проміння й сяйво позаду, подіум, іскри */
 const tex=(n,f)=>{const c=document.createElement("canvas");c.width=c.height=n;f(c.getContext("2d"),n/2);return new T.CanvasTexture(c)};
 const gl=tex(128,(c,r)=>{const q=c.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,"rgba(255,255,255,.95)");q.addColorStop(.35,"rgba(255,255,255,.35)");q.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=q;c.fillRect(0,0,2*r,2*r)});
 const ry=tex(512,(c,r)=>{c.translate(r,r);for(let i=0;i<14;i++){const a=i*PI/7,w=.09+i%3*.035,q=c.createRadialGradient(0,0,20,0,0,r);q.addColorStop(0,"rgba(255,255,255,.55)");q.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=q;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a-w)*r,Math.sin(a-w)*r);c.lineTo(Math.cos(a+w)*r,Math.sin(a+w)*r);c.fill()}});
 const back=(m,s,op)=>{const q=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:m,color:col,transparent:true,opacity:op,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}));q.position.z=-2.2;q.renderOrder=-2;sc.add(q);return q},b1=back(ry,6.4,.4),b2=back(gl,4.8,.62);
 const pd=new T.Group();pd.position.y=-1.32;sc.add(pd);const cy=(a,b,h,c,y,m=.5,e=0)=>{const q=new T.Mesh(new T.CylinderGeometry(a,b,h,56),new T.MeshStandardMaterial({color:c,metalness:m,roughness:.3,emissive:c,emissiveIntensity:e}));q.position.y=y;pd.add(q);return q};cy(.92,1.02,.12,0x3a2f78,0);cy(.95,.95,.03,o.lock?0x6b63a8:0xffc42e,.065,.5,.12);cy(.84,.84,.02,0x4a3d96,.075,.2);{const q=new T.Mesh(new T.RingGeometry(.6,.66,56),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o.lock?.35:1,toneMapped:false}));q.rotation.x=-Math.PI/2;q.position.y=.09;pd.add(q)};
 const n=o.lock?0:26,P=new Float32Array(n*3),pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(P,3));const pt=new T.Points(pg,new T.PointsMaterial({map:gl,color:col.clone().lerp(new T.Color(0xffffff),.45),size:.17,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));sc.add(pt);
 if(o.lock){const m=new T.MeshStandardMaterial({color:0x5a4fa8,roughness:.55,metalness:.1});g.traverse(q=>{if(q.userData.med){q.material=q.material.clone();q.material.color.set(0x140e30);q.material.emissiveIntensity=0}else if(q.isMesh||q.isLineSegments){if(q.material.opacity<.5||q.isLineSegments||q.material.isMeshBasicMaterial)q.visible=false;else q.material=q.isInstancedMesh?m.clone():m;if(q.instanceColor)q.instanceColor=null}});b1.visible=false;b2.material.opacity=.25}
 let w=0,yaw=o.yaw??-.45,pit=.1,vy=0,z=1,zT=1,idle=1,raf=0,off=false,last=0,t0=0,cnt=0,sum=0,first=1;const D=new Map();let d0=0;
 const size=()=>{const s=box.clientWidth||300,h=box.clientHeight||s;if(!s)return;rn.setPixelRatio(pr);rn.setSize(s,h,false);cam.aspect=s/h;cam.updateProjectionMatrix();w=s};
 cv.style.touchAction="pan-y";box.appendChild(cv);size();const ro=new ResizeObserver(size);ro.observe(box);
 const touched=()=>{idle=0;clearTimeout(touched.t);touched.t=setTimeout(()=>idle=1,2600);if(first){first=0;box.classList.add("tch")}};
 cv.addEventListener("pointerdown",e=>{D.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(x){}vy=0;d0=0});
 cv.addEventListener("pointermove",e=>{const p=D.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];D.set(e.pointerId,[e.clientX,e.clientY]);if(D.size===2){const[a,b]=[...D.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)zT=Math.min(2,Math.max(.8,zT*d/d0));d0=d}else{yaw+=dx*.011;vy=dx*.011;pit=Math.max(-.7,Math.min(1.1,pit+dy*.008))}touched()});
 const up=e=>{D.delete(e.pointerId);d0=0};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("touchmove",e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
 cv.addEventListener("dblclick",()=>{zT=zT>1.2?1:1.7;touched()});cv.addEventListener("wheel",e=>{if(!e.ctrlKey)return;e.preventDefault();zT=Math.min(2,Math.max(.8,zT*(1-e.deltaY*.003)));touched()},{passive:false});
 cv.addEventListener("keydown",e=>{const k={ArrowLeft:[-.3,0],ArrowRight:[.3,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];if(k){e.preventDefault();vy=0;yaw+=k[0];pit=Math.max(-.7,Math.min(1.1,pit+k[1]));touched()}else if(e.key==="+"||e.key==="="||e.key==="-"){zT=Math.min(2,Math.max(.8,zT*(e.key==="-"?.8:1.25)));touched()}});
 const stop=()=>{if(off)return;off=true;cancelAnimationFrame(raf);ro.disconnect();sc.traverse(m=>{m.geometry&&m.geometry.dispose();const q=m.material;q&&(q.map&&q.map.dispose(),q.dispose())});ENV&&ENV.dispose();rn.dispose();rn.forceContextLoss&&rn.forceContextLoss();cv.remove()};
 cv.addEventListener("webglcontextlost",()=>{if(!off){stop();o.fail&&o.fail()}});
 const draw=now=>{if(!t0)t0=now;const dt=Math.min(.1,(now-last)/1000)||.016,t=RM?0:(now-t0)/1000;last=now;
  if(!D.size){if(Math.abs(vy)>.0004){yaw+=vy;vy*=.94}else if(idle&&!RM){yaw+=dt*.55;pit+=(.1-pit)*.02}}z+=(zT-z)*.16;
  sp.rotation.set(pit,0,0);pv.rotation.y=yaw;pd.rotation.x=pit*.55;if(!o.lock)g.userData.tick(t);b1.rotation.z=t*.07;b2.scale.setScalar(1+Math.sin(t*1.7)*.05);
  for(let i=0;i<n;i++){const u=(t*(.1+i%5*.018)+i*.137)%1,a=i*2.4+u*1.4,r=.55+(i*37%60)/75;P[i*3]=Math.cos(a)*r;P[i*3+1]=-1.25+u*2.7;P[i*3+2]=Math.sin(a)*r*.8}pg.attributes.position.needsUpdate=true;pt.material.opacity=.85;
  cam.position.set(0,.28,6.2/z);cam.lookAt(0,-.08,0);rn.render(sc,cam)};
 const loop=now=>{if(off)return;if(!box.isConnected){stop();return}raf=requestAnimationFrame(loop);if(document.hidden||now-last<30&&idle)return;const p=last;draw(now);if(p&&++cnt>4&&cnt<40){sum+=now-p;if(cnt===24){const a=sum/20;if(a>90&&pr>1){pr=1;size();cnt=5;sum=0}}}};
 draw(performance.now());raf=requestAnimationFrame(loop);
 return{off:stop,el:cv,set:(y,p=.1)=>{yaw=y;pit=p;idle=0;clearTimeout(touched.t);draw(performance.now())}}}
