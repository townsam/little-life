// The Rusty Anchor: club map, furniture, band and crowd, the gig-night timeline and club actions.
// A realistic small-venue floorplan: stage at the back facing the door, green room stage-left, keg room behind the bar,
// restrooms off a side hall, standing floor in front of the stage, sound desk at the back, booths along the front windows.
const CLUB_MAP=(()=>{const W=26,row=f=>{let s='';for(let x=0;x<W;x++)s+=f(x);return s},r=['W'.repeat(W)];
  for(let y=1;y<=5;y++)r.push(row(x=>x==0||x==25?'W':x<=6?'u':x==7?(y==3?'.':'W'):x<=19?'h':x==20?'W':x<=24?'g':'W'));
  r.push(row(x=>x==6||x==23?'.':x>=7&&x<=20?'j':'W'));
  for(let y=7;y<=10;y++)r.push(row(x=>x==0||x==25?'W':x<=4?'r':x==5?(y==9?'.':'W'):'j'));
  r.push(row(x=>x==0||x==25||x>=1&&x<=5?'W':'j'));
  for(let y=12;y<=15;y++)r.push(row(x=>x==0||x==25?'W':'j'));
  r.push(row(x=>x==12||x==13?'.':'W'));r.push('s'.repeat(W));r.push('k'.repeat(W));r.push('k'.repeat(W));r.push('R'.repeat(W));r.push('R'.repeat(W));return r})();
SC.club={map:CLUB_MAP,objs:[],w:26,h:22,wins:[]};
Object.assign(PAPER,{u:'#4a3358',h:'#2a1a2e',j:'#3a2840'});

function clubDecor(){
  for(let x=8;x<20;x++)drawSprite(x==8?'club_curtain_l':x==19?'club_curtain_r':'club_curtain_m',x*T,0);
  drawSprite('club_sign',9*T,3);pixText('THE RUSTY ANCHOR',14*T,6,'#e0c070',true);
  P(8*T,6*T,12*T,3,'rgba(0,0,0,.35)');P(8*T,6*T-2,12*T,2,'#5a3520');
  drawSprite('club_neon_sign',1*T,11*T);
  for(const x of [3,7]){drawSprite('club_chair_side',(x-1)*T,13*T);drawSprite('club_chair_side',(x+1)*T,13*T,null,true)}
  P(2*T,2*T,4*T,2*T,'#7a5a8a');P(2*T+2,2*T+2,4*T-4,2*T-4,'#8d6b9e');
  for(const x of [5,8,11,14,17,20])P(x*T,18*T+3,1,28,'#e8e8e8')}

/* a tiny 3x5 pixel font so signs stay crisp */
const PIXFONT={A:'010101111101101',C:'011100100100011',E:'111100110100111',H:'101101111101101',N:'101111111111101',O:'010101101101010',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',Y:'101101010010010',B:'110101110101110',D:'110101101101110',F:'111100110100100',G:'011100101101011',I:'111010010010111',K:'101101110101101',L:'100100100100111',M:'101111111101101',P:'110101110100100',W:'101101111111101',V:'101101101101010',X:'101101010101101',J:'001001001101010',Q:'010101101110011',Z:'111001010100111',' ':'000000000000000'};
function pixText(s,x,y,c,center){const w=s.length*4-1;let cx=Math.round(center?x-w/2:x);for(const ch of s){const g=PIXFONT[ch]||PIXFONT[' '];for(let i=0;i<15;i++)if(g[i]=='1')P(cx+i%3,y+(i/3|0),1,1,c);cx+=4}}
/* club furniture art */
function drawAmp(o){drawSprite('club_amp',o.x*T,o.y*T-12)}
function drawDrums(o){const X=o.x*T,Y=o.y*T,on=mode=='gig';drawSprite('club_drums',X,Y-8);if(on){const k=(now*8|0)%7;P(X+1+k,Y-6,2,1,'#fff6c8');P(X+24+(6-k),Y-7,2,1,'#fff6c8')}}
function drawKeys(o){drawSprite('club_keys',o.x*T,o.y*T)}
function drawMic(o){drawSprite('club_mic',o.x*T,o.y*T-8)}
function drawGtrStand(o){drawSprite(guy.pose&&guy.pose.gig?'club_guitar_stand_empty':'club_guitar_stand',o.x*T,o.y*T-8)}
function drawVanity(o){drawSprite('club_vanity',o.x*T,o.y*T-12)}
function drawRider(o){drawSprite('club_rider',o.x*T,o.y*T-2)}
function drawBar(o){drawSprite('club_bar',o.x*T-16,o.y*T)}
// Side-on sprites face east; flip for props on an east wall.
function drawBarShelf(o){drawSprite('club_bar_shelf_side',o.x*T,o.y*T,null,true)}
function drawAmpSide(o){drawSprite('club_amp_side',o.x*T,o.y*T-12,null,o.flip)}
function drawSinkSide(o){const X=o.x*T,Y=o.y*T;drawSprite('sink_side',X,Y-8,null,o.flip);if(using(o))P(X+7,Y+3,2,4,'#7fc8f0')}
function drawRoundTable(o){const X=o.x*T,Y=o.y*T,f=(now*9|0)%3;drawSprite('club_round_table',X,Y);P(X+7,Y+1+(f==2?1:0),2,f==2?1:2,f?'#ffb84a':'#fff2a8');P(X+7+(f==1?1:0),Y+1,1,1,'#fff6d8')}
// Playing: the dim glass keys light up in cycling colours.
const JUKE_LIT=[{1:'#ff5d9e',t:'#ff8fbe',2:'#ffd23f',3:'#fff2a8'},{1:'#5fd3e8',t:'#9fe6f2',2:'#ff5d9e',3:'#ffd0e4'},{1:'#ffd23f',t:'#ffe88a',2:'#5fd3e8',3:'#e8fbff'}];
function drawJukebox(o){drawSprite('club_jukebox',o.x*T,o.y*T-12,using(o)?JUKE_LIT[(now*4|0)%3]:null)}
function drawMerch(o){drawSprite('club_merch',o.x*T,o.y*T-4)}
function drawFOH(o){const X=o.x*T,Y=o.y*T-8;drawSprite('club_foh_desk',X,Y);const M=[8,1,10,2],on=day&&(day.live||day.soundcheck||S.min>=19*60);
  if(on)for(let i=0;i<M[2];i++){const l=(Math.sin(now*(7+i%3)+i*1.7)*.5+.5)*(day.live?1:.5);if(l>.3)P(X+M[0]+i,Y+M[1],1,1,l>.85?'#ff5d5d':l>.65?'#ffd23f':'#6ee07a')}}
function drawCandle(X,Y){const f=(now*9|0)%3;P(X,Y+(f==2?1:0),2,f==2?1:2,f?'#ffb84a':'#fff2a8');P(X+(f==1?1:0),Y,1,1,'#fff6d8')}
function drawHighTop(o){const X=o.x*T,Y=o.y*T-12,a=[7,3];drawSprite('club_hightop',X,Y);drawCandle(X+a[0],Y+a[1])}
function drawBooth(o){const X=o.x*T,Y=o.y*T-8,a=[15,29];drawSprite('club_booth',X,Y);drawCandle(X+a[0],Y+a[1])}
function drawKegs(o){drawSprite('club_kegs',o.x*T,o.y*T-8)}
function drawCrates(o){drawSprite('club_crates',o.x*T,o.y*T-12)}

/* band and club staff */
const BAND=[
 {id:'jax',name:'Jax',role:'Drummer',look:{skin:'#e8b88a',hair:'#d4a12e',hs:'curly',s:'#2b2b2b',sd:'#1a1a1a',p:'#3a3f5c'},stage:[10,1,'sit'],hang:[[5,4,'up'],[2,2,'down']],arrive:18*60+35,leave:23*60+5},
 {id:'mia',name:'Mia',role:'Keys',look:{skin:'#8d5a3b',hair:'#1a1a1a',hs:'long',s:'#e04a3a',sd:'#b8352a',p:'#2d2d38'},stage:[17,1,'stand'],hang:[[6,3,'left'],[1,2,'down']],arrive:18*60+45,leave:23*60+10},
 {id:'dee',name:'Dee',role:'Club owner',look:{skin:'#f1c9a5',hair:'#7a7a7a',hs:'short',s:'#5b3d8a',sd:'#46306b',p:'#2d2d38',glasses:1},seat:[14,14],face:'up',arrive:17*60,leave:24*60,boss:1},
 {id:'lou',name:'Lou',role:'Bartender',look:{skin:'#c68863',hair:'#3a2216',hs:'short',s:'#f4f4f4',sd:'#d0d0d0',p:'#2b2b2b',tie:1},seat:[23,9],face:'left',arrive:16*60,leave:24*60},
 {id:'rae',name:'Rae',role:'Sound engineer',look:{skin:'#e0ac80',hair:'#c4572a',hs:'long',s:'#2b2b2b',sd:'#1a1a1a',p:'#3a3f5c'},seat:[12,13],face:'up',arrive:18*60+15,leave:23*60+30}];
Object.assign(CHAT,{jax:['Count us in loud tonight. My wrists are ready.','I broke a stick last night. Worth it.','If you speed up, I’m following you. No pressure.'],
 mia:['I wrote a little keys part for the bridge. Listen for it.','Saturday crowds are the best crowds.','Hydrate. Then rock.'],
 dee:['Pack this place and we’ll talk bigger nights.','Sound guy says the mic’s hot tonight. Don’t eat it.','I booked you for a reason, kid.'],
 rae:['Soundcheck early and I can make you sound like a record.','If the monitor squeals, it was the guitarist. Always.','I’ve mixed this room a thousand nights. It likes mids.'],
 lou:['First soda’s on the house. Second one isn’t.','You guys are louder than the last band. I like it.','Tip your bartender. And your drummer.']});
const CC=SC.club.objs;
const sitMenu=o=>[['Sit and people-watch',()=>clubActs.sit(o)]];
CC.push(
 {id:'amp1',n:'Amp',x:8,y:1,w:1,h:1,tall:1,draw:drawAmp},{id:'amp2',n:'Amp',x:19,y:1,w:1,h:1,tall:1,draw:drawAmp},
 {id:'drums',n:'Drum kit',x:9,y:2,w:2,h:1,draw:drawDrums},{id:'keys',n:'Keyboard',x:16,y:2,w:2,h:1,draw:drawKeys},
 {id:'gtr',n:'Your guitar',x:12,y:2,w:1,h:1,draw:drawGtrStand},
 {id:'mic',n:'Microphone',x:13,y:4,w:1,h:1,st:[13,3],draw:drawMic,menu:micMenu},
 {id:'gcouch',n:'Green room couch',x:1,y:1,w:2,h:1,st:[1,2],draw:drawBCouch,menu:()=>[['Relax before the show',clubActs.relax]]},
 {id:'vanity',n:'Mirror',x:5,y:1,w:1,h:1,st:[5,2],tall:1,draw:drawVanity,menu:()=>[['Fix your hair',clubActs.fixHair]]},
 {id:'rider',n:'Snack table',x:4,y:3,w:2,h:1,st:[4,4],draw:drawRider,menu:()=>[['Grab something from the snack table',clubActs.rider]]},
 {id:'wamp',n:'Practice amp',x:1,y:4,w:1,h:1,st:[2,4],tall:1,draw:drawAmpSide,menu:()=>[[day&&day.warm?'Warm up again':'Warm up on guitar',clubActs.warm]]},
 {id:'toilet_c1',n:'Toilet',x:1,y:7,w:1,h:1,st:[1,8],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'toilet_c2',n:'Toilet',x:3,y:7,w:1,h:1,st:[3,8],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'csink',n:'Sink',x:4,y:10,w:1,h:1,st:[3,10],tall:1,flip:1,draw:drawSinkSide,menu:()=>[['Wash hands',clubActs.wash]]},
 {id:'kegs1',n:'Kegs',x:21,y:1,w:2,h:1,draw:drawKegs},{id:'kegs2',n:'Kegs',x:23,y:1,w:2,h:1,draw:drawKegs},
 {id:'crates1',n:'Crates',x:21,y:4,w:1,h:1,tall:1,draw:drawCrates},{id:'crates2',n:'Crates',x:24,y:4,w:1,h:1,tall:1,draw:drawCrates},
 {id:'bar',n:'Bar',x:22,y:7,w:1,h:5,st:[21,9],draw:drawBar,menu:barMenu},
 {id:'barshelf',n:'Bottles',x:24,y:7,w:1,h:5,draw:drawBarShelf},
 ...[3,7].map(x=>({id:'rt'+x,n:'Table',x,y:13,w:1,h:1,st:[x,14],draw:drawRoundTable,menu:sitMenu})),
 {id:'ht1',n:'High-top',x:9,y:7,w:1,h:1,st:[8,7],tall:1,draw:drawHighTop,menu:o=>[['Lean at the high-top',()=>clubActs.lean(o)]]},
 {id:'ht2',n:'High-top',x:19,y:11,w:1,h:1,st:[18,11],tall:1,draw:drawHighTop,menu:o=>[['Lean at the high-top',()=>clubActs.lean(o)]]},
 {id:'foh',n:'Sound desk',x:11,y:12,w:3,h:1,draw:drawFOH},
 ...[16,19,22].map((x,i)=>({id:'booth'+i,n:'Booth',x,y:13,w:2,h:3,st:[x==22?24:x+2,15],draw:drawBooth,menu:o=>[['Sit in the booth',()=>clubActs.booth(o)]]})),
 {id:'jukebox',n:'Jukebox',x:1,y:12,w:1,h:1,st:[2,12],tall:1,draw:drawJukebox,menu:()=>[buy('Play a song on the jukebox',1,clubActs.jukebox)]},
 {id:'merch',n:'Merch table',x:8,y:15,w:2,h:1,st:[9,14],draw:drawMerch,menu:()=>[day&&day.showDone&&!day.missed?(day.signed?['Already signed everything tonight',()=>null,true]:['Sign autographs and sell merch',clubActs.sign]):['Merch opens after the show',()=>null,true]]},
 {id:'cplant1',n:'Plant',x:1,y:15,w:1,h:1,draw:drawPlant},{id:'cplant2',n:'Plant',x:24,y:12,w:1,h:1,draw:drawPlant},
 {id:'clamp1',n:'Lamp',x:1,y:17,w:1,h:1,draw:drawLamp,lamp:1},{id:'clamp2',n:'Lamp',x:24,y:17,w:1,h:1,draw:drawLamp,lamp:1},
 {id:'mycar',n:'Your car',x:6,y:18,w:3,h:2,st:[9,18],draw:drawMyCar,menu:()=>{const s=day&&(day.showDone||day.missed),l=s?'Drive home':'Leave before the show (no-show)';return[[l,()=>clubActs.leave(false)],[l+' yourself (driving game)',()=>clubActs.leave(true)]]}},
 {id:'cp1',x:11,y:18,w:3,h:2,c:'#5fae6a',cd:'#3f8a4f',draw:drawParked},{id:'cp2',x:15,y:18,w:3,h:2,c:'#9b6fc9',cd:'#7d55a8',draw:drawParked},{id:'cp3',x:19,y:18,w:3,h:2,c:'#ececec',cd:'#bbb',draw:drawParked});
function micMenu(){if(!day)return[];if(day.showDone)return[[day.missed?'You missed the show tonight':'The show’s over. What a night!',()=>null,true]];const t=S.min,it=[];
  if(!day.soundcheck)it.push(['Soundcheck',clubActs.soundcheck]);
  it.push(t>=19.75*60?['Start the show!',clubActs.show]:[`Start the show (opens at 7:45, showtime is 8:00)`,()=>null,true]);return it}
function barMenu(){const it=[buy('Soda',3,()=>clubActs.drink('soda')),buy('Burger and fries',9,()=>clubActs.drink('burger'))];
  if(day&&day.showDone&&!day.missed&&!day.round)it.push(buy('Buy the band a round',20,clubActs.round));return it}

/* club day */
function newClubDay(){const lvl=S.job.lvl;day={kind:'club',soundcheck:false,warm:false,showDone:false,missed:false,gig:null,signed:false,round:false,perfLog:0,flags:{},tasks:[],checks:[]};
  npcs=BAND.map(b=>{const seat=b.stage?[b.stage[0],b.stage[1]]:b.seat,n=Object.assign({},b,{seat,x:12*T+8,y:15*T+12,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null});
    n.stagePose=b.stage?(b.stage[2]=='sit'?{kind:'sit',face:'down',at:[seat[0]*T+8,seat[1]*T+12]}:poseAt(seat[0],seat[1],'down')):null;
    n.seatPose=b.stage?null:poseAt(seat[0],seat[1],b.face);return n});
  const N=6+lvl*3+Math.min(6,Math.floor((S.fans||0)/20)),spots=shuffle([...Array(48)].map((_,i)=>[8+i%12,6+Math.floor(i/12)]).filter(([x,y])=>!(x==9&&y==7)));
  for(let i=0;i<N;i++){const sk=pick(['#f2c48d','#c68863','#8d5a3b','#e8b88a','#f1c9a5','#5e3a24']),sh=pick(['#2f86c9','#e04a3a','#5fae6a','#ffd23f','#9b6fc9','#ececec','#e85a8a','#2b2b2b']);
    npcs.push({id:'fan'+i,crowd:1,name:'Fan',look:{skin:sk,hair:pick(['#1a1a1a','#4a2c1a','#d4a12e','#c4572a','#6b4a2a']),hs:pick(['short','long','curly','short']),s:sh,sd:sh,p:pick(['#2d2d38','#3a3f5c','#55606e'])},
      spot:spots[i],arrive:19.25*60+Math.random()*40,leave:22*60+Math.random()*45,ph:Math.random()*6,x:12*T+8,y:16*T+12,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null,
      bounce(){return day&&day.live?Math.max(0,Math.sin(now*9+this.ph))*(1+(rg?rg.crowd:50)/35):0}})}
  for(const n of npcs)if(!n.crowd&&S.min>=n.arrive&&S.min<n.leave){n.present=1;placeBand(n)}}
function placeBand(n){if(n.stage){const [x,y,f]=n.hang[0];n.x=x*T+8;n.y=y*T+12;n.state='hang';n.pose=poseAt(x,y,f);n.until=S.min+20+Math.random()*30}else{n.x=n.seat[0]*T+8;n.y=n.seat[1]*T+12;n.state='seat';n.pose=n.seatPose}}
function clubThink(n){const t=S.min;if(n.hold)return;
  if(n.state=='walk'){if(!n.path.length){n.state=n.next.state;n.pose=n.next.pose;n.until=n.next.until;if(n.state=='gone')n.present=0}return}
  if(n.state=='away'){if(t>=n.arrive&&t<n.leave){n.present=1;n.x=12*T+8;n.y=16*T-4;if(n.crowd){const [x,y]=n.spot;send(n,x,y,'watch',poseAt(x,y,'up'),0)}else if(n.stage){const [x,y,f]=n.hang[0];send(n,x,y,'hang',poseAt(x,y,f),t+30)}else send(n,n.seat[0],n.seat[1],'seat',n.seatPose,0)}return}
  if(n.state=='gone')return;
  if(t>=n.leave&&!(n.stage&&day.live)){send(n,12,15,'gone',null,0);return}
  if(n.stage){
    if(day.live||(!day.showDone&&t>=19.85*60)){if(n.state!='stage'){const [x,y]=n.seat;send(n,x,y,'stage',n.stagePose,0)}return}
    if(day.showDone&&n.state=='stage'){const y=n.id=='jax'?8:10;send(n,20,y,'hang',poseAt(20,y,'right'),t+30);return}
    if(n.state=='hang'&&t>=n.until){const pool=day.showDone?[[20,8,'right'],[20,10,'right'],[16,12,'up'],[8,7,'right']]:n.hang,[x,y,f]=pick(pool);send(n,x,y,'hang',poseAt(x,y,f),t+20+Math.random()*25)}return}
  if(n.id=='dee'&&n.state=='seat'&&t>=(n.until||0)){n.until=t+40+Math.random()*40;const [x,y,f]=pick([[14,14,'up'],[20,9,'right'],[15,12,'up'],[5,14,'up']]);send(n,x,y,'seat',poseAt(x,y,f),0)}
  if(n.id=='lou'&&n.state=='seat'&&Math.random()<.002){const y=7+(Math.random()*5|0);send(n,23,y,'seat',poseAt(23,y,'left'),0)}}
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
  for(let i=0;i<3;i++){const x=(9+i*4)*T+8+Math.sin(now*1.5+i)*20;X0.fillStyle=C[(i+(now*2|0))%3];X0.beginPath();X0.moveTo(x,0);X0.lineTo(x-26,6*T);X0.lineTo(x+26,6*T);X0.fill()}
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
 wash:()=>{const s=CO('csink');return A('Wash hands',[go(s),use(s,{face:'right',dur:3,fx:{hygiene:3}})])},
 drink:k=>{const b=CO('bar'),c=k=='soda'?3:9;return A(k=='soda'?'Soda':'Burger',[go(b),use(b,{face:'right',dur:3,end:()=>{S.money-=c;guy.carry=k=='soda'?'mug':'plate'}}),use(b,{face:'right',dur:k=='soda'?5:12,fx:k=='soda'?{energy:1.4,fun:.5,bladder:-1.2}:{hunger:3.5,fun:.3},end:()=>guy.carry=null})])},
 round:()=>{const b=CO('bar');return A('Buy the band a round',[go(b),use(b,{face:'right',dur:10,fx:{social:2,fun:.8},start:()=>{S.money-=20;day.round=1},end:()=>{for(const k of ['jax','mia'])S.rel[k]=clamp((S.rel[k]||0)+6);toast('Cheers! Jax and Mia appreciate it.')}})])},
 sit:o=>A('People-watch',[go(o),use(o,{pose:'sitUp',dur:20,fx:{fun:.4,social:.6}})]),
 lean:o=>A('Lean at the high-top',[go(o),use(o,{face:o.st[0]<o.x?'right':'left',dur:15,fx:{fun:.4,social:.5}})]),
 booth:o=>A('Sit in the booth',[go(o),use(o,{pose:'sit',face:'up',at:[o.x*T+16,15*T+10],over:1,dur:25,fx:{fun:.5,social:.4,energy:.3}})]),
 jukebox:()=>{const j=CO('jukebox');return A('Jukebox',[go(j),use(j,{face:'left',dur:6,start:()=>S.money-=1,fx:{fun:1.2}})])},
 sign:()=>{const m=CO('merch');return A('Sign autographs',[go(m),use(m,{dur:20,fx:{fun:1,social:1.2},end:()=>{day.signed=1;const g=day.gig||{fans:0},f=Math.max(1,Math.round(g.fans/2)),cash=f*4+(g.fans*2);S.fans=(S.fans||0)+f;S.money+=cash;g.merch=cash;toast(`Signed ${f+g.fans} autographs and sold $${cash} of merch. +${f} fans.`)}})])},
 leave:game=>{const c=CO('mycar');return A('Head home',[go(c),{t:'fn',f:()=>clubReport(game)}])}};
function clubAuto(){idle=0;if(!day)return;const n=S.need,t=S.min,q=a=>{a.auto=1;queue.push(a)};
  const fix=k=>k=='hunger'?clubActs.rider():k=='energy'?clubActs.relax():k=='bladder'?oacts.toilet(CO('toilet_c1')):k=='hygiene'?clubActs.fixHair():k=='social'?(()=>{const f=npcs.find(x=>x.present&&!x.crowd&&!x.boss&&x.state!='walk');return f?oacts.talk(f,'chat'):null})():S.money>=1?clubActs.jukebox():null;
  for(const k of ['bladder','hunger','energy','hygiene','social','fun'])if(n[k]<30&&!(day.live)){const a=fix(k);if(a)return q(a)}
  if(!day.showDone){if(t>=19.75*60)return q(clubActs.show());if(!day.soundcheck)return q(clubActs.soundcheck());if(!day.warm)return q(clubActs.warm());return q(clubActs.relax())}
  if(!day.missed&&!day.signed)return q(clubActs.sign());
  if(t>=23*60)return q(clubActs.leave(false));
  const low=NEEDS.map(x=>x.k).sort((a,b)=>n[a]-n[b])[0];const a=n[low]<50?fix(low):clubActs.sit(CO('rt3'));if(a)q(a)}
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
