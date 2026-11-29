// Sound effects and a procedural chiptune soundtrack (Web Audio). Uses audio(), tone(), noise() and midiF() from minigames/rhythm.js.
const SND=(()=>{try{return Object.assign({sfx:true,music:true},JSON.parse(localStorage.getItem('ll-sound')||'{}'))}catch(e){return{sfx:true,music:true}}})();
const saveSnd=()=>{try{localStorage.setItem('ll-sound',JSON.stringify(SND))}catch(e){}};
let sndReady=false;
addEventListener('pointerdown',()=>{if(!sndReady){sndReady=!!audio()}},{capture:true});
addEventListener('keydown',()=>{if(!sndReady){sndReady=!!audio()}},{capture:true});
function sfx(name){if(!SND.sfx||!sndReady||mode=='gig')return;const a=audio();if(!a)return;const t=a.currentTime;
  switch(name){
    case 'blip':tone(880,t,.05,'square',.025);break;
    case 'select':tone(660,t,.05,'square',.03);tone(990,t+.05,.06,'square',.03);break;
    case 'toast':tone(1320,t,.04,'triangle',.02);break;
    case 'step':noise(t,.03,.012,1800);break;
    case 'doorbell':tone(midiF(76),t,.5,'triangle',.08);tone(midiF(72),t+.45,.7,'triangle',.08);break;
    case 'coin':tone(midiF(83),t,.07,'square',.04);tone(midiF(88),t+.07,.18,'square',.04);break;
    case 'spend':tone(midiF(72),t,.06,'square',.03);tone(midiF(67),t+.06,.08,'square',.03);break;
    case 'fanfare':[72,76,79,84].forEach((m,i)=>tone(midiF(m),t+i*.11,i==3?.4:.12,'square',.045));break;
    case 'alarm':for(let i=0;i<4;i++)tone(1760,t+i*.16,.08,'square',.04);break;
    case 'engine':for(let i=0;i<6;i++)tone(70+i*12,t+i*.09,.12,'sawtooth',.03);break;
    case 'bonk':tone(110,t,.15,'square',.07);noise(t,.12,.08,300);break;
    case 'fridge':noise(t,.15,.04,200);break;
    case 'flush':noise(t,.9,.05,500);break;
    case 'sizzle':noise(t,.12,.012,4000);break;
    case 'water':noise(t,.15,.015,2500);break;
    case 'type':tone(2200+Math.random()*400,t,.015,'square',.012);break;
    case 'tv':tone(300+Math.random()*500,t,.06,'triangle',.012);break;
    case 'bleep':tone(midiF(72+(Math.random()*12|0)),t,.05,'square',.02);break;
    case 'strum':{const sc=[0,2,4,7,9],m=60+sc[Math.random()*5|0]+(Math.random()<.3?12:0);tone(midiF(m),t,.35,'triangle',.05);tone(midiF(m-12),t,.4,'triangle',.03);break}
    case 'cheer':for(let i=0;i<5;i++)noise(t+i*.08,.2,.025,900);break}}
/* ambient sounds for whatever Leo is doing, called every frame */
let sfxT=0;
function ambientSfx(dt){if(mode!='play'||!speed)return;sfxT-=dt;if(sfxT>0)return;const p=guy.pose;sfxT=.25;if(!p)return;
  if(p.cook||p.grill)sfx('sizzle');else if(p.o&&p.o.id=='shower'&&using(p.o))sfx('water');else if(p.tv&&Math.random()<.5)sfx('tv');
  else if(p.pc||p.busy){if(Math.random()<.7)sfx('type')}else if(p.guitar&&!p.gig){if(Math.random()<.6)sfx('strum');sfxT=.32}
  else if(p.o&&/arcade/.test(p.o.id)&&Math.random()<.6)sfx('bleep')}
/* background music: a gentle loop per place */
const THEMES={home:{bpm:84,root:60,prog:[0,9,5,7],wave:'triangle',v:.022},office:{bpm:96,root:65,prog:[2,7,0,9],wave:'square',v:.012},club:{bpm:100,root:57,prog:[0,0,5,7],wave:'triangle',v:.018},road:{bpm:124,root:62,prog:[0,5,7,5],wave:'square',v:.016},mall:{bpm:96,root:62,prog:[0,9,2,7],wave:'triangle',v:.016},grocery:{bpm:104,root:67,prog:[0,4,5,7],wave:'triangle',v:.014},diner:{bpm:132,root:64,prog:[0,5,0,7],wave:'square',v:.012},rush:{bpm:150,root:64,prog:[0,5,7,7],wave:'square',v:.013}};
const MUS={next:0,step:0};
function musicTick(){if(!SND.music||!sndReady||!actx||mode=='gig'||document.hidden)return;const a=actx,th=THEMES[mode=='cut'||mode=='dgame'?'road':mode=='rush'?'rush':scene.startsWith('mall')?'mall':scene]||THEMES.home,eighth=60/th.bpm/2;
  if(MUS.next<a.currentTime-.5)MUS.next=a.currentTime+.05;
  const quiet=scene=='home'&&dark()>.2?.6:1;
  while(MUS.next<a.currentTime+.3){const s=MUS.step,bar=Math.floor(s/8)%4,i=s%8,ch=th.root+th.prog[bar],maj=[0,4,7],minor=[0,3,7],tri=[2,9].includes(th.prog[bar]%12)?minor:maj,t=MUS.next;
    const arp=[0,1,2,1,0,1,2,1][i];tone(midiF(ch+tri[arp]+12),t,eighth*.9,th.wave,th.v*quiet);
    if(i%4==0)tone(midiF(ch-12),t,eighth*3.5,'sine',th.v*1.6*quiet);
    if(i==0||i==5){const sc=[0,2,4,7,9],r=prng(s*7919+bar)();tone(midiF(ch+24+sc[Math.floor(r*5)]),t,eighth*1.6,'triangle',th.v*.9*quiet)}
    MUS.next+=eighth;MUS.step++}}
/* settings buttons */
function renderSndBtns(){$('sfxbtn').setAttribute('aria-pressed',SND.sfx);$('sfxbtn').textContent='Sound '+(SND.sfx?'on':'off');$('musbtn').setAttribute('aria-pressed',SND.music);$('musbtn').textContent='Music '+(SND.music?'on':'off')}
$('sfxbtn').onclick=()=>{SND.sfx=!SND.sfx;saveSnd();renderSndBtns();if(!sndReady)sndReady=!!audio()};
$('musbtn').onclick=()=>{SND.music=!SND.music;saveSnd();renderSndBtns();if(!sndReady)sndReady=!!audio()};
renderSndBtns();
let lastMoney=null;
function moneySfx(){if(lastMoney!==null&&S.money!==lastMoney&&mode!='shop')sfx(S.money>lastMoney?'coin':'spend');lastMoney=S.money}
