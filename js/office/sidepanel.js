// "Today at Gridline" checklist and coworker friendship list.
/* ---- side panel ---- */
let sideSig='';
function renderSide(){const tl=$('today');const pl=placeAt(scene);tl.hidden=scene=='home'||!day&&!pl;$('todayh').textContent=scene=='club'?'Tonight at the Rusty Anchor':scene=='diner'?'Today at the Sunny Side':pl?(pl.title||'Shopping cart'):'Today at Gridline';$('peopleh').textContent=jobKind()=='music'?'Band and club':jobKind()=='chef'?'Diner crew':'Coworkers';
  const ppl=(jobKind()=='music'?BAND:jobKind()=='chef'?DINER_STAFF:STAFF).map(s=>s.boss?'':`<div class="person"><span>${s.name}<small>${s.role} · ${relLabel(s.id)}</small></span><div class="bar"><i style="width:${S.rel[s.id]||0}%;background:#b28cff"></i></div></div>`).join('');
  let td='';if(pl)td=pl.today();else if(day&&scene=='club')td=clubToday();else if(day&&scene=='diner')td=dinerToday();else if(day){td=day.tasks.map(k=>`<li class="${k.done?(k.missed||k.undone?'miss':'done'):''}"><span>${esc(k.title)}</span><small>${k.missed?'missed':k.done?'done':!k.arrived?'arrives '+fmtTime(k.at):k.kind=='meeting'?'10:30 AM':k.printed&&!k.done?'pick up at copier':'due '+fmtTime(k.due)}</small></li>`).join('')+
    `<li><span>Lunch</span><small>12–1 PM${day.pizza?' · pizza!':' · food truck'}</small></li>${day.cake?`<li><span>${npc(day.cakeFor).name}’s birthday cake</span><small>3 PM</small></li>`:''}<li><span>Head home</span><small>after 5 PM</small></li>`}
  $('peoplecard').hidden=!S.job;
  const sig=ppl+td;if(sig!==sideSig){sideSig=sig;$('people').innerHTML=ppl;$('todo').innerHTML=td}}
