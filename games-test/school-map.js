/* First Day · the view from a sunny window seat.
   The same paper coordinates are used for ink, touch, mouse and keyboard. */
'use strict';
function schoolMap(){
 const w=750,h=360;
 const art={
  Tree:`<path fill="#aa704c" d="m41 84 3-26-13-11 3-7 13 9 5-18 6 2-1 23 11-11 6 3-15 19 3 18 8 4-35 1Z"/>
   <path fill="#329976" d="M27 64C6 65 3 41 19 35q-1-17 18-18C46 1 72 8 73 27 94 28 97 56 82 60q-9 9-22 2-6 10-21 0Z"/>
   <path fill="#82c966" stroke="none" d="M19 52Q8 45 24 34q0-17 16-14C52 5 72 17 68 31Q52 25 46 41q-16-9-27 11Z"/>
   <path d="M22 45q7-9 13-2m7-14 4-4m17 24 7-4" stroke="#ceea8c"/>
   <g fill="#ff8563" stroke="#904f45" stroke-width="2"><circle cx="34" cy="51" r="5"/><circle cx="54" cy="33" r="5"/><circle cx="78" cy="40" r="5"/></g>
   <path d="m22 86-3-6m6 4 5-9m45 9 5-6" stroke="#509f6d"/>`,
  Swings:`<path d="M30 20 9 82M73 20 55 81" stroke="#285670" stroke-width="10"/>
   <path d="M30 20 9 82M73 20 55 81" stroke="#58bfc2" stroke-width="4"/>
   <path d="M30 20 45 87M73 20 91 86" stroke-width="11"/><path d="M30 20 45 87M73 20 91 86" stroke="#ffbc44" stroke-width="5"/>
   <path d="M41 23 35 57m27-34-5 34" stroke-width="3"/>
   <rect x="29" y="56" width="34" height="10" rx="4" fill="#ff8368"/>
   <rect x="18" y="13" width="67" height="12" rx="6" fill="#f9795d"/>
   <path d="M26 17h15" stroke="#ffce94" stroke-width="2.5"/>`,
  Kite:`<path d="M61 54C75 68 31 55 38 73S26 93 10 79" stroke-width="3.5"/>
   <path d="m32 19 38-9 18 34-28 17Z" fill="#ffb637"/>
   <path d="m32 19 29 12L70 10Zm29 12 27 13-28 17Z" fill="#f56659" stroke-width="2.5"/>
   <path d="m47 15 27 8" stroke="#fff1c8" stroke-width="3"/>
   <path d="m24 74-8-8 2 15 6-7 8 5-1-13Zm25-10-4-9-8 12 12-3 4 10 7-12Z" fill="#5bc6bb" stroke-width="2.5"/>
   <path d="M15 29h14m-18 9h23m-9 9h14" stroke="#6fabb4" stroke-width="3"/>`,
  Tent:`<path d="M43 35V9" stroke="#745034"/><path d="m43 8 24 5-24 9Z" fill="#ee6e50" stroke-width="3"/>
   <path d="m43 30 26 8 24 42-28 6L13 78Z" fill="#eb8260"/><path d="m43 30 22 56-56-6Z" fill="#ffcc58"/>
   <path d="m43 48 9 36-31-2Z" fill="#407177"/><path d="m43 48-3 23-19 11Z" fill="#fff6ca" stroke-width="3"/>
   <path d="m64 52 7 12 7-1-6-10Z" fill="#ffeeb0" stroke-width="2.5"/><path d="m13 90-4-5m6 5 6-4m58 2 5-7" stroke="#57a06c"/>`,
  Slide:`<path d="m17 87 9-59m14 59-4-59m-13 21h13m-15 12h16m-17 12h19" stroke-width="8"/>
   <path d="m17 87 9-59m14 59-4-59m-13 21h13m-15 12h16m-17 12h19" stroke="#71ccc8" stroke-width="3"/>
   <path d="M23 31V17q0-8 8-8h10q7 0 7 9v10" fill="#ffcb47"/>
   <path d="M31 35c22 0 3 52 48 52h10V73H79C55 73 73 23 39 23H26v12Z" fill="#f47b4d"/>
   <path d="M31 29c34-6 5 52 55 51" stroke="#ffda63" stroke-width="6"/>
   <path d="m70 33 3-4m4 12 9-2m-9 9 4 2" stroke="#ee8751"/>`,
  Crayon:`<g transform="rotate(36 50 50)"><path d="M37 33 50 8l13 25v53q0 7-13 7t-13-7Z" fill="#fa7963"/>
   <path d="M37 35q11 6 26 0v43q-12 6-26 0Z" fill="#ffe3b9"/><path d="M37 42q11 6 26 0m-26 28q11 6 26 0" stroke-width="3"/>
   <ellipse cx="50" cy="59" rx="5" ry="8" fill="#e16951" stroke="none"/></g>`,
  Undo:'<path d="M23 37h33C89 37 89 77 56 77H39M35 18 16 37l19 19" stroke="#236864" stroke-width="10"/>'
 };
 const types=['Tree','Swings','Kite','Tent'];
 const sticker=name=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#34565a" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${art[name]}</svg>`;
 const background=`<svg class="mpGround" viewBox="0 0 750 360" width="100%" height="100%" aria-hidden="true">
   <defs>
    <pattern id="mpDots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.4" fill="#7aa799" opacity=".4"/></pattern>
    <pattern id="mpGrass" width="129" height="83" patternUnits="userSpaceOnUse"><path d="m22 29-6-6m9 5 4-9m65 41-1-5m4 7 4-4" fill="none" stroke="#63963d" stroke-width="3" stroke-linecap="round" opacity=".43"/></pattern>
    <g id="mpBloom" fill="#fffbec"><circle cx="0" cy="6" r="5"/><circle cy="-6" r="5"/><circle cx="6" r="5"/><circle cx="-6" r="5"/><circle r="4" fill="#fcad41"/></g>
   </defs>
   <rect width="750" height="360" fill="#fffae8"/>
   <rect width="750" height="360" fill="url(#mpDots)"/>
   <g transform="translate(665 59)" stroke="#f8b440" stroke-linecap="round" stroke-width="6"><circle r="30" fill="#ffce55"/><path d="M0-41v-9M0 41v9M-41 0h-9m91 0h9M29 29l7 7M-29 29l-7 7M-29-29l-7-7M29-29l7-7"/><path d="M-10-3v2M10-3v2M-5 9q5 5 10 0" stroke="#9e5635" stroke-width="4"/></g>
   <path d="M0 161C83 117 131 179 257 125S441 142 512 147 669 88 750 120V360H0Z" fill="#e2efc9"/>
   <path d="M0 120C155 103 160 198 340 203S589 99 750 165V360H0Z" fill="#c8e9b2"/>
   <rect y="179" width="750" height="181" fill="url(#mpGrass)"/>
   <path d="M-38 307C114 224 203 348 329 253S479 300 573 280 695 185 799 205" stroke="#faefba" stroke-width="50" fill="none"/>
   <path d="M-38 307C114 224 203 348 329 253S479 300 573 280 695 185 799 205" stroke="#db8d54" stroke-width="4" stroke-dasharray="7 14" stroke-linecap="round" fill="none"/>
   <use href="#mpBloom" x="56" y="192"/><use href="#mpBloom" x="83" y="214"/><use href="#mpBloom" x="278" y="330"/><use href="#mpBloom" x="482" y="185"/><use href="#mpBloom" x="684" y="300"/><use href="#mpBloom" x="711" y="315"/>
   <path d="M60 74q0-14 15-17 5-24 28-16 11-15 27-4 7 6 8 16 20-1 23 16Z M457 83q1-17 20-16 12-29 34-9 17-10 24 7 14 0 17 13Z" stroke="#9acbd6" stroke-width="4" stroke-linejoin="round" fill="white"/>
   <path d="M253 79q9-10 20 2 8-14 19-10m4 29q9-9 17 0 6-10 14-8" fill="none" stroke="#74b0b8" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
 const pct=(x,y)=>'left:'+100*x/w+'%;top:'+100*y/h+'%';
 let pieces,ink,history,pen,selected,serial,shared,root;
 function reset(){
  pieces=[{name:'Tree',id:1,x:153,y:169}];serial=1;
  ink=[];history=[];selected=0;pen=shared=false;root=null
 }
 reset();
 // Immutable, bounded snapshots keep undo independent of pointer sampling.
 function save(){
  history.push({pieces,ink});if(history.length>40)history.shift()
 }
 function free(name){
  const slots=[[356,150],[537,196],[247,261],[83,271],[649,253],[461,256],[188,80],[577,84],[381,73],[62,100]];
  const first={Kite:[413,76],Tree:[595,144],Tent:[271,224],Swings:[484,202],Slide:[342,156]}[name];
  const distance=([x,y])=>Math.min(...pieces.map(p=>Math.hypot(p.x-x,p.y-y)));
  if(distance(first)>130)return first;
  return slots.sort((a,b)=>distance(b)-distance(a))[0]
 }
 function share(){
  if(shared)return;
  const [x,y]=free('Slide');
  pieces=pieces.concat({name:'Slide',id:++serial,x,y});shared=true;selected=0;pen=false
 }
 function pieceHTML(p,end){
  const tag=end?'div':'button',what=p.name==='Slide'?'Jay’s slide':p.name;
  const attributes=end?'':`type="button" data-piece="${p.id}" data-c="map12" data-v="${p.id}" aria-label="${what} sticker" aria-describedby="mpHint" aria-pressed="${selected===p.id}"`;
  return `<${tag} class="mpPiece ${p.name==='Slide'?'mpSlide':''}" ${attributes} style="${pct(p.x,p.y)}">${sticker(p.name)}</${tag}>`
 }
 function inkHTML(){return ink.map(path=>`<path d="${path}"/>`).join('')}
 function html(end=false){
  const names=pieces.map(p=>p.name==='Slide'?'Jay’s slide':p.name).join(', ');
  const label=end?`role="img" aria-label="Playground map with ${names}${ink.length?' and crayon marks':''}."`:'role="group" aria-label="Playground map"';
  const tray=end?`<div class="mpCaption">${shared?'Our playground':'My playground'}</div>`:
   `<div class="mpTray">${[...types,'Crayon','Undo'].map(name=>`<button type="button" data-c="map12" data-v="${name}" ${name==='Crayon'?'aria-pressed="'+pen+'"':name==='Undo'?(history.length?'':'disabled'):'aria-label="Add '+name.toLowerCase()+'"'}>${sticker(name)}${name}</button>`).join('')}</div>
    <span class="sr" id="mpHint">Use arrow keys to move a sticker. Or tap it, then tap a place on the paper.</span>`;
  return `<div id="mpDesk" ${label} ${end?'data-finished':''}>${tray}
    <div class="mpSheet ${pen?'mpInkOn':''}">${background}
     <svg class="mpInk" viewBox="0 0 750 360" aria-hidden="true" fill="none" stroke="#d75545" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${inkHTML()}</svg>
     <div class="mpStickers">${pieces.map(p=>pieceHTML(p,end)).join('')}</div>
    </div>
   </div>`
 }
 const find=s=>root.querySelector(s);
 function paint(focusId){
  find('.mpSheet').classList.toggle('mpInkOn',pen);
  find('[data-v="Crayon"]').setAttribute('aria-pressed',String(pen));
  const undo=find('[data-v="Undo"]');
  undo.disabled=history.length===0;
  if(undo.disabled&&document.activeElement===undo)find('[data-v="Tree"]').focus({preventScroll:true});
  find('.mpInk').innerHTML=inkHTML();
  find('.mpStickers').innerHTML=pieces.map(p=>pieceHTML(p,false)).join('');
  if(focusId)find('[data-piece="'+focusId+'"]')?.focus({preventScroll:true})
 }
 function move(id,x,y,focus=false){
  const item=pieces.find(p=>p.id===id);
  if(!item)return;
  x=clamp(Math.round(x),66,w-66);y=clamp(Math.round(y),66,h-66);
  if(item.x!==x||item.y!==y){
   save();pieces=pieces.filter(p=>p!==item).concat({...item,x,y})
  }
  selected=focus?id:0;paint(focus?id:0);
  tell(item.name+' moved to '+(y<125?'top':y>234?'bottom':'middle')+' '+(x<250?'left':x>500?'right':'center')+'.')
 }
 function add(name,[x,y]=free(name)){
  if(pieces.length>=10){
   tell('The map is full. You can move a sticker or undo.');
   if(!find('.mpFull')){
    const tip=document.createElement('span');tip.className='mpFull';tip.textContent='Move a sticker or try Undo';
    root.append(tip);wait(()=>tip.remove(),2000)
   }
   return
  }
  save();selected=++serial;pen=false;
  pieces=pieces.concat({id:selected,name,x:clamp(x,66,w-66),y:clamp(y,66,h-66)});
  paint();note(2,.1);tell(name+' added. Choose a spot to move it.')
 }
 function act(cmd,v){
  if(cmd!=='map12'||!root?.isConnected||root.hasAttribute('data-finished'))return;
  if(types.includes(v)){add(v);return}
  if(v==='Undo'){
   if(!history.length)return;
   find('.mpFull')?.remove();
   ({pieces,ink}=history.pop());selected=0;pen=false;paint();tell('Last change undone.');return
  }
  if(v==='Crayon'){
   pen=!pen;selected=0;paint();tell(pen?'Draw on the paper.':'Crayon away.');return
  }
  const piece=pieces.find(p=>p.id===+v);
  if(piece){
   pen=false;selected=piece.id;paint(piece.id);
   tell(piece.name+' selected. Choose a spot or use arrow keys.')
  }
 }
 function bind(){
  root=document.getElementById('mpDesk');if(!root)return;
  let drag=null,skipClick=false;
  const paper=find('.mpSheet');
  const pos=e=>{
   const r=paper.getBoundingClientRect();
   return [Math.round(w*(e.clientX-r.left)/r.width),Math.round(h*(e.clientY-r.top)/r.height)]
  };
  root.onpointerdown=e=>{
   e.stopPropagation();
   if(drag||!e.isPrimary||e.button!==0||root.hasAttribute('data-finished'))return;
   skipClick=false;
   const target=e.target.closest('button'),piece=pieces.find(p=>p.id===Number(target?.dataset.piece));
   const [x,y]=pos(e);
   if(pen&&paper.contains(e.target)){
    const line=document.createElementNS('http://www.w3.org/2000/svg','path');
    const path='M'+x+' '+y+'l0 0';
    line.setAttribute('d',path);find('.mpInk').append(line);drag={line,path,target:paper,x,y}
   }else if(piece)drag={piece,target,x,y};
   else if(types.includes(target?.dataset.v))drag={name:target.dataset.v,target,x,y};
   else return;
   drag.id=e.pointerId;drag.target.setPointerCapture(e.pointerId)
  };
  root.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const [x,y]=pos(e),d=drag;
   if(d.line){
    if((x-d.x)**2+(y-d.y)**2<6||d.path.length>10000)return;
    d.x=x;d.y=y;d.path+='L'+clamp(x,0,w)+' '+clamp(y,0,h);d.line.setAttribute('d',d.path);return
   }
   if(!d.moved&&Math.hypot(x-d.x,y-d.y)<9)return;
   d.moved=true;
   if(d.name&&!d.preview){
    d.preview=document.createElement('div');d.preview.className='mpPiece mpPreview';d.preview.innerHTML=sticker(d.name);paper.append(d.preview)
   }
   d.left=clamp(d.piece?d.piece.x+x-d.x:x,66,w-66);
   d.top=clamp(d.piece?d.piece.y+y-d.y:y,66,h-66);
   const node=d.preview||d.target;node.style.cssText=pct(d.left,d.top);node.classList.add('mpLift')
  };
  root.onpointerup=root.onpointercancel=root.onlostpointercapture=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const d=drag;drag=null;
   const valid=e.type==='pointerup'&&!paused;
   if(d.line){
    skipClick=true;d.line.remove();
    if(valid){save();ink=ink.concat(d.path).slice(-100);paint()}
   }else if(d.moved){
    skipClick=true;d.preview?.remove();
    if(!valid){paint();return}
    if(d.piece)move(d.piece.id,d.left,d.top);
    else{const [x,y]=pos(e);if(x>=0&&x<=w&&y>=0&&y<=h)add(d.name,[x,y])}
   }
  };
  root.onclick=e=>{
   if(root.hasAttribute('data-finished'))return;
   if(skipClick&&e.detail){e.stopPropagation();skipClick=false;return}
   if(!e.target.closest('button')&&selected&&paper.contains(e.target))move(selected,...pos(e))
  };
  root.onkeydown=e=>{
   const shifts={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};
   const shift=shifts[e.key],piece=pieces.find(p=>p.id===+e.target.dataset.piece);
   if(!shift||!piece)return;
   e.preventDefault();e.stopPropagation();move(piece.id,piece.x+shift[0],piece.y+shift[1],true)
  }
 }
 return {html,bind,act,share,reset}
}
