// Coworker AI: schedules, walking, talking, relationships and the boss’s rounds.
const SPOT={coffee:()=>[1,2,'up'],cooler:()=>pick([[1,9,'right'],[3,9,'left'],[1,10,'up'],[3,10,'up']]),rest:()=>pick([[31,18,'up'],[28,18,'up']]),copier:()=>[5,17,'left'],pingpong:()=>[31,10,'left'],arcade:()=>[33,9,'up']};
const tileN=n=>[Math.floor(n.x/T),Math.floor(n.y/T)];
const poseAt=(x,y,face,kind='stand')=>({kind,face,at:[x*T+8,y*T+(kind=='sitUp'?8:12)]});
function makeNPCs(){npcs=STAFF.map(s=>{const seat=s.cube?[s.cube[0]+1,s.cube[1]+2]:s.seat,sp=s.cube?{kind:'sitUp',face:'up',at:[seat[0]*T+8,seat[1]*T+4]}:Object.assign(poseAt(seat[0],seat[1],s.seatPose.face,s.seatPose.kind),s.boss?{at:[seat[0]*T+8,seat[1]*T+10]}:{});
  const n=Object.assign({},s,{seat,seatPose:sp,x:17*T+8,y:19*T+12,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null});
  if(S.min>=n.arrive&&S.min<n.leave){n.present=1;n.x=seat[0]*T+8;n.y=seat[1]*T+12;n.state='seat';n.pose=sp;n.until=S.min+20+Math.random()*60}return n})}
const npc=id=>npcs.find(n=>n.id==id);
function send(n,x,y,state,pose,until){const p=path(tileN(n),[x,y]);if(!p){n.x=x*T+8;n.y=y*T+12;n.path=[]}else n.path=p;n.state='walk';n.next={state,pose,until};n.goalXY=[x,y];n.pose=null}
function goSeat(n){send(n,n.seat[0],n.seat[1],'seat',n.seatPose,S.min+40+Math.random()*60)}
function moveNPC(n,d){if(!n.path.length)return;const [tx,ty]=n.path[0],dx=tx-n.x,dy=ty-n.y,dist=Math.hypot(dx,dy),st=40*d;
  if(Math.abs(dx)>Math.abs(dy))n.dir=dx<0?'left':'right';else if(dy)n.dir=dy<0?'up':'down';
  if(dist<=st){n.x=tx;n.y=ty;n.path.shift()}else{n.x+=dx/dist*st;n.y+=dy/dist*st}n.wt+=d;n.fr=1+((n.wt*7|0)%2)}
function hold(n){if(n.state=='walk'){n.resume={...n.next,xy:n.goalXY};n.path=[];n.state='held'}n.hold=1}
function unhold(n){n.hold=0;n.talkFace=null;if(n.resume){const r=n.resume;n.resume=null;send(n,r.xy[0],r.xy[1],r.state,r.pose,r.until)}}
function think(n){const t=S.min;if(n.hold)return;
  if(n.state=='walk'){if(!n.path.length){n.state=n.next.state;n.pose=n.next.pose;n.until=n.next.until;if(n.state=='gone'){n.present=0}}return}
  if(n.state=='away'){if(t>=n.arrive&&t<n.leave){n.present=1;n.x=17*T+8;n.y=19*T+12;goSeat(n)}return}
  if(n.state=='gone')return;
  if(t>=n.leave){send(n,17,19,'gone',null,0);return}
  if(day.drillOn){if(n.state!='drill'){const i=npcs.indexOf(n);send(n,20+i,22+(i%2),'drill',poseAt(20+i,22+(i%2),'up'),0)}return}
  if(n.state=='drill'){goSeat(n);return}
  if(n.boss){
    if(n.state=='seat'&&day.rounds.length&&t>=day.rounds[0]){day.rounds.shift();day.inspected=0;n.route=[[29,6],[29,8],[24,11],[8,11],[8,14],[25,14],[29,8],[29,6]];n.state='round'}
    if(n.state=='round'){if(n.route.length){const [x,y]=n.route.shift();send(n,x,y,'round',null,0)}else goSeat(n);return}}
  if(n.meet&&!n.met&&t>=10*60+26&&t<10*60+50){n.met=1;const [x,y,f,k]=n.meet;send(n,x,y,'meeting',f?poseAt(x,y,f,k):{kind:'sit',face:'down',at:[x*T+8,y*T+12]},0);return}
  if(n.state=='meeting'){if(t>=10*60+50||day.meetingDone)goSeat(n);return}
  if(n.lunch&&!n.ate&&t>=n.lunch&&t<n.lunch+60){n.ate=1;if(n.lunchSpot=='couch')send(n,7,5,'lunch',{kind:'sit',face:'down',at:[8*T,4*T+10],over:1},t+40);else{const [x,y,f,k]=n.lunchSpot;send(n,x,y,'lunch',k=='sit'?{kind:'sit',face:'down',at:[x*T+8,y*T+12]}:poseAt(x,y,f,k),t+45)}return}
  if(n.state=='lunch'||n.state=='errand'){if(t>=n.until){n.errand=null;goSeat(n)}return}
  if(n.state=='seat'&&n.err&&t>=n.until){let r=Math.random(),e=n.err[0][0];for(const [k,w] of n.err){if((r-=w)<0){e=k;break}}const [x,y,f]=SPOT[e]();n.errand=e;send(n,x,y,'errand',poseAt(x,y,f),t+8+Math.random()*12)}}
function drawNPC(n){const p=n.pose,at=p&&p.at||[n.x,n.y],sitting=p&&p.kind!='stand',face=n.talkFace&&!sitting?n.talkFace:(p?p.face:n.dir),h=HEAD;
  drawGuy(at[0],at[1]-(n.bounce?n.bounce():0),face,p?p.kind:'stand',p||n.hold?0:n.fr,false,n.look);n.head=HEAD;HEAD=h}
function npcAt(px,py){for(const n of npcs){if(!n.present||n.crowd)continue;const at=n.pose&&n.pose.at||[n.x,n.y];if(Math.abs(px-at[0])<7&&py<at[1]+2&&py>at[1]-22)return n}return null}
function npcTitle(n){return `${n.name} · ${n.role}`+(n.boss?'':` · ${relLabel(n.id)}`)}
function npcMenu(n){if(scene=='home')return friendMenu(n);if(scene=='club')return clubNpcMenu(n);if(scene=='diner')return dinerNpcMenu(n);if(placeAt(scene))return placeAt(scene).npcMenu(n);if(n.boss)return[['Chat',()=>oacts.talk(n,'chat')],['Ask for a raise',()=>oacts.talk(n,'raise'),!!day.askedRaise]];
  const it=[['Chat',()=>oacts.talk(n,'chat')],['Tell a joke',()=>oacts.talk(n,'joke')],['Talk shop',()=>oacts.talk(n,'shop')],['Complain about the boss',()=>oacts.talk(n,'complain')]];
  const g=day.tasks.find(k=>k.arrived&&!k.done&&k.app=='g');
  if(g&&n.id!='rosa')it.push((S.rel[n.id]||0)>=50&&!n.helped?[`Ask for help with “${g.title}”`,()=>oacts.talk(n,'help')]:[`Ask for help (needs to be a friend${n.helped?', already helped today':''})`,()=>null,true]);
  if(day.cake&&day.cakeFor==n.id&&!day.wished)it.push(['Wish happy birthday',()=>oacts.talk(n,'bday')]);return it}
const faceDir=(ax,ay,bx,by)=>Math.abs(bx-ax)>Math.abs(by-ay)?(bx<ax?'left':'right'):(by<ay?'up':'down');
function nearTile(n){const [x,y]=tileN(n),c=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>walkable(a,b)).map(t=>[t,path(tileOf(),t)]).filter(v=>v[1]).sort((a,b)=>a[1].length-b[1].length);return c.length?c[0][0]:[x,y]}
function bossNear(r=7){const b=npc('boss');if(!b||!b.present)return false;const [bx,by]=tileN(b),[lx,ly]=tileOf();return Math.abs(bx-lx)+Math.abs(by-ly)<=r}
function talkEnd(n,k){const r=S.rel[n.id]??10;let d=0,msg='';
  if(k=='chat'){d=n.boss?3:5;msg=`${n.name}: “${pick(CHAT[n.id]).replace('Leo',S.name)}”`}
  else if(k=='joke'){if(Math.random()<.45+r/200+(n.likes=='joke'?.15:0)){d=8;S.need.fun=clamp(S.need.fun+8);msg=`${n.name} cracks up.`}else{d=-3;msg='Awkward silence…'}}
  else if(k=='shop'){d=3;if(!n.shop){n.shop=1;bumpPerf(1)}msg=`${n.name} shares a tip about the quarterly numbers.`}
  else if(k=='complain'){d=6;S.need.fun=clamp(S.need.fun+4);if(bossNear()){bumpPerf(-6);msg='Mr. Whitfield overheard that. Yikes.'}else msg=`${n.name} nods. “Tell me about it.”`}
  else if(k=='help'){n.helped=1;const g=day.tasks.find(t=>t.arrived&&!t.done&&t.app=='g');if(g){g.done=1;g.score=.9;g.helped=n.name;msg=`${n.name} helped finish “${g.title}”.`}d=1}
  else if(k=='bday'){day.wished=1;d=10;msg=`${n.name}: “Aw, thank you!”`}
  else if(k=='raise'){day.askedRaise=1;if(S.job.perf>=85&&S.job.lvl<career().length-1)msg=promote();else{bumpPerf(-2);msg=n.id=='dee'?'“Not yet, kid. Pack this place first.”':n.id=='rita'?'“Show me a cleaner lunch rush first, hon.”':`“Not this quarter, ${S.name}.”`}}
  S.rel[n.id]=clamp(r+d);toast(msg+(d&&!n.boss?` (${n.name} ${d>0?'+':''}${d})`:''))}
function inspect(){const p=guy.pose;let d=0,msg;
  if(p&&p.busy){d=1;msg='The boss walks by your desk and nods. Nice.'}
  else if(p&&p.slack){d=-4;msg='Caught slacking by the boss!'}
  else if(p&&p.o&&p.o.id=='conf'&&day.meetingDone===undefined){msg='The boss sees you waiting for the meeting.'}
  else{const f=npcs.find(n=>!n.boss&&n.present&&(S.rel[n.id]||0)>=60&&n.state=='seat');
    if(f&&!day.covered){day.covered=1;S.rel[f.id]=clamp(S.rel[f.id]+2);msg=`${f.name} covered for you while you were away from your desk.`}
    else{d=-1;msg=`The boss stopped by your desk. “Where’s ${S.name}?”`}}
  bumpPerf(d);day.checks.push(d);toast(msg)}
