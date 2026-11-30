// NPC sprites built on Leo's ArtKit body: recolor skin, hair and clothes from each person's `look`,
// swap in a hairstyle head (long, curly, bald; short is Leo's own head) and add glasses or a mustache.
/* ---- colour ramps ---- */
const hx=h=>{h=h.replace('#','');if(h.length==3)h=h.split('').map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const toHex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mixC=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// Positive amounts lighten toward a warm highlight, negative ones darken toward a cool plum (hue-shifted shading).
function shade(hex,amt){const c=hx(hex);return toHex(amt>=0?mixC(c,[255,246,226],amt):mixC(c,[38,22,52],-amt))}
function npcPal(L){const k=L._pk||(L._pk=[L.skin,L.hair,L.s,L.sd,L.p].join());if(NPC_PALS[k])return NPC_PALS[k];
  const sd=L.sd&&L.sd!=L.s?L.sd:shade(L.s,-.22);
  return NPC_PALS[k]={1:shade(L.skin,.18),2:L.skin,3:shade(L.skin,-.2),4:shade(L.skin,-.55),
    h:shade(L.hair,.16),H:L.hair,r:shade(L.hair,-.42),R:shade(L.hair,-.62),
    t:shade(L.s,.16),T:L.s,u:sd,U:shade(sd,-.4),p:shade(L.p,.14),P:L.p,d:shade(L.p,-.4)}}
const NPC_PALS={},NPC_CACHE={},BODY_INFO={};
/* ---- compositing ---- */
// Where the head starts and where the shirt begins in a body frame (the head bobs a pixel while walking).
function bodyInfo(name){if(BODY_INFO[name])return BODY_INFO[name];const r=ART_SPRITES[name].rows;let top=0,neck=r.length;
  while(top<r.length&&/^\.+$/.test(r[top]))top++;for(let y=0;y<r.length;y++)if(/[tTuU]/.test(r[y])){neck=y;break}
  return BODY_INFO[name]={top,neck}}
const headDir=name=>name.includes('_up')?'up':name.includes('right')?'right':'down';
function npcCanvas(name,L,flip){const pal=npcPal(L),hs=L.hs||'short',dir=headDir(name),
    head=hs=='short'?null:'npc_head_'+hs+'_'+dir,key=[name,pal===undefined?'':L._pk,hs,L.glasses?1:0,L.stache?1:0,flip?1:0].join('|');
  if(NPC_CACHE[key])return NPC_CACHE[key];
  const sp=ART_SPRITES[name],c=document.createElement('canvas');c.width=sp.w;c.height=sp.h;const g=c.getContext('2d');
  g.drawImage(artCanvas(name,pal),0,0);
  const {top,neck}=bodyInfo(name),oy=top-1;
  if(head&&ART_SPRITES[head]){g.clearRect(0,0,sp.w,neck);g.drawImage(artCanvas(head,pal),0,oy)}
  if(dir!='up'){const side=dir=='right'?'right':'down';
    if(L.stache&&ART_SPRITES['npc_mustache_'+side])g.drawImage(artCanvas('npc_mustache_'+side,pal),0,oy);
    if(L.glasses&&ART_SPRITES['npc_glasses_'+side])g.drawImage(artCanvas('npc_glasses_'+side),0,oy)}
  let out=c;if(flip){out=document.createElement('canvas');out.width=sp.w;out.height=sp.h;const f=out.getContext('2d');f.translate(sp.w,0);f.scale(-1,1);f.drawImage(c,0,0)}
  return NPC_CACHE[key]=out}
// True when the ArtKit body (and this person's hairstyle, if not short) is available.
const npcArtReady=L=>typeof ART_SPRITES!='undefined'&&!!ART_SPRITES.leo_down_0&&(!L.hs||L.hs=='short'||!!ART_SPRITES['npc_head_'+L.hs+'_down']);
function drawNPCSprite(cx,fy,dir,kind,fr,L){
  const step=fr?[0,1,2][fr%3]:0,name=kind=='sit'&&dir=='down'?'leo_sit_down':'leo_'+(dir=='left'?'right':dir)+'_'+step;
  const c=npcCanvas(name,L,dir=='left'),x=Math.round(cx-8),y=Math.round(fy-22);
  // Seated facing away (at a desk or a counter): show head and torso only, the chair hides the legs.
  if(kind!='stand'&&kind!='sit'){const w=bodyInfo(name).neck+6;G.drawImage(c,0,0,c.width,w,x,y,c.width,w)}else G.drawImage(c,x,y)}
