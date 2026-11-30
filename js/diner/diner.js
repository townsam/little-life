// Sunny Side Diner: map, kitchen and dining room, crew and customers, the lunch-shift timeline and diner actions.
const DINER_MAP=(()=>{const W=30,row=f=>{let s='';for(let x=0;x<W;x++)s+=f(x);return s},r=['W'.repeat(W)];
  for(let y=1;y<=5;y++)r.push(row(x=>x==0||x==29?'W':y<=4&&x==26?'W':y==4&&x==28?'W':y==4&&x==27?'.':y<=3&&x>=27?'r':'i'));
  r.push(row(x=>x==20||x==6?'.':x>=9&&x<=13?'i':'W'));
  for(let y=7;y<=14;y++)r.push(row(x=>x==0||x==29?'W':'z'));
  r.push(row(x=>x==14||x==15?'.':'W'));r.push('s'.repeat(W));r.push('k'.repeat(W));r.push('k'.repeat(W));r.push('R'.repeat(W));r.push('R'.repeat(W));return r})();
SC.diner={map:DINER_MAP,objs:[],w:30,h:21,wins:[[19,0],[22,0]]};
Object.assign(PAPER,{i:'#e8e2d4',z:'#9fd6c8'});
PARK.diner={px:6*T,py:17*T,street:19*T,gx:9*T+8,gy:17*T+12};
const DINER_SEATS=[...[9,10,11,12,13,14,15,16].map(x=>[x,10,'up','sitUp']),...[[3,11],[7,11],[21,8],[25,8],[21,11],[25,11]].map(([x,y])=>[x,y,'down','sit'])];
function dinerDecor(){
  P(9*T,6*T,5*T,6,'#c0392b');for(let x=9*T;x<14*T;x+=8)P(x,6*T,4,6,'#fff');
  P(15*T,6*T+5,4*T,10,'#2b2b33');pixText('SUNNY SIDE',17*T,6*T+8,'#ffd23f',true);
  P(1*T+4,6*T+6,2*T,8,'#2b2b33');P(1*T+6,6*T+8,2*T-4,1,'#fff');P(1*T+6,6*T+11,2*T-8,1,'#fff');
  for(let x=9;x<=16;x++){P(x*T+4,10*T+3,8,8,'#c0392b');P(x*T+5,10*T+4,6,2,'#e8564a');P(x*T+7,10*T+11,2,5,'#999')}
  for(const [x,y] of [[3,12],[7,12],[21,9],[25,9],[21,12],[25,12]]){P(x*T+3,(y-1)*T+3,10,9,'#c0392b');P(x*T+3,(y+1)*T+3,10,9,'#c0392b');P(x*T+4,(y-1)*T+4,8,3,'#e8564a');P(x*T+4,(y+1)*T+4,8,3,'#e8564a')}
  for(const x of [6,9,12,15,18,21,24])P(x*T,17*T+3,1,28,'#e8e8e8')}

/* diner art */
function drawPrep(o){const X=o.x*T,Y=o.y*T,u=using(o);counter(X,Y,32);P(X+4,Y-5,12,6,'#c8a26b');P(X+5,Y-4,3,2,'#5fae6a');P(X+9,Y-4,3,2,'#e04a3a');if(u||day&&day.prepped){P(X+19,Y-5,4,4,'#5fae6a');P(X+24,Y-5,4,4,'#e04a3a');P(X+19,Y-1,9,1,'#ffd23f')}if(u)P(X+10+((now*10|0)%2)*2,Y-7,1,3,'#ddd')}
function drawGriddle(o){const X=o.x*T,Y=o.y*T,on=mode=='rush'||using(o);P(X,Y-8,48,24,'#5a5f66');P(X,Y-8,48,2,'#7a8088');P(X+2,Y-6,44,12,'#2b2b2b');P(X+3,Y-5,42,10,on?'#3a3a3a':'#333');
  if(on){P(X+6,Y-3,8,5,'#7a4a2e');P(X+18,Y-3,8,4,'#b5523b');P(X+30,Y-3,7,6,'#fff');P(X+32,Y-1,3,3,'#ffb84a')}P(X+2,Y+8,44,6,'#4a4f55');for(let i=0;i<4;i++)P(X+6+i*11,Y+10,3,2,on?'#e04a3a':'#2b2b2b')}
function drawFryer(o){const X=o.x*T,Y=o.y*T;P(X+1,Y-8,14,24,'#8a9198');P(X+2,Y-7,12,8,'#2b2b2b');P(X+3,Y-6,10,6,'#c89a2a');P(X+5,Y-10,6,3,'#666');P(X+2,Y+4,12,10,'#7a8088');P(X+4,Y+6,8,2,'#5a5f66')}
function drawDishPit(o){const X=o.x*T,Y=o.y*T,u=using(o);counter(X,Y,32);P(X+3,Y-5,26,7,'#9fb3bf');P(X+4,Y-4,24,5,'#7f97a5');P(X+14,Y-9,2,4,'#999');const n=day&&day.dishes!=null?Math.max(0,6-Math.floor(day.dishes/10)):6;for(let i=0;i<n;i++)P(X+5+i*4,Y-4-(i%2),3,3,'#fff');if(u)P(X+8+((now*8|0)%3)*4,Y-7,2,2,'#c8ecff')}
function drawPass(o){const X=o.x*T,Y=o.y*T,on=mode=='rush'||(day&&day.kind=='diner'&&S.min>=11*60&&S.min<14*60);P(X,Y+2,80,12,'#9aa3ab');P(X,Y+2,80,3,'#c9d3da');for(let i=0;i<4;i++){P(X+8+i*19,Y-6,10,3,'#555');if(on)P(X+9+i*19,Y-3,8,2,'rgba(255,170,60,.7)')}
  if(on)for(let i=0;i<3;i++){P(X+10+i*22,Y+4,10,5,'#fff');P(X+12+i*22,Y+5,6,3,['#7a4a2e','#ffd23f','#b5523b'][i])}}
function drawDinerCounter(o){const X=o.x*T,Y=o.y*T;P(X,Y+2,o.w*T,12,'#c0392b');P(X,Y,o.w*T,5,'#e8e2d4');P(X,Y+4,o.w*T,1,'#bdb3a0');P(X,Y+12,o.w*T,2,'#8a2a20');for(let i=0;i<o.w;i++){P(X+i*16+5,Y+6,6,4,'#d8433a')}P(X+20,Y-1,5,3,'#fff');P(X+70,Y-2,4,4,'#c8ecff')}
function drawDinerTable(o){const X=o.x*T,Y=o.y*T;P(X+3,Y+13,10,3,'rgba(0,0,0,.2)');P(X+7,Y+6,2,8,'#999');P(X+1,Y+1,14,7,'#e8e2d4');P(X+1,Y+1,14,2,'#c9d3da');P(X+3,Y+2,3,2,'#c0392b');P(X+10,Y+2,2,3,'#ffd23f')}
function drawRegister(o){const X=o.x*T,Y=o.y*T;P(X,Y+2,32,13,'#2b2b33');P(X,Y,32,4,'#e8e2d4');P(X+18,Y-6,10,8,'#7a8088');P(X+19,Y-5,8,3,'#7be08a');P(X+4,Y-3,8,5,'#ffd23f');P(X+5,Y-2,6,1,'#c0392b')}

/* crew */
const DINER_STAFF=[
 {id:'rita',name:'Rita',role:'Diner manager',look:{skin:'#f1c9a5',hair:'#c4572a',hs:'curly',s:'#5fd3b4',sd:'#3fa88f',p:'#2d2d38',glasses:1},seat:[18,12],face:'down',arrive:9.5*60,leave:16*60,boss:1},
 {id:'theo',name:'Theo',role:'Server',look:{skin:'#8d5a3b',hair:'#1a1a1a',hs:'short',s:'#f4f4f4',sd:'#d0d0d0',p:'#2b2b2b',tie:1},seat:[16,7],face:'up',arrive:10.25*60,leave:15.75*60,server:1},
 {id:'hank',name:'Hank',role:'Line cook',look:{skin:'#e8b88a',hair:'#7a7a7a',hs:'bald',stache:1,s:'#f4f4f4',sd:'#d0d0d0',p:'#3a3f5c'},seat:[11,2],face:'up',arrive:10*60,leave:15.5*60}];
Object.assign(CHAT,{rita:['Keep those plates hot and the coffee hotter.','We had a line out the door last Saturday.','You’re quick on that griddle. I noticed.'],
 theo:['Table six wants their eggs “barely scared.” Good luck.','I made eleven bucks in tips from one guy. Legend.','Ever notice nobody orders the soup?'],
 hank:['Fryer’s at 350. Don’t touch it.','Thirty years on this line. Seen it all.','Flip it once. Only once.']});
const DC=SC.diner.objs;
DC.push(
 {id:'dfridge',n:'Walk-in fridge',x:2,y:1,w:1,h:1,tall:1,draw:drawFridge},
 {id:'prep',n:'Prep counter',x:4,y:1,w:2,h:1,st:[4,2],tall:1,draw:drawPrep,menu:()=>[day&&day.prepped?['Prep is done',()=>null,true]:day&&day.rushDone?['Nothing left to prep today',()=>null,true]:['Prep the ingredients (easier rush)',dinerActs.prep]]},
 {id:'griddle',n:'Griddle',x:7,y:1,w:3,h:1,st:[8,2],tall:1,draw:drawGriddle,menu:griddleMenu},
 {id:'fryer',n:'Fryer',x:11,y:1,w:1,h:1,tall:1,draw:drawFryer},
 {id:'dclock',n:'Time clock',x:12,y:14,w:1,h:1,st:[12,13],draw:drawTimeclock,menu:()=>[[day&&day.punched?'Already clocked in':'Clock in',dinerActs.punch,!!(day&&day.punched)]]},
 {id:'dshelf',n:'Shelf',x:16,y:1,w:2,h:1,tall:1,draw:drawSupplies},
 {id:'staff',n:'Staff table',x:18,y:3,w:2,h:1,st:[18,4],draw:drawTable,menu:()=>[day&&day.rushDone&&!day.ate?['Eat the staff meal (free)',dinerActs.meal]:['Sit for a minute',dinerActs.sit]]},
 {id:'dtoilet',n:'Toilet',x:27,y:1,w:1,h:1,st:[27,2],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'dsink',n:'Sink',x:28,y:1,w:1,h:1,st:[28,2],tall:1,draw:drawSink,menu:()=>[['Wash hands',dinerActs.wash]]},
 {id:'dishpit',n:'Dish pit',x:24,y:1,w:2,h:1,st:[24,2],tall:1,draw:drawDishPit,menu:()=>[['Wash dishes',dinerActs.dishes]]},
 {id:'pass',n:'Order window',x:9,y:6,w:5,h:1,draw:drawPass},
 {id:'dcounter',n:'Counter',x:9,y:9,w:8,h:1,draw:drawDinerCounter},
 ...[[3,12],[7,12],[21,9],[25,9],[21,12],[25,12]].map(([x,y],i)=>({id:'dt'+i,n:'Table',x,y,w:1,h:1,draw:drawDinerTable})),
 {id:'register',n:'Register',x:17,y:13,w:2,h:1,draw:drawRegister},
 {id:'djuke',n:'Jukebox',x:27,y:14,w:1,h:1,st:[26,14],tall:1,draw:drawJukebox,menu:()=>[buy('Play a song on the jukebox',1,dinerActs.jukebox)]},
 {id:'dplant1',n:'Plant',x:1,y:14,w:1,h:1,draw:drawPlant},{id:'dplant2',n:'Plant',x:28,y:7,w:1,h:1,draw:drawPlant},
 {id:'dlamp1',n:'Lamp',x:1,y:16,w:1,h:1,draw:drawLamp,lamp:1},{id:'dlamp2',n:'Lamp',x:28,y:16,w:1,h:1,draw:drawLamp,lamp:1},
 {id:'mycar',n:'Your car',x:6,y:17,w:3,h:2,st:[9,17],draw:drawMyCar,menu:()=>{const e=day&&!day.rushDone,l=e?'Leave before the rush (performance −12)':S.min<14.75*60?'Leave a little early (performance −3)':'Drive home';return[[l,()=>dinerActs.leave(false)],[l+' yourself (driving game)',()=>dinerActs.leave(true)]]}},
 {id:'dp1',x:12,y:17,w:3,h:2,c:'#2f86c9',cd:'#226a9f',draw:drawParked},{id:'dp2',x:21,y:17,w:3,h:2,c:'#e85a8a',cd:'#c94474',draw:drawParked});
function griddleMenu(){if(!day)return[];if(day.rushDone)return[[day.missed?'You missed the lunch rush':'Rush is done. Nice work!',()=>null,true]];
  return[S.min>=11.5*60?['Start the lunch rush!',dinerActs.rush]:['Start the lunch rush (tickets start at 11:30)',()=>null,true]]}

function dinerNpcMenu(n){if(n.crowd)return[['Say hi',()=>A('Say hi',[{t:'fn',f:()=>{toast(`Customer: “${pick(['Best hash browns in town.','Can I get more coffee?','My compliments to the chef!','Is the pie fresh today?','This place never changes. I love it.'])}”`);S.need.social=clamp(S.need.social+3)}}])]];const it=[['Chat',()=>oacts.talk(n,'chat')],['Tell a joke',()=>oacts.talk(n,'joke')]];
  if(n.boss)it.push(['Ask for a raise',()=>oacts.talk(n,'raise'),!!day.askedRaise]);return it}
function dinerOverlay(){if(!(mode=='rush'||guy.pose&&guy.pose.o&&guy.pose.o.id=='griddle'))return;for(let i=0;i<3;i++){const y=(now*14+i*9)%22;P(7*T+8+i*12+Math.sin(now*3+i)*2,1*T-8-y,2,2,`rgba(255,255,255,${.5-y/50})`)}}

/* diner day */
function newDinerDay(){const lvl=S.job.lvl;day={kind:'diner',punched:false,prepped:false,rushDone:false,missed:false,ate:false,dishes:0,dishPerf:0,perfLog:0,flags:{},tasks:[],checks:[]};
  npcs=DINER_STAFF.map(b=>Object.assign({},b,{x:14*T+8,y:15*T-4,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null,seatPose:poseAt(b.seat[0],b.seat[1],b.face)}));
  const N=Math.min(DINER_SEATS.length,8+lvl*2),seats=shuffle(DINER_SEATS.slice());
  for(let i=0;i<N;i++){const sk=pick(['#f2c48d','#c68863','#8d5a3b','#e8b88a','#f1c9a5','#5e3a24']),sh=pick(['#2f86c9','#e04a3a','#5fae6a','#ffd23f','#9b6fc9','#ececec','#e85a8a','#55606e']),a=11*60+Math.random()*90;
    npcs.push({id:'cust'+i,crowd:1,name:'Customer',look:{skin:sk,hair:pick(['#1a1a1a','#4a2c1a','#d4a12e','#c4572a','#b9b9b9']),hs:pick(['short','long','curly','bald']),s:sh,sd:sh,p:pick(['#2d2d38','#3a3f5c','#55606e'])},
      seat:seats[i],arrive:a,leave:a+40+Math.random()*35,x:14*T+8,y:15*T-4,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null})}
  for(const n of npcs)if(!n.crowd&&S.min>=n.arrive&&S.min<n.leave){n.present=1;n.x=n.seat[0]*T+8;n.y=n.seat[1]*T+12;n.state='seat';n.pose=n.seatPose}}
function dinerThink(n){const t=S.min;if(n.hold)return;
  if(n.state=='walk'){if(!n.path.length){n.state=n.next.state;n.pose=n.next.pose;n.until=n.next.until;if(n.state=='gone')n.present=0}return}
  if(n.state=='away'){if(t>=n.arrive&&t<n.leave){n.present=1;n.x=14*T+8;n.y=15*T-4;if(n.crowd){const [x,y,f,k]=n.seat;send(n,x,y,'seat',k=='sit'?{kind:'sit',face:'down',at:[x*T+8,y*T+12]}:poseAt(x,y,f,k),0)}else send(n,n.seat[0],n.seat[1],'seat',n.seatPose,t+20)}return}
  if(n.state=='gone')return;
  if(t>=n.leave){send(n,14,14,'gone',null,0);return}
  if(n.server&&n.state=='seat'&&t>=11*60&&t<14.5*60&&t>=n.until){const [x,y]=pick([[11,7],[12,7],[20,10],[24,10],[5,12],[13,11]]);n.until=t+6+Math.random()*8;send(n,x,y,'seat',poseAt(x,y,'up'),n.until)}
  if(n.server&&n.state=='seat'&&t>=14.5*60&&n.goalXY&&(n.goalXY[0]!=n.seat[0]||n.goalXY[1]!=n.seat[1]))send(n,n.seat[0],n.seat[1],'seat',n.seatPose,t+30)}
function arriveDiner(late){setScene('diner');S.worked=S.day;S.shiftOpen=S.day;const t=drive.leave+commute()+late;applyDecay(t-S.min);S.min=t;newDinerDay();
  queue=[];guy.pose=null;guy.carry=null;guy.path=[];mode='arrive';drive=Object.assign({phase:'arrive1',hx:-60,v:130,cx:100,cy:300},PARK.diner,{hy:PARK.diner.street});cam.follow=true;
  const [cx,cy]=camTarget();cam.x=cx;cam.y=cy}
function dinerArrived(){const a=dinerActs.punch();a.auto=1;queue.push(a);toast('Welcome to the Sunny Side. Clock in by the door, prep in the kitchen, and be on the griddle when the lunch rush hits at 11:30.')}
function dinerTick(gm,before,d){if(!day||day.kind!='diner')return;const t=S.min,f=day.flags,once=(k,c)=>{if(c&&!f[k]){f[k]=1;return true}return false};
  for(const n of npcs){if(!n.hold)moveNPC(n,d);dinerThink(n)}
  if(once('open',t>=11*60))toast('The diner is open. Customers are coming in.');
  if(once('rush',t>=11.5*60&&!day.rushDone)){toast('Tickets are piling up! Get on the griddle.');if(S.free&&queue[0]&&queue[0].auto&&!/toilet/i.test(queue[0].label))cancelAll();if(S.free&&!queue.length)dinerAuto()}
  if(!day.rushDone&&t>=13.75*60){day.rushDone=1;day.missed=1;bumpPerf(-12);S.rel.rita=clamp((S.rel.rita||0)-8);toast('Hank had to cover the whole rush. Rita is not happy (performance −12).')}
  if(guy.pose&&guy.pose.wash&&day.rushDone){day.dishes+=gm;if(day.dishes>=30*(day.dishPerf+1)&&day.dishPerf<3){day.dishPerf++;bumpPerf(1)}}
  if(once('done',t>=15*60))toast('Shift’s over. Head to your car when you’re ready.')}
function dinerToday(){const r=day.rush,row=(a,b,c)=>`<li class="${c||''}"><span>${a}</span><small>${b}</small></li>`;
  return row('Clock in',day.punched?'done':'by 10:45 AM',day.punched?'done':'')+row('Prep ingredients',day.prepped?'done':'before the rush',day.prepped?'done':'')+
    row('Lunch rush on the griddle',day.missed?'missed':r?Math.round(r.acc*100)+'%':'from 11:30 AM',day.missed?'miss':r?'done':'')+(r?row('Staff meal',day.ate?'done':'free',day.ate?'done':'')+row('Wash dishes',day.dishPerf?day.dishPerf+' loads':'optional',day.dishPerf?'done':''):'')+row('Head home','after 3 PM')}

/* diner actions */
const DO=id=>SC.diner.objs.find(o=>o.id==id);
const dinerActs={
 punch:()=>{const c=DO('dclock');return A('Clock in',[go(c),use(c,{dur:1,end:()=>{if(day.punched)return;day.punched=1;day.punchAt=S.min;day.late=S.min>10.75*60;if(day.late)bumpPerf(-3);toast(day.late?'Clocked in late (performance −3).':'Clocked in. Prep the ingredients before the rush.')}})])},
 prep:()=>{const p=DO('prep');return A('Prep ingredients',[go(p),use(p,{dur:15,cskill:.013,fx:{fun:.2},end:()=>{day.prepped=1;toast('Prep done. The rush will go a little easier.')}})])},
 rush:()=>{const g=DO('griddle');return A('Lunch rush',[go(g),use(g,{dur:1,end:openRush})])},
 meal:()=>{const s=DO('staff');return A('Staff meal',[go(s),use(s,{pose:'sitUp',eat:1,dur:15,fx:{hunger:3.5,social:.5},end:()=>{day.ate=1}})])},
 sit:()=>{const s=DO('staff');return A('Take a seat',[go(s),use(s,{pose:'sitUp',dur:10,fx:{energy:.3}})])},
 dishes:()=>{const d=DO('dishpit');return Object.assign(A('Wash dishes',[go(d),use(d,{wash:1,busy:1,dur:90,fx:{hygiene:-.05,fun:-.05}})]),{soft:1})},
 wash:()=>{const s=DO('dsink');return A('Wash hands',[go(s),use(s,{dur:3,fx:{hygiene:3}})])},
 jukebox:()=>{const j=DO('djuke');return A('Jukebox',[go(j),use(j,{face:'right',dur:6,start:()=>S.money-=1,fx:{fun:1.2}})])},
 leave:game=>{const c=DO('mycar');return A('Head home',[go(c),{t:'fn',f:()=>dinerReport(game)}])}};
function dinerAuto(){idle=0;if(!day)return;const n=S.need,t=S.min,q=a=>{a.auto=1;queue.push(a)};
  const busy=t>=11.5*60&&!day.rushDone;for(const k of ['bladder','hygiene','hunger','energy'])if(n[k]<25&&!busy){if(k=='bladder')return q(oacts.toilet(DO('dtoilet')));if(k=='hygiene')return q(dinerActs.wash());if(k=='hunger'&&day.rushDone&&!day.ate)return q(dinerActs.meal());if(k=='energy')return q(dinerActs.sit())}
  if(!day.punched)return q(dinerActs.punch());
  if(!day.rushDone&&t>=11.5*60)return q(dinerActs.rush());
  if(!day.prepped&&!day.rushDone)return q(dinerActs.prep());
  if(day.rushDone&&!day.ate)return q(dinerActs.meal());
  if(t>=15.25*60)return q(dinerActs.leave(false));
  q(day.rushDone?dinerActs.dishes():dinerActs.sit())}
function dinerReport(game){mode='report';pop.hidden=false;popin.className='desk small';const r=day.rush,lvl=S.job.lvl;
  if(!day.rushDone){day.rushDone=1;day.missed=1;bumpPerf(-12)}
  const early=S.min<14.75*60&&!day.missed;if(early)bumpPerf(-3);
  const hours=day.punched?Math.min(4.5,Math.max(0,(S.min-day.punchAt)/60)):0,pay=Math.round(career()[lvl].pay*hours);S.money+=pay;
  let note='';if(S.job.perf>=100&&lvl<career().length-1)note=promote();else if(S.job.perf<=0)note=`Rita had to let ${S.name} go. Look for a new job on the computer at home.`;
  const row=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  popin.innerHTML=`<div class="wbar"><b>Shift report</b><span>${DOW[dow()]} · ${fmtTime(S.min)}</span></div><div class="summary"><h3>${day.missed?'Missed the rush.':r.acc>=.85?'Kitchen legend!':r.acc>=.6?'Good shift.':'Rough shift.'}</h3><table>
   ${day.missed?row('Lunch rush','missed (−12)'):row('Orders served',r.good+(r.auto?' (autopilot)':''))+row('Customers who gave up',r.missed)+row('Tips',`$${r.tips}`)}
   ${row('Hours',hours.toFixed(1))}${row('Wages',`$${pay}`)}${day.late?row('Late','−3'):''}${early?row('Left early','−3'):''}${day.prepped?row('Prepped','+1'):''}${day.dishPerf?row('Dishes','+'+day.dishPerf):''}</table>
   <p>Performance ${day.perfLog>=0?'+':''}${day.perfLog} today (now ${S.job.perf}%) · Cooking skill ${Math.floor(cookSkill())}</p>${note?`<p class="promo">${esc(note)}</p>`:''}<button class="btn primary" id="home">Head home</button></div>`;
  if(S.job.perf<=0)S.job=null;
  $('home').onclick=()=>{pop.hidden=true;startLeave(game)};$('home').focus()}
