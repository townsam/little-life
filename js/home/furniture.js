// Home, garage and yard furniture: drawing, menus and the garden.
/* ---------- furniture ---------- */
function drawBed(o){const X=o.x*T,Y=o.y*T,u=using(o),v=UP('bed')?'bed_plum':null;
  if(turned(o)){drawPropAt(u?'home_bed_tucked':'home_bed',o,v);if(u){const hx=o.face=='left'?X+o.w*T-23:X+7;drawSprite('leo_head_closed',hx,Y+6,null,o.face=='left');HEAD=[hx+8,Y+7]}return}
  if(u){drawSprite('home_bed_tucked',X,Y,v);drawSprite('leo_head_closed',X+8,Y+6);HEAD=[X+16,Y+7]}
  else drawSprite('home_bed',X,Y,v)}
function drawDesk(o){const X=o.x*T,Y=o.y*T,u=using(o);
  if(turned(o)){drawPropAt('home_desk',o);return}
  drawSprite('home_desk',X,Y-12);
  if(u){P(X+17,Y-8,11,7,'#14243a');P(X+17,Y-4,11,3,'#3f9e4f');P(X+18+((now*6|0)%8),Y-6,2,2,'#ffd23f');P(X+25,Y-7,2,3,'#e04a3a')}
  if(UP('pc')){P(X+16,Y,13,1,['#e85a8a','#5fb7f0','#7be08a'][(now*2|0)%3])}}
function drawWardrobe(o){const X=o.x*T,Y=o.y*T;
  if(using(o))drawSprite('home_wardrobe_open',X-2,Y-16);
  else drawSprite('home_wardrobe',X,Y-16)}
function drawShower(o){const X=o.x*T,Y=o.y*T,u=using(o),[c1,c2]=UP('shower')?['rgba(150,215,230,.82)','rgba(110,180,200,.88)']:['#d67e96','#b85c77'];
  drawPropAt('home_shower',o);
  if(u){drawSprite('leo_shower',X+8,Y+1);HEAD=[X+16,Y+2];
    for(let i=0;i<7;i++)P(X+6+i*3.4,Y-3+((now*70+i*13)%22),1,2,'#7fc8f0');
    P(X+1,Y+16,30,14,c1);for(let i=X+4;i<X+31;i+=4)P(i,Y+16,1,14,c2)}}
function drawSink(o){const X=o.x*T,Y=o.y*T;
  drawSprite('home_sink',X,Y-8);
  if(using(o))P(X+7,Y+2,2,4,'#7fc8f0')}
function drawToilet(o){drawSprite('home_toilet',o.x*T,o.y*T-4)}
function drawShelf(o){drawSprite('home_bookshelf',o.x*T,o.y*T-16)}
function drawTV(o){const X=o.x*T,Y=o.y*T,on=guy.pose&&guy.pose.tv;
  drawSprite('home_tv_console',X,Y-12);
  if(on){const sx=X+5,sy=Y-9,sw=22,sh=11;
    P(sx,sy,sw,sh,'#6fc3f0');P(sx,sy+sh-3,sw,3,'#4fb85c');
    P(sx+((now*7|0)%(sw-2)),sy+sh-5,2,2,'#ffd23f');P(sx+sw-4,sy+1,3,3,'#fff6c0');
    if((now*3|0)%5==0)P(sx,sy,sw,sh,'rgba(255,255,255,.15)');
    if(UP('tv'))P(X+4,Y-10,24,1,'rgba(120,210,255,.5)')}}
function drawPlant(o){const X=o.x*T,Y=o.y*T,u=using(o),v=scene.startsWith('mall')?'plant_stone':scene=='office'?'plant_charcoal':null;
  drawSprite('potted_houseplant',X,Y-8,v);
  if(u)P(X+6+((now*10|0)%4),Y+4+((now*14|0)%4),1,2,'#7fc8f0')}
function drawCouch(o){const X=o.x*T,Y=o.y*T,u=using(o),v=UP('couch')?'couch_leather':null,c=artCanvas('home_couch',v);
  if(turned(o)){drawPropAt('home_couch',o,v);return}
  if(!u||!c){drawSprite('home_couch',X,Y-6,v);return}
  G.drawImage(c,0,0,48,11,X,Y-6,48,11);
  if(u.sit){drawGuy(X+24,Y+10,'up','sitUp',0);if(u.read)P(X+19,Y-7,10,3,'#4f86c9')}
  if(u.nap)lying(X+6,Y-1);
  G.drawImage(c,0,11,48,11,X,Y+5,48,11)}
function drawGuitar(o){const X=o.x*T,Y=o.y*T;
  if(!using(o))drawPropAt('home_guitar_stand',o);
  else{P(X+3,Y+13,10,2,'rgba(34,24,44,.18)');P(X+4,Y+10,2,4,'#2e3240');P(X+10,Y+10,2,4,'#2e3240');P(X+7,Y+9,2,4,'#484e5e')}}
function drawStove(o){const X=o.x*T,Y=o.y*T,u=using(o),ck=u&&u.cook;
  drawSprite('home_stove',X,Y-8,UP('stove')?'stove_pro':null);
  if(ck){P(X+4,Y+7,8,4,'rgba(240,138,58,.85)');P(X+3,Y-2+((now*12|0)%2),4,1,'#ff7b2e');P(X+2,Y-5,7,3,'#4a4a4a');P(X+9,Y-4,4,1,'#4a4a4a');P(X+3,Y-5,5,1,'#e8b04a')}}
function drawCounter(o){const X=o.x*T,Y=o.y*T,u=using(o);
  drawSprite('home_counter',X,Y-8);
  if(u&&u.chop){P(X+7,Y-5,9,5,'#b5793f');P(X+8,Y-4,2,2,'#e04a3a');P(X+12,Y-3,2,2,'#6fbf4a');P(X+10+((now*10|0)%2)*2,Y-6,1,3,'#e8eef2')}}
function drawFridge(o){const X=o.x*T,Y=o.y*T,u=using(o),sm=UP('fridge')&&scene=='home',v=sm?'fridge_steel':null;
  if(u&&u.open)drawSprite('home_fridge_open',X-6,Y-16,v);
  else{drawSprite('home_fridge',X,Y-16,v);if(sm){P(X+6,Y-9,5,4,'#1d3040');P(X+7,Y-8,3,1,'#7be08a')}}}
function drawTable(o){const X=o.x*T,Y=o.y*T,u=using(o),v=scene.startsWith('mall')?'table_marble':null;
  if(turned(o)){drawPropAt('cafe_dining_table',o,v);return}
  drawSprite('cafe_dining_table',X,Y,v);
  P(X+22,Y+2,6,4,'#e8e2d4');P(X+23,Y+1,2,2,'#e04a3a');P(X+25,Y+1,2,2,'#e8b04a');
  if(u&&u.eat){P(X+3,Y+2,10,5,'#fff');P(X+5,Y+3,6,3,'#e8a040');P(X+6,Y+3,2,1,'#6fbf4a');P(X+14,Y+2,1,5,'#cfcfcf')}}
function drawTrash(o){drawSprite('home_trash',o.x*T,o.y*T)}
/* garage + yard */
function drawCar(o){if(drive.phase=='right'){drawCarH(drive.hx,drive.hy);return}if(mode!='play'&&drive.phase!='down')return;const X=o.x*T,Y=o.y*T+(drive.phase=='down'?drive.dy:0),u=using(o);
  drawSprite('home_car',X,Y,UP('car')?null:'car_blue');
  if(UP('car')){P(X+13,Y+13,2,13,'rgba(255,250,240,.85)');P(X+17,Y+13,2,13,'rgba(255,250,240,.85)');P(X+13,Y+34,2,7,'rgba(255,250,240,.85)');P(X+17,Y+34,2,7,'rgba(255,250,240,.85)')}
  if(S.shine<40){P(X+6,Y+38,3,2,'#8a6a4a');P(X+21,Y+20,2,3,'#8a6a4a');P(X+12,Y+6,3,2,'#8a6a4a');P(X+25,Y+40,2,2,'#8a6a4a')}
  else if(S.shine>80&&(now*2|0)%3==0){P(X+23,Y+6,1,3,'#fff');P(X+22,Y+7,3,1,'#fff')}
  if(u&&u.music){head(X+16,Y+19,'down',true)}}
function drawBench(o){const X=o.x*T,Y=o.y*T;
  drawSprite('garage_workbench',X,Y-12);
  if(using(o))P(X+14+((now*8|0)%2)*3,Y-2,2,3,'#c5ccd6')}
function drawGShelf(o){drawSprite('garage_shelf',o.x*T,o.y*T-12)}
function drawPlot(o){const X=o.x*T,Y=o.y*T,p=S.plots[o.i],dk=p.w>0;
  P(X+1,Y+15,14,1,'rgba(28,18,16,.24)');
  P(X+1,Y+1,14,14,'#472a1c');P(X+2,Y+2,12,12,'#a86d3b');
  P(X+2,Y+2,12,1,'#e8b878');P(X+2,Y+13,12,1,'#7a4a24');
  P(X+2,Y+2,1,1,'#7a4a24');P(X+13,Y+2,1,1,'#7a4a24');P(X+2,Y+13,1,1,'#5c351a');P(X+13,Y+13,1,1,'#5c351a');
  const s1=dk?'#4a2d1b':'#7d5334',s2=dk?'#382012':'#613e24',s3=dk?'#5e3b25':'#966642';
  P(X+3,Y+3,10,10,s1);P(X+3,Y+6,10,1,s2);P(X+3,Y+10,10,1,s2);P(X+4,Y+4,2,1,s3);P(X+9,Y+8,2,1,s3);
  if(p.s<0)return;
  for(const cx of [5,10])for(const cy of [5,9]){const x=X+cx,y=Y+cy;
    if(p.s==0){P(x,y,1,1,'#f2e2b8');P(x+1,y+1,1,1,'#d4b47c')}
    else if(p.s==1){P(x,y,1,2,'#468247');P(x-1,y-1,2,1,'#8bc76b');P(x+1,y-1,1,1,'#6ba854')}
    else if(p.s==2){P(x-1,y-1,3,3,'#274a2c');P(x-1,y-1,3,2,'#468247');P(x-1,y-2,2,1,'#8bc76b');P(x+1,y-1,1,1,'#6ba854')}
    else{P(x-2,y-2,5,4,'#274a2c');P(x-2,y-3,4,3,'#468247');P(x-1,y-3,3,2,'#6ba854');P(x-1,y-3,2,1,'#8bc76b');
      if(p.s>=4){P(x-2,y-1,2,2,'#d8433a');P(x-2,y-1,1,1,'#ff8a75');P(x+1,y-1,2,2,'#b83028');P(x+1,y-1,1,1,'#f06a5c')}}}}
function drawGrill(o){const X=o.x*T,Y=o.y*T,u=using(o);
  if(u&&u.grill){const c=artCanvas('yard_grill');
    if(c){G.drawImage(c,0,2,16,8,X,Y-10,16,8);G.drawImage(c,0,10,16,14,X,Y+2,16,14)}
    P(X+3,Y,10,3,'#2e3240');P(X+4,Y+1,8,1,'#929db0');P(X+4,Y+2,8,1,(now*10|0)%2?'#ff7b2e':'#ffb84a');
    P(X+4,Y,3,2,'#9c4324');P(X+5,Y,1,1,'#d47348');P(X+9,Y,3,2,'#9c4324');P(X+10,Y,1,1,'#d47348');
    P(X+6+((now*3|0)%3),Y-4-((now*4|0)%3),2,1,'rgba(255,255,255,.55)');
  }else drawSprite('yard_grill',X,Y-8)}
function drawPicnic(o){const X=o.x*T,Y=o.y*T,u=using(o);
  if(turned(o)){drawPropAt('yard_picnic',o);return}
  drawSprite('yard_picnic',X,Y-3);
  if(u&&u.eat){P(X+4,Y+3,10,5,'#fff');P(X+6,Y+4,6,3,'#b0522c');P(X+7,Y+4,2,1,'#6fbf4a')}}
function drawTree(o){drawSprite('yard_tree',o.x*T-8,o.y*T-23)}
function drawBush(o){drawSprite('yard_bush',o.x*T,o.y*T)}
function drawHammock(o){const X=o.x*T,Y=o.y*T,u=using(o),sw=u?Math.round(Math.sin(now*2)):0;
  P(X-4,Y+6,5,1,'#c4a778');P(X+31,Y+6,5,1,'#c4a778');
  drawSprite('yard_hammock',X,Y+sw);
  if(u)lying(X-1,Y+3+sw)}
function drawMailbox(o){const X=o.x*T,Y=o.y*T;drawSprite('yard_mailbox',X,Y-8);
  if(S.mail){P(X+11,Y-6,1,6,'#d8433a');P(X+12,Y-6,3,2,'#e85a4a');P(X+12,Y-6,2,1,'#ff8c78')}}
function drawLamp(o){drawSprite('street_lamp',o.x*T,o.y*T-16,dark()>.05?'lamp_lit':null)}
function drawPuddle(o){const X=o.x*T,Y=o.y*T;P(X+2,Y+5,12,7,'#e6d64a');P(X+4,Y+4,8,9,'#e6d64a');P(X+5,Y+6,3,2,'#fff6a8')}

const HOME_OBJS=[
 {id:'bed',n:'Bed',x:1,y:1,w:2,h:3,st:[3,3],draw:drawBed,menu:()=>[['Sleep',acts.sleep],['Take a nap',acts.nap]]},
 {id:'desk',n:'Computer',x:3,y:1,w:2,h:1,st:[4,2],tall:1,draw:drawDesk,menu:()=>[pw(['Play video games',acts.pc]),...(guitarSkill()>=1?[pw(['Write a song',acts.writeSong])]:[]),...jobOffers(),...(S.job?[['Quit job ('+career()[S.job.lvl].t+')',()=>{S.job=null;toast(`${S.name} quit his job.`);return null}]]:[]),pw(hasFriend()?['Video chat with a friend',acts.vchat]:['Browse social media',acts.social]),['Invite a friend over',acts.invite],...(S.bills&&S.bills.length?[pw([`Pay bills online ($${billTotal()})`,acts.paybillsOnline,S.money<billTotal()])]:[])]},
 {id:'wardrobe',n:'Wardrobe',x:5,y:1,w:2,h:1,st:[5,2],tall:1,draw:drawWardrobe,menu:()=>OUT.map((f,i)=>[(i==S.outfit?'Wearing: ':'Change into ')+f.n,()=>acts.dress(i),i==S.outfit])},
 {id:'shower',n:'Shower',x:1,y:7,w:2,h:2,st:[3,8],face:'right',draw:drawShower,menu:()=>[['Take a shower',acts.shower]]},
 {id:'sink',n:'Sink',x:4,y:7,w:1,h:1,st:[4,8],tall:1,draw:drawSink,menu:()=>[['Wash hands',acts.wash]]},
 {id:'toilet',n:'Toilet',x:6,y:7,w:1,h:1,st:[6,8],draw:drawToilet,menu:()=>[['Use the toilet',acts.toilet]]},
 {id:'shelf',n:'Bookshelf',x:8,y:1,w:1,h:1,st:[8,2],tall:1,draw:drawShelf,menu:()=>[['Read a book',acts.read]]},
 {id:'tv',n:'TV',x:10,y:1,w:2,h:1,st:[11,5],tall:1,draw:drawTV,menu:()=>[pw(['Watch TV',acts.tv])]},
 {id:'plant',n:'Plant',x:13,y:1,w:1,h:1,st:[13,2],draw:drawPlant,menu:o=>[['Water the plant',()=>acts.water(o)]]},
 {id:'couch',n:'Couch',x:10,y:4,w:3,h:1,st:[11,3],draw:drawCouch,menu:()=>[pw(['Watch TV',acts.tv]),['Read a book',acts.read],['Nap on the couch',acts.couchNap]]},
 {id:'plant2',n:'Plant',x:8,y:10,w:1,h:1,st:[9,10],face:'left',draw:drawPlant,menu:o=>[['Water the plant',()=>acts.water(o)]]},
 {id:'guitar',n:'Guitar',x:13,y:10,w:1,h:1,st:[12,10],face:'left',draw:drawGuitar,menu:()=>[['Play guitar',acts.guitar]]},
 {id:'stove',n:'Stove',x:15,y:1,w:1,h:1,st:[15,2],tall:1,draw:drawStove,menu:()=>[pw(buy('Cook a meal',10,acts.meal))]},
 {id:'counter',n:'Counter',x:16,y:1,w:2,h:1,st:[16,2],tall:1,draw:drawCounter,menu:()=>[pw(buy('Cook a meal',10,acts.meal))]},
 {id:'fridge',n:'Fridge',x:18,y:1,w:1,h:1,st:[18,2],tall:1,draw:drawFridge,menu:()=>[S.snacks>0?[`Grab a snack (${S.snacks} left)`,acts.snack]:buy('Grab a snack',3,acts.snack),pw(S.pantry>0?[`Cook a meal (groceries for ${S.pantry})`,acts.meal]:buy('Cook a meal (order groceries)',10,acts.meal)),['Eat leftovers ('+S.left+')',acts.leftovers,!S.left],[S.lunch?'Lunch is packed for work':'Pack a lunch for work (uses a leftover)',acts.pack,!!S.lunch||!S.left]]},
 {id:'table',n:'Table',x:16,y:6,w:2,h:1,st:[16,7],draw:drawTable,menu:()=>[['Eat leftovers ('+S.left+')',acts.leftovers,!S.left],['Sit and relax',acts.sit]]},
 {id:'trash',n:'Trash',x:18,y:10,w:1,h:1,st:[18,9],draw:drawTrash},
 {id:'car',n:'Car',x:22,y:3,w:2,h:3,st:[21,4],draw:drawCar,menu:()=>[...carWorkItems(),mapItem(),['Wash the car',acts.washCar],['Sit and listen to music',acts.carMusic]]},
 {id:'bench',n:'Workbench',x:24,y:1,w:2,h:1,st:[24,2],tall:1,draw:drawBench,menu:()=>[['Tinker on a project',acts.tinker]]},
 {id:'gshelf',n:'Shelf',x:20,y:1,w:1,h:1,tall:1,draw:drawGShelf},
 ...[[2,14],[3,14],[4,14],[2,16],[3,16],[4,16]].map(([x,y],i)=>({id:'plot'+i,i,n:'Garden',x,y,w:1,h:1,st:[x,y+1],draw:drawPlot,title:plotTitle,menu:plotMenu})),
 {id:'grill',n:'Grill',x:15,y:13,w:1,h:1,st:[15,14],draw:drawGrill,menu:()=>[buy('Grill a meal',12,acts.grill)]},
 {id:'picnic',n:'Picnic table',x:16,y:15,w:2,h:1,st:[16,16],draw:drawPicnic,menu:()=>[buy('Grill a meal',12,acts.grill),['Sit and enjoy the yard',acts.yardSit]]},
 {id:'tree1',n:'Tree',x:7,y:18,w:1,h:1,draw:drawTree},
 {id:'tree2',n:'Tree',x:10,y:18,w:1,h:1,draw:drawTree},
 {id:'hammock',n:'Hammock',x:8,y:18,w:2,h:1,st:[8,19],draw:drawHammock,menu:()=>[['Relax in the hammock',acts.hammock]]},
 {id:'tree3',n:'Tree',x:1,y:12,w:1,h:1,draw:drawTree},
 {id:'tree4',n:'Tree',x:29,y:4,w:1,h:1,draw:drawTree},
 {id:'tree5',n:'Tree',x:28,y:13,w:1,h:1,draw:drawTree},
 {id:'bush1',n:'Bush',x:6,y:12,w:1,h:1,draw:drawBush},
 {id:'bush2',n:'Bush',x:14,y:12,w:1,h:1,draw:drawBush},
 {id:'bush3',n:'Bush',x:18,y:12,w:1,h:1,draw:drawBush},
 {id:'mailbox',n:'Mailbox',x:20,y:19,w:1,h:1,st:[19,19],draw:drawMailbox,menu:()=>[[S.mail?'Check the mail (new!)':'Check the mail',acts.mail],...billItem()]},
 {id:'lamp1',n:'Lamp',x:5,y:19,w:1,h:1,draw:drawLamp,lamp:1},
 {id:'lamp2',n:'Lamp',x:27,y:19,w:1,h:1,draw:drawLamp,lamp:1}
];
let objs=HOME_OBJS;
const PLOTSTAGE=['seeds planted','sprouting','growing','almost ready','ready to harvest'];
function plotTitle(o){const p=S.plots[o.i];return 'Garden · '+(p.s<0?'empty':PLOTSTAGE[p.s]+(p.s<4&&p.w<=0?' · thirsty':''))}
const thirsty=()=>objs.filter(o=>o.id.startsWith('plot')&&S.plots[o.i].s>=0&&S.plots[o.i].s<4&&S.plots[o.i].w<60);
function plotMenu(o){const p=S.plots[o.i],it=[];
  if(p.s<0)it.push(buy('Plant veggies',4,()=>acts.plant(o)));else if(p.s>=4)it.push(['Harvest',()=>acts.harvest(o)]);else it.push(['Water this plot',()=>acts.waterSome([o])]);
  const t=thirsty();if(t.length>1||(t.length==1&&t[0]!==o))it.push(['Water the whole garden ('+t.length+')',()=>acts.waterSome(t)]);
  const empty=objs.filter(q=>q.id.startsWith('plot')&&S.plots[q.i].s<0);if(empty.length>1)it.push(buy('Plant every empty plot',4*empty.length,()=>acts.plantAll(empty)));
  return it}
function addPuddle(x,y){HOME_OBJS.push({id:'puddle',n:'Puddle',x,y,w:1,h:1,st:[x,y],flat:1,noblock:1,draw:drawPuddle,menu:o=>[['Mop it up',()=>acts.mop(o)]]})}
function removePuddle(o){const i=HOME_OBJS.indexOf(o);if(i>=0)HOME_OBJS.splice(i,1);S.puddles=S.puddles.filter(p=>p[0]!=o.x||p[1]!=o.y)}
S.puddles.forEach(p=>addPuddle(p[0],p[1]));
function rebuild(){BLK=MAP.map(()=>Array(WW).fill(false));for(const o of objs)if(!o.noblock)for(let j=0;j<o.h;j++)for(let i=0;i<o.w;i++)BLK[o.y+j][o.x+i]=true}
rebuild();
