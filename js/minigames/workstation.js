// GridWorks (spreadsheet + formula engine) and Scribe (typing) in the work computer window.
/* ---- tiny formula engine ---- */
function cellVal(k,ref,seen){const raw=String(k.cells[ref]??'').trim();if(raw==='')return 0;
  if(raw[0]!=='='){const n=raw.replace(/[$,]/g,'');return isNaN(+n)?raw:+n}
  if(seen.has(ref))return NaN;seen.add(ref);let v;try{v=formula(raw.slice(1),k,seen)}catch(e){v=NaN}seen.delete(ref);return v}
function formula(src,k,seen){const toks=src.toUpperCase().match(/[A-Z]+\(|[A-Z]\d+:[A-Z]\d+|[A-Z]\d+|\d*\.?\d+|[-+*/(),]/g)||[];let i=0;
  const peek=()=>toks[i],eat=t=>{if(toks[i]!==t)throw 0;i++},num=v=>typeof v=='number'?v:(isNaN(+v)?0:+v);
  const range=r=>{const [a,b]=r.split(':'),c1=a.charCodeAt(0),c2=b.charCodeAt(0),r1=+a.slice(1),r2=+b.slice(1),out=[];
    for(let c=Math.min(c1,c2);c<=Math.max(c1,c2);c++)for(let r=Math.min(r1,r2);r<=Math.max(r1,r2);r++){const ref=String.fromCharCode(c)+r;if(String(k.cells[ref]??'').trim()==='')continue;const v=cellVal(k,ref,seen);if(typeof v=='number')out.push(v)}return out};
  const F={SUM:a=>a.reduce((x,y)=>x+y,0),AVERAGE:a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN,MIN:a=>Math.min(...a),MAX:a=>Math.max(...a),COUNT:a=>a.length,ROUND:a=>{const f=10**(a[1]||0);return Math.round(a[0]*f)/f}};
  const expr=()=>{let v=term();while(peek()=='+'||peek()=='-'){const o=toks[i++],w=term();v=o=='+'?v+w:v-w}return v};
  const term=()=>{let v=fac();while(peek()=='*'||peek()=='/'){const o=toks[i++],w=fac();v=o=='*'?v*w:v/w}return v};
  const fac=()=>{const t=toks[i++];if(t===undefined)throw 0;
    if(t=='-')return -fac();if(t=='+')return fac();if(t=='('){const v=expr();eat(')');return v}
    if(/^[A-Z]+\($/.test(t)){const fn=F[t.slice(0,-1)];if(!fn)throw 0;const args=[];
      if(peek()!=')')do{if((peek()||'').includes(':'))args.push(...range(toks[i++]));else args.push(expr())}while(peek()==','&&++i);
      eat(')');return fn(args)}
    if(/^[A-Z]\d+$/.test(t))return num(cellVal(k,t,seen));
    if(/^\d*\.?\d+$/.test(t))return +t;throw 0};
  const v=expr();if(i<toks.length)throw 0;return v}
const fmtV=v=>typeof v=='number'?(isFinite(v)?String(Number.isInteger(v)?v:+v.toFixed(2)):'#ERR'):String(v);

/* ---- workstation ---- */
const inboxList=()=>day.tasks.filter(k=>k.digital&&k.arrived);
function openWS(){mode='work';pop.hidden=false;popin.className='desk';
  popin.innerHTML=`<div class="wbar"><b>Gridline Corp</b><span>${esc(S.name)} · ${career()[S.job.lvl].t}</span><div class="wclock"><span>${fmtTime(S.min)}</span></div><button class="btn" id="wauto">Autopilot the inbox</button><button class="btn primary" id="wclose">Back to the office</button></div><div class="wmain"><aside class="inbox" id="inbox"></aside><div id="app"></div></div>`;
  app=$('app');inbox=$('inbox');
  inbox.onclick=e=>{const b=e.target.closest('.task');if(b)openTask(day.tasks[+b.dataset.i])};
  $('wauto').onclick=()=>{const mv=moodVal();inboxList().forEach(k=>{if(k.done)return;if(k.kind=='print'){if(!k.printed){k.printed=1;day.printout=1}return}k.done=1;k.auto=1;k.score=Math.min(.85,.35+mv/200);S.min+=10;applyDecay(10)});renderInbox();inboxZero()};
  $('wclose').onclick=closeWS;nextTask()}
function closeWS(){pop.hidden=true;mode='play';cur=null;enqueue(oacts.desk(false))}
function afterTask(){S.min+=15;applyDecay(15);S.need.fun=clamp(S.need.fun-2)}
function renderInbox(){const up=day.tasks.filter(k=>!k.arrived).length,m=day.tasks.find(k=>k.kind=='meeting');
  inbox.innerHTML=`<p class="sub">Inbox · ${fmtTime(S.min)}</p>`+day.tasks.map((k,i)=>!k.digital||!k.arrived?'':`<button class="task" data-i="${i}" aria-current="${k===cur}"><span class="ic ${k.app=='g'?'g':'s'}">${k.app=='g'?'G':k.app=='p'?'P':'S'}</span><span>${esc(k.title)}<small>${k.missed?'Missed':k.done?(k.auto?'Autopilot':k.helped?'Helped by '+esc(k.helped):'Sent')+' · '+Math.round(k.score*100)+'%':k.printed?'At the copier':'Due '+fmtTime(k.due)}</small></span></button>`).join('')+
  (m&&m.arrived&&!m.done?'<p class="note">Standup at 10:30 in the conference room. Go in person.</p>':'')+(up?`<p class="sub">${up} more task${up>1?'s':''} will show up later today.</p>`:'')}
function inboxZero(){app.innerHTML=`<div class="win"><div class="wt s"><span>Inbox</span><span>${fmtTime(S.min)}</span></div><div class="summary"><h3>All caught up.</h3><p>Nothing else needs doing right now. Get a coffee, say hi to someone, or do some busywork so the boss sees you working.</p><button class="btn primary" id="zclose">Back to the office</button></div></div>`;$('zclose').onclick=closeWS}
function nextTask(){const k=inboxList().find(k=>!k.done&&!k.printed);if(k)openTask(k);else{cur=null;renderInbox();inboxZero()}}
function openTask(k){cur=k;renderInbox();k.app=='g'?renderSheet(k):k.app=='p'?renderPrint(k):renderMemo(k)}
function renderPrint(k){app.innerHTML=`<div class="win"><div class="wt s"><span>Scribe</span><span>${k.file}</span></div><p class="brief">The boss wants a printed copy of the Q3 report on his desk by ${fmtTime(k.due)}.</p>
  <div class="docprev"><h4>Q3 Report · Gridline Corp</h4>${[96,88,92,70,0,94,82,90,60].map(w=>w?`<i style="width:${w}%"></i>`:'<br>').join('')}</div>
  <div class="wfoot"><span class="sub" id="fb">${k.done?'Delivered.':k.printed?'Sent to the copier. Pick it up in the copy room (left of the lobby), then drop it on the boss’s desk.':''}</span>${k.printed||k.done?'':'<button class="btn primary" id="submit">Print</button>'}</div></div>`;
  const sb=$('submit');if(sb)sb.onclick=()=>{k.printed=1;day.printout=1;renderPrint(k);renderInbox()}}
function renderSheet(k){const cols='ABCDE',rows=10;
  app.innerHTML=`<div class="win"><div class="wt g"><span>GridWorks</span><span>${k.file}</span></div><p class="brief">${k.brief}</p>
  <div class="sheetwrap">${k.papers?`<div class="papers">${k.papers}</div>`:''}<div class="gridbox"><div class="fbar"><b id="fref">B2</b><input id="fx" aria-label="Formula bar" autocomplete="off" spellcheck="false"></div>
  <div class="scroll"><table class="grid"><thead><tr><th></th>${[...cols].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${Array.from({length:rows},(_,r)=>`<tr><th>${r+1}</th>${[...cols].map(c=>{const ref=c+(r+1),cls=k.res?(k.res[ref]===true?'ok':k.res[ref]===false?'bad':''):'';return `<td class="${cls}"><input data-ref="${ref}" class="${k.lock[ref]?'lock':''}${k.targets[ref]!==undefined?' tgt':''}" ${k.lock[ref]||k.done?'readonly':''} autocomplete="off" spellcheck="false" aria-label="Cell ${ref}"></td>`}).join('')}</tr>`).join('')}</tbody></table></div></div></div>
  <div class="wfoot"><span class="sub" id="fb">${k.done?(k.missed?'Missed the deadline.':`Sent: ${Math.round(k.score*100)}% correct.`):'Tip: Enter moves down a row.'}</span>${k.done?'':'<button class="btn primary" id="submit">Send to boss</button>'}</div></div>`;
  const inputs=[...app.querySelectorAll('.grid input')],fx=$('fx');let at=null;
  const show=()=>inputs.forEach(inp=>{if(inp===document.activeElement)return;const ref=inp.dataset.ref,raw=String(k.cells[ref]??'');inp.value=raw.startsWith('=')?fmtV(cellVal(k,ref,new Set())):raw});
  show();
  inputs.forEach((inp,idx)=>{
    inp.addEventListener('focus',()=>{at=inp;$('fref').textContent=inp.dataset.ref;inp.value=k.cells[inp.dataset.ref]??'';fx.value=inp.value;fx.readOnly=inp.readOnly});
    inp.addEventListener('input',()=>{k.cells[inp.dataset.ref]=inp.value;fx.value=inp.value;show()});
    inp.addEventListener('blur',()=>show());
    inp.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();const nx=inputs[idx+5];(nx||inp).focus();if(!nx)inp.blur()}})});
  fx.addEventListener('input',()=>{if(!at||at.readOnly)return;k.cells[at.dataset.ref]=fx.value;at.value=fx.value;show()});
  fx.addEventListener('keydown',e=>{if(e.key=='Enter'&&at){e.preventDefault();at.focus()}});
  const first=inputs.find(i=>!i.readOnly);if(first&&!k.done)first.focus({preventScroll:true});
  const sb=$('submit');if(sb)sb.onclick=()=>{let ok=0,n=0;k.res={};
    for(const ref in k.targets){n++;const v=cellVal(k,ref,new Set()),g=typeof v=='number'&&Math.abs(v-k.targets[ref])<.011;k.res[ref]=g;if(g)ok++}
    k.done=true;k.score=ok/n;afterTask();renderSheet(k);renderInbox();$('fb').textContent=`${ok} of ${n} cells right${ok<n?'. Wrong ones are red.':'. Perfect!'}`;setTimeout(()=>{if(mode=='work'&&cur===k)nextTask()},1600)}}
function renderMemo(k){
  app.innerHTML=`<div class="win"><div class="wt s"><span>Scribe</span><span>${k.file}</span></div><p class="brief">Type it exactly as written, then send it. (No copy and paste: ${esc(S.name)} has to type it.)</p>
  <div class="memo-note">${esc(k.target)}</div><div class="toolbar" role="toolbar" aria-label="Formatting"><button data-f="fontWeight:700" aria-pressed="false"><b>B</b></button><button data-f="fontStyle:italic" aria-pressed="false"><i>I</i></button><button data-f="textDecoration:underline" aria-pressed="false"><u>U</u></button></div>
  <textarea id="doc" spellcheck="false" aria-label="Document" ${k.done?'readonly':''}></textarea><div class="diff" id="diff"></div>
  <div class="wfoot"><span class="sub" id="fb"></span>${k.done?'':'<button class="btn primary" id="submit">Send</button>'}</div></div>`;
  const ta=$('doc'),tg=k.target;ta.value=k.text;
  const score=()=>{let c=0;for(let i=0;i<tg.length;i++)if(k.text[i]===tg[i])c++;return c/Math.max(tg.length,k.text.length)};
  const diff=()=>{let h='';for(let i=0;i<tg.length;i++){const ch=esc(tg[i]);h+=i>=k.text.length?`<span class="r">${ch}</span>`:k.text[i]===tg[i]?`<span class="k">${ch}</span>`:`<span class="x">${ch==' '?'␣':ch}</span>`}$('diff').innerHTML=h;
    $('fb').textContent=k.done?(k.missed?'Missed the deadline.':`Sent: ${Math.round(k.score*100)}% accurate.`):`${Math.min(k.text.length,tg.length)} / ${tg.length} characters · ${Math.round(score()*100)}% accurate`};
  diff();ta.addEventListener('input',()=>{k.text=ta.value;diff()});ta.addEventListener('paste',e=>e.preventDefault());ta.addEventListener('drop',e=>e.preventDefault());
  app.querySelectorAll('.toolbar button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!='true',[p,v]=b.dataset.f.split(':');b.setAttribute('aria-pressed',on);ta.style[p]=on?v:''});
  if(!k.done)ta.focus({preventScroll:true});
  const sb=$('submit');if(sb)sb.onclick=()=>{k.done=true;k.score=score();afterTask();renderMemo(k);renderInbox();setTimeout(()=>{if(mode=='work'&&cur===k)nextTask()},1400)}}
