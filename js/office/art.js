// Office furniture sprites.
/* ---- office drawing ---- */
function drawCarH(X,Y,c=carCols()[0],cd=carCols()[1]){
  P(X+2,Y+29,44,4,'rgba(0,0,0,.25)');P(X+8,Y+1,8,3,'#222');P(X+32,Y+1,8,3,'#222');P(X+8,Y+28,8,3,'#222');P(X+32,Y+28,8,3,'#222');
  P(X+2,Y+3,44,26,c);P(X+2,Y+3,44,2,'rgba(255,255,255,.25)');P(X+9,Y+7,4,18,'#8cc6e8');P(X+14,Y+6,17,20,cd);P(X+15,Y+7,15,18,c);P(X+31,Y+6,7,20,'#9fd3f0');
  P(X+44,Y+5,2,5,'#fff7c0');P(X+44,Y+22,2,5,'#fff7c0');P(X+2,Y+5,2,5,'#ff7a6a');P(X+2,Y+22,2,5,'#ff7a6a')}
function drawMyCar(o){if(drive.phase&&/^(arrive|leave)/.test(drive.phase)){drawCarH(drive.hx,drive.hy);return}drawCarH(o.x*T,o.y*T)}
function drawParked(o){drawCarH(o.x*T,o.y*T,o.c,o.cd)}
function counter(X,Y,w){P(X,Y-6,w,22,'#c9965c');P(X,Y-6,w,8,'#ece5d6');P(X,Y+2,w,1,'#bdb3a0');P(X+2,Y+5,w-4,9,'#b78248')}
function drawCoffee(o){const X=o.x*T,Y=o.y*T,u=using(o);counter(X,Y,16);P(X+3,Y-16,10,12,'#2b2b2b');P(X+4,Y-15,8,3,'#555');P(X+5,Y-7,6,4,u?'#6b3e1e':'#9fb3bf');P(X+11,Y-12,1,1,u?'#e04a3a':'#6a2a2a')}
function drawMicro(o){const X=o.x*T,Y=o.y*T,u=using(o);counter(X,Y,32);P(X+14,Y-15,15,10,'#d8d8d8');P(X+16,Y-13,8,6,u&&u.heat?'#ffd27a':'#2c3440');P(X+26,Y-13,2,6,'#999');P(X+3,Y-5,8,3,'#e8b04a')}
function drawVending(o){const X=o.x*T,Y=o.y*T;P(X+1,Y-14,14,30,'#c0392b');P(X+1,Y-14,14,2,'#e8564a');P(X+3,Y-11,8,16,'#bfe3f0');
  const C=['#e8b04a','#2f86c9','#5fae6a','#e85a8a'];for(let r=0;r<4;r++)for(let c=0;c<2;c++)P(X+4+c*4,Y-10+r*4,3,2,C[(r+c)%4]);P(X+12,Y-10,2,8,'#ddd');P(X+3,Y+8,8,3,'#222')}
function drawBTable(o){drawTable(o);const X=o.x*T,Y=o.y*T;if(day&&day.cakeOut&&!day.cakeGone){P(X+11,Y+1,10,7,'#fff');P(X+11,Y+4,10,1,'#e85a8a');P(X+13,Y-1,1,2,'#ffd23f');P(X+16,Y-1,1,2,'#ffd23f');P(X+19,Y-1,1,2,'#ffd23f')}}
function drawBCouch(o){const X=o.x*T,Y=o.y*T;P(X,Y-2,32,6,'#3f7f9a');P(X+1,Y+3,30,9,'#4f9ab8');P(X+1,Y+3,30,1,'#6fb4d0');P(X,Y,3,12,'#3f7f9a');P(X+29,Y,3,12,'#3f7f9a');P(X+15,Y+4,1,7,'#3f7f9a');P(X+2,Y+12,2,2,'#2b2b2b');P(X+28,Y+12,2,2,'#2b2b2b')}
function drawCooler(o){const X=o.x*T,Y=o.y*T;P(X+3,Y+13,10,3,'rgba(0,0,0,.15)');P(X+4,Y+2,8,12,'#d8d8d8');P(X+4,Y-9,8,11,'#8fd0f5');P(X+5,Y-8,2,8,'#c8ecff');P(X+6,Y-10,4,2,'#2f86c9');P(X+7,Y+4,2,2,'#2f86c9');P(X+13,Y,2,6,'#fff')}
function drawCube(o){const X=o.x*T,Y=o.y*T,who=o.owner,mine=who=='leo',sat=mine?(guy.pose&&guy.pose.o===o):npcs.some(n=>n.id==who&&n.present&&n.state=='seat');
  P(X+1,Y+2,46,30,'rgba(0,0,0,.08)');
  if(!sat)P(X+19,Y+30,10,8,mine&&S.deco.chair?'#8a2f5f':'#3a3a44');
  P(X+3,Y+3,42,12,'#c8a26b');P(X+3,Y+3,42,2,'#ddb985');P(X+3,Y+14,42,2,'#9a7546');
  if(who){P(X+18,Y-3,12,9,'#26262e');P(X+19,Y-2,10,6,sat?((now*2|0)%2?'#5fb7f0':'#6fc3f0'):'#1d3040');P(X+23,Y+6,2,2,'#26262e');P(X+18,Y+9,12,2,'#e0e0e0');P(X+6,Y+6,7,5,'#fff');P(X+7,Y+7,5,1,'#ccc')}
  P(X,Y-6,48,6,'#7f8c99');P(X,Y-6,48,1,'#a9b4bd');P(X,Y-6,3,38,'#7f8c99');P(X+45,Y-6,3,38,'#7f8c99');P(X,Y-6,1,38,'#a9b4bd');
  if(who)P(X+45,Y+26,3,4,'#ffd23f');
  if(mine){if(S.deco.plant){P(X+5,Y-1,5,4,'#b5562f');P(X+4,Y-6,7,6,'#4fa94a')}if(S.deco.poster){P(X+32,Y-5,9,5,'#e85a8a');P(X+34,Y-4,5,1,'#fff')}if(S.deco.mug)P(X+35,Y+6,4,4,'#ffd23f');
    if(day){const n=day.tasks.filter(k=>k.digital&&k.arrived&&!k.done&&!k.printed).length;if(n&&!(guy.pose&&guy.pose.o===o)){const b=Math.round(Math.sin(now*4)*2);P(X+19,Y-15+b,10,7,'#fff');P(X+19,Y-15+b,10,1,'#c9bfa9');P(X+20,Y-14+b,4,2,'#c9bfa9');P(X+24,Y-14+b,4,2,'#c9bfa9');P(X+27,Y-17+b,4,4,'#e04a3a')}}}}
function drawPingpong(o){const X=o.x*T,Y=o.y*T,on=(guy.pose&&guy.pose.o===o)||npcs.some(n=>n.id=='gus'&&n.state=='errand'&&n.errand=='pingpong');
  P(X+4,Y+24,2,7,'#333');P(X+42,Y+24,2,7,'#333');P(X+2,Y+3,44,22,'#2f7d5e');P(X+2,Y+3,44,1,'#fff');P(X+2,Y+24,44,1,'#fff');P(X+2,Y+3,1,22,'#fff');P(X+45,Y+3,1,22,'#fff');P(X+2,Y+13,44,1,'rgba(255,255,255,.5)');P(X+23,Y+1,2,26,'#e8e8e8');
  if(on){const bx=X+5+(Math.sin(now*5)+1)/2*36,by=Y+11-Math.abs(Math.sin(now*10))*5;P(bx,by,2,2,'#fff')}else{P(X+7,Y+7,4,4,'#c0392b');P(X+37,Y+16,4,4,'#c0392b')}}
function drawArcade(o){const X=o.x*T,Y=o.y*T,u=using(o);P(X+2,Y-14,12,30,'#2b2b3a');P(X+2,Y-14,12,4,'#ffd23f');P(X+4,Y-9,8,7,u?['#e04a3a','#2f86c9','#5fae6a'][(now*3|0)%3]:'#1d2b4a');if(u)P(X+5+((now*8|0)%6),Y-6,2,2,'#fff');P(X+3,Y,10,3,'#444');P(X+5,Y+1,1,1,'#e04a3a');P(X+9,Y+1,1,1,'#2f86c9')}
function drawConfTable(o){const X=o.x*T,Y=o.y*T;P(X+2,Y+28,124,3,'rgba(0,0,0,.15)');P(X+2,Y+2,124,26,'#5e3520');P(X+3,Y+3,122,23,'#7d4f31');P(X+3,Y+3,122,2,'#9a6a43');
  for(const px of [16,40,72,100])P(X+px,Y+8,8,6,'#fff');P(X+56,Y+12,3,5,'#8fd0f5');P(X+86,Y+12,3,5,'#8fd0f5');
  if(day&&day.pizzaOut&&!day.pizzaGone){P(X+44,Y+6,16,14,'#e8d9b0');P(X+46,Y+8,12,10,'#e8b04a');P(X+48,Y+10,2,2,'#c0392b');P(X+53,Y+13,2,2,'#c0392b');P(X+64,Y+8,14,12,'#e8d9b0')}}
function drawBossDesk(o){const X=o.x*T,Y=o.y*T;P(X+1,Y+2,46,13,'#4e2d1b');P(X+1,Y+2,46,3,'#6e4128');P(X+30,Y-6,12,9,'#26262e');P(X+31,Y-5,10,6,'#2c3644');P(X+16,Y+9,14,3,'#e0c070');if(day&&day.reportIn)P(X+5,Y+3,9,7,'#fff');P(X+4,Y+3,4,4,'#c0392b')}
function drawCopier(o){const X=o.x*T,Y=o.y*T,w=day&&day.printout;P(X+2,Y-10,28,26,'#d8d8d8');P(X+2,Y-10,28,2,'#efefef');P(X+4,Y-9,22,5,'#9fb3bf');P(X+20,Y-2,8,5,'#333');P(X+22,Y-1,2,2,w&&(now*3|0)%2?'#7be08a':'#2f5f3a');P(X+4,Y+4,12,4,'#fff');if(w)P(X+5,Y+2,10,3,'#fff');P(X+2,Y+13,28,3,'#aaa')}
function drawSupplies(o){const X=o.x*T,Y=o.y*T;P(X+1,Y-10,30,26,'#7a8088');for(let r=0;r<3;r++){P(X+2,Y-9+r*8+7,28,1,'#5b6068');for(let i=0;i<4;i++)P(X+3+i*7,Y-8+r*8,6,6,['#fff','#e8d9b0','#bfe3f0','#fff'][(i+r)%4])}}
function drawStall(o){drawToilet(o);const X=o.x*T,Y=o.y*T;P(X-1,Y-6,2,20,'#9fb3bf');P(X+15,Y-6,2,20,'#9fb3bf');P(X-1,Y-6,2,1,'#c3d3db');P(X+15,Y-6,2,1,'#c3d3db')}
function drawOSink(o){const X=o.x*T,Y=o.y*T;P(X+2,Y-12,28,7,'#d8c8b0');P(X+3,Y-11,26,5,'#bfe3f0');P(X+1,Y-2,30,9,'#eef4f7');P(X+4,Y,8,5,'#a9d3e6');P(X+20,Y,8,5,'#a9d3e6');P(X+7,Y-3,2,2,'#999');P(X+23,Y-3,2,2,'#999')}
function drawReception(o){const X=o.x*T,Y=o.y*T;P(X,Y+2,48,13,'#2f9e6a');P(X,Y,48,4,'#e8e2d4');P(X+19,Y+6,3,3,'#fff');P(X+23,Y+6,3,3,'#fff');P(X+19,Y+10,3,3,'#fff');P(X+23,Y+10,3,3,'#a8e8c8');P(X+38,Y-2,4,3,'#e0c070');P(X+6,Y-6,10,7,'#26262e')}
function drawTimeclock(o){const X=o.x*T,Y=o.y*T;P(X+7,Y+4,2,10,'#555');P(X+3,Y-6,10,11,'#d8d8d8');P(X+5,Y-4,6,3,day&&day.punched?'#7be08a':'#2f9e6a');P(X+6,Y+1,4,1,'#333');P(X+13,Y-4,3,8,'#c9965c');P(X+14,Y-3,1,6,'#fff')}
const truckOpen=()=>S.min>=11.5*60&&S.min<13.5*60;
function drawTruck(o){const X=o.x*T,Y=o.y*T,op=truckOpen();P(X+2,Y+27,60,4,'rgba(0,0,0,.2)');P(X,Y+2,64,24,'#f2c14e');P(X,Y+2,64,3,'#ffd970');P(X+50,Y+6,14,18,'#e8b33a');P(X+56,Y+8,6,14,'#9fd3f0');
  P(X+10,Y+3,30,9,op?'#3a2a20':'#9a9a9a');if(op){P(X+20,Y+5,6,6,'#d9a57a');P(X+20,Y+3,6,3,'#fff')}
  P(X+8,Y-2,34,5,'#e04a3a');for(let i=0;i<34;i+=6)P(X+8+i,Y-2,3,5,'#fff');P(X+44,Y-6,10,8,'#2b2b2b');P(X+46,Y-4,6,1,'#ffd23f');P(X+46,Y-2,4,1,'#fff');P(X+8,Y+24,10,6,'#222');P(X+44,Y+24,10,6,'#222')}
