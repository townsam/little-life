// Leo's phone: texts from friends, bosses and the landlord, a week calendar, contacts (text or invite people over),
// a bank app (balance and bills) and a list of places with their hours. Open it with the Phone button or P.
// Time stops while it's open, like every other window. Other features can add an app with phoneApp().

const GRANDMA={id:'grandma',name:'Grandma',role:'Family',look:{s:'#e87a9c'}},LANDLORD={id:'landlord',name:'Landlord',role:'Maple St. Rentals',look:{s:'#7a8088'}};
const PH_ALL=()=>[GRANDMA,LANDLORD,...STAFF,...BAND,...DINER_STAFF];
const phPerson=id=>PH_ALL().find(p=>p.id==id)||{id,name:id,role:'',look:{s:'#888'}};
// The phone's saved state lives on S, created on first use so old saves keep working.
function phState(){if(!S.texts){S.texts=[];S.billsSeen=(S.bills||[]).length}if(!S.textQ)S.textQ=[];if(!S.texted)S.texted={};if(!S.metJobs)S.metJobs=[];return S}
const unread=()=>phState().texts.filter(m=>!m.me&&!m.read).length;

/* ---------- incoming texts ---------- */
const FRIEND_TXT={priya:['Found a spreadsheet shortcut that will change your life. Tell you Monday.','Coffee machine on 3 is fixed. Small wins!'],
  dana:['Reminder that you’re doing great. Also timesheets.','Just finished a 1000-piece puzzle. Feeling powerful.'],
  marcus:['Guess who closed the Henderson account? This guy.','Saw a car like yours today. Yours is cooler.'],
  gus:['Turned my old router into a plant pot. Highly recommend.','Have you tried turning your weekend off and on again?'],
  rosa:['The office plant says hi. I named it Gerald.','Someone left donuts at the front desk. Thought you should know.'],
  jax:['New sticks just came in. Loud ones.','Heard a song on the radio that needs more cowbell. All of them do.'],
  mia:['Working on a synth patch that sounds like rain. Wanna hear it sometime?','That bridge we played Friday? Chills.'],
  lou:['Tried a new mocktail. Cucumber and spite.'],rae:['Fixed the hum in monitor 2. Finally.'],
  theo:['A guy tipped me in arcade tokens today. Respect.','Table 4 asked about you. They liked the hash browns.'],
  hank:['Fryer’s behaving today. Don’t jinx it.','Made a perfect omelette at home. No one saw.']};
const HANG_TXT=['Free later? We could hang out at your place.','Bored. Want company?','Wanna hang out today?'];
const GRANDMA_TXT=['Did you eat a vegetable this week? Be honest.','Your cousin got a dog. It’s very loud.','I learned how to send pictures but I don’t know how to find them.','Proud of you, sweetheart. Call me sometime.','Made too much soup. You should visit.'];
const REPLY_TXT=['Ha! Good to hear from you.','Same here. Talk soon!','You made my day.','Love that.','Haha, classic.'];
const BOSS_OF={office:'boss',music:'dee',chef:'rita'};

// Deliver a text now. Other files can call this too (it's a no-op until the phone has loaded).
function textMe(from,body,o={}){const m=Object.assign({from,body,at:absMin(),read:false},o);phState().texts.push(m);
  if(S.texts.length>60)S.texts.splice(0,S.texts.length-60);
  if(mode=='phone'&&phView.app=='thread'&&phView.id==from){m.read=true;renderPhone()}
  else{toast(`Text from ${phPerson(from).name}: “${body.length>46?body.slice(0,44)+'…':body}”`);if(typeof sfx=='function')sfx('bleep')}
  renderPhoneBtn()}
const later=(from,body,mins,o)=>phState().textQ.push(Object.assign({from,body,at:absMin()+mins},o||{}));
// Called from tick() with the minute before this tick, so we can tell when a time of day was just crossed.
function phoneTick(before){const P=phState(),crossed=h=>before<h*60&&S.min>=h*60;
  for(const q of P.textQ.filter(q=>absMin()>=q.at)){P.textQ=P.textQ.filter(x=>x!==q);const {from,body,...rest}=q;delete rest.at;textMe(from,body,rest)}
  if(S.job&&!P.metJobs.includes(S.job.kind))P.metJobs.push(S.job.kind);
  if(testMode)return;
  // Shift reminders from the boss.
  if(S.job&&workday()&&S.worked!==S.day){const k=jobKind(),J=JOBS[k];
    if(k=='music'?crossed(14):crossed(7))textMe(BOSS_OF[k],pick(k=='office'?[`Morning! See you at 9. We have a busy one.`,`Shift today, 9 AM. Coffee’s on me. Kidding.`]:
      k=='music'?[`Call time 7 PM tonight. Bring the good energy.`,`Full house expected tonight. Call time is 7.`]:[`Lunch shift at 10:30 today. Clock in by the front door.`,`We’re slammed at noon. See you at 10:30!`]))}
  // Bills: a heads-up when they arrive, a reminder the day before they're due, and a warning before the power goes.
  const nb=(S.bills||[]).length;if(nb>(P.billsSeen||0)){const b=S.bills[nb-1];textMe('landlord',`Rent and utilities for the week: $${b.amt}. Due ${DOW[(b.due-1)%7]}. You can pay from the Bank app.`)}P.billsSeen=nb;
  if(crossed(10))for(const b of S.bills||[]){if(b.due==S.day+1)textMe('landlord',`Friendly reminder: $${b.amt} is due tomorrow.`);if(b.late&&S.day==b.due+2&&!S.powerOff)textMe('landlord',`Your bill is overdue. The power company will shut things off tomorrow unless it’s paid.`)}
  // Friends check in around lunch and in the evening, and sometimes ask to hang out.
  if(crossed(12.5)||crossed(19)){const fr=PEOPLE().filter(p=>(S.rel[p.id]||0)>=40&&p.id!='dee');
    if(fr.length&&Math.random()<.35){const p=pick(fr),hang=Math.random()<.45&&!busyNow(p);textMe(p.id,hang?pick(HANG_TXT):pick(FRIEND_TXT[p.id]||REPLY_TXT),hang?{ask:'hang'}:{})}}
  if(dow()==6&&crossed(11)&&Math.random()<.6)textMe('grandma',pick(GRANDMA_TXT))}

/* ---------- things you can do from the phone ---------- */
// Why a friend can't come over right now ('' means they can).
function cantVisit(p){if(scene!='home')return 'head home first';if(S.min<8*60||S.min>22*60)return 'it’s too late';if((S.rel[p.id]||0)<40)return 'not close enough yet';
  const b=busyNow(p);if(b)return b;if(visitors().some(v=>v.id==p.id)||pendingVisits.some(v=>v.id==p.id))return 'already coming';if(visitors().length+pendingVisits.length>=2)return 'the house is full';return ''}
function phInvite(p,viaReply){const why=cantVisit(p);if(why){toast(`Can’t invite ${p.name}: ${why}.`);return}
  pendingVisits.push({id:p.id,at:absMin()+25+Math.random()*30});sent(p.id,viaReply?'Come over! I’m home.':'Want to come over?');later(p.id,'On my way!',3)}
function sent(id,body){phState().texts.push({from:id,me:1,body,at:absMin(),read:true})}
function phText(p){const P=phState();if(P.texted[p.id]===S.day){toast(`You already texted ${p.name} today.`);return}P.texted[p.id]=S.day;
  sent(p.id,pick(['Hey! How’s it going?','Thinking of you. Hope your day’s good.','What are you up to?','Random question: pizza or tacos?']));
  S.need.social=clamp(S.need.social+5);
  if(p.id!='landlord'){S.rel[p.id]=clamp((S.rel[p.id]||0)+(p.id=='grandma'?0:2));later(p.id,p.id=='grandma'?pick(['Oh! A text! Hello dear.','Who is this? Oh, it’s you. Hi!','Call your grandmother. Love you.']):pick([...(FRIEND_TXT[p.id]||[]),...REPLY_TXT]),8+Math.random()*30)}}
function phAnswer(m,yes){m.answered=1;const p=phPerson(m.from);if(yes)phInvite(p,true);else{sent(p.id,'Can’t today, sorry! Another time?');later(p.id,'No worries!',4)}}

/* ---------- the phone window ---------- */
let phView={app:'home'},phPrevSpeed=null;
// Extra apps other features can add: {id, n (label), c (icon colour), ch (icon letter), show(), render()}
const PH_EXTRA=[];function phoneApp(a){PH_EXTRA.push(a)}
// Extra buttons on a contact's page: functions p => [label, onClick, disabled] or null.
const PH_PERSON_EXTRA=[];
const phApps=()=>[{id:'msgs',n:'Messages',c:'#5fd36a',ch:'✉'},{id:'cal',n:'Calendar',c:'#e04a3a',ch:String(S.day%100)},{id:'people',n:'Contacts',c:'#5fb7f0',ch:'☺'},{id:'bank',n:'Bank',c:'#ffd23f',ch:'$'},{id:'places',n:'Places',c:'#9b6fc9',ch:'⌖'},...PH_EXTRA.filter(a=>!a.show||a.show())];
const ago=t=>{const d=absMin()-t;return d<1?'now':d<60?`${Math.floor(d)}m`:d<1440?`${Math.floor(d/60)}h`:`${Math.floor(d/1440)}d`};
const av=p=>`<span class="pav" style="background:${p.look&&p.look.s||'#888'}">${esc(p.name[0])}</span>`;
function openPhone(app){if(mode!='play'||!pop.hidden)return;hideMenu();mode='phone';phPrevSpeed=speed;phView={app:app||'home'};pop.hidden=false;renderPhone()}
function closePhone(){if(mode!='phone')return;pop.hidden=true;mode='play';if(phPrevSpeed!=null)setSpeed(phPrevSpeed);renderPhoneBtn()}
function phGo(v){phView=v;renderPhone()}
function renderPhone(){const P=phState();popin.className='desk phonewrap';const a=phView.app;let title='',body='';
  if(a=='home'){title='';body=`<div class="papps">${phApps().map(x=>{const n=x.id=='msgs'?unread():0;return `<button class="papp" data-app="${x.id}"><span class="pic" style="background:${x.c}">${esc(x.ch)}${n?`<i class="pbadge">${n}</i>`:''}</span>${esc(x.n)}</button>`}).join('')}</div>
    <p class="phint">${S.name}’s phone · press P to open or close</p>`}
  else if(a=='msgs'){title='Messages';const th={};for(const m of P.texts){th[m.from]=m}
    const ids=Object.keys(th).sort((x,y)=>th[y].at-th[x].at);
    body=ids.length?`<div class="plist">${ids.map(id=>{const p=phPerson(id),m=th[id],n=P.texts.filter(x=>x.from==id&&!x.me&&!x.read).length;
      return `<button class="prow" data-thread="${esc(id)}">${av(p)}<span><b>${esc(p.name)}</b><small>${m.me?'You: ':''}${esc(m.body)}</small></span><em>${ago(m.at)}${n?` <i class="pdot"></i>`:''}</em></button>`}).join('')}</div>`:'<p class="pempty">No messages yet. Make some friends!</p>'}
  else if(a=='thread'){const p=phPerson(phView.id),list=P.texts.filter(m=>m.from==p.id);list.forEach(m=>m.read=true);title=p.name;const last=list.filter(m=>!m.me).pop();
    body=`<div class="pthread">${list.map(m=>`<div class="pmsg${m.me?' me':''}">${esc(m.body)}<small>${ago(m.at)}</small></div>`).join('')}</div>
     <div class="pacts">${last&&last.ask=='hang'&&!last.answered?(()=>{const why=cantVisit(p);return `<button class="btn primary" data-yes="1"${why?' disabled':''}>Come over!${why?` (${esc(why)})`:''}</button><button class="btn" data-yes="0">Not today</button>`})():''}
     ${PEOPLE().includes(p)||p.id=='grandma'?`<button class="btn" data-text="${p.id}"${P.texted[p.id]===S.day?' disabled':''}>${P.texted[p.id]===S.day?'Texted today':'Send a text'}</button>`:''}</div>`}
  else if(a=='cal'){title='This week';body=`<div class="plist">${Array.from({length:7},(_,i)=>{const d=S.day+i,w=(d-1)%7,ev=calendarFor(d,w);
    return `<div class="pcal${i==0?' today':''}"><b>${i==0?'Today':DOW[w]}<small>Day ${d}</small></b><span>${ev.length?ev.map(e=>`<i style="--c:${e[0]}">${esc(e[1])}</i>`).join(''):'<i style="--c:#aaa">Nothing planned</i>'}</span></div>`}).join('')}</div>`}
  else if(a=='people'){title='Contacts';const met=P.metJobs,list=[GRANDMA,...PH_ALL().filter(p=>p!==GRANDMA&&p!==LANDLORD&&((S.rel[p.id]||0)>=25||met.includes(STAFF.includes(p)?'office':BAND.includes(p)?'music':'chef'))),LANDLORD];
    body=`<div class="plist">${list.map(p=>`<button class="prow" data-who="${p.id}">${av(p)}<span><b>${esc(p.name)}</b><small>${esc(p.role)}${p.id in S.rel&&!p.boss?' · '+relLabel(p.id):''}</small></span></button>`).join('')}</div>`}
  else if(a=='person'){const p=phPerson(phView.id),r=S.rel[p.id],friend=PEOPLE().includes(p),why=friend?cantVisit(p):'n/a',busy=friend||p.boss?busyNow(p):'';title=p.name;
    body=`<div class="pcard">${av(p)}<h4>${esc(p.name)}</h4><p>${esc(p.role)}</p>${r!=null&&!p.boss?`<p>${relLabel(p.id)}</p><div class="bar"><i style="width:${r}%;background:#b28cff"></i></div>`:''}${busy?`<p class="pnote">Right now: ${esc(busy)}</p>`:''}
     <div class="pacts">${p.id=='landlord'?'':`<button class="btn" data-text="${p.id}"${P.texted[p.id]===S.day?' disabled':''}>${P.texted[p.id]===S.day?'Texted today':'Send a text'}</button>`}
     ${friend?`<button class="btn primary" data-invite="${p.id}"${why?' disabled':''}>Invite over${why?` (${esc(why)})`:''}</button>`:''}${PH_PERSON_EXTRA.map((f,i)=>{const x=f(p);return x?`<button class="btn" data-px="${i}"${x[2]?' disabled':''}>${esc(x[0])}</button>`:''}).join('')}<button class="btn" data-thread="${p.id}">Messages</button></div></div>`}
  else if(a=='bank'){const t=billTotal(),J=S.job?career()[S.job.lvl]:null;title='Bank';
    body=`<div class="pbank"><p>Checking</p><h4>$${S.money}</h4>${J?`<p class="pnote">${esc(J.t)} · $${J.pay}${JOBS[jobKind()].unit}</p>`:'<p class="pnote">No job yet. Apply on the bedroom computer.</p>'}
     <h5>Bills</h5>${(S.bills||[]).length?S.bills.map(b=>`<div class="pbill"><span>Rent + utilities${b.late?' (late fee)':''}</span><b>$${b.amt}</b><small>${S.day>b.due?'Overdue':'Due '+(b.due==S.day?'today':DOW[(b.due-1)%7])}</small></div>`).join('')+
       `<button class="btn primary" id="phpay"${S.money<t?' disabled':''}>${S.money<t?`Not enough to pay $${t}`:`Pay $${t} now`}</button>`:`<p class="pnote">${billText()}</p>`}
     ${S.powerOff?'<p class="pnote warn">The power is off until the bills are paid.</p>':''}<p class="pnote">Rent is $300 a week plus utilities, which go up $6 for each thing you own.</p></div>`}
  else if(a=='places'){title='Places';body=`<div class="plist">${mapEntries().map(e=>`<div class="pplace"><b>${esc(e.n)}</b><small>${esc(e.sub)}</small></div>`).join('')}</div><p class="phint">Drive anywhere from your car’s town map.</p>`}
  else{const x=PH_EXTRA.find(x=>x.id==a);if(x){title=x.n;body=x.render()}}
  popin.innerHTML=`<div class="phone" role="document"><div class="pstat"><span>${fmtTime(S.min)}</span><span>${DOW[dow()]} · Day ${S.day}</span><span class="pbat"><i></i></span></div>
    ${a!='home'?`<div class="ptop"><button class="pback" id="phback" aria-label="Back">‹</button><b>${esc(title)}</b></div>`:''}<div class="pscr">${body}</div>
    <div class="pnav"><button class="phomeb" id="phhome" aria-label="Home screen"></button></div></div><button class="btn pclose" id="phx">Put the phone away</button>`;
  const q=s=>popin.querySelectorAll(s);
  q('[data-app]').forEach(b=>b.onclick=()=>phGo({app:b.dataset.app}));
  q('[data-thread]').forEach(b=>b.onclick=()=>phGo({app:'thread',id:b.dataset.thread}));
  q('[data-who]').forEach(b=>b.onclick=()=>phGo({app:'person',id:b.dataset.who}));
  q('[data-text]').forEach(b=>b.onclick=()=>{phText(phPerson(b.dataset.text));phGo({app:'thread',id:b.dataset.text})});
  q('[data-px]').forEach(b=>b.onclick=()=>{const x=PH_PERSON_EXTRA[+b.dataset.px](phPerson(phView.id));if(x)x[1]();phGo({app:'thread',id:phView.id})});
  q('[data-invite]').forEach(b=>b.onclick=()=>{const p=phPerson(b.dataset.invite);phInvite(p);phGo({app:'thread',id:p.id})});
  q('[data-yes]').forEach(b=>b.onclick=()=>{const list=P.texts.filter(m=>m.from==phView.id&&!m.me);phAnswer(list[list.length-1],b.dataset.yes=='1');renderPhone()});
  const pay=$('phpay');if(pay)pay.onclick=()=>{payBills();renderPhone()};
  if($('phback'))$('phback').onclick=()=>phGo({app:a=='thread'?'msgs':a=='person'?'people':'home'});
  $('phhome').onclick=()=>phGo({app:'home'});$('phx').onclick=closePhone;
  const th=popin.querySelector('.pthread');if(th)th.scrollTop=th.scrollHeight;
  (popin.querySelector('.pscr button:not([disabled])')||$('phx')).focus({preventScroll:true});renderPhoneBtn()}
// What's on the calendar for a given day: [colour, label] pairs. Other features can add to CAL_EXTRA.
const CAL_EXTRA=[];
function calendarFor(d,w){const ev=[];
  if(S.job&&JOBS[jobKind()].days.includes(w)&&!jobOff(d)){const k=jobKind(),J=JOBS[k];ev.push(['#5fb7f0',k=='music'?`Gig at ${J.place}, call time 7 PM`:`${J.place}, ${fmtTime(J.start)}`])}
  for(const b of S.bills||[])if(b.due==d)ev.push(['#e04a3a',`Bills due: $${b.amt}`]);
  if(w==0&&d>=8&&!(S.bills||[]).length&&S.lastBill!==d)ev.push(['#ffd23f','Bills arrive']);
  for(const f of CAL_EXTRA){const e=f(d,w);if(e)ev.push(e)}
  return ev}

/* ---------- the Phone button and the P key ---------- */
const phoneBtn=document.createElement('button');phoneBtn.className='btn';phoneBtn.id='phonebtn';$('testbtn').before(phoneBtn);
function renderPhoneBtn(){const n=unread();phoneBtn.textContent=n?`Phone (${n})`:'Phone';phoneBtn.classList.toggle('ping',!!n)}
phoneBtn.onclick=e=>{e.stopPropagation();mode=='phone'?closePhone():openPhone()};
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;
  if(mode=='phone'&&(e.key=='Escape'||e.key=='p'||e.key=='P')){e.preventDefault();closePhone();return}
  if((e.key=='p'||e.key=='P')&&mode=='play'&&pop.hidden&&!e.ctrlKey&&!e.metaKey){e.preventDefault();openPhone()}});
renderPhoneBtn();
