/* CodeMirror для полів Python (textarea.pyed у уроках, textarea#code.ed у Python-лабораторії).
   Textarea лишається джерелом правди для коду уроку: читання й запис .value, події input, focus()
   переходять до редактора, тож логіка запуску й перевірки уроку не змінюється. */
(function(){
"use strict";
if(window.__cmPy)return;window.__cmPy=1;
var SEL="textarea.pyed,textarea#code.ed";
var C=null,loading=null;
function lib(){if(C)return Promise.resolve(C);if(loading)return loading;
 loading=new Promise(function(res,rej){var s=document.createElement("script");s.src="/site/vendor/codemirror.bundle.js";s.onload=function(){C=window.CM;res(C)};s.onerror=rej;document.head.appendChild(s)});return loading}

/* Українські підказки (без сервера). Лише те, що справді часто ламає код учня. */
var KW=/^(if|elif|else|for|while|def|class|try|except|finally|with)\b/;
var LAT={"а":"a","е":"e","і":"i","о":"o","р":"p","с":"c","х":"x","у":"y","т":"t","к":"k","м":"m","н":"h","в":"b"};
function strip(t){return t.replace(/(["'])(?:\\.|(?!\1).)*\1/g,function(m){return" ".repeat(m.length)})}
function check(doc){var out=[],lines=doc.split("\n"),pos=0,open=[],tq=false;
 lines.forEach(function(L,ix){var s=pos;pos+=L.length+1;
  if((L.match(/"""|'''/g)||[]).length%2){tq=!tq;return}if(tq)return;
  var t=strip(L.replace(/#.*$/,"")),tr=t.trim(),ind=L.match(/^ */)[0].length;
  var re=/[A-Za-z_]*[а-яіїєґА-ЯІЇЄҐ][A-Za-zа-яіїєґА-ЯІЇЄҐ_0-9]*/g,m;
  while((m=re.exec(t))){var w=m[0];if(/[A-Za-z]/.test(w)){var fix=w.split("").map(function(ch){return LAT[ch.toLowerCase()]||ch}).join("");
   out.push({from:s+m.index,to:s+m.index+w.length,severity:"error",message:"У слові «"+w+"» змішано українські й латинські літери, тож Python бачить зовсім інше слово. Набери все латиницею: "+fix+"."})}}
  var ap=L.replace(/#.*$/,"").match(/^(\s*)([A-Za-z_а-яіїєґА-ЯІЇЄҐ]+['’][а-яіїєґА-ЯІЇЄҐ][A-Za-z_а-яіїєґА-ЯІЇЄҐ0-9]*)\s*([+\-*\/]?=)(?!=)/);
  if(ap)out.push({from:s+ap[1].length,to:s+ap[1].length+ap[2].length,severity:"error",message:"Апостроф не можна ставити в назві змінної: Python думає, що тут починається текст. Пиши, наприклад, імя або name."});
  if(!open.length&&KW.test(tr)&&!/:\s*$/.test(tr)&&!/[(\[{,\\]\s*$/.test(tr))out.push({from:s+ind,to:s+L.length,severity:"error",message:"Після «"+tr.split(/[\s(:]/)[0]+"» потрібна двокрапка «:» у кінці рядка."});
  if(/^print\s+["'\w]/.test(L.trim()))out.push({from:s+ind,to:s+L.length,severity:"error",message:"print — це функція: дужки обов'язкові, наприклад print(\"Привіт\")."});
  var pl=ix>0?strip(lines[ix-1].replace(/#.*$/,"")).trim():"";
  if(!open.length&&ix>0&&(/:\s*$/.test(pl)||KW.test(pl)&&!/[(\[{,]\s*$/.test(pl))&&tr&&ind<=lines[ix-1].match(/^ */)[0].length)
   out.push({from:s,to:s+L.length,severity:"error",message:"Після рядка з двокрапкою тіло пишуть з відступом: 4 пробіли на початку рядка."});
  if(/^(if|elif|while)\b/.test(tr)&&/(^|[^=!<>])=([^=]|$)/.test(tr.replace(/:\s*$/,"")))out.push({from:s+ind,to:s+L.length,severity:"warning",message:"Для порівняння пишуть «==». Один знак «=» — це присвоєння."});
  for(var k=0;k<t.length;k++){var ch=t[k];if("([{".indexOf(ch)>=0)open.push(s+k);else if(")]}".indexOf(ch)>=0){if(open.length)open.pop();else out.push({from:s+k,to:s+k+1,severity:"error",message:"Зайва закрита дужка: для неї немає пари."})}}
 });
 open.forEach(function(o){out.push({from:o,to:o+1,severity:"error",message:"Дужку відкрито, але не закрито. Додай закривну дужку."})});
 return out}

var css=document.createElement("style");css.textContent=
 ".cmw{border:1px solid var(--line);border-radius:var(--r-md,12px);overflow:hidden;background:var(--surface-2)}"+
 ".cmw:focus-within{outline:3px solid var(--accent);outline-offset:2px}"+
 ".cmw .cm-editor{font-size:16px;background:var(--surface-2);color:var(--ink)}.cmw .cm-editor.cm-focused{outline:none}"+
 ".cmw .cm-scroller{font-family:var(--f-mono,ui-monospace,monospace);line-height:1.6}"+
 ".cmw .cm-gutters{background:var(--surface-2);color:var(--muted);border-right:1px solid var(--line)}"+
 ".cmw .cm-activeLine{background:color-mix(in srgb,var(--accent) 8%,transparent)}.cmw .cm-activeLineGutter{background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--ink)}"+
 ".cmw .cm-cursor{border-left:2px solid var(--accent)}"+
 ".cmw .cm-selectionBackground,.cmw .cm-focused .cm-selectionBackground{background:color-mix(in srgb,var(--accent) 25%,transparent)!important}"+
 ".cm-tooltip{background:var(--surface)!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-radius:10px;font:600 15px/1.4 var(--f-body,system-ui)}"+
 ".cm-diagnostic{padding:8px 10px!important;border-left-width:5px!important}.cm-diagnostic-error{border-left-color:var(--bad)!important}.cm-diagnostic-warning{border-left-color:var(--warn)!important}"+
 ".cm-tooltip-autocomplete ul li[aria-selected]{background:var(--accent)!important;color:#fff!important}"+
 ".cm-lintRange-error{background-image:none!important;text-decoration:underline wavy var(--bad);text-underline-offset:3px}"+
 ".cm-lintRange-warning{background-image:none!important;text-decoration:underline wavy var(--warn);text-underline-offset:3px}"+
 ".cmk{color:#6741d9;font-weight:700}.cms{color:#276b2b}.cmn{color:#b45309}.cmc{color:#5b6578;font-style:italic}.cmf{color:#2f5bea}"+
 ":root[data-theme=dark] .cmk{color:#b197fc}:root[data-theme=dark] .cms{color:#7fd283}:root[data-theme=dark] .cmn{color:#f2b46b}:root[data-theme=dark] .cmc{color:#9aa4b6}:root[data-theme=dark] .cmf{color:#7d9bff}"+
 "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .cmk{color:#b197fc}:root:not([data-theme=light]) .cms{color:#7fd283}:root:not([data-theme=light]) .cmn{color:#f2b46b}:root:not([data-theme=light]) .cmc{color:#9aa4b6}:root:not([data-theme=light]) .cmf{color:#7d9bff}}"+
 ".cm-hint{font-size:14px;color:var(--muted);margin:6px 0 0}";
document.head.appendChild(css);

var proto=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value");
function upgrade(ta){if(ta.dataset.cm)return;ta.dataset.cm="1";
 lib().then(function(C){if(!ta.isConnected)return;
  var hl=C.HighlightStyle.define([{tag:C.t.keyword,class:"cmk"},{tag:C.t.string,class:"cms"},{tag:[C.t.number,C.t.bool],class:"cmn"},{tag:C.t.comment,class:"cmc"},{tag:[C.t.function(C.t.variableName),C.t.standard(C.t.variableName)],class:"cmf"}]);
  var wrap=document.createElement("div");wrap.className="cmw";
  var rows=+ta.getAttribute("rows")||8,quiet=false;
  var view=new C.EditorView({parent:wrap,doc:proto.get.call(ta),extensions:[C.basicSetup,C.python(),C.syntaxHighlighting(hl),C.lintGutter(),
   C.linter(function(v){return check(v.state.doc.toString())},{delay:400}),
   C.EditorView.theme({".cm-content,.cm-gutter":{minHeight:(rows*1.6)+"em"}}),
   C.EditorView.contentAttributes.of({"aria-label":ta.getAttribute("aria-label")||"Код Python",autocapitalize:"off",autocorrect:"off",spellcheck:"false"}),
   C.EditorView.domEventHandlers({focus:function(){ta.dispatchEvent(new FocusEvent("focus"))},keydown:function(e){if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){ta.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",ctrlKey:e.ctrlKey,metaKey:e.metaKey,bubbles:true}));return true}}}),
   C.EditorView.updateListener.of(function(u){if(u.docChanged&&!quiet){proto.set.call(ta,u.state.doc.toString());ta.dispatchEvent(new Event("input",{bubbles:true}))}})]});
  Object.defineProperty(ta,"value",{configurable:true,get:function(){return view.state.doc.toString()},
   set:function(v){v=v==null?"":String(v);proto.set.call(ta,v);if(v!==view.state.doc.toString()){quiet=true;view.dispatch({changes:{from:0,to:view.state.doc.length,insert:v}});quiet=false}}});
  ta.focus=function(){view.focus()};
  ta.style.display="none";ta.setAttribute("aria-hidden","true");ta.tabIndex=-1;
  ta.parentNode.insertBefore(wrap,ta.nextSibling);
  var h=document.createElement("p");h.className="cm-hint";h.textContent="Ctrl+Пробіл — підказка команд. Наведи чи натисни на підкреслене — пояснення помилки.";
  wrap.parentNode.insertBefore(h,wrap.nextSibling);
  ta.__cm=view;
 }).catch(function(){ta.dataset.cm=""})}
function scan(root){(root.querySelectorAll?root:document).querySelectorAll(SEL).forEach(upgrade);if(root.matches&&root.matches(SEL))upgrade(root)}
scan(document);
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n)})})}).observe(document.body,{childList:true,subtree:true});
window.__cmCheck=check;
})();
