// Імітація LIVE (Firebase) у пам'яті: нічого не йде на сервер
(function(){const DB={};const subs=[];const get=p=>p.split('/').filter(Boolean).reduce((o,k)=>o&&o[k],DB);
 const sv=v=>JSON.parse(JSON.stringify(v,(k,x)=>x&&x['.sv']?Date.now():x));
 const set=(p,v,patch)=>{const ks=p.split('/').filter(Boolean);let o=DB;ks.slice(0,-1).forEach(k=>o=o[k]=o[k]||{});const l=ks[ks.length-1];
  if(v===null)delete o[l];else if(patch){o[l]=o[l]||{};Object.entries(sv(v)).forEach(([k,x])=>{const kk=k.split('/');let t=o[l];kk.slice(0,-1).forEach(z=>t=t[z]=t[z]||{});t[kk[kk.length-1]]=x})}else o[l]=sv(v);
  subs.forEach(s=>{if(p.startsWith(s.p)){const rest=p.slice(s.p.length);s.cb(patch?'patch':'put',rest||'/',patch?sv(v):(v===null?null:sv(v)))}})};
 window.__DB=DB;window.__set=set;
 window.LIVE={api:(p,m,b)=>{if(!m||m==='GET')return Promise.resolve(JSON.parse(JSON.stringify(get(p)??null)));if(m==='DELETE'){set(p,null);return Promise.resolve(null)}set(p,b,m==='PATCH');return Promise.resolve(b)},
  stream:(p,cb)=>{const s={p,cb};subs.push(s);setTimeout(()=>cb('put','/',JSON.parse(JSON.stringify(get(p)||null))),50);return{close(){subs.splice(subs.indexOf(s),1)}}},
  token:()=>Promise.resolve({t:'x',uid:'teacher'}),me:()=>null,meta:p=>Promise.resolve(get('s/'+p+'/meta')),join(){},leave(){},report(){},send(){}};
})();
