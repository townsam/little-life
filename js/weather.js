// Weather and seasons. A year is four 14-day seasons. Every day gets weather from a seeded roll (so the forecast
// is stable and can be shown ahead of time): sun, clouds, rain, thunderstorms, snow or a heat wave, with rain or
// snow falling during part of the day. Weather is drawn over outdoor tiles, and it does things: rain waters the
// garden, winter stops it growing, gloomy days drain fun faster, heat makes Leo sweaty, and wet or icy roads make
// the commute game slide. The phone (if loaded) gets a Weather app and forecast entries on its calendar.

const SEASON_LEN=14;
const SEASONS=[{n:'Spring',grow:1.25,lo:45,hi:70,wet:.4},{n:'Summer',grow:1,lo:74,hi:94,wet:.3},{n:'Fall',grow:.8,lo:42,hi:68,wet:.32},{n:'Winter',grow:0,lo:18,hi:40,wet:.4}];
const WX={sun:'Sunny',cloud:'Cloudy',rain:'Rain',storm:'Thunderstorms',snow:'Snow',heat:'Heat wave'};
const seasonOf=d=>Math.floor((d-1)/SEASON_LEN)%4,seasonDay=d=>(d-1)%SEASON_LEN+1;
// Test mode can force the weather ('sun', 'rain', ...) or the season (0-3). null = normal.
let wxForce=null,wxForceSeason=null;
const wxCache={};
// The weather for game day d: {kind, from, to (hours rain/snow falls), hi (°F), season}
function wxDay(d){if(S.wxSeed==null)S.wxSeed=Math.random()*1e9|0;const key=S.wxSeed+':'+d;if(wxCache[key])return wxCache[key];
  const r=prng(hashStr('wx'+key)),se=SEASONS[seasonOf(d)],hi=Math.round(se.lo+(se.hi-se.lo)*(r()*.7+r()*.3)),wet=r()<se.wet,from=6+Math.floor(r()*12),len=3+Math.floor(r()*8);
  let kind=wet?(hi<=36?'snow':seasonOf(d)==1&&r()<.45?'storm':'rain'):(hi>=90?'heat':r()<.35?'cloud':'sun');
  return wxCache[key]={kind,from,to:Math.min(24,from+len),hi,season:seasonOf(d)}}
// Right now: the day's weather plus whether rain or snow is falling at this minute.
function wxNow(){const d=Object.assign({},wxDay(S.day));if(wxForceSeason!=null)d.season=wxForceSeason;
  if(wxForce){d.kind=wxForce;d.from=0;d.to=24;if(wxForce=='snow')d.hi=Math.min(d.hi,30);if(wxForce=='heat')d.hi=Math.max(d.hi,92)}
  const h=hour(),wet=['rain','storm','snow'].includes(d.kind);d.falling=wet&&h>=d.from&&h<d.to;d.grey=wet||d.kind=='cloud';return d}
const wxRaining=()=>{const w=wxNow();return w.falling&&w.kind!='snow'},wxSnowing=()=>{const w=wxNow();return w.falling&&w.kind=='snow'};
const wxLabel=w=>w.kind=='rain'||w.kind=='storm'||w.kind=='snow'?`${WX[w.kind]} ${fmtTime(w.from*60).replace(/:00(?= [AP]M)/,'')}–${fmtTime(w.to*60%1440).replace(/:00(?= [AP]M)/,'')}`:WX[w.kind];

/* ---------- gameplay ---------- */
// Multiplier on how fast each need drops.
function wxDecay(k){const w=wxNow(),s=w.season;
  if(k=='fun')return w.grey?1.15:w.kind=='sun'&&(s==0||s==2)?.9:1;
  if(k=='hygiene')return w.kind=='heat'?1.35:s==1?1.1:1;
  if(k=='energy')return w.kind=='heat'?1.15:s==3?1.08:1;
  if(k=='hunger')return s==3?1.08:1;return 1}
// Multiplier on garden growth: spring is fast, winter is dormant.
const wxGrow=()=>SEASONS[wxNow().season].grow;
// How well the car grips in the commute game (1 = dry).
const wxGrip=()=>{const w=wxNow();return w.falling?(w.kind=='snow'?.38:.6):(S.snow||0)>.3?.6:1};
const OUTSIDE='skRypFdD';
const guyOutside=()=>{const [x,y]=tileOf();return !!(MAP[y]&&OUTSIDE.includes(MAP[y][x]))&&!(guy.pose&&guy.pose.hide)};
let wxSoaked=false,wxSeasonSeen=null;
// Called from tick() with game minutes passed.
function wxTick(gm){const w=wxNow();
  // Snow piles up while it falls and melts once it's above freezing.
  S.snow=clampN((S.snow||0)+(w.falling&&w.kind=='snow'?.004*gm:w.hi>36?-.002*gm:0),0,1);
  // Rain waters the garden.
  if(w.falling&&w.kind!='snow')for(const p of S.plots)if(p.s>=0&&p.s<4)p.w=100;
  // Standing out in the weather.
  if(mode=='play'&&guyOutside()){
    if(w.falling&&w.kind!='snow'){S.need.fun=clamp(S.need.fun-.05*gm);if(!wxSoaked){wxSoaked=true;toast(`${S.name} is getting soaked!`)}}
    else if(w.falling&&w.kind=='snow')S.need.fun=clamp(S.need.fun+.03*gm);
    if(w.kind=='heat'&&hour()>=11&&hour()<18)S.need.hygiene=clamp(S.need.hygiene-.04*gm)}
  if(!w.falling)wxSoaked=false;
  // A new season.
  const s=w.season;if(wxSeasonSeen!==null&&s!==wxSeasonSeen)toast(['Spring is here! The garden grows fast this time of year.','Summer is here. Hot days ahead, so keep cool.','Fall is here. The leaves are turning.','Winter is here. The garden goes dormant until spring.'][s]);wxSeasonSeen=s}

/* ---------- drawing ---------- */
const WXC=document.createElement('canvas');WXC.width=320;WXC.height=192;const WG=WXC.getContext('2d');
let drops=[],flash=0,nextBolt=3,wxLast=0;
// Cached per-scene masks of outdoor ground and grass, tinted on demand.
function wxMask(kind,col){const holder=scene=='home'?LIGHT_CACHE:SC[scene],key='_wx_'+kind+(col||'');if(holder[key])return holder[key];
  const c=document.createElement('canvas');c.width=WW*T;c.height=WH*T;const g=c.getContext('2d'),set=kind=='grass'?'ypF':OUTSIDE;g.fillStyle=col||'#000';
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++)if(set.includes(MAP[y][x]))g.fillRect(x*T,y*T,T,T);
  return holder[key]=c}
const calm=()=>typeof SETTINGS!='undefined'&&SETTINGS.calm;
// Season tint, snow cover, rain or snow and lightning, over the outdoor parts of the screen.
// The ground, drawn in world space right after the background so furniture and people stand on top:
// summer dry grass, autumn leaves, winter frost and fallen snow.
function drawWxGround(){const w=wxNow(),tint=[null,['#e8d06a',.12],['#c8682a',.3],['#dfe8ef',.3]][w.season];
  if(tint){X0.globalAlpha=tint[1];X0.drawImage(wxMask('grass',tint[0]),0,0)}
  if(w.season==2)drawLeaves();
  if(S.snow>.02){X0.globalAlpha=Math.min(.72,S.snow);X0.drawImage(wxMask('out','#f4f8fb'),0,0)}
  X0.globalAlpha=1}
// Fallen leaves scattered on the grass (cached per scene).
function drawLeaves(){const holder=scene=='home'?LIGHT_CACHE:SC[scene];if(!holder._wx_leaves){const c=document.createElement('canvas');c.width=WW*T;c.height=WH*T;const g=c.getContext('2d'),C=['#c4572a','#e8a33a','#a8402a','#d98a2b'];
    for(let y=0;y<WH;y++)for(let x=0;x<WW;x++)if('ypF'.includes(MAP[y][x]))for(let i=0;i<3;i++){const h=(x*131+y*71+i*37)%97;if(h<60){g.fillStyle=C[h%4];g.fillRect(x*T+h%14,y*T+(h*7)%14,2,2);g.fillRect(x*T+h%14+2,y*T+(h*7)%14+1,1,1)}}
    holder._wx_leaves=c}X0.drawImage(holder._wx_leaves,0,0)}
// Sky effects over the outdoor parts of the screen: grey skies, rain or snow, and lightning.
function drawWeather(cx,cy){const w=wxNow(),dt=Math.min(.05,Math.max(0,now-wxLast));wxLast=now;X0.setTransform(1,0,0,1,0,0);
  if(w.grey){X0.globalAlpha=w.kind=='storm'?.28:w.falling?.2:.12;X0.drawImage(wxMask('out','#3c465a'),-cx,-cy)}
  X0.globalAlpha=1;
  // falling rain or snow, kept to outdoor tiles
  if(w.falling){const snow=w.kind=='snow',n=w.kind=='storm'?7:snow?2:4;
    if(!drops.length)for(let i=0;i<(snow?140:90);i++)drops.push({x:Math.random()*340-10,y:Math.random()*192,v:snow?18+Math.random()*12:220+Math.random()*80,s:Math.random()*6.28});
    for(let i=0;i<n;i++)drops.push({x:Math.random()*360-20,y:-8,v:snow?18+Math.random()*12:220+Math.random()*80,s:Math.random()*6.28});
    WG.clearRect(0,0,320,192);WG.fillStyle=snow?'#ffffff':'rgba(190,215,255,.75)';
    for(const d of drops){d.y+=d.v*dt;d.x+=(snow?Math.sin(now*2+d.s)*14:-40)*dt;if(snow)WG.fillRect(d.x|0,d.y|0,d.s>3?2:1,d.s>3?2:1);else WG.fillRect(d.x|0,d.y|0,1,5)}
    drops=drops.filter(d=>d.y<200&&d.x>-30);if(drops.length>500)drops.splice(0,drops.length-500);
    WG.globalCompositeOperation='destination-in';WG.drawImage(wxMask('out'),-cx,-cy);WG.globalCompositeOperation='source-over';X0.drawImage(WXC,0,0)}
  else drops.length=0;
  // lightning
  if(w.kind=='storm'&&w.falling&&mode=='play'&&speed){nextBolt-=dt;if(nextBolt<=0){nextBolt=5+Math.random()*10;flash=calm()?0:.5;setTimeout(()=>thunder(),400+Math.random()*900)}}
  if(flash>0){X0.fillStyle=`rgba(255,255,255,${flash*.6})`;X0.fillRect(0,0,320,192);flash=Math.max(0,flash-dt*2.5)}
  X0.setTransform(1,0,0,1,-cx,-cy)}
// What the window glass shows.
function wxSky(s){const w=wxNow();if(!w.grey||s=='#1c2456')return w.grey&&s=='#1c2456'?'#232838':s;return w.kind=='storm'?'#6d7585':'#9aa7b5'}
// Rain or snow on the commute game.
function wxDriveOverlay(){const w=wxNow();if(S.snow>.3||w.kind=='snow'&&w.falling){X0.globalAlpha=.55;X0.fillStyle='#f4f8fb';X0.fillRect(0,0,92,192);X0.fillRect(228,0,92,192);X0.globalAlpha=1}
  if(!w.falling)return;const snow=w.kind=='snow';X0.fillStyle=snow?'#fff':'rgba(190,215,255,.7)';
  for(let i=0;i<(snow?50:90);i++){const x=(i*73+now*(snow?20:-60))%340,y=(i*37+now*(snow?40:420))%200;if(snow)X0.fillRect(x|0,y|0,2,2);else X0.fillRect(x|0,y|0,1,6)}
  X0.fillStyle='rgba(60,70,90,.18)';X0.fillRect(0,0,320,192)}

/* ---------- sound ---------- */
let wxSndT=0;
function thunder(){if(typeof SND=='undefined'||!SND.sfx||!sndReady||mode=='gig')return;const a=audio();if(!a)return;const t=a.currentTime;noise(t,1.4,.07,60);noise(t+.1,.9,.04,180);tone(45,t,1,'sine',.08)}
function wxAmbience(dt){if(typeof SND=='undefined'||!SND.sfx||!sndReady||mode=='gig'||document.hidden)return;wxSndT-=dt;if(wxSndT>0)return;wxSndT=.28;
  const w=wxNow();if(!w.falling||w.kind=='snow')return;const a=audio();if(!a)return;noise(a.currentTime,.34,(scene=='home'?.01:.004)*(w.kind=='storm'?1.6:1),2500)}

/* ---------- side panel line, the phone app and calendar ---------- */
const WXI={sun:['...y...','.y.y.y.','..yyy..','yyyyyyy','..yyy..','.y.y.y.','...y...'],cloud:['.......','..ww...','.wwwww.','wwwwwww','wwwwwww','.......','.......'],
  rain:['..ww...','.wwwww.','wwwwwww','.......','.b.b.b.','b.b.b..','.......'],storm:['..gg...','.ggggg.','ggggggg','...y...','..yy...','...y...','..y....'],
  snow:['w..w..w','.w.w.w.','..www..','wwwwwww','..www..','.w.w.w.','w..w..w'],heat:['...o...','.o.o.o.','..ooo..','ooooooo','..ooo..','.o.o.o.','...o...']};
const WXP={y:'#ffd23f',w:'#e8eef4',b:'#5fb7f0',g:'#8a94a6',o:'#ff8a3d'};
const wxIcon={};for(const k in WXI){const c=document.createElement('canvas');c.width=c.height=7;const g=c.getContext('2d');WXI[k].forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!='.'){g.fillStyle=WXP[ch];g.fillRect(x,y,1,1)}}));wxIcon[k]=c.toDataURL()}
const wxEl=document.createElement('div');wxEl.className='wxline';document.getElementById('clock').parentNode.after(wxEl);let wxSig='';
function renderWxLine(){const w=wxNow(),sig=w.kind+w.falling+w.hi+w.season+S.day;if(sig==wxSig)return;wxSig=sig;
  wxEl.innerHTML=`<img src="${wxIcon[w.kind]}" alt=""><span>${WX[w.kind]}${w.falling?' now':''} · ${w.hi}°F</span><small>${SEASONS[w.season].n}, day ${seasonDay(S.day)}</small>`}
addEventListener('load',()=>{
  if(typeof phoneApp=='function')phoneApp({id:'weather',n:'Weather',c:'#8fd3ff',ch:'☁',render:()=>{const w=wxNow();
    return `<div class="pwx"><img src="${wxIcon[w.kind]}" alt=""><h4>${w.hi}°F</h4><p>${WX[w.kind]}${w.falling?', right now':''}</p><p class="pnote">${SEASONS[w.season].n}, day ${seasonDay(S.day)} of ${SEASON_LEN}</p>
      <p class="pnote">${wxTip(w)}</p></div><div class="plist">${[1,2,3,4,5].map(i=>{const d=wxDay(S.day+i);return `<div class="pcal"><b>${DOW[(S.day+i-1)%7]}<small>Day ${S.day+i}</small></b><span><i style="--c:#8fd3ff"><img class="wxi" src="${wxIcon[d.kind]}" alt=""> ${esc(wxLabel(d))}, ${d.hi}°F</i></span></div>`}).join('')}</div>`}});
  if(typeof CAL_EXTRA!='undefined')CAL_EXTRA.push((d,w)=>{const x=wxDay(d),sd=seasonDay(d);return sd==1?['#8fd3ff',`First day of ${SEASONS[x.season].n}`]:['rain','storm','snow','heat'].includes(x.kind)?['#8fd3ff',wxLabel(x)]:null})});
function wxTip(w){return w.kind=='rain'||w.kind=='storm'?'Rain waters the garden for you. Leo gets gloomy (and soaked if he’s outside). Roads are slick.':w.kind=='snow'?'Snow is fun to play in, but the roads are icy.':w.kind=='heat'?'Hot! Leo gets sweaty fast and tires more easily.':w.season==3?'The garden is dormant in winter.':w.kind=='sun'?'A nice day to be outside.':'Grey skies make Leo a little gloomy.'}
const wxStyle=document.createElement('style');wxStyle.textContent=`.wxline{display:flex;align-items:center;gap:8px;margin:-6px 0 12px;flex-wrap:wrap}.wxline img{width:21px;height:21px;image-rendering:pixelated}.wxline small{color:var(--soft);font-size:17px;margin-left:auto}
.pwx{display:grid;justify-items:center;text-align:center;gap:2px}.pwx img{width:56px;height:56px;image-rendering:pixelated}.pwx h4{margin:0;font-family:'Press Start 2P',monospace;font-size:20px;font-weight:400}.pwx p{margin:0}
.wxi{width:14px;height:14px;image-rendering:pixelated;vertical-align:-2px}`;document.head.appendChild(wxStyle);
