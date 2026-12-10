// Night lighting: a light map darkens the outdoors, lights building interiors (detected from the tile map), and cuts
// pools of light around lamps, screens, fires and signs, with a soft coloured glow on top.
const LM=document.createElement('canvas');LM.width=320;LM.height=192;const LX=LM.getContext('2d');
const OUTDOOR='skRypFdD';
// 0 by day, 1 at full night (dusk 6–9 PM, dawn 5–7 AM).
function nightK(){const h=hour();return h>=7&&h<18?0:h>=18&&h<21?(h-18)/3:h>=21||h<5?1:(7-h)/2}
// Per-scene mask of indoor tiles (walls included), cached alongside the scene.
function indoorMask(){const key=scene=='home'?'_homeMask':'_mask',holder=scene=='home'?LIGHT_CACHE:SC[scene];if(holder[key])return holder[key];
  const c=document.createElement('canvas');c.width=WW*T;c.height=WH*T;const g=c.getContext('2d');g.fillStyle='#000';
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++)if(!OUTDOOR.includes(MAP[y][x]))g.fillRect(x*T,y*T,T,T);
  return holder[key]=c}
const LIGHT_CACHE={};
// Pre-rendered soft light shapes (drawn scaled), so no gradients are built per frame.
const LIGHT_SPOT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba(0,0,0,1)');r.addColorStop(.6,'rgba(0,0,0,.45)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c})();
const LIGHT_GLOWS={};function glowSprite(R,Gc,B){const k=R+','+Gc+','+B;if(LIGHT_GLOWS[k])return LIGHT_GLOWS[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,`rgba(${R},${Gc},${B},1)`);r.addColorStop(1,`rgba(${R},${Gc},${B},0)`);g.fillStyle=r;g.fillRect(0,0,64,64);return LIGHT_GLOWS[k]=c}
// How strongly the inside of buildings is lit in this scene right now (0 = dark, 1 = as bright as day).
function interiorLight(){if(scene=='home'){if(S.powerOff)return 0;const p=guy.pose;return p&&p.sleep?.15:.78}
  return scene=='club'?.55:scene=='mall7'?0:.85}
// Point lights for this frame: [x, y, radius, r, g, b, strength]
function pointLights(){const L=[],add=(x,y,r,c,a)=>L.push([x,y,r,c[0],c[1],c[2],a]),WARM=[255,214,130],p=guy.pose,o=id=>objs.find(v=>v.id==id),t=now;
  for(const v of objs)if(v.lamp)add(v.x*T+8,v.y*T+4,58,WARM,1);
  if(scene=='home'&&!S.powerOff){holidayLights(add);
    if(p&&p.tv)add(11*T,2*T,46,[120,160,255],.8);
    if(p&&p.o&&p.o.id=='desk')add(4*T,1*T,30,[140,190,255],.7);
    if(p&&p.cook)add(15*T+8,1*T,34,[255,150,60],.8);
    if(p&&p.grill)add(15*T+8,13*T,38,[255,140,50],.9);
    if(o('aquarium'))add(13*T+8,6*T,22,[110,200,255],.5);
    if(o('arcade'))add(o('arcade').x*T+8,o('arcade').y*T-4,22,[255,120,220],.5);
    if(!(p&&p.sleep))add(11*T+8,11*T+10,40,WARM,.7)}           // porch light by the front door
  if(scene=='office'){add(33*T+8,8*T-4,22,[255,120,220],.5);if(typeof truckOpen!='undefined'&&truckOpen())add(26*T,22*T,40,WARM,.8)}
  if(scene=='diner'){add(17*T,6*T+10,34,[255,120,170],.6);if(mode=='rush'||day&&S.min>=11*60&&S.min<14*60)add(11*T+8,6*T+6,44,[255,170,80],.7)}
  if(scene=='club'){const C=[[255,90,200],[90,200,255],[255,190,80]];for(let i=0;i<3;i++)add((9+i*5)*T+Math.sin(t*1.3+i*2)*28,3*T+Math.cos(t*.9+i)*10,40,C[i],.9);
    add(22*T,9*T,48,WARM,.7);add(3*T,11*T+8,34,[255,93,158],.7);for(const o of objs)if(/^(rt|ht|booth)/.test(o.id)){const d=o.draw==drawRoundTable?[8,2]:o.draw==drawHighTop?[8,-10]:[16,22];add(o.x*T+d[0],o.y*T+d[1],14,[255,190,110],.5)}
    add(1*T+8,12*T,24,[255,120,200],.6);add(12*T+8,12*T,16,[120,220,140],.35);add(22*T+8,3*T,26,WARM,.45)}
  if(scene=='mall7')for(let x=2;x<35;x+=4)add(x*T,4*T+8,26,[255,200,120],.6);
  return L}
function renderLighting(cx,cy){const k=nightK();if(!k||!pop.hidden)return; // skip while a full-screen window covers the world
  const night=.62*k,inside=interiorLight();
  LX.globalCompositeOperation='source-over';LX.clearRect(0,0,320,192);LX.fillStyle=`rgba(20,12,50,${night})`;LX.fillRect(0,0,320,192);
  LX.globalCompositeOperation='destination-out';
  if(inside){LX.globalAlpha=inside;LX.drawImage(indoorMask(),-cx,-cy);LX.globalAlpha=1}
  const L=pointLights();
  for(const [x,y,r,,,,a] of L){const sx=x-cx,sy=y-cy;if(sx<-r||sy<-r||sx>320+r||sy>192+r)continue;LX.globalAlpha=a;LX.drawImage(LIGHT_SPOT,sx-r,sy-r,r*2,r*2)}LX.globalAlpha=1;
  X0.setTransform(1,0,0,1,0,0);X0.drawImage(LM,0,0);
  X0.globalCompositeOperation='lighter';
  // Lamplight tint on lit interiors: warm at home, the diner and the club; cool fluorescent at the office and stores.
  if(inside>.3){const m=indoorMask(),col=scene=='office'||scene=='grocery'||scene.startsWith('mall')?'#b8d0ff':'#ffa860',key=col;
    if(!m._tint)m._tint={};if(!m._tint[key]){const c=document.createElement('canvas');c.width=m.width;c.height=m.height;const g=c.getContext('2d');g.drawImage(m,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);m._tint[key]=c}
    X0.globalAlpha=.09*k*inside;X0.drawImage(m._tint[key],-cx,-cy);X0.globalAlpha=1}
  for(const [x,y,r,R,Gc,B,a] of L){const sx=x-cx,sy=y-cy;if(sx<-r||sy<-r||sx>320+r||sy>192+r)continue;const q=r*.8;X0.globalAlpha=.22*a*k;X0.drawImage(glowSprite(R,Gc,B),sx-q,sy-q,q*2,q*2)}X0.globalAlpha=1;
  X0.globalCompositeOperation='source-over'}
