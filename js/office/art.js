// Office furniture sprites.
/* ---- office drawing ---- */
// Side-view car sprite, recoloured from a body colour (and optional darker shade) into its 5-step paint ramp.
const CAR_RAMPS={};
function carRamp(c,cd){const k=c+'|'+cd;return CAR_RAMPS[k]||(CAR_RAMPS[k]={a:shade(c,.34),b:shade(c,.14),c,d:cd&&cd!=c?cd:shade(c,-.3),e:shade(c,-.62)})}
// Leo's own car (no colour given) matches the home car sprite: blue, or the upgraded red.
function drawCarH(X,Y,c,cd){drawSprite('car_side',X,Y,c?carRamp(c,cd):UP('car')?null:'car_blue')}
function drawMyCar(o){if(drive.phase&&/^(arrive|leave)/.test(drive.phase)){drawCarH(drive.hx,drive.hy);return}drawCarH(o.x*T,o.y*T)}
function drawParked(o){drawCarH(o.x*T,o.y*T,o.c,o.cd)}
function counter(X,Y,w){P(X,Y-6,w,22,'#c9965c');P(X,Y-6,w,8,'#ece5d6');P(X,Y+2,w,1,'#bdb3a0');P(X+2,Y+5,w-4,9,'#b78248')}
function drawCoffee(o){if(turned(o))return drawPropAt('office_coffee_station',o);const X=o.x*T,Y=o.y*T,u=using(o);drawSprite('office_coffee_station',X,Y-16);P(X+11,Y-10,1,1,u?'#e04a3a':'#7be08a');if(u){P(X+6,Y-5,4,4,'#fff');P(X+6,Y-5,4,1,'#6b3e1e');P(X+7,Y-8-((now*4|0)%2),1,2,'rgba(255,255,255,.6)')}}
function drawMicro(o){if(turned(o))return drawPropAt('office_microwave_station',o);const X=o.x*T,Y=o.y*T,u=using(o);drawSprite('office_microwave_station',X,Y-16);if(u&&u.heat){P(X+17,Y-6,8,6,'#ffd27a');P(X+19,Y-4,4,2,'#e8a050')}}
function drawVending(o){if(turned(o))return drawPropAt('office_vending',o);drawSprite('office_vending',o.x*T,o.y*T-16)}
function drawBTable(o){drawTable(o);const X=o.x*T,Y=o.y*T;if(day&&day.cakeOut&&!day.cakeGone){P(X+11,Y+1,10,7,'#fff');P(X+11,Y+4,10,1,'#e85a8a');P(X+13,Y-1,1,2,'#ffd23f');P(X+16,Y-1,1,2,'#ffd23f');P(X+19,Y-1,1,2,'#ffd23f')}}
function drawBCouch(o){drawPropAt('office_couch',o)}
function drawCooler(o){if(turned(o))return drawPropAt('office_water_cooler',o);drawSprite('office_water_cooler',o.x*T,o.y*T-12)}
function drawCube(o){const X=o.x*T,Y=o.y*T,who=o.owner,mine=who=='leo',sat=mine?(guy.pose&&guy.pose.o===o):npcs.some(n=>n.id==who&&n.present&&n.state=='seat'),oy=Y-6;
  drawSprite('office_cubicle',X,oy);
  if(!sat)drawSprite('office_chair',X+18,oy+26,mine&&S.deco.chair?'chair_plum':null);
  if(who){drawSprite('office_monitor',X+18,oy+5);P(X+19,oy+6,10,5,sat?((now*2|0)%2?'#5fb7f0':'#6fc3f0'):'#1d3040');P(X+8,oy+14,7,5,'#fff');P(X+9,oy+15,5,1,'#ccc');P(X+9,oy+17,4,1,'#ccc')}
  if(mine){if(S.deco.plant){P(X+34,oy+12,5,4,'#b5562f');P(X+33,oy+7,7,6,'#4fa94a');P(X+34,oy+7,3,2,'#6fc35f')}if(S.deco.poster){P(X+33,oy+1,9,5,'#e85a8a');P(X+35,oy+2,5,1,'#fff');P(X+35,oy+4,3,1,'#fff')}if(S.deco.mug)P(X+30,oy+16,4,4,'#ffd23f');
    if(day){const n=day.tasks.filter(k=>k.digital&&k.arrived&&!k.done&&!k.printed).length;if(n&&!(guy.pose&&guy.pose.o===o)){const b=Math.round(Math.sin(now*4)*2);P(X+19,Y-15+b,10,7,'#fff');P(X+19,Y-15+b,10,1,'#c9bfa9');P(X+20,Y-14+b,4,2,'#c9bfa9');P(X+24,Y-14+b,4,2,'#c9bfa9');P(X+27,Y-17+b,4,4,'#e04a3a')}}}}
function drawPingpong(o){if(turned(o))return drawPropAt('office_pingpong',o);const X=o.x*T,Y=o.y*T,on=(guy.pose&&guy.pose.o===o)||npcs.some(n=>n.id=='gus'&&n.state=='errand'&&n.errand=='pingpong');drawSprite('office_pingpong',X,Y);
  if(on){const bx=X+8+(Math.sin(now*5)+1)/2*32,by=Y+11-Math.abs(Math.sin(now*10))*5;P(bx,by,2,2,'#fff')}else{P(X+5,Y+10,4,4,'#c0392b');P(X+6,Y+14,2,2,'#6b4226');P(X+39,Y+10,4,4,'#c0392b');P(X+40,Y+14,2,2,'#6b4226')}}
function drawArcade(o){const X=o.x*T,Y=o.y*T,u=using(o);drawSprite('home_arcade',X,Y-16);
  if(u){P(X+4,Y-8,8,5,['#e04a3a','#2f86c9','#5fae6a'][(now*3|0)%3]);P(X+5+((now*8|0)%5),Y-7+((now*5|0)%3),2,2,'#fff6cc')}}
function drawConfTable(o){const X=o.x*T,Y=o.y*T;drawSprite('office_conference',X,Y);
  if(day&&day.pizzaOut&&!day.pizzaGone){P(X+44,Y+11,16,11,'#e8d9b0');P(X+46,Y+12,12,8,'#e8b04a');P(X+48,Y+14,2,2,'#c0392b');P(X+53,Y+16,2,2,'#c0392b');P(X+64,Y+11,14,11,'#e8d9b0');P(X+64,Y+11,14,2,'#d4c294')}}
function drawBossDesk(o){const X=o.x*T,Y=o.y*T;if(turned(o)){drawPropAt('office_boss_desk',o);return}drawSprite('office_boss_desk',X,Y-8);if(day&&day.reportIn){P(X+4,Y+1,11,4,'#fff');P(X+5,Y+2,7,1,'#bbb');P(X+5,Y+3,5,1,'#bbb')}}
function drawCopier(o){if(turned(o))return drawPropAt('office_copier',o);const X=o.x*T,Y=o.y*T,w=day&&day.printout;drawSprite('office_copier',X,Y-10);P(X+27,Y-5,1,1,w?((now*3|0)%2?'#7be08a':'#2f5f3a'):'#7be08a');if(w){P(X+1,Y,6,4,'#fff');P(X+2,Y+1,4,1,'#bbb');P(X+2,Y+2,3,1,'#bbb')}}
function drawSupplies(o){if(turned(o))return drawPropAt('office_supply_shelf',o);drawSprite('office_supply_shelf',o.x*T,o.y*T-10)}
function drawStall(o){drawToilet(o);const X=o.x*T,Y=o.y*T;P(X-1,Y-6,2,20,'#9fb3bf');P(X+15,Y-6,2,20,'#9fb3bf');P(X-1,Y-6,2,1,'#c3d3db');P(X+15,Y-6,2,1,'#c3d3db')}
function drawOSink(o){if(turned(o))return drawPropAt('office_sinks',o);drawSprite('office_sinks',o.x*T,o.y*T-12)}
function drawReception(o){if(turned(o))return drawPropAt('office_reception',o);drawSprite('office_reception',o.x*T,o.y*T-14)}
function drawTimeclock(o){if(turned(o))return drawPropAt('office_timeclock',o);const X=o.x*T,Y=o.y*T;drawSprite('office_timeclock',X,Y-8);P(X+3,Y-3,5,2,day&&day.punched?'#7be08a':'#2f9e6a')}
const truckOpen=()=>S.min>=11.5*60&&S.min<13.5*60;
function drawTruck(o){const X=o.x*T,Y=o.y*T,op=truckOpen();drawSprite('office_food_truck',X,Y-8);
  if(op){P(X+15,Y+11,21,8,'#3a2a20');P(X+15,Y+11,21,1,'#2b1d16');P(X+23,Y+13,6,6,'#d9a57a');P(X+23,Y+12,6,2,'#fff');P(X+24,Y+15,1,1,'#3a2a20');P(X+27,Y+15,1,1,'#3a2a20')}}