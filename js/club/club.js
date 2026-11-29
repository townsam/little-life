// The Rusty Anchor: club map, furniture, band and crowd, the gig-night timeline and club actions.
const CLUB_MAP=(()=>{const W=30,row=f=>{let s='';for(let x=0;x<W;x++)s+=f(x);return s},r=['W'.repeat(W)];
  for(let y=1;y<=4;y++)r.push(row(x=>x==0||x==29?'W':x<=6?'u':x==7?(y==2?'.':'W'):x<=21?'h':x==22?'W':'r'));
  r.push(row(x=>x==3||x==25?'.':(x<=7||x>=22)?'W':'j'));
  for(let y=6;y<=14;y++)r.push(row(x=>x==0||x==29?'W':'j'));
  r.push(row(x=>x==14||x==15?'.':'W'));r.push('s'.repeat(W));r.push('k'.repeat(W));r.push('k'.repeat(W));r.push('R'.repeat(W));r.push('R'.repeat(W));return r})();
SC.club={map:CLUB_MAP,objs:[],w:30,h:21,wins:[]};
Object.assign(PAPER,{u:'#4a3358',h:'#2a1a2e',j:'#3a2840'});

function clubDecor(){
  P(8*T,0,14*T,16,'#5e1520');for(let x=8*T;x<22*T;x+=6){P(x,0,3,16,'#7a1f2f');P(x+3,0,1,16,'#4a1018')}
  P(10*T,3,10*T,9,'#1a0d20');P(10*T,3,10*T,1,'#ffd23f');P(10*T,11,10*T,1,'#ffd23f');
  pixText('THE RUSTY ANCHOR',15*T,5,'#ffd23f',true);
  P(8*T,5*T,14*T,3,'rgba(0,0,0,.35)');P(8*T,5*T-2,14*T,2,'#5a3520');
  P(24*T,5*T+6,4*T,9,'#2b1a33');P(24*T+4,5*T+8,4*T-8,1,'#ff5d9e');P(24*T+4,5*T+12,4*T-8,1,'#ff5d9e');
  for(const x of [9,13,17,21]){P((x-1)*T+4,11*T+4,8,8,'#5e3520');P((x+1)*T+4,11*T+4,8,8,'#5e3520')}
  P(2*T,2*T,4*T,2*T,'#7a5a8a');P(2*T+2,2*T+2,4*T-4,2*T-4,'#8d6b9e');
  for(const x of [6,9,12,15,18,21])P(x*T,17*T+3,1,28,'#e8e8e8')}

/* a tiny 3x5 pixel font so signs stay crisp */
const PIXFONT={A:'010101111101101',C:'011100100100011',E:'111100110100111',H:'101101111101101',N:'101111111111101',O:'010101101101010',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',Y:'101101010010010',B:'110101110101110',D:'110101101101110',F:'111100110100100',G:'011100101101011',I:'111010010010111',K:'101101110101101',L:'100100100100111',M:'101111111101101',P:'110101110100100',W:'101101111111101',V:'101101101101010',X:'101101010101101',J:'001001001101010',Q:'010101101110011',Z:'111001010100111',' ':'000000000000000'};
function pixText(s,x,y,c,center){const w=s.length*4-1;let cx=Math.round(center?x-w/2:x);for(const ch of s){const g=PIXFONT[ch]||PIXFONT[' '];for(let i=0;i<15;i++)if(g[i]=='1')P(cx+i%3,y+(i/3|0),1,1,c);cx+=4}}
/* club furniture art */
function drawAmp(o){const X=o.x*T,Y=o.y*T;P(X+1,Y-10,14,26,'#1f1f25');P(X+2,Y-9,12,10,'#3a3a44');P(X+4,Y-7,8,6,'#26262e');P(X+2,Y+3,12,11,'#3a3a44');P(X+5,Y+5,6,6,'#26262e');P(X+2,Y-12,12,2,'#c9bfa9');P(X+10,Y-11,2,1,'#e04a3a')}
function drawDrums(o){const X=o.x*T,Y=o.y*T,on=mode=='gig';const b=on&&(now*4|0)%2?1:0;
  P(X+9,Y+2,14,12,'#e04a3a');P(X+11,Y+4,10,8,'#f4f0e6');P(X+15,Y+6,2,4,'#e04a3a');P(X+1,Y-2,8,6,'#c9bfa9');P(X+2,Y-1,6,4,'#e8e2d4');P(X+23,Y-2,8,6,'#c9bfa9');P(X+24,Y-1,6,4,'#e8e2d4');
  P(X,Y-8-b,9,2,'#e0c070');P(X+4,Y-6,1,8,'#888');P(X+24,Y-9+b,9,2,'#e0c070');P(X+28,Y-7,1,9,'#888')}
function drawKeys(o){const X=o.x*T,Y=o.y*T;P(X+2,Y+8,2,7,'#555');P(X+28,Y+8,2,7,'#555');P(X,Y+2,32,7,'#26262e');P(X+2,Y+3,28,4,'#f4f4f4');for(let i=0;i<14;i++)if(i%7!=2&&i%7!=6)P(X+4+i*2,Y+3,1,2,'#26262e')}
function drawMic(o){const X=o.x*T,Y=o.y*T;P(X+7,Y-6,2,18,'#666');P(X+4,Y+12,8,2,'#444');P(X+6,Y-9,4,4,'#999');P(X+7,Y-8,2,2,'#555')}
function drawGtrStand(o){const X=o.x*T,Y=o.y*T;P(X+6,Y+12,4,2,'#333');if(guy.pose&&guy.pose.gig)return;P(X+4,Y+3,8,9,'#e04a3a');P(X+5,Y+4,6,7,'#f06a5c');P(X+7,Y+6,2,2,'#1a0d20');P(X+7,Y-7,2,10,'#3a2416');P(X+6,Y-9,4,3,'#1a1a1a')}
function drawVanity(o){const X=o.x*T,Y=o.y*T;P(X+1,Y-12,14,10,'#f4f0e6');P(X+2,Y-11,12,8,'#bfe3f0');for(let i=0;i<4;i++){P(X+1+i*4,Y-13,2,2,'#fff2a8')}P(X+1,Y-1,14,14,'#6e4128');P(X+1,Y-1,14,3,'#8a5434');P(X+3,Y,3,2,'#e85a8a')}
function drawRider(o){const X=o.x*T,Y=o.y*T;P(X+1,Y+2,30,11,'#3a2a20');P(X+1,Y+2,30,2,'#5a3b2a');P(X+3,Y+3,8,5,'#fff');P(X+4,Y+3,2,2,'#e04a3a');P(X+7,Y+4,2,2,'#ffd23f');P(X+14,Y+1,3,6,'#8fd0f5');P(X+18,Y+1,3,6,'#8fd0f5');P(X+23,Y+3,6,5,'#e8b04a');P(X+3,Y+13,2,3,'#3a2a20');P(X+27,Y+13,2,3,'#3a2a20')}
function drawBar(o){const X=o.x*T,Y=o.y*T;P(X-2,Y,20,80,'#4e2d1b');P(X-2,Y,4,80,'#7a4a2e');P(X+2,Y,14,80,'#5e3520');for(let i=0;i<5;i++){P(X-6,Y+4+i*16,5,6,'#2b2b2b');P(X-5,Y+3+i*16,3,1,'#c9965c')}P(X+4,Y+20,3,6,'#e0c070');P(X+9,Y+20,3,6,'#e0c070');P(X+4,Y+52,2,4,'#7be08a')}
function drawBarShelf(o){const X=o.x*T,Y=o.y*T;P(X+4,Y,12,80,'#2b1a20');const C=['#5fae6a','#c0392b','#e8b04a','#8fd0f5','#9b6fc9'];for(let r=0;r<4;r++){P(X+4,Y+14+r*18,12,2,'#5e3520');for(let i=0;i<3;i++)P(X+6+i*3,Y+6+r*18,2,8,C[(r+i)%5])}}
function drawRoundTable(o){const X=o.x*T,Y=o.y*T;P(X+3,Y+13,10,3,'rgba(0,0,0,.25)');P(X+7,Y+6,2,8,'#333');P(X+2,Y+2,12,6,'#7a4a2e');P(X+3,Y+1,10,1,'#9a6a43');P(X+6,Y,2,3,'#fff2a8');P(X+6,Y-1,2,1,'#ff9b4e')}
function drawJukebox(o){const X=o.x*T,Y=o.y*T,u=using(o);P(X+1,Y-12,14,28,'#8a2f5f');P(X+2,Y-14,12,4,'#ffd23f');P(X+3,Y-9,10,8,u?['#ff5d9e','#5fd3e8','#ffd23f'][(now*4|0)%3]:'#5e1f40');P(X+3,Y+1,10,2,'#e0c070');P(X+3,Y+5,10,8,'#5e1f40');for(let i=0;i<4;i++)P(X+4+i*2,Y+6,1,6,'#c9bfa9')}
function drawMerch(o){const X=o.x*T,Y=o.y*T;P(X+1,Y+2,30,11,'#2b2b2b');P(X+1,Y+2,30,2,'#444');P(X+3,Y+4,8,6,'#e04a3a');P(X+5,Y+3,4,1,'#e04a3a');P(X+13,Y+4,8,6,'#ffd23f');P(X+15,Y+3,4,1,'#ffd23f');P(X+23,Y+4,6,6,'#f4f0e6');P(X+3,Y+13,2,3,'#2b2b2b');P(X+27,Y+13,2,3,'#2b2b2b')}

/* band and club staff */
const BAND=[
 {id:'jax',name:'Jax',role:'Drummer',look:{skin:'#e8b88a',hair:'#d4a12e',hs:'curly',s:'#2b2b2b',sd:'#1a1a1a',p:'#3a3f5c'},stage:[11,1,'sit'],hang:[[5,4,'up'],[2,2,'down']],arrive:18*60+35,leave:23*60+5},
 {id:'mia',name:'Mia',role:'Keys',look:{skin:'#8d5a3b',hair:'#1a1a1a',hs:'long',s:'#e04a3a',sd:'#b8352a',p:'#2d2d38'},stage:[19,1,'stand'],hang:[[6,3,'left'],[1,2,'down']],arrive:18*60+45,leave:23*60+10},
 {id:'dee',name:'Dee',role:'Club owner',look:{skin:'#f1c9a5',hair:'#7a7a7a',hs:'short',s:'#5b3d8a',sd:'#46306b',p:'#2d2d38',glasses:1},seat:[6,10],face:'right',arrive:17*60,leave:24*60,boss:1},
 {id:'lou',name:'Lou',role:'Bartender',look:{skin:'#c68863',hair:'#3a2216',hs:'short',s:'#f4f4f4',sd:'#d0d0d0',p:'#2b2b2b',tie:1},seat:[27,9],face:'left',arrive:16*60,leave:24*60}];
Object.assign(CHAT,{jax:['Count us in loud tonight. My wrists are ready.','I broke a stick last night. Worth it.','If you speed up, I’m following you. No pressure.'],
 mia:['I wrote a little keys part for the bridge. Listen for it.','Saturday crowds are the best crowds.','Hydrate. Then rock.'],
 dee:['Pack this place and we’ll talk bigger nights.','Sound guy says the mic’s hot tonight. Don’t eat it.','I booked you for a reason, kid.'],
 lou:['First soda’s on the house. Second one isn’t.','You guys are louder than the last band. I like it.','Tip your bartender. And your drummer.']});
const CC=SC.club.objs;
CC.push(
 {id:'amp1',n:'Amp',x:8,y:1,w:1,h:1,tall:1,draw:drawAmp},{id:'amp2',n:'Amp',x:21,y:1,w:1,h:1,tall:1,draw:drawAmp},
 {id:'drums',n:'Drum kit',x:10,y:2,w:2,h:1,draw:drawDrums},{id:'keys',n:'Keyboard',x:18,y:2,w:2,h:1,draw:drawKeys},
 {id:'gtr',n:'Your guitar',x:13,y:2,w:1,h:1,draw:drawGtrStand},
 {id:'mic',n:'Microphone',x:15,y:4,w:1,h:1,st:[15,3],draw:drawMic,menu:micMenu},
 {id:'gcouch',n:'Green room couch',x:1,y:1,w:2,h:1,st:[1,2],draw:drawBCouch,menu:()=>[['Relax before the show',clubActs.relax]]},
 {id:'vanity',n:'Mirror',x:5,y:1,w:1,h:1,st:[5,2],tall:1,draw:drawVanity,menu:()=>[['Fix your hair',clubActs.fixHair]]},
 {id:'rider',n:'Snack table',x:4,y:3,w:2,h:1,st:[4,4],draw:drawRider,menu:()=>[['Grab something from the snack table',clubActs.rider]]},
 {id:'wamp',n:'Practice amp',x:1,y:4,w:1,h:1,st:[2,4],tall:1,draw:drawAmp,menu:()=>[[day&&day.warm?'Warm up again':'Warm up on guitar',clubActs.warm]]},
 {id:'toilet_c1',n:'Toilet',x:23,y:1,w:1,h:1,st:[23,2],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'toilet_c2',n:'Toilet',x:25,y:1,w:1,h:1,st:[25,2],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'csink',n:'Sink',x:27,y:1,w:1,h:1,st:[27,2],tall:1,draw:drawSink,menu:()=>[['Wash hands',clubActs.wash]]},
 {id:'bar',n:'Bar',x:25,y:7,w:1,h:5,st:[24,9],draw:drawBar,menu:barMenu},
 {id:'barshelf',n:'Bottles',x:28,y:7,w:1,h:5,draw:drawBarShelf},
 ...[9,13,17,21].map(x=>({id:'rt'+x,n:'Table',x,y:11,w:1,h:1,st:[x,12],draw:drawRoundTable,menu:o=>[['Sit and people-watch',()=>clubActs.sit(o)]]})),
 {id:'jukebox',n:'Jukebox',x:1,y:8,w:1,h:1,st:[2,8],tall:1,draw:drawJukebox,menu:()=>[buy('Play a song on the jukebox',1,clubActs.jukebox)]},
 {id:'merch',n:'Merch table',x:4,y:13,w:2,h:1,st:[4,14],draw:drawMerch,menu:()=>[day&&day.showDone&&!day.missed?(day.signed?['Already signed everything tonight',()=>null,true]:['Sign autographs and sell merch',clubActs.sign]):['Merch opens after the show',()=>null,true]]},
 {id:'cplant1',n:'Plant',x:1,y:14,w:1,h:1,draw:drawPlant},{id:'cplant2',n:'Plant',x:28,y:14,w:1,h:1,draw:drawPlant},
 {id:'clamp1',n:'Lamp',x:1,y:16,w:1,h:1,draw:drawLamp,lamp:1},{id:'clamp2',n:'Lamp',x:28,y:16,w:1,h:1,draw:drawLamp,lamp:1},
 {id:'mycar',n:'Your car',x:6,y:17,w:3,h:2,st:[9,17],draw:drawMyCar,menu:()=>{const s=day&&(day.showDone||day.missed),l=s?'Drive home':'Leave before the show (no-show)';return[[l,()=>clubActs.leave(false)],[l+' yourself (driving game)',()=>clubActs.leave(true)]]}},
 {id:'cp1',x:12,y:17,w:3,h:2,c:'#5fae6a',cd:'#3f8a4f',draw:drawParked},{id:'cp2',x:18,y:17,w:3,h:2,c:'#9b6fc9',cd:'#7d55a8',draw:drawParked},{id:'cp3',x:24,y:17,w:3,h:2,c:'#ececec',cd:'#bbb',draw:drawParked});
function micMenu(){if(!day)return[];if(day.showDone)return[[day.missed?'You missed the show tonight':'The show’s over. What a night!',()=>null,true]];const t=S.min,it=[];
  if(!day.soundcheck)it.push(['Soundcheck',clubActs.soundcheck]);
  it.push(t>=19.75*60?['Start the show!',clubActs.show]:[`Start the show (opens at 7:45, showtime is 8:00)`,()=>null,true]);return it}
function barMenu(){const it=[buy('Soda',3,()=>clubActs.drink('soda')),buy('Burger and fries',9,()=>clubActs.drink('burger'))];
  if(day&&day.showDone&&!day.missed&&!day.round)it.push(buy('Buy the band a round',20,clubActs.round));return it}

/* club day */
function newClubDay(){const lvl=S.job.lvl;day={kind:'club',soundcheck:false,warm:false,showDone:false,missed:false,gig:null,signed:false,round:false,perfLog:0,flags:{},tasks:[],checks:[]};
  npcs=BAND.map(b=>{const seat=b.stage?[b.stage[0],b.stage[1]]:b.seat,n=Object.assign({},b,{seat,x:14*T+8,y:14*T+12,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null});
    n.stagePose=b.stage?(b.stage[2]=='sit'?{kind:'sit',face:'down',at:[seat[0]*T+8,seat[1]*T+12]}:poseAt(seat[0],seat[1],'down')):null;
    n.seatPose=b.stage?null:poseAt(seat[0],seat[1],b.face);return n});
  const N=6+lvl*3+Math.min(6,Math.floor((S.fans||0)/20)),spots=shuffle([...Array(48)].map((_,i)=>[9+i%12,6+Math.floor(i/12)]));
  for(let i=0;i<N;i++){const sk=pick(['#f2c48d','#c68863','#8d5a3b','#e8b88a','#f1c9a5','#5e3a24']),sh=pick(['#2f86c9','#e04a3a','#5fae6a','#ffd23f','#9b6fc9','#ececec','#e85a8a','#2b2b2b']);
    npcs.push({id:'fan'+i,crowd:1,name:'Fan',look:{skin:sk,hair:pick(['#1a1a1a','#4a2c1a','#d4a12e','#c4572a','#6b4a2a']),hs:pick(['short','long','curly','short']),s:sh,sd:sh,p:pick(['#2d2d38','#3a3f5c','#55606e'])},
      spot:spots[i],arrive:19.25*60+Math.random()*40,leave:22*60+Math.random()*45,ph:Math.random()*6,x:14*T+8,y:15*T+12,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null,
      bounce(){return day&&day.live?Math.max(0,Math.sin(now*9+this.ph))*(1+(rg?rg.crowd:50)/35):0}})}
  for(const n of npcs)if(!n.crowd&&S.min>=n.arrive&&S.min<n.leave){n.present=1;placeBand(n)}}
function placeBand(n){if(n.stage){const [x,y,f]=n.hang[0];n.x=x*T+8;n.y=y*T+12;n.state='hang';n.pose=poseAt(x,y,f);n.until=S.min+20+Math.random()*30}else{n.x=n.seat[0]*T+8;n.y=n.seat[1]*T+12;n.state='seat';n.pose=n.seatPose}}
function clubThink(n){const t=S.min;if(n.hold)return;
  if(n.state=='walk'){if(!n.path.length){n.state=n.next.state;n.pose=n.next.pose;n.until=n.next.until;if(n.state=='gone')n.present=0}return}
  if(n.state=='away'){if(t>=n.arrive&&t<n.leave){n.present=1;n.x=14*T+8;n.y=15*T-4;if(n.crowd){const [x,y]=n.spot;send(n,x,y,'watch',poseAt(x,y,'up'),0)}else if(n.stage){const [x,y,f]=n.hang[0];send(n,x,y,'hang',poseAt(x,y,f),t+30)}else send(n,n.seat[0],n.seat[1],'seat',n.seatPose,0)}return}
  if(n.state=='gone')return;
  if(t>=n.leave&&!(n.stage&&day.live)){send(n,14,14,'gone',null,0);return}
  if(n.stage){
    if(day.live||(!day.showDone&&t>=19.85*60)){if(n.state!='stage'){const [x,y]=n.seat;send(n,x,y,'stage',n.stagePose,0)}return}
    if(day.showDone&&n.state=='stage'){const y=n.id=='jax'?8:10;send(n,23,y,'hang',poseAt(23,y,'right'),t+30);return}
    if(n.state=='hang'&&t>=n.until){const pool=day.showDone?[[23,8,'right'],[23,10,'right'],[12,12,'up']]:n.hang,[x,y,f]=pick(pool);send(n,x,y,'hang',poseAt(x,y,f),t+20+Math.random()*25)}return}
  if(n.id=='dee'&&n.state=='seat'&&t>=(n.until||0)){n.until=t+40+Math.random()*40;const [x,y,f]=pick([[6,10,'right'],[22,9,'right'],[14,10,'up'],[11,14,'up']]);send(n,x,y,'seat',poseAt(x,y,f),0)}
  if(n.id=='lou'&&n.state=='seat'&&Math.random()<.002){const y=7+(Math.random()*5|0);send(n,27,y,'seat',poseAt(27,y,'left'),0)}}
function clubArrived(){const late=S.min>19*60+5;day.late=late;if(late)bumpPerf(-3);
  toast(late?'You made it, but you’re late for call time (performance −3).':'Call time is 7. Do a soundcheck on stage, warm up in the green room, and the show starts at 8.')}
function arriveClub(late){setScene('club');S.worked=S.day;S.shiftOpen=S.day;const t=drive.leave+commute()+late;applyDecay(t-S.min);S.min=t;newClubDay();
  queue=[];guy.pose=null;guy.carry=null;guy.path=[];mode='arrive';drive=Object.assign({phase:'arrive1',hx:-60,v:130,cx:100,cy:300},PARK.club,{hy:PARK.club.street});cam.follow=true;
  const [cx,cy]=camTarget();cam.x=cx;cam.y=cy}
function clubTick(gm,before,d){if(!day||day.kind!='club')return;const t=S.min,f=day.flags,once=(k,c)=>{if(c&&!f[k]){f[k]=1;return true}return false};
  for(const n of npcs){if(!n.hold)moveNPC(n,d);clubThink(n)}
  if(once('doors',t>=19.75*60))toast('Doors are open and the crowd is coming in. Showtime at 8!');
  if(once('five',t>=19.9*60&&!day.showDone))toast('Five minutes! Head to the mic on stage.');
  if(!day.showDone&&t>=20.5*60){day.showDone=1;day.missed=1;bumpPerf(-15);S.rel.dee=clamp((S.rel.dee||0)-10);toast('The band went on without you. Dee is furious (performance −15).')}}
function clubOverlay(){if(!day||!day.live&&!(guy.pose&&guy.pose.gig))return;X0.globalCompositeOperation='lighter';const C=['rgba(255,80,160,.16)','rgba(80,200,255,.16)','rgba(255,210,63,.16)'];
  for(let i=0;i<3;i++){const x=(10+i*4)*T+Math.sin(now*1.5+i)*20;X0.fillStyle=C[(i+(now*2|0))%3];X0.beginPath();X0.moveTo(x,0);X0.lineTo(x-26,5*T);X0.lineTo(x+26,5*T);X0.fill()}
  X0.globalCompositeOperation='source-over'}
function clubNpcMenu(n){const it=[['Chat',()=>oacts.talk(n,'chat')],['Tell a joke',()=>oacts.talk(n,'joke')]];
  if(n.id=='jax'||n.id=='mia')it.push(['Talk about the set list',()=>oacts.talk(n,'shop')]);
  if(n.id=='dee')it.push(['Ask about bigger gigs',()=>oacts.talk(n,'raise'),!!day.askedRaise]);return it}
function clubToday(){const g=day.gig,row=(a,b,c)=>`<li class="${c||''}"><span>${a}</span><small>${b}</small></li>`;
  return row('Soundcheck',day.soundcheck?'done':'before 7:45 PM',day.soundcheck?'done':'')+row('Warm up in the green room',day.warm?'done':'optional',day.warm?'done':'')+
    row('Showtime',day.missed?'missed':g?Math.round(g.acc*100)+'%':'8:00 PM',day.missed?'miss':g?'done':'')+(g?row('Sign autographs at the merch table',day.signed?'done':'after the show',day.signed?'done':''):'')+row('Head home','after the show')}

/* club actions */
const CO=id=>SC.club.objs.find(o=>o.id==id);
const clubActs={
 soundcheck:()=>{const m=CO('mic');return A('Soundcheck',[go(m),use(m,{face:'down',guitar:1,dur:10,fx:{fun:.3},end:()=>{day.soundcheck=1;toast('Soundcheck done. The mix sounds great (easier timing tonight).')}})])},
 show:()=>{const m=CO('mic');return A('Showtime!',[go(m),use(m,{face:'down',guitar:1,gig:1,dur:1,end:openGig})])},
 relax:()=>{const c=CO('gcouch');return A('Relax',[go(c),use(c,{pose:'sit',face:'down',at:[2*T,1*T+10],over:1,dur:20,fx:{energy:.5,fun:.3}})])},
 fixHair:()=>{const v=CO('vanity');return A('Fix your hair',[go(v),use(v,{dur:5,fx:{hygiene:2,fun:.4}})])},
 rider:()=>{const r=CO('rider');return A('Snack table',[go(r),use(r,{dur:2,end:()=>guy.carry='snack'}),use(r,{face:'down',dur:8,fx:{hunger:2.5,fun:.2},end:()=>guy.carry=null})])},
 warm:()=>{const a=CO('wamp');return A('Warm up',[go(a),use(a,{face:'left',guitar:1,dur:20,skill:.01,fx:{fun:.4},end:()=>{if(!day.warm){day.warm=1;toast('Warmed up. Your fingers feel fast.')}}})])},
 wash:()=>{const s=CO('csink');return A('Wash hands',[go(s),use(s,{dur:3,fx:{hygiene:3}})])},
 drink:k=>{const b=CO('bar'),c=k=='soda'?3:9;return A(k=='soda'?'Soda':'Burger',[go(b),use(b,{face:'right',dur:3,end:()=>{S.money-=c;guy.carry=k=='soda'?'mug':'plate'}}),use(b,{face:'right',dur:k=='soda'?5:12,fx:k=='soda'?{energy:1.4,fun:.5,bladder:-1.2}:{hunger:3.5,fun:.3},end:()=>guy.carry=null})])},
 round:()=>{const b=CO('bar');return A('Buy the band a round',[go(b),use(b,{face:'right',dur:10,fx:{social:2,fun:.8},start:()=>{S.money-=20;day.round=1},end:()=>{for(const k of ['jax','mia'])S.rel[k]=clamp((S.rel[k]||0)+6);toast('Cheers! Jax and Mia appreciate it.')}})])},
 sit:o=>A('People-watch',[go(o),use(o,{pose:'sitUp',dur:20,fx:{fun:.4,social:.6}})]),
 jukebox:()=>{const j=CO('jukebox');return A('Jukebox',[go(j),use(j,{face:'left',dur:6,start:()=>S.money-=1,fx:{fun:1.2}})])},
 sign:()=>{const m=CO('merch');return A('Sign autographs',[go(m),use(m,{dur:20,fx:{fun:1,social:1.2},end:()=>{day.signed=1;const g=day.gig||{fans:0},f=Math.max(1,Math.round(g.fans/2)),cash=f*4+(g.fans*2);S.fans=(S.fans||0)+f;S.money+=cash;g.merch=cash;toast(`Signed ${f+g.fans} autographs and sold $${cash} of merch. +${f} fans.`)}})])},
 leave:game=>{const c=CO('mycar');return A('Head home',[go(c),{t:'fn',f:()=>clubReport(game)}])}};
function clubAuto(){idle=0;if(!day)return;const n=S.need,t=S.min,q=a=>{a.auto=1;queue.push(a)};
  const fix=k=>k=='hunger'?clubActs.rider():k=='energy'?clubActs.relax():k=='bladder'?oacts.toilet(CO('toilet_c1')):k=='hygiene'?clubActs.fixHair():k=='social'?(()=>{const f=npcs.find(x=>x.present&&!x.crowd&&!x.boss&&x.state!='walk');return f?oacts.talk(f,'chat'):null})():S.money>=1?clubActs.jukebox():null;
  for(const k of ['bladder','hunger','energy','hygiene','social','fun'])if(n[k]<30&&!(day.live)){const a=fix(k);if(a)return q(a)}
  if(!day.showDone){if(t>=19.75*60)return q(clubActs.show());if(!day.soundcheck)return q(clubActs.soundcheck());if(!day.warm)return q(clubActs.warm());return q(clubActs.relax())}
  if(!day.missed&&!day.signed)return q(clubActs.sign());
  if(t>=23*60)return q(clubActs.leave(false));
  const low=NEEDS.map(x=>x.k).sort((a,b)=>n[a]-n[b])[0];const a=n[low]<50?fix(low):clubActs.sit(CO('rt13'));if(a)q(a)}
function clubReport(game){mode='report';pop.hidden=false;popin.className='desk small';const g=day.gig;let pre=0;
  if(!day.showDone){day.showDone=1;day.missed=1;bumpPerf(-15);S.rel.dee=clamp((S.rel.dee||0)-10);pre=1}
  let note='';if(S.job.perf>=100&&S.job.lvl<career().length-1)note=promote();else if(S.job.perf<=0)note=`Dee won’t book ${S.name} anymore. Find a new gig on the computer at home.`;
  const row=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  popin.innerHTML=`<div class="wbar"><b>Night report</b><span>${DOW[dow()]} · ${fmtTime(S.min)}</span></div><div class="summary"><h3>${day.missed?'No-show.':g.acc>=.85?'Legendary night!':g.acc>=.6?'Good show.':'Tough crowd.'}</h3><table>
   ${day.missed?row(pre?'Left before the show':'Missed the show','−15'):row('Set accuracy',Math.round(g.acc*100)+'%')+row('Best combo',g.combo)+row('Crowd at the end',Math.round(g.crowd)+'%')+row('Fee',`$${g.fee}`)+row('Tips',`$${g.tips}`)+(g.merch?row('Merch',`$${g.merch}`):'')+row('New fans','+'+g.fans+(day.signed?' (plus autographs)':''))}
   ${day.late?row('Late for call time','−3'):''}${day.soundcheck?row('Soundcheck','+1'):''}</table>
   <p>Performance ${day.perfLog>=0?'+':''}${day.perfLog} tonight (now ${S.job.perf}%) · ${S.fans||0} fans total</p>${note?`<p class="promo">${esc(note)}</p>`:''}<button class="btn primary" id="home">Head home</button></div>`;
  if(S.job.perf<=0)S.job=null;
  $('home').onclick=()=>{pop.hidden=true;startLeave(game)};$('home').focus()}
