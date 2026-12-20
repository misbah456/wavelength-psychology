'use strict';
// Optional invitations are for the facilitator, never graded or recorded.
const prompts={
 'story-stage':['Tell it one sentence at a time','“I’ll say one line, then it’s your turn. You can change anything.”','Move a character or change a face. Use Next turn to carry the picture forward. Let the child decide what a repeated detail means.','“Which part would you like to see again?”'],
 'first-day':['Let them direct the first day','“Should we go in, wait, or ask for company?”','Try the doorway twice with different choices. Offer Quiet scene before entering. Watching or passing can be the whole activity.','“What might this kid want their teacher to know tomorrow?”'],
 'brain-buttons':['Follow their choice','“I’ll do the same one as you. You get to tell me when to stop.”','Invite a finger wiggle, a full dance, watching or skipping. Watching Pip is enough.','“Should we keep this one, change it, or leave it here?”'],
 'copy-cat':['Switch leaders','“Want to make me a song? I’ll try to play it back.”','Start with two notes in Compose. Echo the rhythm on a table or with a gesture. Let them coach you.','“Did you follow the shapes, the sounds, or something else?”'],
 'stop-and-go':['Make up a signal','“Show me a tiny go and a tiny stop.”','Pick My pace over video. Let them direct your hands, then swap. Try Switch only if the first rule feels familiar.','“How could you tell the rule changed?”'],
 'friend-match':['Make a team','“I’ll turn over the first one. You can point to the other one.”','Use Team and three pairs. Try remembering different rows. Let them decide when to peek.','“What did we figure out together?”'],
 'three-in-a-row':['Work side by side','“Should I look across or down?”','Use Team puzzle. Each person points to a cat, then trace the missing spot together. Use Undo in a regular round to explore another move.','“Can you show me a different plan?”'],
 'weather-maker':['Make two skies','“Could this be the weather for an imaginary planet?”','Let the player choose what their sky means, if anything. The two skies could show two moments or two viewpoints.','“What should I notice about these skies?”'],
 'story-trails':['Try another ending','“Who should I play? You can also be the director.”','Let the child pick a character. Stay in the story. Try the other branch or make up a third path without looking for a right answer.','“What would that character want someone to understand?”'],
 'pocket-worlds':['Let them direct','“You can tell me where things go. I’ll follow along.”','Describe what you see without interpreting it. Invite a caregiver to copy a move or wait for an invitation to join.','“Is there anything this world still needs?”']
};
const paths=[
 ['Build a story together','5–12 min · Trade one sentence at a time','story-stage',{}],
 ['Practice a first day','3–6 min · Step into Room 12','first-day',{}],
 ['First time together','3–5 min · Try following their lead','pocket-worlds',{}],
 ['Take turns','2–4 min · Team up on three pairs','friend-match',{mode:1,count:0}],
 ['Give the child the lead','2 min · They compose a tune for you','copy-cat',{mode:2}],
 ['Get moving','1–2 min · Freeze dance with Pip','brain-buttons',{page:2}],
 ['Change a rule','2 min · Untimed switch at the halfway mark','stop-and-go',{mode:2}],
 ['Solve it together','1–3 min · Share a board puzzle','three-in-a-row',{mode:2}],
 ['Try a tricky situation','3–6 min · Teen stories and alternate endings','story-trails',{shelf:1}],
 ['Arrive or wrap up','1–3 min · Make two skies to compare','weather-maker',{}]
];
function tools(c,v){
 if(c==='route'){
  const [, ,id,config]=paths[+v];openGame(id,config);return;
 }
 if(c==='pref'){
  if(v==='motion')Play.reduced=!Play.reduced;
  if(v==='labels')bigLabels=!bigLabels;
  if(v==='sound'){Play.sound=!Play.sound;soundButton();game?.audio?.();if(Play.sound)note(2)}
  applyPrefs();tools('options');const btn=document.querySelector('#panel [data-v="'+v+'"]');if(btn)btn.focus({preventScroll:true});return;
 }
 const close=b('resume','×','close','','aria-label="Close"');
 const bottom=()=>row(b('resume',current?'Resume play':'Back to games','primary'),b('confirm','Fresh start','text'));
 let html='';
 if(c==='confirm')html='<h2>Start fresh?</h2><p>Clear the activity and reset sound and display settings for the next person.</p>'+row(b('resume','Cancel','soft'),b('clean','Clear & reset','primary'));
 else if(c==='options'){
  const pref=(key,t,value)=>b('pref',t+'<strong>'+(value?'On':'Off')+'</strong>','option',key,'aria-pressed="'+value+'"');
  html='<h2>Play settings</h2>'+pref('sound','Sound',Play.sound)+(!current||current==='brain-buttons'?Narrator.settings():'')+pref('motion','Reduce motion',Play.reduced)+pref('labels','Large board numbers',bigLabels)+
  '<p>Use numbers to call out moves on a shared screen. Sound starts off. Choices last until you leave or reset.</p>'+bottom();
 }else if(c==='ideas'&&current){
  const [title,invite,action,end]=prompts[current];
  html=label('Play together')+'<h2>'+title+'</h2><p class="quote">'+invite+'</p><p>'+action+'</p><p><b>To finish</b> &nbsp; '+end+'</p>'+hint('Pointing, watching and passing are always welcome.')+bottom();
 }else if(c==='pause'&&current){
  html=label(games[current][0])+'<h2>Taking a break</h2>'+b('resume','Keep playing','primary')+b('ideas','Play together'+icon('back','arrow'),'option')+b('options','Sound & display'+icon('back','arrow'),'option')+b('plan','Choose a session activity'+icon('back','arrow'),'option')+row(b('home','End game','text'),b('confirm','Fresh start','text'));
 }else{
  html=label('For adults')+'<h2>Play together</h2><p>Pick a starting point. Read aloud, swap turns or let the child direct you. During any game, pause for a prompt. Passing is fine.</p>'+
  (current?hint('Choosing an activity ends this round.'):'')+paths.map(([t,sub,id],i)=>b('route',img(games[id][3])+'<span><b>'+t+'</b><small>'+sub+'</small></span>'+icon('back','arrow'),'option',i)).join('')+
  '<p>These games are for play and conversation. They don’t assess a child or replace care.</p><a href="guide.html" target="_blank" rel="noopener">Read the session guide</a>'+bottom();
 }
 modal(close+html);
 if(c==='options')Narrator.update();
}
openGame(document.body.dataset.entry);

