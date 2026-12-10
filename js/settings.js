// Quality of life: a Settings window (sound, volume, hints, 24-hour clock, larger text, calmer visuals,
// pause when the tab is hidden), three save slots with export/import, and a New game dialog that names Leo.

/* ---------- settings ---------- */
const SETTINGS=(()=>{const d={vol:.8,h24:false,big:false,calm:false,autopause:true};try{return Object.assign(d,JSON.parse(localStorage.getItem('ll-settings')||'{}'))}catch(e){return d}})();
const saveSettings=()=>{try{localStorage.setItem('ll-settings',JSON.stringify(SETTINGS))}catch(e){}applySettings()};
// One master volume for everything the game plays. tone() and noise() connect to this instead of the speakers.
let outGain=null;
function outBus(a){if(!outGain||outGain.context!==a){outGain=a.createGain();outGain.connect(a.destination)}outGain.gain.value=SETTINGS.vol;return outGain}
function applySettings(){document.body.classList.toggle('bigtext',SETTINGS.big);document.body.classList.toggle('calm',SETTINGS.calm);if(outGain)outGain.gain.value=SETTINGS.vol}
// Pause while the tab is hidden, and pick up at the same speed when it comes back.
let hiddenSpeed=null;
document.addEventListener('visibilitychange',()=>{if(!SETTINGS.autopause)return;if(document.hidden){if(speed){hiddenSpeed=speed;setSpeed(0)}}else if(hiddenSpeed!=null){setSpeed(hiddenSpeed);hiddenSpeed=null}});
let setPrevSpeed=null;
function openSettings(){if(mode!='play'||!pop.hidden)return;hideMenu();mode='settings';setPrevSpeed=speed;setSpeed(0);pop.hidden=false;renderSettings()}
function closeSettings(){if(mode!='settings')return;pop.hidden=true;mode='play';setSpeed(setPrevSpeed||0)}
const tog=(id,on,label,sub)=>`<div class="setrow"><span>${label}${sub?`<small>${sub}</small>`:''}</span><button class="btn" id="${id}" aria-pressed="${!!on}">${on?'On':'Off'}</button></div>`;
function renderSettings(){popin.className='desk small';
  popin.innerHTML=`<div class="wbar"><b>Settings</b><span>The game pauses while this is open.</span><button class="btn primary" id="setx" style="margin-left:auto">Done</button></div>
  <div class="meet svmeet setlist">
   <h4>Sound</h4>
   ${tog('setsfx',SND.sfx,'Sound effects')}${tog('setmus',SND.music,'Music')}
   <div class="setrow"><label for="setvol">Volume <small id="setvolv">${Math.round(SETTINGS.vol*100)}%</small></label><input type="range" id="setvol" min="0" max="1" step="0.05" value="${SETTINGS.vol}"></div>
   <h4>Play</h4>
   ${tog('sethint',hintsOn,'Hints','The “Next:” banner and the yellow arrow')}
   ${tog('setpause',SETTINGS.autopause,'Pause when the tab is hidden')}
   <h4>Display</h4>
   ${tog('seth24',SETTINGS.h24,'24-hour clock','e.g. 18:30 instead of 6:30 PM')}
   ${tog('setbig',SETTINGS.big,'Larger text','Bigger side panel, menus and messages')}
   ${tog('setcalm',SETTINGS.calm,'Calmer visuals','No flashing lightning or blinking buttons, fewer animations')}
   <p class="sub">Settings apply to every save slot. Manage saves with the <b>Saves</b> button.</p>
  </div>`;
  const flip=(id,fn)=>{$(id).onclick=()=>{fn();renderSettings()}};
  flip('setsfx',()=>{SND.sfx=!SND.sfx;saveSnd();renderSndBtns()});flip('setmus',()=>{SND.music=!SND.music;saveSnd();renderSndBtns()});
  flip('sethint',()=>{hintsOn=!hintsOn;try{localStorage.setItem('ll-hints',hintsOn?'on':'off')}catch(e){}renderHintBtn()});
  flip('setpause',()=>{SETTINGS.autopause=!SETTINGS.autopause;saveSettings()});
  flip('seth24',()=>{SETTINGS.h24=!SETTINGS.h24;saveSettings();hud()});
  flip('setbig',()=>{SETTINGS.big=!SETTINGS.big;saveSettings()});
  flip('setcalm',()=>{SETTINGS.calm=!SETTINGS.calm;saveSettings()});
  $('setvol').oninput=e=>{SETTINGS.vol=+e.target.value;$('setvolv').textContent=Math.round(SETTINGS.vol*100)+'%';saveSettings()};
  $('setvol').onchange=()=>{if(!sndReady)sndReady=!!audio();sfx('select')};
  $('setx').onclick=closeSettings;$('setx').focus()}

/* ---------- save slots ---------- */
const SLOTS=3,slotKey=n=>n>1?'littlelife-v1-s'+n:'littlelife-v1';
function slotInfo(n){try{const s=JSON.parse(localStorage.getItem(slotKey(n)));if(!s||!s.need)return null;
  const job=s.job&&CAREERS[s.job.kind]?CAREERS[s.job.kind][s.job.lvl].t:'No job';return{name:s.name||'Leo',day:s.day||1,money:s.money||0,job,at:s.savedAt}}catch(e){return null}}
const whenAgo=t=>{if(!t)return '';const d=(Date.now()-t)/60000;return d<1?'just now':d<60?`${Math.floor(d)} min ago`:d<1440?`${Math.floor(d/60)} h ago`:`${Math.floor(d/1440)} days ago`};
function saveNow(){if(testMode)return;S.savedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
// Why you can't switch slots right now ('' means you can).
const cantSwitch=()=>testMode?'Turn off test mode first.':S.shiftOpen?'Finish the workday first.':scene!='home'?'Head home first.':'';
function switchSlot(n,newName){const why=cantSwitch();if(why){toast(why);return}saveNow();
  try{localStorage.setItem('ll-slot',n);if(newName!=null)localStorage.setItem('ll-newname',newName)}catch(e){}location.reload()}
let delArmed=0,setPrev2=null;
function openSaves(){if(mode!='play'||!pop.hidden)return;hideMenu();saveNow();mode='saves';setPrev2=speed;setSpeed(0);pop.hidden=false;renderSaves()}
function closeSaves(){if(mode!='saves')return;pop.hidden=true;mode='play';setSpeed(setPrev2||0)}
function renderSaves(){popin.className='desk small';const why=cantSwitch();
  popin.innerHTML=`<div class="wbar"><b>Saves</b><span>The game saves itself every few seconds.</span><button class="btn primary" id="savx" style="margin-left:auto">Done</button></div>
  <div class="meet svmeet">${why?`<p class="sub">${esc(why)} You can switch slots from home.</p>`:''}<div class="svslots">
   ${[...Array(SLOTS).keys()].map(i=>{const n=i+1,s=n==SLOT?{name:S.name,day:S.day,money:S.money,job:S.job?career()[S.job.lvl].t:'No job',at:Date.now()}:slotInfo(n);
     return `<div class="svslot${n==SLOT?' cur':''}"><b>Slot ${n}</b>${s?`<span>${esc(s.name)} · Day ${s.day} · $${s.money}<small>${esc(s.job)}${n==SLOT?' · playing now':s.at?' · saved '+whenAgo(s.at):''}</small></span>`:'<span>Empty<small>Start a new life here</small></span>'}
      <span class="row">${n==SLOT?'':s?`<button class="btn primary" data-load="${n}"${why?' disabled':''}>Load</button><button class="btn" data-del="${n}">${delArmed==n?'Sure? Delete':'Delete'}</button>`:`<button class="btn" data-fresh="${n}"${why?' disabled':''}>New game here</button>`}</span></div>`}).join('')}
  </div>
  <h4>Backup</h4><p class="sub">Download this slot as a file, or load a backup file into this slot (it replaces what's here).</p>
  <div class="row"><button class="btn" id="savexp">Download backup</button><label class="btn" for="savimp">Load a backup…</label><input type="file" id="savimp" accept=".json,application/json" hidden></div></div>`;
  $('savx').onclick=closeSaves;
  popin.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>switchSlot(+b.dataset.load));
  popin.querySelectorAll('[data-fresh]').forEach(b=>b.onclick=()=>{closeSaves();openNewGame(+b.dataset.fresh)});
  popin.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const n=+b.dataset.del;if(delArmed!=n){delArmed=n;renderSaves();setTimeout(()=>{if(delArmed==n){delArmed=0;if(mode=='saves')renderSaves()}},3000);return}
    delArmed=0;try{localStorage.removeItem(slotKey(n))}catch(e){}toast(`Slot ${n} deleted.`);renderSaves()});
  $('savexp').onclick=()=>{saveNow();const a=document.createElement('a'),name=(S.name||'Leo').replace(/[^\w-]+/g,'_');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download=`little-life-${name}-day${S.day}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  $('savimp').onchange=e=>{const f=e.target.files[0];if(!f)return;const why=cantSwitch();if(why){toast(why);return}
    f.text().then(t=>{let s;try{s=JSON.parse(t)}catch(_){s=null}if(!s||!s.need||typeof s.day!='number'){toast('That file isn’t a Little Life save.');return}
      try{localStorage.setItem(KEY,JSON.stringify(s))}catch(_){toast('Couldn’t store that save.');return}s.shiftOpen=0;S=s;toast('Backup loaded. Reloading…');location.reload()})};
  $('savx').focus()}

/* ---------- new game ---------- */
// slot: start the new life in another slot (switches to it); omitted: start over in this one.
function openNewGame(slot){if(mode!='play'||!pop.hidden)return;hideMenu();mode='newgame';pop.hidden=false;popin.className='desk small';const other=slot&&slot!=SLOT;
  popin.innerHTML=`<div class="wbar"><b>New game</b><span>${other?`Slot ${slot}`:`Slot ${SLOT}`}</span></div><form class="meet svmeet" id="ngf">
   <label for="ngname" class="big">Who are you playing?</label><input id="ngname" class="songinput" maxlength="12" autocomplete="off" value="Leo">
   <p class="sub">${other?'Your current game stays saved in its own slot.':`This replaces the game in slot ${SLOT} (${esc(S.name)}, day ${S.day}). To keep it, use another slot from <b>Saves</b>.`}</p>
   <div class="row"><button class="btn primary" type="submit">${other?'Start':'Start over'}</button><button class="btn" type="button" id="ngx">Never mind</button></div></form>`;
  const inp=$('ngname');inp.focus();inp.select();
  $('ngx').onclick=()=>{pop.hidden=true;mode='play'};
  $('ngf').onsubmit=e=>{e.preventDefault();const name=inp.value.trim()||'Leo';pop.hidden=true;mode='play';if(other)switchSlot(slot,name);else resetGame(name)}}

/* ---------- buttons and startup ---------- */
const mkBtn=(id,label,where,fn)=>{const b=document.createElement('button');b.className='btn';b.id=id;b.textContent=label;where(b);b.onclick=e=>{e.stopPropagation();fn()};return b};
mkBtn('setbtn','Settings',b=>$('testbtn').after(b),()=>mode=='settings'?closeSettings():openSettings());
mkBtn('savebtn','Saves',b=>$('reset').before(b),()=>mode=='saves'?closeSaves():openSaves());
addEventListener('keydown',e=>{if(e.key!='Escape')return;if(mode=='settings')closeSettings();else if(mode=='saves')closeSaves();else if(mode=='newgame'){pop.hidden=true;mode='play'}});
// A new game started in another slot arrives here with its name.
try{const nn=localStorage.getItem('ll-newname');if(nn!=null){localStorage.removeItem('ll-newname');S.name=nn||'Leo';$('name').value=S.name;setTimeout(()=>toast(`Slot ${SLOT}: a fresh start for ${S.name}.`),300)}}catch(e){}
applySettings();
