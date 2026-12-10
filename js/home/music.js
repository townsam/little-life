// Guitar skill (practice at home or warm up at the club) and writing your own songs on the computer.
const guitarSkill=()=>Math.min(10,S.skill||0);
function addSkill(v){const before=Math.floor(guitarSkill());S.skill=Math.min(10,(S.skill||0)+v);const now2=Math.floor(guitarSkill());
  if(now2>before)toast(now2==1?'Guitar skill 1! You can write your own songs on the computer now.':`Guitar skill ${now2}! Gigs get a little easier to nail.`)}
// Writing songs lives in songwriter.js.
