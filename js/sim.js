// Pathfinding, the action queue, needs decay and free will.
/* ---------- simulation ---------- */
const walkable=(x,y)=>y>=0&&y<WH&&x>=0&&x<WW&&!'WFRA'.includes(MAP[y][x])&&!BLK[y][x];
const tileOf=()=>[Math.floor(guy.x/T),Math.floor(guy.y/T)];
function path(s,g){const k=(x,y)=>y*WW+x,start=k(s[0],s[1]),prev=new Map([[start,-1]]),q=[s];
  while(q.length){const [x,y]=q.shift();
    if(x==g[0]&&y==g[1]){const out=[];let c=k(x,y);while(c!=start){out.unshift([(c%WW)*T+8,(c/WW|0)*T+12]);c=prev.get(c)}return out}
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,n=k(nx,ny);if(!prev.has(n)&&walkable(nx,ny)){prev.set(n,k(x,y));q.push([nx,ny])}}}
  return null}
function settle(){const [x,y]=tileOf();guy.path=[[x*T+8,y*T+12]]}
function cancel(i){const q=queue[i];if(q&&q.npc)unhold(q.npc);if(i==0){queue.shift();guy.pose=null;guy.carry=null;settle()}else queue.splice(i,1)}
function cancelAll(){queue.forEach(q=>q.npc&&unhold(q.npc));queue=[];guy.pose=null;guy.carry=null;settle()}
function enqueue(a){cam.follow=true;if(queue[0]&&(queue[0].auto||queue[0].soft||queue[0].label=='Walk'))cancel(0);if(queue.length>=5){toast('That’s enough plans for now.');return}queue.push(a);if(queue.length>1)toast(`Queued after “${queue[0].label}”. Press × next to it under Doing to go right away.`)}
function next(a){a.i++;a.el=0;if(a.i>=a.steps.length)queue.shift()}
function run(a,gm){const s=a.steps[a.i];
  if(s.t=='fn'){if(s.f()==='abort'){queue.shift();return}next(a);return}
  if(s.t=='go'){
    if(!s.on){s.on=1;if(s.tf)[s.x,s.y]=s.tf();const p=path(tileOf(),[s.x,s.y]);if(!p){toast(`${S.name} can’t get there.`);queue.shift();return}guy.path=p}
    if(!guy.path.length)next(a);return}
  if(!s.on){s.on=1;a.el=0;guy.pose=s;guy.dir=s.face;if(s.open)sfx('fridge');if(s.start)s.start()}
  a.el+=gm;if(s.skill)addSkill(s.skill*gm);if(s.cskill)addCookSkill(s.cskill*gm);
  for(const k in s.fx){const m=(s.sleep&&k=='energy'&&OUT[S.outfit].pj?1.3:1)*upMult(s,k);S.need[k]=clamp(S.need[k]+s.fx[k]*gm*m)}
  if(a.el>=s.dur||(s.until&&s.until())){if(s.o&&/^toilet/.test(s.o.id))sfx('flush');guy.pose=null;if(s.end)s.end();next(a)}}
function move(d){
  if(!guy.path.length){guy.fr=0;return}
  const [tx,ty]=guy.path[0],dx=tx-guy.x,dy=ty-guy.y,dist=Math.hypot(dx,dy),st=46*d;
  if(Math.abs(dx)>Math.abs(dy))guy.dir=dx<0?'left':'right';else if(dy)guy.dir=dy<0?'up':'down';
  if(dist<=st){guy.x=tx;guy.y=ty;guy.path.shift()}else{guy.x+=dx/dist*st;guy.y+=dy/dist*st}
  guy.wt+=d;const f0=guy.fr;guy.fr=1+((guy.wt*7|0)%2);if(f0&&guy.fr!==f0)sfx('step')}
function auto(){if(scene=='office')return officeAuto();if(scene=='club')return clubAuto();if(scene=='diner')return dinerAuto();if(placeAt(scene))return placeAt(scene).auto();idle=0;const n=S.need,k=NEEDS.map(x=>x.k).sort((a,b)=>n[a]-n[b])[0],v=n[k],h=hour();if(v>50)return;let a;
  if(k=='hunger'){a=S.left?acts.leftovers():v<30&&(S.pantry>0||S.money>=10)?acts.meal():(S.snacks>0||S.money>=3)?acts.snack():null;if(!a)return}
  else if(k=='energy')a=(v<30||h>=21||h<5)?acts.sleep():acts.couchNap();
  else if(k=='fun')a=[acts.tv,acts.pc,acts.guitar,acts.read,acts.tinker,acts.hammock,acts.carMusic][Math.random()*7|0]();
  else if(k=='hygiene')a=acts.shower();else if(k=='social')a=visitors().length?oacts.talk(visitors()[0],'chat'):hasFriend()?acts.vchat():acts.social();else a=acts.toilet();
  a.auto=1;queue.push(a)}
function events(){const n=S.need,p=guy.pose;
  if(n.energy<=0&&!(p&&p.sleep)){cancelAll();guy.path=[];queue.push(A('Passed out',[use(null,{pose:'lie',sleep:1,at:[guy.x,guy.y],dur:300,fx:{energy:.3},until:()=>S.need.energy>=45})]));toast(`${S.name} passed out from exhaustion!`)}
  if(n.bladder<=0&&!(p&&p.o&&p.o.id.startsWith('toilet'))){n.bladder=100;n.hygiene=clamp(n.hygiene-40);if(scene!='home'){bumpPerf(-5);toast(`An embarrassing accident at work. (performance −5)`);return}const [x,y]=tileOf();if(!S.puddles.some(q=>q[0]==x&&q[1]==y)){S.puddles.push([x,y]);addPuddle(x,y)}toast(`Oops! ${S.name} couldn’t hold it.`)}
  for(const d of NEEDS){const v=n[d.k];if(v<15&&!warned[d.k]){warned[d.k]=1;toast(`${S.name}: “${WARN[d.k]}”`)}if(v>30)warned[d.k]=0}}
function tick(dt){if(!speed)return;
  const sl=guy.pose&&guy.pose.sleep,gm=dt*2*speed*(sl?4:1);
  testTick();const before=S.min;if(!(testMode&&testFreeze))S.min+=gm;while(S.min>=1440){S.min-=1440;S.day++}
  workChecks(before);billTick();if(scene=='office')officeTick(gm,before,dt*speed);if(scene=='club')clubTick(gm,before,dt*speed);if(scene=='diner')dinerTick(gm,before,dt*speed);{const pl=placeAt(scene);if(pl)pl.tick(gm,before,dt*speed)}if(scene=='home')homeTick(gm,dt*speed);
  if(before<540&&S.min>=540&&!S.mail){S.mail=true;if(scene=='home')toast('The mail just came.')}phoneTick(before);holidayTick(before);
  S.shine=Math.max(0,S.shine-.015*gm);
  wxTick(gm);for(const p of S.plots)if(p.s>=0&&p.s<4){p.w=Math.max(0,p.w-.07*gm);if(p.w>0){p.g+=gm*wxGrow();if(p.g>=360){p.g=0;p.s++;if(p.s==4)toast('Veggies are ready to harvest!')}}}
  for(const d of NEEDS)S.need[d.k]=clamp(S.need[d.k]-d.d*gm*(sl?.45:1)*wxDecay(d.k));
  move(dt*speed);
  const a=queue[0];if(!a){idle+=gm;if(S.free&&idle>8)auto()}else{idle=0;run(a,gm)}
  events()}
