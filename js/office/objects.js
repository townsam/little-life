// Coworker data and the office furniture list with menus.
/* ---- coworkers ---- */
const STAFF=[
 {id:'priya',name:'Priya',role:'Data analyst',look:{skin:'#c68863',hair:'#1f1410',hs:'long',s:'#2f9e6a',sd:'#227a52',p:'#2d2d38'},cube:[9,8],arrive:520,leave:1020,lunch:720,meet:[14,2],lunchSpot:[3,3,'down','sit'],err:[['coffee',.5],['cooler',.2],['rest',.3]],likes:'shop'},
 {id:'dana',name:'Dana',role:'Team lead',look:{skin:'#f1c9a5',hair:'#c4572a',hs:'long',s:'#7d5bc9',sd:'#6346a8',p:'#2d2d38'},cube:[13,8],arrive:515,leave:1030,lunch:725,meet:[15,2],lunchSpot:[4,3,'down','sit'],err:[['coffee',.3],['rest',.3],['copier',.4]],likes:'shop'},
 {id:'marcus',name:'Marcus',role:'Sales',look:{skin:'#8d5a3b',hair:'#1a1a1a',hs:'short',s:'#f2c14e',sd:'#d4a12e',p:'#3a3f5c'},cube:[17,8],arrive:542,leave:1025,lunch:730,meet:[17,2],lunchSpot:[4,5,'up','sitUp'],err:[['cooler',.6],['coffee',.2],['rest',.2]],likes:'joke'},
 {id:'gus',name:'Gus',role:'IT support',look:{skin:'#e8b88a',hair:'#6b4a2a',hs:'curly',s:'#4a4a4a',sd:'#333',p:'#3a5a8a',glasses:1},cube:[21,12],arrive:535,leave:1035,lunch:0,meet:[18,2],err:[['pingpong',.35],['arcade',.3],['coffee',.15],['rest',.2]],likes:'games'},
 {id:'rosa',name:'Rosa',role:'Receptionist',look:{skin:'#d9a57a',hair:'#3a2216',hs:'long',s:'#e85a8a',sd:'#c94474',p:'#2d2d38'},seat:[16,16],seatPose:{kind:'stand',face:'down'},arrive:500,leave:1040,lunch:750,lunchSpot:'couch'},
 {id:'boss',name:'Mr. Whitfield',role:'The boss',look:{skin:'#f2c48d',hair:'#b9b9b9',hs:'bald',s:'#2b3a5c',sd:'#1f2b45',p:'#2b3a5c',tie:1},seat:[29,1],seatPose:{kind:'sit',face:'down'},arrive:495,leave:1065,boss:1,meet:[12,3,'right','stand']}];
const CHAT={priya:['The new sales dashboard is honestly beautiful.','Third latte today. I can hear colors.','Have you tried pivot tables? Life-changing.'],
 dana:['Did you see the memo? Of course you did, you typed it.','Timesheets by Friday, okay?','The quarterly numbers look good so far.'],
 marcus:['Closed a deal this morning. Lunch is on… someone else.','Ever notice the copier only jams when you’re in a hurry?','I sold ice to a penguin once. Long story.'],
 gus:['Have you tried turning it off and on again? Works on people too.','Ping-pong rematch later?','Someone named their Wi-Fi “Free Virus.” It was me.'],
 rosa:['The mail carrier says hi.','Someone left a sandwich in the lobby. Bold.','Mr. Whitfield is in a good mood today. Mostly.'],
 boss:['Keep up the good work.','Synergy. That’s the word of the day.','My door is always open. Except when it’s closed.']};
/* ---- office objects ---- */
const DECO=[{k:'plant',n:'little plant',c:25},{k:'poster',n:'motivational poster',c:15},{k:'mug',n:'favorite mug',c:8},{k:'chair',n:'comfy chair',c:60}];
const OO=SC.office.objs;
OO.push(
 {id:'coffee',n:'Coffee machine',x:1,y:1,w:1,h:1,st:[1,2],tall:1,draw:drawCoffee,menu:()=>[['Make a coffee',oacts.coffee]]},
 {id:'micro',n:'Microwave',x:2,y:1,w:2,h:1,st:[3,2],tall:1,draw:drawMicro,menu:()=>[[S.lunch?'Heat up your packed lunch':'Heat up lunch (pack one at home first)',oacts.lunch,!S.lunch]]},
 {id:'ofridge',n:'Fridge',x:4,y:1,w:1,h:1,tall:1,draw:drawFridge},
 {id:'vending',n:'Vending machine',x:8,y:1,w:1,h:1,st:[8,2],tall:1,draw:drawVending,menu:()=>[buy('Chips',2,()=>oacts.vend('chips')),buy('Soda',2,()=>oacts.vend('soda')),buy('Candy bar',2,()=>oacts.vend('candy'))]},
 {id:'btable',n:'Break room table',x:3,y:4,w:2,h:1,st:[3,5],draw:drawBTable,menu:()=>(day&&day.cakeOut&&!day.cakeHad?[['Have a slice of birthday cake',oacts.cake]]:[]).concat([['Sit for a minute',oacts.bsit]])},
 {id:'bcouch',n:'Couch',x:7,y:4,w:2,h:1,st:[7,5],draw:drawBCouch,menu:()=>[['Take a breather (slacking)',oacts.breather]]},
 {id:'cooler',n:'Water cooler',x:2,y:9,w:1,h:1,st:[2,10],tall:1,draw:drawCooler,menu:()=>[['Get a cup of water',oacts.water],['Hang out at the cooler (slacking)',oacts.hangout]]},
 ...[[9,8,'priya'],[13,8,'dana'],[17,8,'marcus'],[21,8,null],[9,12,null],[13,12,'leo'],[17,12,null],[21,12,'gus']].map(([x,y,w])=>({id:w=='leo'?'mycube':'cube'+x+y,n:w=='leo'?'Your cubicle':w?STAFF.find(s=>s.id==w).name+'’s cubicle':'Empty cubicle',x,y,w:3,h:2,st:[x+1,y+2],owner:w,draw:drawCube,menu:w=='leo'?deskMenu:null})),
 {id:'pingpong',n:'Ping-pong table',x:28,y:10,w:3,h:2,st:[27,10],draw:drawPingpong,menu:()=>[['Play ping-pong (slacking)',oacts.pingpong]]},
 {id:'arcade',n:'Arcade cabinet',x:33,y:8,w:1,h:1,st:[33,9],tall:1,draw:drawArcade,menu:()=>[['Play a round (slacking)',oacts.arcade]]},
 {id:'conf',n:'Conference table',x:13,y:3,w:8,h:2,st:[16,5],draw:drawConfTable,menu:confMenu},
 {id:'bossdesk',n:'Boss’s desk',x:28,y:2,w:3,h:1,st:[29,3],draw:drawBossDesk,menu:()=>[guy.carry=='papers'?['Drop off the report',oacts.dropReport]:['Nothing to drop off',()=>null,true]]},
 {id:'bshelf',n:'Bookshelf',x:25,y:1,w:1,h:1,tall:1,draw:drawShelf},
 {id:'bplant',n:'Plant',x:33,y:1,w:1,h:1,draw:drawPlant},{id:'oplant1',n:'Plant',x:7,y:8,w:1,h:1,draw:drawPlant},{id:'oplant2',n:'Plant',x:34,y:13,w:1,h:1,draw:drawPlant},{id:'oplant3',n:'Plant',x:12,y:16,w:1,h:1,draw:drawPlant},{id:'oplant4',n:'Plant',x:23,y:19,w:1,h:1,draw:drawPlant},{id:'oplant5',n:'Plant',x:1,y:13,w:1,h:1,draw:drawPlant},
 {id:'copier',n:'Copier',x:3,y:16,w:2,h:1,st:[3,17],tall:1,draw:drawCopier,menu:()=>[day&&day.printout?['Collect your printout',()=>oacts.collect(false)]:['Nothing waiting at the copier',()=>null,true]]},
 {id:'supplies',n:'Supply shelf',x:7,y:16,w:2,h:1,tall:1,draw:drawSupplies},
 {id:'toilet1',n:'Toilet',x:26,y:16,w:1,h:1,st:[26,17],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'toilet2',n:'Toilet',x:29,y:16,w:1,h:1,st:[29,17],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'osink',n:'Sinks',x:32,y:16,w:2,h:1,st:[32,17],tall:1,draw:drawOSink,menu:()=>[['Wash hands',oacts.wash],['Freshen up',oacts.freshen]]},
 {id:'reception',n:'Reception desk',x:15,y:17,w:3,h:1,draw:drawReception},
 {id:'timeclock',n:'Time clock',x:22,y:16,w:1,h:1,st:[22,17],draw:drawTimeclock,menu:()=>[[day&&day.punched?'Already punched in':'Punch in',oacts.punch,!!(day&&day.punched)]]},
 {id:'lsofa',n:'Sofa',x:20,y:19,w:2,h:1,draw:drawBCouch},
 {id:'truck',n:'Food truck',x:24,y:22,w:4,h:2,st:[25,21],draw:drawTruck,menu:()=>truckOpen()?[buy('Tacos',8,()=>oacts.truck('tacos')),buy('Burrito bowl',10,()=>oacts.truck('bowl'))]:[['Closed (open 11:30 to 1:30)',()=>null,true]]},
 {id:'mycar',n:'Your car',x:6,y:22,w:3,h:2,st:[9,22],draw:drawMyCar,menu:()=>{const e=S.min<16.75*60;return[[e?'Leave work early (performance −5)':'Drive home',()=>oacts.leave(false)],[(e?'Leave early':'Drive home')+' yourself (driving game)',()=>oacts.leave(true)]]}},
 {id:'pc1',x:12,y:22,w:3,h:2,c:'#2f86c9',cd:'#226a9f',draw:drawParked},{id:'pc2',x:15,y:22,w:3,h:2,c:'#f2c14e',cd:'#c99a2a',draw:drawParked},{id:'pc3',x:30,y:22,w:3,h:2,c:'#5fae6a',cd:'#3f8a4f',draw:drawParked},{id:'pc4',x:33,y:22,w:2,h:2,c:'#ececec',cd:'#bbb',draw:o=>drawCarH(o.x*T-8,o.y*T,o.c,o.cd)},
 {id:'olamp1',n:'Lamp',x:1,y:21,w:1,h:1,draw:drawLamp,lamp:1},{id:'olamp2',n:'Lamp',x:28,y:21,w:1,h:1,draw:drawLamp,lamp:1});
function deskMenu(){const n=day?day.tasks.filter(k=>k.digital&&k.arrived&&!k.done&&!k.printed).length:0;
  return[[`Check the inbox (${n} to do)`,()=>oacts.desk(true)],['Do some busywork',()=>oacts.desk(false)],...DECO.filter(d=>!S.deco[d.k]).map(d=>buy('Buy a '+d.n,d.c,()=>{S.money-=d.c;S.deco[d.k]=1;toast(`New ${d.n} for the cubicle!`+(d.k=='chair'?' Busywork won’t tire him out now.':''));return null}))]}
function confMenu(){const m=day&&day.tasks.find(k=>k.kind=='meeting'),it=[];
  if(m&&!m.done&&S.min>=10*60+15&&S.min<10*60+45)it.push(['Join the standup meeting',oacts.meeting]);
  if(day&&day.pizzaOut&&!day.pizzaHad)it.push(['Grab a slice of Friday pizza',oacts.pizza]);
  it.push(['Sit for a moment',oacts.confsit]);return it}
