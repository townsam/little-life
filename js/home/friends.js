// Friends over: invite coworkers and bandmates you've befriended, then hang out at home together.
const PEOPLE=()=>[...STAFF.filter(s=>!s.boss),...BAND,...DINER_STAFF.filter(s=>!s.boss)];
const absMin=()=>S.day*1440+S.min;
let pendingVisits=[];
function busyNow(p){const d=dow(),h=S.min;if(STAFF.includes(p))return d<5&&h>=8.5*60&&h<17.5*60?'at work':'';if(p.id=='jax'||p.id=='mia'||p.id=='dee'||p.id=='lou')return d>=3&&d<=5&&h>=18*60?'at the club tonight':'';if(p.id=='theo'||p.id=='hank'||p.id=='rita')return d>=1&&d<=5&&h>=9.5*60&&h<16*60?'at the diner':'';return ''}
function visitors(){return npcs.filter(n=>n.visit&&n.present)}
function openInvite(){if(mode!='play')return;mode='invite';pop.hidden=false;popin.className='desk small';
  const late=S.min<8*60||S.min>22*60,list=PEOPLE().filter(p=>!visitors().some(v=>v.id==p.id)&&!pendingVisits.some(v=>v.id==p.id));
  popin.innerHTML=`<div class="wbar"><b>Invite a friend over</b><span>${fmtTime(S.min)}</span></div><div class="meet">
   ${late?'<p class="big">It’s a bit late (or early) to invite anyone. Try between 8 AM and 10 PM.</p>':'<p class="sub">Friends (40+ friendship) will come over. Get to know people at work to unlock more.</p>'}
   <div class="opts">${list.map(p=>{const r=S.rel[p.id]||0,b=busyNow(p),ok=!late&&r>=40&&!b&&visitors().length+pendingVisits.length<2;
     return `<button class="btn opt" data-id="${p.id}"${ok?'':' disabled'}>${esc(p.name)} <small>· ${esc(p.role)} · ${relLabel(p.id)}${b?' · '+b:r<40?' · not close enough yet':''}</small></button>`}).join('')}</div>
   <button class="btn" id="invx">Close</button></div>`;
  $('invx').onclick=()=>{pop.hidden=true;mode='play'};
  popin.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const p=PEOPLE().find(x=>x.id==b.dataset.id);pendingVisits.push({id:p.id,at:absMin()+25+Math.random()*30});pop.hidden=true;mode='play';toast(`${p.name} says: “On my way!”`)})}
acts.invite=()=>{openInvite();return null};
const HOME_SPOTS=[[9,6,'up'],[12,7,'left'],[10,9,'up'],[16,4,'up'],[17,9,'up'],[13,8,'left'],[15,15,'up'],[18,13,'down']];
function spawnVisitor(id){const p=PEOPLE().find(x=>x.id==id);if(!p)return;
  const n={id:p.id,name:p.name,role:p.role,look:p.look,visit:1,fun:0,x:11*T+8,y:20*T+12,dir:'up',fr:0,wt:0,path:[],state:'away',present:1,pose:null,until:0,hold:0,next:null,leaveAt:absMin()+150+Math.random()*60};
  npcs.push(n);send(n,11,8,'idle',poseAt(11,8,'up'),S.min+10);sfx('doorbell');toast(`Ding-dong! ${p.name} is here.`)}
function homeThink(n){if(n.hold)return;const t=S.min;
  if(n.state=='walk'){if(!n.path.length){n.state=n.next.state;n.pose=n.next.pose;n.until=n.next.until;if(n.state=='gone'){n.present=0;npcs=npcs.filter(x=>x!==n)}}return}
  if(n.state=='join'){if(!queue.some(a=>a.npc===n)){n.state='idle';n.until=S.min}return}
  if(n.state=='idle'&&(absMin()>=n.leaveAt||(guy.pose&&guy.pose.sleep&&guy.pose.o&&guy.pose.o.id=='bed'))){goodbye(n,true);return}
  if(n.state=='idle'&&t>=n.until){const [x,y,f]=pick(HOME_SPOTS);send(n,x,y,'idle',poseAt(x,y,f),t+15+Math.random()*25)}}
function goodbye(n,own){const gain=3+Math.min(12,Math.round(n.fun/15));S.rel[n.id]=clamp((S.rel[n.id]||0)+gain);
  toast(own?`${n.name}: “I should head out. This was fun!” (+${gain})`:`${n.name} heads home. (+${gain})`);n.state='leaving';send(n,11,20,'gone',null,0)}
function homeTick(gm,d){
  for(const v of pendingVisits.filter(v=>absMin()>=v.at)){pendingVisits=pendingVisits.filter(x=>x!==v);spawnVisitor(v.id)}
  for(const n of npcs){if(!n.visit)continue;if(!n.hold)moveNPC(n,d);homeThink(n)}}
/* doing things together: the friend walks to a companion spot and stays there until the action ends */
function companion(n,x,y,pose){return{t:'fn',f:()=>{if(!n.present||n.state=='leaving'){toast(`${n.name} already left.`);return 'abort'}n.hold=0;n.state='join';send(n,x,y,'join',pose,0)}}}
const release=n=>()=>{if(n.present&&n.state!='leaving'){n.state='idle';n.until=S.min+5}};
const together=(a,n,fun)=>{const last=a.steps.filter(s=>s.t=='use').pop();if(last){last.fx=Object.assign({},last.fx,{social:1.4});const e=last.end;last.end=()=>{e&&e();n.fun+=fun;release(n)()}}a.npc=n;return a};
const friendActs={
 tv:n=>{const c=O('couch'),a=acts.tv();a.label='Watch TV with '+n.name;a.steps.unshift(companion(n,10,3,{kind:'sitUp',face:'up',at:[10*T+6,4*T+8]}));return together(a,n,30)},
 dinner:n=>{const a=acts.meal();a.label='Dinner with '+n.name;const eat=a.steps.filter(s=>s.t=='use').pop();a.steps.splice(a.steps.indexOf(eat)-1,0,companion(n,17,7,{kind:'sitUp',face:'up',at:[17*T+8,7*T+8]}));
   const f=a.steps.find(s=>s.t=='use');const fe=f.end;f.end=()=>{fe&&fe();S.money-=4};return together(a,n,40)},
 cookout:n=>{const a=acts.grill();a.label='Cookout with '+n.name;const eat=a.steps.filter(s=>s.t=='use').pop();a.steps.splice(a.steps.indexOf(eat)-1,0,companion(n,17,16,{kind:'sitUp',face:'up',at:[17*T+12,16*T+1]}));
   const f=a.steps.find(s=>s.t=='use');const fe=f.end;f.end=()=>{fe&&fe();S.money-=4};return together(a,n,45)},
 jam:n=>{const a=acts.guitar();a.label='Jam with '+n.name;a.steps.unshift(companion(n,11,10,poseAt(11,10,'right')));const u=a.steps.find(s=>s.t=='use');u.skill=(u.skill||0)+.01;u.fx=Object.assign({},u.fx,{fun:1.3});return together(a,n,35)},
 bye:n=>{goodbye(n,false);return null}};
function friendMenu(n){const band=n.id=='jax'||n.id=='mia';return[['Chat',()=>oacts.talk(n,'chat')],['Tell a joke',()=>oacts.talk(n,'joke')],
  pw(['Watch TV together',()=>friendActs.tv(n)]),pw(buy('Cook dinner for two',14,()=>friendActs.dinner(n))),buy('Backyard cookout for two',16,()=>friendActs.cookout(n)),
  [band?'Jam together (guitar skill +)':'Play them a song on guitar',()=>friendActs.jam(n)],['Say goodbye',()=>friendActs.bye(n)]]}
