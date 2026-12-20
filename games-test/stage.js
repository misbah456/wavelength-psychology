'use strict';
function stageCover(){
 const a=StoryArt;
 return PipArt.svg('0 0 800 500',a.place('forest').d('day')+'<g transform="translate(300 426) scale(3.42)">'+a.person(a.pieces.kid4.person)+'</g><g transform="translate(524 423) scale(2.4)">'+a.pieces.fox.d()+'</g><g transform="translate(552 200) scale(1.24)">'+a.pieces.butterfly.d()+'</g>','stArt','xMidYMid slice')
}

// A turn is one picture and an optional preset line. No names, transcripts or uploads.
modules['story-stage']=()=>{
 const A=StoryArt,copy=s=>JSON.parse(JSON.stringify(s)),clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 const excluded=new Set(['sword','scary','medicine','shadow','bones','toilet','cage','fire','bathtub','bath']);
 const faceTabs=[['feel','Face'],['pose','Pose'],['wear','Outfit'],['cloth','Fabric'],['skin','Skin'],['hair','Hair'],['hc','Color'],['eye','Eyes'],['size','Age'],['glasses','Glasses']];
 const poses=[['auto','Match face'],['rest','Stand'],['walk','Walk'],['wave','Wave'],['cheer','Cheer'],['hug','Reach']];
 const colors={skin:A.SKIN,hc:A.HAIRC,cloth:A.CLOTH,eye:['#16253f','#4a2817','#785334','#2d735d','#3c70a1','#665099']};
 const outfits={feel:A.FEEL,pose:poses,wear:A.WEAR.filter(([v])=>v!=='shadow'),size:A.SIZE,hair:A.HAIR,glasses:[[true,'With'],[false,'Without']]};
 const bubbles=['Hello!','Can I join?','Come sit by me.','Maybe later.','Wait for me!','No, thanks.','I need help.','I’m here.','I’m not sure…','Let’s go!','I need space.','I can wait.','I have an idea!','Tell me more.','I’m sorry.','Let’s try again.','Can we stop?','Yes, we can.','Where are you?','I’m listening.','Oh!','We did it!'];
 const actions=['found a secret.','went exploring.','heard a strange sound.','wanted a friend.','needed some space.','felt left out.','asked for help.','hid for a while.','waited.','came a little closer.','met someone new.','shared an idea.','changed the plan.','said no.','made a wish.','built a home.','helped a friend.','made a mistake.','tried again.','headed home.'];
 const links=['One day,','Then','Suddenly,','Meanwhile,','But','At last,'];
 const starts=['Something went missing.','A door appeared.','A visitor arrived.','It started to rain.','Everything went quiet.','There was a knock.','Things got mixed up.','Someone noticed.','They made a plan.','They took a break.','They tried another way.','To be continued…'];
 const flying=new Set('bird butterfly rocket sun star balloon plane cloud rainbow moon ghost'.split(' '));
 const btn=(c,l,v='',cls='stBtn',extra='')=>b('st'+c,l,cls,v,extra);
 const pickBtn=(c,l,v,active,cls='stBtn',extra='')=>btn(c,l,v,cls,'aria-pressed="'+!!active+'" '+extra);
 const page=()=>book[at],actor=()=>page()?.items.find(x=>x.uid===sel);
 const sym=n=>'<span class="stSign" aria-hidden="true">'+(n%2?'☾':'☀')+'</span>';
 const turn=n=>sym(n)+(n%2?'Moon':'Sun')+'’s turn';
 const art=p=>p.o?A.person(p.o):A.pieces[p.key].d();
 const frame=(content,view='0 0 800 500',cl='stArt')=>PipArt.svg(view,content,cl);
 const fresh=(place='meadow')=>({place,time:'day',weather:'clear',items:[],caption:'',speech:'',speaker:null});
 const choices='people';
 let book=[],at=0,seq=0,sel=null,mode='intro',tab=choices,style='',word='',prefix=0,subject='someone',verb=0,undo=[],drag=null,playing=false,elapsed=0,raf=0,last=0,show=0,refs=[],example=false;
 let promptIndex=0,settled=false,land,speech;
 function item(key,x,y,z){const p=A.pieces[key];return {key,uid:++seq,x,y,z:z||clamp(p.z*1.82,.85,3.1),dir:1,o:p.person?{...p.person,pose:'auto'}:null}}
 function sample(){
  const a=fresh('forest'),k=item('kid4',237,428,2.83),fox=item('fox',645,412,1.64),key=item('key',397,445,1);
  k.o.feel='surprised';a.items=[k,key];a.caption='One day, a little key appeared in the woods.';
  fox.dir=-1;
  const d=copy(a);d.items.push(fox);d.items[0].x=331;d.items[0].o.pose='walk';d.caption='A fox was looking for something.';d.speech='Where is it?';d.speaker=fox.uid;
  const e=copy(d);e.items[0].o.feel='happy';e.items[0].o.pose='wave';e.items[0].x=198;e.items[1].x=343;e.items[2].x=473;e.caption='Then someone had an idea.';e.speaker=k.uid;e.speech='Is this yours?';
  const f=copy(e);f.time='sunset';f.items.push(item('door',660,428,2.62));f.speech='';f.items[0].x=355;f.items[0].o.pose='cheer';f.items[2].x=526;f.items[1].x=595;f.items[1].y=332;f.caption='What do you think is behind that door?';return [a,d,e,f]
 }
 function tf(p){return 'translate('+p.x+' '+p.y+') scale('+(p.dir*p.z)+' '+p.z+')'}
 function bg(p){return A.place(p.place).d(p.time)}
 function sky(p){let spot=A.place(p.place);return spot.fixed?'':A.tint(p.time)+(spot.inside?'':A.weather(p.weather))}
 function piece(p,edit,small){
  let active=edit&&sel===p.uid,live=p.o||A.pieces[p.key].live;
  let extra=edit?' data-piece="'+p.uid+'" tabindex="0" role="button" aria-pressed="'+active+'" aria-label="Edit '+castName(p)+'"':'';
  let cls='stageChar'+(live&&!small?' breathing':'')+(p.o?.pose==='walk'?' stWalk':'');
  return '<g transform="'+tf(p)+'" class="stageItem"'+extra+' data-uid="'+p.uid+'">'+
   (active?'<ellipse rx="32" ry="6" fill="#fff8b8" stroke="#116568" stroke-width="2.2" stroke-dasharray="4 2"/>':'')+
   (live?'<ellipse rx="28" ry="5" fill="#243040" opacity=".14"/>':'')+
   '<g class="'+cls+'" style="animation-delay:-'+p.uid*.34+'s">'+art(p)+'</g>'+
   (edit?'<rect x="-26" y="-87" width="52" height="90" fill="transparent"/>':'')+'</g>'
 }
 function words(p){
  let speaker=p.items.find(x=>x.uid===p.speaker);
  if(!speaker||!p.speech)return '';
  const size=speaker.o?({little:58,kid:77,teen:91,grown:102}[speaker.o.size]||90)+(speaker.o.wear==='wizard'?12:0):74;
  const left=clamp(speaker.x,138,662),top=clamp(speaker.y-size*speaker.z-69,9,411);
  const point=clamp(speaker.x-left,-108,108);
  return '<g class="stTalk" pointer-events="all" transform="translate('+left+' '+top+')"><path d="M-14 46L'+point+' 69 14 46" fill="#fffdf4"/><rect x="-124" width="248" height="51" rx="24" fill="#fffdf4" stroke="#243040" stroke-opacity=".16" stroke-width="2"/><text y="34" fill="#213948" font-weight="700" text-anchor="middle" font-size="'+(p.speech.length>13?24:27)+'">'+p.speech+'</text></g>'
 }
 function picture(p,edit=false,small=false){
  return '<g class="stLand">'+bg(p)+'</g>'+p.items.slice().sort((l,r)=>(l.layer||0)-(r.layer||0)||l.y-r.y||l.uid-r.uid).map(x=>piece(x,edit,small)).join('')+'<g pointer-events="none">'+sky(p)+(small?'':words(p))+'</g>'
 }
 function remember(){
  pushUndo({scene:copy(page()),at,sel,style,word,tab})
 }
 function pushUndo(change){
  undo.push(change);if(undo.length>50)undo.shift()
 }
 const sections=[
  ['place','Places','house'],['people','Cast','paw'],['home','Things','cards'],['sky','Sky','sun'],['short','Words','chat']
 ];
 const groups={people:[['people','People'],['animals','Animals'],['pretend','Magic'],['here','On stage']],home:[['home','Home'],['build','Build'],['go','Travel'],['nature','Nature'],['treasure','Finds']]};
 const extraLooks=faceTabs.slice(2).map(([id,label])=>[id,({hc:'Hair color',cloth:'Outfit color'})[id]||label]);
 const badgeIcon=key=>key==='chat'?'<svg viewBox="0 0 48 48" class="ic" aria-hidden="true"><path d="M15 35H11a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v15a6 6 0 0 1-6 6H26L15 43zM15 21h1m8 0h1m8 0h1" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>':icon(key);
 const nick={kid1:'Rae',kid2:'Eli',kid3:'Lin',kid4:'Zoe',kid5:'Max',kid6:'Sam',kid7:'Noor',kid8:'Jay'};
 const titleOf=key=>nick[key]||A.pieces[key].n;
 const castName=(p,sc=page())=>{
  const matches=sc.items.filter(o=>titleOf(o.key)===titleOf(p.key));
  return titleOf(p.key)+(matches.length>1?' '+(matches.indexOf(p)+1):'')
 };
 const asSubject=(p,sc)=>nick[p.key]?castName(p,sc):'the '+castName(p,sc).toLowerCase();
 const thumb=p=>frame(p.o?A.head(p.o):art(p),p.o?'-25 -105 50 49':'-54 -105 108 110');
 function starter(id){
  const sc=fresh(['class','sea','space'][id]);
  if(id===0){sc.items=[item('kid7',254,429,2.9),item('rabbit',547,441,1.75)];sc.items[1].dir=-1;sc.caption='A rabbit hopped into class.'}
  if(id===1){sc.items=[item('whale',265,310,3.05),item('chest',587,436,1.86)];sc.caption='A whale found a treasure chest.'}
  if(id===2){sc.items=[item('rocket',228,325,2.56),item('alien',569,412,2.15)];sc.caption='Someone was waiting on the moon.'}
  return sc
 }
 function sheet(){
  const ideas=['A surprise at school','Hidden treasure','A trip to the moon'];
  draw('<section class="stOpening"><div class="stWelcome"><div class="stScene">'+frame(picture(sample()[2],false,true))+'</div><div class="stTitle">'+label('A story for two')+'<h2>One sentence at a time</h2><p>Take turns moving the characters. Say a line, give someone a speech bubble, or just show what happens next.</p>'+row(btn('New','Start a story','','primary'),btn('Example','▶ Watch an example','','soft'))+'</div></div><div class="stStarters"><h3>Or pick a story starter</h3><div>'+ideas.map((t,i)=>btn('Seed',frame(picture(starter(i),false,true))+'<span>'+t+icon('back','arrow')+'</span>',i,'stSeed')).join('')+'</div></div></section>');
 }
 // Mouse users can drag from the tray. Taps, keys and touch use the same placement logic.
 function addPiece(key,drop){
  const s=page();
  if(s.items.length>=24){showFull();return}
  remember();
  const spots=[[381,430],[606,410],[179,422],[474,317],[299,459],[662,288],[128,287],[395,274]];
  const [x,y]=spots.find(([a,b])=>s.items.every(q=>Math.hypot(q.x-a,q.y-(flying.has(key)?182:b))>134))||[170+(s.items.length*119)%465,310+(s.items.length*51)%130];
  const obj=item(key,x,flying.has(key)?182:y);
  if(drop)placeAt(obj,drop);
  bound(obj);s.items.push(obj);sel=obj.uid;word=style='';
  Play.sfx.tap();tell(castName(obj)+' added. Drag to move or tap to edit.');refresh()
 }
 function showFull(){
  tab='here';word=style='';shelf();header();
  tell('This picture has 24 pieces. Choose one to remove.')
 }
 function placeAt(obj,drop){
  obj.x=drop.x;obj.y=drop.y+(obj.o?39:31)*obj.z
 }
 function setup(){
  mode='edit';playing=false;cancelAnimationFrame(raf);last=0;refs=[];land=speech=null;
  draw('<div class="stRoom"><div class="stTop" id="stTop"></div><div class="stBench"><div class="stWork">'+
   '<div class="stCanvas"><svg id="stCanvas" viewBox="0 0 800 500" aria-label="Story picture. Tap a piece to edit. Drag or use arrow keys to move it."></svg></div>'+
   '<div id="stLine"></div><div class="stTimeline"><div id="stStrip" aria-label="Story turns"></div><div id="stDelete"></div></div></div>'+
   '<section class="stShelf" aria-label="Picture choices"><div id="stTabs" role="group" aria-label="Story tools"></div><div id="stBar"></div><div id="stStock"></div></section></div></div>');
  const canvas=el('stCanvas');
  const stock=el('stStock');
  const point=e=>{
   const r=canvas.getBoundingClientRect();
   return {x:(e.clientX-r.left)*800/r.width,y:(e.clientY-r.top)*500/r.height}
  };
  let held='';
  const release=()=>{held='';canvas.classList.remove('stDropZone')};
  stock.ondragstart=e=>{
   const tile=e.target.closest('[data-c=stAdd]');
   if(!tile||paused){e.preventDefault();return}
   held=tile.dataset.v;e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('text/plain',held)
  };
  stock.ondragend=release;
  canvas.ondragover=e=>{
   if(!held||paused)return;
   e.preventDefault();e.dataTransfer.dropEffect='copy';canvas.classList.add('stDropZone')
  };
  canvas.ondragleave=e=>{if(!canvas.contains(e.relatedTarget))canvas.classList.remove('stDropZone')};
  canvas.ondrop=e=>{
   if(!held||paused)return;
   e.preventDefault();const key=held;
   release();addPiece(key,point(e))
  };
  canvas.onpointerdown=e=>{
   if(paused||e.button!==0||drag)return;
   if(e.target.closest('.stTalk')){sel=page().speaker;act('stWords','speech');return}
   const g=e.target.closest('[data-piece]');
   if(!g){
    if(style==='move'&&actor()){remember();placeAt(actor(),point(e));bound(actor());tell(castName(actor())+' moved.')}
    else clearTools();
    refresh();return
   }
   let id=+g.dataset.piece,p=page().items.find(o=>o.uid===id);
   drag={g,p,x:e.clientX,y:e.clientY,x0:p.x,y0:p.y,edited:false,pointer:e.pointerId};
   if(e.isTrusted)canvas.setPointerCapture(e.pointerId);e.preventDefault()
  };
  canvas.onpointermove=e=>{
   if(!drag||paused||drag.pointer!==e.pointerId)return;
   let {g,p,x,y,x0,y0}=drag,scale=800/canvas.getBoundingClientRect().width;
   if(!drag.edited){if(Math.hypot(e.clientX-x,e.clientY-y)<4)return;remember();drag.edited=true;g.classList.add('stDragging')}
   p.x=x0+(e.clientX-x)*scale;p.y=y0+(e.clientY-y)*scale;bound(p);g.setAttribute('transform',tf(p));
   const bubble=canvas.querySelector('.stTalk');if(bubble&&page().speaker===p.uid)bubble.outerHTML=words(page())
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
   if(!drag||drag.pointer!==e.pointerId)return;
   const {p,edited}=drag;drag=null;
   if(!edited&&e.type!=='pointerup')return;
   if(!edited&&word==='speech'){act('stSpeaker',String(p.uid));return}
   const same=sel===p.uid;
   sel=p.uid;word='';style=edited?(same?style:''):p.o?'feel':'move';refresh()
  };
  refresh();window.scrollTo(0,0)
 }
 function bound(p){
  p.x=clamp(p.x,Math.min(174,45*p.z),800-Math.min(174,45*p.z));p.y=clamp(p.y,Math.min(472,110*p.z+4),489)
 }
 function header(){
  const sc=page();
  let prompt=!sc.items.length?(tab==='place'?'Choose a place to begin.':'Tap a character to add them.'):(at?'What happens next?':'Show or tell the first part.');
  if(actor())prompt='Drag to move. Tap to edit.';
  if(style==='move')prompt='Tap an open spot to move.';
  if(tab==='here'&&!style&&!word)prompt='Choose a piece to edit, even if it’s hidden.';
  if(word==='speech'&&sc.items.length)prompt='Pick a speaker and a line.';
  if(tab==='place'&&!style&&!word)prompt='Choose a setting for this turn.';
  if(!sc.items.length&&tab==='home')prompt='Tap a piece to add it.';
  preserve(el('stTop'),'<div class="stTurn '+(at%2?'moon':'sun')+'">'+turn(at)+'</div><span class="stNudge">'+prompt+'</span>'+
   btn('Undo','Undo','','stBtn',!undo.length?'disabled':'')+btn('Watch','▶ Play','','stBtn')+btn('Next',at<book.length-1?'Next page →':'Next turn →','','primary'));
 }
 function film(){
  const bar=el('stStrip');
  // Updating a face must not rebuild every preceding illustrated scene.
  const tile=i=>pickBtn('Go',frame(picture(book[i],false,true))+'<small>'+(i+1)+'</small>',i,i===at,'stThumb','aria-label="Edit turn '+(i+1)+'"');
  if(bar.children.length===book.length-1&&at===book.length-1){
   bar.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
   bar.insertAdjacentHTML('beforeend',tile(book.length-1));
  }else if(bar.children.length!==book.length)preserve(bar,book.map((_,i)=>tile(i)).join(''));
  else{
   for(let child of bar.children)child.setAttribute('aria-pressed','false');
   const restore=document.activeElement===bar.children[at];
   bar.children[at].outerHTML=tile(at);
   if(restore)bar.children[at].focus({preventScroll:true})
  }
  const active=bar.children[at];
  if(active.offsetLeft<bar.scrollLeft||active.offsetLeft+active.offsetWidth>bar.scrollLeft+bar.clientWidth)bar.scrollLeft=Math.max(0,active.offsetLeft-bar.clientWidth/2+active.offsetWidth/2);
  preserve(el('stDelete'),book.length>1?btn('Drop','Delete turn','','text'):'<span class="stHelp">'+(!page().items.length?'Pick a place, then add a friend.':style==='move'?'Tap an open spot to move.':actor()?'Drag to move. Tap to edit.':'Tap Next turn to carry the picture over.')+'</span>');
 }
 function drawLine(){
  const sc=page(),p=actor(),action=p?btn('Style',thumb(p)+'Edit',p.o?'feel':'move','stEdit','aria-label="Edit '+castName(p)+'"'):'';
  const caption=sc.caption||'＋ Story line';
  preserve(el('stLine'),action+btn('Words',caption,'short','stCaption'+(sc.caption?' filled':''))+btn('Words',badgeIcon('chat')+'Talk','speech','stBtn'));
 }
 function refresh(){
  if(mode!=='edit')return;
  el('stCanvas').innerHTML=picture(page(),true);header();drawLine();film();shelf()
 }
 const artBtn=(id,body)=>btn('Add',frame(body,A.pieces[id].person?'-46 -94 92 98':'-56 -109 112 114')+'<span>'+titleOf(id)+'</span>',id,'stTile','draggable="true" aria-label="Add '+titleOf(id)+'"');
 const boundsCache=new Map(),trayCache=new Map();
 function fitTiles(stock){
  for(const tile of stock.querySelectorAll('[data-c="stAdd"]')){
   const svg=tile.firstElementChild,id=tile.dataset.v;
   if(!boundsCache.has(id)){
    const r=svg.getBBox(),d=Math.max(r.height,r.width)*1.14;
    if(!d)continue;
    boundsCache.set(id,[r.x+r.width/2-d/2,r.y+r.height/2-d/2,d,d].join(' '))
   }
   svg.setAttribute('viewBox',boundsCache.get(id))
  }
 }
 function shelf(){
  const p=actor(),s=page(),bar=el('stBar'),tabs=el('stTabs'),stock=el('stStock');
  let controls='',grid='',cls='',key='';
  const cat=Object.keys(groups).find(g=>groups[g].some(([id])=>tab===id))||tab;
  const current=word?'short':style?'edit':cat;
  const nav=sections.map(([k,text,ico])=>pickBtn(k==='short'?'Words':'Tab',badgeIcon(ico)+text,k,current===k,'stTool')).join('');
  const tools=(items,cmd,value)=>items.map(([v,text])=>pickBtn(cmd,text,v,value===v)).join('');
  const info=t=>'<div class="stTip">'+t+'</div>';
  const select=(k,list,value)=>'<label>'+k+'<select data-select="'+k+'">'+list.map(([v,text])=>'<option value="'+v+'" '+(String(v)===String(value)?'selected':'')+'>'+text+'</option>').join('')+'</select></label>';
  if(word){
   key='words-'+word;cls='stPhrases';
   controls=tools([['short','Lines'],['speech','Talk'],['sentence','Build a line']],'Words',word);
   if(word==='speech'){
    if(s.items.length){
     grid='<div class="stSpeakers"><strong>Who’s talking?</strong>'+s.items.map(x=>pickBtn('Speaker',thumb(x)+castName(x),x.uid,x.uid===sel,'stWho')).join('')+'</div>';
     grid+=bubbles.map(z=>pickBtn('Say',z,z,z===s.speech&&sel===s.speaker)).join('');cls='stPhrases'
    }else grid=info('Who’s talking? Choose a character first.')+btn('Tab','Add a character','people','primary');
   }else if(word==='short'){
    grid=starts.map((z,i)=>pickBtn('Quick',z,i,z===s.caption)).join('');cls='stPhrases'
   }else{
    cls='stSentence';
    const actors=[['someone','someone'],['they','they'],...s.items.map(u=>[u.uid,asSubject(u)])];
    if(!actors.some(v=>String(v[0])===String(subject)))subject='someone';
    grid=select('Start',links.map((v,i)=>[i,v]),prefix)+select('Who',actors,subject)+select('Action',actions.map((v,i)=>[i,v]),verb)+btn('Compose','Add to story','','primary');
   }
   if(word==='speech'?s.speech:s.caption)controls+=btn('ClearLine','Clear','','text')
  }else if(style&&p){
   key=style;
   const look=extraLooks.some(([k])=>style===k);
   controls=(p.o?tools([['feel','Face'],['pose','Pose'],['wear','Look']],'Style',look?'wear':style):'')+
    pickBtn('Style','Move','move',style==='move')+btn('Tray','Done','','stDone');
   if(style==='move'){
    cls='stPhrases';
    grid=info('Drag or tap an open spot to move.')+[['more','＋ Bigger'],['less','− Smaller'],['flip','Flip'],['copy','Duplicate'],['front','Bring to front'],['back','Send to back'],['left','← Left'],['right','Right →'],['up','↑ Up'],['down','↓ Down']].map(([k,l])=>btn('Adjust',l,k)).join('')
   }else if(colors[style]){
    cls='stColors';grid=colors[style].map((color,i)=>pickBtn('Paint','<i style="background:'+color+'"></i>',color,p.o[style]===color,'stChip','aria-label="Shade '+(i+1)+'"')).join('')
   }else{
    grid=outfits[style].map(([v,text])=>{
     const head=['hair','glasses','feel'].includes(style),next={...p.o,[style]:v};
     return pickBtn('Paint',frame(head?A.head(next):A.person(next),head?'-25 -105 50 49':'-51 -114 102 118')+'<span>'+text+'</span>',v,p.o[style]===v,'stTile')
    }).join('')
   }
   grid='<div class="stSelected">'+(look?select('Change',extraLooks,style):'<strong>'+thumb(p)+castName(p)+'</strong>')+btn('Remove','Remove','','text')+'</div>'+grid
  }else{
   key=tab;
   if(tab==='place'){
    controls=info('Where does this part happen?');
    cls='stPlaces';grid=A.places.map(k=>pickBtn('Place',frame(k.d('day'))+'<span>'+k.n+'</span>',k.id,s.place===k.id,'stTile')).join('')
   }else if(tab==='sky'){
    const land=A.place(s.place);
    controls=info(land.fixed?'This place has its own sky.':land.inside?'Choose a time of day.':'Pick a time and weather.');
    grid=land.fixed?btn('Tab','Change place','place','stBtn'):A.TIME.map(([v,l])=>pickBtn('Time',A.skyIcon('time',v)+l,v,s.time===v,'stTile')).join('')+(land.inside?'':A.WEATHER.map(([v,l])=>pickBtn('Weather',A.skyIcon('w',v)+l,v,s.weather===v,'stTile')).join(''));
   }else{
    controls=tools(groups[cat],'Tab',tab);
    if(tab==='here'){
     if(!s.items.length)grid=info('When you add a piece, it will appear here too.')+btn('Tab','Add a character','people','primary');
     else grid=info(s.items.length>=24?'Picture full. Pick a piece to remove.':'Choose a piece to edit, even if it’s hidden.')+
      s.items.map(x=>pickBtn('Select',thumb(x)+'<span>'+castName(x)+'</span>',x.uid,x.uid===sel,'stTile','aria-label="Edit '+castName(x)+' on stage"')).join('')
    }else{
     if(!trayCache.has(tab))trayCache.set(tab,A.order.filter(id=>!excluded.has(id)&&A.pieces[id].cat===tab).map(id=>artBtn(id,A.pieces[id].person?A.person(A.pieces[id].person):A.pieces[id].d())).join(''));
     grid=trayCache.get(tab)
    }
   }
  }
  const offset=stock.scrollTop,same=stock.dataset.key===key;
  if(tabs.dataset.active!==current){preserve(tabs,nav);tabs.dataset.active=current}
  preserve(bar,controls);
  if(!same||stock._grid!==grid){
   stock.className=cls;preserve(stock,grid);fitTiles(stock);stock._grid=grid;
   stock.dataset.key=key;stock.scrollTop=same?offset:0
   if(word==='speech'){
    const speakers=stock.querySelector('.stSpeakers'),current=speakers?.querySelector('[aria-pressed=true]');
    if(current)speakers.scrollLeft=Math.max(0,current.offsetLeft+(current.offsetWidth-speakers.clientWidth)/2)
   }
  }
  stock.onchange=e=>{if(e.target.matches('select')){let v=e.target.value;switch(e.target.dataset.select){case 'Change':style=v;shelf();stock.querySelector('[data-select="Change"]').focus({preventScroll:true});break;case 'Start':prefix=+v;break;case 'Who':subject=v;break;case 'Action':verb=+v;break}}}
 }

 function clearTools(){sel=null;style='';word='';drag=null}
 function turnTo(n){at=n;clearTools();tab=choices;prefix=n?1:0;subject='someone';verb=0;refresh();tell('Turn '+(at+1)+'. '+(at%2?'Moon':'Sun')+' adds one line.')}
 function ask(reason){
  const [heading,desc,cmd,confirm]={
   drop:['Delete this turn?','The other pictures will stay in order.','stDelete','Delete turn'],
   leave:['Put the story away?','This clears every picture when you return to the games.','home','Clear and leave'],
   reset:['Start a new story?','This will clear the pictures and lines from this story.','stReset','Start fresh']
  }[reason];
  modal('<h2>'+heading+'</h2><p>'+desc+'</p>'+row(b('resume','Keep this story','soft'),b(cmd,confirm,'primary',cmd==='home'?'confirmed':'')))
 }
 function adjust(how){
  const p=actor();if(!p)return;
  if(how==='copy'&&page().items.length>=24){showFull();return}
  remember();if(how==='copy'){
   let q=copy(p);q.uid=++seq;q.x+=q.x>600?-100:100;page().items.push(q);sel=q.uid;bound(q)
  }else{
   if(how==='more'||how==='less')p.z=clamp(p.z*(how==='more'?1.18:1/1.18),.55,4.2);
   if(how==='flip')p.dir*=-1;
   if(how==='front'||how==='back'){
    const layers=page().items.map(x=>x.layer||0);
    p.layer=how==='front'?Math.max(...layers)+1:Math.min(...layers)-1
   }
   if(how==='left'||how==='right')p.x+=how==='left'?-34:34;
   if(how==='up'||how==='down')p.y+=how==='up'?-32:32;
   bound(p)
  }
  refresh()
 }
 // A paused picture stays visible while either player picks an invitation.
 // No answers are collected. The prompts refer only to fictional characters.
 function invite(){
  const panel=el('stInvite');
  panel.hidden=playing||mode!=='watch';
  if(panel.hidden){panel.textContent='';return}
  const sc=book[show];
  const cast=sc.items.filter(o=>o.o||A.pieces[o.key].live);
  const lead=cast.find(o=>o.uid===sc.speaker)||cast[0];
  const prompts=[
   ...(lead?['What might '+asSubject(lead,sc)+' be thinking?']:['What do you notice first?']),
   ...(cast.length>1?['What would '+asSubject(cast.find(x=>x!==lead),sc)+' say?']:[]),
   ...(show?['What changed since the last picture?']:[]),
   'Can you show this part without words?',
   'What else could happen next?'
  ];
  preserve(panel,'<p role="status">'+prompts[promptIndex%prompts.length]+'</p>'+btn('Prompt','Another idea','','stBtn')+btn('Discuss','Look back','','text'))
 }
 function play(n,auto=true){
  clearTools();mode='watch';show=n;elapsed=0;playing=auto;last=0;promptIndex=0;settled=false;cancelAnimationFrame(raf);
  const sc=book[show],previous=book[show-1];
  // Keep the controls mounted when advancing so a tap can span two pictures.
  if(!el('stMovie'))draw('<section class="stCinema"><div class="stScreen"><svg id="stMovie" viewBox="0 0 800 500" role="img"></svg></div><div class="stSub"></div><div id="stTimer"><i></i></div><div id="stPlayback"></div><div id="stInvite" hidden></div></section>');
  document.querySelector('.stQuestion')?.remove();
  const speaker=sc.items.find(x=>x.uid===sc.speaker);
  const line=speaker&&sc.speech?castName(speaker,sc)+' says “'+sc.speech+'”':'';
  el('stMovie').setAttribute('aria-label','Turn '+(n+1)+' in '+A.place(sc.place).n+'. '+sc.items.map(x=>castName(x,sc)).join(', ')+'. '+line);
  el('stMovie').innerHTML=picture(sc);
  document.querySelector('.stSub').innerHTML=sym(n)+'<p>'+(sc.caption||line||'Show or tell this part your way.')+'</p>';
  refs=sc.items.map(p=>[el('stMovie').querySelector('[data-uid="'+p.uid+'"]'),p,previous?.items.find(x=>x.uid===p.uid)]);
  if(previous&&!Play.reduced&&(previous.place!==sc.place||previous.time!==sc.time))el('stMovie').querySelector('.stLand').insertAdjacentHTML('afterend','<g class="stOld">'+bg(previous)+'</g>');
  land=el('stMovie').querySelector('.stOld');speech=el('stMovie').querySelector('.stTalk');
  controls();tell('Turn '+(show+1)+'. '+sc.caption+' '+line);if(auto)note(n%5,.31);
  tick(0);if(n===0)window.scrollTo(0,0)
 }
 function controls(){
  const finished=mode==='ending';
  invite();
  let pieces=btn('Prev','‹','','stBtn','aria-label="Previous picture" '+(show<1?'disabled':''))+'<b>'+(show+1)+' / '+book.length+'</b>'+btn('Forward','›','','stBtn','aria-label="Next picture" '+(show>=book.length-1?'disabled':''));
  let content=finished?btn('Replay','Watch again','','primary')+btn('Discuss','Look back'):pieces+btn('Toggle',playing?'Pause & talk':'Play story','','primary');
  el('stMovie').classList.toggle('stStill',!playing);
  const bar=el('stPlayback'),toggle=bar.querySelector('[data-c="stToggle"]');
  if(!finished&&toggle){
   bar.querySelector('b').textContent=(show+1)+' / '+book.length;
   bar.querySelector('[data-c="stPrev"]').disabled=show===0;
   bar.querySelector('[data-c="stForward"]').disabled=show===book.length-1;
   toggle.textContent=playing?'Pause & talk':'Play story';return
  }
  preserve(el('stPlayback'),content+btn('Edit',example?'Use this story':'Edit story')+(example?btn('New','New story'):''))
 }
 function finish(){
  playing=false;mode='ending';controls();el('stPlayback').insertAdjacentHTML('beforebegin','<p class="stQuestion">'+(example?'What happens when they open the door?':'Which part would you like to tell again?')+'</p>')
 }
 function tick(now){
  if(mode!=='watch')return;
  if(!paused&&!document.hidden&&playing&&last&&!el('stPlayback').querySelector('button:active'))elapsed+=Math.min(.16,(now-last)*.001);
  last=paused?0:now;
  if(!paused){
   const f=Play.reduced||!playing?1:Math.min(elapsed/1.65,1),k=f*f*(3-2*f);
   if(!settled){
    for(const [g,p,old] of refs){
     if(old){
      const dx=p.x-old.x,dy=p.y-old.y,lift=p.o&&Math.abs(dx)>15?Math.abs(Math.sin(5*Math.PI*k))*9:0;
      g.setAttribute('transform',tf({...p,x:old.x+dx*k,y:old.y+dy*k-lift,z:old.z+(p.z-old.z)*k}))
     }else g.style.opacity=String(Math.min(1,.12+f*3));
    }
    if(land)land.style.opacity=1-Math.min(1,k*2);
    if(speech)speech.style.opacity=Math.min(1,Math.max(0,(f-.62)/.38));
    settled=f===1
   }
   const duration=4.55+(book[show].speech?.length||0)*.045;
   el('stTimer').firstElementChild.style.transform='scaleX('+(show+Math.min(elapsed/duration,1))/book.length+')';
   if(playing&&elapsed>=duration){if(show<book.length-1)play(show+1);else finish();return}
  }
  if(playing)raf=requestAnimationFrame(tick)
 }
 function reflect(){
  const unique=new Map();
  for(const [i,s] of book.entries()){
   const set=new Set(s.items.map(q=>titleOf(q.key)));
   for(const n of set){if(!unique.has(n))unique.set(n,[]);unique.get(n).push(i)}
  }
  const repeated=[...unique.entries()].filter(([n,idx])=>idx.length>1).sort((a,b)=>b[1].length-a[1].length).slice(0,4);
  modal('<h2>Look back together</h2><p>“What stayed the same? What changed?”</p><div class="stRevisit">'+book.map((p,i)=>btn('Revisit',frame(picture(p,false,true))+'Turn '+(i+1),i,'stTile')).join('')+'</div>'+
    (repeated.length?'<p>In more than one picture</p>'+row(...repeated.map(([n,list])=>btn('Revisit',n+' · '+list.map(i=>i+1).join(', '),list[0],'soft'))):'')+
    '<p>“What might happen next?” Let the storyteller decide what matters. Pieces carry over automatically.</p>'+b('resume','Done','primary'))
 }
 function act(c,v){
  if(!c.startsWith('st'))return;
  if(c==='stDelete'||c==='stReset'||c==='stRevisit')closePanel();
  const p=actor(),s=page();
  if(drag)return;
  switch(c.slice(2)){
   case 'Reset':openGame('story-stage');return;
   case 'Seed':case 'New':
    example=false;book=[c==='stSeed'?starter(+v):fresh()];at=0;undo=[];prefix=verb=0;subject='someone';clearTools();
    tab=c==='stSeed'?choices:'place';setup();return;
   case 'Example':example=true;book=sample();play(0);return;
   case 'Watch':case 'Replay':play(0);return;
   case 'Revisit':play(+v,false);return;
   case 'Toggle':playing=!playing;last=0;cancelAnimationFrame(raf);controls();tick(0);return;
   case 'Prompt':promptIndex++;invite();return;
   case 'Prev':case 'Forward':play(show+(c==='stPrev'?-1:1),false);return;
   case 'Edit':at=show;prefix=at?1:0;example=false;tab=choices;setup();return;
   case 'Discuss':reflect();return;
   case 'Go':turnTo(+v);return;
   case 'Next':
    if(at===book.length-1){
     if(book.length>=32){modal('<h2>32 turns together!</h2><p>Play your story, or go back to change a picture.</p>'+b('resume','Back to story','primary'));return}
     const sc=copy(s);sc.caption=sc.speech='';sc.speaker=null;book.push(sc);pushUndo({at,added:true})
    }
    turnTo(at+1);note(at%4);return;
   case 'Undo':{
    let before=undo.pop();if(!before)return;
    if(before.added)book.pop();else if(before.deleted)book.splice(before.at,0,before.scene);else book[before.at]=before.scene;
    at=before.at;clearTools();tab=before.tab||choices;sel=before.sel??null;
    if(actor())style=before.style||'';
    word=before.word||'';refresh();tell('Undone. Turn '+(at+1));return}
   case 'Drop':ask('drop');return;
   case 'Delete':pushUndo({at,deleted:true,scene:s});book.splice(at,1);turnTo(Math.min(at,book.length-1));return;
   case 'Tray':clearTools();break;
   case 'Select':sel=+v;style=actor()?.o?'feel':'move';word='';break;
   case 'Tab':word=style='';drag=null;tab=v;header();shelf();film();return;
   case 'Add':addPiece(v);return;
   case 'Place':if(s.place!==v){remember();s.place=v}
    if(!s.items.length)tab=choices;
    tell(A.place(v).n+'. '+(!s.items.length?'Pick a character.':''));break;
   case 'Time':case 'Weather':remember();s[c==='stTime'?'time':'weather']=v;break;
   case 'Adjust':adjust(v);return;
   case 'Style':if(!p)return;word='';style=v;header();shelf();film();return;
   case 'Paint':remember();p.o[style]=style==='glasses'?v==='true':v;bound(p);break;
   case 'Remove':remember();s.items=s.items.filter(q=>q.uid!==sel);if(s.speaker===sel){s.speech='';s.speaker=null}clearTools();break;
   case 'Words':
    if(p)subject=p.uid;
    if(v==='speech'&&!p)sel=s.speaker??s.items[0]?.uid??null;
    word=v;style='';break;
   case 'Speaker':
    if(s.speech&&s.speaker!==+v){remember();s.speaker=+v}
    sel=+v;break;
   case 'Say':if(!p)return;remember();s.speaker=sel;s.speech=v;tell(castName(p)+' says '+v);break;
   case 'Quick':remember();s.caption=starts[+v];tell(s.caption);break;
   case 'Compose':{
    remember();const who=s.items.find(q=>q.uid===+subject);
    s.caption=links[prefix]+' '+(who?asSubject(who):subject)+' '+actions[verb];tell(s.caption);break}
   case 'ClearLine':remember();if(word==='speech'){s.speech='';s.speaker=null}else s.caption='';break;
   default:return
  }
  refresh()
 }
 function key(e){
  let dir={ArrowRight:'right',ArrowLeft:'left',ArrowUp:'up',ArrowDown:'down'}[e.key];
  if(mode!=='edit'||drag||!e.target.closest?.('[data-piece]')||(!dir&&!['Enter',' '].includes(e.key)))return;
  e.preventDefault();const id=e.target.closest('[data-piece]').dataset.piece;
  if(!dir&&word==='speech')act('stSpeaker',id);
  else if(!dir)act('stSelect',id);
  else{sel=+id;style=word='';adjust(dir)}
  el('stCanvas').querySelector('[data-piece="'+sel+'"]')?.focus({preventScroll:true})
 }
 return {render:sheet,act,key,confirmLeave(){book.length?ask('leave'):openGame()},confirmReset(){book.length?ask('reset'):openGame('story-stage')},onPause(){last=0;if(drag){drag=null;refresh()}},dispose(){mode='closed';cancelAnimationFrame(raf);refs=[];undo=[];book=[];drag=null}}
};
