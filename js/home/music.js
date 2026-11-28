// Guitar skill (practice at home or warm up at the club) and writing your own songs on the computer.
const guitarSkill=()=>Math.min(10,S.skill||0);
function addSkill(v){const before=Math.floor(guitarSkill());S.skill=Math.min(10,(S.skill||0)+v);const now2=Math.floor(guitarSkill());
  if(now2>before)toast(now2==1?'Guitar skill 1! You can write your own songs on the computer now.':`Guitar skill ${now2}! Gigs get a little easier to nail.`)}
acts.writeSong=()=>{openSongWriter();return null};
function openSongWriter(){if(mode!='play')return;mode='write';pop.hidden=false;popin.className='desk small';
  popin.innerHTML=`<div class="wbar"><b>Write a song</b><span>${(S.songs||[]).length} written so far</span></div><form class="meet" id="songf">
    <label for="songt" class="big">What’s it called?</label><input id="songt" class="songinput" maxlength="28" autocomplete="off" placeholder="e.g. Late Shift Blues">
    <p class="sub">Takes about an hour at the computer. Your newest song goes in the set list at your next gig, and the crowd loves originals.</p>
    <div class="row"><button class="btn primary" type="submit">Start writing</button><button class="btn" type="button" id="songx">Never mind</button></div>
    ${(S.songs||[]).length?`<p class="sub">Your songs: ${S.songs.map(esc).join(' · ')}</p>`:''}</form>`;
  const f=$('songf'),inp=$('songt');inp.focus();
  $('songx').onclick=()=>{pop.hidden=true;mode='play'};
  f.addEventListener('submit',e=>{e.preventDefault();const title=inp.value.trim().replace(/\s+/g,' ');if(!title){inp.focus();return}
    pop.hidden=true;mode='play';const d=O('desk');
    enqueue(A('Write “'+title+'”',[go(d),use(d,{pose:'sitUp',dur:60,fx:{fun:.6,energy:-.05},skill:.004,end:()=>{S.songs=(S.songs||[]).filter(s=>s!==title).concat([title]).slice(-12);toast(`Finished writing “${title}”. It’ll be in your next set.`)}})]))})}
