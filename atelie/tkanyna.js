/* Ательє героя · тканина: піксельний візерунок n×n із восьми фарб палітри.
   F = {n:8|16, d:"рядок цифр 0–7", p:палітра, r:"row"|"brick"|"emb", s:0|1|2} */
export const PAL={
 vesel:{n:"Веселка",c:["#ffffff","#e8364f","#ffd43b","#2f9e44","#1c7ed6","#7048e8","#ff922b","#212a3e"]},
 vysh:{n:"Вишиванка",c:["#fffaf0","#d6202f","#1b1e28","#f2b705","#1f6f4a","#2456a6","#f7a8b8","#8c1c2b"]},
 kosmos:{n:"Космос",c:["#1b1f4b","#fff3bf","#22d3ee","#a855f7","#f472b6","#4f46e5","#fb923c","#e2e8f0"]},
 lis:{n:"Ліс",c:["#6a994e","#386641","#a7c957","#7f5539","#f2e8cf","#bc4749","#283618","#dda15e"]},
 more:{n:"Море",c:["#0e7490","#a5f3fc","#ffffff","#22c1c3","#fde68a","#fb7185","#155e75","#1e3a5f"]},
 tsuk:{n:"Цукерка",c:["#ffd6e8","#f06595","#ffffff","#b197fc","#63e6be","#ffe066","#74c0fc","#862e9c"]},
 metal:{n:"Метал",c:["#adb5bd","#e9ecef","#495057","#fcc419","#fa5252","#339af0","#212529","#63e6be"]},
 neon:{n:"Неон",c:["#14102b","#00f5d4","#ff4ecd","#fee440","#9b5de5","#00bbf9","#ffffff","#ff6b35"],lock:"m5"}};
const Z=(n,s)=>s.repeat(Math.ceil(n*n/s.length)).slice(0,n*n);
export const plain=(p="vesel",i=1,n=8)=>({n,d:String(i).repeat(n*n),p,r:"row",s:1});
/* зразки, які можна взяти й переробити (8×8) */
export const ZR=[
 ["Смужки","1111111100000000".repeat(4)],
 ["Горошок","0000000000110000011110000111100000110000000000000000000000000000"],
 ["Клітинка","1122112211221122221122112211221111221122112211222211221122112211"],
 ["Ромби","0001100000122100012002101200002112000021012002100012210000011000"],
 ["Серце","0000000001100110111111111111111111111111011111100011110000011000"],
 ["Зірка","0002200000022000222222220222222000222200022222200220022002000020"],
 ["Хвилі","0011000001001000100001000000001100110000010010001000010000000011"],
 ["Блискавка","0000220000022000002200000222222000002200000220000022000002200000"],
 ["Плями","1100022111000221000100100022000030220033331000333110200000022011"],
 ["Орнамент","1000000101011010001221000122221001222210001221000101101010000001"]];
export const lum=h=>{const v=parseInt(h.slice(1),16);return((v>>16)*.299+(v>>8&255)*.587+(v&255)*.114)/255};
export const rgb=h=>{const v=parseInt(h.slice(1),16);return[v>>16,v>>8&255,v&255]};
export const mix=(a,b,k)=>{const A=rgb(a),B=rgb(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,"0")).join("")};
export const pal=F=>F.c||(PAL[F.p]||PAL.vesel).c;
/* та сама тканина у світлі фар: світлі клітинки сяють, темні гаснуть */
export const glow=F=>({...F,c:pal(F).map(h=>lum(h)>.72?h:"#000000")});
export const col=(F,i)=>pal(F)[+F.d[i]]||"#fff";
/* скільки відсотків тканини займає кожна фарба */
export function stat(F){const c=Array(8).fill(0);for(const q of F.d)c[+q]++;const N=F.d.length;return c.map(v=>v/N)}
export const used=F=>new Set(F.d).size;
export const symX=F=>{const n=F.n;for(let y=0;y<n;y++)for(let x=0;x<n/2;x++)if(F.d[y*n+x]!==F.d[y*n+n-1-x])return false;return true};
export const symY=F=>{const n=F.n;for(let y=0;y<n/2;y++)if(F.d.substr(y*n,n)!==F.d.substr((n-1-y)*n,n))return false;return true};
/* середній колір (для сови й фар) */
export function avg(F){const s=stat(F),C=pal(F),o=[0,0,0];s.forEach((k,i)=>rgb(C[i]).forEach((v,j)=>o[j]+=v*k));return o}
export const valid=F=>!!(F&&(F.n===8||F.n===16)&&typeof F.d==="string"&&F.d.length===F.n*F.n&&/^[0-7]+$/.test(F.d)&&PAL[F.p]&&["row","brick","emb"].includes(F.r)&&[0,1,2].includes(F.s));
/* 8×8 ↔ 16×16 без втрати малюнка, коли це можливо */
export function resize(F,n){if(F.n===n)return F;let d="";if(n===16)for(let y=0;y<16;y++)for(let x=0;x<16;x++)d+=F.d[(y>>1)*8+(x>>1)];
 else for(let y=0;y<8;y++)for(let x=0;x<8;x++){const q=[0,1,16,17].map(o=>F.d[y*32+x*2+o]);d+=q.sort((a,b)=>q.filter(v=>v===b).length-q.filter(v=>v===a).length)[0]}return{...F,n,d}}
/* код тканини для друга: 3 біти на клітинку */
const AB="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789-_*+.!~";
const RS=["row","brick","emb"],PK=Object.keys(PAL);
export function code(F){let o="";for(let i=0;i<F.d.length;i+=2)o+=AB[+F.d[i]*8+ +F.d[i+1]];const h=[F.n===16?1:0,PK.indexOf(F.p),RS.indexOf(F.r),F.s];let s=0;for(const c of o)s=(s*7+AB.indexOf(c))%61;
 /* однакові знаки поспіль стискаємо: А5 → АAAAA */
 return"AT"+h.join("")+AB[s]+"/"+o.replace(/(.)\1{3,}/g,(m,c)=>{let r="",l=m.length;while(l>0){const k=Math.min(l,35);r+=c+"("+k.toString(36)+")";l-=k}return r})}
export function decode(t){try{const m=/AT([01])(\d)([0-2])([0-2])(.)\/([^\s]+)/.exec(String(t).replace(/\s+/g,""));if(!m)return null;const o=m[6].replace(/(.)\(([0-9a-z])\)/g,(q,c,k)=>c.repeat(parseInt(k,36)));let d="",s=0;for(const c of o){const v=AB.indexOf(c);if(v<0)return null;d+=(v>>3)+""+(v&7);s=(s*7+v)%61}
  const F={n:m[1]==="1"?16:8,d,p:PK[+m[2]],r:RS[+m[3]],s:+m[4]};return AB[s]===m[5]&&valid(F)?F:null}catch(e){return null}}
/* плитка тканини; 16 пікселів на клітинку, щоб краї були чіткі */
const TC=new Map();
export function tile(F){const k=F.n+F.d+(F.c?F.c.join(""):F.p)+(F.r==="brick"?"b":"");let c=TC.get(k);if(c)return c;const q=F.n===16?8:16,n=F.n,C=pal(F),h=F.r==="brick"?2:1;
 c=document.createElement("canvas");c.width=n*q;c.height=n*q*h;const x=c.getContext("2d");
 for(let b=0;b<h;b++)for(let i=0;i<n*n;i++){x.fillStyle=C[+F.d[i]];const X=(i%n+(b?n/2:0))%n,Y=(i/n|0)+b*n;x.fillRect(X*q,Y*q,q,q)}
 if(TC.size>160)TC.delete(TC.keys().next().value);TC.set(k,c);return c}
/* розмір клітинки в одиницях ляльки */
export const cell=F=>F.n===16?[2.6,3.8,5.4][F.s]:[4.6,6.6,9.4][F.s];
export const uid=()=>Math.random().toString(36).slice(2,9);
