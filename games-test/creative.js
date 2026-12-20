'use strict';
const skies=['Sun','Cloud','Rain','Breeze','Rainbow','Stars'];
function skyArt(on,strength){
 const has=n=>on.includes(n),many=1+strength;
 const specks=(num,cl)=>range(num).map(i=>{
  const period={rain:1.45,leaf:5.2,starlight:3.8}[cl]*(.8+(i*17%41)/100)*(1.15-strength*.14);
  return `<i class="${cl}" style="left:${(i*37+3)%100}%;top:${(i*13+7)%86}%;animation-duration:${period.toFixed(2)}s;animation-delay:-${(i*497)%4700}ms">${cl==='starlight'?icon('sparkle'):''}</i>`
 }).join('');
 return `<span class="atmos s${strength} ${has('Breeze')?'breezy':''}" aria-hidden="true">
 ${has('Stars')?'<i class="shadeNight"></i>':''}
 ${has('Sun')?'<i class="sunball"></i>':''}
 ${has('Rainbow')?'<i class="rainbow"></i>':''}
 ${has('Cloud')?'<i class="cloud c1"></i><i class="cloud c2"></i>':''}
 ${has('Rain')?'<i class="wash"></i>'+specks(22*many,'rain'):''}
 ${has('Breeze')?specks(6*many,'leaf'):''}
 ${has('Stars')?specks(11*many,'starlight'):''}</span>`;
}
modules['weather-maker']=()=>{
 const pairs=[['First sky','Second sky'],['Before','After'],['Here','There'],['Mine','Yours']];
 const questions=['What do you notice?','What changed or stayed the same?','What’s happening in each place?','What would you like me to notice?'];
 const sym=['sun','cloud','rain','wind','rainbow','star'],levels=['Soft','Medium','Strong'];
 const list=[{on:['Sun','Cloud'],level:1,place:0}];
 let active=0,compare=false,pair=0,restore=null;
 function describe(data){
  return places[data.place]+'. '+(data.on.length?levels[data.level]+' weather. '+data.on.join(', '):'No weather added.')
 }
 function sky(data,caption){
  return scene(pics[data.place],skyArt(data.on,data.level)+(caption?'<strong class="skyLabel">'+caption+'</strong>':'')+'<span class="sr">'+describe(data)+'</span>','weatherScene')
 }
 function render(){
  const now=list[active],labels=pairs[pair],both=list.length===2;
  const left=compare?'<div class="twoSkies">'+list.map((data,i)=>sky(data,labels[i])).join('')+'</div>':sky(now,both?labels[active]:'');
  const right=compare?label('Two skies')+'<h2>'+questions[pair]+'</h2>'+hint('Try a pair of labels, or leave the skies just as they are.')+
   '<div class="skyPairs" role="group" aria-label="Sky labels">'+pairs.map(([a,z],i)=>b('skyPair',a+' / '+z,'soft',i,'aria-pressed="'+(pair===i)+'"')).join('')+'</div>'+
   row(b('edit','Edit first','primary',0),b('edit','Edit second','primary',1)):
   hint(both?'Keep what you like. Change a little or a lot.':'Mix as many kinds of weather as you like.')+
   '<div class="weatherKeys">'+skies.map((w,i)=>b('sky',icon(sym[i])+'<span>'+w+'</span>','weatherKey',i,'aria-pressed="'+now.on.includes(w)+'"')).join('')+'</div>'+
   group('intense',levels,now.level,'Intensity')+
   row(b('scene','Change place','soft'),b('compare',both?'See both':'Make a second','primary'))+
   (restore?b('restoreSky','Undo clear','text'):b('clearSky','Clear this sky','text','',now.on.length?'':'disabled'));
  draw(shell(left,right,'weatherGame'))
 }
 function act(c,v){
  const now=list[active];
  if(c!=='restoreSky')restore=null;
  if(c==='sky'){const s=skies[+v];now.on=now.on.includes(s)?now.on.filter(x=>x!==s):now.on.concat(s);note(+v)}
  if(c==='scene')now.place=(now.place+1)%pics.length;
  if(c==='intense')now.level=+v;
  if(c==='edit'){active=+v;compare=false}
  if(c==='clearSky'){restore=now.on;now.on=[]}
  if(c==='restoreSky'&&restore){now.on=restore;restore=null}
  if(c==='skyPair')pair=+v;
  if(c==='compare'){
   if(list.length===2)compare=true;
   else{list.push({...now,on:now.on.slice()});active=1}
  }
  render();
  tell(compare?list.map((sky,i)=>pairs[pair][i]+'. '+describe(sky)).join('. '):pairs[pair][active]+'. '+describe(list[active]))
 }
 return {render,act};
};
Play.icons.cloud='<path fill="currentColor" d="M12 38a10 10 0 1 1 0-20 13 13 0 0 1 25 3 8.5 8.5 0 1 1 0 17Z"/>';
Play.icons.rain='<path fill="currentColor" d="M24 3C20 12 10 20 10 29a14 14 0 0 0 28 0C38 20 28 12 24 3"/>';
Play.icons.rainbow='<path stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none" d="M4 36a20 20 0 0 1 40 0M11 36a13 13 0 0 1 26 0M18 36a6 6 0 0 1 12 0"/>';

modules['pocket-worlds']=()=>{
 const box=[cast.slice(0,6),cast.slice(6),people,bits];
 const missions=['Build a hideout for two friends.','Make a scene where someone just arrived.','Take turns adding surprise guests.','Hide a tiny butterfly for someone to find.','Show two friends who want different things.','Build the strangest campsite you can imagine.','Set up a place for a quiet moment.','Give a character something unexpected.','Show what happens next without talking.'];
 let objects=[],selected=-1,place=0,page=0,drag=null,mission=-1,showing=false;
 const undo=[],redo=[],snapshot=()=>({place,objects:objects.map(x=>({...x})),selected});
 const restore=state=>{({place,objects,selected}=state)};
 function record(state=snapshot()){
  undo.push(state);if(undo.length>40)undo.shift();
  redo.length=0
 }
 function keepIn(o,r){
  const edge=o.size/2,side=Math.min(50,edge*r.width/(r.height||1));
  o.x=Math.max(edge,Math.min(100-edge,o.x));o.y=Math.max(side,Math.min(100-side,o.y));
 }
 const pos=o=>`left:${o.x}%;top:${o.y}%;width:${o.size}%`;
 const redrawOne=(o,k,r)=>{
  keepIn(o,r);
  el('piece'+k).style.cssText=pos(o);
  const outline=el('worldOutline');
  if(outline&&selected===k)outline.style.cssText=pos(o)
 };
 const name=o=>o.art.replace('-',' ');
 function resize(){
  const world=el('world');if(!world||showing)return;
  const r=world.getBoundingClientRect();
  objects.forEach((o,k)=>redrawOne(o,k,r))
 }
 function cancelDrag(){
  if(!drag)return;
  if(drag.before)restore(drag.before);
  drag=null;render()
 }
 function render(){
  const obj=objects[selected],full=objects.length>=24;
  const stickers=objects.map((o,i)=>{
   const art=img(o.art,'',name(o)),style='id="piece'+i+'" style="'+pos(o)+'"',mirror=o.flip?' mirror':'';
   return showing?'<span class="piece'+mirror+'" '+style+'>'+art+'</span>':
    b('piece',art,'piece '+(selected===i?'active':'')+mirror,i,style+' aria-pressed="'+(selected===i)+'" aria-label="'+name(o)+', sticker '+(i+1)+' of '+objects.length+'"')
  }).join('');
  // A separate outline stays visible even if another sticker covers this one.
  const outline=obj&&!showing?'<span id="worldOutline" aria-hidden="true" style="'+pos(obj)+'"></span>':'';
  const pic=`<div class="scene ${pics[place]} sandbox" id="world" role="group" aria-label="${places[place]} scene">${stickers}${outline}</div>`;
  if(showing){
   draw('<div class="worldGame showcase craft">'+pic+row(b('showWorld','Keep building','primary'))+'</div>');return
  }
  const tools=[['Smaller',!obj||obj.size<=10],['Bigger',!obj||obj.size>=46],['Flip',!obj],['Remove',!obj],['Send to back',selected<1],['Bring to front',!obj||selected===objects.length-1]];
  const idea=mission<0?hint(obj?'<strong>'+name(obj)+'</strong> · Drag or tap a spot to move.':objects.length?'Choose a sticker to move or add another one.':'Pick a sticker to start your world.'):
   '<div class="ideaWorld">'+hint((obj?'<strong>'+name(obj)+'</strong> · ':'')+missions[mission])+b('freeWorld','×','soft','','aria-label="Hide story idea"')+'</div>';
  const worldActions=row(b('place',places[place]+' ›','soft','','aria-label="Change place. '+places[place]+'"'),
   b('undo','Undo','soft','',undo.length?'':'disabled'),b('redo','Redo','soft','',redo.length?'':'disabled'),
   b('showWorld','Show scene','primary','',objects.length?'':'disabled'));
  const edit='<div class="editWorld">'+tools.map(([x,disabled],i)=>b('editItem',x,'soft',i,disabled?'disabled':'')).join('')+
   b('nextPiece','Next sticker','soft','',objects.length<2?'disabled':'')+'</div>';
  draw(shell('<div class="craft">'+pic+worldActions+'</div>',
   idea+group('page',['Pals','Poses','People','Things'],page,'Sticker sets')+
   '<div class="tray">'+box[page].map((x,i)=>b('add',img(x,'',x.replace('-',' ')),'sticker',i,full?'disabled':'')).join('')+'</div>'+
   (full?hint('Your scene is full. Remove a sticker to add a new one.'):'')+edit+
   b('mission',mission<0?'Story idea':'Another idea','text'),'worldGame'));
  const world=el('world');
  resize();
  world.onpointerdown=e=>{
   if(paused||e.button!==0||drag)return;
   const piece=e.target.closest('.piece'),r=world.getBoundingClientRect();
   const k=piece?+piece.dataset.v:selected;
   if(k<0)return;
   const o=objects[k];drag={k,piece,id:e.pointerId,x:e.clientX,y:e.clientY,ox:o.x,oy:o.y,r};
   world.setPointerCapture(e.pointerId);e.preventDefault();
  };
  world.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId||!drag.piece)return;
   const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y;
   if(!d.before&&Math.hypot(dx,dy)<4)return;
   if(!d.before){d.before=snapshot();selected=d.k;d.piece.classList.add('moving')}
   const o=objects[d.k];o.x=d.ox+dx*100/d.r.width;o.y=d.oy+dy*100/d.r.height;redrawOne(o,d.k,d.r);
  };
  world.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const {k,piece,r,before}=drag;drag=null;
   if(!piece){record();objects[k].x=(e.clientX-r.left)*100/r.width;objects[k].y=(e.clientY-r.top)*100/r.height}
   else if(before)record(before);
   selected=k;render();tell(name(objects[k])+' selected.')
  };
  world.onpointercancel=world.onlostpointercapture=e=>{if(e.pointerId===drag?.id)cancelDrag()};
 }
 // Spread new stickers across the scene instead of hiding every seventh one.
 function findSpace(){
  const spots=range(24).map(i=>[12+i%6*15.2,18+Math.floor(i/6)*21]);
  spots.unshift([50,68],[25,64],[75,62],[40,33],[67,30],[20,25]);
  const distance=([x,y])=>Math.min(...objects.map(o=>Math.hypot(x-o.x,(y-o.y)/1.5)-o.size/2));
  return spots.find(p=>distance(p)>10)||spots.sort((a,z)=>distance(z)-distance(a))[0]
 }
 function act(c,v){
  if(drag)return;
  if(c==='showWorld'){showing=!showing;render();return}
  if(showing)return;
  const o=objects[selected];
  if(c==='undo'&&undo.length){redo.push(snapshot());restore(undo.pop())}
  if(c==='redo'&&redo.length){undo.push(snapshot());restore(redo.pop())}
  if(c==='place'){record();place=(place+1)%pics.length}
  if(c==='page')page=+v;
  if(c==='piece')selected=+v;
  if(c==='nextPiece'&&objects.length)selected=(selected+1)%objects.length;
  if(c==='mission')mission=(mission+1)%missions.length;
  if(c==='freeWorld')mission=-1;
  if(c==='add'&&objects.length<24){
   const [x,y]=findSpace();
   record();selected=objects.length;objects.push({x,y,art:box[page][+v],size:24,flip:false});note(selected%4)
  }
  if(c==='editItem'&&o){
   record();
   if(+v===0)o.size=Math.max(10,o.size-6);
   if(+v===1)o.size=Math.min(46,o.size+6);
   if(+v===2)o.flip=!o.flip;
   if(+v===3){objects.splice(selected,1);selected=-1}
   if(+v===4||+v===5){objects.splice(selected,1);selected=+v===4?0:objects.length;objects.splice(selected,0,o)}
  }
  render();
  if(c==='mission')tell(missions[mission]);
  if(['add','piece','nextPiece','editItem','undo','redo'].includes(c)){
   const item=objects[selected];
   tell(item?name(item)+' selected. Sticker '+(selected+1)+' of '+objects.length+'. Use arrow keys to move.':objects.length+' stickers in the scene.')
  }
 }
 window.addEventListener('resize',resize);
 return {render,act,dispose(){window.removeEventListener('resize',resize)},onPause:cancelDrag,key(e){
  if(!e.key.startsWith('Arrow')||selected<0||showing||drag)return;
  e.preventDefault();record();const o=objects[selected];
  o.x+=({ArrowRight:4,ArrowLeft:-4}[e.key]||0);o.y+=({ArrowUp:-4,ArrowDown:4}[e.key]||0);
  redrawOne(o,selected,el('world').getBoundingClientRect());
  el('app').querySelector('[data-c=undo]').disabled=false;el('app').querySelector('[data-c=redo]').disabled=true;
  tell(name(o)+' at '+Math.round(o.x)+' percent across, '+Math.round(o.y)+' percent down.')
 }};
};
const stories=[
 [
  "The last block",
  "One blue block is left. Mira and a friend both reach for it.",
  "Build together",
  "They make a bridge. Now each wants to decide where it goes.",
  "Offer a trade",
  "The friend shakes their head, then points to two red blocks.",
  "The friend has been saving the blue block for a roof."
 ],
 [
  "A loud party",
  "A balloon pops. Jay wants some cake and a quieter place.",
  "Point to the door",
  "An aunt comes along. They can still hear the singing outside.",
  "Try headphones",
  "Jay can stay near the cake. A friend waves from across the room.",
  "The host was about to bring the cake out and missed Jay’s signal."
 ],
 [
  "The tall slide",
  "Sam is halfway up. The slide looks much taller from here.",
  "Ask for a hand",
  "A grown-up stands nearby. Sam gets to choose what happens next.",
  "Go back down",
  "At the bottom, another kid asks Sam to help dig a tunnel.",
  "The kid behind Sam is a little unsure too."
 ],
 [
  "The kite",
  "Mira’s kite gets stuck in an oak. Her friend starts to laugh.",
  "Ask what’s funny",
  "A squirrel is trying to hold the string like a tiny kite flyer.",
  "Find a grown-up",
  "A neighbor comes to help. The kite has a little tear in its tail.",
  "The friend thought the squirrel was funny and never saw Mira’s face."
 ],
 [
  "New rules",
  "Jay joins a game at recess. Everyone seems to know a different rule.",
  "Try a practice round",
  "Two players try to go first. They both stop and look at Jay.",
  "Invent a new game",
  "One friend joins in. The others stay with the old game.",
  "A new kid is watching and wants to know how to join."
 ],
 [
  "Time to leave",
  "Sam is drawing a map. A grown-up says it’s time to go home.",
  "Ask for one minute",
  "There’s time to add one last place. What belongs on the map?",
  "Fold it up",
  "The map fits in a pocket. A new adventure could start on the way home.",
  "The grown-up wants to see the map and is also watching the clock."
 ],
 [
  "Left on read",
  "Noor sends a voice note to a friend. It’s been seen. No reply yet.",
  "Send a short check-in",
  "A reply arrives. “Can I call later?” Noor has plans then.",
  "Leave it until tomorrow",
  "The next morning the friend acts like nothing happened.",
  "The friend listened on a noisy bus and missed the last part."
 ],
 [
  "Group project",
  "Leo did the research. Someone else takes credit during the presentation.",
  "Speak up now",
  "The teacher asks Leo to explain a discovery. The group looks over.",
  "Talk after class",
  "A teammate says, “I thought you didn’t want to present.”",
  "One teammate spent all night on the slides and feels invisible too."
 ],
 [
  "Mixed plans",
  "Lin wants to go to a concert and also needs a quiet night.",
  "Go for the opening act",
  "The first song is great. The room starts to feel crowded.",
  "Suggest a night in",
  "A friend wants to go anyway and offers to meet up tomorrow.",
  "The friend has been looking forward to this for weeks."
 ],
 [
  "Photo day",
  "A friend posts a photo Noor would rather keep private.",
  "Ask them to take it down",
  "The friend removes it and asks what to do with the other photos.",
  "Draft a message first",
  "The first draft sounds angry. The second one leaves something out.",
  "The friend liked the picture and assumed everyone else did."
 ],
 [
  "Two homes",
  "Leo left a favorite hoodie at the other house. There’s an early game tomorrow.",
  "Ask about picking it up",
  "There’s no ride tonight. A caregiver offers to text in the morning.",
  "Pick another hoodie",
  "A sibling offers one. It’s the wrong color but has a great pocket.",
  "The sibling remembers how important a game-day routine can be."
 ],
 [
  "A changed plan",
  "Lin’s ride is late. A caregiver sends three texts asking where Lin is.",
  "Call for a minute",
  "The caregiver sounds worried. A friend is listening nearby.",
  "Send a quick update",
  "The caregiver replies, “Thanks. Can we make a backup plan?”",
  "The caregiver is trying to coordinate two different pickups."
 ]
];
// A starting line for a partner, never a model answer. Each path has its own speaker.
const partnerLines=[
 ['“What if the bridge goes over my road?”','“How about both these blocks for the blue one?”'],
 ['“Should I bring a slice outside?”','“Want me to sit here with you?”'],
 ['“Want me nearby while you decide?”','“Want to dig from the other end?”'],
 ['“I was laughing at that squirrel. Did you see it?”','“I’ve got tape. Where should it go?”'],
 ['“Can we try your rule first?”','“What do we need for our new game?”'],
 ['“Can I put a tiny X on your map?”','“What if we follow it home?”'],
 ['“What time works for you?”','“Hey! Did you catch the bus?”'],
 ['“What part surprised you most, Leo?”','“How would you like us to share the credit?”'],
 ['“Do you want to stay for one more song?”','“How about tomorrow? You can pick the plan.”'],
 ['“What would you like me to do with the rest?”','“Want to try that message out on me?”'],
 ['“Should we make a plan for the morning?”','“You can borrow mine if you want.”'],
 ['“Can you talk where you are?”','“Who can we call if the ride is late?”']
];
modules['story-trails']=(opts={})=>{
 let shelf=opts.shelf??0,i=shelf*6,step=0,branch=0,view=false,feels=[],after=[],detail=false;
 const feelings=['Excited','Unsure','Mad','Sad','Worried','Curious','Relieved','Something else'];
 const words=items=>items.map(j=>feelings[j]).join(', ');
 const pickFeel=(values)=>'<div class="feelings" role="group" aria-label="Possible feelings">'+feelings.map((f,j)=>b('feel',f,'soft',j,'aria-pressed="'+values.includes(j)+'"')).join('')+'</div>';
 function change(k){
  i=k;step=0;view=false;feels=[];after=[];detail=false;
 }
 function render(){
  const s=stories[i],kid=people[(i%3)+(i>=6?3:0)];
  let h='',left='';
  if(!step){
   h=group('shelf',['Little stories','Teen stories'],shelf,'Stories')+
    '<div class="storyList">'+stories.slice(shelf*6,shelf*6+6).map((x,j)=>b('story',img(people[j%3+shelf*3])+'<span>'+x[0]+'</span>'+icon('back','arrow'),'option',j+shelf*6)).join('')+'</div>';
   left=scene(shelf?'dusk':'hill',people.slice(shelf*3,shelf*3+3).map((x,j)=>img(x,'portrait kid'+j)).join(''),'storyArt');
  }else{
   const path=branch===2?'My own idea':s[2+2*branch];
   const text=step<=2?s[1]:branch<2?s[3+2*branch]:'You’re the storyteller. Show or tell what happens next.';
   const marker=step<3?kid:kid+' · '+path;
   left=scene(pics[i%4],img(kid,'portrait',kid)+'<span class="skyLabel">'+marker+'</span>','storyArt');
   h=label(s[0])+'<h2 class="storyText">'+text+'</h2>';
   if(view)h+='<p class="aside" role="status">'+s[6]+'</p>';
   if(step===1){
    h+='<p>What might '+kid+' feel? Pick any, or pass.</p>'+pickFeel(feels)+b('choose',feels.length?'What next?':'Pass & continue','primary');
   }else if(step===2){
    if(feels.length)h+='<div class="trailBefore"><strong>At first</strong> '+words(feels)+'</div>';
    h+='<p>What could '+kid+' try?</p>'+[s[2],s[4],'My own idea'].map((x,j)=>b('branch',x+icon('back','arrow'),'option',j)).join('');
   }else if(step===3){
    if(detail)h+='<div class="trailLine" role="status">'+(branch===2?'Take the other part. What might they say, do or show?':'<b>Try this line or invent one</b>'+partnerLines[i][branch])+'</div>';
    else if(after.length)h+='<div class="trailBefore">'+(feels.length?'<p><strong>At first</strong> '+words(feels)+'</p>':'')+'<p><strong>Now</strong> '+words(after)+'</p></div>';
    else if(branch<2)h+=hint('How would you finish the scene? A gesture works too.');
    h+=row(b('roles',detail?'Back to '+kid:'Swap roles','soft'),b('revisit',after.length?'Change feelings':'Feelings now?','soft'))+
     row(b('again','Try another path','soft'),b('nextStory','Next story','primary'));
   }else{
    if(feels.length)h+='<div class="trailBefore"><strong>At first</strong> '+words(feels)+'</div>';
    h+='<p>How might '+kid+' feel now? It can be the same.</p>'+pickFeel(after)+b('returnTrail',after.length?'See the story':'Pass & return','primary');
   }
   h+=row(b('shelf','All stories','text',shelf),b('view',view?'Hide clue':'Another view','text'),step===2?b('rethink','Back to feelings','text'):'');
  }
  draw(shell(left,h,'storyGame'));
 }
 function act(c,v){
  if(c==='shelf'){shelf=+v;change(shelf*6)}
  if(c==='story'){change(+v);step=1}
  if(c==='feel'){
   const values=step===4?after:feels;
   if(values.includes(+v))values.splice(values.indexOf(+v),1);
   else values.push(+v)
  }
  if(c==='choose'||c==='again'){step=2;view=false;detail=false}
  if(c==='rethink')step=1;
  if(c==='view')view=!view;
  if(c==='roles')detail=!detail;
  if(c==='revisit'){step=4;detail=false;view=false}
  if(c==='returnTrail'){step=3;view=false}
  if(c==='branch'){branch=+v;step=3;after=[];detail=false;note(2)}
  if(c==='nextStory'){change(shelf*6+(i+1)%6);step=1}
  render();
  if(step&&!['view','feel','roles'].includes(c))tell(el('app').querySelector('.storyText').textContent);
 }
 return {render,act};
};
