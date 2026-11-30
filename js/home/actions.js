// Things Leo can do at home (each action is a list of walk/use/fn steps).
/* ---------- actions ---------- */
const O=id=>objs.find(o=>o.id==id);
const A=(label,steps)=>({label,steps,i:0,el:0});
const go=o=>({t:'go',x:o.st[0],y:o.st[1]});
const use=(o,p)=>Object.assign({t:'use',o,dur:5,fx:{},face:'up'},p);
const useVeg=eat=>{if(S.veg>0){S.veg--;eat.fx.hunger+=.6;eat.fx.fun+=.25;toast('Using fresh veggies from the garden.')}};
const buy=(label,cost,fn)=>[`${label} ($${cost})`+(S.money<cost?" (can't afford)":''),fn,S.money<cost];
const say=m=>({t:'fn',f:()=>toast(m.replace('%',S.name))});
const acts={
 sleep:()=>{const b=O('bed');return A('Sleep',[go(b),use(b,{hide:1,sleep:1,dur:900,fx:{energy:.22},until:()=>S.need.energy>=100}),say('% wakes up feeling rested.')])},
 nap:()=>{const b=O('bed');return A('Nap',[go(b),use(b,{hide:1,sleep:1,dur:60,fx:{energy:.28}})])},
 pc:()=>{const d=O('desk');return A('Play video games',[go(d),use(d,{pose:'sitUp',pc:1,dur:75,fx:{fun:1.2,energy:-.03},until:()=>S.need.fun>=100})])},
 dress:i=>{const w=O('wardrobe');return A('Change: '+OUT[i].n,[go(w),use(w,{open:1,dur:4,at:[96,44],end:()=>{S.outfit=i;puff(96,30)}})])},
 shower:()=>{const s=O('shower');return A('Take a shower',[go(s),use(s,{hide:1,dur:25,fx:{hygiene:4.5},until:()=>S.need.hygiene>=100}),say('% is squeaky clean.')])},
 wash:()=>{const s=O('sink');return A('Wash hands',[go(s),use(s,{dur:3,fx:{hygiene:3}})])},
 toilet:()=>{const t=O('toilet');return A('Use the toilet',[go(t),use(t,{pose:'sit',face:'down',at:[104,125],over:1,dur:7,fx:{bladder:16},until:()=>S.need.bladder>=100})])},
 read:()=>{const s=O('shelf'),c=O('couch');return A('Read a book',[go(s),use(s,{dur:2,end:()=>guy.carry='book'}),go(c),use(c,{hide:1,sit:1,read:1,dur:45,fx:{fun:.8},start:()=>guy.carry=null,until:()=>S.need.fun>=100})])},
 tv:()=>{const c=O('couch');return A('Watch TV',[go(c),use(c,{hide:1,sit:1,tv:1,dur:90,fx:{fun:1.1},until:()=>S.need.fun>=100})])},
 couchNap:()=>{const c=O('couch');return A('Couch nap',[go(c),use(c,{hide:1,nap:1,sleep:1,dur:45,fx:{energy:.26}})])},
 water:o=>A('Water the plant',[go(o),use(o,{dur:3,face:o.face||'up',fx:{fun:.6}})]),
 guitar:()=>{const g=O('guitar');return A('Play guitar',[go(g),use(g,{pose:'sit',face:'down',guitar:1,skill:.012,dur:50,fx:{fun:1},until:()=>S.need.fun>=100})])},
 snack:()=>{const f=O('fridge');return A('Grab a snack',[go(f),use(f,{open:1,dur:3,end:()=>{guy.carry='snack';if(S.snacks>0)S.snacks--;else S.money-=3}}),use(f,{face:'down',dur:8,fx:{hunger:2.2},end:()=>guy.carry=null})])},
 meal:()=>{const f=O('fridge'),c=O('counter'),s=O('stove'),t=O('table'),ck=cookSkill(),eat=use(t,{pose:'sitUp',eat:1,dur:25,fx:{hunger:2.6+ck*.06,fun:.15+ck*.03},start:()=>guy.carry=null});return A('Cook a meal',[go(f),use(f,{open:1,dur:4,end:()=>{guy.carry='groceries';if(S.pantry>0)S.pantry--;else S.money-=10;useVeg(eat);if(S.gourmet>0){S.gourmet--;eat.fx.hunger+=.6;eat.fx.fun+=.8;addCookSkill(.15);toast('Cooking with the gourmet ingredients. This one will be a feast.')}}}),go(c),use(c,{chop:1,dur:12-ck*.6,cskill:.008,start:()=>guy.carry=null}),go(s),use(s,{cook:1,cskill:.01,dur:(UP('stove')?10:18)-ck*.5,end:()=>{guy.carry='plate';S.left=Math.min(3,S.left+1)}}),go(t),eat,say('% made a tasty meal and saved leftovers.')])},
 grill:()=>{const f=O('fridge'),g=O('grill'),t=O('picnic'),ck=cookSkill(),eat=use(t,{pose:'sitUp',at:[264,257],eat:1,dur:25,fx:{hunger:2.7+ck*.06,fun:.5+ck*.03},start:()=>guy.carry=null});return A('Grill a meal',[go(f),use(f,{open:1,dur:4,end:()=>{guy.carry='groceries';S.money-=12;useVeg(eat)}}),go(g),use(g,{grill:1,dur:22-ck*.8,cskill:.01,fx:{fun:.4},start:()=>guy.carry=null,end:()=>guy.carry='plate'}),go(t),eat,say('Nothing beats a backyard cookout.')])},
 yardSit:()=>{const t=O('picnic');return A('Enjoy the yard',[go(t),use(t,{pose:'sitUp',at:[264,257],dur:30,fx:{fun:.6}})])},
 hammock:()=>{const h=O('hammock');return A('Relax in the hammock',[go(h),use(h,{hide:1,rest:1,dur:50,fx:{energy:.2,fun:.5}})])},
 washCar:()=>{const c=O('car');return A('Wash the car',[go(c),use(c,{face:'right',wash:1,dur:15,fx:{fun:.6,hygiene:-.4},end:()=>{S.shine=100}}),say('The car is sparkling.')])},
 carMusic:()=>{const c=O('car');return A('Music in the car',[go(c),use(c,{hide:1,music:1,dur:40,fx:{fun:1},until:()=>S.need.fun>=100})])},
 tinker:()=>{const b=O('bench');return A('Tinker',[go(b),use(b,{tinker:1,dur:45,fx:{fun:1,energy:-.05},until:()=>S.need.fun>=100})])},
 plant:o=>A('Plant veggies',[go(o),use(o,{dur:6,fx:{fun:.3,hygiene:-.4},end:()=>{if(S.money<4){toast('Out of money for seeds.');return}S.money-=4;Object.assign(S.plots[o.i],{s:0,g:0,w:60})}})]),
 plantAll:list=>A('Plant the garden',list.flatMap(o=>[go(o),use(o,{dur:6,fx:{fun:.3,hygiene:-.4},end:()=>{if(S.money<4){toast('Out of money for seeds.');return}S.money-=4;Object.assign(S.plots[o.i],{s:0,g:0,w:60})}})])),
 waterSome:list=>A(list.length>1?'Water the garden':'Water a plot',list.flatMap(o=>[go(o),use(o,{dur:2,water:1,end:()=>{S.plots[o.i].w=100}})])),
 harvest:o=>A('Harvest',[go(o),use(o,{dur:4,fx:{fun:.5},end:()=>{S.plots[o.i]={s:-1,g:0,w:0};S.veg+=2;toast(`${S.name} picked fresh veggies (+2).`)}})]),
 mail:()=>{const m=O('mailbox');return A('Check the mail',[go(m),use(m,{face:'right',dur:3,end:()=>{toast(S.mail?MAILS[Math.random()*MAILS.length|0]:'The mailbox is empty.');if(S.mail)S.need.fun=clamp(S.need.fun+4);S.mail=false}})])},
 leftovers:()=>{const f=O('fridge'),t=O('table');return A('Eat leftovers',[go(f),use(f,{open:1,dur:3,end:()=>{if(S.left>0){S.left--;guy.carry='plate'}}}),go(t),use(t,{pose:'sitUp',eat:1,dur:18,fx:{hunger:3},start:()=>guy.carry=null})])},
 sit:()=>{const t=O('table');return A('Sit and relax',[go(t),use(t,{pose:'sitUp',dur:20,fx:{fun:.25}})])},
 mop:o=>A('Mop up the puddle',[go(o),use(o,{face:'down',dur:8,end:()=>removePuddle(o)})]),
 walk:(x,y)=>A('Walk',[{t:'go',x,y}])
};
