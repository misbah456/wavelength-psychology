'use strict';
modules['brain-buttons']=opts=>{
 const names=['Cocoa breaths','Happy thoughts','Freeze dance','Five senses'];
 const placeNames=['Treehouse','Beach','Lily pond','Campfire','Sunset','My memory'];
 const places=['You’re in a treehouse. What can you see through the leaves?','Imagine a wave rolling in. What does it sound like?','What might you find under a lily pad?','What would you do by the fire?','What color would you add to this sky?','Think of a favorite memory. What comes to mind first?'];
 const senses=[
  ['hand','Find 5 things you can feel.','Try your socks, your chair, or the air on your hands.','How do they feel?','Soft, rough, warm or something else?'],
  ['eye','Find 4 things you can see.','Look around the room at your own pace.','What caught your eye?','Maybe a shape, a color or a tiny detail.'],
  ['ear','Notice 3 sounds.','Try listening close by, then farther away.','Which one was quietest?','You can also enjoy a moment of quiet.'],
  ['nose','Notice 2 smells.','You can imagine a scent you know.','Do they remind you of anything?','A place, a person or a time of day?'],
  ['treat','Notice 1 taste.','Notice a taste now or imagine a familiar flavor.','What is it like?','Sweet, salty, sour or something else?']
 ];
 const moves=[['reach','Reach up high!','Lift your hands, then bring them down.'],['sway','Sway side to side','Lean a little each way.'],['jump','Bounce with me!','Try a hop or bounce your shoulders.'],['bend','Reach down low','Bend a little or reach toward your knees.']];
 const tracks=[['Peach pop',112,[0,4,7,9,7,4,2,4,0,4,7,12,9,7,2,0],'triangle'],['Moon groove',92,[12,9,7,4,2,4,0,2,4,7,5,4,0,2,4,7],'sine'],['Sunny skip',122,[7,7,9,12,4,2,4,7,9,4,7,9,14,12,9,7],'triangle']];
 let beforeDance=null,singleSense=false,noticed=new Set(),resumeVoice=false,stillPainted=false;
 const senseNames=['Touch','Sight','Sound','Smell','Taste'];
 let page=opts.page??-1,step=-1,phase='',place=-1,round=0,tune=0,part=0,cue='',caption='',finished=new Set(),frame,prior,elapsed=0,t=0,pose,steam,visible=true,activeGuide=false;
 const btn=(key,text,v='',cls='primary',attr='')=>b(key,text,cls,v,attr);
 const back=()=>btn('bbBack',icon('back')+'All four','','ppBack');
 const done=()=>btn('bbDone','All done');
 const skip=()=>btn('bbPass','Skip','','soft');
 const cup=()=>PipArt.svg('-79 -20 180 118',PipArt.mug('#3ea3a6','ppmenu'),'ppIcon');
 const buttons=(list)=>'<div class="ppButtons">'+list.join('')+'</div>';
 const stopVoice=Narrator.stop;
 function speak(requested=false){
  stopVoice();
  if(activeGuide){
   // Clip order follows review/Pip-Sola.json. Zero is the settings preview.
   const clip=page===1?(step===2?7:place+1):step<0?8:9+step*2+Number(phase==='notice');
   Narrator.speak(cue+' '+caption,false,clip,requested)
  }
 }
 function render(){
  stopVoice();let bg='',side='',controls='',cl='',kind='',badge='';activeGuide=false;cue=caption='';
  if(page===-1){
   bg=PipScenes.meadow();cl='ppHome';cue=finished.size?'What shall we try next?':'Hi, I’m Pip!';caption=finished.size?'You can repeat a favorite.':'Which button should we try?';
   controls='<div class="ppFour">'+names.map((s,i)=>btn('activity',(i===0?cup():icon(['','sun','music','hand'][i]))+'<strong>'+s+'</strong>'+(finished.has(i)?icon('check','ppCheck'):''),i,'ppTile tile'+i)).join('')+'</div>';
  }else if(page===4){
   bg=PipScenes.meadow();cue='Thanks for playing with me.';caption=['Want to try a different pace next time?','Would you like to visit that place again?','Which move would you teach me?','What did you notice, if anything?'][previous];controls=buttons([btn('bbAgain','Again'),btn('bbBack','All four','','soft'),btn('home','End here','','soft')])
  }else if(page===0){
   bg=PipScenes.room();cl='ppCocoa';kind='cup';
   if(phase==='breathe'){
    cue='Smell the cocoa';caption='Breathe in gently';badge='<span id="ppTime" aria-hidden="true">3</span>';
    controls=buttons([btn('bbStop','Stop','','soft'),'<span class="ppRounds" id="ppRounds">'+dots(3,1)+'</span>',done()])
   }else if(phase==='smell'||phase==='cool'){
    const smell=phase==='smell';
    cue=smell?'Smell the cocoa':'Cool the cocoa';
    caption=smell?'Try a gentle sniff. Keep breathing as you like.':'Try a soft puff, then rest.';
    controls=buttons([btn('bbPace',smell?'Blow gently':'Smell again'),btn('bbDone','All done','','soft')])
   }else{
    cue='Let’s cool our cocoa';caption='Follow Pip for three breaths, lead the way or just watch.';
    controls=buttons([btn('bbStart','Follow Pip'),btn('bbPace','My pace','','soft')])
   }
  }else if(page===1){
   bg=place<0?PipScenes.meadow():PipScenes.place(place);cl='ppThink';activeGuide=place>=0&&step!==1;
   if(place<0){
    cue='Where shall we go?';caption='Choose a place or bring a memory of your own.';
    controls='<div class="ppPlaces">'+placeNames.map((s,i)=>btn('bbPlace','<span>'+PipScenes.place(i,true)+'</span>'+s,i,'ppWhere')).join('')+'</div>';
   }else{
    cue=[places[place],'Tell me about it, if you like.','How does it feel to be there?'][step];
    caption=['Take your time.','Pip is pretending to listen. Your microphone stays off.','Any feeling is welcome.'][step];
    controls=buttons([btn('bbPick','Change place','','soft'),step===2?done():btn('bbShare',step?'Next':'Tell Pip'),step===0?btn('bbPass','Keep private','','soft'):'']);
   }
  }else if(page===2){
   bg=PipScenes.dance();cl='ppDance';const live=phase!=='';
   if(!live){
    cue='Dance with me!';caption='Copy a move, then freeze. Sitting is great too.';
    controls='<div class="ppTracks">'+tracks.map((track,i)=>btn('bbTrack',icon('music')+track[0],i,'ppTune','aria-pressed="'+(i===tune)+'"')).join('')+'</div>'+buttons([btn('bbDance','Play music & dance'),btn('bbSilent','Dance quietly','','soft')]);
   }else{
    const frozen=phase==='freeze';cue=frozen?'Freeze!':moves[round][1];caption=frozen?'Hold your pose or take a rest.':moves[round][2];
    if(frozen)cl+=' ppFreeze';
    controls=buttons([btn('bbStop','Stop','','soft'),'<span class="ppRounds">'+dots(4,round+1)+'</span>',done()])
   }
  }else if(page===3){
   cl='ppSense';bg=PipScenes.meadow();activeGuide=true;
   if(step<0){
    cue='Let’s explore with our senses.';caption='Get comfy. Can you feel the ground under your feet?';
    side='<div class="ppChoose"><span>Pick one sense</span><div>'+senses.map((s,i)=>btn('bbSingle',icon(s[0])+senseNames[i],i,'ppChoice')).join('')+'</div></div>';
    controls=buttons([btn('bbSense','Try all five')])
   }
   else{
    let s=senses[step],reflect=phase==='notice';cue=s[reflect?3:1];caption=s[reflect?4:2];
    badge='<span class="ppSenseIcon">'+icon(s[0])+'</span>';
    const last=step===4||singleSense;
    controls=buttons([btn('bbSense',reflect?(last?'Finish':'Next sense'):'I’m ready'),singleSense?btn('bbPickSense','Pick another','','soft'):reflect?'':skip()]);
    if(!reflect){
     side='<div class="ppCount"><span>Tap a dot for each find, if you like.</span><div>'+range(5-step).map(i=>btn('bbDot',icon('star'),i,'ppDot','aria-label="Find '+(i+1)+' of '+(5-step)+'" aria-pressed="'+noticed.has(i)+'"')).join('')+'</div></div>'
    }
   }
  }
  draw('<section class="ppWorld '+cl+'">'+bg+(page>=0&&page<4?back():'')+
   (activeGuide?btn('bbRead','Listen','','ppRead','id="ppRead" aria-label="Listen to this prompt"'+(Narrator.canRead()?'':' hidden')):'')+
   '<div class="ppMessage" id="ppCue">'+badge+'<div><h2>'+cue+'</h2><p>'+caption+'</p></div></div>'+
   '<div class="ppPlayer">'+(kind==='cup'?PipArt.cafe():PipArt.figure())+'</div><div class="ppDock">'+side+controls+'</div></section>');
  const root=document.querySelector('.ppWorld');pose=PipArt.puppet(root);steam=kind==='cup'?PipArt.steam(root):null;
  tell(cue+' '+caption);speak();paint()
 }
 function paint(){
  const low=Play.reduced,tm=low?0:t;
  stillPainted=low;
  let move=page===-1?'wave':page===4?'yay':page===1&&step===1?'listen':page===3&&step===2?'listen':'watch',beat=0,force=0;
  if(page===0){
   const on=phase==='breathe',p=elapsed%8,inward=p<3;
   if(on){
    move=inward?'smell':'cool';force=inward?p/3:Math.min(1,(p-3)*3,(8-p)*2);
    const n=Math.max(1,Math.ceil((inward?3:8)-p));
    if(part!==Math.floor(elapsed/8)*2+(inward?0:1)){
     part=Math.floor(elapsed/8)*2+(inward?0:1);
     const target=el('ppCue');target.classList.toggle('ppOut',!inward);
     target.querySelector('h2').textContent=inward?'Smell the cocoa':'Cool the cocoa';
     target.querySelector('p').textContent=inward?'Breathe in gently':'Blow out slowly';
     el('ppRounds').innerHTML=dots(3,1+Math.floor(elapsed/8));tell(target.innerText);note(inward?3:1,.45)
    }
    if(el('ppTime').textContent!==String(n))el('ppTime').textContent=n;
    el('ppTime').style.setProperty('--fill',(low?1:inward?p/3:(p-3)/5)*360+'deg')
   }
   if(phase==='smell'||phase==='cool'){
    move=phase;
    force=low?0:Math.sin(Math.min(1,elapsed/(move==='cool'?3:2))*Math.PI);
    if(phase==='cool'&&elapsed>=3)move='watch';
    if(phase==='smell'&&elapsed>=2)move='rest';
   }
   const blowing=on?!inward:phase==='cool'&&(low||elapsed<3);
   steam(tm,blowing?(low?.83:force):0,on?(low?Math.floor(elapsed/8)/3:elapsed/24):0);
  }
  if(page===2&&phase){
   move=moves[round][0];
   // Let the bounce land before the rest. Other moves finish on a clear pose.
   const end=move==='jump'?4:3.5;
   beat=low?.5:phase==='freeze'?end:Math.min(end,elapsed*tracks[tune][1]/120);
  }
  pose(tm,move,beat,low?0:force,low||phase==='freeze')
 }
 function loop(now){
  if(!visible)return;
  frame=requestAnimationFrame(loop);
  if(paused||document.hidden){prior=null;return}
  if(prior!=null&&now-prior<30)return;
  const dt=prior==null?0:Math.min((now-prior)/1000,.25);prior=now;t+=dt;elapsed+=dt;
  if(phase==='breathe'&&elapsed>=24){complete();return}
  if(stillPainted&&Play.reduced&&phase!=='breathe')return;
  paint()
 }
 function restoreSound(){if(beforeDance!==null){Play.sound=beforeDance;beforeDance=null;soundButton()}}
 function go(p){restoreSound();clearTasks();page=p;step=-1;place=-1;round=0;phase='';elapsed=0;part=-1;singleSense=false;noticed.clear();render()}
 let previous=0;
 function complete(){const celebrate=page===2&&Play.sound;previous=page;finished.add(page);go(4);if(celebrate)Play.sfx.good()}
 function groove(){
  const [,bpm,seq,wave]=tracks[tune],unit=30000/bpm;
  let i=0;phase='move';elapsed=0;render();
  function tick(){
   if(i===16){phase='freeze';render();wait(()=>{if(++round===4)complete();else groove()},unit*7);return}
   const bass=[0,-3,-5,-7][(round+Math.floor(i/4))%4];
   Play.tone(261.63*2**((seq[i]+(round%2?2:0))/12),0,.21,wave,.075);
   if(i%2===0)Play.tone(130.81*2**(bass/12),0,.29,'sine',.12);
   if(i%4===0)Play.tone(84,0,.15,'sine',.09);
   if(i%4===2)Play.tone(622,0,.066,'triangle',.039);
   i++;wait(tick,unit)
  }
  tick()
 }
 function act(c,v,target){
  if(c==='activity')go(+v);
  if(c==='bbBack')go(-1);
  if(c==='bbDone')complete();
  if(c==='bbAgain')go(previous);
  if(c==='bbStop')go(page);
  if(c==='bbStart'){phase='breathe';elapsed=0;part=-1;prior=null;render()}
  if(c==='bbPace'){phase=phase==='smell'?'cool':'smell';elapsed=0;prior=null;render()}
  if(c==='bbRead'&&activeGuide){if(Narrator.playing())stopVoice();else speak(true)}
  if(c==='bbPlace'){place=+v;step=0;render()}
  if(c==='bbPick')go(1);
  if(c==='bbShare'||(c==='bbPass'&&page===1)){step=c==='bbShare'?step+1:2;render()}
  if(c==='bbTrack'){tune=+v;render();if(Play.sound)note(tune+2)}
  if(c==='bbDance'||c==='bbSilent'){beforeDance=Play.sound;Play.sound=c==='bbDance';soundButton();groove()}
  if(c==='bbSingle'){singleSense=true;step=+v;render()}
  if(c==='bbPickSense')go(3);
  if(c==='bbDot'){
   const add=!noticed.has(+v);
   if(add)noticed.add(+v);else noticed.delete(+v);
   target.setAttribute('aria-pressed',String(add));
   tell(noticed.size+' of '+(5-step)+' finds marked.');
  }
  if(c==='bbSense'||(c==='bbPass'&&page===3)){
   if(c==='bbSense'&&step>=0&&!phase)phase='notice';
   else {phase='';noticed.clear();step=singleSense?5:step+1}
   if(step===5)complete();else render()
  }
 }
 return {render(){render();frame=requestAnimationFrame(loop)},act,audio(){beforeDance=null;resumeVoice=Play.sound;speak()},onResume(){Narrator.update();if(resumeVoice)speak();resumeVoice=false},onPause(){resumeVoice=false;stopVoice();prior=null},dispose(){restoreSound();stopVoice();visible=false;cancelAnimationFrame(frame)}}
};
