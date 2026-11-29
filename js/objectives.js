// "Next:" objective hints: works out where Leo should go next, shows a bouncing arrow over it
// (or an arrow at the screen edge when it's off-camera), and a banner that pans the camera there.
const HINTS=(()=>{try{return localStorage.getItem('ll-hints')!=='off'}catch(e){return true}})();
let hintsOn=HINTS;
const objIn=(sc,id)=>SC[sc].objs.find(o=>o.id==id);
function objective(){if(!hintsOn||mode!='play')return null;const t=S.min;
  const at=(sc,id,text)=>{const o=objIn(sc,id);return o?{o,text}:null},tile=(x,y,text)=>({tile:[x,y],text});
  if(scene=='office'&&day){
    if(day.drillOn&&tileOf()[1]<21)return tile(21,22,'Fire drill! Get outside to the parking lot.');
    if(!day.punched)return at('office','timeclock','Punch in at the time clock in the lobby.');
    const m=day.tasks.find(k=>k.kind=='meeting');if(m&&!m.done&&t>=10*60+15&&t<10*60+45)return at('office','conf','Standup meeting: take a seat in the conference room (top middle).');
    if(guy.carry=='papers')return at('office','bossdesk','Bring the report to the boss’s desk (top right office).');
    if(day.printout)return at('office','copier','Pick up your printout at the copier (copy room, left of the lobby).');
    if(day.tasks.some(k=>k.digital&&k.arrived&&!k.done&&!k.printed))return at('office','mycube','Check your inbox at your cubicle.');
    if(day.cakeOut&&!day.cakeGone&&!day.cakeHad)return at('office','btable','There’s birthday cake in the break room (top left).');
    if(t>=17*60)return at('office','mycar','Workday’s over. Head to your car.');
    return null}
  if(scene=='club'&&day){
    if(!day.showDone&&t>=19.75*60)return at('club','mic','Showtime! Get to the mic on stage.');
    if(!day.soundcheck&&!day.showDone)return at('club','mic','Do a soundcheck at the mic on stage.');
    if(!day.showDone&&!day.warm)return at('club','wamp','Warm up on the practice amp in the green room (optional).');
    if(day.showDone&&!day.missed&&!day.signed)return at('club','merch','Sign autographs at the merch table by the door.');
    if(day.showDone)return at('club','mycar','Head home whenever you’re ready.');
    return null}
  if(scene=='diner'&&day){
    if(!day.punched)return at('diner','dclock','Clock in at the time clock by the front door.');
    if(!day.rushDone&&t>=11.5*60)return at('diner','griddle','The lunch rush is on! Get to the griddle.');
    if(!day.prepped&&!day.rushDone)return at('diner','prep','Prep the ingredients at the prep counter (makes the rush easier).');
    if(day.rushDone&&!day.ate)return at('diner','staff','Grab the free staff meal at the staff table.');
    if(t>=15*60)return at('diner','mycar','Shift’s over. Head to your car.');
    if(day.rushDone&&day.dishPerf<3)return at('diner','dishpit','Wash dishes until the end of your shift (optional).');
    return null}
  {const pl=placeAt(scene);if(pl)return pl.objective()}
  if(scene=='home'){
    if(S.job&&workday()&&S.worked!==S.day){const J=JOB();if(t>=J.start-75&&t<=J.close)return at('home','car',jobKind()=='music'?'Gig tonight. Take the car to the Rusty Anchor.':jobKind()=='chef'?'Lunch shift today. Take the car to the Sunny Side Diner.':'Time for work. Take the car to Gridline Corp.')}
    if(S.bills&&S.bills.some(b=>b.due<=S.day))return at('home','mailbox',`Bills are due. Pay them at the mailbox ($${billTotal()}).`);
    const ready=HOME_OBJS.find(o=>o.id.startsWith('plot')&&S.plots[o.i].s>=4);if(ready)return{o:ready,text:'Veggies are ready to harvest in the garden.'};
    return null}
  return null}
function goalPos(g){if(g.tile)return[g.tile[0]*T+8,g.tile[1]*T-2];const o=g.o;return[o.x*T+o.w*8,o.y*T-(o.tall?16:4)]}
let curGoal=null;
function drawGoal(){curGoal=objective();const g=curGoal;if(!g)return;if(g.o&&guy.pose&&guy.pose.o===g.o)return;
  const [x,y]=goalPos(g),sx=x-cam.x,sy=y-cam.y,b=Math.round(Math.sin(now*5)*2);
  if(sx>=6&&sx<=314&&sy>=10&&sy<=190){const X=Math.round(x),Y=Math.round(y)-8+b;
    P(X-4,Y-1,9,1,'#1a0d20');P(X-5,Y,11,3,'#1a0d20');P(X-4,Y+3,9,2,'#1a0d20');P(X-3,Y+5,7,2,'#1a0d20');P(X-2,Y+7,5,2,'#1a0d20');P(X-1,Y+9,3,1,'#1a0d20');
    P(X-4,Y,9,3,'#ffd23f');P(X-3,Y+3,7,2,'#ffd23f');P(X-2,Y+5,5,2,'#ffd23f');P(X-1,Y+7,3,2,'#ffd23f');P(X-3,Y,3,1,'#fff6b0');return}
  // off-screen: arrow on the edge of the screen pointing at it
  X0.setTransform(1,0,0,1,0,0);const cx=160,cy=96,dx=sx-cx,dy=sy-cy,k=Math.min(Math.abs(150/(dx||1e-6)),Math.abs(84/(dy||1e-6))),ex=cx+dx*k,ey=cy+dy*k,a=Math.atan2(dy,dx);
  X0.save();X0.translate(Math.round(ex),Math.round(ey));X0.rotate(a);X0.fillStyle='#1a0d20';X0.beginPath();X0.moveTo(9,0);X0.lineTo(-6,-8);X0.lineTo(-6,8);X0.fill();X0.fillStyle='#ffd23f';X0.beginPath();X0.moveTo(6,0);X0.lineTo(-4,-5);X0.lineTo(-4,5);X0.fill();X0.restore();
  X0.setTransform(1,0,0,1,-Math.round(cam.x),-Math.round(cam.y))}
function renderGoal(){const el=$('goal'),g=mode=='play'?curGoal:null;el.hidden=!g;if(g&&el.dataset.t!==g.text){el.dataset.t=g.text;el.textContent='Next: '+g.text}}
$('goal').onclick=()=>{if(!curGoal)return;const [x,y]=goalPos(curGoal);cam.follow=false;cam.x=clampN(x-160,0,WW*T-320);cam.y=clampN(y-96,0,WH*T-192)};
function renderHintBtn(){const b=$('hintbtn');b.setAttribute('aria-pressed',hintsOn);b.textContent='Hints '+(hintsOn?'on':'off')}
$('hintbtn').onclick=()=>{hintsOn=!hintsOn;try{localStorage.setItem('ll-hints',hintsOn?'on':'off')}catch(e){}renderHintBtn()};
renderHintBtn();
