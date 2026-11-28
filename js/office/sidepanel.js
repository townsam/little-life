// "Today at Gridline" checklist and coworker friendship list.
/* ---- side panel ---- */
let sideSig='';
function renderSide(){const tl=$('today');tl.hidden=scene!='office'||!day;
  const ppl=STAFF.map(s=>s.boss?'':`<div class="person"><span>${s.name}<small>${s.role} · ${relLabel(s.id)}</small></span><div class="bar"><i style="width:${S.rel[s.id]||0}%;background:#b28cff"></i></div></div>`).join('');
  let td='';if(day){td=day.tasks.map(k=>`<li class="${k.done?(k.missed||k.undone?'miss':'done'):''}"><span>${esc(k.title)}</span><small>${k.missed?'missed':k.done?'done':!k.arrived?'arrives '+fmtTime(k.at):k.kind=='meeting'?'10:30 AM':k.printed&&!k.done?'pick up at copier':'due '+fmtTime(k.due)}</small></li>`).join('')+
    `<li><span>Lunch</span><small>12–1 PM${day.pizza?' · pizza!':' · food truck'}</small></li>${day.cake?`<li><span>${npc(day.cakeFor).name}’s birthday cake</span><small>3 PM</small></li>`:''}<li><span>Head home</span><small>after 5 PM</small></li>`}
  const sig=ppl+td;if(sig!==sideSig){sideSig=sig;$('people').innerHTML=ppl;$('todo').innerHTML=td}}
