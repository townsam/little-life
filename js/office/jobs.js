// Careers, the commute from home, and switching between the home and office scenes.
/* ---------- jobs, commute and the office ---------- */
const CAREERS={office:[{t:'Data Entry Clerk',pay:18},{t:'Office Assistant',pay:24},{t:'Junior Analyst',pay:32},{t:'Data Engineer',pay:45}],
  music:[{t:'Busker',pay:40},{t:'Bar band',pay:90},{t:'Headliner',pay:180},{t:'Touring act',pay:350}],
  chef:[{t:'Line cook',pay:16},{t:'Sous chef',pay:24},{t:'Head chef',pay:34},{t:'Executive chef',pay:50}]};
const JOBS={office:{place:'Gridline Corp',days:[0,1,2,3,4],start:9*60,open:7*60,close:9.5*60,miss:10*60,sched:'Mon–Fri, 9 to 5',unit:'/hr'},
  music:{place:'The Rusty Anchor',days:[3,4,5],start:19*60,open:17*60,close:19.75*60,miss:20.5*60,sched:'Thu–Sat nights, call time 7 PM, show at 8',unit:' a gig + tips'},
  chef:{place:'Sunny Side Diner',days:[1,2,3,4,5],start:10.5*60,open:8.5*60,close:10.75*60,miss:11.5*60,sched:'Tue–Sat, lunch shift 10:30 to 3',unit:'/hr + tips'}};
const BOSSNAME={office:'Your boss',music:'Dee',chef:'Rita'};
const jobKind=()=>S.job&&S.job.kind||'office',career=()=>CAREERS[jobKind()],JOB=()=>JOBS[jobKind()];
const DOW=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const dow=()=>(S.day-1)%7,workday=()=>!!S.job&&JOB().days.includes(dow())&&!jobOff(S.day);
const fmtTime=m=>{const h=Math.floor(m/60)%24,mm=Math.floor(m%60);if(typeof SETTINGS!='undefined'&&SETTINGS.h24)return `${String(h).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;return `${(h%12)||12}:${String(mm).padStart(2,'0')} ${h<12?'AM':'PM'}`};
const pick=a=>a[Math.random()*a.length|0],shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
let scene='home',drive={phase:null},cut=null,dg=null,day=null,npcs=[],cur=null,app=null,inbox=null;
const pop=$('pop'),popin=$('popin');
const relLabel=(id)=>id=='boss'?'The boss':(v=>v>=70?'Good friend':v>=40?'Friend':v>=20?'Acquaintance':'Stranger')(S.rel[id]||0);
const hasFriend=()=>Object.entries(S.rel).some(([k,v])=>k!='boss'&&v>=40);
function applyDecay(m){for(const d of NEEDS)S.need[d.k]=clamp(S.need[d.k]-d.d*m)}
function bumpPerf(d){if(!S.job||!d)return;S.job.perf=clamp(S.job.perf+d);if(day)day.perfLog+=d}
function promote(){S.job.lvl++;S.job.perf=45;const c=career()[S.job.lvl];return `Promoted to ${c.t}! New pay: $${c.pay}${JOB().unit}.`}
function hire(kind){const was=S.job&&S.job.kind!==kind?JOB().place:null;S.job={kind,lvl:0,perf:50};toast((was?`Said goodbye to ${was}. `:'')+`Hired as ${career()[0].t} at ${JOB().place}! ${JOB().sched}.`)}
const jobOffers=()=>Object.keys(JOBS).filter(k=>!S.job||k!=jobKind()).map(k=>[`${S.job?'Switch jobs':'Apply'}: ${CAREERS[k][0].t} at ${JOBS[k].place} ($${CAREERS[k][0].pay}${JOBS[k].unit}, ${JOBS[k].sched})`,()=>acts.jobhunt(k)]);

/* ---- home side: getting to work ---- */
function carWorkItems(){
  const no=l=>[[l,()=>null,true]];
  if(!S.job)return no('Drive to work (find a job on the computer first)');
  const J=JOB(),w=jobKind()=='music'?'Drive to the gig':'Drive to work';
  if(!workday())return no(w+(jobOff(S.day)?` (closed: ${jobOff(S.day)})`:jobKind()=='music'?' (no gig tonight)':' (no work today)'));
  if(S.worked===S.day)return no(w+' (already went today)');
  if(S.min<J.open)return no(`${w} (leave after ${fmtTime(J.open)})`);
  if(S.min>J.close)return no(w+' (too late today)');
  const h=S.min>J.start-15?' (hurry!)':'';return[[w+h,()=>acts.work(false)],[w+' yourself (driving game)',()=>acts.work(true)]]}
acts.work=game=>{const c=O('car');return A('Drive to work',[go(c),{t:'fn',f:()=>startDrive(game)}])};
acts.jobhunt=kind=>{const d=O('desk');return A('Apply for a job',[go(d),use(d,{pose:'sitUp',dur:10,end:()=>hire(kind)})])};
acts.vchat=()=>{const d=O('desk');return A('Video chat with a friend',[go(d),use(d,{pose:'sitUp',dur:30,fx:{social:1.6,fun:.4},until:()=>S.need.social>=100})])};
acts.social=()=>{const d=O('desk');return A('Browse social media',[go(d),use(d,{pose:'sitUp',dur:20,fx:{social:.6,fun:.3}})])};
acts.pack=()=>{const f=O('fridge');return A('Pack a lunch',[go(f),use(f,{open:1,dur:3,end:()=>{if(S.left>0){S.left--;S.lunch=1;toast('Lunch packed for work.')}}})])};
function startDrive(game,dest='work'){tripTo=dest;tripMins=null;if(visitors().length){toast('Your friends head home too.');for(const n of visitors())S.rel[n.id]=clamp((S.rel[n.id]||0)+3)}pendingVisits=[];sfx('engine');queue=[];guy.pose=null;guy.carry=null;guy.path=[];hideMenu();mode='out';drive={phase:'down',dy:0,hx:0,hy:0,v:0,leave:S.min,game,cx:22*T+16,cy:72}}
function workChecks(before){
  if(scene!='home'||!S.job||!workday()||S.worked===S.day)return;
  const J=JOB(),p=guy.pose,music=jobKind()=='music';
  if(before<J.start-75&&S.min>=J.start-75)toast(music?`Call time at the club is ${fmtTime(J.start)}. Head out soon.`:jobKind()=='chef'?`Your shift at the diner starts at ${fmtTime(J.start)}. Head out by ${fmtTime(J.start-30)}.`:`Work starts at ${fmtTime(J.start)}. Head to the car by ${fmtTime(J.start-15)}.`);
  if(p&&p.sleep&&p.o&&p.o.id=='bed'&&S.min>=J.start-90&&S.min<J.close){p.dur=0;sfx('alarm');toast('Beep beep! The alarm goes off.')}
  // Free will sends him once per day. Re-queuing every tick used to reset his walk until the window closed.
  if(S.free&&S.commuteDay!==S.day&&S.min>=J.start-60&&S.min<J.start+15&&!(queue[0]&&queue[0].label=='Passed out')){const busy=queue.some(a=>!a.auto);S.commuteDay=S.day;cancelAll();const a=acts.work(false);a.auto=1;queue.push(a);toast(`${S.name} is heading ${music?'to the gig':'to work'}.`+(busy?' He dropped what he was doing.':''))}
  if(S.min>=J.miss){S.worked=S.day;S.job.perf=clamp(S.job.perf-(music?15:10));toast(music?`${S.name} no-showed the gig. Dee is not happy.`:jobKind()=='chef'?`${S.name} missed his shift. Rita had to cover the griddle.`:`${S.name} missed work. Performance dropped.`);if(S.job.perf<=0){S.job=null;toast(`${J.place} let him go.`)}}}

/* ---- scenes ---- */
const OFF_MAP=(()=>{const row=f=>{let s='';for(let x=0;x<36;x++)s+=f(x);return s},r=['W'.repeat(36)];
  for(let y=1;y<=6;y++)r.push('W'+'n'.repeat(9)+'W'+'m'.repeat(12)+'W'+'x'.repeat(11)+'W');
  r.push(row(x=>[5,16,29].includes(x)?'.':'W'));
  for(let y=8;y<=14;y++)r.push('W'+'e'.repeat(34)+'W');
  r.push(row(x=>x>=15&&x<=20?'e':'W'));
  for(let y=16;y<=19;y++)r.push(row(x=>x==0||x==35?'W':x==11||x==24?(y==17?'.':'W'):x<11?'q':x<24?'l':'r'));
  r.push(row(x=>x==17||x==18?'.':'W'));r.push('s'.repeat(36));r.push('k'.repeat(36));r.push('k'.repeat(36));r.push('R'.repeat(36));r.push('R'.repeat(36));return r})();
const SC={home:{map:HOME_MAP,objs:HOME_OBJS,w:32,h:23,wins:HOME_WINS},office:{map:OFF_MAP,objs:[],w:36,h:26,wins:[[6,0],[12,0],[20,0],[21,0],[27,0],[31,0]]}};
function setScene(n){scene=n;const s=SC[n];MAP=s.map;objs=s.objs;WW=s.w;WH=s.h;WINS=s.wins;rebuild();
  if(!s.bg){s.bg=mkBG(s.w,s.h);bg=s.bg;BG=bg.getContext('2d');drawBG()}bg=s.bg;BG=bg.getContext('2d')}
function officeDecor(){
  P(226,4,76,11,'#7a8088');P(228,5,72,9,'#f6f6f2');P(232,11,8,2,'#2f9e6a');P(242,9,8,4,'#2f9e6a');P(252,7,8,6,'#2f9e6a');P(262,8,8,5,'#e04a3a');P(276,7,18,1,'#2f86c9');P(276,10,14,1,'#2f86c9');
  P(17,7*T+6,28,9,'#b5793f');P(19,7*T+7,6,5,'#fff3a8');P(27,7*T+8,5,5,'#bfe3f0');P(34,7*T+7,7,6,'#ffd6d0');
  for(let x=13;x<=20;x++){P(x*T+3,2*T+2,10,9,'#3a3a44');P(x*T+3,5*T+5,10,9,'#3a3a44')}
  for(const [x,y] of [[3,3],[4,3],[3,5],[4,5]])P(x*T+3,y*T+3,10,9,'#8a5a32');
  P(26*T,3*T+2,7*T,3*T-4,'#8a2f3a');P(26*T+3,3*T+5,7*T-6,3*T-10,'#a83a4a');
  for(const x of [28,30])P(x*T+3,3*T+3,10,9,'#5e3520');
  P(13*T,15*T+7,6,6,'#2f9e6a');P(13*T+7,15*T+7,6,6,'#2f9e6a');P(13*T,15*T+14,6,1,'#2f9e6a');
  P(15*T,18*T+2,6*T,2*T-4,'#c9a26b');P(15*T+3,18*T+5,6*T-6,2*T-10,'#d9b67f');
  for(const x of [6,9,12,15,18,21,30,33])P(x*T,22*T+3,1,28,'#e8e8e8');
  P(9*T,22*T+12,12,4,'#ffd23f')}
