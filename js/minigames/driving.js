// Commute driving mini-game.
/* ---- driving mini-game ---- */
const LANES=[120,160,200];
function startDG(dir){mode='dgame';dg={dir,t:0,len:24,lane:1,x:160,obs:[],crash:0,cups:0,inv:0,spawn:1,speed:110,msg:'',msgT:0,done:0}}
function steer(e){if(!dg)return;const r=cv.getBoundingClientRect();if(e.clientX-r.left<r.width/2)dg.lane=Math.max(0,dg.lane-1);else dg.lane=Math.min(2,dg.lane+1)}
function updateDG(dt){const g=dg;if(g.done){g.done-=dt;if(g.done<=0){const late=g.crash*5;if(!g.crash)S.need.fun=clamp(S.need.fun+8);S.need.energy=clamp(S.need.energy+g.cups*5);
      toast(g.crash?`${g.crash} fender-bender${g.crash>1?'s':''}: ${late} minutes late.`:'Smooth drive!');dg=null;g.dir=='to'?arriveAt(late):finishHome(late)}return}
  g.t+=dt;g.x+=(LANES[g.lane]-g.x)*Math.min(1,dt*12*wxGrip());g.speed=110+g.t*5;g.inv=Math.max(0,g.inv-dt);g.msgT-=dt;g.spawn-=dt;
  if(g.spawn<=0&&g.t<g.len-2){g.spawn=.5+Math.random()*.55;const r=Math.random();g.obs.push({lane:Math.random()*3|0,y:-34,k:r<.14?'cup':r<.32?'cone':'car',v:r<.32?0:20+Math.random()*30,c:pick(['#2f86c9','#5fae6a','#f2c14e','#9b6fc9','#ececec','#e85a8a'])})}
  for(const o of g.obs){o.y+=(g.speed-o.v)*dt;if(o.hit)continue;const ox=LANES[o.lane],w=o.k=='car'?16:8,h=o.k=='car'?28:8;
    if(Math.abs(ox-g.x)<(w+16)/2-2&&Math.abs((o.y+h/2)-158)<(h+28)/2-2){o.hit=1;if(o.k=='cup'){sfx('coin');g.cups++;g.msg='Coffee!';g.msgT=.8}else if(!g.inv){sfx('bonk');g.crash++;g.inv=1.2;g.msg='Bonk!';g.msgT=.8;S.need.fun=clamp(S.need.fun-3)}}}
  g.obs=g.obs.filter(o=>o.y<220);if(g.t>=g.len)g.done=1.2}
function carV(x,y,c,up=true){P(x-8,y,16,28,c);P(x-6,y+(up?5:15),12,6,'#9fd3f0');P(x-6,y+(up?17:5),12,4,'#8cc6e8');P(x-9,y+4,2,6,'#222');P(x+7,y+4,2,6,'#222');P(x-9,y+19,2,6,'#222');P(x+7,y+19,2,6,'#222');P(x-6,y+(up?0:26),3,2,up?'#fff7c0':'#ff7a6a');P(x+3,y+(up?0:26),3,2,up?'#fff7c0':'#ff7a6a')}
function drawDG(){const g=dg;G=X0;X0.setTransform(1,0,0,1,0,0);const off=(g.t*g.speed)%32;
  P(0,0,320,192,'#6fb24a');for(let i=-1;i<8;i++){const y=i*32+off;P(20,y,40,24,['#d9663f','#2f86c9','#c8a26a'][(i+20)%3]);P(260,y+8,40,24,['#5fae6a','#9b6fc9','#e85a8a'][(i+21)%3]);P(76,y+10,8,8,'#3f8f3f');P(236,y+20,8,8,'#3f8f3f')}
  P(92,0,4,192,'#cfcac1');P(224,0,4,192,'#cfcac1');P(96,0,128,192,'#4b4b55');P(98,0,2,192,'#fff');P(220,0,2,192,'#fff');
  for(let i=-1;i<7;i++){const y=i*32+off;P(139,y,2,16,'#e8c547');P(179,y,2,16,'#e8c547')}
  for(const o of g.obs){const x=LANES[o.lane];if(o.hit&&o.k=='cup')continue;if(o.k=='car')carV(x,o.y,o.c);else if(o.k=='cone'){P(x-4,o.y+5,8,3,'#ff7b2e');P(x-3,o.y+2,6,3,'#ff9b4e');P(x-1,o.y,2,2,'#fff')}else{P(x-3,o.y,6,8,'#fff');P(x-3,o.y,6,2,'#6b3e1e');P(x+3,o.y+3,2,3,'#fff')}}
  if(!(g.inv&&(g.t*10|0)%2))carV(g.x,144,carCols()[0]);wxDriveOverlay();
  P(10,8,300,6,'#1a0d20');P(11,9,298*Math.min(1,g.t/g.len),4,'#ffd23f');
  X0.font='8px "Press Start 2P", monospace';X0.fillStyle='#fff';X0.textAlign='left';X0.fillText(`Bonks: ${g.crash}  Coffee: ${g.cups}`,10,28);
  X0.textAlign='center';if(g.t<3)X0.fillText('Left/Right or tap a side to steer',160,52);if(g.msgT>0)X0.fillText(g.msg,160,96);if(g.done)X0.fillText(g.dir=='to'?(tripTo=='work'?'Made it to work!':'Made it!'):'Home sweet home!',160,96);X0.textAlign='left'}
