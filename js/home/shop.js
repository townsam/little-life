// Shop (upgrades, new furniture, a new car) and weekly bills.
const SHOP=[
 {k:'bed',cat:'Upgrades',n:'Memory foam bed',c:350,d:'Sleep restores energy 30% faster.'},
 {k:'tv',cat:'Upgrades',n:'Big-screen TV',c:400,d:'Watching TV is 40% more fun.'},
 {k:'couch',cat:'Upgrades',n:'Leather couch',c:300,d:'Everything on the couch works 20% better.'},
 {k:'pc',cat:'Upgrades',n:'Gaming PC',c:500,d:'Video games are 50% more fun.'},
 {k:'stove',cat:'Upgrades',n:'Pro range',c:300,d:'Cooking takes about half the time, and meals are more filling.'},
 {k:'fridge',cat:'Upgrades',n:'Smart fridge',c:250,d:'Snacks are 35% more filling.'},
 {k:'shower',cat:'Upgrades',n:'Rain shower',c:200,d:'Showers clean 50% faster.'},
 {k:'aquarium',cat:'New stuff',n:'Aquarium',c:180,d:'Watch the fish to unwind: fun plus a little energy. Goes in the living room.'},
 {k:'espresso',cat:'New stuff',n:'Espresso machine',c:150,d:'A quick energy boost at home. Goes in the kitchen.'},
 {k:'arcade',cat:'New stuff',n:'Arcade cabinet',c:450,d:'Big fun, right in the bedroom.'},
 {k:'hottub',cat:'New stuff',n:'Hot tub',c:900,d:'Soak in the yard for fun, hygiene and energy.'},
 {k:'car',cat:'Car',n:'Sports car',c:1500,d:'The commute takes 20 minutes instead of 30, and every drive is fun.'}];
const UP=k=>!!(S.owned&&S.owned[k]);
const carCols=()=>UP('car')?['#f2c14e','#c99a2a','#ffd970']:['#d8433a','#a93029','#f06a5c'];
const commute=()=>UP('car')?20:30;
const pw=item=>S.powerOff&&scene=='home'?[item[0].replace(/ \(\$\d+\).*$/,'')+' (power is off)',()=>null,true]:item;
function upMult(s,k){const id=s.o&&s.o.id;if(scene!='home'||!id)return 1;
  if(id=='bed'&&k=='energy'&&UP('bed'))return 1.3;
  if(s.tv&&k=='fun'&&UP('tv'))return 1.4;
  if(id=='couch'&&UP('couch')&&s.fx[k]>0)return 1.2;
  if(s.pc&&k=='fun'&&UP('pc'))return 1.5;
  if(id=='shower'&&k=='hygiene'&&UP('shower'))return 1.5;
  if(id=='fridge'&&k=='hunger'&&UP('fridge'))return 1.35;
  if(id=='table'&&k=='hunger'&&UP('stove'))return 1.15;
  return 1}

/* new furniture */
function drawAquarium(o){const X=o.x*T,Y=o.y*T;drawSprite('home_aquarium',X,Y-8);
  P(X+4+((now*5|0)%6),Y-2,3,2,'#ffb84a');P(X+10-((now*3|0)%6),Y+1,2,1,'#f27da3');P(X+8,Y-1-((now*5|0)%3),1,1,'rgba(255,255,255,.85)')}
function drawEspresso(o){const X=o.x*T,Y=o.y*T,u=using(o);drawSprite('home_espresso',X,Y-8);
  if(u){P(X+10,Y-3,1,1,'#ff5a4a');P(X+7,Y,1,2,'#5c3118');P(X+10+((now*4|0)%2),Y-5-((now*4|0)%2),1,1,'rgba(255,255,255,.75)')}}
function drawHotTub(o){const X=o.x*T,Y=o.y*T,u=using(o),c=artCanvas('home_hottub');
  if(c)G.drawImage(c,0,0,32,19,X,Y,32,19);
  for(let i=0;i<5;i++)P(X+8+((i*7+now*9)%16),Y+8+((i*5+now*6)%10),2,1,'rgba(255,255,255,.7)');
  if(u){drawSprite('leo_shower',X+8,Y+3);HEAD=[X+16,Y+4]}
  if(c)G.drawImage(c,0,19,32,13,X,Y+19,32,13)}
const EXTRA={
 aquarium:{id:'aquarium',n:'Aquarium',x:13,y:6,w:1,h:1,st:[13,7],draw:drawAquarium,menu:()=>[['Watch the fish',acts.fish]]},
 espresso:{id:'espresso',n:'Espresso machine',x:15,y:9,w:1,h:1,st:[16,9],tall:1,draw:drawEspresso,menu:()=>[pw(['Make an espresso',acts.espresso])]},
 arcade:{id:'harcade',n:'Arcade cabinet',x:1,y:5,w:1,h:1,st:[2,5],tall:1,draw:drawArcade,menu:()=>[pw(['Play a few rounds',acts.homeArcade])]},
 hottub:{id:'hottub',n:'Hot tub',x:13,y:17,w:2,h:2,st:[12,18],draw:drawHotTub,menu:()=>[['Soak in the hot tub',acts.hottub]]}};
acts.fish=()=>{const o=O('aquarium');return A('Watch the fish',[go(o),use(o,{dur:30,fx:{fun:.8,energy:.15}})])};
acts.espresso=()=>{const o=O('espresso');return A('Make an espresso',[go(o),use(o,{face:'left',dur:3,end:()=>guy.carry='mug'}),use(o,{face:'down',dur:4,fx:{energy:5,bladder:-2},end:()=>guy.carry=null})])};
acts.homeArcade=()=>{const o=O('harcade');return A('Play the arcade',[go(o),use(o,{face:'left',dur:30,fx:{fun:1.6,energy:-.05}})])};
acts.hottub=()=>{const o=O('hottub');return A('Soak in the hot tub',[go(o),use(o,{hide:1,dur:40,fx:{fun:.9,hygiene:.8,energy:.25},until:()=>S.need.fun>=100&&S.need.hygiene>=100})])};
function placeExtras(){for(const k in EXTRA)if(UP(k)&&!HOME_OBJS.includes(EXTRA[k]))HOME_OBJS.push(EXTRA[k]);if(scene=='home')rebuild()}
placeExtras();

/* shop window */
let shopTab='Upgrades';
function openShop(){if(scene!='home'||mode!='play'){toast('You can shop from home.');return}mode='shop';pop.hidden=false;popin.className='desk';renderShop()}
function renderShop(){const cats=[...new Set(SHOP.map(i=>i.cat))];
  popin.innerHTML=`<div class="wbar"><b>Shop</b><span>Delivered and installed instantly.</span><div class="wclock"><span class="money">$${S.money}</span></div><button class="btn primary" id="sclose">Done</button></div>
  <div class="tabs" role="tablist">${cats.map(c=>`<button class="btn" role="tab" aria-selected="${c==shopTab}" data-c="${c}">${c}</button>`).join('')}</div>
  <div class="shopgrid">${SHOP.filter(i=>i.cat==shopTab).map(i=>{const own=UP(i.k),poor=S.money<i.c;return `<div class="item${own?' own':''}"><b>${i.n}</b><p>${i.d}</p><div class="row between"><span>$${i.c}</span>${own?'<span class="tag">Owned</span>':`<button class="btn primary" data-k="${i.k}"${poor?' disabled':''}>${poor?'Can’t afford':'Buy'}</button>`}</div></div>`}).join('')}</div>
  <p class="sub shopnote">Each thing you own adds $6 a week to the utility bill.</p>`;
  $('sclose').onclick=()=>{pop.hidden=true;mode='play'};
  popin.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{shopTab=b.dataset.c;renderShop()});
  popin.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const i=SHOP.find(x=>x.k==b.dataset.k);if(S.money<i.c||UP(i.k))return;S.money-=i.c;S.owned=Object.assign({},S.owned,{[i.k]:1});placeExtras();toast(`${i.n} delivered!`);renderShop()})}

/* bills */
const ownedCount=()=>Object.keys(S.owned||{}).length;
const billTotal=()=>(S.bills||[]).reduce((a,b)=>a+b.amt,0);
function billTick(){
  if(dow()==0&&S.day>=8&&S.lastBill!==S.day&&S.min>=9*60){S.lastBill=S.day;const amt=300+40+ownedCount()*6;S.bills=(S.bills||[]).concat([{amt,due:S.day+3,late:0}]);S.mail=true;toast(`Bills are in the mailbox: $${amt} due ${DOW[(dow()+3)%7]}.`)}
  for(const b of S.bills||[]){if(!b.late&&S.day>b.due){b.late=1;b.amt+=25;toast('A bill is overdue. A $25 late fee was added.')}}
  const worst=(S.bills||[]).reduce((m,b)=>Math.max(m,S.day-b.due),-99);
  if(worst>=3&&!S.powerOff){S.powerOff=1;toast('The power company shut off the electricity. Pay your bills to turn it back on.')}}
function payBills(){const t=billTotal();if(!t)return;if(S.money<t){toast(`Not enough money. Bills total $${t}.`);return}S.money-=t;S.bills=[];const was=S.powerOff;S.powerOff=0;toast(`Paid $${t} in bills.`+(was?' The power is back on!':''))}
const billItem=()=>S.bills&&S.bills.length?[[`Pay bills ($${billTotal()})`+(S.money<billTotal()?' (can’t afford)':''),acts.paybills,S.money<billTotal()]]:[];
acts.paybills=()=>{const m=O('mailbox');return A('Pay the bills',[go(m),use(m,{face:'right',dur:2,end:payBills})])};
acts.paybillsOnline=()=>{const d=O('desk');return A('Pay bills online',[go(d),use(d,{pose:'sitUp',dur:3,end:payBills})])};
function billText(){const t=billTotal();if(!t)return S.day<8?'First bills arrive next Monday':'No bills due';const d=Math.min(...S.bills.map(b=>b.due));return `Bills: $${t} due ${d<S.day?'(overdue!)':DOW[(d-1)%7]}${S.powerOff?' · Power is off':''}`}
$('shopbtn').onclick=openShop;
