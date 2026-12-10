// Constants, world map, game state and saving.
const cv=document.getElementById('c'),X0=cv.getContext('2d');
const T=16;let WW=32,WH=23;
const mkBG=(w,h)=>{const c=document.createElement('canvas');c.width=w*T;c.height=h*T;return c};let bg=mkBG(32,23),BG=bg.getContext('2d');
let G=X0;
const P=(x,y,w,h,c)=>{G.fillStyle=c;G.fillRect(Math.round(x),Math.round(y),w,h)};
const YARD="F"+"y".repeat(10)+"p"+"y".repeat(9)+"ddddd"+"yyyyy"+"F";
const HOME_MAP=["WWWWWWWWWWWWWWWWWWWW"+"WWWWWWWW"+"FFFF","WffffffWccccccWttttW"+"gggggggW"+"yyyF","WffffffWccccccWttttW"+"gggggggW"+"yyyF","WffffffWccccccWttttW"+"gggggggW"+"yyyF","Wffffff.cccccc.ttttW"+"gggggggW"+"yyyF","WffffffWccccccWtttt."+"gggggggW"+"yyyF","WWW.WWWWccccccWttttW"+"gggggggW"+"yyyF","WbbbbbbWccccccWttttW"+"gggggggW"+"yyyF","Wbbbbbb.ccccccWttttW"+"gggggggW"+"yyyF","WbbbbbbWccccccWttttW"+"WoooooWW"+"yyyF","WbbbbbbWcccccc.ttttW"+"ydddddyy"+"yyyF","WWWWWWWWWWW.WWWWWWWW"+"ydddddyy"+"yyyF",YARD,YARD,YARD,YARD,YARD,YARD,YARD,YARD,"s".repeat(32),"R".repeat(32),"R".repeat(32)];
let MAP=HOME_MAP;
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const cam={x:0,y:0,follow:true};
const HAIR='#4a2c1a',SKIN='#f2c48d',EYE='#2a1a14',SHOE='#2b2430';
const OUT=[{n:'Everyday tee',s:'#2f86c9',sd:'#226a9f',p:'#3a3f5c'},{n:'Work shirt & tie',s:'#f1f1f1',sd:'#c9ced6',p:'#2d2d38',tie:1},{n:'Cosy hoodie',s:'#e2683c',sd:'#b84f28',p:'#55606e',hood:1},{n:'Pajamas',s:'#9b8fe0',sd:'#7d70c8',p:'#8b7fd6',pj:1}];
const NEEDS=[{k:'hunger',n:'Hunger',c:'#f0a23b',d:.11},{k:'energy',n:'Energy',c:'#5fb7f0',d:.075},{k:'fun',n:'Fun',c:'#f25f9a',d:.09},{k:'hygiene',n:'Hygiene',c:'#5fd3b4',d:.06},{k:'bladder',n:'Bladder',c:'#c8d94a',d:.13},{k:'social',n:'Social',c:'#b28cff',d:.05}];
const WARN={hunger:"I'm starving!",energy:"So... sleepy...",fun:"I'm sooo bored.",hygiene:"I really need a shower.",bladder:"Gotta go, gotta go!"};
const ICON={hunger:["...##..","..####.","..####.","...###.","..w.#..",".ww....","w......"],energy:["bbbbbb.","....bb.","...bb..","..bb...",".bb....","bbbbbb.","......."],fun:["...y...","..yyy..","yyyyyyy",".yyyyy.","..yyy..",".yy.yy.",".y...y."],hygiene:[".g..g..","g..g..g",".g..g..","g..g..g",".g..g..","g..g..g","......."],social:[".ppppp.","ppppppp","ppppppp","ppppppp",".ppppp.","..pp...",".p....."],bladder:["...b...","..bbb..","..bbb..",".bbbbb.",".bbwbb.","..bbb..","......."]};
const PAL={'#':'#c8743a','w':'#c9bfa9','b':'#3d7fd1','y':'#f0b400','g':'#5a9a3a','p':'#9b6fc9'};
// Three save slots; slot 1 keeps the original key so old saves load.
const SLOT=(()=>{try{return Math.min(3,Math.max(1,+localStorage.getItem('ll-slot')||1))}catch(e){return 1}})(),KEY=SLOT>1?'littlelife-v1-s'+SLOT:'littlelife-v1';
const fresh=()=>({need:{hunger:75,energy:80,fun:65,hygiene:70,bladder:60,social:70},min:8*60,day:1,outfit:0,name:'Leo',left:0,free:true,puddles:[],plots:Array.from({length:6},()=>({s:-1,g:0,w:0})),veg:0,shine:70,mail:true,money:150,job:null,worked:0,lunch:0,deco:{},rel:{priya:10,dana:10,marcus:10,gus:10,rosa:15,boss:20,jax:20,mia:20,dee:20,lou:15,rita:20,theo:10,hank:10},skill:0,cskill:0,pantry:0,snacks:0,gourmet:0,songs:[],fans:0,owned:{},bills:[],powerOff:0,lastBill:0});
const MAILS=['A postcard from Grandma. She says hi.','A coupon for 10% off pizza. Tempting.','A seed catalog. The garden wants more tomatoes.','Nothing but junk mail.','A flyer for an open mic night. Bring the guitar?','A magazine about classic cars.'];
let S=fresh();
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.need){const f=fresh();S=Object.assign(f,s);S.need=Object.assign(fresh().need,s.need);S.rel=Object.assign(fresh().rel,s.rel||{});S.deco=s.deco||{}}}catch(e){}
const guy={x:3*T+8,y:3*T+12,dir:'down',fr:0,wt:0,path:[],pose:null,carry:null};
let mode='play',mark=null,queue=[],speed=1,lastSpeed=1,idle=0,now=0,HEAD=[0,0],parts=[],warned={},BLK=[];
const clamp=v=>Math.max(0,Math.min(100,v));
const using=o=>guy.pose&&guy.pose.o===o?guy.pose:null;
const hour=()=>S.min/60;
const moodVal=()=>{const v=Object.values(S.need);return v.reduce((a,b)=>a+b,0)/v.length*.6+Math.min(...v)*.4};
