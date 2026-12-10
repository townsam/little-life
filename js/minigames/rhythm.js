// Rhythm game for gigs: a 4-lane note highway with live chiptune audio (Web Audio), combo, crowd meter and a 3-song set.
const SONGBOOK=['Last Bus Home','Static Hearts','Porch Light','Neon Mile','Coffee Before Noon','Basement Summer','Queen City Rain','Overpass Lullaby','Two-Lane Summer','Thrift Store Jacket'];
const LANE_C=['#e04a3a','#ffd23f','#5fd3b4','#5fb7f0'],LANE_K=['D','F','J','K'],LANE_X=[115,145,175,205],HIT_Y=166,SPEED=130;
let rg=null,actx=null,RG=null;
function hashStr(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
function prng(seed){return()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function makeChart(title,diff,own){const r=prng(hashStr(title)),bpm=96+Math.floor(r()*36),root=45+Math.floor(r()*7),minor=r()<.4,beats=56,notes=[];let deg=4;
  for(let b=4;b<beats;b+=.5){const on=b%1==0,p=on?.6+diff*.08:.08+diff*.12;if(r()<p){deg=Math.max(0,Math.min(9,deg+[-2,-1,1,2,0][Math.floor(r()*5)]));notes.push({b,s:b*60/bpm,lane:deg%4,deg,hit:0})}}
  return{title,bpm,root,minor,beats,notes,own}}
function audio(){if(actx===null){try{actx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){actx=false}}if(actx&&actx.state=='suspended')actx.resume();return actx||null}
const rgClock=()=>actx?actx.currentTime:performance.now()/1000;
function tone(f,t,d,type='square',v=.06){const a=audio();if(!a||(rg&&rg.mute))return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(outBus(a));o.start(t);o.stop(t+d+.02)}
let noiseBuf=null;
function noise(t,d,v,hp){const a=audio();if(!a||(rg&&rg.mute))return;if(!noiseBuf){noiseBuf=a.createBuffer(1,a.sampleRate*.5,a.sampleRate);const ch=noiseBuf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1}
  const n=a.createBufferSource(),g=a.createGain();n.buffer=noiseBuf;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);let node=n;if(hp){const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=hp;n.connect(f);node=f}node.connect(g).connect(outBus(a));n.start(t);n.stop(t+d+.02)}
const midiF=m=>440*2**((m-69)/12);
function noteMidi(sg,deg){const sc=sg.minor?[0,3,5,7,10]:[0,2,4,7,9];return sg.root+24+sc[deg%5]+12*Math.floor(deg/5)}
function schedule(){const sg=rg.song,spb=60/sg.bpm,prog=sg.prog||(sg.minor?[0,8,3,10]:[0,7,9,5]);
  while(rg.nextHalf<=(sg.beats+2)*2&&rg.t0+rg.nextHalf*spb/2<rgClock()+.25){const hb=rg.nextHalf,t=rg.t0+hb*spb/2,beat=hb/2;
    if(beat<0){if(hb%2==0)tone(beat==-1?1320:880,t,.06,'square',.05)}
    else if(beat<sg.beats){const inBar=beat%4;if(hb%2==0){if(inBar==0||inBar==2)tone(60,t,.18,'sine',.25);else noise(t,.12,.12,1200);tone(midiF(sg.root+prog[Math.floor(beat/4)%4]),t,spb*.9,'triangle',.07)}noise(t,.03,.04,7000)}
    rg.nextHalf++}}
function songTime(){return rgClock()-rg.t0}
function startSong(i){const lvl=S.job.lvl,title=rg.set[i];rg.idx=i;const df=Math.min(3,lvl+(i==2?.5:0)),sd=S.songData&&S.songData[title];rg.song=sd?chartFromSong(title,df,sd):makeChart(title,df,(S.songs||[]).includes(title));rg.t0=rgClock()+2.2;rg.nextHalf=-8;rg.phase='play';rg.st={per:0,good:0,miss:0,n:rg.song.notes.length};
  if(rg.song.own){rg.crowd=Math.min(100,rg.crowd+8);rg.flash={txt:'An original!',t:1.5}}}
function judge(lane){if(!rg||rg.phase!='play')return;const t=songTime(),w=rg.win;rg.press[lane]=.12;
  let best=null,bd=9;for(const n of rg.song.notes){if(n.hit||n.lane!=lane)continue;const d=Math.abs(n.s-t);if(d<bd){bd=d;best=n}if(n.s>t+.3)break}
  if(!best||bd>.12+w){rg.crowd=Math.max(0,rg.crowd-.5);return}
  best.hit=1;const per=bd<=.05+w;tone(midiF(best.m||noteMidi(rg.song,best.deg)),rgClock(),.22,'square',.07);
  if(per){rg.st.per++;rg.score+=Math.round(100*(1+Math.min(rg.combo,50)/25));rg.crowd=Math.min(100,rg.crowd+2);rg.flash={txt:'Perfect!',t:.4}}else{rg.st.good++;rg.score+=50;rg.crowd=Math.min(100,rg.crowd+1);rg.flash={txt:'Good',t:.4}}
  rg.combo++;rg.max=Math.max(rg.max,rg.combo);rg.sparks.push({x:LANE_X[lane],y:HIT_Y,l:.3,c:LANE_C[lane]})}
function rgUpdate(dt){if(!rg)return;for(let i=0;i<4;i++)rg.press[i]=Math.max(0,rg.press[i]-dt);rg.sparks.forEach(s=>s.l-=dt);rg.sparks=rg.sparks.filter(s=>s.l>0);if(rg.flash)rg.flash.t-=dt;
  if(rg.phase=='play'){schedule();const t=songTime(),w=rg.win;for(const n of rg.song.notes)if(!n.hit&&t>n.s+.12+w){n.hit=2;rg.st.miss++;rg.combo=0;rg.crowd=Math.max(0,rg.crowd-5);rg.flash={txt:'Miss',t:.4}}
    if(t>rg.song.notes[rg.song.notes.length-1].s+1.6){rg.done.push(rg.st);rg.phase='card';rg.cardT=2.6;const acc=(rg.st.per+rg.st.good*.6)/Math.max(1,rg.st.n);
      if(acc>.5)for(let i=0;i<6;i++)noise(rgClock()+i*.12,.25,.05,800);rg.cardTxt=acc>=.85?'The crowd goes wild!':acc>=.6?'Big applause.':'Polite clapping.'}}
  else if(rg.phase=='card'){rg.cardT-=dt;if(rg.cardT<=0){if(rg.idx+1<rg.set.length)startSong(rg.idx+1);else finishGig(false)}}}
function rgDraw(){if(!rg||!RG)return;const g0=G;G=RG;const t=rg.phase=='play'?songTime():0,beat=rg.song?t*rg.song.bpm/60:0,pulse=rg.phase=='play'&&beat>0?1-(beat%1):0;
  P(0,0,320,200,'#170b1d');for(let i=0;i<5;i++){RG.fillStyle=`rgba(${[255,80,255,90,255][i]},${[90,200,210,160,93][i]},${[160,255,63,255,158][i]},${.06+pulse*.06})`;const x=30+i*65+Math.sin(now+i)*14;RG.beginPath();RG.moveTo(x,0);RG.lineTo(x-34,150);RG.lineTo(x+34,150);RG.fill()}
  for(let i=0;i<22;i++){const x=i*15+4,b=Math.max(0,Math.sin(now*9+i*1.7))*(1+rg.crowd/30);P(x,184-b,9,16,'#2b1d33');P(x+1,178-b,7,7,'#3a2840')}
  P(100,0,120,192,'rgba(0,0,0,.55)');for(let i=0;i<4;i++)P(LANE_X[i]-15,0,1,192,'rgba(255,255,255,.08)');P(219,0,1,192,'rgba(255,255,255,.08)');
  if(rg.phase=='play'){for(let i=0;i<4;i++){const c=LANE_C[i],on=rg.press[i]>0;P(LANE_X[i]-12,HIT_Y-5,24,10,on?c:'#3a2840');P(LANE_X[i]-11,HIT_Y-4,22,8,on?'#fff':'#1a0d20');P(LANE_X[i]-12,HIT_Y-5,24,1,c);P(LANE_X[i]-12,HIT_Y+4,24,1,c)}
    for(const n of rg.song.notes){if(n.hit==1)continue;const y=HIT_Y-(n.s-t)*SPEED;if(y<-10||y>200)continue;const c=n.hit==2?'#555':LANE_C[n.lane];P(LANE_X[n.lane]-11,y-4,22,8,c);P(LANE_X[n.lane]-11,y-4,22,2,'rgba(255,255,255,.5)')}
    for(const s of rg.sparks){const r=(.3-s.l)*60;P(s.x-r,s.y-1,r*2,2,s.c);P(s.x-1,s.y-r/2,2,r,s.c)}
    if(t<0){RG.fillStyle='#fff';RG.font='16px "Press Start 2P", monospace';RG.textAlign='center';RG.fillText(t<-.1?String(Math.ceil(-t)):'Go!',160,100)}}
  P(18,30,10,140,'#1a0d20');const cm=rg.crowd/100;P(19,31+138*(1-cm),8,138*cm,rg.crowd>70?'#7be08a':rg.crowd>35?'#ffd23f':'#e04a3a');
  RG.font='8px "Press Start 2P", monospace';RG.textAlign='left';RG.fillStyle='#fff';RG.fillText('CROWD',4,24);
  RG.textAlign='right';RG.fillText(String(rg.score),314,14);RG.fillStyle='#ffd23f';RG.fillText(rg.combo>=5?rg.combo+'x combo':'',314,28);
  RG.textAlign='center';RG.fillStyle='#fff';if(rg.song)RG.fillText(`${rg.idx+1}/3  ${rg.song.title}`.slice(0,34),160,14);
  for(let i=0;i<4;i++){RG.fillStyle=LANE_C[i];RG.fillText(LANE_K[i],LANE_X[i],190)}
  if(rg.flash&&rg.flash.t>0){RG.fillStyle=rg.flash.txt=='Miss'?'#ff6b7a':'#fff';RG.fillText(rg.flash.txt,160,120)}
  if(rg.phase=='card'){P(40,60,240,60,'rgba(26,13,32,.9)');RG.fillStyle='#ffd23f';RG.fillText(rg.cardTxt,160,86);RG.fillStyle='#fff';const s=rg.done[rg.done.length-1];RG.fillText(`${Math.round((s.per+s.good*.6)/Math.max(1,s.n)*100)}% · ${s.miss} missed`,160,104)}
  if(rg.phase=='ready'){P(40,50,240,90,'rgba(26,13,32,.92)');RG.fillStyle='#ffd23f';RG.fillText('Tonight’s set',160,72);RG.fillStyle='#fff';rg.set.forEach((s,i)=>RG.fillText(`${i+1}. ${s}`.slice(0,28),160,92+i*14))}
  RG.textAlign='left';G=g0}
function openGig(){mode='gig';day.live=1;const own=(S.songs||[]).slice(-1),pool=shuffle(SONGBOOK.filter(s=>!own.includes(s))),set=[...own,...pool].slice(0,3);if(own.length){set.push(set.shift())}
  rg={set,idx:0,phase:'ready',score:0,combo:0,max:0,crowd:50+(day.late?-10:0)+holidayCrowd()+Math.min(15,(S.fans||0)/10),press:[0,0,0,0],sparks:[],done:[],mute:false,
    win:Math.min(.04,guitarSkill()*.004)+(day.soundcheck?.012:0)+(day.warm?.008:0)};
  pop.hidden=false;popin.className='desk';
  popin.innerHTML=`<div class="wbar"><b>Live at the Rusty Anchor</b><span>${esc(S.name)} · ${career()[S.job.lvl].t}</span><button class="btn" id="rmute">Sound on</button><button class="btn" id="rauto">Autopilot the set</button></div>
   <div class="rgwrap"><canvas id="rgc" width="320" height="200" aria-label="Rhythm game"></canvas><button class="btn primary" id="rstart">Start the set</button></div>
   <div class="lanes">${LANE_K.map((k,i)=>`<button class="lane" data-l="${i}" style="--c:${LANE_C[i]}" aria-label="Lane ${k}">${k}</button>`).join('')}</div>
   <p class="sub rghint">Hit <b>D F J K</b> (or tap the lanes) as notes cross the line. Perfect hits build your combo and win over the crowd.</p>`;
  const cv2=$('rgc');RG=cv2.getContext('2d');RG.imageSmoothingEnabled=false;
  $('rstart').onclick=e=>{audio();e.target.remove();startSong(0)};
  $('rmute').onclick=e=>{rg.mute=!rg.mute;e.target.textContent=rg.mute?'Sound off':'Sound on'};
  $('rauto').onclick=()=>finishGig(true);
  popin.querySelectorAll('.lane').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();judge(+b.dataset.l)}));
  cv2.addEventListener('pointerdown',e=>{const r=cv2.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*320;const l=LANE_X.findIndex(c=>Math.abs(c-x)<15);if(l>=0)judge(l)});
  let last=performance.now();const loop=t=>{if(!rg)return;const dt=Math.min(.05,(t-last)/1000);last=t;rgUpdate(dt);rgDraw();requestAnimationFrame(loop)};requestAnimationFrame(loop)}
addEventListener('keydown',e=>{if(!rg||mode!='gig'||e.repeat)return;const l={d:0,f:1,j:2,k:3,arrowleft:0,arrowdown:1,arrowup:2,arrowright:3}[e.key.toLowerCase()];if(l!==undefined){e.preventDefault();judge(l)}});
function finishGig(auto){const lvl=S.job.lvl,mv=moodVal();let per=0,good=0,n=0;
  if(auto){const p=Math.min(.9,.42+guitarSkill()*.035+mv/500);for(let i=rg.done.length;i<rg.set.length;i++){const c=46;rg.done.push({per:Math.round(c*p*.7),good:Math.round(c*p*.3),miss:Math.round(c*(1-p)),n:c})}rg.crowd=Math.max(rg.crowd,30+p*50)}
  for(const s of rg.done){per+=s.per;good+=s.good;n+=s.n}
  const acc=(per+good*.6)/Math.max(1,n),crowd=rg.crowd,fee=career()[lvl].pay,tips=Math.round(acc*crowd/100*(15+lvl*25)),fans=Math.round(acc*crowd/100*(4+lvl*6))+(rg.set.some(s=>(S.songs||[]).includes(s))?2:0);
  let d=Math.round((acc-.55)*40)+(crowd>=70?3:0)+(day.soundcheck?1:0);for(const k of ['jax','mia'])if((S.rel[k]||0)>=50)d+=1;
  S.money+=fee+tips;S.fans=(S.fans||0)+fans;bumpPerf(d);if(acc>.7)S.rel.dee=clamp((S.rel.dee||0)+3);S.need.fun=clamp(S.need.fun+acc*25);S.need.energy=clamp(S.need.energy-15);
  day.gig={acc,combo:rg.max,crowd,fee,tips,fans,auto};day.showDone=1;day.live=0;rg=null;RG=null;
  popin.className='desk small';
  popin.innerHTML=`<div class="wbar"><b>Set complete</b><span>${fmtTime(S.min)}</span></div><div class="summary"><h3>${acc>=.85?'Encore! Encore!':acc>=.6?'Great set.':'You got through it.'}</h3><table>
    <tr><td>Accuracy</td><td>${Math.round(acc*100)}%${auto?' (autopilot)':''}</td></tr><tr><td>Best combo</td><td>${day.gig.combo}</td></tr><tr><td>Crowd</td><td>${Math.round(crowd)}%</td></tr>
    <tr><td>Fee + tips</td><td>$${fee} + $${tips}</td></tr><tr><td>New fans</td><td>+${fans}</td></tr><tr><td>Performance</td><td>${d>=0?'+':''}${d}</td></tr></table>
    <p class="sub">Sell merch and sign autographs at the table by the door for extra cash and fans.</p><button class="btn primary" id="bow">Take a bow</button></div>`;
  sfx('cheer');$('bow').onclick=()=>{pop.hidden=true;mode='play';S.min+=90;applyDecay(60)};$('bow').focus()}
