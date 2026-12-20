/* лише для пробної копії: вигадана база в пам'яті замість Firebase, щоб показати перевірку робіт. На сайт не йде. */
(function(){
const adm=!/demo=2/.test(location.search);
function pic(h,emo,w,hh){const c=document.createElement("canvas");c.width=w||800;c.height=hh||600;const x=c.getContext("2d");const g=x.createLinearGradient(0,0,c.width,c.height);g.addColorStop(0,"hsl("+h+",80%,75%)");g.addColorStop(1,"hsl("+(h+60)+",80%,55%)");x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
 for(let i=0;i<14;i++){x.fillStyle="hsla("+(h+i*25)+",90%,60%,.55)";x.beginPath();x.arc(Math.random()*c.width,Math.random()*c.height,30+Math.random()*90,0,7);x.fill()}
 x.font=(c.height*.45)+"px serif";x.textAlign="center";x.textBaseline="middle";x.fillText(emo,c.width/2,c.height/2);return c.toDataURL("image/jpeg",.8)}
const now=Date.now(),W=[["draw","Барвинка","Котик-космонавт","Марко К.","5-А",30,"🐱"],["design","ДизайнЛаб","Плакат «Бережи ліс»","Оля С.","6-Б",120,"🌲"],["pix","ФотоЛаб","Піксельний дракон","Іра Д.","4-А",200,"🐉"],["foto","ФотоЛаб","Мій кіт на підвіконні","Денис П.","7-В",300,"📸"],["draw","Барвинка","Веселка над школою","Соня Л.","3-А",50,"🌈"]];
const DB={gal:{q:{},p:{},admins:{}}};
W.forEach((w,i)=>{const im=pic(i*70,w[6]);DB.gal.q["-Odemo"+i]={env:w[0],en:w[1],t:w[2],by:w[3],cls:w[4],img:im,th:pic(i*70,w[6],320,240),uid:"u"+i,ts:now-w[5]*60000}});
if(adm)DB.gal.admins["demo-teacher"]=true;
const get=p=>p.split("/").filter(Boolean).reduce((o,k)=>o==null?o:o[k],DB);
function set(p,v){const k=p.split("/").filter(Boolean);let o=DB;k.slice(0,-1).forEach(z=>o=o[z]=o[z]||{});if(v==null)delete o[k[k.length-1]];else o[k[k.length-1]]=JSON.parse(JSON.stringify(v,(a,b)=>b&&b[".sv"]?Date.now():b))}
const wait=v=>new Promise(r=>setTimeout(()=>r(v),120));
function api(path,m,b){const [p,q]=path.split("?");m=m||"GET";
 if(m==="GET"){let v=get(p);if(v!=null&&q&&/shallow/.test(q)&&typeof v==="object"){const o={};Object.keys(v).forEach(k=>o[k]=true);v=o}return wait(v==null?null:JSON.parse(JSON.stringify(v)))}
 if(m==="DELETE"){set(p,null);return wait(null)}if(m==="POST"){const id="-Onew"+Date.now();set(p+"/"+id,b);return wait({name:id})}set(p,b);return wait(b)}
window.LIVE={api,token:()=>Promise.resolve({uid:"demo-teacher",t:"demo"}),me:()=>null,stream:()=>({close(){}}),join(){},leave(){},report(){},meta(){},send(){}};
window.__DEMO=DB;
/* пробна копія: сховати банер «скопійовано» (його немає на сайті); ?dark — темна тема для знімків */
const st=document.createElement("style");st.textContent=".ihp,#ihpT{display:none!important}"+(/dark=1/.test(location.search)?":root{--bg:#10121a!important;--s:#1b1e28!important;--ink:#eef0f5!important;--mut:#a3a9b8!important;--line:#2c3040!important;--acc:#9775fa!important;--pink:#f06595!important;--ok:#51cf66!important;--bad:#ff6b6b!important;color-scheme:dark}":"");
document.head.appendChild(st);
})();
