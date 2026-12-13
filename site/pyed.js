/* pyed.js — редактор Python для уроків urokinfo.
   Підміняє звичайне <textarea> редактором CodeMirror 6: підсвітка, підказки команд
   і пояснення помилок українською ще до запуску.
   Використання: PyEd.attach(textarea, {onChange, words}).
   textarea лишається в сторінці (прихована) і завжди має той самий текст,
   тож старий код уроку, що читає textarea.value, працює без змін.
   Якщо бібліотека не завантажилась (немає мережі), лишається звичайне поле.
   Бібліотека: /site/vendor/codemirror/cm.js (збірка: bash tools/build_vendor.sh). */
(function(){
"use strict";
const SRC="/site/vendor/codemirror/cm.js";
let loading=null;
function load(){
 if(window.CM)return Promise.resolve(window.CM);
 return loading||(loading=new Promise((res,rej)=>{const s=document.createElement("script");s.src=SRC;s.async=true;
  s.onload=()=>window.CM?res(window.CM):rej(new Error("CM"));s.onerror=()=>{loading=null;rej(new Error("CM"))};document.head.append(s)}));
}
const CSS=`.pyed{border:2px solid var(--cls,var(--accent,#2f5bea));border-radius:12px;overflow:hidden;background:#11141b}
.pyed:focus-within{box-shadow:0 0 0 3px color-mix(in srgb,var(--cls,#2f5bea) 35%,transparent)}
.pyed-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
.pyed-bar button{border:2px solid var(--line,#dfe4ee);background:var(--surface,#fff);color:var(--ink,#18202f);border-radius:10px;padding:6px 12px;font:800 14px var(--fb,system-ui);cursor:pointer;min-height:40px}
.pyed-bar .pyed-st{font:600 13px var(--fb,system-ui);color:var(--muted,#5b6578)}
.pyed-errs{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}
.pyed-errs li{display:flex;gap:10px;align-items:flex-start;background:var(--bad-bg,#fbe7e5);color:var(--ink,#18202f);border-left:5px solid var(--bad,#b3261e);border-radius:10px;padding:7px 10px;font:700 15px/1.35 var(--fb,system-ui);cursor:pointer}
.pyed-errs li.w{background:color-mix(in srgb,var(--warn,#b45309) 14%,var(--surface,#fff));border-left-color:var(--warn,#b45309)}
.pyed-errs .ln{font:700 12px var(--fm,monospace);background:var(--surface,#fff);color:var(--ink,#18202f);border:1px solid var(--line,#dfe4ee);border-radius:6px;padding:2px 6px;flex:none;margin-top:1px;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.pyed *{transition:none!important}}`;
function css(){if(document.getElementById("pyed-css"))return;const s=document.createElement("style");s.id="pyed-css";s.textContent=CSS;document.head.append(s)}

/* ---------- пояснення помилок (працює і без CodeMirror) ---------- */
const CYR=/[а-щьюяґєіїА-ЩЬЮЯҐЄІЇ]/;
const BLOCK=/^\s*(if|elif|else|for|while|def|class|try|except|finally|with)\b/;
const LOOK={"а":"a","е":"e","і":"i","о":"o","р":"p","с":"c","х":"x","у":"y","к":"k","т":"t","н":"h","м":"m","в":"b","А":"A","Е":"E","І":"I","О":"O","Р":"P","С":"C","Т":"T","Н":"H","К":"K","М":"M","В":"B","Х":"X"};
const toLat=w=>w.replace(/./g,c=>LOOK[c]||c);
// Прибирає рядки в лапках (замінює пробілами). Апостроф між українськими літерами — не лапка, а помилка в назві.
function scan(code){
 let out="",q=null,aps=[],open=-1;
 for(let k=0;k<code.length;k++){const ch=code[k];
  if(q){out+=" ";if(ch==="\\"){out+=" ";k++;continue}if(ch===q){q=null}continue}
  if(ch==="#"){out+=" ".repeat(code.length-k);break}
  if((ch==="'"||ch==="’")&&CYR.test(code[k-1]||"")&&CYR.test(code[k+1]||"")){aps.push(k);out+=ch;continue}
  if(ch==='"'||ch==="'"){q=ch;open=k;out+=" ";continue}
  out+=ch}
 return{s:out,aps,open:q?open:-1};
}
function check(text){
 const out=[],lines=text.split("\n");let base=0;const starts=[];
 lines.forEach(l=>{starts.push(base);base+=l.length+1});
 const add=(i,a,b,sev,msg)=>out.push({line:i+1,from:starts[i]+a,to:starts[i]+Math.max(b,a+1),severity:sev,message:msg});
 const ind=s=>s.match(/^\s*/)[0].length;
 lines.forEach((ln,i)=>{
  const sc=scan(ln),code=sc.s,trim=code.trim();if(!trim)return;
  if(sc.aps.length){const k=sc.aps[0];add(i,k-1,k+2,"error","Апостроф не можна ставити в назві змінної. Пиши, наприклад, імя або name.")}
  const ty=code.search(/[«»“”„’]/);if(ty>=0)add(i,ty,ty+1,"error","Це «друкарські» лапки. Python розуміє лише прямі: \" або '.");
  const mix=(code.match(/[\p{L}\p{N}_]+/gu)||[]).find(w=>/[a-zA-Z]/.test(w)&&CYR.test(w));
  if(mix){const k=code.indexOf(mix),lat=toLat(mix);
   if(KW.has(lat)||FN.has(lat)||BLOCK.test(lat))add(i,k,k+mix.length,"error","«"+mix+"» схоже на "+lat+", але в слові є українські літери. Перемкни розкладку й надрукуй "+lat+" ще раз.");
   else add(i,k,k+mix.length,"warning","У слові «"+mix+"» змішано українські й англійські літери. Якщо це не навмисно, перемкни розкладку.")}
  const codeL=code.replace(/[\p{L}\p{N}_]+/gu,w=>/[a-zA-Z]/.test(w)&&CYR.test(w)?toLat(w):w);
  const cap=code.match(/\b(Print|Input|If|Else|Elif|For|While|Def|Return|Int|Range|PRINT)\b/);
  if(cap){const k=code.indexOf(cap[0]);add(i,k,k+cap[0].length,"error","Python розрізняє великі й малі літери: пиши "+cap[0].toLowerCase()+".")}
  if(BLOCK.test(codeL)&&!trim.endsWith(":"))add(i,ln.replace(/\s+$/,"").length-1,ln.replace(/\s+$/,"").length,"error","Після «"+codeL.match(BLOCK)[1]+"» рядок має закінчуватися двокрапкою :");
  if(/^\s*(if|elif|while)\b/.test(code)){const m=code.search(/[^=!<>]=[^=]/);if(m>=0&&!/\blambda\b/.test(code))add(i,m+1,m+2,"error","Щоб порівняти, пиши два знаки: == . Один знак = кладе значення в змінну.")}
  if(/^\s*print\s+[^\s(=]/.test(ln))add(i,ind(ln),ln.length,"error","У Python 3 print потрібні дужки: print(\"…\")");
  if(sc.open>=0)add(i,sc.open,ln.length,"error","Лапки відкрито, але не закрито.");
  else{let bal=0,last=-1;for(let k=0;k<code.length;k++){const c=code[k];if(c==="("||c==="["){bal++}else if(c===")"||c==="]"){bal--;last=k;if(bal<0)break}}
   if(bal>0)add(i,ln.length-1,ln.length,"error","Не вистачає закривної дужки.");
   else if(bal<0)add(i,last,last+1,"error","Зайва закривна дужка — для неї немає пари.")}
  if(trim.endsWith(":")){let j=i+1;while(j<lines.length&&!scan(lines[j]).s.trim())j++;
   if(j<lines.length&&ind(lines[j])<=ind(ln))add(j,ind(lines[j]),lines[j].length,"error","Цей рядок має бути всередині блоку: додай відступ 4 пробіли.");
   if(j>=lines.length)add(i,ln.length-1,ln.length,"warning","Після двокрапки має бути хоча б один рядок з відступом.")}
  const asg=code.match(/^\s*([\p{L}_][\p{L}\p{N}_]*)\s*=\s*input\(/u);
  if(asg){const v=asg[1].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),re=new RegExp("(^|[^\\p{L}\\p{N}_])"+v+"\\s*(>=|<=|>|<|\\+\\s*\\d|-\\s*\\d)\\s*","u");
   if(lines.slice(i+1).some(x=>re.test(scan(x).s)))add(i,ind(ln),ln.length,"warning","«"+asg[1]+"» — це текст. Щоб рахувати чи порівнювати з числом, загорни: int(input(…)).")}
 });
 return out.sort((a,b)=>a.from-b.from);
}

/* ---------- підказки команд ---------- */
const BASE=[["print","вивести на екран"],["input","запитати в користувача"],["int","ціле число"],["float","дробове число"],["str","перетворити на текст"],["len","довжина"],["range","діапазон чисел"],["if","якщо"],["elif","інакше якщо"],["else","інакше"],["for","для кожного"],["while","поки"],["def","створити функцію"],["return","повернути"],["and","і"],["or","або"],["not","не"],["in","в, серед"],["True","правда"],["False","неправда"],["import","підключити модуль"],["round","округлити"],["abs","модуль числа"],["max","найбільше"],["min","найменше"],["sum","сума"],["append","додати в список"],["break","вийти з циклу"]];
const KW=new Set(["if","elif","else","for","while","def","return","and","or","not","in","True","False","import","break"]);
const FN=new Set(["print","input","int","float","str","len","range","round","abs","max","min","sum"]);

const live=new WeakMap();
async function attach(ta,opt){
 opt=opt||{};if(!ta||live.has(ta))return live.get(ta)||null;
 let CM;try{CM=await load()}catch(e){return null}
 if(!ta.isConnected)return null;css();
 const {EditorView,keymap,lineNumbers,highlightActiveLine,highlightActiveLineGutter,drawSelection,EditorState,defaultKeymap,history,historyKeymap,indentWithTab,StreamLanguage,syntaxHighlighting,HighlightStyle,indentUnit,bracketMatching,indentOnInput,autocompletion,closeBrackets,closeBracketsKeymap,completionKeymap,linter,lintGutter,t,mkPython}=CM;
 // Свій режим Python: апостроф між українськими літерами лишається частиною назви,
 // тож підсвітка не «ламається» до кінця файлу (лінтер усе одно позначить його як помилку).
 const py=StreamLanguage.define(mkPython({name:"python",
  identifiers:/^[_A-Za-z¡-￿](?:[_A-Za-z0-9¡-￿]|'(?=[Ѐ-ӿ]))*/,
  builtins:["print","input","int","float","str","len","range","round","abs","max","min","sum","list","dict","set","bool","type","enumerate","sorted","reversed","zip","map","filter","isinstance"]}));
 const hs=HighlightStyle.define([
  {tag:t.keyword,color:"#c3a6ff",fontWeight:"700"},{tag:[t.string,t.special(t.string)],color:"#8fdf93"},{tag:[t.number,t.bool,t.null],color:"#f7bd74"},
  {tag:[t.standard(t.variableName),t.function(t.variableName),t.definition(t.variableName)],color:"#6cc4ff",fontWeight:"700"},
  {tag:t.comment,color:"#9aa4b6",fontStyle:"italic"},{tag:[t.operator,t.punctuation],color:"#e8ecf4"},{tag:t.variableName,color:"#e8ecf4"},{tag:t.invalid,color:"#ff8a80"}]);
 const theme=EditorView.theme({
  "&":{backgroundColor:"#11141b",color:"#e8ecf4",fontSize:"15px"},
  ".cm-content":{fontFamily:"var(--fm,ui-monospace,monospace)",fontVariantLigatures:"none",padding:"10px 0",caretColor:"#ffd166",minHeight:"200px"},
  ".cm-scroller":{lineHeight:"1.5"},
  ".cm-gutters":{backgroundColor:"#1a1f2a",color:"#7d879a",border:"none"},
  ".cm-activeLine":{backgroundColor:"#ffffff0d"},".cm-activeLineGutter":{backgroundColor:"transparent",color:"#e8ecf4"},
  "&.cm-focused .cm-cursor":{borderLeftColor:"#ffd166",borderLeftWidth:"2px"},
  "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection":{backgroundColor:"#7d9bff55!important"},
  ".cm-matchingBracket":{backgroundColor:"#7d9bff44",outline:"1px solid #7d9bff"},
  ".cm-tooltip":{backgroundColor:"#1a1f2a",color:"#e8ecf4",border:"1px solid #2b3242",borderRadius:"10px",fontFamily:"var(--fb,system-ui)",boxShadow:"0 8px 24px #0006"},
  ".cm-tooltip-autocomplete ul li":{padding:"6px 10px!important",fontSize:"15px"},
  ".cm-tooltip-autocomplete ul li[aria-selected]":{backgroundColor:"#2f5bea",color:"#fff"},
  ".cm-completionDetail":{color:"inherit",opacity:.85,fontStyle:"normal",marginLeft:"10px"},
  ".cm-diagnostic":{fontFamily:"var(--fb,system-ui)",fontWeight:"700",fontSize:"15px",padding:"6px 10px"},
  ".cm-diagnostic-error":{borderLeftColor:"#ff8a80"},".cm-diagnostic-warning":{borderLeftColor:"#f2b46b"},
  ".cm-lintRange-error":{backgroundImage:"none",textDecoration:"underline wavy #ff8a80",textUnderlineOffset:"4px"},
  ".cm-lintRange-warning":{backgroundImage:"none",textDecoration:"underline wavy #f2b46b",textUnderlineOffset:"4px"}},{dark:true});
 const words=BASE.concat(opt.words||[]);
 function complete(ctx){const w=ctx.matchBefore(/[\p{L}_][\p{L}\p{N}_]*/u);if(!w||(w.from===w.to&&!ctx.explicit))return null;
  return{from:w.from,options:words.map(([l,d,a])=>({label:l,detail:d,type:KW.has(l)?"keyword":"function",apply:a||(FN.has(l)?l+"()":l)})),validFor:/^[\p{L}\p{N}_]*$/u}}
 const wrap=document.createElement("div");wrap.className="pyed";
 const bar=document.createElement("div");bar.className="pyed-bar";
 bar.innerHTML='<button type="button" data-k="tab" aria-label="Додати відступ 4 пробіли">⇥ Відступ</button><button type="button" data-k="undo" aria-label="Скасувати останню зміну">↶ Назад</button><span class="pyed-st" aria-live="polite"></span>';
 const ul=document.createElement("ul");ul.className="pyed-errs";ul.setAttribute("aria-live","polite");
 ta.after(wrap,bar,ul);ta.style.display="none";
 let timer=0;
 function list(view){const d=check(view.state.doc.toString()).slice(0,4);ul.innerHTML="";
  d.forEach(x=>{const li=document.createElement("li");if(x.severity==="warning")li.className="w";
   li.innerHTML='<span class="ln">ряд '+x.line+'</span>';li.append(document.createTextNode(x.message));
   li.onclick=()=>{view.dispatch({selection:{anchor:Math.min(x.from,view.state.doc.length)},scrollIntoView:true});view.focus()};ul.append(li)});
  bar.querySelector(".pyed-st").textContent=d.length?"":"✓ помилок не видно";}
 const view=new EditorView({parent:wrap,doc:ta.value,extensions:[
  lineNumbers(),highlightActiveLine(),highlightActiveLineGutter(),EditorView.lineWrapping,drawSelection(),history(),bracketMatching(),closeBrackets(),indentOnInput(),indentUnit.of("    "),EditorState.tabSize.of(4),
  keymap.of([indentWithTab,...closeBracketsKeymap,...defaultKeymap,...historyKeymap,...completionKeymap]),
  py,py.data.of({autocomplete:complete}),autocompletion({override:[complete],icons:false}),
  syntaxHighlighting(hs),theme,linter(v=>check(v.state.doc.toString()).map(x=>({from:Math.min(x.from,v.state.doc.length),to:Math.min(x.to,v.state.doc.length),severity:x.severity,message:x.message})),{delay:600}),lintGutter(),
  EditorView.contentAttributes.of({"aria-label":ta.getAttribute("aria-label")||"Код Python",autocapitalize:"off",autocorrect:"off",spellcheck:"false"}),
  EditorView.updateListener.of(u=>{if(!u.docChanged)return;ta.value=u.state.doc.toString();if(opt.onChange)opt.onChange(ta.value);clearTimeout(timer);timer=setTimeout(()=>list(u.view),700)})]});
 bar.onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.k==="tab")view.dispatch(view.state.replaceSelection("    "));
  if(b.dataset.k==="undo"){const cmd=historyKeymap.find(k=>k.key==="Mod-z");if(cmd)cmd.run(view)}
  view.focus()};
 list(view);
 const api={view,wrap,set(v){view.dispatch({changes:{from:0,to:view.state.doc.length,insert:v}})},focus(){view.focus()}};
 live.set(ta,api);return api;
}
window.PyEd={attach,check,load};
})();
