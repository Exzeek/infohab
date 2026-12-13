/* ФізЛаб: фізика пострілу з катапульти (Matter.js, MIT — /site/vendor/matter/matter.min.js).
   Крок фіксований (1/60 с), тож той самий кут і сила завжди дають той самий результат.
   FSIM.shot(a, p, tx) → {res:"hit"|"under"|"over", x, d, path:[[x,y]...]}   a — кут°, p — сила, tx — центр кошика */
(function(root){"use strict";
const W=800,G=400,CX=60,CY=372,BW=84,BH=46,SC=20; // 20 px = 1 м
function shot(a,p,tx){const M=root.Matter,E=M.Engine.create({gravity:{x:0,y:1}}),B=M.Bodies,C=M.Composite;
 const st={isStatic:true,friction:.6,restitution:.2};
 const ground=B.rectangle(W/2+400,G+20,W*3,40,Object.assign({label:"ground"},st));
 const wl=B.rectangle(tx-BW/2,G-BH/2,6,BH,Object.assign({label:"wall"},st)),wr=B.rectangle(tx+BW/2,G-BH/2,6,BH,Object.assign({label:"wall"},st));
 const sen=B.rectangle(tx,G-BH/2+6,BW-12,BH-14,{isStatic:true,isSensor:true,label:"sen"});
 const r=(a*Math.PI)/180,L=34,ball=B.circle(CX+Math.cos(r)*L,CY-Math.sin(r)*L,8,{restitution:.35,friction:.05,frictionAir:0,label:"ball",density:.002});
 C.add(E.world,[ground,wl,wr,sen,ball]);
 const v=p*.62;M.Body.setVelocity(ball,{x:Math.cos(r)*v,y:-Math.sin(r)*v});
 let hit=false,land=null,wall=null,after=0;const path=[];
 M.Events.on(E,"collisionStart",ev=>{for(const pr of ev.pairs){const o=pr.bodyA===ball?pr.bodyB:pr.bodyB===ball?pr.bodyA:null;if(!o)continue;
  if(o.label==="sen")hit=true;else if(o.label==="ground"&&land==null)land=ball.position.x;else if(o.label==="wall"&&wall==null)wall=ball.position.x}});
 for(let i=0;i<1200;i++){M.Engine.update(E,1000/60);if(i%2===0)path.push([+ball.position.x.toFixed(1),+ball.position.y.toFixed(1)]);
  if(hit||land!=null||ball.position.x>W+40||ball.position.x<-40)after++;if(after>(hit?36:28))break}
 path.push([+ball.position.x.toFixed(1),+ball.position.y.toFixed(1)]);
 let x=land!=null?land:wall!=null?wall:ball.position.x;if(ball.position.x>W+40)x=W+60;
 const res=hit?"hit":x<tx?"under":"over",d=hit?0:Math.max(0,Math.abs(x-tx)-BW/2)/SC;
 return{res,x:Math.round(x),d:Math.round(d*10)/10,path}}
/* Виконавець програми з команд. prog — масив {op,...}; fire(a,p) → Promise<результат пострілу>.
   Команди: set{v:"a"|"p",n} · chg{v,n} · shot · rep{n,body} · if{c:"under"|"over"|"hit"|"miss",body} · stop */
const LIM={a:[5,85],p:[1,30]},MAXSHOTS=15;
async function run(prog,fire,on){const s={a:45,p:10,last:null,shots:0,hits:0,seq:[],angles:[],steps:0,warn:""};on=on||(()=>{});
 const cl=v=>{const[l,h]=LIM[v];if(s[v]<l||s[v]>h){s.warn=(v==="a"?"Кут":"Сила")+" має бути від "+l+" до "+h;s[v]=Math.max(l,Math.min(h,s[v]))}};
 const STOP={};
 async function walk(list){for(const c of list){if(++s.steps>400)throw STOP;on(s,c);
  if(c.op==="set"){s[c.v]=+c.n||0;cl(c.v)}else if(c.op==="chg"){s[c.v]+=+c.n||0;cl(c.v)}
  else if(c.op==="shot"){if(s.shots>=MAXSHOTS){s.warn="Більше "+MAXSHOTS+" пострілів за запуск не можна";throw STOP}
   s.shots++;s.angles.push(s.a);const r=await fire(s.a,s.p,s);s.last=r.res;s.seq.push(r.res);if(r.res==="hit")s.hits++;on(s,c,r)}
  else if(c.op==="rep"){for(let i=0;i<Math.max(0,Math.min(20,+c.n||0));i++)await walk(c.body||[])}
  else if(c.op==="if"){const ok=c.c==="miss"?(s.last&&s.last!=="hit"):s.last===c.c;if(ok)await walk(c.body||[])}
  else if(c.op==="stop"){s.stopped=true;throw STOP}}}
 try{await walk(prog)}catch(e){if(e!==STOP)throw e}
 return s}
const count=prog=>prog.reduce((n,c)=>n+1+(c.body?count(c.body):0),0);
/* has(prog,f,inRepOnly) — чи є команда f (за потреби — лише всередині «повторити») */
const has=(prog,f,need,inR)=>prog.some(c=>(f(c)&&(!need||inR))||(c.body&&has(c.body,f,need,inR||c.op==="rep")));
const hash=prog=>JSON.stringify(prog,["op","v","n","c","body"]);
root.FSIM={shot,run,count,has,hash,W,G,CX,CY,BW,BH,SC,LIM};
})(typeof window!=="undefined"?window:globalThis);
