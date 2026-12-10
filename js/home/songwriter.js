// The songwriter: compose a song on the bedroom computer (key, major/minor, tempo, four bars of chords and a
// 4-bar melody on a step grid), hear it loop, then sit down and write it. Written songs keep their notes in
// S.songData, and the gig rhythm game turns them into a chart: the notes you placed are the notes you play.

const KEYS=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SCALE={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10]};
const ROMAN={maj:['I','ii','iii','IV','V','vi','vii°'],min:['i','ii°','III','iv','v','VI','VII']};
const MEL_ROWS=10,MEL_STEPS=32;                         // 1.5 octaves of the scale, 4 bars of eighth notes
const scaleOf=s=>SCALE[s.minor?'min':'maj'];
const songRoot=s=>48+s.key-(s.key>=6?12:0);              // F#2..F3: the bass register the gig engine uses
const melMidi=(s,v)=>songRoot(s)+24+scaleOf(s)[v%7]+12*Math.floor(v/7);
// The chord on scale degree d: name (e.g. "Am"), and its three notes as semitones above the song root.
function chordOf(s,d){const sc=scaleOf(s),n=[0,2,4].map(i=>sc[(d+i)%7]+12*Math.floor((d+i)/7)),third=(n[1]-n[0]+12)%12,fifth=(n[2]-n[0]+12)%12;
  return{name:KEYS[(s.key+n[0])%12]+(fifth==6?'dim':third==3?'m':''),notes:n}}
const songData=t=>S.songData&&S.songData[t];

/* ---------- making up a melody ---------- */
// "Hum an idea": a melody that leans on each bar's chord tones, moves mostly by step, and ends on the home note.
function humMelody(s){const mel=Array(MEL_STEPS).fill(-1);let prev=4+Math.floor(Math.random()*3);
  for(let i=0;i<MEL_STEPS;i++){const bar=i>>3,beat=i%8,ct=[0,2,4].map(k=>(s.prog[bar]+k)%7),onBeat=beat%2==0;
    if(i==24){mel[i]=Math.random()<.5?0:7;break}
    if(Math.random()>(onBeat?(beat==0?.92:.7):.38))continue;
    let opts=[];for(let v=0;v<MEL_ROWS;v++){const step=Math.abs(v-prev);if(step>4)continue;const chord=ct.includes(v%7);opts.push([v,(chord?onBeat?5:2:onBeat?1:3)/(1+step*step*.35)])}
    let r=Math.random()*opts.reduce((a,o)=>a+o[1],0);for(const [v,w] of opts){r-=w;if(r<=0){mel[i]=prev=v;break}}}
  return mel}
function newSong(){const s={key:Math.floor(Math.random()*12),minor:Math.random()<.35,bpm:100+Math.floor(Math.random()*5)*6,prog:pick([[0,4,5,3],[0,3,4,3],[0,5,3,4],[5,3,0,4],[0,3,0,4]]),mel:[]};s.mel=humMelody(s);return s}

/* ---------- hearing it ---------- */
const sw={song:null,title:'',playing:false,step:0,next:0,timer:null,editing:null};
function swPlay(){const a=audio();if(!a)return;sw.playing=true;sw.step=0;sw.next=a.currentTime+.08;clearInterval(sw.timer);sw.timer=setInterval(swTick,25);swRender()}
function swStop(){sw.playing=false;clearInterval(sw.timer);sw.timer=null;swMark(-1);const b=$('swplay');if(b)b.textContent='▶ Play'}
function swTick(){const a=actx,s=sw.song;if(!a||!s||mode!='write'){swStop();return}const e=60/s.bpm/2;
  while(sw.next<a.currentTime+.12){const i=sw.step%MEL_STEPS,bar=i>>3,t=sw.next,ch=chordOf(s,s.prog[bar]),root=songRoot(s);
    if(i%8==0)ch.notes.forEach(n=>tone(midiF(root+12+n),t,e*7.6,'triangle',.022));
    if(i%4==0)tone(midiF(root+ch.notes[0]),t,e*3.6,'sine',.12);
    if(i%8==0||i%8==4)tone(55,t,.14,'sine',.2);if(i%8==2||i%8==6)noise(t,.1,.07,1400);noise(t,.025,.025,7000);
    const v=s.mel[i];if(v>=0)tone(midiF(melMidi(s,v)),t,e*.95,'square',.05);
    const d=Math.max(0,(t-a.currentTime)*1000);setTimeout(()=>swMark(i),d);
    sw.next+=e;sw.step++}}
function swMark(i){const g=$('swgrid');if(!g)return;g.querySelectorAll('.on-col').forEach(c=>c.classList.remove('on-col'));if(i>=0)g.querySelectorAll(`[data-c="${i}"]`).forEach(c=>c.classList.add('on-col'))}
// Preview a single note when you place it.
function swBlip(v){const a=audio();if(a&&v>=0)tone(midiF(melMidi(sw.song,v)),a.currentTime,.18,'square',.05)}

/* ---------- the editor window ---------- */
acts.writeSong=()=>{openSongEditor();return null};
function openSongEditor(title){if(mode!='play')return;mode='write';pop.hidden=false;
  const d=title&&songData(title);sw.editing=d?title:null;sw.title=title||'';sw.song=d?JSON.parse(JSON.stringify(d)):newSong();swRender()}
function closeSongEditor(){swStop();pop.hidden=true;mode='play'}
function swRender(){const s=sw.song,sc=scaleOf(s),songs=S.songs||[];popin.className='desk songw';
  const rows=[...Array(MEL_ROWS).keys()].reverse();
  popin.innerHTML=`<div class="wbar"><b>Songwriter</b><span>${songs.length} song${songs.length==1?'':'s'} written</span><button class="btn" id="swx" style="margin-left:auto">Close</button></div>
  <div class="swbody">
   <div class="swtop">
    <label class="swf swtitle">Title<input id="swt" maxlength="28" autocomplete="off" placeholder="e.g. Late Shift Blues" value="${esc(sw.title)}"></label>
    <label class="swf">Key<select id="swkey">${KEYS.map((k,i)=>`<option value="${i}"${i==s.key?' selected':''}>${k}</option>`).join('')}</select></label>
    <div class="swf">Mood<div class="row"><button class="btn" data-minor="0" aria-pressed="${!s.minor}">Major</button><button class="btn" data-minor="1" aria-pressed="${!!s.minor}">Minor</button></div></div>
    <label class="swf swtempo">Tempo <b id="swbpm">${s.bpm} BPM</b><input type="range" id="swtempo" min="80" max="150" step="2" value="${s.bpm}"></label>
   </div>
   <div class="swchords">${s.prog.map((c,b)=>`<label class="swf">Bar ${b+1}<select data-bar="${b}">${ROMAN[s.minor?'min':'maj'].map((r,d)=>`<option value="${d}"${d==c?' selected':''}>${r} · ${chordOf(s,d).name}</option>`).join('')}</select></label>`).join('')}</div>
   <div class="swgridwrap"><div class="swgrid" id="swgrid" style="--cols:${MEL_STEPS}">
    ${rows.map(v=>`<span class="swlab">${KEYS[(s.key+sc[v%7])%12]}</span>${[...Array(MEL_STEPS).keys()].map(c=>`<i data-v="${v}" data-c="${c}" class="${s.mel[c]==v?'on ':''}${c%8==0?'bar ':''}${c%2?'off ':''}${[0,2,4].map(k=>(s.prog[c>>3]+k)%7).includes(v%7)?'ct':''}"></i>`).join('')}`).join('')}
   </div></div>
   <p class="sub swhelp">Click or drag on the grid to place melody notes (one per column, click again to remove). Shaded rows are the notes of that bar’s chord, which always sound good. Notes you place become the notes you play at gigs.</p>
   <div class="row swbtns"><button class="btn primary" id="swplay">${sw.playing?'■ Stop':'▶ Play'}</button><button class="btn" id="swhum">Hum an idea</button><button class="btn" id="swclear">Clear melody</button>
    <span class="swgo"><button class="btn primary" id="swwrite">${sw.editing?'Rework it (30 min)':'Write it (1 hour)'}</button></span></div>
   ${songs.length?`<div class="swlist"><span class="sub">Your songs:</span>${songs.map(t=>`<button class="btn" data-song="${esc(t)}"${songData(t)?'':' title="Written before the songwriter, so it has no notes yet. Open it to give it some."'}>${esc(t)}${songData(t)?'':' ✎'}</button>`).join('')}<button class="btn" id="swnew">+ New song</button></div>`:''}
  </div>`;
  const q=x=>popin.querySelector(x);
  $('swx').onclick=closeSongEditor;
  $('swt').oninput=e=>{sw.title=e.target.value};
  $('swkey').onchange=e=>{s.key=+e.target.value;swRender()};
  popin.querySelectorAll('[data-minor]').forEach(b=>b.onclick=()=>{s.minor=b.dataset.minor=='1';swRender()});
  $('swtempo').oninput=e=>{s.bpm=+e.target.value;$('swbpm').textContent=s.bpm+' BPM'};
  popin.querySelectorAll('[data-bar]').forEach(sel=>sel.onchange=()=>{s.prog[+sel.dataset.bar]=+sel.value;swRender()});
  $('swplay').onclick=()=>{sw.playing?swStop():swPlay();$('swplay').textContent=sw.playing?'■ Stop':'▶ Play'};
  $('swhum').onclick=()=>{s.mel=humMelody(s);swRender()};
  $('swclear').onclick=()=>{s.mel=Array(MEL_STEPS).fill(-1);swRender()};
  $('swwrite').onclick=swWrite;
  popin.querySelectorAll('[data-song]').forEach(b=>b.onclick=()=>{swStop();const t=b.dataset.song;sw.title=t;sw.editing=t;sw.song=songData(t)?JSON.parse(JSON.stringify(songData(t))):Object.assign(newSong(),{});swRender()});
  if($('swnew'))$('swnew').onclick=()=>{swStop();sw.title='';sw.editing=null;sw.song=newSong();swRender()};
  // painting notes on the grid
  const grid=$('swgrid');
  const cell=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.dataset&&el.dataset.c!=null&&grid.contains(el)?el:null};
  const set=(el,v)=>{const c=+el.dataset.c;if(s.mel[c]===v)return;s.mel[c]=v;grid.querySelectorAll(`[data-c="${c}"]`).forEach(x=>x.classList.toggle('on',+x.dataset.v===v));if(v>=0)swBlip(v)};
  grid.addEventListener('pointerdown',e=>{const el=cell(e);if(!el)return;e.preventDefault();const v=+el.dataset.v,c=+el.dataset.c;swPaint=s.mel[c]===v?'erase':'draw';set(el,swPaint=='erase'?-1:v)});
  grid.addEventListener('pointermove',e=>{if(!swPaint||!e.buttons)return;const el=cell(e);if(el)set(el,swPaint=='erase'?-1:+el.dataset.v)});
  if(!sw.title)$('swt').focus({preventScroll:true})}
// Save the song and send Leo to the desk to write it.
function swWrite(){const title=(sw.title||'').trim().replace(/\s+/g,' ');if(!title){toast('Give your song a title first.');$('swt').focus();return}
  const notes=sw.song.mel.filter(v=>v>=0).length;if(notes<6){toast('Add a few more melody notes first (at least 6).');return}
  const data=JSON.parse(JSON.stringify(sw.song)),rework=!!sw.editing&&sw.editing==title&&!!songData(title),old=sw.editing;closeSongEditor();const d=O('desk');
  enqueue(A((rework?'Rework “':'Write “')+title+'”',[go(d),use(d,{pose:'sitUp',dur:rework?30:60,fx:{fun:.6,energy:-.05},skill:.004,end:()=>{
    S.songData=S.songData||{};if(old&&old!==title){delete S.songData[old];S.songs=(S.songs||[]).filter(t=>t!==old)}
    S.songData[title]=data;S.songs=(S.songs||[]).filter(s=>s!==title).concat([title]).slice(-12);
    for(const k in S.songData)if(!S.songs.includes(k))delete S.songData[k];
    toast(rework?`Reworked “${title}”. It sounds even better now.`:`Finished writing “${title}”. It’ll be in your next set.`)}})]))}
let swPaint=null;addEventListener('pointerup',()=>{swPaint=null});addEventListener('pointercancel',()=>{swPaint=null});
addEventListener('keydown',e=>{if(mode=='write'&&e.key=='Escape'&&!e.target.closest('input,select')){closeSongEditor()}});

/* ---------- gig chart from a written song ---------- */
// Three passes of the 4-bar phrase after a one-bar count-in. On the easiest level the first pass keeps only on-beat
// notes; after that every note you wrote is there. Lanes follow pitch: low notes left, high notes right.
function chartFromSong(title,diff,d){const sc=scaleOf(d),notes=[],prog=[0,0,0,0];
  for(let k=0;k<4;k++)prog[(1+k)%4]=sc[d.prog[k]];
  for(let p=0;p<3;p++)d.mel.forEach((v,i)=>{if(v<0)return;if(p==0&&diff<1&&i%2)return;const b=4+p*16+i*.5;notes.push({b,s:b*60/d.bpm,lane:Math.min(3,Math.floor(v*4/MEL_ROWS)),deg:v,m:melMidi(d,v),hit:0})});
  return{title,bpm:d.bpm,root:songRoot(d),minor:d.minor,beats:56,notes,own:true,prog}}
