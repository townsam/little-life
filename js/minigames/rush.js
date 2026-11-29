// Lunch-rush cooking mini-game: tickets on a rail, ingredient bins, a grill and a fryer with cook/burn timers, plate and serve.
const FOOD={
 bun:{n:'Bun',d:()=>{P(2,6,12,6,'#c8843a');P(2,5,12,2,'#e8b86a');P(3,4,10,1,'#e8b86a');P(5,5,1,1,'#fff');P(9,5,1,1,'#fff');P(7,4,1,1,'#fff')}},
 bread:{n:'Bread',d:()=>{P(3,3,10,10,'#b5793f');P(4,4,8,8,'#f0d9a8');P(3,3,10,2,'#c88a4a')}},
 cheese:{n:'Cheese',d:()=>{P(2,5,12,5,'#ffd23f');P(4,10,2,2,'#ffd23f');P(10,10,2,1,'#ffd23f');P(5,6,1,1,'#e8b030');P(9,7,1,1,'#e8b030')}},
 lettuce:{n:'Lettuce',d:()=>{P(2,6,12,4,'#5fae6a');P(3,5,3,1,'#7be08a');P(8,5,4,1,'#7be08a');P(2,10,2,1,'#3f8f3f');P(7,10,3,1,'#3f8f3f')}},
 tomato:{n:'Tomato',d:()=>{P(3,5,10,7,'#e04a3a');P(4,4,8,1,'#e04a3a');P(5,7,2,2,'#f5b0a0');P(9,7,2,2,'#f5b0a0');P(7,3,2,2,'#5fae6a')}},
 patty:{n:'Patty',cook:5,d:s=>{const c=s=='raw'?['#d9606a','#e88a90']:s=='burnt'?['#2b1d1d','#3e2a2a']:['#7a4a2e','#9a6a43'];P(2,6,12,5,c[0]);P(3,5,10,1,c[0]);P(4,7,2,1,c[1]);P(9,8,2,1,c[1]);if(s=='done'){P(3,7,10,1,'#5e3520')}}},
 bacon:{n:'Bacon',cook:4,d:s=>{const c=s=='raw'?['#f0a0a0','#fff0f0']:s=='burnt'?['#3a2018','#4e2e20']:['#b5523b','#e8a070'];for(let i=0;i<3;i++){P(2,4+i*3,12,2,c[0]);P(4+i*2,4+i*3,4,1,c[1])}}},
 egg:{n:'Egg',cook:3,d:s=>{if(s=='raw'){P(5,3,6,10,'#f4f0e6');P(4,5,8,6,'#f4f0e6');P(6,4,2,2,'#fff')}else{const w=s=='burnt'?'#5e3520':'#fff';P(2,5,12,7,w);P(3,4,10,9,w);P(6,6,4,4,s=='burnt'?'#3a2018':'#ffb84a')}}},
 fries:{n:'Fries',cook:5,d:s=>{if(s=='raw'){P(3,5,10,7,'#c8a26a');P(4,4,8,1,'#c8a26a');P(5,6,2,1,'#a8823a');P(9,8,2,1,'#a8823a')}else{const c=s=='burnt'?'#5e3520':'#ffd23f';P(3,9,10,5,'#e04a3a');for(let i=0;i<5;i++)P(4+i*2,3+(i%2),1,7,c)}}}};
const BINS=['bun','bread','patty','bacon','egg','cheese','lettuce','tomato','fries'];
const RECIPES=[{n:'Burger',i:['bun','patty','lettuce'],lvl:0},{n:'Cheeseburger',i:['bun','patty','cheese','lettuce'],lvl:0},{n:'Eggs & toast',i:['bread','egg'],lvl:0},
 {n:'BLT',i:['bread','bacon','lettuce','tomato'],lvl:0},{n:'Deluxe burger',i:['bun','patty','cheese','lettuce','tomato'],lvl:1},{n:'Bacon & eggs',i:['egg','bacon','bread'],lvl:1},{n:'Double burger',i:['bun','patty','patty','cheese'],lvl:2}];
const spriteCache={};
function foodImg(k,s='done'){const key=k+s;if(spriteCache[key])return spriteCache[key];const c=document.createElement('canvas');c.width=c.height=16;const g0=G;G=c.getContext('2d');FOOD[k].d(s);G=g0;return spriteCache[key]=c.toDataURL()}
const cookSkill=()=>Math.min(10,S.cskill||0);
function addCookSkill(v){const b=Math.floor(cookSkill());S.cskill=Math.min(10,(S.cskill||0)+v);const a=Math.floor(cookSkill());if(a>b)toast(`Cooking skill ${a}! ${a==1?'Meals at home are a bit more filling now.':'Your cooking keeps getting better.'}`)}
let rush=null;
function itemState(it){if(!FOOD[it.k].cook)return 'done';const c=FOOD[it.k].cook,burn=c+4+cookSkill()*.5;return it.t<c?'raw':it.t<burn?'done':'burnt'}
function openRush(){mode='rush';const lvl=S.job.lvl;
  rush={t:0,len:100,lvl,tickets:[],next:1,plate:[],grill:[null,null,null],fryer:null,good:0,bad:0,missed:0,tips:0,msg:'Tickets are coming in. Build each plate, then serve it.',seq:0,
    every:Math.max(6.5,12-lvl*1.5)+(day.prepped?1:0),patience:42+(day.prepped?6:0)-lvl*3};
  pop.hidden=false;popin.className='desk';
  popin.innerHTML=`<div class="wbar"><b>Lunch rush</b><span>Sunny Side Diner · ${career()[lvl].t}</span><div class="wclock"><span id="rtime"></span></div><button class="btn" id="rauto2">Autopilot the rush</button></div>
   <div class="rush"><div class="rail" id="rail"></div>
   <div class="stations"><div class="rgrill"><h4>Grill <small>Q W E</small></h4><div class="slots" id="gslots"></div></div><div class="rfryer"><h4>Fryer <small>R</small></h4><div class="slots" id="fslot"></div></div></div>
   <div class="kitchen2"><div class="bins"><h4>Ingredients <small>1–9</small></h4><div id="bins"></div></div>
   <div class="platebox"><h4>Plate <small>click an item to toss it</small></h4><div class="plate" id="plate"></div><div class="row"><button class="btn primary" id="serve">Serve <small>(Space)</small></button><button class="btn" id="toss">Toss plate</button></div><p class="rmsg" id="rmsg"></p></div></div></div>`;
  $('bins').innerHTML=BINS.map((k,i)=>`<button class="bin" data-k="${k}"><img src="${foodImg(k,FOOD[k].cook?'raw':'done')}" alt=""><span>${FOOD[k].n}</span><kbd>${i+1}</kbd></button>`).join('');
  $('bins').onclick=e=>{const b=e.target.closest('.bin');if(b)takeBin(b.dataset.k)};
  $('gslots').onclick=e=>{const b=e.target.closest('[data-g]');if(b)takeGrill(+b.dataset.g)};
  $('fslot').onclick=()=>takeFryer();
  $('plate').onclick=e=>{const b=e.target.closest('[data-p]');if(b){rush.plate.splice(+b.dataset.p,1);drawRush()}};
  $('serve').onclick=serve;$('toss').onclick=()=>{rush.plate=[];rsay('Tossed it.');drawRush()};$('rauto2').onclick=()=>endRush(true);
  drawRush();let last=performance.now();const loop=ts=>{if(!rush)return;const dt=Math.min(.1,(ts-last)/1000);last=ts;rushTick(dt);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function rsay(m){rush.msg=m}
function takeBin(k){if(!rush)return;sfx('blip');if(k=='fries'){if(rush.fryer){rsay('The fryer is busy.');return}rush.fryer={k,t:0};drawRush();return}
  if(FOOD[k].cook){const i=rush.grill.indexOf(null);if(i<0){rsay('The grill is full. Take something off first.');return}rush.grill[i]={k,t:0};sfx('sizzle');drawRush();return}
  if(rush.plate.length>=7){rsay('That plate is full.');return}rush.plate.push({k,st:'done'});drawRush()}
function takeGrill(i){const it=rush&&rush.grill[i];if(!it)return;const st=itemState(it);if(st=='raw'){rsay(`That ${FOOD[it.k].n.toLowerCase()} is still raw.`);return}rush.plate.push({k:it.k,st});rush.grill[i]=null;sfx('select');if(st=='burnt')rsay('Burnt! Toss it or the customer will notice.');drawRush()}
function takeFryer(){const it=rush&&rush.fryer;if(!it)return;const st=itemState(it);if(st=='raw'){rsay('Fries need a little longer.');return}rush.plate.push({k:it.k,st});rush.fryer=null;sfx('select');drawRush()}
const sortKey=a=>[...a].sort().join(',');
function serve(){if(!rush||!rush.plate.length){rsay('The plate is empty.');return}const p=rush.plate;
  if(p.some(x=>x.st=='burnt')){rsay('There’s something burnt on the plate. Toss it first.');return}
  const key=sortKey(p.map(x=>x.k)),tk=rush.tickets.find(t=>sortKey(t.items)==key);
  if(!tk){rsay('That plate doesn’t match any ticket. Check the rail.');sfx('bonk');return}
  const left=tk.left/tk.max,tip=Math.round(2+left*6+rush.lvl*2);rush.tips+=tip;rush.good++;rush.tickets=rush.tickets.filter(t=>t!==tk);rush.plate=[];
  rsay(`Order up! ${tk.name} served. +$${tip} tip`);sfx('coin');drawRush()}
function newTicket(){const pool=RECIPES.filter(r=>r.lvl<=rush.lvl),r=pick(pool),side=rush.lvl>=1&&Math.random()<.35;
  rush.tickets.push({id:++rush.seq,name:r.n+(side?' + fries':''),items:side?[...r.i,'fries']:[...r.i],left:rush.patience,max:rush.patience});sfx('toast')}
function rushTick(dt){const r=rush;r.t+=dt;
  for(const g of r.grill)if(g){const before=itemState(g);g.t+=dt;if(before!='burnt'&&itemState(g)=='burnt')rsay(`The ${FOOD[g.k].n.toLowerCase()} is burning!`)}
  if(r.fryer)r.fryer.t+=dt;
  for(const t of r.tickets){t.left-=dt;if(t.left<=0){r.missed++;rsay(`A customer gave up on their ${t.name.toLowerCase()}.`);sfx('bonk')}}
  r.tickets=r.tickets.filter(t=>t.left>0);
  r.next-=dt;if(r.t<r.len-8&&r.next<=0&&r.tickets.length<4){newTicket();r.next=r.every*(.8+Math.random()*.4)}
  if(r.t>=r.len||(r.t>=r.len-8&&!r.tickets.length)){endRush(false);return}
  drawRush(true)}
function drawRush(light){const r=rush;if(!r)return;$('rtime').textContent=`${Math.max(0,Math.ceil(r.len-r.t))}s left · ${r.good} served`;
  const bar=(v,c)=>`<i class="bar2"><b style="width:${Math.max(0,Math.min(100,v*100))}%;background:${c}"></b></i>`;
  const prog=it=>{const c=FOOD[it.k].cook,burn=c+4+cookSkill()*.5,st=itemState(it);return[st=='raw'?it.t/c:st=='done'?(it.t-c)/(burn-c):1,st=='raw'?'#ffd23f':st=='done'?'#7be08a':'#e04a3a']};
  const setBar=(el,[v,c])=>{const b=el&&el.querySelector('.bar2 b');if(b){b.style.width=Math.max(0,Math.min(100,v*100))+'%';b.style.background=c}};
  // Rebuild buttons only when what's on screen changes; otherwise just move the bars (rebuilding every frame would eat clicks).
  const tcol=t=>t.left/t.max<.3?'#e04a3a':'#5fb7f0',rs=r.tickets.map(t=>t.id+(t.left/t.max<.3?'u':'')).join();
  if(rs!==r._rs){r._rs=rs;$('rail').innerHTML=r.tickets.length?r.tickets.map(t=>`<div class="ticket${t.left/t.max<.3?' urgent':''}" data-t="${t.id}"><b>${esc(t.name)}</b><div class="tic">${t.items.map(k=>`<img src="${foodImg(k)}" alt="${FOOD[k].n}" title="${FOOD[k].n}">`).join('')}</div>${bar(t.left/t.max,tcol(t))}</div>`).join(''):'<p class="sub">No tickets right now. Get ahead by starting a patty or some fries.</p>'}
  else r.tickets.forEach(t=>setBar($('rail').querySelector(`[data-t="${t.id}"]`),[t.left/t.max,tcol(t)]));
  const lab=st=>st=='raw'?'cooking':st=='done'?'ready':'burnt',gs=r.grill.map(g=>g?g.k+itemState(g):'-').join()+'|'+(r.fryer?itemState(r.fryer):'-');
  if(gs!==r._gs){r._gs=gs;
    $('gslots').innerHTML=r.grill.map((g,i)=>g?`<button class="slot ${itemState(g)}" data-g="${i}"><img src="${foodImg(g.k,itemState(g))}" alt=""><span>${lab(itemState(g))}</span>${bar(...prog(g))}<kbd>${'QWE'[i]}</kbd></button>`:`<button class="slot empty" data-g="${i}"><span>empty</span><kbd>${'QWE'[i]}</kbd></button>`).join('');
    const f=r.fryer;$('fslot').innerHTML=f?`<button class="slot ${itemState(f)}"><img src="${foodImg('fries',itemState(f))}" alt=""><span>${lab(itemState(f))}</span>${bar(...prog(f))}<kbd>R</kbd></button>`:'<button class="slot empty"><span>empty</span><kbd>R</kbd></button>'}
  else{r.grill.forEach((g,i)=>{if(g)setBar($('gslots').querySelector(`[data-g="${i}"]`),prog(g))});if(r.fryer)setBar($('fslot').querySelector('.slot'),prog(r.fryer))}
  const ps=r.plate.map(x=>x.k+x.st).join();if(ps!==r._ps){r._ps=ps;$('plate').innerHTML=r.plate.length?r.plate.map((x,i)=>`<button class="pitem ${x.st}" data-p="${i}" title="Toss ${FOOD[x.k].n}"><img src="${foodImg(x.k,x.st)}" alt="${FOOD[x.k].n}"></button>`).join(''):'<span class="sub">Empty plate</span>'}
  if($('rmsg').textContent!==r.msg)$('rmsg').textContent=r.msg}
addEventListener('keydown',e=>{if(!rush||mode!='rush'||e.repeat)return;const k=e.key.toLowerCase();if(document.activeElement&&document.activeElement.tagName=='BUTTON')document.activeElement.blur();
  if(k>='1'&&k<='9'){takeBin(BINS[+k-1]);e.preventDefault()}else if('qwe'.includes(k)&&k.length==1){takeGrill('qwe'.indexOf(k));e.preventDefault()}
  else if(k=='r'){takeFryer();e.preventDefault()}else if(k==' '||k=='enter'){serve();e.preventDefault()}else if(k=='backspace'){rush.plate=[];rsay('Tossed it.');drawRush();e.preventDefault()}});
function endRush(auto){const r=rush;if(!r)return;const lvl=r.lvl,mv=moodVal();
  if(auto){const p=Math.min(.92,.55+cookSkill()*.035+mv/500),n=Math.max(0,Math.round((r.len-r.t)/r.every));const g=Math.round(n*p);r.good+=g;r.missed+=n-g;r.tips+=g*(4+lvl*2)}
  const total=r.good+r.missed+r.bad,acc=total?r.good/total:0,d=Math.round((acc-.6)*30)+(r.good>=8?2:0)+(day.prepped?1:0);
  S.money+=r.tips;bumpPerf(d);addCookSkill(.4+r.good*.08);S.need.energy=clamp(S.need.energy-12);S.need.fun=clamp(S.need.fun+acc*15);
  day.rush={good:r.good,missed:r.missed,acc,tips:r.tips,d,auto};day.rushDone=1;rush=null;
  popin.className='desk small';
  popin.innerHTML=`<div class="wbar"><b>Rush is over</b><span>${fmtTime(S.min)}</span></div><div class="summary"><h3>${acc>=.85?'Kitchen legend!':acc>=.6?'Solid service.':'Rough rush.'}</h3><table>
    <tr><td>Orders served</td><td>${day.rush.good}${auto?' (autopilot)':''}</td></tr><tr><td>Customers who gave up</td><td>${day.rush.missed}</td></tr><tr><td>Tips</td><td>$${day.rush.tips}</td></tr><tr><td>Performance</td><td>${d>=0?'+':''}${d}</td></tr></table>
    <p class="sub">Grab the staff meal and help with the dishes before you head home.</p><button class="btn primary" id="rok">Back to the kitchen</button></div>`;
  $('rok').onclick=()=>{pop.hidden=true;mode='play';S.min+=90;applyDecay(70)};$('rok').focus()}
