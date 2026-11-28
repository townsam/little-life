// Things Leo can do at the office, plus office free will.
/* ---- office actions ---- */
const OBJ=id=>SC.office.objs.find(o=>o.id==id);
const oacts={
 punch:()=>{const c=OBJ('timeclock');return A('Punch in',[go(c),use(c,{dur:1,end:()=>{if(day.punched)return;day.punched=1;day.punchAt=S.min;day.late=S.min>9*60+15;if(day.late)bumpPerf(-3);toast(day.late?'Punched in late (performance −3).':'Punched in. Your cubicle is straight up from the lobby.')}})])},
desk:open=>{const c=OBJ('mycube');return Object.assign(A(open?'Check the inbox':'Busywork',[go(c),use(c,{pose:'sitUp',at:[14*T+8,14*T+4],busy:1,dur:open?1:240,fx:{fun:-.03,energy:S.deco.chair?0:-.02},end:open?openWS:null,until:open?null:()=>S.free&&Object.values(S.need).some(v=>v<30)})]),{soft:!open})},
 coffee:()=>{const c=OBJ('coffee');return A('Make a coffee',[go(c),use(c,{dur:3,brew:1,end:()=>guy.carry='mug'}),use(c,{face:'down',dur:5,fx:{energy:5,bladder:-2.6,fun:.3},end:()=>guy.carry=null})])},
 vend:k=>{const v=OBJ('vending'),fx={chips:{hunger:2.8,fun:.4},soda:{energy:1.4,fun:.8,bladder:-1.2},candy:{hunger:1.6,fun:1.2}}[k];return A('Vending: '+k,[go(v),use(v,{dur:2,end:()=>{S.money-=2;guy.carry='snack'}}),use(v,{face:'down',dur:5,fx,end:()=>guy.carry=null})])},
 lunch:()=>{const m=OBJ('micro'),t=OBJ('btable');return A('Lunch break',[go(m),use(m,{dur:4,heat:1,end:()=>{S.lunch=0;guy.carry='plate'}}),go(t),use(t,{pose:'sitUp',at:[3*T+8,5*T+8],eat:1,dur:20,fx:{hunger:2.8,fun:.2},start:()=>guy.carry=null})])},
 cake:()=>{const t=OBJ('btable');return A('Birthday cake',[go(t),use(t,{pose:'sitUp',at:[3*T+8,5*T+8],eat:1,dur:8,fx:{hunger:1.5,fun:1.2,social:.8},end:()=>{day.cakeHad=1}})])},
 bsit:()=>{const t=OBJ('btable');return A('Sit in the break room',[go(t),use(t,{pose:'sitUp',at:[3*T+8,5*T+8],dur:10,fx:{energy:.2}})])},
 breather:()=>{const c=OBJ('bcouch');return A('Take a breather',[go(c),use(c,{pose:'sit',face:'down',at:[8*T,4*T+10],over:1,slack:1,dur:15,fx:{energy:.5,fun:.4}})])},
 water:()=>{const c=OBJ('cooler');return A('Cup of water',[go(c),use(c,{dur:3,fx:{bladder:-1.5,energy:.8,social:.6}})])},
 hangout:()=>{const c=OBJ('cooler');return A('Hang out at the cooler',[go(c),use(c,{dur:20,slack:1,fx:{fun:.8,social:.9},start:()=>npcs.filter(n=>n.errand=='cooler'&&n.state=='errand').forEach(n=>S.rel[n.id]=clamp((S.rel[n.id]||0)+2))})])},
 pingpong:()=>{const p=OBJ('pingpong');return A('Ping-pong',[go(p),use(p,{face:'right',slack:1,dur:20,fx:{fun:1.4,energy:-.1},start:()=>{const g=npc('gus');if(g&&g.present&&!g.hold&&['seat','errand'].includes(g.state)){send(g,31,10,'errand',poseAt(31,10,'left'),S.min+22);g.errand='pingpong';S.rel.gus=clamp((S.rel.gus||0)+5);guy.pose.fx={fun:1.6,energy:-.1,social:.8};toast('Gus grabs a paddle. Game on!')}}})])},
 arcade:()=>{const a=OBJ('arcade');return A('Arcade',[go(a),use(a,{dur:20,slack:1,fx:{fun:1.3}})])},
 toilet:o=>A('Use the toilet',[go(o),use(o,{pose:'sit',face:'down',at:[o.x*T+8,o.y*T+13],over:1,dur:7,fx:{bladder:16},until:()=>S.need.bladder>=100})]),
 wash:()=>{const s=OBJ('osink');return A('Wash hands',[go(s),use(s,{dur:3,fx:{hygiene:3}})])},
 freshen:()=>{const s=OBJ('osink');return A('Freshen up',[go(s),use(s,{dur:8,fx:{hygiene:2.5}})])},
 truck:k=>{const t=OBJ('truck'),c={tacos:8,bowl:10}[k];return A(k=='tacos'?'Tacos':'Burrito bowl',[go(t),use(t,{face:'down',dur:4,end:()=>{S.money-=c;guy.carry='plate'}}),use(t,{face:'down',dur:15,fx:{hunger:k=='tacos'?3:3.6,fun:.4},end:()=>guy.carry=null})])},
 meeting:()=>{const c=OBJ('conf');return A('Standup meeting',[go(c),use(c,{pose:'sitUp',at:[16*T+8,5*T+8],dur:999,until:()=>S.min>=10.5*60,start:()=>{if(S.min<10.5*60)toast('Waiting for the meeting to start…')},end:openMeeting})])},
 pizza:()=>{const c=OBJ('conf');return A('Friday pizza',[go(c),use(c,{pose:'sitUp',at:[16*T+8,5*T+8],eat:1,dur:12,fx:{hunger:3,social:.6},end:()=>{day.pizzaHad=1}})])},
 confsit:()=>{const c=OBJ('conf');return A('Sit in the conference room',[go(c),use(c,{pose:'sitUp',at:[16*T+8,5*T+8],dur:10,fx:{energy:.2}})])},
autoTask:()=>{const c=OBJ('mycube');return Object.assign(A('Work through the inbox',[go(c),use(c,{pose:'sitUp',at:[14*T+8,14*T+4],busy:1,dur:25,fx:{fun:-.05},end:()=>{const k=day.tasks.find(k=>k.digital&&k.arrived&&!k.done&&!k.printed);if(!k)return;if(k.kind=='print'){k.printed=1;day.printout=1}else{k.done=1;k.auto=1;k.score=Math.min(.85,.35+moodVal()/200)}}})]),{soft:1})},
 collect:auto=>{const c=OBJ('copier');return A('Collect printout',[go(c),use(c,{dur:3,end:()=>{if(!auto&&Math.random()<.45)openJam();else{day.printout=0;guy.carry='papers';toast('Got it. Bring the report to the boss’s office.')}}})])},
 dropReport:()=>{const d=OBJ('bossdesk');return A('Drop off the report',[go(d),use(d,{dur:3,end:()=>{if(guy.carry!='papers')return;guy.carry=null;day.reportIn=1;const k=day.tasks.find(t=>t.kind=='print');if(k&&!k.done){k.done=1;k.score=S.min<=k.due?1:.5}const b=npc('boss');if(b&&b.state=='seat')S.rel.boss=clamp((S.rel.boss||0)+2);toast(S.min<=(k?k.due:0)?'Report delivered on time.':'Report delivered, but late.')}})])},
 talk:(n,k)=>{const a=A({chat:'Chat',joke:'Tell a joke',shop:'Talk shop',complain:'Vent',help:'Ask for help',bday:'Birthday wishes',raise:'Ask for a raise'}[k]+' · '+n.name,[{t:'fn',f:()=>{if(!n.present||n.state=='gone'){toast(`${n.name} isn’t around.`);return 'abort'}hold(n)}},{t:'go',tf:()=>nearTile(n)},use(null,{talk:n,kind:k,dur:k=='raise'?6:10,fx:{social:n.boss?.8:1.6},start:()=>{const at=n.pose&&n.pose.at||[n.x,n.y];guy.pose.face=faceDir(guy.x,guy.y,at[0],at[1]);n.talkFace=faceDir(at[0],at[1],guy.x,guy.y)},end:()=>talkEnd(n,k)}),{t:'fn',f:()=>unhold(n)}]);a.npc=n;return a},
 leave:game=>{const c=OBJ('mycar');return A('Head home',[go(c),{t:'fn',f:()=>endDay(game)}])}};
function officeAuto(){idle=0;if(!day)return;const n=S.need,t=S.min,q=a=>{a.auto=1;queue.push(a)};
  if(day.drillOn){if(tileOf()[1]<21)q(acts.walk(21,22));return}
  if(!day.punched)return q(oacts.punch());
  const m=day.tasks.find(k=>k.kind=='meeting');if(m&&!m.done&&t>=10*60+15&&t<10*60+45)return q(oacts.meeting());
  const fix=k=>{const v=n[k];
    if(k=='hunger')return S.lunch?oacts.lunch():truckOpen()&&S.money>=8?oacts.truck('tacos'):S.money>=2?oacts.vend('chips'):null;
    if(k=='energy')return oacts.coffee();if(k=='bladder')return oacts.toilet(OBJ('toilet1'));if(k=='hygiene')return oacts.freshen();
    if(k=='social'){const f=npcs.filter(x=>x.present&&!x.boss&&['seat','errand','lunch'].includes(x.state)).sort((a,b)=>(S.rel[b.id]||0)-(S.rel[a.id]||0))[0];return f?oacts.talk(f,'chat'):null}
    if(k=='fun')return v<30?pick([oacts.arcade,oacts.pingpong])():S.money>=2?oacts.vend('candy'):oacts.water()};
  const order=['bladder','hunger','energy','hygiene','social','fun'];
  for(const k of order)if(n[k]<30){const a=fix(k);if(a)return q(a)}
  if(guy.carry=='papers')return q(oacts.dropReport());
  if(day.printout)return q(oacts.collect(true));
  if(day.tasks.some(k=>k.digital&&k.arrived&&!k.done&&!k.printed))return q(oacts.autoTask());
  const low=NEEDS.map(x=>x.k).sort((a,b)=>n[a]-n[b])[0];if(n[low]<45){const a=fix(low);if(a)return q(a)}
  q(oacts.desk(false))}
