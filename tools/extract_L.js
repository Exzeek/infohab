// Витягує window.L з усіх a/*/index.html (без виконання движка) → /tmp/Ls.json
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=process.argv[2];const out={};
for(const id of fs.readdirSync(path.join(root,'a'))){
  const p=path.join(root,'a',id,'index.html');if(!fs.existsSync(p))continue;
  const s=fs.readFileSync(p,'utf8');
  const m=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(x=>/window\.L\s*=/.test(x));
  if(!m)continue;
  const i=m.search(/window\.L\s*=/);let body=m.slice(i);
  const ctx={window:{}};
  // беремо лише присвоєння: обрізаємо після першого збалансованого об'єкта
  let d=0,st=body.indexOf('{'),j=st,q=null,esc=false;
  for(;j<body.length;j++){const c=body[j];
    if(q){if(esc)esc=false;else if(c=='\\')esc=true;else if(c==q)q=null;continue}
    if(c=='"'||c=="'"||c=='`'){q=c;continue}
    if(c=='{')d++;else if(c=='}'){d--;if(!d)break}}
  try{vm.runInNewContext(body.slice(0,j+1),ctx,{timeout:500});out[id]=ctx.window.L}catch(e){out[id]={_err:e.message}}
}
fs.writeFileSync('/tmp/Ls.json',JSON.stringify(out));
const ok=Object.values(out).filter(x=>!x._err);console.log('L:',Object.keys(out).length,'ok',ok.length);
const keys={};for(const L of ok)for(const k in L)keys[k]=(keys[k]||0)+1;console.log(keys);
