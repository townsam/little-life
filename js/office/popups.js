// Standup meeting quiz, paper jam, and the end-of-day report.
/* ---- meeting, paper jam, day report ---- */
const mq=(q,a,wrong)=>({q,a,o:shuffle([a,...[...new Set(wrong)].filter(w=>w!==a).slice(0,3)])});
const QS=[
 ()=>{const a=(4+(Math.random()*16|0))*100,p=pick([10,20,25,50]),b=a*(1+p/100);return mq(`Sales went from $${a.toLocaleString()} to $${b.toLocaleString()}. What was the growth?`,p+'%',[p/2+'%',p*2+'%',(p+5)+'%'])},
 ()=>{const k=pick([3,4,5,6]),d=pick([4,5,6,7]);return mq(`We have ${k*d} support tickets and close ${k} a day. How many days to clear them?`,String(d),[String(d+1),String(d-1),String(d*2)])},
 ()=>mq('What does =AVERAGE(B2:B7) give you?','The mean of those cells',['The biggest number','How many cells there are','The sum of those cells']),
 ()=>{const r=pick([8,10,12]),c=pick([5,6,7]);return mq(`A sheet has ${r} rows and ${c} columns filled in. How many cells is that?`,String(r*c),[String(r+c),String(r*c+c),String(r*c-r)])},
 ()=>{const n=pick([3,4,5]),p=pick([12,14,15]),f=pick([5,6]);return mq(`${n} pizzas at $${p} each, plus a $${f} delivery fee. What’s the total?`,'$'+(n*p+f),['$'+(n*p),'$'+(n*p+f+p),'$'+((n+1)*p)])},
 ()=>mq('Which is the better deal on a $60 office chair?','$20 off',['25% off','They’re the same','10% off']),
 ()=>{const M=['March','April','May'],v=M.map(()=>(10+(Math.random()*40|0))*100),best=M[v.indexOf(Math.max(...v))];return mq(`${M.map((m,i)=>m+': $'+v[i].toLocaleString()).join(', ')}. Which month should we brag about?`,best,M.filter(m=>m!==best).concat(['None of them']))}];
function openMeeting(){mode='meet';pop.hidden=false;popin.className='desk small';const qs=shuffle(QS).slice(0,3).map(f=>f());let i=0,right=0,timer=null,left=12;
  const sleepy=S.need.energy<25;
  const show=()=>{if(i>=qs.length)return done();const q=qs[i];let wakes=sleepy?4:0;
    const render=()=>{popin.innerHTML=`<div class="wbar"><b>Standup meeting</b><span>Question ${i+1} of ${qs.length}</span></div><div class="meet">${wakes>0?`<p class="big">${esc(S.name)} is nodding off…</p><button class="btn primary" id="wake">Stay awake! (${wakes})</button>`:`<p class="sub">Mr. Whitfield asks:</p><p class="big">${esc(q.q)}</p><div class="opts">${q.o.map((o,j)=>`<button class="btn opt" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="tbar"><i id="tbar"></i></div>`}</div>`;
      if(wakes>0){$('wake').onclick=()=>{wakes--;render()};$('wake').focus();return}
      popin.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(q.o[+b.dataset.j]===q.a,b));left=12;clearInterval(timer);timer=setInterval(()=>{left-=.1;const tb=$('tbar');if(tb)tb.style.width=Math.max(0,left/12*100)+'%';if(left<=0)answer(false,null)},100)};
    render()};
  const answer=(ok,b)=>{clearInterval(timer);if(ok)right++;popin.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.textContent===qs[i].a)x.classList.add('right')});if(b&&!ok)b.classList.add('wrong');setTimeout(()=>{i++;show()},1000)};
  const done=()=>{const m=day.tasks.find(k=>k.kind=='meeting');m.done=1;m.score=right/qs.length;const d=right>=2?2:right==0?-2:0;bumpPerf(d);day.meetingDone=1;
    popin.innerHTML=`<div class="wbar"><b>Standup meeting</b></div><div class="meet"><p class="big">${right==3?'Nailed it.':right==2?'Good meeting.':right==1?'That could have gone better.':'Oof.'}</p><p>${right} of 3 answered right · performance ${d>=0?'+':''}${d}</p><button class="btn primary" id="mok">Back to work</button></div>`;
    $('mok').onclick=()=>{pop.hidden=true;mode='play';S.min+=20;applyDecay(20)};$('mok').focus()};
  show()}
function openJam(){mode='jam';pop.hidden=false;popin.className='desk small';const steps=['Open the front panel','Pull out the crumpled paper','Close the front panel'],order=shuffle(steps.slice());let at=0;
  const render=msg=>{popin.innerHTML=`<div class="wbar"><b>Paper jam!</b><span>The copier is blinking at you.</span></div><div class="meet"><div class="copierart${at==1||at==2?' open':''}" aria-hidden="true"><i></i></div><p>${msg||'Clear it in the right order.'}</p><div class="opts">${order.map(s=>`<button class="btn opt"${steps.indexOf(s)<at?' disabled':''}>${esc(s)}</button>`).join('')}<button class="btn opt" id="kick">Kick the copier</button></div></div>`;
    popin.querySelectorAll('.opt:not(#kick)').forEach(b=>b.onclick=()=>{if(b.textContent===steps[at]){at++;at==3?fixed('Fixed it.'):render('Nice. What’s next?')}else{S.need.fun=clamp(S.need.fun-2);render('The copier beeps angrily. Try a different step.')}});
    $('kick').onclick=()=>{if(Math.random()<.3)fixed('…That actually worked.');else{S.need.fun=clamp(S.need.fun-3);render('Ow. The copier is unimpressed.')}}};
  const fixed=m=>{popin.innerHTML=`<div class="wbar"><b>Paper jam</b></div><div class="meet"><p class="big">${m}</p><p>The report comes out warm and only slightly crumpled.</p><button class="btn primary" id="jok">Take the printout</button></div>`;
    $('jok').onclick=()=>{pop.hidden=true;mode='play';day.printout=0;guy.carry='papers';toast('Bring the report to the boss’s office.')};$('jok').focus()};
  render()}
function endDay(game){mode='report';pop.hidden=false;popin.className='desk small';const lvl=S.job.lvl,mv=moodVal(),early=S.min<16.75*60;
  day.tasks.forEach(k=>{if(!k.done){k.score=0;k.undone=1}});
  const avg=day.tasks.reduce((a,k)=>a+k.score,0)/day.tasks.length,hours=day.punched?Math.min(8,Math.max(0,(S.min-day.punchAt)/60)):0,
    endD=Math.round((avg-.6)*20)+(mv>=60?1:0)-(early?5:0),pay=Math.round(career()[lvl].pay*hours+avg*25),checks=day.checks.reduce((a,b)=>a+b,0);
  S.money+=pay;bumpPerf(endD);let note='';
  if(S.job.perf>=100&&lvl<career().length-1)note=promote();else if(S.job.perf<=0)note=`The boss let ${S.name} go. Look for a new job on the computer at home.`;
  const row=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,tot=day.perfLog;
  popin.innerHTML=`<div class="wbar"><b>Day report</b><span>${DOW[dow()]} · ${fmtTime(S.min)}</span></div><div class="summary"><h3>${avg>=.85?'Great day!':avg>=.55?'Solid day.':'Rough day.'}</h3><table>
   ${day.tasks.map(k=>row(esc(k.title),k.undone?'Not done':k.missed?'Missed':Math.round(k.score*100)+'%'+(k.auto?' (autopilot)':k.helped?' (helped)':''))).join('')}
   ${row('Boss check-ins',(checks>=0?'+':'')+checks)}${day.late?row('Arrived late','−3'):''}${early?row('Left early','−5'):''}${day.busyPerf?row('Busywork','+'+day.busyPerf):''}</table>
   <p>Hours: ${hours.toFixed(1)} · Paid <b>$${pay}</b> · Performance ${tot>=0?'+':''}${tot} today (now ${S.job.perf}%)</p>${note?`<p class="promo">${esc(note)}</p>`:''}<button class="btn primary" id="home">Head home</button></div>`;
  if(S.job.perf<=0)S.job=null;
  $('home').onclick=()=>{pop.hidden=true;startLeave(game)};$('home').focus()}
