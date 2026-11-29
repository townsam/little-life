// Riverside Mall: seven floors around an open atrium, animated escalators, a glass elevator with a
// cross-section ride, crowds, and storefronts (most shops open in later updates).
const MALL_FLOORS=[
 {n:'Grand entrance',c:'#e9dcc4',stores:[{n:'Riverside Pharmacy',c:'#3fa88f'},{n:'Gift Shop',c:'#e85a8a'},{n:'First River Bank',c:'#2f6a9f'},{n:'Restrooms',c:'#8a9198',wc:1}]},
 {n:'Fashion',c:'#f1dfe6',stores:[{n:'Threads',c:'#c94474'},{n:'Kicks Shoes',c:'#e8a050'},{n:'Snip and Style',c:'#9b6fc9'},{n:'Glitter',c:'#d4a12e'}]},
 {n:'Tech and music',c:'#dde4ee',stores:[{n:'Byte Electronics',c:'#2f86c9'},{n:'Riff Music',c:'#8a2f5f'},{n:'Page Turner Books',c:'#6b4226'},{n:'Pixel Games',c:'#3f8f3f'}]},
 {n:'Home',c:'#e8e2d0',stores:[{n:'Nest Home',c:'#b5793f',w:2},{n:'Bloom Garden',c:'#5fae6a'},{n:'Lumen Lamps',c:'#e8c547'}]},
 {n:'Food court',c:'#f4e6cf',food:1,stores:[{n:'Slice Pizza',c:'#e04a3a'},{n:'Noodle Bar',c:'#c0392b'},{n:'Big Burger',c:'#e8a050'},{n:'Taco Loco',c:'#5fae6a'},{n:'Juice Box',c:'#ff9b4e'},{n:'Restrooms',c:'#8a9198',wc:1}]},
 {n:'Entertainment',c:'#e2dcef',stores:[{n:'Riverside Cinema',c:'#5e1f40',w:2,d:'A movie theater with a few screens. Coming in a later update.'},{n:'Fun Zone Arcade',c:'#2b2b6a',w:2,d:'Air hockey, basketball shooting, claw machines and lots more mini-games. Coming in a later update.'}]},
 {n:'Rooftop',c:'#b98a5a',roof:1,stores:[{n:'Sky Garden Grill',c:'#3f8f3f',w:2}]}];
const MALL_OPEN=10*60,MALL_CLOSE=21*60,VOID={x:12,y:7,w:11,h:6},ESC_U=13,ESC_D=21,ELEV=[23,8];
const mallFloor=()=>scene.startsWith('mall')?+scene.slice(4):0;
const lettersOnly=s=>s.toUpperCase().replace(/[^A-Z ]/g,'');
function mallMap(f){const W=36,roof=f==7,fl=roof?'D':'M',row=g=>{let s='';for(let x=0;x<W;x++)s+=g(x);return s},r=[];
  for(let y=0;y<4;y++)r.push('W'.repeat(W));
  for(let y=4;y<=15;y++)r.push(row(x=>x==0||x==W-1?'W':f>1&&x>=VOID.x&&x<VOID.x+VOID.w&&y>=VOID.y&&y<VOID.y+VOID.h?'A':fl));
  if(f==1){r.push(row(x=>x==17||x==18?'.':'W'));r.push('s'.repeat(W));r.push('k'.repeat(W));r.push('k'.repeat(W));r.push('R'.repeat(W));r.push('R'.repeat(W))}else r.push('W'.repeat(W));
  r.mall=f;return r}
// Storefront slots across the top wall.
function storeSlots(f){const st=MALL_FLOORS[f-1].stores,U=st.reduce((a,s)=>a+(s.w||1),0),unit=Math.floor(34/U);let x=1+Math.floor((34-unit*U)/2);
  return st.map(s=>{const w=unit*(s.w||1)-1,o=Object.assign({},s,{x,w});x+=unit*(s.w||1);return o})}
Object.assign(PAPER,{M:'#e8dcc8',D:'#cfe8f5'});
for(let f=1;f<=7;f++){const m=mallMap(f);SC['mall'+f]={map:m,objs:[],w:36,h:m.length,wins:f==1?[]:[3,8,13,22,27,32].map(x=>[x,16])}}
PARK.mall1={px:6*T,py:18*T,street:20*T,gx:9*T+8,gy:18*T+12};

/* ---- background art (static, cached per floor) ---- */
function ensureBG(name){const s=SC[name];if(s.bg)return s.bg;const sv=[MAP,WW,WH,BG,G];MAP=s.map;WW=s.w;WH=s.h;s.bg=mkBG(s.w,s.h);BG=s.bg.getContext('2d');drawBG();MAP=sv[0];WW=sv[1];WH=sv[2];BG=sv[3];G=sv[4];return s.bg}
function escBody(x,up){const X=x*T,Y=VOID.y*T,H=VOID.h*T;
  for(let i=0;i<H;i+=8){const k=up?1-i/H:i/H,v=Math.round(up?120+k*70:170-k*90);P(X+4,Y+i,24,8,`rgb(${v},${v+6},${v+14})`)}
  for(let i=0;i<H;i+=4)P(X+5,Y+i,22,1,'rgba(0,0,0,.18)');
  P(X,Y,4,H,'#3a3f48');P(X+28,Y,4,H,'#3a3f48');P(X+1,Y,2,H,'#14141a');P(X+29,Y,2,H,'#14141a');
  if(up){P(X,Y,32,5,'#22222a');P(X+4,Y+H-3,24,3,'#c9d3da')}else{P(X+4,Y,24,3,'#c9d3da');P(X,Y+H-6,32,6,'rgba(10,8,20,.55)')}}
function fountainArt(){const X=16*T,Y=8*T;P(X-2,Y,52,46,'#a9a294');P(X,Y+2,48,42,'#c9c2b5');P(X+4,Y+6,40,34,'#3f9fd8');P(X+4,Y+6,40,4,'#2f86c9');P(X+18,Y+16,12,12,'#c9c2b5');P(X+20,Y+18,8,8,'#a9a294');
  for(const [cx,cy] of [[9,30],[35,12],[38,33],[12,14]])P(X+cx,Y+cy,2,1,'#ffd23f')}
function storefront(s,f){const X=s.x*T,W=s.w*T,dark=s.c;P(X,0,W,4*T,'#3b2a42');P(X,6,W,T*4-6,dark);P(X,6,W,2,'rgba(255,255,255,.25)');
  P(X+2,10,W-4,11,'#1a0d20');pixText(lettersOnly(s.n).slice(0,Math.floor((W-6)/4)),X+W/2,13,'#fff',true);
  const gy=26,gh=4*T-gy;P(X+3,gy,W-6,gh,'#9fd3f0');P(X+3,gy,W-6,3,'#cfeaf8');for(let i=X+3+18;i<X+W-6;i+=20)P(i,gy,2,gh,dark);
  const dx=X+W/2-10;P(dx,gy+6,20,gh-6,s.wc?'#d8dde2':'#6fb0d8');P(dx+9,gy+6,2,gh-6,dark);
  if(s.wc){P(dx+3,gy+12,5,8,'#2f86c9');P(dx+12,gy+12,5,8,'#e85a8a')}
  else{P(X+3,gy+10,W-6,4,'#ffd23f');for(let i=X+3;i<X+W-6;i+=8)P(i,gy+10,4,4,'#2b2b2b');P(X+W/2-14,gy+15,28,7,'#ffd23f');pixText('SOON',X+W/2,gy+16,'#2b2b2b',true)}
  P(X,4*T-2,W,2,'rgba(0,0,0,.25)')}
function mallDecor(f){const F=MALL_FLOORS[f-1],roof=F.roof;
  if(roof){P(0,0,36*T,4*T,'#2f6a3a');for(let x=0;x<36*T;x+=6)for(let y=2;y<4*T;y+=6)P(x+((y/6)%2)*3,y,4,4,'#3f8f3f');P(0,4*T-4,36*T,4,'#6b4226')}
  for(const s of storeSlots(f))storefront(s,f);
  if(f>1){const lb=ensureBG('mall'+(f-1)),vx=VOID.x*T,vy=VOID.y*T,vw=VOID.w*T,vh=VOID.h*T;G.drawImage(lb,9*T,5*T,17*T,10*T,vx,vy,vw,vh);
    P(vx,vy,vw,vh,'rgba(24,14,40,.38)');P(vx,vy,vw,8,'rgba(10,6,20,.35)');P(vx,vy,6,vh,'rgba(10,6,20,.25)');
    if(roof){P(vx,vy,vw,vh,'rgba(160,220,255,.22)');for(let x=vx;x<=vx+vw;x+=22)P(x,vy,1,vh,'#e8eef2');for(let y=vy;y<=vy+vh;y+=24)P(vx,y,vw,1,'#e8eef2')}}
  else fountainArt();
  if(f<7)escBody(ESC_U,true);if(f>1)escBody(ESC_D,false);
  if(f>1){const vx=VOID.x*T,vy=VOID.y*T,vw=VOID.w*T,vh=VOID.h*T,rail=(x,y,w,h)=>{P(x,y,w,h,'rgba(200,235,255,.45)')};
    const gapN=[ESC_D*T,(ESC_D+2)*T],gapS=[ESC_U*T,(ESC_U+2)*T];
    for(let x=vx;x<vx+vw;x+=4){if(!(x>=gapN[0]&&x<gapN[1]))rail(x,vy-6,4,6);if(!(x>=gapS[0]&&x<gapS[1]))rail(x,vy+vh-2,4,4)}
    rail(vx-3,vy-6,3,vh+6);rail(vx+vw,vy-6,3,vh+6);
    for(let x=vx;x<=vx+vw;x+=16){if(!(x>gapN[0]&&x<gapN[1]))P(x,vy-8,2,8,'#9aa3ab');if(!(x>gapS[0]&&x<gapS[1]))P(x,vy+vh-4,2,6,'#9aa3ab')}
    P(vx-3,vy-8,vw+6,2,'#c9d3da')}
  // glass elevator shaft
  const ex=ELEV[0]*T,ey=ELEV[1]*T;P(ex,ey-26,32,58,'rgba(170,220,255,.28)');P(ex,ey-26,2,58,'#c9d3da');P(ex+30,ey-26,2,58,'#c9d3da');P(ex,ey-26,32,2,'#c9d3da');
  if(f==1){P(16*T+6,16*T+2,4*T-12,12,'#2b2b33');pixText('RIVERSIDE MALL',18*T,16*T+5,'#ffd23f',true)}
  if(!roof)for(let x=1;x<35;x++)P(x*T,15*T+14,16,2,'rgba(0,0,0,.06)')}

/* ---- objects ---- */
function drawEscalator(o){const up=o.up,X=o.x*T,Y=VOID.y*T,H=VOID.h*T,s=(now*14)%6;
  for(let i=0;i<H;i+=6){const y=up?Y+H-((i+s)%H):Y+((i+s)%H);P(X+5,y,22,1,'rgba(255,255,255,.35)')}
  P(X+1,Y+((now*20)%H),2,3,'#3a3a44');P(X+29,Y+H-((now*20)%H),2,3,'#3a3a44')}
function drawFountain(o){const X=16*T,Y=8*T;for(let i=0;i<6;i++){const a=i/6*Math.PI*2,r=(now*16+i*5)%14;P(X+24+Math.cos(a)*r,Y+22+Math.sin(a)*r*.6-8+r*.5,2,2,'rgba(220,245,255,.9)')}
  const h=10+Math.sin(now*6)*2;P(X+23,Y+22-h,2,h,'#d8f2ff');P(X+22,Y+21-h,4,2,'#fff');for(let i=0;i<4;i++)P(X+8+((now*7+i*9)%32),Y+30+(i%2)*6,3,1,'rgba(255,255,255,.6)')}
function drawElevator(o){const X=o.x*T,Y=o.y*T,f=mallFloor(),off=liftCabOffset(f);if(off===null)return;const cy=Y-22+off,op=liftDoor(f);
  P(X+3,cy,26,40,'#d8dde2');P(X+3,cy,26,2,'#f4f6f8');P(X+5,cy+3,22,22,'rgba(130,190,230,.55)');P(X+5,cy+3,22,1,'#fff');
  P(X+5,cy+26,22,14,'#3a3a44');const w=Math.round(11*(1-op));P(X+5,cy+26,w,14,'#aab3bb');P(X+27-w,cy+26,w,14,'#aab3bb');if(w)P(X+15,cy+26,2,14,w>9?'#8a9198':'#3a3a44');
  P(X+15,cy-30,2,30,'#555');P(X+12,cy-4,8,3,'#2b2b33');P(X+13,cy-3,6,1,lift?'#7be08a':'#e8c547')}
function drawDirectory(o){const X=o.x*T,Y=o.y*T;P(X+2,Y-12,12,26,'#2b2b33');P(X+3,Y-11,10,18,'#5fb7f0');for(let i=0;i<7;i++)P(X+4,Y-10+i*2.5,8,1,i%2?'#fff':'#ffd23f');P(X+5,Y+8,6,6,'#3a3a44')}
function drawMallBench(o){const X=o.x*T,Y=o.y*T;P(X+2,Y+12,28,3,'rgba(0,0,0,.18)');P(X+2,Y+4,28,6,'#b5793f');P(X+2,Y+4,28,1,'#d4955a');P(X+2,Y,28,3,'#8a5a32');P(X+4,Y+10,2,5,'#555');P(X+26,Y+10,2,5,'#555')}
function drawCart(o){const X=o.x*T,Y=o.y*T,u=using(o);P(X+1,Y+12,30,3,'rgba(0,0,0,.2)');P(X+2,Y-2,28,14,'#c0392b');P(X+2,Y-2,28,3,'#e8564a');for(let i=0;i<4;i++)P(X+3+i*7,Y-10,5,8,i%2?'#fff':'#e04a3a');P(X+2,Y-12,28,3,'#fff');
  P(X+6,Y+3,6,5,'#c8843a');P(X+18,Y+3,8,5,'#6b3e1e');P(X+4,Y+12,4,4,'#333');P(X+24,Y+12,4,4,'#333');if(u)P(X+20,Y-1-((now*6|0)%3),1,2,'#ddd')}
function drawTelescope(o){const X=o.x*T,Y=o.y*T,u=using(o);P(X+7,Y+4,2,10,'#555');P(X+4,Y+13,8,2,'#444');P(X+3,Y-2,10,6,u?'#5fb7f0':'#2f86c9');P(X+11,Y-1,3,4,'#c9d3da')}
function drawTree(o){const X=o.x*T,Y=o.y*T;P(X+1,Y+6,14,10,'#8a5a32');P(X+2,Y+7,12,3,'#5e3520');P(X+7,Y-6,2,12,'#6b4226');P(X,Y-20,16,16,'#3f8f3f');P(X+3,Y-24,10,6,'#5fae6a');P(X+2,Y-14,4,3,'#5fae6a')}
function drawStringLights(o){if(mallFloor()!=7)return;for(let x=1;x<35;x+=1){const y=4*T+6+Math.sin(x*.9)*3;P(x*T+8,y,2,2,dark()>.05?['#ffd23f','#ff9b4e','#fff2a8'][x%3]:'#c9bfa9')}}

/* ---- the lift (elevator) and escalators ---- */
let mallLift=1,lift=null,escS=null;const SNAP1=document.createElement('canvas'),SNAP2=document.createElement('canvas');SNAP1.width=SNAP2.width=320;SNAP1.height=SNAP2.height=192;
function liftCabOffset(f){if(lift&&lift.phase=='call'&&f==lift.from){const k=1-lift.t/lift.dur;return Math.round(k*(mallLift>f?-60:60))}if(lift&&lift.phase=='call')return null;return(lift?lift.at:mallLift)==f?0:null}
function liftDoor(f){if(!lift)return 0;const k=Math.min(1,lift.t/lift.dur);return lift.phase=='open'||lift.phase=='open2'?k:lift.phase=='close'||lift.phase=='close2'?1-k:lift.phase=='enter'||lift.phase=='exit'?1:0}
function startLift(to){const f=mallFloor();if(to==f)return;cancelHold();mode='liftw';guy.path=[];guy.pose=null;guy.x=ELEV[0]*T+16;guy.y=(ELEV[1]+2)*T+12;guy.dir='up';
  lift={from:f,to,at:f,phase:mallLift==f?'open':'call',t:0,dur:mallLift==f?.35:.8};sfx('blip')}
function cancelHold(){hideMenu()}
function updateLift(dt){const L=lift;if(!L)return;L.t+=dt;if(L.t<L.dur)return;L.t=0;
  const next=(p,d)=>{L.phase=p;L.dur=d};
  if(L.phase=='call'){mallLift=L.from;sfx('select');next('open',.35)}
  else if(L.phase=='open')next('enter',.35);
  else if(L.phase=='enter'){guy.hide=1;next('close',.35)}
  else if(L.phase=='close'){mode='lift';next('ride',1+Math.abs(L.to-L.from)*.45);L.at=null}
  else if(L.phase=='ride'){gotoFloor(L.to);mallLift=L.to;L.at=L.to;mode='liftw';sfx('select');next('open2',.35)}
  else if(L.phase=='open2'){guy.hide=0;next('exit',.35)}
  else if(L.phase=='exit')next('close2',.3);
  else{lift=null;mode='play';floorToast()}}
function liftWalk(){const L=lift;if(!L)return;const k=Math.min(1,L.t/L.dur),y0=(ELEV[1]+2)*T+12,y1=(ELEV[1]+2)*T+1;
  if(L.phase=='enter'){guy.y=y0+(y1-y0)*k;guy.dir='up';guy.fr=1+((now*7|0)%2)}if(L.phase=='exit'){guy.y=y1+(y0-y1)*k;guy.dir='down';guy.fr=1+((now*7|0)%2)}if(L.phase=='open2'){guy.y=y1;guy.dir='down'}}
function gotoFloor(f){setScene('mall'+f);npcs=mallNPCs(f);queue=[];guy.pose=null;guy.path=[];cam.follow=true;
  if(lift){guy.x=ELEV[0]*T+16;guy.y=(ELEV[1]+2)*T+1}const [cx,cy]=camTarget();cam.x=cx;cam.y=cy}
function floorToast(){const f=mallFloor();toast(`Floor ${f}: ${MALL_FLOORS[f-1].n}`)}
function startEsc(d){const f=mallFloor();if(f+d<1||f+d>7)return;hideMenu();mode='esc';guy.path=[];guy.pose=null;
  const x=(d>0?ESC_U:ESC_D)*T+16,y0=d>0?(VOID.y+VOID.h)*T+12:(VOID.y-1)*T+12,y1=d>0?VOID.y*T:(VOID.y+VOID.h)*T;guy.x=x;guy.y=y0;guy.dir=d>0?'up':'down';escS={d,f,phase:'ride',t:0,dur:1.7,y0,y1};sfx('blip')}
function updateEsc(dt){const E=escS;if(!E)return;E.t+=dt;
  if(E.phase=='ride'){const k=Math.min(1,E.t/E.dur);guy.y=E.y0+(E.y1-E.y0)*k;guy.fr=0;
    if(E.t>=E.dur){SNAP1.getContext('2d').drawImage(cv,0,0);const to=E.f+E.d;gotoFloor(to);
      if(E.d>0){guy.x=ESC_U*T+16;guy.y=(VOID.y-1)*T+12;guy.dir='up'}else{guy.x=ESC_D*T+16;guy.y=(VOID.y+VOID.h)*T+12;guy.dir='down'}
      const [cx,cy]=camTarget();cam.x=cx;cam.y=cy;E.phase='slide';E.t=0;E.dur=.7}}
  else if(E.t>=E.dur){escS=null;mode='play';floorToast();const [tx,ty]=tileOf();if(!walkable(tx,ty)){guy.y+=E.d>0?-T:T}}}
function drawEscSlide(){const E=escS;draw();const c2=SNAP2.getContext('2d');c2.drawImage(cv,0,0);const k=E.t/E.dur,e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,off=Math.round(e*192)*(E.d>0?1:-1);
  X0.setTransform(1,0,0,1,0,0);X0.fillStyle='#120a16';X0.fillRect(0,0,320,192);X0.drawImage(SNAP1,0,off);X0.drawImage(SNAP2,0,off-192*(E.d>0?1:-1));
  const F=MALL_FLOORS[E.f+E.d-1];X0.fillStyle='rgba(26,13,32,.85)';X0.fillRect(80,86,160,20);X0.fillStyle='#ffd23f';X0.font='8px "Press Start 2P", monospace';X0.textAlign='center';X0.fillText(`FLOOR ${E.f+E.d} · ${lettersOnly(F.n)}`,160,99);X0.textAlign='left'}

/* ---- the cross-section ride ---- */
function drawLift(){const L=lift;G=X0;X0.setTransform(1,0,0,1,0,0);const d=dark(),s=sky(),k=Math.min(1,L.t/L.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  P(0,0,320,192,s);if(d<.2){P(24,18,12,12,'#fff2a8')}else{P(24,18,10,10,'#f4f0dc');P(27,17,8,8,s)}
  for(let i=0;i<14;i++){const h=20+(i*37%5)*9,x=i*24-6;P(x,176-h,20,h,i%2?'#6c5a8a':'#7d6b9b');for(let y=176-h+4;y<172;y+=8)P(x+4+(i%3)*4,y,3,3,d>.1?'#ffe28a':'#a9b8d8')}
  P(0,176,320,16,'#4b4b55');P(0,176,320,2,'#cfcac1');for(let i=0;i<8;i++)P(i*44+6,184,20,2,'#e8c547');
  const x0=52,x1=268,fh=21,base=172,fy=i=>base-(i+1)*fh;
  for(let i=0;i<7;i++){const F=MALL_FLOORS[i],y=fy(i);
    if(!F.roof){P(x0,y,x1-x0,fh,F.c);const st=storeSlots(i+1);for(const sl of st){const sx=x0+4+(sl.x-1)/34*(x1-x0-8),sw=sl.w/34*(x1-x0-8);P(sx,y+3,sw-2,9,sl.c);P(sx+2,y+4,sw-6,2,'rgba(255,255,255,.35)')}
      for(let j=0;j<3;j++){const px=x0+8+((i*53+j*71+now*14*(j%2?1:-1))%(x1-x0-16)+(x1-x0-16))%(x1-x0-16);const c=['#2f86c9','#e04a3a','#5fae6a','#ffd23f','#9b6fc9'][(i+j)%5];P(px,y+fh-9,3,6,c);P(px,y+fh-11,3,2,'#f1c9a5')}}
    else{for(const tx of [x0+10,x0+40,x1-50,x1-20]){P(tx+3,y+8,2,fh-8,'#6b4226');P(tx,y+2,8,8,'#3f8f3f')}for(let x=x0;x<x1;x+=6)P(x,y+2+Math.sin(x*.3)*1.5,2,2,d>.05?'#ffd23f':'#c9bfa9');P(140,y+6,56,fh-6,'rgba(170,220,255,.35)')}
    P(x0,y+fh-1,x1-x0,3,'#3b2a42');if(i>0)P(140,y+fh-1,56,3,F.c)}
  P(x0-2,fy(6),3,172-fy(6),'#3b2a42');P(x1-1,fy(5),3,172-fy(5),'#3b2a42');
  for(let i=0;i<6;i++){const yb=fy(i)+fh-1,yt=fy(i+1)+fh-1;for(let t=0;t<=1;t+=.04){const xx=i%2?190-t*44:146+t*44;P(xx,yb+(yt-yb)*t,4,2,'#5a5f66')}}
  P(150,base-9,36,8,'#3f9fd8');P(166,base-16,4,8,'#d8f2ff');
  const sx=206,cy=fy(L.from-1)+(fy(L.to-1)-fy(L.from-1))*e;P(sx-2,fy(6)-8,20,base-fy(6)+8,'rgba(170,220,255,.3)');P(sx-2,fy(6)-8,1,base-fy(6)+8,'#e8eef2');P(sx+17,fy(6)-8,1,base-fy(6)+8,'#e8eef2');
  P(sx+7,fy(6)-8,1,cy-fy(6)+8,'#555');P(sx,cy+2,16,fh-3,'#d8dde2');P(sx+2,cy+4,12,10,'#9fd3f0');P(sx+6,cy+7,4,4,'#f1c9a5');P(sx+5,cy+11,6,4,OUT[S.outfit].s);
  if(d){X0.fillStyle=`rgba(20,12,50,${d*.6})`;X0.fillRect(0,0,320,192)}
  const cur=Math.round(L.from+(L.to-L.from)*e);X0.fillStyle='rgba(26,13,32,.85)';X0.fillRect(8,8,128,22);X0.fillStyle='#ffd23f';X0.font='8px "Press Start 2P", monospace';X0.textAlign='left';
  X0.fillText(`${L.to>L.from?'▲':'▼'} FLOOR ${cur}`,14,23);X0.fillStyle='#fff';X0.textAlign='right';X0.fillText(lettersOnly(MALL_FLOORS[L.to-1].n),312,23);X0.textAlign='left'}

/* ---- people ---- */
function mallNPCs(f){const L=[];if(f==1)L.push({id:'ray',name:'Ray',role:'Mall security',staff:1,look:{skin:'#8d5a3b',hair:'#1a1a1a',hs:'short',s:'#2f3e5c',sd:'#24304a',p:'#24304a'},x:10*T+8,y:14*T+12,dir:'down',fr:0,wt:0,path:[],state:'post',present:1,pose:null,until:0,hold:0,next:null});
  const busy=(dow()>=5?10:7)-(f==7?3:0);
  for(let i=0;i<busy;i++){const sh=pick(['#2f86c9','#e04a3a','#5fae6a','#ffd23f','#9b6fc9','#ececec','#e85a8a','#55606e','#ff9b4e']);
    const n={id:'mshop'+i,crowd:1,name:'Shopper',bag:Math.random()<.6?pick(['#e85a8a','#ffd23f','#5fb7f0','#fff','#c0392b']):null,look:{skin:pick(['#f2c48d','#c68863','#8d5a3b','#e8b88a','#f1c9a5','#5e3a24']),hair:pick(['#1a1a1a','#4a2c1a','#d4a12e','#c4572a','#b9b9b9']),hs:pick(['short','long','curly','bald']),s:sh,sd:sh,p:pick(['#2d2d38','#3a3f5c','#55606e','#6b4a3a'])},
      x:0,y:0,dir:'down',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null,arrive:S.min+(i<busy*.6?-1:Math.random()*20)};
    L.push(n)}
  return L}
function randSpot(){for(let i=0;i<40;i++){const x=1+(Math.random()*34|0),y=4+(Math.random()*12|0);if(walkable(x,y))return[x,y]}return[17,14]}
const ENTRIES=f=>{const e=[[ESC_U,VOID.y-1],[ESC_D,VOID.y+VOID.h],[ELEV[0],ELEV[1]+2]];if(f==1)e.push([17,15]);return e.filter(([x,y],i)=>!(i==0&&f==1)&&!(i==1&&f==7))},
 EXITS=f=>{const e=[];if(f<7)e.push([ESC_U,VOID.y+VOID.h]);if(f>1)e.push([ESC_D,VOID.y-1]);e.push([ELEV[0],ELEV[1]+2]);if(f==1)e.push([17,15]);return e};
function mallThink(n){const t=S.min,f=mallFloor();if(n.hold)return;
  if(n.id=='ray'){if(n.state=='walk'){if(!n.path.length){n.state='post';n.until=t+15+Math.random()*20}}else if(t>=n.until){const [x,y]=randSpot();send(n,x,y,'post',null,0)}return}
  if(n.state=='walk'){if(!n.path.length){n.state=n.next.state;n.pose=n.next.pose;n.until=n.next.until;if(n.state=='gone'){n.present=0;n.state='away';n.arrive=t+8+Math.random()*25}}return}
  if(n.state=='away'){if(t>=n.arrive&&t<MALL_CLOSE){n.present=1;let [x,y]=n.arrive<S.min-.5&&!n.placed?randSpot():pick(ENTRIES(f));n.placed=1;n.x=x*T+8;n.y=y*T+12;n.leave=t+15+Math.random()*40;const [sx,sy]=randSpot();send(n,sx,sy,'shop',null,t+3+Math.random()*8)}return}
  if(t>=n.leave||t>=MALL_CLOSE){const [x,y]=pick(EXITS(f));send(n,x,y,'gone',null,0);return}
  if(n.state=='shop'&&t>=n.until){const [x,y]=randSpot();send(n,x,y,'shop',Math.random()<.4?poseAt(x,y,'up'):null,t+3+Math.random()*10)}}
function mallOverlay(){for(const n of npcs)if(n.present&&n.bag){const at=n.pose&&n.pose.at||[n.x,n.y];P(at[0]+4,at[1]-9,4,5,n.bag);P(at[0]+5,at[1]-11,2,2,'#333')}
  if(mallFloor()==7&&dark()>.05){X0.globalCompositeOperation='lighter';X0.fillStyle=`rgba(255,200,120,${dark()*.18})`;X0.fillRect(T,4*T,34*T,12*T);X0.globalCompositeOperation='source-over'}}

/* ---- actions ---- */
const MO=id=>objs.find(o=>o.id==id);
const mallActs={
 up:()=>{const o=MO('escU');return A('Escalator up',[go(o),{t:'fn',f:()=>startEsc(1)}])},
 down:()=>{const o=MO('escD');return A('Escalator down',[go(o),{t:'fn',f:()=>startEsc(-1)}])},
 lift:to=>{const o=MO('elev');return A(`Elevator to floor ${to}`,[go(o),{t:'fn',f:()=>startLift(to)}])},
 coin:()=>{const o=MO('fountain');return A('Toss a coin',[go(o),use(o,{face:'up',dur:3,start:()=>S.money-=1,fx:{fun:2},end:()=>toast(pick(['You make a wish. Plink!','Plink! Somewhere, a wish comes true.','The coin lands on top of a hundred others.']))})])},
 pretzel:()=>{const o=MO('cart');return A('Pretzel and lemonade',[go(o),use(o,{dur:2,end:()=>{S.money-=5;guy.carry='snack'}}),use(o,{face:'down',dur:8,fx:{hunger:2.4,fun:.6},end:()=>guy.carry=null})])},
 coffee:()=>{const o=MO('cart');return A('Coffee',[go(o),use(o,{dur:2,end:()=>{S.money-=3;guy.carry='mug'}}),use(o,{face:'down',dur:5,fx:{energy:1.6,fun:.3,bladder:-1.2},end:()=>guy.carry=null})])},
 sit:o=>A('Sit on the bench',[go(o),use(o,{pose:'sit',face:'down',at:[o.x*T+16,o.y*T+8],dur:15,fx:{energy:.35,fun:.2}})]),
 sitTable:o=>A('Sit at a table',[go(o),use(o,{pose:'sitUp',dur:15,fx:{energy:.3,social:.4}})]),
 wc:o=>A('Use the restroom',[go(o),use(o,{hide:1,dur:7,fx:{bladder:16,hygiene:1},until:()=>S.need.bladder>=100})]),
 scope:o=>A('Look through the telescope',[go(o),use(o,{face:'down',dur:8,fx:{fun:1.4},end:()=>toast(pick(['You can see FreshCo Market from here.','Is that your house? It looks tiny.','A train rolls along the river.','You spot the Rusty Anchor sign down by the water.','Clouds drift over Gridline Corp.']))})]),
 people:()=>{const [x,y]=randSpot();return A('Window-shop',[{t:'go',x,y},{t:'fn',f:()=>{S.need.fun=clamp(S.need.fun+3);S.need.social=clamp(S.need.social+2)}}])},
 leave:game=>{const c=MO('mycar');return A('Head home',[go(c),{t:'fn',f:()=>startLeave(game,'home')}])}};
function liftMenu(){const f=mallFloor();return MALL_FLOORS.map((F,i)=>[`Floor ${i+1}: ${F.n}${i+1==f?' (you are here)':''}`,()=>mallActs.lift(i+1),i+1==f])}
function openDirectory(){mode='dir';pop.hidden=false;popin.className='desk small';const f=mallFloor();
  popin.innerHTML=`<div class="wbar"><b>Mall directory</b><span>Open ${fmtTime(MALL_OPEN)}–${fmtTime(MALL_CLOSE)}</span><button class="btn primary" id="dclose">Close</button></div>
  <div class="mdir">${MALL_FLOORS.map((F,i)=>i).reverse().map(i=>{const F=MALL_FLOORS[i];return `<div class="mfl${i+1==f?' here':''}"><b>${i+1}</b><div><strong>${esc(F.n)}${i+1==f?' · You are here':''}</strong><small>${F.stores.map(s=>esc(s.n)+(s.wc?'':' (soon)')).join(' · ')}${i==0?' · Fountain · Coffee cart':i==6?' · Telescopes · Sky garden':''}</small></div></div>`}).join('')}</div>`;
  $('dclose').onclick=()=>{pop.hidden=true;mode='play'};$('dclose').focus()}

function buildFloor(f){const O2=SC['mall'+f].objs,F=MALL_FLOORS[f-1];
  for(const s of storeSlots(f)){const door=s.x+Math.floor(s.w/2);O2.push({id:'store'+s.x,n:s.n,x:s.x,y:3,w:s.w,h:1,st:[door,4],draw:()=>{},wc:s.wc,
    menu:o=>s.wc?[['Use the restroom',()=>mallActs.wc(o)]]:[[`${s.n}: opening soon`,()=>null,true],...(s.d?[[s.d,()=>null,true]]:[])]})}
  if(f<7)O2.push({id:'escU',n:'Escalator up',x:ESC_U,y:VOID.y,w:2,h:VOID.h,st:[ESC_U,VOID.y+VOID.h],flat:1,up:1,draw:drawEscalator,menu:()=>[[`Ride up to floor ${f+1}: ${MALL_FLOORS[f].n}`,mallActs.up]]});
  if(f>1)O2.push({id:'escD',n:'Escalator down',x:ESC_D,y:VOID.y,w:2,h:VOID.h,st:[ESC_D,VOID.y-1],flat:1,draw:drawEscalator,menu:()=>[[`Ride down to floor ${f-1}: ${MALL_FLOORS[f-2].n}`,mallActs.down]]});
  O2.push({id:'elev',n:'Glass elevator',x:ELEV[0],y:ELEV[1],w:2,h:2,st:[ELEV[0],ELEV[1]+2],tall:1,draw:drawElevator,menu:liftMenu},
   {id:'dir'+f,n:'Mall directory',x:26,y:9,w:1,h:1,st:[26,10],tall:1,draw:drawDirectory,menu:()=>[['Read the directory',()=>A('Directory',[go(MO('dir'+f)),{t:'fn',f:openDirectory}])]]});
  const bench=(x,y)=>O2.push({id:`bench${x}_${y}`,n:'Bench',x,y,w:2,h:1,st:[x,y-1],draw:drawMallBench,menu:o=>[['Sit on the bench',()=>mallActs.sit(o)]]});
  if(F.roof){for(const [x,i] of [[3,0],[8,1],[27,2],[32,3]])O2.push({id:'scope'+i,n:'Telescope',x,y:15,w:1,h:1,st:[x,14],draw:drawTelescope,menu:o=>[['Look out over the town',()=>mallActs.scope(o)]]});
    for(const [x,y] of [[2,6],[33,6],[5,11],[30,11],[17,15],[10,5],[26,5]])O2.push({id:`tree${x}_${y}`,n:'Tree',x,y,w:1,h:1,draw:drawTree});
    bench(12,15);bench(21,15);bench(4,8);bench(29,8);O2.push({id:'lights',n:'',x:0,y:0,w:0,h:0,flat:1,draw:drawStringLights,noblock:1})}
  else if(F.food){for(const [x,y] of [[3,9],[7,9],[3,13],[7,13],[27,13],[31,13],[28,9],[31,9]])O2.push({id:`ft${x}_${y}`,n:'Table',x,y,w:2,h:1,st:[x,y+1],draw:drawTable,menu:o=>[['Sit at a table',()=>mallActs.sitTable(o)]]});bench(15,15);bench(19,15)}
  else{bench(4,15);bench(9,15);bench(25,15);bench(30,15);for(const x of [1,34])O2.push({id:'mplant'+x,n:'Plant',x,y:5,w:1,h:1,draw:drawPlant})}
  if(f==1){O2.push({id:'fountain',n:'Fountain',x:16,y:8,w:3,h:3,st:[17,11],flat:1,draw:drawFountain,menu:()=>[buy('Toss a coin and make a wish',1,mallActs.coin)]},
     {id:'cart',n:'Coffee cart',x:5,y:7,w:2,h:1,st:[5,8],draw:drawCart,menu:()=>[buy('Pretzel and lemonade',5,mallActs.pretzel),buy('Coffee',3,mallActs.coffee)]},
     {id:'mlamp1',n:'Lamp',x:1,y:17,w:1,h:1,draw:drawLamp,lamp:1},{id:'mlamp2',n:'Lamp',x:34,y:17,w:1,h:1,draw:drawLamp,lamp:1},
     {id:'mycar',n:'Your car',x:6,y:18,w:3,h:2,st:[9,18],draw:drawMyCar,menu:()=>[['Drive home',()=>mallActs.leave(false)],['Drive home yourself (driving game)',()=>mallActs.leave(true)],mapItem()]},
     {id:'mp1',x:12,y:18,w:3,h:2,c:'#2f86c9',cd:'#226a9f',draw:drawParked},{id:'mp2',x:21,y:18,w:3,h:2,c:'#ffd23f',cd:'#c9a52a',draw:drawParked},{id:'mp3',x:26,y:18,w:3,h:2,c:'#e85a8a',cd:'#c94474',draw:drawParked},{id:'mp4',x:30,y:18,w:3,h:2,c:'#ececec',cd:'#c0c0c0',draw:drawParked})}}
for(let f=1;f<=7;f++)buildFloor(f);

PLACES.mall={n:'Riverside Mall',scene:'mall1',scenes:['mall1','mall2','mall3','mall4','mall5','mall6','mall7'],open:MALL_OPEN,close:MALL_CLOSE,mins:20,title:'Riverside Mall',
 d:'Seven floors around a big open atrium, with escalators and a glass elevator. Most shops are opening soon. For now, explore, people-watch and enjoy the rooftop view.',
 npcs:()=>mallNPCs(1),arrive:late=>{mallLift=1;arrivePlace('mall',late);PLACES.mall.at=S.min},
 arrived:()=>toast('Welcome to Riverside Mall! Seven floors to explore: ride the escalators or the glass elevator. The rooftop has the best view in town.'),
 tick:(gm,before,d)=>{for(const n of npcs){if(!n.hold)moveNPC(n,d);mallThink(n)}
   if(before<MALL_CLOSE-30&&S.min>=MALL_CLOSE-30)toast('The mall closes in 30 minutes.');
   if(before<MALL_CLOSE&&S.min>=MALL_CLOSE){toast('The mall is closed. Ray is showing everyone to the exits.');if(S.free){cancelAll();PLACES.mall.auto()}}},
 auto:()=>{idle=0;const f=mallFloor(),n=S.need,q=a=>{a.auto=1;queue.push(a)},P0=PLACES.mall,wcHere=f==1||f==5;
   if(S.min>=MALL_CLOSE-20||S.min>=P0.at+150)return q(f==1?mallActs.leave(false):mallActs.lift(1));
   if(n.bladder<30){if(wcHere)return q(mallActs.wc(objs.find(o=>o.wc)));return q(mallActs.lift(1))}
   if(n.hunger<30&&S.money>=5)return q(f==1?mallActs.pretzel():mallActs.lift(1));
   if(n.energy<30){const b=objs.find(o=>o.id.startsWith('bench'));if(b)return q(mallActs.sit(b))}
   const r=Math.random();if(r<.25&&f<7)return q(mallActs.up());if(r<.35&&f>1)return q(mallActs.down());if(r<.42&&f!=7)return q(mallActs.lift(7));
   if(f==7&&r<.6)return q(mallActs.scope(pick(objs.filter(o=>o.id.startsWith('scope')))));if(f==1&&r<.55&&S.money>=1)return q(mallActs.coin());
   q(mallActs.people())},
 today:()=>{const f=mallFloor(),row=(a,b,c)=>`<li class="${c||''}"><span>${a}</span><small>${b}</small></li>`;
   return MALL_FLOORS.map((F,i)=>i).reverse().map(i=>row(`${i+1} · ${MALL_FLOORS[i].n}`,i+1==f?'you are here':'',i+1==f?'done':'')).join('')+row('Hours',`${fmtTime(MALL_OPEN)}–${fmtTime(MALL_CLOSE)}`)},
 objective:()=>{const f=mallFloor();if(S.min>=MALL_CLOSE-30)return f==1?{o:MO('mycar'),text:'The mall is closing. Head to your car.'}:{o:MO('elev'),text:'The mall is closing. Take the elevator down to the ground floor.'};return null},
 npcMenu:n=>[[n.staff?'Chat':'Say hi',()=>A('Chat',[{t:'fn',f:()=>{const L=n.id=='ray'?['No running by the fountain.','Best view in town is up on the roof.','Eleven years on the job. Seen a lot of lost kids and lost car keys.']:['I came for one thing and I’m leaving with six bags.','Have you been up to the roof?','I heard an arcade is opening on six.','The elevator is my favorite part, honestly.'];toast(`${n.staff?n.name:'Shopper'}: “${pick(L)}”`);S.need.social=clamp(S.need.social+4)}}])]]};
