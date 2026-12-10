// Particles, sky/night, static background tiles and the main draw() pass.
/* ---------- particles, sky ---------- */
function puff(x,y){for(let i=0;i<12;i++)parts.push({k:'p',x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*16,vx:(Math.random()-.5)*20,vy:-Math.random()*14,l:.8})}
function spawn(){const p=guy.pose;if(!p)return;const [hx,hy]=HEAD;
  if((p.sleep||p.rest)&&Math.random()<.04)parts.push({k:'z',x:hx+3,y:hy-2,vx:6,vy:-8,l:2});
  if(p.guitar&&Math.random()<.06)parts.push({k:'n',x:hx+5,y:hy,vx:(Math.random()-.5)*16,vy:-12,l:1.6});
  if(p.cook&&Math.random()<.12)parts.push({k:'s',x:244+Math.random()*6,y:10,vx:0,vy:-10,l:1.2});
  const o=p.o;if(!o)return;const ox=o.x*T,oy=o.y*T;
  if(p.grill&&Math.random()<.15)parts.push({k:'g',x:ox+4+Math.random()*8,y:oy-8,vx:3,vy:-9,l:1.6});
  if((p.water||p.wash)&&Math.random()<.4)parts.push({k:'w',x:(p.wash?ox+2:ox+4)+Math.random()*8,y:(p.wash?oy+14:oy)+Math.random()*10,vx:p.wash?10:0,vy:14,l:.5});
  if(p.tinker&&Math.random()<.1)parts.push({k:'k',x:ox+16,y:oy,vx:(Math.random()-.5)*30,vy:-15,l:.4});
  if(p.music&&Math.random()<.06)parts.push({k:'n',x:ox+12,y:oy+12,vx:(Math.random()-.5)*16,vy:-12,l:1.6})}
function sky(){const h=hour();return h<5||h>=20.5?'#1c2456':h<7?'#f3a77e':h<18?'#8fd3ff':'#ef8466'}
function dark(){const h=hour(),m=scene=='club'||scene=='grocery'||scene.startsWith('mall')&&scene!='mall7'?.2:scene=='home'&&S.powerOff?.55:.38;return h>=7&&h<18?0:h>=18&&h<21?(h-18)/3*m:h>=21||h<5?m:(7-h)/2*m}

/* ---------- background ---------- */
// Floor tile sprites per map character: [base, alt, alt frequency (every Nth tile; -1 = alternate like quarter-turned carpet)].
const TILE_ART={s:['tile_sidewalk','tile_sidewalk_alt',4],k:['tile_asphalt','tile_asphalt_alt',5],R:['tile_asphalt','tile_asphalt_alt',5],d:['tile_driveway'],
  g:['tile_garage','tile_garage_alt',6],o:['tile_garage_door'],e:['tile_office_carpet','tile_office_carpet_alt',-1],m:['tile_conference_carpet'],x:['tile_boss_wood'],
  n:['tile_break_tile'],l:['tile_lobby_stone'],q:['tile_copier_floor'],r:['tile_restroom'],i:['tile_kitchen'],z:['tile_diner_checker'],v:['tile_grocery'],
  j:['tile_club_floor','tile_club_floor_alt',5],h:['tile_stage','tile_stage_alt',9],u:['tile_greenroom']};
const PAPER={f:'#8db4d4',b:'#a6dcd0',c:'#edb18c',t:'#f2da8a',g:'#a9b4bd',e:'#d7dde2',n:'#f0d9a8',m:'#c9b8d8',x:'#c8b088',l:'#ece6da',r:'#bfe3ea',q:'#d8d2c4'};
function drawBG(){G=BG;
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){const ch=MAP[y][x],X=x*T,Y=y*T,h=(x*31+y*17)%11;
    if(ch=='y'||ch=='p'||ch=='F'){const g0=(x+y)%3==0?'#6cb049':'#72b64e';P(X,Y,16,16,g0);
      P(X+(h*3)%12+1,Y+(h*5)%11+2,1,2,'#57963a');P(X+(h*3)%12+2,Y+(h*5)%11+3,1,1,'#57963a');
      P(X+(h*7)%12+2,Y+(h*11)%11+1,1,1,'#96d66e');P(X+(h*5+5)%13,Y+(h*3+7)%13,1,2,'#5b9c3d');
      if(h==0)P(X+7,Y+6,2,1,'#8fd06a');
      if(ch=='p'){P(X+3,Y+4,10,5,'rgba(34,24,44,.16)');P(X+3,Y+2,10,5,'#d9d0be');P(X+4,Y+2,8,1,'#efe7da');P(X+3,Y+6,10,1,'#b5aa97');
        P(X+4,Y+11,9,4,'rgba(34,24,44,.16)');P(X+4,Y+9,9,4,'#d9d0be');P(X+5,Y+9,7,1,'#efe7da');P(X+4,Y+12,9,1,'#b5aa97')}
      if(ch=='F'){const hz=MAP[y][x-1]=='F'||MAP[y][x+1]=='F';
        if(hz){P(X,Y+13,16,2,'rgba(34,24,44,.16)');P(X,Y+9,16,2,'#cfc4ae');P(X,Y+5,16,1,'#dfd5c2');
          for(const i of [1,5,9,13]){P(X+i,Y+2,2,12,'#f7f0e2');P(X+i,Y+2,1,1,'#fffdf7');P(X+i+1,Y+3,1,11,'#dfd5c2');P(X+i,Y+13,2,1,'#b8ad99')}}
        else{P(X+6,Y,5,16,'rgba(34,24,44,.12)');P(X+7,Y,2,16,'#cfc4ae');for(const i of [1,5,9,13]){P(X+5,Y+i,6,2,'#f7f0e2');P(X+5,Y+i+1,6,1,'#dfd5c2')}}}
      if(MAP[y-1]&&MAP[y-1][x]=='W')P(X,Y,16,3,'rgba(34,24,44,.22)');continue}
    const ta=TILE_ART[ch];
    if(ta&&ART_SPRITES[ta[0]]){const alt=ta[1]&&ART_SPRITES[ta[1]]&&(ta[2]<0?(x+y)%2==1:(x*7+y*13+((x*y)%5))%ta[2]==0);drawSprite(alt?ta[1]:ta[0],X,Y);
      if(ch=='R'){const top=!MAP[y-1]||MAP[y-1][x]!='R',two=MAP[y+1]&&MAP[y+1][x]=='R';if(top)P(X,Y,16,1,'#3e3e47');if(two&&x%2==0)P(X+3,Y+15,10,2,'#e8c547');else if(!two&&top&&x%2==0)P(X+3,Y+8,10,2,'#e8c547');continue}
      if(MAP[y-1]&&MAP[y-1][x]=='W')P(X,Y,16,3,'rgba(34,24,44,.16)');if(MAP[y][x-1]=='W')P(X,Y,2,16,'rgba(34,24,44,.10)');continue}
    if(ch=='g'){P(X,Y,16,16,'#a7a49d');P(X,Y,16,1,'#b5b1aa');P(X+(h*3)%14,Y+(h*7)%14,1,1,'#949089');P(X+(h*5)%14,Y+(h*2)%14,1,1,'#bbb7b0');if(x%2==0)P(X,Y,1,16,'#928f88');if(y%2==0)P(X,Y+15,16,1,'#97948d')}
    else if(ch=='o'){P(X,Y,16,16,'#8c8880');P(X,Y+2,16,1,'#6f6b64');P(X,Y+13,16,1,'#6f6b64')}
    else if(ch=='d'){P(X,Y,16,16,'#c2bdb4');P(X,Y,16,1,'#cfc9bf');P(X,Y+15,16,1,'#a8a299');if(x==23)P(X,Y,1,16,'#a8a299');P(X+(h*3)%14,Y+(h*7)%14,1,1,'#b0aaa0')}
    else if(ch=='s'){P(X,Y,16,16,'#cfcac1');P(X,Y,16,1,'#e0dbd2');P(X+15,Y,1,14,'#b3ada3');P(X,Y+13,16,3,'#a39d93')}
    else if(ch=='e'){P(X,Y,16,16,'#5f7f9a');if((x+y)%2==0)P(X+4,Y+4,1,1,'#56758f');P(X+11,Y+11,1,1,'#6a8aa4')}
    else if(ch=='n'){const C=['#ece6d6','#d9cfba'];for(let i=0;i<2;i++)for(let j=0;j<2;j++)P(X+i*8,Y+j*8,8,8,C[(x*2+i+y*2+j)%2])}
    else if(ch=='m'){P(X,Y,16,16,'#6f5a85');if((x+y)%2)P(X+7,Y+7,2,2,'#7d6893')}
    else if(ch=='x'){P(X,Y,16,16,'#8a5a3a');for(let i=0;i<4;i++){P(X,Y+i*4+3,16,1,'#734a2e');P(X+((x*5+y*3+i*7)%14)+1,Y+i*4,1,3,'#734a2e')}}
    else if(ch=='l'){P(X,Y,16,16,'#e6e1d8');P(X,Y,16,1,'#d6d0c5');P(X,Y,1,16,'#d6d0c5');P(X+(h*3)%12+2,Y+(h*5)%12+2,4,1,'#d9d3c9')}
    else if(ch=='r'){const C=['#e3f2f4','#c7e2e7'];for(let i=0;i<2;i++)for(let j=0;j<2;j++)P(X+i*8,Y+j*8,8,8,C[(x*2+i+y*2+j)%2])}
    else if(ch=='q'){P(X,Y,16,16,'#c9c2b5');P(X+(h*3)%14,Y+(h*7)%14,1,1,'#b5ad9f');P(X+(h*5)%14,Y+(h*2)%14,1,1,'#d8d2c6')}
    else if(ch=='M'){const a=(x+y)%2;P(X,Y,16,16,a?'#efe7da':'#e6dccb');P(X,Y,16,1,'#f7f1e6');if((x%4==0)&&(y%4==0)){P(X+6,Y+6,4,4,'#d4c4a8');P(X+7,Y+5,2,6,'#d4c4a8');P(X+5,Y+7,6,2,'#d4c4a8')}}
    else if(ch=='A'){P(X,Y,16,16,'#1a1424')}
    else if(ch=='D'){P(X,Y,16,16,'#b98a5a');for(let i=0;i<4;i++)P(X,Y+i*4+3,16,1,'#9c6f44');P(X+((x*7+y*3)%14)+1,Y+(y%4)*4,1,3,'#9c6f44')}
    else if(ch=='v'){const C=['#eef0ea','#dfe4dc'];for(let i=0;i<2;i++)for(let j=0;j<2;j++)P(X+i*8,Y+j*8,8,8,C[(x*2+i+y*2+j)%2])}
    else if(ch=='i'){const C=['#eeeae0','#d4d9dc'];for(let i=0;i<2;i++)for(let j=0;j<2;j++)P(X+i*8,Y+j*8,8,8,C[(x*2+i+y*2+j)%2])}
    else if(ch=='z'){const C=['#f4f0e6','#3fa88f'];for(let i=0;i<2;i++)for(let j=0;j<2;j++)P(X+i*8,Y+j*8,8,8,C[(x*2+i+y*2+j)%2])}
    else if(ch=='u'){P(X,Y,16,16,'#6b4a7a');if((x+y)%2)P(X+7,Y+7,2,2,'#7d5b8c')}
    else if(ch=='h'){P(X,Y,16,16,'#7a4a2e');for(let i=0;i<4;i++){P(X,Y+i*4+3,16,1,'#5e3520');P(X+((x*5+y*3+i*7)%14)+1,Y+i*4,1,3,'#5e3520')}}
    else if(ch=='j'){const C=['#2e2433','#3a2e40'];for(let i=0;i<2;i++)for(let j=0;j<2;j++)P(X+i*8,Y+j*8,8,8,C[(x*2+i+y*2+j)%2])}
    else if(ch=='k'){P(X,Y,16,16,'#55555f');P(X+(h*3)%14,Y+(h*7)%14,1,1,'#4a4a53')}
    else if(ch=='R'){const top=!MAP[y-1]||MAP[y-1][x]!='R',two=MAP[y+1]&&MAP[y+1][x]=='R';P(X,Y,16,16,'#4b4b55');if(top)P(X,Y,16,1,'#3e3e47');if(two&&x%2==0)P(X+3,Y+15,10,2,'#e8c547');else if(!two&&top&&x%2==0)P(X+3,Y+8,10,2,'#e8c547');continue}
    if(ch=='W'){const pp=PAPER[MAP[y+1]&&MAP[y+1][x]];P(X,Y,16,16,'#34263b');P(X,Y,16,1,'#533e5e');P(X,Y+1,16,1,'#42314c');
      if(pp){P(X,Y+5,16,1,'#f2eadc');P(X,Y+6,16,10,pp);for(let i=2;i<16;i+=4)P(X+i,Y+6,1,7,'rgba(255,250,240,.14)');for(let i=4;i<16;i+=4)P(X+i,Y+6,1,7,'rgba(34,24,44,.06)');P(X,Y+6,16,1,'rgba(34,24,44,.16)');P(X,Y+13,16,3,'#78492a');P(X,Y+13,16,1,'#a86d3b');P(X,Y+15,16,1,'#472a1c')}continue}
    if(ch=='f'){const p0=['#c79158','#be8850','#b68049'];for(let i=0;i<4;i++){P(X,Y+i*4,16,4,p0[(x+y+i)%3]);P(X,Y+i*4,16,1,'rgba(255,240,210,.14)');P(X,Y+i*4+3,16,1,'#966338');P(X+((x*5+y*3+i*7)%13)+1,Y+i*4,1,3,'#9e6a3c')}}
    else if(ch=='c'){P(X,Y,16,16,'#6764a3');for(let i=0;i<16;i+=4)for(let j=0;j<16;j+=4){P(X+i,Y+j,2,1,(i+j)%8==0?'#7471b0':'#5d5a96');P(X+i+2,Y+j+2,1,1,'#57548e')}}
    else if(ch=='b'||ch=='t'){const C=ch=='b'?['#eef6f7','#cde3ea']:['#f6eee0','#d97b5c'];
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){const k=(x*2+i+y*2+j)%2;P(X+i*8,Y+j*8,8,8,C[k]);P(X+i*8,Y+j*8,8,1,k?'rgba(255,255,255,.16)':'rgba(255,255,255,.35)');P(X+i*8+7,Y+j*8,1,8,'rgba(34,24,44,.08)')}}
    else if(ch=='.'){P(X,Y,16,16,'#b07b47');P(X,Y+1,16,1,'#c79158');P(X,Y+7,16,1,'#875830');P(X,Y+14,16,1,'#875830')}
    if(MAP[y-1]&&MAP[y-1][x]=='W')P(X,Y,16,3,'rgba(34,24,44,.16)');if(MAP[y][x-1]=='W')P(X,Y,2,16,'rgba(34,24,44,.10)')}
  if(MAP!==HOME_MAP){if(MAP===CLUB_MAP)clubDecor();else if(MAP===DINER_MAP)dinerDecor();else if(MAP===GROCERY_MAP)groceryDecor();else if(MAP.mall)mallDecor(MAP.mall);else officeDecor();G=X0;return}
  // Living room woven rug with fringe
  P(145,97,62,46,'rgba(34,24,44,.16)');P(146,98,60,44,'#e8c468');P(148,100,56,40,'#a84b6e');P(151,103,50,34,'#c46284');P(154,106,44,28,'#b35275');
  P(168,113,16,14,'#e8c468');P(170,115,12,10,'#a84b6e');P(173,118,6,4,'#fff0b3');
  for(let y=100;y<140;y+=3){P(144,y,2,2,'#efe6d5');P(206,y,2,2,'#efe6d5')}
  // Bedroom rug & bathmat
  P(65,65,30,14,'rgba(34,24,44,.14)');P(66,66,28,12,'#c29640');P(68,68,24,8,'#e8c468');P(70,70,20,4,'#f5dea0');
  P(49,149,15,10,'rgba(34,24,44,.12)');P(50,150,13,8,'#d47a9a');P(51,151,11,6,'#eda3bc');P(53,153,7,2,'#f7c8d8');
  // Desk chair & dining chairs (matching honey-oak Art Bible)
  P(66,34,12,11,'rgba(34,24,44,.16)');P(67,33,10,9,'#2e3240');P(68,34,8,6,'#484e5e');P(69,34,6,1,'#6c7385');P(67,41,10,3,'#1d1f2b');
  for(const cx of [256,272]){P(cx+2,114,12,10,'rgba(34,24,44,.14)');P(cx+3,112,10,9,'#78492a');P(cx+4,113,8,6,'#cf9455');P(cx+4,113,8,1,'#e8b878');P(cx+3,121,10,3,'#472a1c')}
  // Welcome mat & garage oil spot
  P(177,170,14,7,'rgba(34,24,44,.16)');P(178,169,12,7,'#78492a');P(179,170,10,5,'#b87d44');P(181,172,6,1,'#e8b878');
  P(358,100,14,8,'rgba(34,24,44,.22)');P(361,102,6,3,'rgba(34,24,44,.2)');
  // Yard flowerbeds & garden border
  for(const [fx,fy] of [[2,12],[3,12],[4,12],[9,12],[12,12],[13,12],[16,12],[17,12]])for(let i=0;i<3;i++){const px=fx*T+2+i*5,py=fy*T+4+(i%2)*5;P(px,py+2,2,2,'#438544');P(px,py,2,2,['#ffd23f','#e87a9c','#fbf6ec'][(fx+i)%3])}
  P(31,222,51,1,'#78492a');P(31,222,1,52,'#78492a');P(81,222,1,52,'#78492a');P(31,273,51,1,'#78492a');
  G=X0}
const HOME_WINS=[[2,0],[12,0],[22,0]];let WINS=HOME_WINS;
function drawWindow(tx,ty){const X=tx*T,Y=ty*T+7,s=wxSky(sky());P(X+2,Y,12,6,'#f4ead8');P(X+3,Y+1,10,4,s);P(X+8,Y+1,1,4,'#f4ead8');if(s=='#1c2456'){P(X+5,Y+2,1,1,'#fff');P(X+11,Y+1,1,1,'#fff')}else P(X+4,Y+1,2,1,'rgba(255,255,255,.6)')}
function bubble(x,y,k){P(x-1,y,13,11,'#1a0d20');P(x,y-1,11,13,'#1a0d20');P(x,y+1,11,9,'#fff');P(x+1,y,9,11,'#fff');P(x-2,y+13,2,2,'#fff');P(x-4,y+16,1,1,'#fff');icon(k,x+2,y+2,X0)}

function draw(){G=X0;const cx=Math.round(cam.x),cy=Math.round(cam.y),world=()=>X0.setTransform(1,0,0,1,-cx,-cy);world();X0.drawImage(bg,0,0);drawWxGround();drawHolidayDecor();
  WINS.forEach(w=>drawWindow(w[0],w[1]));
  objs.filter(o=>o.flat).forEach(o=>o.draw(o));
  const list=objs.filter(o=>!o.flat).map(o=>[(o.y+o.h)*T,()=>o.draw(o)]),p=guy.pose;
  if(!['out','arrive','cut','dgame'].includes(mode)&&!(p&&p.hide)&&!guy.hide){const at=p&&p.at||[guy.x,guy.y];list.push([at[1]+(p&&p.over?40:0)+.5,()=>drawGuy(at[0],at[1],p?p.face:guy.dir,p?(p.pose||'stand'):'stand',p?0:guy.fr,p&&p.guitar)])}
  npcs.forEach(n=>{if(n.present){const at=n.pose&&n.pose.at||[n.x,n.y];list.push([at[1]+(n.pose&&n.pose.over?40:0)+.4,()=>drawNPC(n)])}});
  list.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());officeOverlay();if(scene=='club')clubOverlay();if(scene=='diner')dinerOverlay();if(scene.startsWith('mall'))mallOverlay();
  for(const q of parts){if(q.k=='z'){P(q.x,q.y,3,1,'#fff');P(q.x+1,q.y+1,1,1,'#fff');P(q.x,q.y+2,3,1,'#fff')}else if(q.k=='w')P(q.x,q.y,1,2,'#7fc8f0');else if(q.k=='k')P(q.x,q.y,1,1,'#ffb84a');else if(q.k=='g')P(q.x,q.y,3,3,`rgba(130,130,130,${Math.min(.6,q.l*.4)})`);else if(q.k=='n'){P(q.x,q.y,2,2,'#ffd23f');P(q.x+1,q.y-3,1,3,'#ffd23f')}else P(q.x,q.y,q.k=='p'?3:2,q.k=='p'?3:2,`rgba(255,255,255,${Math.min(1,q.l*.7)})`)}
  if(mark){const r=mark.l>.3?5:3;P(mark.x-r,mark.y-1,r*2,2,'#ffd23f');P(mark.x-1,mark.y-r/2-1,2,r+2,'#ffd23f')}
  drawWeather(cx,cy);renderLighting(cx,cy);X0.setTransform(1,0,0,1,0,0);drawFireworks();X0.setTransform(1,0,0,1,0,0);
  if(scene=='office'&&day&&day.drillOn&&(now*3|0)%2){X0.fillStyle='rgba(255,40,40,.14)';X0.fillRect(0,0,320,192)}
  world();
  if(mode=='play'&&!(p&&p.sleep)){const k=NEEDS.map(x=>x.k).sort((a,b)=>S.need[a]-S.need[b])[0];if(S.need[k]<25)bubble(HEAD[0]+6,HEAD[1]-16,k)}
  drawGoal();
  X0.setTransform(1,0,0,1,0,0)}
