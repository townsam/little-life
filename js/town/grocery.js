// FreshCo Market: a walkable grocery store. Fill a cart from the aisles, pay at the register, and the food goes home with you.
const GROCERY_MAP=(()=>{const W=30,row=f=>{let s='';for(let x=0;x<W;x++)s+=f(x);return s},r=['W'.repeat(W)];
  for(let y=1;y<=14;y++)r.push(row(x=>x==0||x==29?'W':y<=4&&x==26?'W':y==4&&x==28?'W':y==4&&x==27?'.':y<=3&&x>=27?'r':'v'));
  r.push(row(x=>x==14||x==15?'.':'W'));r.push('s'.repeat(W));r.push('k'.repeat(W));r.push('k'.repeat(W));r.push('R'.repeat(W));r.push('R'.repeat(W));return r})();
SC.grocery={map:GROCERY_MAP,objs:[],w:30,h:21,wins:[]};
Object.assign(PAPER,{v:'#d6e8c8'});
PARK.grocery={px:6*T,py:17*T,street:19*T,gx:9*T+8,gy:17*T+12};
function groceryDecor(){
  P(13*T-8,15*T+3,4*T+16,10,'#2b2b33');pixText('FRESHCO',15*T,15*T+6,'#7be08a',true);
  const signs=[[7,6,'#5fb7f0'],[17,6,'#e8564a'],[7,9,'#ffd23f'],[17,9,'#9b6fc9']];
  for(const [x,y,c] of signs){P(x*T+4,y*T-22,24,7,c);P(x*T+15,y*T-15,2,4,'#555')}
  for(let x=1;x<29;x++)if(x<11||x>17)P(x*T,14*T+14,16,2,'rgba(0,0,0,.06)')}

/* art */
// Aisle shelving built from tileable segments; each aisle recolours the five product colours (keys 1-5 and shades).
const SHELF_PALS={};function shelfPal(o){if(!o.pal)return null;const k=o.pal.slice(0,5).join();return SHELF_PALS[k]||(SHELF_PALS[k]=Object.fromEntries(o.pal.slice(0,5).flatMap((c,i)=>[[String(i+1),c],['!@#$%'[i],shade(c,-.38)]])))}
function drawShelf(o){const X=o.x*T,Y=o.y*T,v=shelfPal(o);for(let i=0;i<o.w;i++)drawSprite('grocery_shelf_'+(i==0?'l':i==o.w-1?'r':'m'),X+i*T,Y-8,v)}
function drawFreezer(o){const X=o.x*T,Y=o.y*T;for(let i=0;i<o.w;i++)drawSprite('grocery_freezer_'+(i==0?'l':i==o.w-1?'r':'m'),X+i*T,Y-12)}
function drawBakery(o){drawSprite('grocery_bakery',o.x*T,o.y*T-12)}
function drawProduce(o){drawSprite('grocery_produce',o.x*T,o.y*T)}
function drawSample(o){drawSprite('grocery_sample',o.x*T,o.y*T-2)}
function drawConveyor(o){const X=o.x*T,Y=o.y*T;drawSprite('grocery_checkout',X,Y-6);if(o.closed){P(X+9,Y+6,14,6,'#e04a3a');P(X+9,Y+6,14,1,'#ff7a6a');P(X+11,Y+8,10,1,'#fff');P(X+11,Y+10,7,1,'#fff')}else P(X+19,Y-5,10,4,(now*2|0)%4?'#7be08a':'#5fd37a')}
function drawCarts(o){drawSprite('grocery_carts',o.x*T,o.y*T-4)}

/* people */
const GSTAFF=[{id:'benny',name:'Benny',role:'Cashier',look:{skin:'#c68863',hair:'#1a1a1a',hs:'short',s:'#3fa88f',sd:'#2f8a72',p:'#2d2d38'},spot:[18,11,'down']},
 {id:'dot',name:'Dot',role:'Sample lady',look:{skin:'#f1c9a5',hair:'#b9b9b9',hs:'curly',s:'#e85a8a',sd:'#c94474',p:'#3a3f5c',glasses:1},spot:[8,11,'down']}];
const GSPOTS=[[6,7],[9,7],[16,7],[19,7],[6,10],[10,10],[15,10],[20,10],[25,8],[9,2],[12,2],[16,2],[3,2],[23,4]];
function groceryNPCs(){const L=GSTAFF.map(b=>{const [x,y,f]=b.spot;return Object.assign({},b,{x:x*T+8,y:y*T+12,dir:f,fr:0,wt:0,path:[],state:'seat',present:1,pose:poseAt(x,y,f),until:0,hold:0,next:null,staff:1})});
  for(let i=0;i<7;i++){const sh=pick(['#2f86c9','#e04a3a','#5fae6a','#ffd23f','#9b6fc9','#ececec','#e85a8a','#55606e']),a=S.min+(i<3?-1:i*6+Math.random()*20);
    L.push({id:'shop'+i,crowd:1,name:'Shopper',look:{skin:pick(['#f2c48d','#c68863','#8d5a3b','#e8b88a','#f1c9a5','#5e3a24']),hair:pick(['#1a1a1a','#4a2c1a','#d4a12e','#c4572a','#b9b9b9']),hs:pick(['short','long','curly','bald']),s:sh,sd:sh,p:pick(['#2d2d38','#3a3f5c','#55606e'])},
      arrive:a,leave:a+25+Math.random()*40,x:14*T+8,y:15*T-4,dir:'up',fr:0,wt:0,path:[],state:'away',present:0,pose:null,until:0,hold:0,next:null})}
  for(const n of L)if(n.crowd&&n.arrive<S.min){const [x,y]=pick(GSPOTS);n.present=1;n.x=x*T+8;n.y=y*T+12;n.state='shop';n.pose=poseAt(x,y,'up');n.until=S.min+5+Math.random()*10}
  return L}
function groceryThink(n){const t=S.min;if(n.hold||n.staff)return;
  if(n.state=='walk'){if(!n.path.length){n.state=n.next.state;n.pose=n.next.pose;n.until=n.next.until;if(n.state=='gone'){n.present=0;n.state='away';n.arrive=t+10+Math.random()*30;n.leave=n.arrive+25+Math.random()*40}}return}
  if(n.state=='away'){if(t>=n.arrive&&isOpen(PLACES.grocery)){n.present=1;n.x=14*T+8;n.y=15*T-4;const [x,y]=pick(GSPOTS);send(n,x,y,'shop',poseAt(x,y,'up'),t+5+Math.random()*10)}return}
  if(t>=n.leave){send(n,14,14,'gone',null,0);return}
  if(t>=n.until){const [x,y]=Math.random()<.2?[17,13]:pick(GSPOTS);send(n,x,y,'shop',poseAt(x,y,'up'),t+4+Math.random()*10)}}

/* the cart */
const GITEMS={
 pantry:{n:'Groceries for one meal',c:6,give:()=>S.pantry=(S.pantry||0)+1},
 dairy:{n:'Milk, eggs and butter (one meal)',c:6,give:()=>S.pantry=(S.pantry||0)+1},
 bulk:{n:'Big haul (five meals)',c:26,give:()=>S.pantry=(S.pantry||0)+5},
 snacks:{n:'Snacks (three)',c:6,give:()=>S.snacks=(S.snacks||0)+3},
 veg:{n:'Fresh veggies (two)',c:5,give:()=>S.veg+=2},
 pizza:{n:'Frozen pizza (two servings)',c:7,give:()=>S.left=Math.min(6,S.left+2)},
 gourmet:{n:'Gourmet ingredients',c:12,give:()=>S.gourmet=(S.gourmet||0)+1}};
let cart=[];
const cartTotal=()=>cart.reduce((a,k)=>a+GITEMS[k].c,0);
function addCart(k){const i=GITEMS[k];if(S.money<cartTotal()+i.c){toast(`You can’t afford that. Your cart is already $${cartTotal()}.`);return}cart.push(k);sfx('blip');toast(`Added to cart: ${i.n} ($${i.c}). Cart: $${cartTotal()}.`)}
function checkout(){if(!cart.length)return;const t=cartTotal(),n=cart.length;S.money-=t;for(const k of cart)GITEMS[k].give();cart=[];guy.carry='groceries';sfx('coin');
  toast(`Paid $${t} for ${n} item${n>1?'s':''}. Benny: “${pick(['Have a good one!','Paper or plastic? Kidding, it’s all paper.','Don’t forget, pies are half off Tuesdays.','See you next time!'])}”`)}
const cartItem=(k,extra)=>{const i=GITEMS[k],poor=S.money<cartTotal()+i.c;return[`Put in cart: ${i.n} ($${i.c})`+(extra||'')+(poor?" (can't afford)":''),()=>groceryActs.pick(k),poor]};

/* objects */
const GO=id=>SC.grocery.objs.find(o=>o.id==id);
SC.grocery.objs.push(
 {id:'bakery',n:'Bakery',x:1,y:1,w:4,h:1,st:[3,2],tall:1,draw:drawBakery,menu:()=>[buy('Buy a pastry and eat it in the café',4,groceryActs.pastry),buy('Coffee to go',3,groceryActs.coffee)]},
 {id:'gtable',n:'Café table',x:1,y:4,w:2,h:1,st:[1,5],draw:drawTable,menu:()=>[['Sit for a minute',groceryActs.sit]]},
 {id:'freezer',n:'Freezers',x:6,y:1,w:6,h:1,st:[9,2],tall:1,draw:drawFreezer,menu:()=>[cartItem('pizza')]},
 {id:'dairy',n:'Dairy case',x:13,y:1,w:5,h:1,st:[15,2],tall:1,draw:drawFreezer,menu:()=>[cartItem('dairy')]},
 {id:'shelfa',n:'Aisle 1: Pantry staples',x:4,y:6,w:7,h:1,st:[7,7],tall:1,pal:['#c8843a','#e8b86a','#e04a3a','#f4f0e6','#5fae6a'],draw:drawShelf,menu:()=>[cartItem('pantry')]},
 {id:'shelfb',n:'Aisle 2: Snacks and drinks',x:14,y:6,w:7,h:1,st:[17,7],tall:1,pal:['#e04a3a','#ffd23f','#5fb7f0','#e85a8a','#7be08a'],draw:drawShelf,menu:()=>[cartItem('snacks')]},
 {id:'shelfc',n:'Aisle 3: Spices and specialty',x:4,y:9,w:7,h:1,st:[7,10],tall:1,pal:['#b5523b','#8a5a32','#ffd23f','#3f8f3f','#c0392b'],draw:drawShelf,
  menu:()=>[cookSkill()>=2?cartItem('gourmet',' (next home meal is a feast)'):['Gourmet ingredients (needs cooking skill 2)',()=>null,true]]},
 {id:'shelfd',n:'Aisle 4: Bulk and household',x:14,y:9,w:7,h:1,st:[17,10],tall:1,pal:['#9aa3ab','#f4f0e6','#5fb7f0','#c9d3da','#e8a050'],draw:drawShelf,menu:()=>[cartItem('bulk')]},
 {id:'produce',n:'Produce',x:23,y:6,w:3,h:2,st:[24,8],draw:drawProduce,menu:()=>[cartItem('veg')]},
 {id:'sample',n:'Free samples',x:7,y:12,w:2,h:1,st:[7,13],draw:drawSample,menu:()=>[['Try a free sample',groceryActs.sample,!!(GROCERY.sampled===S.day)]]},
 {id:'register',n:'Checkout',x:17,y:12,w:2,h:1,st:[17,13],draw:drawConveyor,menu:()=>[[cart.length?`Pay for your cart ($${cartTotal()})`:'Your cart is empty',groceryActs.pay,!cart.length],...(cart.length?[['Put everything back',groceryActs.empty]]:[])]},
 {id:'register2',n:'Checkout (closed)',x:22,y:12,w:2,h:1,draw:drawConveyor,closed:1},
 {id:'carts',n:'Carts',x:10,y:14,w:2,h:1,draw:drawCarts},
 {id:'gtoilet',n:'Toilet',x:27,y:1,w:1,h:1,st:[27,2],draw:drawStall,menu:o=>[['Use the toilet',()=>oacts.toilet(o)]]},
 {id:'gsink',n:'Sink',x:28,y:1,w:1,h:1,st:[28,2],tall:1,draw:drawSink,menu:()=>[['Wash hands',groceryActs.wash]]},
 {id:'gplant1',n:'Plant',x:1,y:14,w:1,h:1,draw:drawPlant},{id:'gplant2',n:'Plant',x:28,y:14,w:1,h:1,draw:drawPlant},
 {id:'glamp1',n:'Lamp',x:1,y:16,w:1,h:1,draw:drawLamp,lamp:1},{id:'glamp2',n:'Lamp',x:28,y:16,w:1,h:1,draw:drawLamp,lamp:1},
 {id:'mycar',n:'Your car',x:6,y:17,w:3,h:2,st:[9,17],draw:drawMyCar,menu:()=>cart.length?[['Pay for your cart before you leave',()=>null,true]]:[['Drive home',()=>groceryActs.leave(false)],['Drive home yourself (driving game)',()=>groceryActs.leave(true)],mapItem()]},
 {id:'gp1',x:12,y:17,w:3,h:2,c:'#5fae6a',cd:'#3f8f3f',draw:drawParked},{id:'gp2',x:18,y:17,w:3,h:2,c:'#ececec',cd:'#c0c0c0',draw:drawParked},{id:'gp3',x:24,y:17,w:3,h:2,c:'#9b6fc9',cd:'#7d55a8',draw:drawParked});

const GROCERY={sampled:0,at:0};
const GSRC={pantry:'shelfa',dairy:'dairy',bulk:'shelfd',snacks:'shelfb',veg:'produce',pizza:'freezer',gourmet:'shelfc'};
const groceryActs={
 pick:k=>{const o=GO(GSRC[k]);return A('Shop',[go(o),use(o,{face:'up',dur:2,fx:{fun:.2},end:()=>addCart(k)})])},
 pay:()=>{const r=GO('register');return A('Check out',[go(r),use(r,{face:'up',dur:4,end:checkout})])},
 empty:()=>A('Put it all back',[{t:'fn',f:()=>{cart=[];toast('You put everything back on the shelves.')}}]),
 pastry:()=>{const b=GO('bakery'),t=GO('gtable');return A('Pastry',[go(b),use(b,{face:'up',dur:2,end:()=>{S.money-=4;guy.carry='snack'}}),go(t),use(t,{pose:'sitUp',eat:1,dur:10,fx:{hunger:2.4,fun:.8},end:()=>guy.carry=null})])},
 coffee:()=>{const b=GO('bakery');return A('Coffee to go',[go(b),use(b,{face:'up',dur:2,end:()=>{S.money-=3;guy.carry='mug'}}),use(b,{face:'down',dur:5,fx:{energy:1.6,fun:.3,bladder:-1.2},end:()=>guy.carry=null})])},
 sit:()=>{const t=GO('gtable');return A('Take a seat',[go(t),use(t,{pose:'sitUp',dur:10,fx:{energy:.3}})])},
 sample:()=>{const s=GO('sample');return A('Free sample',[go(s),use(s,{face:'up',dur:3,fx:{hunger:2,fun:1,social:1.5},end:()=>{GROCERY.sampled=S.day;toast(`Dot: “${pick(['Try the pepper jack. It has a kick!','Fresh from the oven, hon.','That’s our new salsa. Mild, I promise.'])}”`)}})])},
 wash:()=>{const s=GO('gsink');return A('Wash hands',[go(s),use(s,{dur:3,fx:{hygiene:3}})])},
 leave:game=>{const c=GO('mycar');return A('Head home',[go(c),{t:'fn',f:()=>{if(cart.length){toast('Pay for your cart first.');return 'abort'}startLeave(game,'home')}}])}};

PLACES.grocery={n:'FreshCo Market',scene:'grocery',open:7*60,close:22*60,mins:15,d:'The neighborhood grocery store. Cheaper than delivery: stock up on meals, snacks, veggies and frozen pizza.',
 npcs:groceryNPCs,arrive:late=>{cart=[];arrivePlace('grocery',late);GROCERY.at=S.min},
 arrived:()=>toast('Welcome to FreshCo! Grab what you need from the aisles, then pay at the register by the door.'),
 tick:(gm,before,d)=>{for(const n of npcs){if(!n.hold)moveNPC(n,d);groceryThink(n)}const c=PLACES.grocery.close;
   if(before<c-30&&S.min>=c-30)toast('Attention shoppers: FreshCo closes in 30 minutes.');
   if(before<c&&S.min>=c){if(cart.length){toast('The store is closed. Benny rings you up on the way out.');checkout()}else toast('The store is closed. Time to head home.');if(S.free){cancelAll();const a=groceryActs.leave(false);a.auto=1;queue.push(a)}}},
 auto:()=>{idle=0;const n=S.need,q=a=>{a.auto=1;queue.push(a)};
   if(n.bladder<30)return q(oacts.toilet(GO('gtoilet')));if(n.hunger<30&&S.money>=4)return q(groceryActs.pastry());if(n.energy<25&&S.money>=3)return q(groceryActs.coffee());
   if(n.hygiene<25)return q(groceryActs.wash());
   if(cart.length)return q(groceryActs.pay());
   if(GROCERY.sampled!==S.day)return q(groceryActs.sample());
   if(!S.pantry&&S.money>=40)return q(groceryActs.pick('pantry'));
   if(S.min>=GROCERY.at+60)return q(groceryActs.leave(false));
   const [x,y]=pick(GSPOTS);q(acts.walk(x,y))},
 today:()=>{const row=(a,b,c)=>`<li class="${c||''}"><span>${a}</span><small>${b}</small></li>`;
   return(cart.length?cart.map(k=>row(GITEMS[k].n,'$'+GITEMS[k].c)).join('')+row('<b>Total</b>',`<b>$${cartTotal()}</b>`):row('Your cart is empty','pick things off the shelves'))+
     row('At home',`${S.pantry||0} meals · ${S.snacks||0} snacks · ${S.veg} veggies`)+row('Store hours',`${fmtTime(PLACES.grocery.open)}–${fmtTime(PLACES.grocery.close)}`)},
 objective:()=>{if(cart.length)return{o:GO('register'),text:`Pay for your cart at the register ($${cartTotal()}).`};if(S.min>=PLACES.grocery.close-30)return{o:GO('mycar'),text:'The store is closing. Head to your car.'};return null},
 npcMenu:n=>[[n.staff?'Chat':'Say hi',()=>A('Chat',[{t:'fn',f:()=>{const L=n.id=='benny'?['Busy day. Everybody wants avocados.','I’m saving up for a guitar.','Aisle three has the good hot sauce.']:n.id=='dot'?['I’ve been handing out samples for twenty years.','Don’t tell anyone, but the cheese is the best one.']:['Have you seen the price of eggs?','Excuse me, just grabbing the cereal.','This store has everything.'];toast(`${n.staff?n.name:'Shopper'}: “${pick(L)}”`);S.need.social=clamp(S.need.social+4)}}])]]};
