// The town: places you can drive to, the town map (opened from the car) and the shared trip plumbing.
/* Each errand place registers itself in PLACES with a scene, hours, drive time and hooks
   (arrive, arrived, tick, auto, today, objective, npcMenu). Job sites are drawn on the map too. */
const PLACES={};
let tripTo='work',tripMins=null;
const placeAt=sc=>Object.values(PLACES).find(p=>p.scene==sc||p.scenes&&p.scenes.includes(sc));
const tripName=()=>tripTo=='work'?JOB().place:tripTo=='home'?'home':PLACES[tripTo].n;
const isOpen=(p,t=S.min)=>{if(testMode)return true;const m=((t%1440)+1440)%1440;return m>=p.open&&m<p.close-30};
const arriveAt=late=>tripTo=='work'?arriveWork(late):PLACES[tripTo].arrive(late);
// Shared arrival for errand places: set the scene, pass the drive time, then roll into the lot.
function arrivePlace(key,late){const p=PLACES[key],m=p.mins+late;setScene(p.scene);applyDecay(m);S.min+=m;day=null;npcs=p.npcs?p.npcs():[];
  queue=[];guy.pose=null;guy.carry=null;guy.path=[];mode='arrive';drive=Object.assign({phase:'arrive1',hx:-60,v:130,cx:100,cy:300},PARK[p.scene],{hy:PARK[p.scene].street});cam.follow=true;
  const [cx,cy]=camTarget();cam.x=cx;cam.y=cy}

/* ---- town map ---- */
// Positions on the 320x192 map canvas. Job sites come from JOBS; errand places from PLACES.
const MAPPIN={home:[52,58],office:[250,40],music:[268,150],chef:[150,150],grocery:[92,128],mall:[196,86],pets:[40,160]};
const SOON={mall:{n:'Riverside Mall',d:'Opening soon: clothes, electronics, furniture, a food court and an arcade.'},pets:{n:'Paws & Claws',d:'Opening soon: a pet store where you can adopt a dog or cat.'}};
let mapSel=null;
function mapEntries(){const here=scene,fromHome=here=='home',L=[];
  L.push({k:'home',n:'Home',sub:fromHome?'You are here':'Your house',ok:!fromHome,go:g=>startLeave(g,'home')});
  for(const k of Object.keys(JOBS)){const J=JOBS[k],mine=S.job&&jobKind()==k,items=mine&&fromHome?carWorkItems():[],ok=items.length>1;
    L.push({k,n:J.place,sub:mine?(ok?'Your job · '+J.sched:'Your job · '+(items[0]?items[0][0].replace(/^.*\(|\)$/g,''):'drive there from home')):'Not your job',ok:ok&&mine,job:1,go:g=>startDrive(g,'work')})}
  for(const k in PLACES){const p=PLACES[k],cur=p.scene==here,open=isOpen(p,S.min+p.mins);
    L.push({k,n:p.n,sub:cur?'You are here':open?`Open ${fmtTime(p.open)}–${fmtTime(p.close)} · ${p.mins} min drive`:`Closed (open ${fmtTime(p.open)}–${fmtTime(p.close)})`,ok:!cur&&open,go:g=>fromHome?startDrive(g,k):startLeave(g,k),d:p.d})}
  for(const k in SOON)if(!PLACES[k])L.push({k,n:SOON[k].n,sub:'Coming soon',ok:false,d:SOON[k].d});
  return L}
function drawTownMap(cv){const g0=G;G=cv.getContext('2d');const e=mapEntries(),t=now;
  P(0,0,320,192,'#6fb24a');for(let i=0;i<60;i++){const x=(i*53)%320,y=(i*97)%192;P(x,y,2,1,'#5c9c3b')}
  // river and park
  for(let y=0;y<192;y+=2){const x=118+Math.sin(y/22)*10;P(x,y,14,2,'#4fa3d8')}
  P(12,96,46,30,'#5fae6a');for(const [x,y] of [[18,102],[30,110],[44,100],[24,118],[48,116]]){P(x,y,8,7,'#3f8f3f');P(x+3,y+7,2,3,'#6b4226')}
  // roads
  const road=(x,y,w,h)=>{P(x,y,w,h,'#4b4b55');if(w>h)for(let i=x+4;i<x+w;i+=12)P(i,y+h/2-1,6,1,'#e8c547');else for(let i=y+4;i<y+h;i+=12)P(x+w/2-1,i,1,6,'#e8c547')};
  road(0,74,320,10);road(0,138,320,10);road(70,0,10,192);road(176,0,10,192);road(282,0,10,192);
  for(const x of [120,123,126])P(x,74,2,10,'#8a6a4a');for(const x of [120,123,126])P(x,138,2,10,'#8a6a4a');
  // houses dotted around
  for(const [x,y,c] of [[14,20,'#d9663f'],[28,40,'#2f86c9'],[96,18,'#c8a26a'],[150,30,'#9b6fc9'],[210,16,'#e85a8a'],[300,100,'#5fae6a'],[230,166,'#d9663f'],[96,170,'#2f86c9']]){P(x,y+4,12,9,c);P(x-1,y,14,5,'#6b4226');P(x+4,y+8,3,5,'#3a2a20')}
  const bld={home:'#d9663f',office:'#7a8088',music:'#8a2f5f',chef:'#c0392b',grocery:'#3fa88f',mall:'#e8c547',pets:'#9b6fc9'};
  for(const x of e){const [px,py]=MAPPIN[x.k]||[0,0],c=bld[x.k]||'#888',soon=x.sub=='Coming soon';
    P(px-12,py-10,24,16,soon?'#9a968e':c);P(px-12,py-10,24,3,'rgba(255,255,255,.25)');for(let i=0;i<3;i++)P(px-9+i*7,py-4,4,4,soon?'#bdb8af':'#ffe28a');P(px-2,py+1,4,5,'#3a2a20');
    if(soon){P(px-13,py+4,26,2,'#ffb84a');for(let i=0;i<26;i+=6)P(px-13+i,py+4,3,2,'#2b2b2b')}
    const lab=x.n.toUpperCase().replace(/[^A-Z ]/g,'').replace(/^THE /,'').split(' ').slice(0,2).join(' ');
    const w=lab.length*4+3;P(px-w/2,py+8,w,8,'rgba(26,13,32,.85)');pixText(lab,px,py+10,x.k==mapSel?'#ffd23f':soon?'#bdb8af':'#fff',true)}
  // you-are-here marker
  const cur=e.find(x=>x.sub=='You are here');if(cur){const [px,py]=MAPPIN[cur.k],b=Math.round(Math.sin(t*5)*2);P(px-3,py-22+b,7,7,'#ffd23f');P(px-1,py-15+b,3,3,'#ffd23f');P(px-1,py-20+b,3,3,'#e04a3a')}
  if(mapSel){const [px,py]=MAPPIN[mapSel];P(px-14,py-12,28,1,'#ffd23f');P(px-14,py+6,28,1,'#ffd23f');P(px-14,py-12,1,19,'#ffd23f');P(px+13,py-12,1,19,'#ffd23f')}
  G=g0}
function openMap(){mode='map';pop.hidden=false;popin.className='desk';mapSel=null;renderMap()}
function renderMap(){const e=mapEntries(),sel=e.find(x=>x.k==mapSel);
  popin.innerHTML=`<div class="wbar"><b>Town map</b><span>${DOW[dow()]} · ${fmtTime(S.min)}</span><button class="btn" id="mclose">Stay here</button></div>
  <div class="townmap"><canvas id="mapcv" width="320" height="192" aria-label="Map of the town"></canvas>
   <div class="places">${e.map(x=>`<button class="place${x.k==mapSel?' on':''}" data-k="${x.k}"${x.ok?'':' aria-disabled="true"'}><b>${esc(x.n)}</b><small>${esc(x.sub)}</small></button>`).join('')}
   <div class="mapgo">${sel?`<p>${esc(sel.d||sel.n)}</p>`:'<p class="sub">Pick a place on the map or in the list.</p>'}
    <div class="row"><button class="btn primary" id="mgo"${sel&&sel.ok?'':' disabled'}>Drive there</button><button class="btn" id="mgame"${sel&&sel.ok?'':' disabled'}>Drive yourself</button></div></div></div></div>`;
  const cv=$('mapcv');drawTownMap(cv);
  cv.onclick=ev=>{const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)*320/r.width,y=(ev.clientY-r.top)*192/r.height;let best=null,bd=22;
    for(const k in MAPPIN){if(!e.some(v=>v.k==k))continue;const [px,py]=MAPPIN[k],d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=k}}if(best){mapSel=best;sfx('blip');renderMap()}};
  popin.querySelectorAll('.place').forEach(b=>b.onclick=()=>{mapSel=b.dataset.k;sfx('blip');renderMap()});
  $('mclose').onclick=()=>{pop.hidden=true;mode='play'};
  const go=game=>{if(!sel||!sel.ok)return;pop.hidden=true;mode='play';sel.go(game)};$('mgo').onclick=()=>go(false);$('mgame').onclick=()=>go(true)}
const mapItem=()=>['Open the town map',()=>A('Town map',[go(O(scene=='home'?'car':'mycar')),{t:'fn',f:openMap}])];
