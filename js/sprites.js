// Pixel-art helpers: icons, heads, held items and the character sprite (Leo and NPCs).
/* ---------- drawing helpers ---------- */
function icon(k,x,y,g){const rows=ICON[k];for(let j=0;j<7;j++)for(let i=0;i<7;i++){const ch=rows[j][i];if(ch!='.'){g.fillStyle=PAL[ch];g.fillRect(x+i,y+j,1,1)}}}
function head(cx,ht,dir,closed){const L=LK,hs=L?L.hs:'short',H=L?L.hair:HAIR,K=L?L.skin:SKIN,lg=hs=='long';
  if(!L&&closed&&dir=='down'&&typeof ART_SPRITES!='undefined'&&ART_SPRITES.leo_head_closed){drawSprite('leo_head_closed',cx-8,ht-3);HEAD=[cx,ht-2];return}
  P(cx-3,ht,6,7,K);
  if(dir=='up'){if(hs=='bald'){P(cx-4,ht+1,8,4,H);P(cx-3,ht-1,6,2,K)}else P(cx-4,ht-1,8,lg?10:7,H);if(hs=='curly')P(cx-5,ht-2,10,5,H);P(cx-3,ht+6,6,1,'rgba(0,0,0,.15)')}
  else if(dir=='down'){if(hs=='bald'){P(cx-4,ht+1,1,3,H);P(cx+3,ht+1,1,3,H)}else{P(cx-4,ht-1,8,3,H);P(cx-4,ht+2,1,lg?7:3,H);P(cx+3,ht+2,1,lg?7:3,H);if(hs=='curly'){P(cx-5,ht-2,10,3,H);P(cx-5,ht,1,4,H);P(cx+4,ht,1,4,H)}}
    if(closed){P(cx-2,ht+4,2,1,EYE);P(cx+1,ht+4,2,1,EYE)}else{P(cx-2,ht+3,1,2,EYE);P(cx+1,ht+3,1,2,EYE);P(cx-1,ht+5,2,1,L?'#b5523b':moodVal()>=45?'#c0553f':'#7a3a2a')}
    if(L&&L.glasses&&!closed){P(cx-3,ht+3,3,1,'#222');P(cx,ht+3,3,1,'#222')}}
  else{const l=dir=='left';if(hs!='bald')P(cx-4,ht-1,8,3,H);P(l?cx+1:cx-4,ht+1,3,lg?7:4,H);P(l?cx-2:cx+1,ht+3,1,2,EYE);P(l?cx-4:cx+3,ht+3,1,1,K)}
  HEAD=[cx,ht];
}
let LK=null;
function carryItem(x,y){const c=guy.carry;
  if(c=='groceries'){P(x-3,y,7,5,'#c8a26a');P(x-2,y-2,2,2,'#6fbf4a');P(x+1,y-2,2,2,'#e04a3a')}
  else if(c=='plate'){P(x-4,y+1,9,2,'#fff');P(x-2,y,5,1,'#e8a040')}
  else if(c=='snack'){P(x-1,y,3,3,'#e04a3a');P(x,y-1,1,1,'#4f8a2e')}
  else if(c=='book'){P(x-2,y,5,4,'#4f86c9');P(x-2,y,1,4,'#2f5f99')}
  else if(c=='mug'){P(x-1,y,4,4,'#fff');P(x,y,2,1,'#6b3e1e');P(x+3,y+1,1,2,'#fff')}
  else if(c=='papers'){P(x-3,y-1,7,6,'#fff');P(x-2,y,5,1,'#bbb');P(x-2,y+2,4,1,'#bbb')}}
function lying(lx,ly){const o=OUT[S.outfit];
  if(typeof ART_SPRITES!='undefined'&&ART_SPRITES.leo_lie){drawSprite('leo_lie',lx+3,ly-3,'leo_out_'+S.outfit);HEAD=[lx+7,ly-1];return}
  P(lx,ly+1,2,5,HAIR);P(lx+2,ly,5,7,SKIN);P(lx+1,ly,3,2,HAIR);P(lx+4,ly+3,2,1,EYE);
  P(lx+7,ly,13,7,o.s);P(lx+7,ly+5,13,2,o.sd);P(lx+9,ly+3,8,1,o.sd);P(lx+20,ly+1,12,5,o.p);P(lx+32,ly+1,2,5,SHOE);
  HEAD=[lx+4,ly]}
function drawGuy(cx,fy,dir,kind,fr,guitar,look){
  const o=look||OUT[S.outfit],SK=look?look.skin:SKIN,cr=look?null:guy.carry,side=dir=='left'||dir=='right';
  if(kind=='lie'){P(cx-17,fy-1,34,3,'rgba(0,0,0,.2)');lying(cx-17,fy-7);return}
  if(look&&typeof npcArtReady!='undefined'&&npcArtReady(look)){const bt=fy-(kind=='stand'?12:11);drawNPCSprite(cx,fy,dir,kind,fr,look);
    if(o.tie&&dir=='down'){P(cx-1,bt,2,1,'#fff');P(cx,bt+1,1,4,'#c0392b')}HEAD=[cx,bt-7];return}
  if(!look&&typeof ART_SPRITES!='undefined'&&ART_SPRITES.leo_down_0){
    const bt=fy-(kind=='stand'?12:11),out='leo_out_'+S.outfit;
    if(guitar&&ART_SPRITES.leo_guitar_0){
      drawSprite('leo_guitar_'+((now*6|0)%2),cx-10,fy-22,out);
      HEAD=[cx,bt-7];return}
    if(dir=='up'&&cr)carryItem(cx,bt+2);
    const p=guy.pose,busy=p&&dir=='up'&&kind=='stand'&&!fr&&(p.chop||p.cook||p.tinker||p.grill||p.water||p.wash||(p.o&&(p.o.id=='sink'||p.o.id=='osink'||p.o.id.startsWith('plot'))));
    if(busy&&ART_SPRITES.leo_busy_up_0){
      drawSprite('leo_busy_up_'+((now*6|0)%2),cx-8,fy-22,out);
      HEAD=[cx,bt-7];return}
    const step=fr?(guy.path.length?[1,0,2,0][(guy.wt*8|0)%4]:fr):0;
    const fn=kind=='sit'&&dir=='down'?'leo_sit_down':'leo_'+(dir=='left'?'right':dir)+'_'+step;
    drawSprite(fn,cx-8,fy-22,out,dir=='left');
    if(o.tie&&dir=='down'){P(cx-1,bt,2,1,'#fff');P(cx,bt+1,1,4,'#c0392b')}
    HEAD=[cx,bt-7];
    if(dir!='up'&&cr)carryItem(cx+(dir=='left'?-3:dir=='right'?3:0),bt+3);
    return}
  P(cx-5,fy-1,10,2,'rgba(0,0,0,.22)');
  const bt=fy-(kind=='stand'?12:11);
  if(kind=='stand'){
    if(side){const a=fr==1?-1:fr==2?1:0,s=dir=='left'?-1:0;P(cx-2+a,fy-6,2,5,o.p);P(cx-a,fy-6,2,5,o.p);P(cx-2+a+s,fy-2,3,2,SHOE);P(cx-a+s,fy-2,3,2,SHOE)}
    else{const a=fr==1?-1:0,b=fr==2?-1:0;P(cx-3,fy-6+a,2,5,o.p);P(cx+1,fy-6+b,2,5,o.p);P(cx-3,fy-2+a,2,2,SHOE);P(cx+1,fy-2+b,2,2,SHOE)}
  }else if(kind=='sit'){P(cx-3,fy-5,6,3,o.p);P(cx-3,fy-3,2,2,o.p);P(cx+1,fy-3,2,2,o.p);P(cx-3,fy-1,2,1,SHOE);P(cx+1,fy-1,2,1,SHOE)}
  if(dir=='up'&&cr)carryItem(cx,bt+2);
  const tw=side?6:8,tx=cx-tw/2;
  P(tx,bt,tw,7,o.s);P(tx,bt+5,tw,2,o.sd);
  if(o.pj)for(let i=bt+1;i<bt+7;i+=2)P(tx,i,tw,1,'#b8afef');
  if(o.tie&&dir=='down'){P(cx-2,bt,4,1,'#fff');P(cx,bt+1,1,4,'#c0392b')}
  if(o.hood){if(dir=='up')P(cx-3,bt-1,6,3,o.sd);else if(dir=='down')P(cx-2,bt+3,4,2,o.sd)}
  if(side){const ax=cx+(dir=='left'?-1:-1)+(fr==1?-1:fr==2?1:0);P(ax,bt+1,2,4,o.sd);P(ax,bt+5,2,1,SK)}
  else{P(cx-5,bt+1,1,4,o.s);P(cx+4,bt+1,1,4,o.s);P(cx-5,bt+5,1,1,SK);P(cx+4,bt+5,1,1,SK)}
  LK=look||null;head(cx,bt-7,dir,false);LK=null;
  if(dir!='up'&&cr)carryItem(cx+(dir=='left'?-3:dir=='right'?3:0),bt+3);
  if(guitar){P(cx-1,bt+2,7,5,'#c47a2c');P(cx,bt+3,5,3,'#d98f3e');P(cx+2,bt+3,1,2,'#3a1f0d');P(cx-7,bt+1,6,2,'#6b3e1e');P(cx-9,bt,2,3,'#4a2a14');P(cx+2,bt+4+((now*8|0)%2),2,1,SK)}
}
