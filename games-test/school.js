/* First Day · a branching, replayable story. No names, logs, scores or saved feelings. */
'use strict';
const schoolClamp=(x,min,max)=>Math.max(min,Math.min(max,x));
function schoolPupil(){
 const s={x:-.4,z:5.14,vx:0,vz:0,angle:Math.PI,walk:0,phase:0};
 function move(dx,dz,dt,steer=1){
  let n=Math.max(1,Math.hypot(dx,dz)),v=2.05/n,k=1-Math.exp(-13*dt);
  s.vx+=(dx*v-s.vx)*k;s.vz+=(dz*v-s.vz)*k;
  let x=schoolClamp(s.x+s.vx*dt,-2.107,1.91),z=schoolClamp(s.z+s.vz*dt,1.294,5.56);
  // The pot beside the doorway has a circular footprint.
  if((x+1.35)**2+(z-.45)**2<.9**2)z=.45+Math.sqrt(.81-(x+1.35)**2);
  let speed=Math.hypot(x-s.x,z-s.z)/dt;
  if(speed>.08){
   let a=Math.atan2(x-s.x,z-s.z)-s.angle;
   s.angle+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-19*dt*steer))
  }
  s.phase+=speed*dt*5.12;s.walk+=(Math.min(1,speed*.59)-s.walk)*k;s.x=x;s.z=z
 }
 // Finish facing the door as the last foot settles, including after free walking.
 function approach(x,z,angle,remaining,dt){
  const ratio=Math.max(.085,remaining-.16);
  move((x-s.x)/ratio/2.05,(z-s.z)/ratio/2.05,dt,schoolClamp((remaining-.21)/.14,0,1));
  const turn=angle-s.angle;
  const blend=schoolClamp((.36-remaining)/.28,0,1);
  s.angle+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*28*blend))
 }
 return {s,move,approach}
}
// A fixed step keeps the soft ball's trajectory independent of frame rate.
// The basket has an open rim with a circular cross-section. A downward crossing counts.
function schoolToss(power,friend=false){
 const p=friend?[-.836,.895,-3.948]:[.32,.858,-2.76];
 const vertical=friend?3.21:3.71;
 const flight=(vertical+Math.sqrt(vertical**2+19.62*(p[1]-.36)))/9.81;
 const v=[-p[0]/flight,vertical,(-5.4-p[2])/flight*(friend?1:.564+.008*power)],r=.123,dt=1/120;
 let t=0,inside=false,done=false,impact=false;
 return {p,get elapsed(){return t},get done(){return done},get landed(){return inside},step(){
  if(done)return;
  let old=p[1];t+=dt;v[1]-=9.81*dt;
  for(let i=0;i<3;i++)p[i]+=v[i]*dt;
  const z=p[2]+5.4,dist=Math.hypot(p[0],z),dy=p[1]-.36,dr=dist-.362,len=Math.hypot(dr,dy);
  const ax=p[0]/(dist||1),az=z/(dist||1);
  if(!inside&&len<r+.025&&len>0){
   let ny=dy/len,nz=az*dr/len,nx=ax*dr/len,dot=v[0]*nx+v[1]*ny+v[2]*nz;
   if(dot<0){v[0]-=1.46*dot*nx;v[1]-=1.46*dot*ny;v[2]-=1.46*dot*nz;impact=true}
   p[0]+=(r+.025-len)*nx;p[1]+=(r+.025-len)*ny;p[2]+=(r+.025-len)*nz;
  }
  if(!inside&&old>=.36&&p[1]<.36&&dist<.245)inside=true;
  if(inside){p[0]*=.82;v[0]=0;p[2]+=( -5.4-p[2])*.22;v[2]=0}
  if(!inside&&p[1]<.36&&dist<.45&&z*v[2]<0){v[2]*=-.44;p[2]=-5.4+Math.sign(z)*.45}
  let floor=inside?.317:.056+r;
  if(p[1]<=floor&&v[1]<0){p[1]=floor;v[1]*=inside?-.155:-.425;v[2]*=.51;v[0]*=.51;impact=true;if(Math.abs(v[1])<.36||inside)done=true}
  if(p[2]<-6.96){p[2]=-6.96;v[2]*=-.24}
  if(t>2.8)done=true;
  const hit=impact;impact=false;return hit;
 }}
}
// Quiet room tone. Overlapping filtered rustles suggest a crowd without
// simulated speech, a sudden laugh or a repeating electronic chirp.
function schoolSound(){
 let ac,bus,lastGain=0;
 function wake(){
  if(!Play.sound||!(window.AudioContext||window.webkitAudioContext))return;
  try{
   if(!ac){
    ac=new (window.AudioContext||window.webkitAudioContext)();
    bus=ac.createGain();bus.gain.value=0;bus.connect(ac.destination);
    const buffer=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    for(const [i,hz] of [330,580,850,1280].entries()){
     const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),volume=ac.createGain();
     src.buffer=buffer;src.loop=true;
     filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=4+i;
     volume.gain.value=.55-i*.076;
     src.connect(filter);filter.connect(volume);volume.connect(bus);src.start(0,i*.41);
     const lfo=ac.createOscillator(),depth=ac.createGain();
     lfo.frequency.value=.61+i*.396;depth.gain.value=.28;
     lfo.connect(depth);depth.connect(volume.gain);lfo.start()
    }
   }
   if(ac.state==='suspended')ac.resume().catch(()=>{})
  }catch{ac?.close().catch(()=>{});ac=null}
 }
 function mix(level){
  if(!ac)return;
  const gain=Play.sound?level*.253:0;
  if(Math.abs(lastGain-gain)>.001||!gain&&lastGain){bus.gain.setTargetAtTime(gain,ac.currentTime,.085);lastGain=gain}
 }
 return {wake,mix,dispose(){if(ac){bus.disconnect();ac.close().catch(()=>{});ac=null}}}
}
// The offline review document supplies these same images as embedded data.
function schoolArt(id){
 const path='art/school/'+id+'.webp';
 return typeof bundledArt!=='undefined'?bundledArt[path]:path+'?v=16'
}
modules['first-day']=()=>{
 let state='start',view='start',world,renderer,frameId,closed=false,clock=0,earlier=0,carry=0,transition=null,drag=null,pan=0,tilt=0;
 let quiet=false,busy=0,arrived=false,feeling='',lastChoice='',path='',power=54,toss=null,watch=false,done=false,practice=0,noticed=[],press=0,lastPhase=-1;
 const map=schoolMap();
 let wheelSpeed=0,wheelAngle=0,pickup=0,held=false,viewSince=0,settledAt=0,previousShot=null,liveCamera=null;
 const atMap=()=>state==='draw'||state==='end'&&['own','share'].includes(path);
 const clamp=schoolClamp,player=schoolPupil(),kid=player.s,keys=new Set(),sound=schoolSound();
 const feelings={
  confident:['Confident','You spot a space on the rug.','Want to say hi first, or see how the game works?','Say hi to Jay','hello'],
  scared:['Scared','The room feels big.','Ms. June is close by. You can ask her to stay with you or take a moment.','Stand with Ms. June','help'],
  excited:['Excited','That orange ball looks fun!','Your feet want to run right over. What could you say to get a turn?','“Can I play too?”','invite'],
  alone:['Left out','They seem to know each other.','Jay glances your way. You could wave, wait or ask what made them laugh.','“What was so funny?”','joke'],
  mixed:['A mix','Part of you wants to join in.','Another part might want a quiet spot. You can do one thing now and change your mind later.','Find a window seat','window'],
  pass:['Not sure','You can leave it unnamed.','Look around first. You get to choose how close to the game you want to be.','Watch one turn','watch']
 };
 const toolsList=[['breathe','wind','Balloon breath'],['find','eye','Look around'],['ground','hand','Feet or hands'],['ask','heart','Ask for help']];
 const chatter=['“Remember yesterday?”','“It landed in my shoe!”','“Ha ha!”','“My turn!”'];
 const objectClues=[['Clock',.256,.303],['Board',.50,.386],['Basket',.5,.676]];
 const step=(value,text,em=false,iconName='')=>b('route12',(iconName?icon(iconName):'')+'<span>'+text+'</span>'+icon('back','arrow'),'step12'+(em?' chosen12':''),value);
 const link=(value,text)=>b('route12',text,'text',value);
 const choose=(value,text,cls='')=>b('route12',text,'soft '+cls,value);
 const title=(tag,head,body)=>label(tag)+'<h2>'+head+'</h2>'+(body?'<p>'+body+'</p>':'');
 const options=(...opts)=>'<div class="schoolOptions">'+opts.join('')+'</div>';
 const actBtn=(value,text)=>b('route12',text,'primary',value);
 const tiny=(...opts)=>'<div class="schoolLinks">'+opts.join('')+'</div>';
 const voices=()=>arrived&&['room','feel','response','toolkit','practice','look','ground','ask','invite','joke','hello'].includes(state);
 function render(){
  // Restarting builds a fresh stage. The previous canvas belonged to the disposed game.
  draw('<div class="schoolLayout"><div class="schoolView"><div id="schoolStage" class="schoolStage">'+
   '<img id="schoolStill" alt="" src="'+schoolArt('start')+'"><canvas id="schoolFilm" width="660" height="426" aria-hidden="true" hidden></canvas><canvas id="schoolCanvas" aria-hidden="true"></canvas>'+
   '<div id="schoolTone"></div><div id="schoolVoices" aria-hidden="true">'+chatter.map((x,i)=>'<span class="talk t'+i+'">'+x+'</span>').join('')+'</div>'+
   '<div id="schoolLayer"></div><div id="schoolBall" hidden></div></div>'+
   '<div class="sceneBar"><span id="cameraHint"></span>'+b('simple12','Use story view','text','','hidden id="simple12"')+b('hush',icon('ear')+'<span>Quiet scene</span>','soft','','id="hush" aria-pressed="false"')+'</div>'+
   '<span class="sr" id="schoolAlt"></span></div><div id="schoolStory" tabindex="-1"></div></div>');
  const stage=el('schoolStage');
  stage.onpointerdown=e=>{
   if(paused||transition||!renderer||atMap()||['look','toss','practice','ground'].includes(state)||e.target.closest('button')||e.button!==0)return;
   drag={x:e.clientX,y:e.clientY,pan,tilt};if(e.isTrusted)stage.setPointerCapture(e.pointerId)
  };
  stage.onpointermove=e=>{if(drag){pan=clamp(drag.pan-(e.clientX-drag.x)*.002,-.48,.48);tilt=clamp(drag.tilt+(e.clientY-drag.y)*.002,-.28,.23)}};
  stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=()=>{drag=null};
  window.addEventListener('keyup',up);window.addEventListener('blur',unfocus);
  panel();start3D();
  frameId=requestAnimationFrame(loop)
 }
 let canSwitch=false,stillFrame='';
 function start3D(){
  const canvas=el('schoolCanvas'),T=window.Meadow3D;
  width=height=0;previousShot=liveCamera=null;canvas.hidden=false;canvas.style.visibility='hidden';canSwitch=false;
  try{
   const context=T&&canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'default'});
   if(context){
    renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));
    canvas.addEventListener('webglcontextlost',lost);
    world=buildSchool(T);renderWorld(busy);
    if(renderer){canSwitch=true;panel()}
   }else fallback()
  }catch(err){console.warn('Using the school story view.',err);fallback()}
 }
 let width=0,height=0,frameCost=0,frameSamples=0;
 const reels={door:['hall',42],lockers:['hide',30],enter:['enter',48]};
 function resize(){
  const stage=el('schoolStage'),w=stage.clientWidth,h=stage.clientHeight;
  if(w&&h&&(width!==w||height!==h)){renderer.setSize(w,h,false);width=w;height=h}
 }
 function lost(e){e.preventDefault();fallback()}
 function release(){
  el('schoolCanvas')?.removeEventListener('webglcontextlost',lost);
  const old=renderer,assets=world;world=renderer=null;
  try{assets?.dispose()}catch{}
  try{old?.dispose();old?.forceContextLoss()}catch{}
 }
 function fallback(){
  if(closed)return;
  release();unfocus();
  el('schoolCanvas').hidden=true;el('schoolStill').hidden=false;
  // Decode only the current filmstrip on devices without WebGL.
  previousShot=null;
  if(transition)arrive();else panel()
 }
 function filmFrame(){
  if(!transition)return;
  const [,count,img]=reels[transition.next],film=el('schoolFilm');
  if(!img?.complete||!img.naturalWidth){if(transition.time>.67)arrive();return}
  const k=Math.min(count-1,Math.floor(count*transition.time/transition.duration));
  if(transition.drawn===k)return;
  try{
   const w=film.width,h=film.height;
   film.getContext('2d').drawImage(img,k%6*w,Math.floor(k/6)*h,w,h,0,0,w,h);
   film.hidden=false;transition.drawn=k
  }catch{arrive()}
 }
 function syncView(){
  stillFrame='';
  const pics={start:'A child with a yellow backpack faces a green door at the end of a school hallway.',door:'You are outside Room 12. Lockers line the hallway.',lockers:'You stand by the blue lockers, to the right of the door.',welcome:'Ms. June, wearing glasses, waves hello by the classroom door.',room:'Four classmates are gathered around an orange basket on a round rug. A teacher stands nearby.',jay:'Jay turns toward you in an orange shirt.',teacher:'Ms. June waves by the bookshelves.',window:'Sunlight falls across a desk by the playground windows.',game:'A basket sits between the children on a round rug.',end:'Your classmates stand together around the rug.'};
  el('schoolAlt').textContent=atMap()?'':pics[view];
  const shot=schoolArt(view);if(!renderer&&el('schoolStill').getAttribute('src')!==shot)el('schoolStill').src=shot;
  el('cameraHint').textContent=atMap()?(state==='draw'?'Tap or drag to move a sticker':'Your playground'):state==='toss'?'Basket toss':state==='look'?'Look for the circles':state==='practice'||state==='ground'?'Follow your own pace':renderer?(state==='start'&&!Play.reduced?'Arrows to walk · Drag to look':'Drag to look around'):'Story view';
  el('simple12').hidden=!canSwitch||atMap();
  el('simple12').textContent=renderer?'Use story view':'Use live 3D';
  el('simple12').disabled=!!transition;
  if(!transition)el('schoolFilm').hidden=true;
  el('hush').setAttribute('aria-pressed',String(quiet));el('hush').lastElementChild.textContent=quiet?'Quiet scene on':'Quiet scene';
  el('schoolStage').classList.toggle('live3d',!!renderer);
 }
 function panel(){
  const story=el('schoolStory'),layer=el('schoolLayer');let text='',overlay='';
  if(transition){
   text=title('First day',transition.message,'')+link('skip','Skip the walk');
  }else switch(state){
   case 'start':
    text=title('Maple Grove School','Your first morning','Yellow backpack. New school. Your classroom is at the end of the hall. Can you find Room 12?')+
     options(step('walk','Walk to Room 12',true,'flag'))+'<p class="aside12">There’s chatter inside. Choose Quiet scene anytime for fewer sounds and words.</p>';break;
   case 'door':
    text=title('At the door','What do you do?','You hear voices through the door. Your hand is almost on the handle.')+
     options(step('enter','Walk in'),step('hide','Hide by the lockers for a bit'),step('knock','Knock for the teacher'));break;
   case 'lockers':
    text=title('A moment in the hall','A little more time','The locker feels cool against your hand. You can still see the door. What would help?')+
     options(step('knock','Ask someone to walk in with me'),step('enter','Go in when I’m ready'),step('hallEnd','Stay here and make a plan'));break;
   case 'welcome':
    text=title('Ms. June','“Hi! I’m glad you’re here.”','“Some kids are playing a game. We can go in together, or I can show you a quiet spot.”')+
     options(step('together','Walk in with Ms. June'),step('seat','Try the quiet spot'),step('hallEnd','Plan a first step together'));break;
   case 'room':
    text=title('Inside Room 12',quiet?'A game on the rug':'So many voices',quiet?'Four kids are playing together. One has an orange ball. They seem to know each other already.':'Everyone’s talking at once. Two kids laugh near the basket. It seems like they all know each other already.')+
     options(step('feel','What am I feeling?',true),step('tools','Take a moment',false, 'wind'))+tiny(link('help','Find Ms. June'),link('window','Step aside'),link('finish','Finish here'));break;
   case 'feel':
    text=title('Check in','How do you feel?','Choose for yourself or for the kid in the story.')+'<div class="emotion12">'+Object.entries(feelings).map(([id,a])=>choose('feel-'+id,a[0])).join('')+'</div>'+tiny(link('tools','Try a tool first'),link('next','Pass'));break;
   case 'response':{
    const [name,head,body,action,key]=feelings[feeling];
    text=title(name,head,body)+options(step(key,action,true),step('tools','Try one of four tools',false,'wind'))+tiny(link('next','Other choices'),link('feel','Change feeling'),link('finish','Finish here'));break}
   case 'toolkit':
    text=title('A moment for you','What might help?','Try one, watch or skip. You can switch at any time.')+
     '<div class="toolGrid">'+toolsList.map(([key,symbol,name])=>b('route12',icon(symbol)+name,'toolBtn',key)).join('')+'</div>'+tiny(link('next','Keep going'),link('feel','Check in'));break;
   case 'practice':
    text=title('Balloon breath',Play.reduced?'At your own pace':'Follow the balloon',(Play.reduced?'Try a comfortable breath if you like.':'Try a comfortable breath as it grows and floats down.')+' Just watching is fine. Stop whenever you like.')+
     '<p id="breathCue" class="cue12" role="status">'+(practice%7<3?'Gently in, if you like':'Let it float out')+'</p>'+options(step('finishTool','I’m done',true))+tiny(link('tools','Switch tools'),link('next','Skip'));
    overlay='<div class="breath12"><div id="puff12"><svg aria-hidden="true" viewBox="0 0 160 210"><defs><radialGradient id="air12" cx=".31" cy=".21" r=".87"><stop stop-color="#ffceb0"/><stop offset=".45" stop-color="#ff9475"/><stop offset=".83" stop-color="#f17059"/><stop offset="1" stop-color="#d7554f"/></radialGradient></defs><path d="M80 149c-24 24 26 26-7 58" stroke="#99654d" stroke-width="1.6" fill="none"/><path d="M80 141 73 155Q80 158 87 155Z" fill="#c95245"/><path d="M80 148C66 148 17 111 17 67A63 63 0 0 1 143 67C143 111 94 148 80 148" fill="url(#air12)"/><path d="M34 53Q39 29 62 23" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".62"/><circle cx="32" cy="68" r="4" fill="#ffede2"/><path d="m80 55 7 15 16 2-12 12 3 16-14-8-14 8 3-16-12-12 16-2Z" fill="#ffefb9"/></svg></div></div>';break;
   case 'look':
    text=title('Look around · '+noticed.length+' of 3','Find three things','Can you spot these in the room? Tap a circle or choose a name as you find it.')+
    '<div class="emotion12 findList">'+objectClues.map(([name],i)=>b('find12',(noticed.includes(i)?icon('check'):'')+name,'soft',i,noticed.includes(i)?'disabled':'')).join('')+'</div>'+tiny(link('tools','Switch tools'),link('next','Skip'));
    overlay=objectClues.map(([name,x,y],i)=>noticed.includes(i)?'':b('find12',String(i+1),'pin12',i,'style="left:'+(x*100)+'%;top:'+(y*100)+'%" aria-label="Find the '+name.toLowerCase()+'"')).join('');break;
   case 'ground':
    text=title('Feet or hands',press?'Let go gently':'Find some support',press?'Let your weight rest. What do you notice?':'If you like, gently press your feet into the floor or your hands together. You can imagine it, too.')+
    options(step(press?'finishTool':'press',press?'Release':'Press gently',true,'hand'))+tiny(link('tools','Switch tools'),link('next','Skip'));
    overlay='<div class="touch12 '+(press?'pressed':'')+'">'+icon('hand')+'</div>';break;
   case 'ask':
    text=title('Ask for help','What could you say?','You can say the words, point or try your own version.')+
    options(step('near','“Can you stand with me?”'),step('space','“Is there somewhere quieter?”'),step('gesture','Point to a seat'))+tiny(link('tools','Switch tools'));break;
   case 'answer':
    text=title('Ms. June','“Of course.”',lastChoice==='near'?'“I can stay right here. Let’s look around together.”':lastChoice==='gesture'?'“The seat you pointed to is open. I’ll show you.”':'“There’s a spot by the window. We can sit there together.”')+
    options(step('finishTool','Take a moment together',true))+tiny(link('tools','Try another tool'));break;
   case 'after':
    text=title('Check in again','What do you notice?','The game turned down the chatter. Do you feel the same, different, or a little of both?')+
    options(step(view==='window'?'window':'next',view==='window'?'Stay by the window':'Choose my next step',true),step('feel','Pick a feeling again'),step('tools','Try a different tool'))+tiny(link('finish','Finish here'));break;
   case 'next':
    text=title('Your next step','Where would you like to go?','You can join in, watch or take a break.')+options(step('hello','Say hi to Jay'),step('watch','Watch a turn'),step('window','Sit by the window'))+tiny(link('help','Ask Ms. June'),link('tools','Four tools'),link('finish','Finish here'));break;
   case 'help':
    text=title('Ms. June','“Would you like company?”','“I can introduce you to Jay, or we can watch the game from over here.”')+
    options(step('hello','Meet Jay together'),step('watch','Watch together'),step('ask','Ask for something else'))+tiny(link('tools','Four tools'));break;
   case 'joke':case 'hello':case 'invite':
    text=title('Jay',state==='invite'?'“Sure! You’re up next.”':state==='joke'?'“It was my shoe!”':'“Hey, I’m Jay!”','“I tried to toss the ball in the basket and it landed in my shoe. We’re trying again. Want a turn?”')+
    options(step('play','Try a toss',true),step('watch','Watch Jay first'),step('window','Maybe later'))+tiny(link('tools','Take a moment'));break;
   case 'window':
    if(renderer&&!Play.reduced)overlay=b('spin12','','pinwheel12','','aria-label="Spin the pinwheel"');
    text=title('By the window','A spot of your own','You can see the playground from here. Ms. June leaves a pencil on the desk. The game will still be there.')+
     options(step('draw','Pick up the pencil and draw',true),step('watch','Watch the others'),step('hello','Go say hi'))+tiny(link('tools','Four tools'),link('finish','Finish here'));break;
   case 'draw':
    overlay=map.html();
    text=title('Your playground','Make a map','Add stickers or draw with the crayon. Jay asks, “Can I add a slide?”')+
     options(step('share','“Yes, add a slide!”'),step('own','“I’d like to finish my own.”'))+tiny(link('window','Back to the window'));break;
   case 'toss':{
    let headline=done?(watch?'Jay’s turn is over':toss.landed?'Right in the basket!':'It bounced away!'):watch?'Jay takes a turn':toss?'Off it goes!':held?'Try a soft toss':'Your turn';
    const feedback=done?(watch?'Jay looks over. “Want to try, or shall we do something else?”':toss.landed?'Jay grins. “That one went in!”':power<54?'“Want to try a little more push?”':'“Want to try a softer toss?”'):watch?'Jay sends the ball in a high arc. Watch where it lands.':toss?'Watch where it lands.':held?'Choose how hard to throw. You can try again as often as you like.':'Tap the orange ball on the rug to pick it up. Or watch Jay try first.';
    text=title('On the rug',headline,feedback);
    if(!watch&&!toss){
     if(!held){
      overlay=b('route12','<span>Pick up</span>','grab12','pickup','aria-label="Pick up the orange ball"');
      text+=actBtn('pickup','Pick up the ball')
     }else text+='<div class="power12"><label for="power12">Softer <span>Stronger</span></label><input id="power12" type="range" min="0" max="100" value="'+power+'" aria-label="Throw strength"></div>'+actBtn('throw','Toss the ball')+link('put','Put it down')
    }
    if(done)text+=options(step('play',watch?'Take my turn':'Try another toss',true),step('finish','Finish the story'));
    else if(toss)text+='<p class="cue12" role="status">Ball in the air…</p>';
    text+=tiny((!watch&&!toss)?link('watch','Watch Jay'):'',link('next','Step away'),!done?link('finish','Finish here'):'');break}
   case 'end':{
    if(atMap())overlay=map.html(true);
    const summary={pause:'You took a look around Room 12. You can decide what comes next another time.',ready:'You found the ball and chose when to stop. You can try a toss another day.',hallEnd:'You and Ms. June agree to meet by the lockers and walk in together when you’re ready.',share:'Jay adds a slide to your map. Now there’s a place on the map you both know.',own:'Jay nods. You take your time finishing the map, and Jay finds another pencil.',watch:'You stayed close and watched a turn. Jay saved you a spot if you want it later.',ball:'You took a turn. Jay waves you over to sit down.',window:'You found a place by the window. You can start there again tomorrow.'};
    text=title('A stopping place','One piece of a first day',summary[path]||'You chose where to start. You can always try a different way next time.')+
     '<p class="aside12">If this kid came back tomorrow, what would you want them to remember?</p>'+
     options(step('replay','Try another path',true))+tiny(b('home','Back to games','text'));break}
  }
  preserve(story,text);layer.innerHTML=overlay;
  if(state==='draw')map.bind();
  el('schoolStage').classList.toggle('fixed12',atMap()||['look','practice','toss','ground'].includes(state));
  if(el('schoolBall'))el('schoolBall').hidden=!!renderer||state!=='toss';
  
  if(el('power12'))el('power12').oninput=e=>{power=Number(e.target.value)};
  if(!transition){let title=story.querySelector('h2');if(title)tell(title.textContent)}
  syncView();updateEffects(0);
 }

 function go(next,shot=view){
  // Limit interpolated moves to clear lines of sight inside the room.
  if(shot!==view){
   previousShot=renderer&&arrived&&!transition&&['jay','teacher','room','game','end'].includes(shot)&&
    ['jay','teacher','room','game','end'].includes(view)&&!Play.reduced?liveCamera:null;
   viewSince=clock
  }
  state=next;view=shot;transition=null;keys.clear();drag=null;pan=tilt=0;
  if(state!=='toss'){toss=null;done=false;watch=false}
  if(view==='door'){kid.z=1.398;kid.x=-.527;kid.angle=Math.PI}
  if(view==='lockers'){kid.z=1.726;kid.x=1.878;kid.angle=Math.PI*1.265}
  kid.walk=kid.vx=kid.vz=0;
  if(next==='room')arrived=true;
  if(next==='draw'||atMap())previousShot=null;
  if(next==='look')noticed=[];
  if(next==='practice'){practice=0;lastPhase=-1}
  if(next==='ground')press=0;
  panel();
  if(!transition&&document.activeElement===document.body)el('schoolStory').focus({preventScroll:true});
 }
 function travel(next,shot,message,duration){
  if(Play.reduced){go(next,shot);return}
  if(!renderer){
   const reel=reels[next];
   for(const other of Object.values(reels))other[2]=null;
   const img=new Image();img.src=schoolArt('walk-'+reel[0]);reel[2]=img
  }
  if(next==='door'&&renderer)duration=.3+Math.hypot(kid.x+.527,kid.z-1.398)/2.05;
  transition={next,shot,message,duration,time:0,source:view};
  pan=tilt=0;keys.clear();drag=null;panel()
 }
 function arrive(){
  const tr=transition;if(!tr)return;
  reels[tr.next][2]=null;
  if(tr.next==='enter'){arrived=true;go(tr.shot==='window'?'window':'room',tr.shot)}
  else go(tr.next,tr.shot)
 }
 function enter(seat){
  if(seat)quiet=true;
  if(Play.reduced){arrived=true;go(seat?'window':'room',seat?'window':'room');return}
  travel('enter',seat?'window':'room','The door opens…',2.48)
 }
 function startBall(friend){
  watch=friend;done=held=false;pickup=0;toss=friend?schoolToss(54,true):null;path=watch?'watch':'ready';go('toss','game')
 }
 function finishTool(){
  quiet=true;busy=0;
  go('after',state==='answer'&&(lastChoice==='space'||lastChoice==='gesture')?'window':'room')
 }
 function act(c,v){
  if(c==='map12'&&state==='draw')return map.act(c,v);
  if(c==='simple12'){
   if(transition)return;
   if(renderer)fallback();
   else{
    // WebGL contexts are tied to the old canvas even after disposal.
    const old=el('schoolCanvas');old.replaceWith(old.cloneNode(false));start3D()
   }
   return
  }
  if(c==='spin12'&&state==='window'){
   wheelSpeed=14;note(4,.3);tell('The pinwheel turns. What else do you see?');return
  }
  if(c==='hush'){quiet=!quiet;if(state==='room'&&!transition)panel();else syncView();return}
  if(c==='find12'&&state==='look'){
   if(noticed.includes(+v))return;
   noticed.push(+v);note(noticed.length, .14);
   if(noticed.length===3)finishTool();else panel();return
  }
  if(c!=='route12')return;
  sound.wake();
  if(v==='skip'){arrive();return}
  if(transition)return;
  if(v.startsWith('feel-')){feeling=v.slice(5);go('response','room');return}
  switch(v){
   case 'walk':travel('door','door','Following the arrows…',2.13);break;
   case 'hide':travel('lockers','lockers','By the lockers…',1.44);break;
   case 'knock':Play.tone(165,0,.082);Play.tone(165,.17,.089);go('welcome','welcome');break;
   case 'enter':case 'seat':case 'together':enter(v==='seat');break;
   case 'tools':lastChoice='';go('toolkit',view==='game'?'room':view);break;
   case 'feel':go('feel','room');break;
   case 'breathe':go('practice','room');break;
   case 'find':go('look','room');break;
   case 'ground':go('ground','window');break;
   case 'press':press=1;panel();break;
   case 'ask':go('ask','teacher');break;
   case 'near':case 'space':case 'gesture':lastChoice=v;go('answer','teacher');break;
   case 'finishTool':finishTool();break;
   case 'next':go('next','room');break;
   case 'hello':case 'invite':case 'joke':go(v,'jay');break;
   case 'help':go('help','teacher');break;
   case 'window':case 'draw':path='window';go(v,'window');break;
   case 'play':startBall(false);break;
   case 'watch':startBall(true);break;
   case 'pickup':case 'put':
    if(state==='toss'&&!toss){held=v==='pickup';note(held?2:0,.12);panel()}break;
   case 'throw':if(held&&!toss){path='ball';toss=schoolToss(power);panel()}break;
   case 'own':case 'share':case 'hallEnd':if(v==='share')map.share();path=v;go('end',v==='hallEnd'?'welcome':'window');break;
   case 'finish':
    if(view==='window')path='window';
    else if(state!=='toss')path='pause';
    else if(toss&&!done)path=watch?'pause':'ball';
    go('end',view==='window'?'window':'end');break;
   case 'replay':openGame('first-day');break;
  }
 }
 function up(e){keys.delete(e.key.toLowerCase())}
 function unfocus(){keys.clear();drag=null}
 function key(e){
  const k=e.key.toLowerCase();
  if(state==='start'&&!transition&&['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k)&&e.target?.tagName!=='INPUT'){
   e.preventDefault();
   if(Play.reduced||!renderer){if(['w','arrowup'].includes(k))act('route12','walk');return}
   keys.add(k);
  }
 }
 function updateEffects(dt){
  const level=quiet?0:voices()?1:0;
  busy+=(level-busy)*(Play.reduced?1:1-Math.exp(-dt*3.25));
  const speaking=el('schoolVoices');
  
  speaking.classList.toggle('easy12',Play.reduced);
  let ease=quiet?1-busy:0;
  if(state==='practice'){
   let phase=Math.floor(practice/7),frac=practice%7;
   const puff=el('puff12');
   ease=quiet?1:Math.min(1,practice/7);
   if(puff){
    const k=frac<3?frac/3:(7-frac)/4;
    const air=Play.reduced?1:.5-.5*Math.cos(Math.PI*k);
    puff.style.transform='translateY('+(20-22*air)+'%) scale('+(.57+.43*air)+')';
    const j=phase*2+(frac<3?0:1);
    if(lastPhase!==j){
     lastPhase=j;el('breathCue').textContent=frac<3?'Gently in, if you like':'Let it float out';note(frac<3?1:0,.45)
    }
   }
  }
  if(state==='look'&&!quiet)ease=noticed.length/3;
  if(state==='ground'&&press)ease=.7;
  if(state==='answer')ease=.77;
  el('schoolTone').style.opacity=String(ease*.085);
  speaking.style.opacity=String(state==='look'||transition||view!=='room'?0:busy*(1-ease));
  sound.mix(paused?0:busy*(1-ease));
  const mark=el('schoolBall');
  mark.hidden=!!renderer||state!=='toss';
  if(!mark.hidden){
   const [x,y,z]=ballPosition();
   const depth=Math.max(.72,-z-2.006),a=Math.atan2(y-1.232,depth)+.16;
   mark.style.top=clamp(50-88.36*Math.tan(a),4,96)+'%';mark.style.left=clamp(50+57*x/(depth*.987+(1.232-y)*.159),8,92)+'%';
   const grab=el('schoolLayer').querySelector('.grab12');
   if(grab){grab.style.left=mark.style.left;grab.style.top=mark.style.top}
   mark.style.width=clamp(14/(depth*.987+(1.232-y)*.159),3.8,18)+'%';
   mark.classList.toggle('landed12',!!toss?.landed);
  }
  return busy*(1-ease);
 }
 function ballPosition(){
  if(toss)return toss.p;
  const u=pickup*pickup*(3-2*pickup);
  return [.234+.086*u,.181+.677*u+.09*Math.sin(Math.PI*u),-3.63+.87*u]
 }
 function physics(dt){
  if(transition){
   const tr=transition;tr.time+=dt;
   if(tr.next==='door'||tr.next==='lockers'){
    let x=tr.next==='door'?-.527:1.878,z=tr.next==='door'?1.398:1.726;
    player.approach(x,z,tr.next==='door'?Math.PI:Math.PI*1.265,tr.duration-tr.time,dt)
   }
   if(tr.time>=tr.duration||Play.reduced)arrive()
  }else if(state==='start'){
   const down=(a,b)=>Number(keys.has(a)||keys.has(b));
   player.move(down('d','arrowright')-down('a','arrowleft'),down('s','arrowdown')-down('w','arrowup'),dt);
   if(kid.z<=1.68&&Math.abs(kid.x)<1.12)travel('door','door','At Room 12…',.45)
  }
  if(!Play.reduced){wheelSpeed*=Math.exp(-dt*1.34);wheelAngle+=dt*wheelSpeed}
  if(state==='practice'){practice+=dt;if(practice>=14)finishTool()}
  if(state==='toss'&&!toss)pickup=Play.reduced?Number(held):clamp(pickup+(held?1:-1)*dt*2.65,0,1);
  if(toss&&!done&&(!watch||!previousShot||Play.reduced)){
   if(Play.reduced){while(!toss.done)toss.step()}
   else if(toss.step())Play.tone(187,0,.085,'sine',.08);
   if(toss.done){done=true;settledAt=clock;panel();if(toss.landed)note(3,.26)}
  }
 }
 function renderWorld(level){
  if(!renderer||!world){previousShot=null;filmFrame();return}
  resize();if(!width||!height)return;
  // A still classroom only needs repainting after a change to the scene.
  if(Play.reduced){
   const key=[width,height,view,pan,tilt,quiet,level,held,done,pickup,toss?.elapsed].join('|');
   if(key===stillFrame)return;
   stillFrame=key
  }else stillFrame='';
  const {views,pose:q}=world,tr=transition;
  let v=views[view].slice(),k=tr?clamp(tr.time/tr.duration,0,1):0;
  const ease=x=>x*x*(3-2*x),mix=(a,b,s)=>a.map((n,i)=>n+(b[i]-n)*s);
  if(view==='start'){
   const f=clamp((5.14-kid.z)/(5.14-1.398),0,1);
   v=mix(v,views.door,f);
   const follow=tr?.next==='door'?1-ease(k):1;
   v[0]+=(kid.x*.6+.24)*follow;v[3]+=(kid.x*.39+.14-v[3])*follow;
   v[2]+=(kid.z+3.54-f*.452-v[2])*follow
  }
  Object.assign(q,{hx:kid.x,hz:kid.z,angle:kid.angle,walk:kid.walk,phase:kid.phase,view,adult:view==='welcome'?1:0,first:arrived||view==='welcome',door:arrived?1:0,still:Play.reduced,noisy:level,wave:view==='jay',tossing:watch&&toss&&!done?Math.max(0,1-toss.elapsed/.85):0});
  if(tr&&tr.next==='lockers')v=mix(v,views.lockers,ease(k));
  if(tr&&tr.next==='enter'){
   q.first=true;q.adult=0;q.door=ease(clamp(k*2.65,0,1));
   const origin=views[tr.source],step=[0,1.32,1.368,0,1.21,-3.4,56];
   v=k<.359?mix(origin,step,ease(k/.359)):mix(step,views.room,ease((k-.359)/.641))
  }
  const elapsed=clock-viewSince;
  if(previousShot&&elapsed<.62&&!Play.reduced&&!tr)v=mix(previousShot,v,ease(elapsed/.62));
  else previousShot=null;
  if(!Play.reduced&&view==='start'&&!q.first){
   v[1]+=.014*kid.walk*Math.cos(kid.phase*2);v[0]+=.022*kid.walk*Math.sin(kid.phase)
  }
  liveCamera=v;q.breeze=wheelAngle;q.quiet=quiet;q.elapsed=Play.reduced?3:elapsed;q.track=toss?clamp(1-toss.p[1]*.83,-.6,1):.2;
  q.reaction=done&&!Play.reduced?clamp(1-(clock-settledAt)*.85,0,1):0;
  q.ball=state==='toss'?ballPosition():[.859,.86+(Play.reduced?0:level*.042*Math.sin(clock*4)),-4.283];
  world.frame(Play.reduced?1.25:clock,width/height,v,pan,tilt);
  if(state==='window'){
   const pin=el('schoolLayer').querySelector('.pinwheel12');
   if(pin){
    const [x,y]=world.project(-4.49,1.48,-4.70);
    pin.style.left=(x*100)+'%';pin.style.top=(y*100)+'%';pin.hidden=x<.08||x>.92||y<.12||y>.79
   }
  }
  if(state==='toss'&&!held&&!toss){
   let grab=el('schoolLayer').querySelector('.grab12');
   if(grab){const [x,y]=world.project(...q.ball);grab.style.left=(x*100)+'%';grab.style.top=(y*100)+'%'}
  }
  if(state==='look'){
   [[-3.35,2.66,-9.43],[0,1.92,-9.37],[0,.29,-5.4]].forEach((pos,i)=>{
    const m=el('schoolLayer').querySelector('[data-v="'+i+'"]');if(!m)return;
    const [x,y]=world.project(...pos);m.style.left=clamp(100*x,7,93)+'%';m.style.top=clamp(100*y,9,91)+'%'
   })
  }
  renderer.render(world.scene,world.cam);
  if(!el('schoolStill').hidden){
   // Some embedded browsers expose WebGL2 but produce an empty first frame.
   const gl=renderer.getContext(),pixel=new Uint8Array(4);
   gl.readPixels(gl.drawingBufferWidth>>1,gl.drawingBufferHeight>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
   if(gl.isContextLost()||pixel[0]+pixel[1]+pixel[2]<8){fallback();return}
   el('schoolCanvas').style.visibility='visible';el('schoolStill').hidden=true
  }
 }
 function loop(now){
  if(closed)return;frameId=requestAnimationFrame(loop);
  if(paused||document.hidden){earlier=0;return}
  let span=earlier?now-earlier:16;
  // The first frame after opening or resuming starts the clock, even while idle.
  const moving=transition||keys.size||toss&&!done||drag||kid.walk>.03||
   state==='toss'&&pickup!==Number(held)||clock-viewSince<.75;
  if(earlier&&span<(moving?13:atMap()||Play.reduced?75:30))return;
  if(renderer&&moving&&earlier&&!Play.reduced){
   frameCost+=span;frameSamples++;
   if(frameSamples===30){
    if(frameCost>885&&renderer.getPixelRatio()>1)renderer.setPixelRatio(Math.max(1,renderer.getPixelRatio()-.25));
    frameSamples=frameCost=0
   }
  }
  const dt=Math.min(span*.001,.1);earlier=now;clock+=dt;carry+=dt;
  while(carry>=1/120){physics(1/120);carry-=1/120}
  const level=updateEffects(dt);
  try{if(!atMap())renderWorld(level)}catch(err){console.warn('Switching to illustrated school views.',err);fallback()}
 }
 function dispose(){
  closed=true;cancelAnimationFrame(frameId);
  window.removeEventListener('keyup',up);window.removeEventListener('blur',unfocus);
  sound.dispose();release()

 }
 return {act,key,render,onResume(){stillFrame='';if(['window','start','practice'].includes(state))panel()},onPause(){unfocus();sound.mix(0)},audio(){if(Play.sound)sound.wake();else sound.mix(0)},dispose}
};
