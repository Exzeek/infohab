// In-page solver for urokinfo lesson cards (warm + ex). Exposes window.__qa.
(function(){
const W = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s||'').replace(/\s+/g,' ').trim();
function variants(){ const out=[]; const L=window.L||{};
  [...(L.warm||[]),...(L.ex||[])].forEach(ex=>{ const vs=(ex.v&&ex.v.length)?ex.v:[{}]; vs.forEach(v=>{const m=Object.assign({},ex,v); delete m.v; out.push(m);}); });
  return out; }
function find(card){ const q=norm((card.querySelector('.q')||{}).textContent); const tmp=document.createElement('div');
  return variants().find(m=>{ tmp.innerHTML=m.q||''; return norm(tmp.textContent)===q; }); }
async function solveCard(card, opt){ opt=opt||{}; const d=opt.delay||250; const ex=find(card); if(!ex) return 'nomatch';
  const click=async el=>{ if(!el) throw new Error('no el'); if(opt.onClick) await opt.onClick(el); else el.click(); await W(d); };
  const type=async (inp,val)=>{ if(opt.onType) await opt.onType(inp,String(val)); else { inp.value=String(val); inp.dispatchEvent(new Event('input',{bubbles:true})); } await W(d); };
  if(ex.type==='choice') await click(card.querySelector('.opt[data-i="'+ex.a+'"]'));
  else if(ex.type==='input') await type(card.querySelector('input'), Array.isArray(ex.a)?ex.a[0]:ex.a);
  else if(ex.type==='number') await type(card.querySelector('input'), ex.a);
  else if(ex.type==='chips'){ const rows=card.querySelectorAll('.row'); for(let i=0;i<ex.rows.length;i++) await click(rows[i].querySelectorAll('.chip')[ex.rows[i][1]]); }
  else if(ex.type==='match'){ const [Lc,Rc]=card.querySelectorAll('.col'); for(let i=0;i<ex.pairs.length;i++){ await click(Lc.querySelector('.mi[data-i="'+i+'"]')); await click(Rc.querySelector('.mi[data-i="'+i+'"]')); } }
  else if(ex.type==='order'){ for(let i=0;i<ex.items.length;i++){ const b=[...card.querySelectorAll('.chips .chip')].find(x=>norm(x.textContent)===norm(ex.items[i])); await click(b); } }
  else if(ex.type==='errors'){ const trs=card.querySelectorAll('tbody tr'); for(let i=0;i<ex.rows.length;i++) if(ex.rows[i][ex.rows[i].length-1]) await click(trs[i]); }
  else return 'type?'+ex.type;
  const btn=[...card.querySelectorAll('.actions .btn')].find(b=>/Перевірити/.test(b.textContent)&&!b.disabled);
  if(btn) await click(btn);
  return ex.type; }
window.__qa={variants,find,solveCard};
})();
(function(){
const W = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s||'').replace(/\s+/g,' ').trim();
const vis = el => el && !el.closest('[hidden]');
const reAns = re => String(re||'').split('|')[0].replace(/\\s[*+?]?|\^|\$|\\b|[()?]/g,'').replace(/\\/g,'');
function curStage(){ const cs=[...document.querySelectorAll('#mRoot > .card')].filter(c=>vis(c)&&/Етап\s*\d+/.test((c.querySelector('h3')||{}).textContent||''));
  return cs.filter(c=>!c.classList.contains('done')&&!c.dataset.qaDone).pop()||cs.pop(); }
async function solveStage(card,opt){ opt=opt||{}; const d=opt.delay||250;
  const click=async el=>{ if(!el) throw new Error('no el'); if(opt.onClick) await opt.onClick(el); else el.click(); await W(d); };
  const type=async (inp,val)=>{ if(opt.onType) await opt.onType(inp,String(val)); else { inp.value=String(val); inp.dispatchEvent(new Event('input',{bubbles:true})); } await W(d); };
  const n=+((card.querySelector('h3').textContent.match(/Етап\s*(\d+)/)||[])[1]); const st=window.L.mission.stages[n-1];
  const btnTxt=re=>[...card.querySelectorAll('button')].find(b=>vis(b)&&re.test(b.textContent)&&!b.disabled);
  if(st.type==='sort'){ for(const it of st.items){ const ch=[...card.querySelectorAll('.chips .chip')].find(x=>norm(x.textContent)===norm(it[0])); await click(ch); await click(card.querySelectorAll('.bin')[it[1]]); } const b=btnTxt(/Перевірити/); if(b) await click(b); }
  else if(st.type==='config'){ const rows=card.querySelectorAll('.cfg-row'); for(let i=0;i<st.fields.length;i++){ const f=st.fields[i], r=rows[i]; const s=r.querySelector('select'), inp=r.querySelector('input');
      if(s){ if(opt.onSelect) await opt.onSelect(s,String(f.a)); else { s.value=String(f.a); s.dispatchEvent(new Event('change',{bubbles:true})); } await W(d); }
      else if(inp){ const v=f.a!=null?(Array.isArray(f.a)?f.a[0]:f.a):reAns(f.re); await type(inp,v); } }
    await click(btnTxt(new RegExp(st.button||'Перевірити'))); }
  else if(st.type==='toggle'){ const sws=card.querySelectorAll('.sw'); for(let i=0;i<st.rows.length;i++) if(st.rows[i].need) await click(sws[i]); await click(btnTxt(new RegExp(st.button||'Перевірити'))); }
  else if(st.type==='order'){ for(const it of st.items){ const ch=[...card.querySelectorAll('.chips .chip')].find(x=>norm(x.textContent)===norm(it)); await click(ch); } await click(btnTxt(/Перевірити порядок/)); }
  else if(st.type==='safe'){ const code=String(st.qs?st.qs[0].a[0]:atob(st.code)); for(const ch of code) await click(card.querySelector('.sf-k[aria-label="'+ch+'"]')); await click(card.querySelector('.sf-k.go')); await W(d*4); }
  else if(st.type==='input'||st.type==='choose'){ const list=st.type==='input'?st.qs:st.cases;
    for(let guard=0;guard<list.length+3;guard++){ const qe=[...card.querySelectorAll('.q')].find(vis); if(!qe) break; const qt=norm(qe.textContent);
      const it=list.find(x=>norm(x.q)===qt); if(!it) break;
      if(st.type==='input'){ const inp=[...card.querySelectorAll('input')].find(vis); const v=it.a?it.a[0]:reAns(it.re); await type(inp,v); await click([...card.querySelectorAll('button')].find(b=>vis(b)&&/Перевірити/.test(b.textContent))); }
      else { const o=[...card.querySelectorAll('.opt')].filter(vis).find(x=>norm(x.textContent)===norm(it.o[it.a])); await click(o); }
      for(let t=0;t<40;t++){ await W(100); const q2=[...card.querySelectorAll('.q')].find(vis); if(!q2||norm(q2.textContent)!==qt) break; } } }
  else return 'stage?'+st.type;
  card.dataset.qaDone=1; return st.type; }
window.__qa.curStage=curStage; window.__qa.solveStage=solveStage;
})();
