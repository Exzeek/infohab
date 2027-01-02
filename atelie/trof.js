/* Ательє героя · трофеї з інших ігор як речі: де носити, як тримати, як намалювати */
export const TP=[["head","На голові"],["hand","У руці"],["chest","На грудях"],["back","На спині"]];
const PL={ekspedytsiia:"chest",kodstudiia:"head",dvobii:"head",fririder:"head",fortetsia:"back",internet:"back",raketa:"back",vektor:"chest",fotolab:"chest",kibershchyt:"chest",tablytsi:"chest",klaviatura:"chest",pk:"chest"};
export const place=k=>PL[k]||"hand";
/* за що тримає рука: частка ширини й висоти малюнка, запас розміру */
export const GRIP={prezentatsiia:[.5,.72,1.1],dokument:[.2,.86,1.2],dyzain:[.8,.24,1.15],roboarena:[.5,.8,1.05],sortuvannia:[.46,.62,1.15],providnyk:[.5,.8],merezha:[.5,.86],git:[.42,.6],kaviarnia:[.82,.5],rozum:[.5,.84],atelie:[.4,.8],multstudiia:[.2,.86,1.1],poshta:[.5,.92],bdzhilka:[.4,.86],ferma:[.5,.86],korabel:[.5,.84,1.15],raketa:[.5,.62,1.2],robotmuz:[.5,.8,1.2],kosmos:[.5,.82],istoriialab:[.5,.86,1.1],fortetsia:[.5,.5,1.2]};
/* на грудях річ висить на шнурку, на спині — велика */
const IM={},LD={};
/* малюнок трофея без сяйва й іскор, обрізаний по краях */
export function timg(k,cb){if(IM[k])return IM[k];if(!LD[k]&&window.TROF&&TROF.by(k)){LD[k]=1;let s=TROF.svg(k).replace(/<circle[^>]*fill="url\(#(gl|lh)\)"[^>]*\/>/g,"").replace(/<path d="M[-\d.]+ [-\d.]+(?:Q[-\d. ]+){4}Z" fill="[^"]+"\/>/g,"");if(k==="kodstudiia")s=s.replace(/<path d="M118 120[^>]*\/>/,"");const i=new Image;
  i.onload=()=>{const c=document.createElement("canvas"),z=384;c.width=c.height=z;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(i,0,0,z,z);const D=x.getImageData(0,0,z,z).data;let a=z,b=z,p=0,q=0;for(let y=0;y<z;y++)for(let u=0;u<z;u++)if(D[(y*z+u)*4+3]>60){if(u<a)a=u;if(u>p)p=u;if(y<b)b=y;if(y>q)q=y}if(p<=a)return;const t=document.createElement("canvas");t.width=p-a+1;t.height=q-b+1;t.getContext("2d").drawImage(c,-a,-b);IM[k]=t;cb&&cb()};i.onerror=()=>{LD[k]=0};i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}return null}
/* {on:{місце:{k,z}}} → те саме з картинками; без картинки річ просто ще не видно */
export function withIm(tr,cb){const on={};for(const p in tr.on){const im=timg(tr.on[p].k,cb);if(im)on[p]={...tr.on[p],im}}return{on}}
export const okTr=t=>{const on={};if(t&&t.on&&typeof t.on==="object")for(const[p]of TP){const q=t.on[p];if(q&&/^[a-z]{2,20}$/.test(q.k))on[p]={k:q.k,z:Math.max(0,Math.min(10,Math.round(q.z==null||isNaN(q.z)?5:+q.z)))}}return Object.keys(on).length?{on}:null};
/* ці мають об'ємну модель (site/trofei3d.js), решта (і марсохід з кораблем, вони заважкі для сцени з кількома героями) в 3D — товста фігурка з малюнка */
export const D3="prezentatsiia dokument tablytsi dyzain kodstudiia dvobii fortetsia rybalka ferma fririder raketa robotmuz".split(" ");
D3.push("reporter");PL.reporter="chest";
