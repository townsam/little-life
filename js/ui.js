// Click menus, camera panning, speed controls and the side panel needs/queue.
/* ---------- UI ---------- */
const $=id=>document.getElementById(id);
const scr=$('screen'),menu=$('menu'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function toast(m){if(typeof sfx=='function')sfx(/Promoted|Guitar skill|Cooking skill|Encore|Legendary|Kitchen legend/.test(m)?'fanfare':'toast');const t=document.createElement('div');t.className='toast';t.textContent=m;$('toasts').appendChild(t);const all=$('toasts').children;if(all.length>3)all[0].remove();setTimeout(()=>t.remove(),3800)}
function hideMenu(){menu.hidden=true}
function showMenu(x,y,title,items){sfx('blip');
  menu.innerHTML=`<h3>${esc(title)}</h3>`+items.map((it,i)=>`<button role="menuitem" data-i="${i}"${it[2]?' disabled':''}>${esc(it[0])}</button>`).join('');
  menu.hidden=false;const w=menu.offsetWidth,h=menu.offsetHeight;
  menu.style.left=Math.max(4,Math.min(x+8,scr.clientWidth-w-4))+'px';menu.style.top=Math.max(4,Math.min(y+8,scr.clientHeight-h-4))+'px';
  menu.onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;sfx('select');const a=items[b.dataset.i][1]();if(a)enqueue(a);hideMenu()};
  const f=menu.querySelector('button:not([disabled])');if(f)f.focus({preventScroll:true})}
let drag=null,dragged=false;
cv.addEventListener('pointerdown',e=>{if(mode=='dgame'){steer(e);return}drag={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y};dragged=false});
addEventListener('pointermove',e=>{if(!drag)return;const k=320/cv.getBoundingClientRect().width,dx=(e.clientX-drag.x)*k,dy=(e.clientY-drag.y)*k;
  if(!dragged&&Math.hypot(dx,dy)>5){dragged=true;cam.follow=false;hideMenu()}
  if(dragged){cam.x=clampN(drag.cx-dx,0,WW*T-320);cam.y=clampN(drag.cy-dy,0,WH*T-192)}});
addEventListener('pointerup',()=>{drag=null});
function camTarget(){const at=(mode=='out'||mode=='arrive')&&drive.cx!=null?[drive.cx,drive.cy]:guy.pose&&guy.pose.at||[guy.x,guy.y];return[clampN(at[0]-160,0,WW*T-320),clampN(at[1]-104,0,WH*T-192)]}
$('follow').addEventListener('click',()=>{cam.follow=true});
cv.addEventListener('click',e=>{if(dragged){dragged=false;return}if(mode!='play')return;const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*320+cam.x,py=(e.clientY-r.top)/r.height*192+cam.y,tx=px/T|0,ty=py/T|0;
  const at=guy.pose&&guy.pose.at||[guy.x,guy.y];let title,items;
  const o=[...objs].reverse().find(o=>o.menu&&tx>=o.x&&tx<o.x+o.w&&ty>=o.y-(o.tall?1:0)&&ty<o.y+o.h),np=npcAt(px,py);
  if(!(guy.pose&&guy.pose.hide)&&Math.abs(px-at[0])<7&&py<at[1]+2&&py>at[1]-22){title=S.name;items=[['Cancel everything',()=>{cancelAll();return null}],['Just stand here',()=>{cancelAll();return null}]].slice(0,queue.length?1:2)}
  else if(np){title=npcTitle(np);items=npcMenu(np)}
  else if(o){title=o.title?o.title(o):o.n;items=o.menu(o)}
  else if(walkable(tx,ty)){hideMenu();enqueue(acts.walk(tx,ty));mark={x:tx*T+8,y:ty*T+12,l:.6};return}
  else{hideMenu();return}
  const sr=scr.getBoundingClientRect();showMenu(e.clientX-sr.left,e.clientY-sr.top,title,items)});
document.addEventListener('click',e=>{if(e.target!==cv&&!menu.contains(e.target))hideMenu()});
const SPEEDS=[[0,'Pause'],[1,'1×'],[2,'2×'],[4,'4×']];
$('speeds').innerHTML=SPEEDS.map(s=>`<button class="btn" data-s="${s[0]}">${s[1]}</button>`).join('');
function setSpeed(v){if(v)lastSpeed=v;speed=v;$('speeds').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===v))}
$('speeds').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setSpeed(+b.dataset.s)});
document.addEventListener('keydown',e=>{if(mode=='dgame'&&dg){if(['ArrowLeft','a','A'].includes(e.key)){dg.lane=Math.max(0,dg.lane-1);e.preventDefault()}if(['ArrowRight','d','D'].includes(e.key)){dg.lane=Math.min(2,dg.lane+1);e.preventDefault()}return}if(e.target.closest('input,textarea')||mode!='play')return;if(e.key=='Escape')hideMenu();if(e.key==' '){e.preventDefault();setSpeed(speed?0:lastSpeed)}if(e.key>='1'&&e.key<='3')setSpeed([1,2,4][e.key-1]);const pan={ArrowLeft:[-32,0],ArrowRight:[32,0],ArrowUp:[0,-32],ArrowDown:[0,32],a:[-32,0],d:[32,0],w:[0,-32],s:[0,32]}[e.key];if(pan){e.preventDefault();cam.follow=false;cam.x=clampN(cam.x+pan[0],0,WW*T-320);cam.y=clampN(cam.y+pan[1],0,WH*T-192)}if(e.key=='f'||e.key=='c')cam.follow=true});
const icons={};NEEDS.forEach(n=>{const c=document.createElement('canvas');c.width=c.height=7;icon(n.k,0,0,c.getContext('2d'));icons[n.k]=c.toDataURL()});
$('needs').innerHTML=NEEDS.map(n=>`<div class="need"><img src="${icons[n.k]}" alt=""><span>${n.n}</span><div class="bar" id="b-${n.k}"><i style="background:${n.c}"></i></div><b id="v-${n.k}"></b></div>`).join('');
const nm=$('name');nm.value=S.name;nm.addEventListener('input',()=>{S.name=nm.value.trim()||'Leo'});
const fw=$('free');fw.checked=S.free;fw.addEventListener('change',()=>{S.free=fw.checked});
// New game: the button opens a dialog (settings.js) that asks for a name, then calls resetGame().
$('reset').addEventListener('click',e=>{e.stopPropagation();openNewGame()});
function resetGame(name){HOME_OBJS.filter(o=>o.id=='puddle').forEach(removePuddle);S=fresh();S.name=name||'Leo';nm.value=S.name;fw.checked=true;queue=[];guy.pose=null;guy.carry=null;guy.path=[];guy.x=3*T+8;guy.y=3*T+12;guy.dir='down';cam.follow=true;mode='play';drive={phase:null};day=null;npcs=[];pop.hidden=true;setScene('home');toast(`A fresh start for ${S.name}.`)}
$('queue').addEventListener('click',e=>{const b=e.target.closest('button');if(b)cancel(+b.dataset.i)});
let qsig='';
function hud(){
  for(const n of NEEDS){const v=S.need[n.k],b=$('b-'+n.k);b.firstChild.style.width=v+'%';b.classList.toggle('low',v<20);$('v-'+n.k).textContent=Math.round(v)}
  $('clock').textContent=`${DOW[dow()]} ${fmtTime(S.min)}`;$('money').textContent='$'+S.money;
  const mv=moodVal(),md=mv>=80?['Great','#7be08a']:mv>=60?['Good','#c8e36a']:mv>=40?['Okay','#ffd23f']:mv>=20?['Uncomfortable','#ff9a4a']:['Miserable','#ff6b7a'];
  const me=$('mood');me.textContent=md[0];me.style.background=md[1];
  const sig=queue.map(a=>a.label+a.auto).join('|');
  if(sig!==qsig){qsig=sig;$('queue').innerHTML=queue.length?queue.map((a,i)=>`<li><span>${esc(a.label)}${a.auto?' <small>(free will)</small>':''}</span><button data-i="${i}" aria-label="Cancel ${esc(a.label)}">×</button></li>`).join(''):`<li><span>Idle</span></li>`}
  $('info').textContent=`Day ${S.day} · ${S.job?career()[S.job.lvl].t+' (performance '+S.job.perf+'%)':'No job yet'} · Wearing: ${OUT[S.outfit].n} · Groceries: ${S.pantry||0} meals${S.snacks?', '+S.snacks+' snacks':''} · Leftovers: ${S.left} · Veggies: ${S.veg}${S.lunch?' · Lunch packed':''} · ${billText()}${S.skill>=1?' · Guitar skill '+Math.floor(guitarSkill()):''}${S.cskill>=1?' · Cooking skill '+Math.floor(cookSkill()):''}${S.fans?' · '+S.fans+' fans':''}`;$('follow').hidden=cam.follow;renderGoal();moneySfx();renderSide()}

// Keyboard shortcuts window: "?" (or the "? shortcuts" link under the screen) opens it, Esc or ? closes it.
const HELP_KEYS=[['Getting around',[['Click the ground','Walk there'],['Click a thing','See what Leo can do with it'],['Click Leo','Cancel everything he’s doing'],['Drag · <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> · arrows','Look around'],['<kbd>F</kbd>','Follow Leo again']]],
  ['Time',[['<kbd>Space</kbd>','Pause / resume'],['<kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>','Speed 1× · 2× · 4×']]],
  ['Menus',[['<kbd>Esc</kbd>','Close the menu or this window'],['<kbd>?</kbd>','Show these shortcuts']]],
  ['Minigames',[['Commute: <kbd>A</kbd> <kbd>D</kbd> or ← →','Change lanes'],['Gig: <kbd>D</kbd> <kbd>F</kbd> <kbd>J</kbd> <kbd>K</kbd>','Hit the notes as they cross the line'],['Lunch rush: <kbd>1</kbd>–<kbd>9</kbd>','Grab ingredients'],['Lunch rush: <kbd>Q</kbd> <kbd>W</kbd> <kbd>E</kbd> · <kbd>R</kbd>','Grill · fryer'],['Lunch rush: <kbd>Space</kbd>','Serve the plate']]]];
let helpPrevSpeed=null;
function openHelp(){if(mode!='play'||!pop.hidden)return;hideMenu();mode='help';helpPrevSpeed=speed;setSpeed(0);pop.hidden=false;popin.className='desk small';
  popin.innerHTML=`<div class="wbar"><b>Shortcuts</b><span>The game pauses while this is open.</span><button class="btn primary" id="hclose" style="margin-left:auto">Done</button></div><div class="keys">${HELP_KEYS.map(([h,rows])=>`<section><h3>${h}</h3><dl>${rows.map(([k,d])=>`<dt>${k}</dt><dd>${d}</dd>`).join('')}</dl></section>`).join('')}</div>`;
  $('hclose').onclick=closeHelp;$('hclose').focus()}
function closeHelp(){if(mode!='help')return;pop.hidden=true;mode='play';setSpeed(helpPrevSpeed||0);$('helpbtn').focus()}
$('helpbtn').addEventListener('click',e=>{e.stopPropagation();openHelp()});
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;
  if(mode=='help'&&(e.key=='Escape'||e.key=='?')){e.preventDefault();closeHelp();return}
  if(e.key=='?'&&mode=='play'){e.preventDefault();openHelp()}});
