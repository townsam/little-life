// Daily tasks, events, arriving and leaving, and drive animations.
/* ---- the workday ---- */
const VENDORS=['Acme Paper Co.','Blue Ridge Supply','Tri-State Toner','Queen City Coffee','Buckeye Office','Lakeside Linens','Northgate Print','Riverbend Movers'];
const MEMOS=['Hi team, the quarterly report is due Friday. Please send your numbers to Dana by Thursday at noon. Thanks!','Reminder: the break room fridge gets cleaned out at 5 PM today. Label anything you want to keep.','Great work on the Buckeye account this week. Pizza is on me at lunch tomorrow.','The printer in the copy room is out of toner again. A new cartridge has been ordered.','Please submit your timesheets before you leave on Friday afternoon. Late sheets delay payroll.','Gus says the Wi-Fi will be down from noon to 12:15. Please plan your cat videos accordingly.'];
function invoiceTask(){const PR=[4.5,12,7.25,19.99,3.4,26,9.75,15.5],cells={A1:'Vendor',B1:'Qty',C1:'Unit price',D1:'Total',A5:'Grand total'},targets={};let sum=0;
  const inv=shuffle(VENDORS).slice(0,3).map((v,i)=>{const q=2+(Math.random()*22|0),p=pick(PR),r=i+2;cells['A'+r]=v;targets['B'+r]=q;targets['C'+r]=p;targets['D'+r]=+(q*p).toFixed(2);sum+=q*p;return{v,q,p,n:4100+(Math.random()*900|0)}});
  targets.D5=+sum.toFixed(2);
  return{app:'g',title:'Enter this week’s invoices',file:'invoices.grid',cells,lock:Object.fromEntries(Object.keys(cells).map(k=>[k,1])),targets,
    brief:'Copy each invoice’s quantity and unit price into the yellow cells, then fill in each Total and the Grand total. Formulas work: try <code>=B2*C2</code> and <code>=SUM(D2:D4)</code>.',
    papers:inv.map(x=>`<div class="paper"><b>${esc(x.v)}</b>Invoice #${x.n}<br>Qty: ${x.q}<br>Unit price: $${x.p.toFixed(2)}</div>`).join('')}}
function summaryTask(){const M=['Jan','Feb','Mar','Apr','May','Jun'],cells={A1:'Month',B1:'Sales'},targets={},v=M.map(()=>1200+(Math.random()*3800|0));
  M.forEach((m,i)=>{cells['A'+(i+2)]=m;cells['B'+(i+2)]=String(v[i])});cells.A8='Total';cells.A9='Average';cells.A10='Best month';
  const tot=v.reduce((a,b)=>a+b,0);targets.B8=tot;targets.B9=+(tot/6).toFixed(2);targets.B10=Math.max(...v);
  return{app:'g',title:'Half-year sales summary',file:'sales_h1.grid',cells,lock:Object.fromEntries(Object.keys(cells).map(k=>[k,1])),targets,
    brief:'The boss wants the numbers. Fill in the Total, Average and Best month. Try <code>=SUM(B2:B7)</code>, <code>=AVERAGE(B2:B7)</code> and <code>=MAX(B2:B7)</code>.'}}
function newDay(){const fri=dow()==4,r=Math.random(),memos=shuffle(MEMOS);
  day={tasks:[
    Object.assign({app:'s',title:'Type up the boss’s memo',file:'memo.doc',target:memos[0],text:''},{at:9*60,due:11*60,digital:1}),
    Object.assign(invoiceTask(),{at:9.5*60,due:12*60,digital:1}),
    {kind:'meeting',app:'m',title:'Standup meeting (conference room)',at:10*60+15,due:10*60+45},
    {kind:'print',app:'p',title:'Print the Q3 report for the boss',file:'q3_report.doc',at:11*60,due:14*60,digital:1},
    Object.assign(summaryTask(),{at:13*60,due:16*60,digital:1}),
    Object.assign({app:'s',title:'Type up an all-staff email',file:'all_staff.doc',target:memos[1],text:''},{at:14.5*60,due:17*60,digital:1})],
   punched:false,late:false,busy:0,busyPerf:0,checks:[],perfLog:0,rounds:[10*60,11.5*60,14*60,15.5*60],flags:{},
   cake:!fri&&r<.35,cakeFor:pick(['priya','dana','marcus','gus','rosa']),pizza:fri,drill:!fri&&r>=.35&&r<.55,arrive:S.min};
  makeNPCs()}
function officeTick(gm,before,d){if(!day)return;const t=S.min,f=day.flags,once=(k,c)=>{if(c&&!f[k]){f[k]=1;return true}return false};
  for(const n of npcs){if(!n.hold)moveNPC(n,d);think(n)}
  for(const k of day.tasks){
    if(!k.arrived&&t>=k.at){k.arrived=1;if(k.kind=='meeting')toast('Standup at 10:30 in the conference room. Don’t be late.');else toast(`New in your inbox: “${k.title}” (due ${fmtTime(k.due)})`)}
    if(k.arrived&&!k.done&&t>k.due){k.done=1;k.missed=1;k.score=0;bumpPerf(k.kind=='meeting'?-5:-2);toast(k.kind=='meeting'?'You missed the standup meeting (performance −5).':`Missed the deadline for “${k.title}”.`)}}
  if(once('punch',!day.punched&&t>=9.5*60))toast('Don’t forget to punch in at the time clock in the lobby!');
  if(once('lunch',t>=12*60))toast(day.pizza?'Lunch time! Friday pizza is in the conference room.':'Lunch time! The food truck is out front until 1:30.');
  if(day.pizza&&once('pizza',t>=12*60))day.pizzaOut=1;if(day.pizza&&once('pizzaGone',t>=13.5*60))day.pizzaGone=1;
  if(day.cake&&once('cake',t>=15*60)){day.cakeOut=1;toast(`It’s ${npc(day.cakeFor).name}’s birthday! There’s cake in the break room.`)}
  if(day.cake&&once('cakeGone',t>=16.5*60))day.cakeGone=1;
  if(day.drill&&once('drill',t>=14*60)){day.drillOn=1;toast('FIRE DRILL! Everyone out to the parking lot.');if(S.free){cancelAll();const a=acts.walk(21,22);a.auto=1;queue.push(a)}}
  if(day.drillOn){if(tileOf()[1]>=21)day.drillOK=1;if(t>=14.75*60){day.drillOn=0;if(day.drillOK)toast('Drill over. Back inside, everyone.');else{bumpPerf(-3);toast('You ignored the fire drill (performance −3).')}}}
  if(once('five',t>=17*60))toast('It’s 5 PM. Head to your car to go home.');
  if(guy.pose&&guy.pose.busy&&!guy.pose.end){day.busy+=gm;if(day.busy>=40){day.busy-=40;if(day.busyPerf<4){day.busyPerf++;bumpPerf(1)}}}
  const b=npc('boss');if(b&&(b.state=='round'||(b.state=='walk'&&b.next&&b.next.state=='round'))&&!day.inspected){const [bx,by]=tileN(b);if(Math.abs(bx-14)+Math.abs(by-14)<=2){day.inspected=1;inspect()}}}
function officeOverlay(){const p=guy.pose;
  if(p&&p.talk){const n=p.talk,who=(now*1.2|0)%2?n.head:HEAD;if(who){const [x,y]=who;P(x+3,y-12,12,8,'#1a0d20');P(x+4,y-11,10,6,'#fff');P(x+4,y-5,2,2,'#fff');for(let i=0;i<3;i++)P(x+6+i*3,y-9,1,1,i==((now*4|0)%3)?'#9b6fc9':'#c9bfa9')}}}
function arriveOffice(late){setScene('office');S.worked=S.day;S.shiftOpen=S.day;const t=drive.leave+commute()+late;applyDecay(t-S.min);S.min=t;newDay();
  queue=[];guy.pose=null;guy.carry=null;guy.path=[];mode='arrive';drive=Object.assign({phase:'arrive1',hx:-60,v:130,cx:100,cy:360},PARK.office,{hy:PARK.office.street});cam.follow=true;
  const [cx,cy]=camTarget();cam.x=cx;cam.y=cy;
  if(day.cake)toast(`Psst: it’s ${npc(day.cakeFor).name}’s birthday today.`);if(day.pizza)toast('It’s Friday. Pizza at lunch!')}
const PARK={office:{px:6*T,py:22*T,street:24*T,gx:9*T+8,gy:22*T+12},club:{px:6*T,py:17*T,street:19*T,gx:9*T+8,gy:17*T+12}};
const arriveWork=late=>jobKind()=='music'?arriveClub(late):jobKind()=='chef'?arriveDiner(late):arriveOffice(late);
function startLeave(game,dest='home'){const pl=placeAt(scene);tripTo=dest;tripMins=pl?pl.mins:null;sfx('engine');const k=PARK[scene];mode='out';drive=Object.assign({phase:'leave1',hx:k.px,hy:k.py,v:30,game,cx:k.px+24,cy:k.py+16},k)}
function finishHome(late){const m=(tripMins??commute())+late;tripMins=null;S.shiftOpen=0;applyDecay(m);S.min+=m;if(UP('car'))S.need.fun=clamp(S.need.fun+5);setScene('home');day=null;npcs=[];mode='play';drive={phase:null};
  queue=[];guy.pose=null;guy.carry=null;guy.path=[];guy.x=21*T+8;guy.y=4*T+12;guy.dir='right';cam.follow=true;const [cx,cy]=camTarget();cam.x=cx;cam.y=cy;toast(`${S.name} is home.`)}
function updateDrive(dt){if(mode=='esc')return updateEsc(dt);if(mode=='liftw'||mode=='lift'){updateLift(dt);liftWalk();return}
  if(mode=='out'||mode=='arrive'){const d=drive;
    if(d.phase=='down'){d.dy+=70*dt;d.cx=22*T+16;d.cy=48+d.dy+24;if(48+d.dy>=21*T-8){d.phase='right';d.hx=21*T+8;d.hy=21*T;d.v=50}}
    else if(d.phase=='right'){d.v+=160*dt;d.hx+=d.v*dt;d.cx=Math.min(d.hx+24,WW*T-160);d.cy=d.hy+16;if(d.hx>WW*T+30){d.phase=null;d.game?startDG('to'):(mode='cut',cut={t:0,dir:'to'})}}
    else if(d.phase=='arrive1'){d.v=Math.max(40,d.v-50*dt);d.hx+=d.v*dt;d.cx=d.hx+24;d.cy=d.hy;if(d.hx>=d.px){d.hx=d.px;d.phase='arrive2'}}
    else if(d.phase=='arrive2'){d.hy-=30*dt;d.cy=d.hy+16;if(d.hy<=d.py){d.phase=null;mode='play';guy.x=d.gx;guy.y=d.gy;guy.dir='right';const pl=placeAt(scene);if(pl){pl.arrived();return}if(scene=='club'){clubArrived();return}if(scene=='diner'){dinerArrived();return}const a=oacts.punch();a.auto=1;queue.push(a);toast('Welcome to Gridline Corp. Punch in at the time clock in the lobby.')}}
    else if(d.phase=='leave1'){d.hy+=30*dt;d.cy=d.hy+16;if(d.hy>=d.street){d.phase='leave2'}}
    else if(d.phase=='leave2'){d.v+=150*dt;d.hx+=d.v*dt;d.cx=Math.min(d.hx+24,WW*T-160);if(d.hx>WW*T+30){d.phase=null;const h=tripTo=='home';d.game?startDG(h?'home':'to'):(mode='cut',cut={t:0,dir:h?'home':'to'})}}}
  else if(mode=='cut'){cut.t+=dt;if(cut.t>=3.2){if(cut.dir=='to')arriveAt(0);else finishHome(0)}}
  else if(mode=='dgame')updateDG(dt)}
function drawCut(){const t=cut.t,home=cut.dir=='home',d=dark();G=X0;X0.setTransform(1,0,0,1,0,0);
  P(0,0,320,192,sky());P(0,96,320,44,'rgba(255,255,255,.12)');
  if(d<.2){P(250,26,14,14,'#fff2a8');P(252,24,10,18,'#fff2a8')}else{P(250,24,10,10,'#f4f0dc');P(253,23,8,8,sky())}
  for(let i=0;i<11;i++){const x=((i*34-t*14)%374+374)%374-34,hh=34+(i*29%5)*10;P(x,130-hh,30,hh,'#6c5a8a');P(x+4,130-hh+6,4,4,'#7d6b9b')}
  const C=['#d9663f','#2f86c9','#c8a26a','#5fae6a','#9b6fc9'];
  for(let i=0;i<9;i++){const x=((i*44-t*46)%396+396)%396-44,hh=44+(i*17%4)*13;P(x,140-hh,38,hh,C[i%5]);P(x,140-hh,38,3,'rgba(255,255,255,.2)');
    for(let wy=140-hh+7;wy<132;wy+=10)for(let wx=x+5;wx<x+34;wx+=10)P(wx,wy,5,5,d>.1?'#ffe28a':'#d8ecff')}
  for(let i=0;i<7;i++){const x=((i*56-t*90)%392+392)%392-56;P(x+8,124,3,16,'#6b4226');P(x,112,19,14,'#3f8f3f');P(x+3,108,13,6,'#4fa94a')}
  P(0,140,320,9,'#cfcac1');P(0,147,320,2,'#a39d93');P(0,149,320,43,'#4b4b55');
  for(let i=0;i<8;i++){const x=((i*48-t*210)%384+384)%384-48;P(x,169,24,3,'#e8c547')}
  const cx=116,cy=146+((t*10|0)%2);
  P(cx+2,cy+24,62,4,'rgba(0,0,0,.3)');const [cc,,cl]=carCols();P(cx,cy+6,64,14,cc);P(cx,cy+6,64,2,cl);P(cx+14,cy-6,34,13,cc);
  P(cx+17,cy-4,13,9,'#9fd3f0');P(cx+33,cy-4,12,9,'#9fd3f0');P(cx+35,cy-2,6,6,SKIN);P(cx+35,cy-3,6,2,HAIR);P(cx+34,cy-2,1,4,HAIR);
  P(cx+60,cy+8,4,3,'#fff7c0');P(cx,cy+8,3,3,'#ff7a6a');P(cx+30,cy+11,6,1,'#a93029');
  for(const wx of [cx+8,cx+44]){P(wx,cy+15,12,12,'#222');P(wx+4,cy+19,4,4,'#aaa')}
  if(d){X0.fillStyle=`rgba(20,12,50,${d})`;X0.fillRect(0,0,320,192)}
  X0.fillStyle='#fff';X0.font='8px "Press Start 2P", monospace';X0.textAlign='center';X0.fillText(home?'Heading home…':`Off to ${tripName()}…`,160,20);X0.textAlign='left'}
