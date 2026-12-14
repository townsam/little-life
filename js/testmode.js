// Test mode: snapshot the real game, then roam freely (teleport anywhere, change the clock, needs and money
// stay topped up). Nothing is saved while it's on, and turning it off restores the snapshot exactly.
let testMode=false,testSnap=null,testFreeze=false;
const TP=[['home','Home'],['office','Gridline Corp (office job)'],['club','The Rusty Anchor (music job)'],['diner','Sunny Side Diner (chef job)'],['grocery','FreshCo Market'],
  ...MALL_FLOORS.map((F,i)=>['mall'+(i+1),`Mall floor ${i+1}: ${F.n}`])];
function teleport(k){hideMenu();pop.hidden=true;queue=[];guy.pose=null;guy.carry=null;guy.path=[];guy.hide=0;lift=null;escS=null;drive={phase:null};cut=null;dg=null;rush=null;mode='play';
  const park=sc=>{guy.x=PARK[sc].gx;guy.y=PARK[sc].gy;guy.dir='right'},job=kind=>{if(!S.job||S.job.kind!=kind)S.job={kind,lvl:0,perf:50};S.worked=S.day};
  if(k=='home'){setScene('home');day=null;npcs=[];guy.x=21*T+8;guy.y=4*T+12;guy.dir='down'}
  else if(k=='office'){job('office');setScene('office');newDay();park('office')}
  else if(k=='club'){job('music');setScene('club');newClubDay();park('club')}
  else if(k=='diner'){job('chef');setScene('diner');newDinerDay();park('diner')}
  else if(k=='grocery'){setScene('grocery');day=null;cart=[];npcs=groceryNPCs();GROCERY.at=S.min;park('grocery')}
  else{const f=+k.slice(4);day=null;mallLift=f;PLACES.mall.at=S.min;gotoFloor(f);if(f==1)park('mall1');else{guy.x=ELEV[0]*T+8;guy.y=(ELEV[1]+2)*T+12;guy.dir='down'}}
  cam.follow=true;const [cx,cy]=camTarget();cam.x=cx;cam.y=cy;toast(`Teleported to ${TP.find(t=>t[0]==k)[1]}.`)}
function startTest(){if(testMode)return;if(scene!='home'||mode!='play'){toast('Head home first. Test mode starts and ends at home.');return}
  testSnap={S:JSON.stringify(S),x:guy.x,y:guy.y,dir:guy.dir,speed};testMode=true;testFreeze=false;cancelAll();toast('Test mode on. Nothing is saved until you turn it off, and then everything goes back the way it was.');renderTest()}
function endTest(){if(!testMode)return;wxForce=null;wxForceSeason=null;teleport('home');S=JSON.parse(testSnap.S);guy.x=testSnap.x;guy.y=testSnap.y;guy.dir=testSnap.dir;cart=[];testMode=false;testFreeze=false;setSpeed(testSnap.speed||1);testSnap=null;
  for(const k in EXTRA){const i=HOME_OBJS.indexOf(EXTRA[k]);if(!UP(k)&&i>=0)HOME_OBJS.splice(i,1)}placeExtras();rebuild();toast('Test mode off. Your game is back exactly where you left it.');renderTest()}
// Called at the top of every sim tick.
function testTick(){if(!testMode)return;for(const k in S.need)S.need[k]=100;S.money=Math.max(S.money,9999)}
function setClock(h){S.min=Math.round(h*60);toast(`Clock set to ${fmtTime(S.min)} ${DOW[dow()]}.`)}
const testCard=document.createElement('section');testCard.className='card testcard';testCard.hidden=true;
document.querySelector('.card').after(testCard);
const testBadge=document.createElement('div');testBadge.className='testbadge';testBadge.textContent='TEST MODE';testBadge.hidden=true;cv.parentNode.appendChild(testBadge);
function renderTest(){$('testbtn').setAttribute('aria-pressed',testMode);$('testbtn').textContent=testMode?'Test mode on':'Test mode';testCard.hidden=!testMode;testBadge.hidden=!testMode;if(!testMode)return;
  testCard.innerHTML=`<h2>Test mode</h2><p class="sub">Needs stay full, money stays topped up, and nothing is saved. Turning it off restores your game.</p>
   <label class="tlab">Go to <select id="tpsel">${TP.map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('')}</select></label><button class="btn primary" id="tpgo">Teleport</button>
   <div class="row tgrid">${[[8,'8 AM'],[10.5,'10:30'],[12,'Noon'],[17,'5 PM'],[19.75,'7:45 PM'],[22,'10 PM']].map(([h,l])=>`<button class="btn" data-h="${h}">${l}</button>`).join('')}</div>
   <div class="row tgrid"><button class="btn" id="tplus">+1 hour</button><button class="btn" id="tday">Next day</button><button class="btn" id="tfreeze" aria-pressed="${testFreeze}">${testFreeze?'Clock frozen':'Freeze clock'}</button></div>
   <label class="tlab">Weather <select id="twx">${[['','Normal'],...Object.entries(WX)].map(([k,n])=>`<option value="${k}"${(wxForce||'')==k?' selected':''}>${n}</option>`).join('')}</select></label>
   <label class="tlab">Season <select id="tseason">${[['','Normal'],...SEASONS.map((s,i)=>[i,s.n])].map(([k,n])=>`<option value="${k}"${String(wxForceSeason??'')==String(k)?' selected':''}>${n}</option>`).join('')}</select></label>
   <label class="tlab">Jump to a holiday <select id="thol"><option value="">Pick one…</option>${HOLIDAYS.map(h=>`<option value="${h.id}">${h.n}</option>`).join('')}</select></label>
   <button class="btn" id="tend">Turn off and restore</button>`;
  $('thol').onchange=e=>{const h=HOLIDAYS.find(x=>x.id==e.target.value);if(!h)return;let d=S.day;while(!(seasonOf(d)==h.se&&seasonDay(d)==h.d))d++;S.day=d;S.min=Math.max(S.min,8*60);toast(`It’s ${h.n} (day ${d}).`);e.target.value=''};
  $('twx').onchange=e=>{wxForce=e.target.value||null;toast(`Weather: ${wxForce?WX[wxForce]:'normal'}.`)};
  $('tseason').onchange=e=>{wxForceSeason=e.target.value===''?null:+e.target.value;toast(`Season: ${wxForceSeason==null?'normal':SEASONS[wxForceSeason].n}.`)};
  $('tpgo').onclick=()=>teleport($('tpsel').value);
  testCard.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>setClock(S.min>=0?+b.dataset.h:0));
  $('tplus').onclick=()=>{S.min+=60;while(S.min>=1440){S.min-=1440;S.day++}toast(`Clock: ${fmtTime(S.min)}`)};
  $('tday').onclick=()=>{S.day++;toast(`It’s ${DOW[dow()]} now.`)};
  $('tfreeze').onclick=()=>{testFreeze=!testFreeze;renderTest()};$('tend').onclick=endTest}
$('testbtn').onclick=()=>testMode?endTest():startTest();
renderTest();
