'use strict';
// All state belongs to the current page. No player identifiers or persistence.
const el=id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s));
const games={
 'story-stage':['Story Stage','Trade sentences and watch your story unfold.','stageArt','Pip-Read','star'],
 'first-day':['First Day','Find Room 12 and choose your way in.','schoolArt','Jay','house'],
 'brain-buttons':['Brain Buttons','Try four ways to take a break.','pond','Pip-Breathe','wind'],
 'stop-and-go':['Stop and Go','Race the trail. Watch the signs!','hill','Fern-Wave','flag'],
 'copy-cat':['Copy Cat','Echo a tune or make your own.','dusk','Marmalade-Leap','music'],
 'friend-match':['Friend Match','Turn over cards to find pairs.','camp','Mira','cards'],
 'three-in-a-row':['Three in a Row','Line up a team of three.','pond','Skye-Hello','grid'],
 'story-trails':['Story Trails','Choose how a story unfolds.','hill','Pip-Read','sparkle'],
 'weather-maker':['Weather Maker','Mix a sky for any kind of day.','dusk','Skye-Sing','sun'],
 'pocket-worlds':['Pocket Worlds','Build a little world together.','camp','Fern-Rest','star']
};
const pics=['hill','pond','dusk','camp'],places=['Treehouse','Pond','Sunset','Camp'];
const people=['Mira','Jay','Sam','Noor','Leo','Lin'];
const cast=['Pip-Hello','Fern-Wave','Marmalade-Hello','Skye-Hello','Pip-Dance','Fern-Rest','Marmalade-Leap','Skye-Sing','Pip-Breathe','Pip-Wonder','Pip-Read','Pip-Jump'];
const bits=['Kite','Wildflowers','Butterfly','Oak','Swallows','Sunrise'];
const pick=a=>a[Math.floor(Math.random()*a.length)], range=n=>Array.from({length:n},(_,i)=>i);
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const icon=Play.icon, img=(n,cl='',alt='')=>`<img class="${cl}" src="art/${n}.webp" draggable="false" alt="${alt}">`;
const b=(cmd,label,cls='',v='',extra='')=>`<button class="${cls}" data-c="${cmd}" data-v="${v}" type="button" ${extra}>${label}</button>`;
const row=(...a)=>'<div class="row">'+a.join('')+'</div>';
const group=(cmd,names,active,aria='Options')=>`<div class="seg" role="group" aria-label="${aria}">${names.map((t,i)=>b(cmd,t,'',i,'aria-pressed="'+(active===i)+'"')).join('')}</div>`;
const label=t=>'<span class="tag">'+t+'</span>', hint=t=>'<p class="hint">'+t+'</p>';
const dots=(n,k)=>`<span class="steps" aria-label="${k} of ${n}">${range(n).map(i=>'<i class="'+(i<k?'on':'')+'"></i>').join('')}</span>`;
const shell=(left,right,cls='')=>`<div class="shell ${cls}">${left}<div class="controls">${right}</div></div>`;
const scene=(name,content,cl='')=>`<div class="scene ${name} ${cl}">${content}</div>`;
const friend=(art,words,bg='hill',cl='')=>scene(bg,`<p class="bubble" id="speech" role="status">${words}</p>${img(art,'actor '+cl)}`,'withFriend');
const note=(slot=0,dur=.28)=>Play.tone([293.66,369.99,440,554.37,659,880][slot%6],0,dur,'sine',.13);
let current='',game=null,paused=false,prior=null,filter=0,bigLabels=false;
const modules={}, tasks=new Set();
function arm(t){
 t.start=performance.now();
 t.id=setTimeout(()=>{tasks.delete(t);t.fn()},Math.max(0,t.ms));
}
function wait(fn,ms){
 let t={fn,ms};tasks.add(t);if(!paused)arm(t);return t;
}
function clearTasks(){tasks.forEach(t=>clearTimeout(t.id));tasks.clear()}
function freeze(value){
 if(value===paused)return;
 paused=value;document.body.classList.toggle('paused',value);
 tasks.forEach(t=>{if(value){clearTimeout(t.id);t.ms-=performance.now()-t.start}else arm(t)});
}
function tell(s){el('status').textContent=s}
function sparkle(target,amount=15){
 if(!target||Play.reduced)return;
 const r=target.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
 for(let i=0;i<amount;i++){
  const a=2*Math.PI*i/amount,dist=40+Math.random()*95,star=document.createElement('i');
  star.className='spark';star.innerHTML=icon(i%2?'star':'sparkle');
  star.style.cssText=`left:${x}px;top:${y}px;--x:${Math.cos(a)*dist}px;--y:${Math.sin(a)*dist}px;color:${['#eaa233','#f38367','#1e9e8a','#fff6b2'][i%4]}`;
  document.body.append(star);setTimeout(()=>star.remove(),880);
 }
}
function bravo(t=''){Play.sfx.good();sparkle(document.querySelector('.actor, .centerpiece, .board, .scene'));if(t)tell(t)}
function preserve(node,html){
 const a=document.activeElement,inside=node.contains(a),key=inside&&a.dataset.c,val=inside&&a.dataset.v;
 node.innerHTML=html;
 if(inside&&key){const next=Array.from(node.querySelectorAll('button')).find(z=>z.dataset.c===key&&z.dataset.v===val&&!z.disabled);
 if(next)next.focus({preventScroll:true});else node.focus({preventScroll:true})}
}
function draw(html){preserve(el('app'),html)}
const menuGroups=[Object.keys(games),['story-stage','first-day','brain-buttons','weather-maker','story-trails','pocket-worlds'],['stop-and-go','copy-cat','friend-match','three-in-a-row']];
function covers(id,art){
 if(id==='story-stage')return stageCover();
 if(id==='brain-buttons')return PipScenes.meadow()+PipArt.figure();
 if(id==='first-day')return '<span class="stamp12">3D story</span>';
 if(id==='friend-match')return ['Jay','Mira','Noor'].map((n,i)=>`<span class="miniCard m${i}">${img(n)}</span>`).join('');
 if(id==='three-in-a-row')return '<span class="miniGrid">'+[0,1,1,1,0,null,null,1,0].map((n,i)=>`<i class="${i%4===0?'win':''}">${n==null?'':img(n?'Marmalade-Hello':'Skye-Hello')}</i>`).join('')+'</span>';
 const extras={
 'brain-buttons':img('Butterfly','flutter'),
 'stop-and-go':'<i class="signal"><i></i><i></i></i>',
 'copy-cat':'<em class="song">'+icon('music')+'</em>',
 'story-trails':img('Kite','floatKite'),
 'weather-maker':skyArt(['Cloud','Rain','Rainbow'],1),
 'pocket-worlds':img('Marmalade-Hello','pair1')+img('Pip-Hello','pair2')};
 return (extras[id]||'')+img(art,'lead');
}
function lobby(){
 const items=menuGroups[filter];
 draw(`<div class="welcome"><div><span class="kicker">Wavelength games · Test preview</span><h1>The <em>Meadow</em></h1></div>
 <div class="choose">${group('filter',['All games','Create & explore','Play a round'],filter,'Browse games')}${b('surprise',icon('sparkle')+'Pick for me','light')}</div></div>
 <div class="tiles">${items.map(id=>{const [name,desc,bg,art]=games[id];
 return b('open',`<span class="cover ${bg} ${id}">${covers(id,art)}</span><span class="tileLabel"><strong>${name}</strong>${icon('back','arrow')}<small>${desc}</small></span>`,'tile',id)}).join('')}</div>`);
 const pp=document.querySelector('.cover.brain-buttons');
 if(pp)PipArt.puppet(pp)(.24);
}
function topbar(){
 const title=current?games[current][0]:'The Meadow';
 document.title=title+' · Wavelength Psychology';
 el('bar').innerHTML=`<div class="barInner">${current?b('home',icon('back')+'<span>Games</span>','back','','aria-label="Back to games"')+'<h1>'+title+'</h1>':'<a class="logo" href="/resources">'+img('Signature','','Wavelength Psychology · Resources')+'</a>'}
 <div class="tools">${b('pause',current?'<span class="pauseMark"></span><span class="long">Pause</span>':icon('cards')+'<span>For adults</span>','light session','','aria-label="'+(current?'Pause and open session tools':'For adults and session tools')+'"')}
 ${b('audio','','circle','','id="audio"')}${b('options','<span class="sliders"><i></i><i></i><i></i></span>','circle','','aria-label="Play settings"')}</div></div>`;
 soundButton();
 el('foot').innerHTML=current?`${b('restart','Restart game','text')}<span>Wavelength Psychology</span>${b('ideas','Play together','text')}`:
 `<a href="/resources">Back to resources</a><span>No accounts, ads or saved answers.</span><a href="guide.html">Session guide</a>`;
}
function soundButton(){
 if(!Play.sound)Play.stopTones();
 const t=el('audio');
 t.innerHTML=icon(Play.sound?'soundOn':'soundOff');
 t.setAttribute('aria-label',Play.sound?'Mute sound':'Turn sound on');
 t.setAttribute('aria-pressed',String(Play.sound));
}
function openGame(id='',config={}){
 closePanel(false);clearTasks();Play.stopTones();all('.spark').forEach(n=>n.remove());
 if(game&&game.dispose)game.dispose();
 current=games[id]?id:'';game=null;
 document.body.dataset.game=current;
 topbar();showNotes(current);
 if(current){game=modules[current](config);game.render()}else lobby();
 window.scrollTo(0,0);el('app').focus({preventScroll:true});tell(current?games[current][0]:'The Meadow');
}
function modal(html){
 Narrator.stop();Play.stopTones();
 if(!paused){if(game&&game.onPause)game.onPause();prior=document.activeElement;freeze(true);el('page').setAttribute('inert','');el('shade').hidden=false}
 el('panel').innerHTML=html;
 el('panel').scrollTop=0;el('panel').focus({preventScroll:true});
}
function closePanel(resume=true){
 if(!paused)return;
 Narrator.stop();
 el('shade').hidden=true;el('page').removeAttribute('inert');el('panel').textContent='';freeze(false);
 if(resume&&prior?.isConnected)prior.focus({preventScroll:true});prior=null;
 if(resume)game?.onResume?.();
}
function applyPrefs(){
 document.body.classList.toggle('low',Play.reduced);
 document.body.classList.toggle('numbered',bigLabels);
}
function clean(){
 Narrator.reset();
 filter=0;Play.sound=false;Play.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;bigLabels=false;
 applyPrefs();openGame();Play.sound=false;soundButton();tell('Ready for a new player.');
}
document.addEventListener('click',ev=>{
 const target=ev.target.closest('button[data-c]');
 if(!target||target.disabled||(paused&&!el('panel').contains(target)))return;
 const {c,v}=target.dataset;
 switch(c){
  case 'open':openGame(v);break;
  case 'home':if(game?.confirmLeave&&v!=='confirmed')game.confirmLeave();else openGame();break;
  case 'filter':filter=+v;lobby();break;
  case 'surprise':openGame(pick(menuGroups[filter]));break;
  case 'audio':Play.sound=!Play.sound;soundButton();game?.audio?.();if(Play.sound)note(2);break;
  case 'resume':closePanel();break;
  case 'restart':if(game?.confirmReset)game.confirmReset();else openGame(current);break;
  case 'clean':clean();break;
  case 'options':case 'pause':case 'ideas':case 'plan':case 'pref':case 'route':case 'confirm':tools(c,v);break;
  case 'stDelete':case 'stReset':case 'stRevisit':
   if(current==='story-stage'&&paused&&el('panel').contains(target))game.act(c,v);break;
  default:if(game&&!paused)game.act(c,v,target,ev);
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();if(paused)closePanel();else if(current)tools('pause');return}
 if(paused){
  if(e.key==='Tab'){
   const a=all('#panel button:not(:disabled), #panel select, #panel a'), first=a[0],last=a[a.length-1];
   if(e.shiftKey&&(document.activeElement===first||document.activeElement===el('panel'))){last.focus();e.preventDefault()}
   else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}
  }
  return;
 }
 if(game&&game.key&&(!e.repeat||current==='first-day')&&!e.altKey&&!e.ctrlKey&&!e.metaKey)game.key(e);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&current&&!paused)tools('pause')});
window.addEventListener('pageshow',e=>{if(e.persisted)clean()});
el('app').tabIndex=-1;applyPrefs();
