// Home, garage and yard furniture: drawing, menus and the garden.
/* ---------- furniture ---------- */
function drawBed(o){const X=o.x*T,Y=o.y*T,u=using(o),[b1,b2,b3,b4]=UP('bed')?['#8a2f5f','#b5577a','#74264f','#a3407a']:['#3f7fbf','#6aa3dc','#376fa8','#4a8ccc'];
  P(X+1,Y+1,30,46,'#5e3520');P(X+1,Y,30,7,'#8a5434');P(X+3,Y+1,26,2,'#a8683f');
  P(X+3,Y+7,26,38,'#f3efe4');P(X+6,Y+9,20,8,'#fff');P(X+6,Y+16,20,1,'#d9d2c1');
  if(u)head(X+16,Y+9,'down',true);
  const by=u?Y+15:Y+20;P(X+3,by,26,Y+45-by,b1);P(X+3,by,26,3,b2);
  for(let i=by+7;i<Y+44;i+=6)P(X+3,i,26,1,b3);
  if(u){P(X+9,by+4,14,12,b4);P(X+9,by+4,14,1,b2)}}
function drawDesk(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+1,Y+3,30,12,'#7d4f31');P(X+1,Y+3,30,3,'#a26a44');P(X+2,Y+14,2,2,'#5e3520');P(X+28,Y+14,2,2,'#5e3520');
  P(X+17,Y-7,14,10,'#26262e');P(X+18,Y-6,12,7,u?'#14243a':'#1d3040');
  if(u){P(X+18,Y-2,12,3,'#3f9e4f');P(X+19+((now*6|0)%9),Y-4,2,2,'#ffd23f');P(X+26,Y-5,2,3,'#e04a3a')}
  P(X+23,Y+3,2,1,'#26262e');P(X+17,Y+7,12,2,'#d8d8d8');P(X+8,Y+7,2,2,'#d8d8d8');P(X+3,Y+5,3,4,'#e8b04a');if(UP('pc')){P(X+3,Y-6,7,12,'#26262e');P(X+4,Y-5,5,1,['#e04a3a','#5fae6a','#2f86c9'][(now*3|0)%3]);P(X+17,Y+3,14,1,['#e85a8a','#5fb7f0','#7be08a'][(now*2|0)%3])}}
function drawWardrobe(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+1,Y-12,30,28,'#6e4128');P(X+1,Y-12,30,3,'#8a5434');P(X+1,Y+14,30,2,'#4e2d1b');
  if(u){P(X+3,Y-8,26,21,'#2e1c12');P(X+3,Y-8,26,1,'#9a9a9a');OUT.forEach((f,i)=>{P(X+5+i*6,Y-7,5,13,f.s);P(X+5+i*6,Y+3,5,3,f.p)});P(X-3,Y-8,5,21,'#83502f');P(X+30,Y-8,5,21,'#83502f')}
  else{P(X+3,Y-8,12,21,'#83502f');P(X+17,Y-8,12,21,'#83502f');P(X+4,Y-7,10,1,'#9a6038');P(X+18,Y-7,10,1,'#9a6038');P(X+13,Y,1,3,'#e0c070');P(X+18,Y,1,3,'#e0c070')}}
function drawShower(o){const X=o.x*T,Y=o.y*T,u=using(o),[c1,c2]=UP('shower')?['rgba(150,215,230,.85)','rgba(110,180,200,.9)']:['#e896be','#d27aa5'];
  P(X+1,Y-8,30,38,'#cfe3ea');for(let i=X+4;i<X+31;i+=5)P(i,Y-8,1,38,'#b7d0da');
  P(X+3,Y+1,26,26,'#eef7fa');P(X+15,Y+12,2,2,'#9aa6ad');P(X+15,Y-8,3,4,'#9aa6ad');P(X+1,Y+28,30,1,'#8a8a8a');
  if(u){const cx=X+16;P(cx-4,Y+10,8,8,SKIN);P(cx-5,Y+11,1,5,SKIN);P(cx+4,Y+11,1,5,SKIN);head(cx,Y+3,'down',true);
    for(let i=0;i<7;i++)P(X+6+i*3.4,Y-3+((now*70+i*13)%22),1,2,'#7fc8f0');
    P(X+1,Y+15,30,14,c1);for(let i=X+4;i<X+31;i+=4)P(i,Y+15,1,14,c2)}
  else{P(X+1,Y+15,6,14,c1);P(X+3,Y+15,1,14,c2);P(X+5,Y+15,1,14,c2)}}
function drawSink(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+4,Y-9,8,6,'#d8c8b0');P(X+5,Y-8,6,4,'#bfe3f0');P(X+5,Y-8,2,1,'#fff');
  P(X+2,Y-1,12,8,'#eef4f7');P(X+4,Y,8,5,'#a9d3e6');P(X+7,Y-3,2,2,'#9a9a9a');if(u)P(X+8,Y-1,1,4,'#7fc8f0')}
function drawToilet(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+3,Y-3,10,5,'#f6f6f6');P(X+3,Y+1,10,1,'#cccccc');P(X+4,Y+2,8,10,'#ffffff');P(X+5,Y+3,6,7,u?'#ffffff':'#bfe0ee');P(X+4,Y+11,8,1,'#d8d8d8')}
function drawShelf(o){const X=o.x*T,Y=o.y*T,C=['#c94f4f','#4f86c9','#e8b04a','#5fae6a','#9b6fc9'];
  P(X+1,Y-11,14,27,'#5e3a22');P(X+2,Y-10,12,25,'#3d2416');
  for(let r=0;r<3;r++){const sy=Y-9+r*8;for(let i=0;i<5;i++)P(X+3+i*2+(i>2?1:0),sy+(i+r)%2,2,7-(i+r)%2,C[(i+r*2)%5]);P(X+2,sy+7,12,1,'#5e3a22')}}
function drawTV(o){const X=o.x*T,Y=o.y*T,on=guy.pose&&guy.pose.tv;
  P(X+2,Y+4,28,11,'#5a3b2a');P(X+2,Y+4,28,2,'#73503a');P(X+5,Y+8,9,5,'#4a2f20');P(X+18,Y+8,9,5,'#4a2f20');
  const big=UP('tv'),sx=big?X+3:X+7,sy=big?Y-8:Y-6,sw=big?26:18,sh=big?11:9;P(big?X+1:X+5,big?Y-10:Y-8,big?30:22,big?15:13,'#1f1f25');
  if(on){P(sx,sy,sw,sh,'#6fc3f0');P(sx,sy+sh-3,sw,3,'#4fb85c');P(sx+((now*7|0)%(sw-2)),sy+sh-5,2,2,'#ffd23f');P(sx+sw-4,sy+1,3,3,'#fff6c0');if((now*3|0)%5==0)P(sx,sy,sw,sh,'rgba(255,255,255,.15)')}
  else{P(sx,sy,sw,sh,'#2c3644');P(sx+1,sy+1,4,1,'#45546a')}
  P(X+23,Y+3,2,1,'#e04a3a')}
function drawPlant(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+5,Y+9,6,6,'#b5562f');P(X+4,Y+8,8,2,'#cf6a42');P(X+3,Y,4,8,'#3f9e4f');P(X+8,Y-3,4,11,'#4fb85c');P(X+6,Y+2,3,6,'#2f7d3e');P(X+11,Y+1,3,6,'#3f9e4f');P(X+9,Y-3,1,3,'#7ad27f');
  if(u)P(X+6+((now*10|0)%4),Y+4+((now*14|0)%4),1,2,'#7fc8f0')}
function drawCouch(o){const X=o.x*T,Y=o.y*T,u=using(o),[c,cd,cl]=UP('couch')?['#7a4a2e','#5e3520','#9a6a43']:['#d9663f','#b24f2e','#ef8a5e'];
  P(X+1,Y-1,46,11,c);P(X+4,Y,40,2,cl);P(X+16,Y,1,9,cd);P(X+31,Y,1,9,cd);
  P(X,Y-3,5,15,cd);P(X+43,Y-3,5,15,cd);P(X,Y-3,5,1,cl);P(X+43,Y-3,5,1,cl);
  if(u&&u.sit){drawGuy(X+24,Y+8,'up','sitUp',0);if(u.read)P(X+19,Y-7,10,3,'#4f86c9')}
  if(u&&u.nap)lying(X+6,Y);
  P(X+1,Y+9,46,6,cd);P(X+1,Y+9,46,1,cl);P(X+3,Y+15,2,1,'#3a2416');P(X+43,Y+15,2,1,'#3a2416')}
function drawGuitar(o){const X=o.x*T,Y=o.y*T;
  P(X+6,Y+12,4,2,'#333');P(X+7,Y+4,2,9,'#444');
  if(!using(o)){P(X+4,Y+4,8,9,'#c47a2c');P(X+5,Y+5,6,7,'#d98f3e');P(X+7,Y+7,2,2,'#3a1f0d');P(X+7,Y-6,2,10,'#6b3e1e');P(X+6,Y-8,4,3,'#4a2a14')}}
function drawStove(o){const X=o.x*T,Y=o.y*T,u=using(o),ck=u&&u.cook;
  const pro=UP('stove');P(X+1,Y-6,14,22,pro?'#4a4f55':'#e6e6e6');P(X+1,Y-6,14,9,pro?'#2b2f33':'#c9c9c9');
  P(X+3,Y-4,4,2,'#333');P(X+9,Y-4,4,2,'#333');P(X+3,Y-1,4,2,'#333');P(X+9,Y-1,4,2,'#333');
  for(let i=0;i<4;i++)P(X+3+i*3,Y+4,1,1,'#555');
  P(X+3,Y+6,10,8,'#3a3a3a');P(X+4,Y+8,8,4,ck?'#f08a3a':'#5a4a3a');
  if(ck){P(X+3,Y-2+((now*12|0)%2),4,1,'#ff7b2e');P(X+2,Y-5,7,3,'#4a4a4a');P(X+9,Y-4,4,1,'#4a4a4a');P(X+3,Y-5,5,1,'#e8b04a')}}
function drawCounter(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X,Y-6,32,22,'#c9965c');P(X+2,Y+4,13,10,'#b78248');P(X+17,Y+4,13,10,'#b78248');P(X+13,Y+6,1,3,'#e0c070');P(X+18,Y+6,1,3,'#e0c070');
  P(X,Y-6,32,9,'#ece5d6');P(X,Y+3,32,1,'#bdb3a0');P(X+19,Y-5,10,6,'#9fb3bf');P(X+20,Y-4,8,4,'#7f97a5');P(X+23,Y-8,2,3,'#999');
  if(u&&u.chop){P(X+3,Y-5,10,6,'#b5793f');P(X+5,Y-4,2,2,'#e04a3a');P(X+9,Y-3,2,2,'#6fbf4a');P(X+7+((now*10|0)%2)*2,Y-6,1,3,'#dcdcdc')}
  else P(X+4,Y-4,4,3,'#e8b04a')}
function drawFridge(o){const X=o.x*T,Y=o.y*T,u=using(o);
  if(u&&u.open){P(X+1,Y-14,14,30,'#eaf6ff');P(X+2,Y-6,12,1,'#bcd3e0');P(X+2,Y+3,12,1,'#bcd3e0');
    P(X+3,Y-11,3,4,'#f3f3f3');P(X+8,Y-10,4,3,'#e04a3a');P(X+3,Y-3,4,5,'#6fbf4a');P(X+9,Y-2,3,4,'#e8b04a');
    if(S.left)P(X+3,Y+5,9,3,'#c8a26a');P(X-5,Y-14,6,30,'#e2e2e2');P(X-4,Y-13,1,28,'#f4f4f4')}
  else{const sm=UP('fridge')&&scene=='home';P(X+1,Y-14,14,30,sm?'#c9d3da':'#f4f4f4');if(sm){P(X+6,Y-12,6,5,'#1d3040');P(X+7,Y-11,4,1,'#7be08a')}P(X+13,Y-14,2,30,'#d4d4d4');P(X+1,Y-3,14,1,'#bbbbbb');P(X+3,Y-11,1,6,'#9a9a9a');P(X+3,Y,1,7,'#9a9a9a');P(X+8,Y-9,2,2,'#e04a3a');P(X+9,Y+2,2,2,'#ffd23f')}}
function drawTable(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+3,Y+11,2,4,'#6b4226');P(X+27,Y+11,2,4,'#6b4226');P(X+1,Y+1,30,11,'#a8703f');P(X+1,Y+10,30,2,'#8a5a32');P(X+1,Y+1,30,1,'#c48a55');
  P(X+22,Y+3,6,4,'#e8e2d4');P(X+23,Y+2,2,2,'#e04a3a');P(X+25,Y+2,2,2,'#e8b04a');
  if(u&&u.eat){P(X+3,Y+3,10,5,'#fff');P(X+5,Y+4,6,3,'#e8a040');P(X+6,Y+4,2,1,'#6fbf4a');P(X+14,Y+3,1,5,'#cfcfcf')}}
function drawTrash(o){const X=o.x*T,Y=o.y*T;P(X+4,Y+3,8,11,'#6f7a80');P(X+3,Y+2,10,2,'#8a969c');P(X+6,Y+5,1,8,'#5e676c');P(X+9,Y+5,1,8,'#5e676c')}
/* garage + yard */
function drawCar(o){if(drive.phase=='right'){drawCarH(drive.hx,drive.hy);return}if(mode!='play'&&drive.phase!='down')return;const X=o.x*T,Y=o.y*T+(drive.phase=='down'?drive.dy:0),u=using(o),[c,cd,cl]=carCols();
  P(X+2,Y+44,28,4,'rgba(0,0,0,.25)');
  P(X+1,Y+8,3,8,'#222');P(X+28,Y+8,3,8,'#222');P(X+1,Y+33,3,8,'#222');P(X+28,Y+33,3,8,'#222');
  P(X+3,Y+2,26,44,c);P(X+3,Y+2,26,2,cl);P(X+3,Y+44,26,2,cd);P(X+4,Y+4,2,40,cl);if(UP('car')){P(X+13,Y+2,2,44,'#2b2b2b');P(X+17,Y+2,2,44,'#2b2b2b')}
  P(X+6,Y+9,20,5,'#8cc6e8');P(X+7,Y+14,18,16,cd);P(X+8,Y+15,16,14,c);P(X+6,Y+30,20,7,'#9fd3f0');P(X+8,Y+31,5,1,'#e8f6ff');
  P(X+1,Y+29,2,3,cd);P(X+29,Y+29,2,3,cd);
  P(X+5,Y+42,5,2,'#fff7c0');P(X+22,Y+42,5,2,'#fff7c0');P(X+5,Y+3,5,2,'#ff7a6a');P(X+22,Y+3,5,2,'#ff7a6a');P(X+12,Y+43,8,2,'#bbb');
  if(S.shine<40){P(X+6,Y+38,3,2,'#8a6a4a');P(X+21,Y+20,2,3,'#8a6a4a');P(X+12,Y+6,3,2,'#8a6a4a');P(X+25,Y+40,2,2,'#8a6a4a')}
  else if(S.shine>80&&(now*2|0)%3==0){P(X+24,Y+6,1,3,'#fff');P(X+23,Y+7,3,1,'#fff')}
  if(u&&u.music){head(X+11,Y+17,'down',true)}}
function drawBench(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+2,Y-10,28,8,'#c9a26b');P(X+5,Y-9,2,6,'#888');P(X+10,Y-8,5,2,'#c0392b');P(X+18,Y-9,1,6,'#555');P(X+22,Y-8,4,4,'#888');P(X+27,Y-9,1,5,'#2f86c9');
  P(X+1,Y+1,30,14,'#8a5a32');P(X+1,Y+1,30,4,'#a8703f');P(X+2,Y+14,2,2,'#5e3520');P(X+28,Y+14,2,2,'#5e3520');P(X+3,Y,4,3,'#555');
  if(u){P(X+11,Y+1,10,3,'#d9a86a');P(X+14+((now*8|0)%2)*3,Y-2,2,3,'#777')}else P(X+20,Y+2,6,2,'#d9a86a')}
function drawGShelf(o){const X=o.x*T,Y=o.y*T,C=['#e04a3a','#2f86c9','#ffd23f','#5fae6a'];
  P(X+1,Y-10,14,26,'#7a8088');P(X+2,Y-9,12,24,'#5b6068');
  for(let r=0;r<3;r++){const sy=Y-8+r*8;P(X+3,sy+2,4,5,C[r]);P(X+8,sy+3,4,4,C[(r+2)%4]);P(X+2,sy+7,12,1,'#7a8088')}}
function drawPlot(o){const X=o.x*T,Y=o.y*T,p=S.plots[o.i],dk=p.w>0;
  P(X+1,Y+2,14,13,'#8a6a40');P(X+2,Y+3,12,11,dk?'#4f2f1a':'#7a5233');P(X+2,Y+6,12,1,dk?'#3f2414':'#6a4529');P(X+2,Y+10,12,1,dk?'#3f2414':'#6a4529');
  if(p.s<0)return;
  for(const cx of [4,10])for(const cy of [4,9]){const x=X+cx,y=Y+cy;
    if(p.s==0)P(x,y+1,1,1,'#e8d9a0');
    else if(p.s==1)P(x,y,1,2,'#7ad27f');
    else if(p.s==2){P(x-1,y-1,3,3,'#5fbf5a');P(x,y+1,1,1,'#3f8f3f')}
    else{P(x-2,y-2,5,4,'#3f8f3f');P(x-1,y-3,3,2,'#4fa94a');if(p.s>=4){P(x-2,y-1,2,2,'#e04a3a');P(x+1,y,2,2,'#e04a3a')}}}}
function drawGrill(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+3,Y+13,10,2,'rgba(0,0,0,.2)');P(X+4,Y+9,1,6,'#333');P(X+11,Y+9,1,6,'#333');P(X+7,Y+10,2,5,'#333');
  P(X+2,Y+2,12,9,'#2b2b2b');P(X+3,Y+3,10,2,'#444');
  if(u&&u.grill){P(X+3,Y+1,10,3,'#555');P(X+4,Y+1,3,2,'#b0522c');P(X+9,Y+1,3,2,'#b0522c');P(X+4,Y+4,8,1,(now*10|0)%2?'#ff7b2e':'#ffb84a');P(X+3,Y-7,10,8,'#2b2b2b')}
  else{P(X+3,Y-1,10,3,'#2b2b2b');P(X+7,Y-2,2,1,'#888')}}
function drawPicnic(o){const X=o.x*T,Y=o.y*T,u=using(o);
  P(X+1,Y-3,30,3,'#8a5a32');P(X+2,Y+11,2,3,'#6b4226');P(X+28,Y+11,2,3,'#6b4226');
  P(X+1,Y+1,30,10,'#b07a4a');for(let i=Y+4;i<Y+11;i+=3)P(X+1,i,30,1,'#9a6a3e');P(X+1,Y+1,30,1,'#c8925e');
  P(X+20,Y+3,7,4,'#e04a3a');P(X+21,Y+3,5,1,'#fff');
  if(u&&u.eat){P(X+3,Y+3,10,5,'#fff');P(X+5,Y+4,6,3,'#b0522c');P(X+6,Y+4,2,1,'#6fbf4a')}
  if(!(u&&u.eat))P(X+1,Y+13,30,3,'#8a5a32')}
function drawTree(o){const X=o.x*T,Y=o.y*T;
  P(X-5,Y+12,26,5,'rgba(0,0,0,.18)');P(X+6,Y+4,4,11,'#6b4226');P(X+7,Y+4,1,11,'#86552f');
  P(X-6,Y-14,28,18,'#3f8f3f');P(X-3,Y-19,22,26,'#3f8f3f');P(X-1,Y-21,18,3,'#4fa94a');P(X+1,Y-17,9,7,'#5dbb52');P(X-6,Y+1,28,3,'#327532');P(X+12,Y-10,6,5,'#4fa94a')}
function drawBush(o){const X=o.x*T,Y=o.y*T;P(X+1,Y+13,14,3,'rgba(0,0,0,.15)');P(X+1,Y+3,14,11,'#3f8f3f');P(X+3,Y+1,10,4,'#4fa94a');P(X+4,Y+3,4,3,'#5dbb52');P(X+5,Y+7,2,2,'#e85a8a');P(X+10,Y+5,2,2,'#e85a8a')}
function drawHammock(o){const X=o.x*T,Y=o.y*T,u=using(o),sw=u?Math.round(Math.sin(now*2)):0;
  P(X-4,Y+6,6,1,'#c9bfa9');P(X+30,Y+6,6,1,'#c9bfa9');
  P(X+1,Y+3+sw,30,9,'#e2683c');P(X+1,Y+5+sw,30,1,'#ffd23f');P(X+1,Y+9+sw,30,1,'#2f86c9');P(X+1,Y+12+sw,30,1,'rgba(0,0,0,.2)');
  if(u)lying(X-1,Y+3+sw)}
function drawMailbox(o){const X=o.x*T,Y=o.y*T;P(X+7,Y+6,2,9,'#6b4226');P(X+3,Y,10,7,'#2f86c9');P(X+3,Y,10,2,'#4f9ee0');P(X+4,Y+3,3,3,'#1d5e94');P(X+12,Y-3,1,6,S.mail?'#e04a3a':'#888');if(S.mail)P(X+12,Y-3,3,2,'#e04a3a')}
function drawLamp(o){const X=o.x*T,Y=o.y*T,on=dark()>.05;P(X+5,Y+13,6,3,'rgba(0,0,0,.2)');P(X+7,Y-14,2,28,'#3a3a44');P(X+4,Y-17,8,3,'#3a3a44');P(X+5,Y-14,6,2,on?'#fff2a8':'#d8d8c8');P(X+6,Y+12,4,3,'#3a3a44')}
function drawPuddle(o){const X=o.x*T,Y=o.y*T;P(X+2,Y+5,12,7,'#e6d64a');P(X+4,Y+4,8,9,'#e6d64a');P(X+5,Y+6,3,2,'#fff6a8')}

const HOME_OBJS=[
 {id:'bed',n:'Bed',x:1,y:1,w:2,h:3,st:[3,3],draw:drawBed,menu:()=>[['Sleep',acts.sleep],['Take a nap',acts.nap]]},
 {id:'desk',n:'Computer',x:3,y:1,w:2,h:1,st:[4,2],tall:1,draw:drawDesk,menu:()=>[pw(['Play video games',acts.pc]),...(guitarSkill()>=1?[pw(['Write a song',acts.writeSong])]:[]),...jobOffers(),...(S.job?[['Quit job ('+career()[S.job.lvl].t+')',()=>{S.job=null;toast(`${S.name} quit his job.`);return null}]]:[]),pw(hasFriend()?['Video chat with a friend',acts.vchat]:['Browse social media',acts.social]),['Invite a friend over',acts.invite],...(S.bills&&S.bills.length?[pw([`Pay bills online ($${billTotal()})`,acts.paybillsOnline,S.money<billTotal()])]:[])]},
 {id:'wardrobe',n:'Wardrobe',x:5,y:1,w:2,h:1,st:[5,2],tall:1,draw:drawWardrobe,menu:()=>OUT.map((f,i)=>[(i==S.outfit?'Wearing: ':'Change into ')+f.n,()=>acts.dress(i),i==S.outfit])},
 {id:'shower',n:'Shower',x:1,y:7,w:2,h:2,st:[3,8],draw:drawShower,menu:()=>[['Take a shower',acts.shower]]},
 {id:'sink',n:'Sink',x:4,y:7,w:1,h:1,st:[4,8],tall:1,draw:drawSink,menu:()=>[['Wash hands',acts.wash]]},
 {id:'toilet',n:'Toilet',x:6,y:7,w:1,h:1,st:[6,8],draw:drawToilet,menu:()=>[['Use the toilet',acts.toilet]]},
 {id:'shelf',n:'Bookshelf',x:8,y:1,w:1,h:1,st:[8,2],tall:1,draw:drawShelf,menu:()=>[['Read a book',acts.read]]},
 {id:'tv',n:'TV',x:10,y:1,w:2,h:1,st:[11,5],tall:1,draw:drawTV,menu:()=>[pw(['Watch TV',acts.tv])]},
 {id:'plant',n:'Plant',x:13,y:1,w:1,h:1,st:[13,2],draw:drawPlant,menu:o=>[['Water the plant',()=>acts.water(o)]]},
 {id:'couch',n:'Couch',x:10,y:4,w:3,h:1,st:[11,3],draw:drawCouch,menu:()=>[pw(['Watch TV',acts.tv]),['Read a book',acts.read],['Nap on the couch',acts.couchNap]]},
 {id:'plant2',n:'Plant',x:8,y:10,w:1,h:1,st:[9,10],face:'left',draw:drawPlant,menu:o=>[['Water the plant',()=>acts.water(o)]]},
 {id:'guitar',n:'Guitar',x:13,y:10,w:1,h:1,st:[12,10],draw:drawGuitar,menu:()=>[['Play guitar',acts.guitar]]},
 {id:'stove',n:'Stove',x:15,y:1,w:1,h:1,st:[15,2],tall:1,draw:drawStove,menu:()=>[pw(buy('Cook a meal',10,acts.meal))]},
 {id:'counter',n:'Counter',x:16,y:1,w:2,h:1,st:[16,2],tall:1,draw:drawCounter,menu:()=>[pw(buy('Cook a meal',10,acts.meal))]},
 {id:'fridge',n:'Fridge',x:18,y:1,w:1,h:1,st:[18,2],tall:1,draw:drawFridge,menu:()=>[S.snacks>0?[`Grab a snack (${S.snacks} left)`,acts.snack]:buy('Grab a snack',3,acts.snack),pw(S.pantry>0?[`Cook a meal (groceries for ${S.pantry})`,acts.meal]:buy('Cook a meal (order groceries)',10,acts.meal)),['Eat leftovers ('+S.left+')',acts.leftovers,!S.left],[S.lunch?'Lunch is packed for work':'Pack a lunch for work (uses a leftover)',acts.pack,!!S.lunch||!S.left]]},
 {id:'table',n:'Table',x:16,y:6,w:2,h:1,st:[16,7],draw:drawTable,menu:()=>[['Eat leftovers ('+S.left+')',acts.leftovers,!S.left],['Sit and relax',acts.sit]]},
 {id:'trash',n:'Trash',x:18,y:10,w:1,h:1,st:[18,9],draw:drawTrash},
 {id:'car',n:'Car',x:22,y:3,w:2,h:3,st:[21,4],draw:drawCar,menu:()=>[...carWorkItems(),mapItem(),['Wash the car',acts.wash],['Sit and listen to music',acts.carMusic]]},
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
