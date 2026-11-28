// Start the game: initial scene, autosave and the frame loop.
setSpeed(1);setScene('home');
setInterval(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},5000);
let last=performance.now(),ht=0;
function frame(t){const dt=Math.min(.05,(t-last)/1000);last=t;now+=dt;
  if(mode=='play'){tick(dt);if(speed)spawn()}else updateDrive(dt);
  if(cam.follow){const [tx,ty]=camTarget(),k=Math.min(1,dt*6);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k}
  for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt}parts=parts.filter(q=>q.l>0);if(mark&&(mark.l-=dt)<=0)mark=null;
  if(mode=='cut')drawCut();else if(mode=='dgame')drawDG();else draw();ht+=dt;if(ht>.2){ht=0;hud()}
  requestAnimationFrame(frame)}
{const [tx,ty]=camTarget();cam.x=tx;cam.y=ty}
hud();requestAnimationFrame(frame);
toast(`Meet ${S.name}. Click the fridge, bed, TV or wardrobe.`);
