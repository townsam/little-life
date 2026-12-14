// Holidays and town events. Each holiday falls on a fixed day of a season (see weather.js: four 14-day seasons),
// so it shows up on the phone calendar ahead of time. Some give the day off work, and each has something to do:
// Opening Day baseball on TV, fireworks over the yard, trick-or-treaters and costumes, a Thanksgiving feast with
// Grandma, holiday lights and gifts, and a New Year's countdown. Heavy winter snow can also cancel work (a snow day).
// Nothing here needs new sprites: lights, fireworks and decorations are drawn with the lighting system and particles.

const HOLIDAYS=[
 {id:'newyear',n:'New Year’s Day',se:0,d:1,off:1,what:'A fresh start. Work is closed.'},
 {id:'opening',n:'Opening Day',se:0,d:6,what:'Baseball season starts! The game is on TV from 1 PM.'},
 {id:'fireworks',n:'Summer Fireworks',se:1,d:4,off:1,fw:[21.5,22.75],what:'Day off. Fireworks over the neighborhood from 9:30 PM.'},
 {id:'halloween',n:'Halloween',se:2,d:10,what:'Costumes in the wardrobe. Trick-or-treaters 6 to 9 PM.'},
 {id:'thanks',n:'Thanksgiving',se:2,d:13,off:1,what:'Day off. Grandma comes over at 5 PM. Cook a feast!'},
 {id:'winter',n:'Winter Holiday',se:3,d:11,off:1,what:'Day off. Friends swap gifts, and the lights are up.'},
 {id:'nye',n:'New Year’s Eve',se:3,d:14,fw:[23.5,24.75],what:'Fireworks at midnight. Stay up for the countdown!'}];
const holidayOn=d=>d>=1?HOLIDAYS.find(h=>seasonOf(d)==h.se&&seasonDay(d)==h.d)||null:null;
const holidayToday=()=>holidayOn(S.day);
// Is work cancelled on game day d? Holidays close the office and diner (the club puts on a holiday show instead),
// and a snow day closes everything.
function jobOff(d){if(S.snowDay===d)return 'snow day';const h=holidayOn(d);return h&&h.off&&S.job&&S.job.kind!='music'?h.n:''}
// Seasonal decorations: Halloween lights for the last few days of fall's first half, holiday lights for most of winter.
const decorKind=()=>{const s=seasonOf(S.day),sd=seasonDay(S.day);return s==2&&sd>=7&&sd<=10?'spooky':s==3&&sd>=6||s==0&&sd==1?'winter':''};
// Fireworks are up if tonight is a fireworks night (New Year's Eve runs past midnight into New Year's Day).
function fireworksOn(){if(scene!='home')return false;const h=hour(),t=holidayToday();if(t&&t.fw&&h>=t.fw[0]&&h<Math.min(24,t.fw[1]))return true;
  const y=holidayOn(S.day-1);return !!(y&&y.fw&&y.fw[1]>24&&h<y.fw[1]-24)}
// Extra crowd at holiday gigs.
const holidayCrowd=()=>holidayToday()?15:0;

/* ---------- Grandma ---------- */
const GRANDMA_P={id:'grandma',name:'Grandma',role:'Family',look:{skin:'#f2c9a8',hair:'#dedede',hs:'curly',s:'#e87a9c',sd:'#c45a7e',p:'#6a5a7a',glasses:1}};
CHAT.grandma=['You’ve gotten so tall. Or I’ve shrunk.','Are you eating enough? You look thin.','Your grandfather played guitar too, you know. Badly.','This house is very nice. Needs a doily.','I brought pie. Don’t tell your cousins.'];

/* ---------- each day ---------- */
const crossedAt=(before,h)=>before<h*60&&S.min>=h*60;
// Called from tick() with the minute before this tick.
function holidayTick(before){const h=holidayToday(),tm=holidayOn(S.day+1); 
  // Morning: what's on today.
  if(h&&crossedAt(before,7.5)&&S.day>1){toast(`Today is ${h.n}! ${h.what}`);if(typeof sfx=='function')sfx('fanfare')}
  // The evening before, a friend (or Grandma) gives a heads-up.
  if(tm&&crossedAt(before,18)){const fr=PEOPLE().filter(p=>(S.rel[p.id]||0)>=40),who=tm.id=='thanks'||tm.id=='winter'||!fr.length?'grandma':pick(fr).id;
    textMe(who,{newyear:'Happy almost New Year!',opening:'Opening Day tomorrow! The parade goes right past downtown.',fireworks:'Fireworks tomorrow night! Best view is from a backyard.',
      halloween:'Halloween tomorrow. Got a costume yet?',thanks:'I’ll be at your place tomorrow at 5 for Thanksgiving. I’m bringing pie.',winter:'Happy holidays, sweetheart. Something’s coming in the mail.',nye:'New Year’s Eve tomorrow! You staying up for midnight?'}[tm.id])}
  // Snow day: heavy snow on a winter workday morning closes work.
  if(crossedAt(before,6.5)&&S.job&&JOB().days.includes(dow())&&!jobOff(S.day)&&seasonOf(S.day)==3&&(S.snow||0)>.5){S.snowDay=S.day;textMe(BOSS_OF[jobKind()],'Snow day! We’re closed today. Stay warm and stay off the roads.')}
  // New Year's countdown at midnight.
  if(before>S.min&&holidayToday()&&holidayToday().id=='newyear'&&!(guy.pose&&guy.pose.sleep)){S.need.fun=clamp(S.need.fun+20);toast('3… 2… 1… Happy New Year!');if(typeof sfx=='function')sfx('cheer')}
  if(!h)return;
  // Winter Holiday: gifts from Grandma and friends.
  if(h.id=='winter'&&crossedAt(before,9)&&S.giftYear!==yearOf(S.day)){S.giftYear=yearOf(S.day);S.money+=50;textMe('grandma','There’s $50 in a card for you. Don’t spend it all on guitar strings.');
    for(const p of PEOPLE().filter(p=>(S.rel[p.id]||0)>=40)){const amt=10+Math.floor(Math.random()*3)*5;S.money+=amt;later(p.id,`Happy holidays! Sent you a $${amt} gift card. Don’t argue.`,20+Math.random()*120)}}
  // Thanksgiving: Grandma shows up around 5 if Leo is home (and stays until about 8).
  if(h.id=='thanks'&&scene=='home'&&mode=='play'&&S.min>=17*60&&S.min<19.5*60&&S.gmaVisit!==S.day){S.gmaVisit=S.day;spawnVisitor('grandma',GRANDMA_P,180)}}
const yearOf=d=>Math.floor((d-1)/(SEASON_LEN*4));

/* ---------- things to do ---------- */
const hacts={
 // Opening Day: the game on TV, with friends if any are over.
 game:()=>{const a=acts.tv();a.label='Watch the Opening Day game';const u=a.steps.find(s=>s.t=='use');u.dur=120;u.until=null;u.fx={fun:1.4,social:visitors().length?.8:.2};u.end=()=>toast(pick(['Walk-off home run! The whole street cheers.','A pitchers’ duel. Tense but great.','They lost, but it’s only game one.']));return a},
 // Fireworks from the picnic table.
 fireworks:()=>{const t=O('picnic'),end=(()=>{const x=holidayToday(),y=holidayOn(S.day-1);return x&&x.fw?x.fw[1]*60:y.fw[1]*60-1440})();
   return A('Watch the fireworks',[go(t),use(t,{pose:'sitUp',at:[264,257],face:'up',dur:Math.max(15,end-S.min),fx:{fun:1.6,social:visitors().length?1:.2,energy:-.05},until:()=>!fireworksOn()})])},
 // Halloween: hand out candy on the front path while kids come by.
 candy:()=>{S.money-=8;let next=S.min+5;const KIDS=['A tiny astronaut','Three ghosts in bedsheets','A very serious dinosaur','Two pirates and a cat','A kid dressed as a stop sign','A princess with a hockey stick','A robot made of boxes'];
   return A('Hand out candy',[{t:'go',x:11,y:12},use(null,{at:[11*T+8,12*T+12],face:'down',dur:90,fx:{fun:.5,social:.6},until:()=>{if(S.min>=next){next=S.min+12+Math.random()*12;sfx('doorbell');toast(`${pick(KIDS)}: “Trick or treat!”`)}return S.min>=21*60}}),say('Out of candy. Good haul for the neighborhood.')])},
 // Thanksgiving feast: like dinner for two, but longer and bigger (and Grandma brings pie).
 feast:()=>{const g=visitors().find(n=>n.id=='grandma'),a=g?friendActs.dinner(g):acts.meal();a.label='Cook a Thanksgiving feast';S.money-=20;
   for(const s of a.steps)if(s.t=='use'){s.dur=Math.round(s.dur*(s.eat?1.8:2.2));if(s.eat)s.fx=Object.assign({},s.fx,{hunger:3.2,fun:.9})}
   a.steps.push(say(g?'Grandma says it’s the best turkey she’s had in years. Then she brings out the pie.':'A feast for one. Leftovers for days.'),{t:'fn',f:()=>{S.left=(S.left||0)+3;addCookSkill(.3)}});return a}};
// Holiday items added to the menus of things at home.
function addMenu(id,fn){const o=HOME_OBJS.find(o=>o.id==id);if(!o)return;const base=o.menu;o.menu=x=>[...fn(),...base(x)]}
addMenu('tv',()=>{const h=holidayToday();return h&&h.id=='opening'&&hour()>=13&&hour()<18?[pw(['Watch the Opening Day game',hacts.game])]:[]});
addMenu('picnic',()=>fireworksOn()||(()=>{const h=holidayToday();return h&&h.fw&&hour()>=h.fw[0]-.5&&hour()<h.fw[0]})()?[['Watch the fireworks',hacts.fireworks]]:[]);
addMenu('mailbox',()=>{const h=holidayToday();return h&&h.id=='halloween'&&hour()>=17.5&&hour()<21?[buy('Hand out candy on the front path',8,hacts.candy)]:[]});
addMenu('stove',()=>{const h=holidayToday();return h&&h.id=='thanks'&&hour()>=11&&hour()<21?[pw(buy('Cook a Thanksgiving feast',30,hacts.feast))]:[]});
// Halloween costumes live in the wardrobe from a few days before.
const COSTUMES=[{n:'Vampire costume',s:'#2b2430',sd:'#1a1420',p:'#7a1a2a',costume:1},{n:'Pumpkin costume',s:'#f07a1a',sd:'#c45a10',p:'#2f6a2a',costume:1},{n:'Ghost costume',s:'#f4f4f4',sd:'#d0d0d8',p:'#e8e8ee',costume:1}];
const COSTUME_AT=OUT.length;OUT.push(...COSTUMES);
{const w=HOME_OBJS.find(o=>o.id=='wardrobe');if(w){const base=w.menu;w.menu=x=>{const items=base(x),spooky=decorKind()=='spooky';
  return items.filter((it,i)=>i<COSTUME_AT||spooky||i==S.outfit)}}}

/* ---------- drawing: lights and fireworks ---------- */
const DECOR_C={winter:['#ff4a4a','#4aff7a','#ffd23f','#5fb7f0'],spooky:['#ff8a1a','#b46aff']};
// Little bulbs along the front of the house (drawn on the ground layer, so furniture and people stay on top).
function drawHolidayDecor(){if(scene!='home')return;const k=decorKind();if(!k)return;const C=DECOR_C[k];
  for(let x=1;x<20;x++){if(x==11)continue;const X=x*T+8,Y=11*T+13,c=C[x%C.length],on=(Math.floor(now*1.5)+x)%4!=0||(typeof SETTINGS!='undefined'&&SETTINGS.calm);P(X-1,Y,2,2,on?c:'#3a2a30');P(X-4,Y-1,3,1,'#2a3a2a');P(X+1,Y-1,3,1,'#2a3a2a')}
  if(k=='spooky')for(const [x,y] of [[10,12],[12,12]]){const X=x*T+5,Y=y*T+6;P(X,Y+1,7,5,'#e8761a');P(X+1,Y,5,7,'#e8761a');P(X+2,Y+2,1,1,'#2a1a10');P(X+4,Y+2,1,1,'#2a1a10');P(X+2,Y+4,3,1,'#2a1a10');P(X+3,Y-2,1,2,'#4a7a2a')}}
// The bulbs and pumpkins glow at night (used by pointLights in lighting.js).
function holidayLights(add){const k=decorKind();if(!k)return;const C=DECOR_C[k];for(let x=1;x<20;x+=2){if(x==11)continue;const c=C[x%C.length],r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);add(x*T+8,11*T+13,14,[r,g,b],.55)}
  if(k=='spooky'){add(10*T+8,12*T+9,16,[255,140,40],.7);add(12*T+8,12*T+9,16,[255,140,40],.7)}}
let fwP=[],fwNext=0,fwLast=0;
// Fireworks over the whole view (after night lighting, so they glow).
function drawFireworks(){const dt=Math.min(.05,Math.max(0,now-fwLast));fwLast=now;if(!fireworksOn()||mode!='play'){fwP.length=0;return}const calm=typeof SETTINGS!='undefined'&&SETTINGS.calm;
  if(speed){fwNext-=dt;if(fwNext<=0){fwNext=.2+Math.random()*.55;const x=30+Math.random()*260,y=18+Math.random()*80,c=pick(['#ff5a5a','#ffd23f','#5fd3ff','#b46aff','#7be08a','#ffffff','#ff8ad0']),n=44+Math.random()*24|0,big=Math.random()<.3;
    for(let i=0;i<n;i++){const a=i/n*6.283,v=(big?60:42)*(.75+Math.random()*.25);fwP.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1.2+Math.random()*.6,c:Math.random()<.2?'#fff':c})}
    if(!calm)fwP.push({flash:1,l:.25,x,y,c});setTimeout(()=>{if(typeof SND!='undefined'&&SND.sfx&&sndReady&&actx){const t=actx.currentTime;noise(t,.4,.05,200);noise(t+.05,.6,.02,3000)}},300+Math.random()*300)}}
  X0.setTransform(1,0,0,1,0,0);
  for(const p of fwP){p.l-=dt*(speed?1:0);if(p.flash){X0.globalAlpha=Math.max(0,p.l)*.5;X0.fillStyle=p.c;X0.fillRect(0,0,320,192);X0.globalAlpha=1;continue}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=22*dt;p.vx*=.985;X0.globalAlpha=Math.max(0,Math.min(1,p.l));X0.fillStyle=p.c;X0.fillRect(p.x|0,p.y|0,2,2);X0.globalAlpha*=.6;X0.fillRect((p.x-p.vx*.05)|0,(p.y-p.vy*.05)|0,1,1);X0.fillRect((p.x-p.vx*.1)|0,(p.y-p.vy*.1)|0,1,1)}
  X0.globalAlpha=1;fwP=fwP.filter(p=>p.l>0)}

/* ---------- side panel, phone and calendar ---------- */
const holEl=document.createElement('div');holEl.className='holline';holEl.hidden=true;(document.querySelector('.wxline')||document.getElementById('clock').parentNode).after(holEl);let holSig='';
function renderHoliday(){const h=holidayToday(),off=jobOff(S.day),sig=(h?h.id:'')+off+S.day;if(sig==holSig)return;holSig=sig;
  holEl.hidden=!h&&!off;holEl.innerHTML=h?`<b>★ ${esc(h.n)}</b><small>${esc(h.what)}</small>`:off?`<b>★ Snow day</b><small>Work is cancelled.</small>`:''}
// Gifts: during the Winter Holiday week, send a friend a $20 gift from their contact page.
const giftWeek=()=>seasonOf(S.day)==3&&seasonDay(S.day)>=8&&seasonDay(S.day)<=12;
function sendGift(p){if(S.money<20){toast('Not enough money for a gift.');return}const key=p.id+':'+yearOf(S.day);S.gifted=S.gifted||[];if(S.gifted.includes(key)){toast(`You already sent ${p.name} a gift this year.`);return}
  S.gifted.push(key);S.money-=20;S.rel[p.id]=clamp((S.rel[p.id]||0)+8);sent(p.id,'Sent you a little something for the holidays!');later(p.id,pick(['You didn’t have to! Thank you!!','Oh this is perfect. Thank you!','You’re the best. Happy holidays!']),6+Math.random()*20)}
PH_PERSON_EXTRA.push(p=>p.id=='landlord'||!giftWeek()?null:['Send a gift ($20)',()=>sendGift(p),S.money<20||(S.gifted||[]).includes(p.id+':'+yearOf(S.day))]);
CAL_EXTRA.push(d=>{const h=holidayOn(d);return h?['#ff5d9e',`★ ${h.n}${h.off?' (day off)':''}`]:null});
const holStyle=document.createElement('style');holStyle.textContent=`.holline{display:grid;margin:-6px 0 12px;border-left:4px solid #ff5d9e;padding-left:8px}.holline b{font-weight:400;color:#ff9ac4}.holline small{color:var(--soft);font-size:17px}`;document.head.appendChild(holStyle);
