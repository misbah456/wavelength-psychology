'use strict';
// Arrow keys follow the same rows and columns that a partner can point to.
function boardKeys(e,selector,columns){
 const tiles=all(selector),i=tiles.indexOf(document.activeElement);
 if(i<0)return;
 const col=i%columns;
 const delta={ArrowLeft:col?-1:0,ArrowRight:col+1<columns?1:0,ArrowUp:-columns,ArrowDown:columns,Home:-col,End:columns-1-col}[e.key];
 if(delta===undefined)return;
 e.preventDefault();
 tiles[i+delta]?.focus();
}
modules['friend-match']=opts=>{
 let mode=opts.mode??0,count=opts.count??1,theme=0,cards,open,found,turn,score,busy,peek,message,review;
 const sizes=[3,6,8],teams=['Sun','Moon'];
 function deal(){
  clearTasks();turn=0;score=[0,0];open=[];found=new Set();busy=false;peek=false;review=false;
  let pool=theme?[...bits,'Pip-Read','Fern-Wave','Skye-Hello','Marmalade-Hello']: [...people,'Pip-Hello','Skye-Hello','Fern-Wave','Marmalade-Hello'];
  const deck=shuffle(pool).slice(0,sizes[count]);
  cards=shuffle(deck.concat(deck));
  message=mode===1?'Sun picks a card. Moon looks for its partner.':'Pick two cards. Can you find a pair?';
 }
 function render(flip=-1){
  const won=found.size===sizes[count],head=won?'All paired up!':peek?'Take a peek':review?'Two clues!':mode===0?'Find a pair':teams[mode===1&&open.length===1?1-turn:turn]+'’s turn';
  const tally=mode===2?'Sun '+score[0]+'  ·  Moon '+score[1]:found.size+' of '+sizes[count]+' pairs';
  draw(`<div class="shell wideBoard match"><section class="side">${label(tally)}<h2>${head}</h2>
  ${hint(peek?'Take your time. Hide the cards when you’re ready.':message)}${group('mMode',['Solo','Team','Versus'],mode,'Players')}
  ${group('mCount',['3 pairs','6 pairs','8 pairs'],count,'Board size')}
  ${group('mTheme',['Friends','Outdoors'],theme,'Card set')}
  ${row(review?b('mNext','Next turn','primary'):b('mPeek',peek?'Hide cards':'Peek',peek?'primary':'soft','',busy&&!peek||won?'disabled':''),b('mDeal',won?'Play again':'Shuffle',won?'primary':'soft'))}
  </section><div class="board matchGrid n${sizes[count]}" role="group" aria-label="Picture cards">${cards.map((name,i)=>{
   const match=found.has(name),show=match||open.includes(i)||peek;
   const desc=show?name.replace('-',' ')+(match?', matched':open.includes(i)?', turned over':''):'face down';
   const front=show&&`<span class="face">${img(name)}<small>${name.split('-')[0]}</small><span class="cardID">${i+1}</span>${match?icon('check','matched'):''}</span>`;
   return b('flip',`<span class="flipin${i===flip?' turning':''}">${show?front:`<span class="reverse">${icon('sparkle')}<small>${i+1}</small></span>`}</span>`,'memory '+(show?'revealed ':'')+(match?'paired':peek&&open.includes(i)?'picked':''),i,`aria-label="Card ${i+1}, ${desc}" aria-disabled="${busy||show}"`);
  }).join('')}</div></div>`);
 }
 function act(c,v){
  if((c==='mMode'&&+v===mode)||(c==='mCount'&&+v===count)||(c==='mTheme'&&+v===theme))return;
  if(c==='mMode'||c==='mCount'||c==='mTheme'||c==='mDeal'){
   if(c==='mMode')mode=+v;if(c==='mCount')count=+v;if(c==='mTheme')theme=+v;deal();render();return;
  }
  if(c==='mPeek'&&(!busy||peek)){
   peek=!peek;clearTasks();busy=peek;render();
   tell(peek?'All cards are visible. Hide cards when you’re ready.':message);
   return;
  }
  if(c==='mNext'&&review){
   review=false;busy=false;turn=1-turn;open=[];
   message=teams[turn]+' picks first. '+teams[1-turn]+' finds its partner.';
   render();tell(message);all('.memory').find(tile=>tile.getAttribute('aria-disabled')==='false')?.focus({preventScroll:true});return;
  }
  const i=+v;
  if(c!=='flip'||open.includes(i)||busy||found.has(cards[i]))return;
  note(open.length+1);open.push(i);
  if(open.length===1){message=(mode===1?teams[1-turn]+', find the other ':'Find another ')+cards[i].split('-')[0]+'.';tell(message);render(i);return}
  const same=cards[open[0]]===cards[open[1]];
  if(!same&&mode===1){
   busy=review=true;
   message=cards[open[0]].split('-')[0]+' at '+(open[0]+1)+', '+cards[i].split('-')[0]+' at '+(i+1)+'. Next turn when ready.';
   render(i);tell(message);
   if(document.activeElement?.matches('.memory:focus-visible'))document.querySelector('[data-c=mNext]').focus();
   return;
  }
  busy=true;message=same?'A pair of '+cards[i].split('-')[0]+' cards!':'Two different pictures.';render(i);tell(message);
  wait(()=>{
   if(same){found.add(cards[i]);score[turn]++}
   open=[];busy=false;
   if(mode)turn=1-turn;
   const won=found.size===sizes[count];
   message=won?(mode===2?(score[0]===score[1]?'A tie! Both teams found the same number.':teams[score[0]>score[1]?0:1]+' found the most pairs!'):mode===1?'You found them all together.':'You found every pair!'):
    (mode===1?(turn?'Moon picks first. Sun finds its partner.':'Sun picks first. Moon finds its partner.'):mode===2?'Pass to '+teams[turn]+'.':same?'You found a pair. Try another!':'Try one you remember.');
   render();tell(message);
   if(won)bravo();else if(same){Play.sfx.good();sparkle(all('.memory')[i],7)}
  },same?590:1400);
 }
 deal();return {render,act,key:e=>boardKeys(e,'.memory',count?4:3)};
};

// Consecutive windows also find off-center diagonals on the larger board.
function triples(n){
 const ret=[];
 for(let i=0;i<n*n;i++)for(const [a,b] of [[1,0],[0,1],[1,1],[-1,1]]){
  let x=i%n+2*a,y=Math.floor(i/n)+2*b;
  if(x>=0&&x<n&&y>=0&&y<n)ret.push([i,i+a+n*b,i+2*(a+n*b)]);
 }
 return ret;
}
modules['three-in-a-row']=opts=>{
 let mode=opts.mode??0,large=0,n,lines,cells,turn,end,line,busy,message,tip=-1,level=0,skill=0,history=[],score=[0,0,0];
 // Each puzzle has exactly one winning square. The bigger puzzles also use
 // diagonals that don't touch a corner and lines that end inside the board.
 const puzzles=[
  ['011020020','202010010','102020100','202101000','122010000','220010100','002020011','201020001'],
  ['0120021202100121','0121002021121002','0220001012012121','1120200112102200','1002220100120211','0020110202210121','2210001012200121','0010202221011201']
 ];
 const tokens=['','Marmalade-Hello','Skye-Hello'],names=['','Cat','Bird'];
 function reset(){
  clearTasks();busy=false;tip=-1;line=null;history=[];turn=1;end=false;n=large?4:3;
  cells=mode===2?puzzles[large][level].split('').map(Number):Array(n*n).fill(0);
  lines=triples(n);
  message=mode===2?'Together, find a move that makes three cats in a row.':'Make three in a line. Diagonals count, too.';
 }
 function choices(p){return lines.filter(l=>l.filter(i=>cells[i]===p).length===2&&l.some(i=>!cells[i])).map(l=>l.find(i=>!cells[i]))}
 function select(p,smart){
  const win=choices(p),save=choices(3-p),empty=range(cells.length).filter(i=>!cells[i]);
  if(win.length)return win[0];
  if(save.length&&(smart||Math.random()<.42))return save[0];
  if(!smart)return pick(empty);
  const values=empty.map(i=>lines.filter(l=>l.includes(i)&&!l.some(x=>cells[x]===3-p)).reduce((s,l)=>s+(l.some(x=>cells[x]===p)?5:1),0));
  return empty[values.indexOf(Math.max(...values))];
 }
 function render(placed=-1){
  const title=end?(line?mode===2?'Puzzle solved!':names[turn]+' wins!':'A tie!'):mode===2?'Find the line':busy?'Bird is thinking…':mode===0?'Your turn, Cat':names[turn]+'’s turn';
  const status=mode===2?'Team puzzle  '+(level+1)+' / '+puzzles[large].length:'Cat  '+score[1]+'   ·   Bird  '+score[2];
  draw(`<div class="shell wideBoard strategy"><section class="side">${label(status)}<h2>${title}</h2>${hint(message)}
  ${group('tMode',['Vs. Bird','2 players','Team puzzle'],mode,'Game type')}
  ${group('tSize',['3 × 3','4 × 4'],large,'Board size')}
  ${!mode?group('tSkill',['Friendly','Clever'],skill,'Opponent strategy'):''}
  ${row(b('tHint','Hint','soft','',end||busy?'disabled':''),mode===2?'':b('undo','Undo','soft','',!history.length?'disabled':''),b('tNew',mode===2?'Next puzzle':'New round',end?'primary':'soft'))}
  </section><div class="board gridboard pond" role="group" aria-label="${n} by ${n} game board" style="--n:${n}">${cells.map((p,i)=>b('cell',`<span class="num">${i+1}</span>${p?img(tokens[p]):tip===i?icon('star'):''}`,
   'square '+(i===placed?'placed ':'')+(p?'occupied ':'')+(tip===i?'tip ':'')+(line&&line.includes(i)?'gold':''),i,`aria-label="Square ${i+1}, ${names[p]||'empty'}${tip===i?', hint':line?.includes(i)?', winning line':''}" aria-disabled="${!!(p||end||busy)}"`)).join('')}</div></div>`);
 }
 function move(i){
  if(end||cells[i]||busy)return;
  if(mode===2&&!choices(1).includes(i)){
   message='Try another square. Look for two cats with a space in their line.';tip=-1;render();tell(message);return;
  }
  if(mode===1||turn===1)history.push([cells.slice(),turn]);
  tip=-1;cells[i]=turn;note(turn);
  line=lines.find(l=>l.every(k=>cells[k]===turn));
  if(line||cells.every(Boolean)){
   end=true;if(mode!==2)score[line?turn:0]++;
   message=line?(mode===2?'Three cats! Take turns finding the next one.':names[turn]+' made a line of three.'):'Every square is full. Want a rematch?';
   render(i);tell(message);bravo();return;
  }
  turn=3-turn;busy=mode===0&&turn===2;
  message=busy?'Bird is picking a spot.':names[3-turn]+' picked '+(i+1)+'. '+names[turn]+', your turn.';render(i);tell(message);
  if(busy)wait(()=>{busy=false;move(select(2,skill===1))},740);
 }
 function act(c,v){
  if((c==='tMode'&&+v===mode)||(c==='tSize'&&+v===large)||(c==='tSkill'&&+v===skill))return;
  if(c==='cell'){move(+v);return}
  if(c==='tHint'&&!end&&!busy){
   tip=select(turn,true);
   const pair=lines.find(l=>l.includes(tip)&&l.filter(i=>cells[i]===turn).length===2);
   message='Try square '+(tip+1)+(pair?' to line up with '+pair.filter(i=>i!==tip).map(i=>i+1).join(' and ')+'.':choices(3-turn).length?' to block a line.':' to build a line.');
  }else if(c==='undo'&&history.length){
   if(end)score[line?turn:0]--;clearTasks();[cells,turn]=history.pop();busy=false;end=false;line=null;tip=-1;message='Try a different move.';
  }else{
   if(c==='tMode'){mode=+v;score=[0,0,0]}
   if(c==='tSize'){large=+v;level=0}
   if(c==='tSkill'){skill=+v;render();return}
   if(c==='tNew'&&mode===2)level=(level+1)%puzzles[large].length;
   reset();
  }
  render();tell(message);
 }
 reset();return {render,act,key:e=>boardKeys(e,'.gridboard .square',n)};
};

modules['copy-cat']=opts=>{
 let mode=opts.mode??0,speed=0,seq=[],answer=[],at=0,phase='',message='',tip=-1;
 const titles=['Sun','Star','Heart','Snow'],symbols=['sun','star','heart','snow'];
 function reset(){
  clearTasks();seq=[];answer=[];at=0;tip=-1;phase=mode===2?'write':'ready';
  message=['Watch the shapes. Copy them in order.','Start with the last shape. Go backwards.','Pick up to 12 notes. Then pass it on.'][mode];
 }
 function composing(){
  message=seq.length===12?'All 12! Preview or pass it on.':seq.length?seq.length+' of 12. Add a note or pass it on.':'Pick up to 12 notes. Then pass it on.';
 }
 function render(){
  const can=phase==='write'&&seq.length<12||phase==='echo'||phase==='ready';
  const title={write:'Make a tune',preview:'Your tune',ready:'Try the notes',watch:'Watch the shapes',echo:mode===1?'Go backwards':'Your turn',won:'You got it!'}[phase];
  const st=phase==='write'||phase==='preview'?seq:phase==='won'?answer:answer.slice(0,at);
  const buttons=phase==='write'?row(b('undo','Undo','soft','',seq.length?'':'disabled'),b('preview','Preview','soft','',seq.length?'':'disabled'),b('send','Pass & play','primary','',seq.length?'':'disabled')):
   phase==='preview'?b('edit','Back to tune','soft'):
   phase==='ready'?b('start','Start','primary'):phase==='won'?row(b('replay','Same tune','soft'),b('next',mode===2?'Swap roles':seq.length>=12?'New tune':'Add a note','primary')):
   row(b('replay','Replay','soft','',phase==='watch'?'disabled':''),b('tip','Hint','soft','',phase==='watch'?'disabled':''));
  draw(shell(scene('dusk','<div class="bubble" id="speech"><strong>'+title+'</strong><span>'+message+'</span></div>'+img('Marmalade-Leap','actor echoCat')+`<div class="beads" role="img" aria-label="${st.length?st.map(k=>titles[k]).join(', '):seq.length+' notes'}">${seq.map((x,i)=>`<i class="${i<st.length?'filled':''}">${i<st.length?icon(symbols[st[i]]):''}</i>`).join('')}</div>`,'withFriend musicScene'),
  group('cMode',['Echo','Reverse','Compose'],mode,'How to play')+
  `<div class="pads">${titles.map((t,i)=>b('key',icon(symbols[i])+`<span>${i+1} · ${t}</span>`,'pad p'+i+(i===tip?' lit':''),i,'aria-disabled="'+!can+'"')).join('')}</div>`+
  buttons+group('cSpeed',['Slow','Steady','Quick'],speed,'Playback speed'),'musicGame'));
 }
 function flash(k,dur){
  const pad=all('.pad')[k];if(!pad)return;
  note(k);pad.classList.remove('lit');void pad.offsetWidth;pad.classList.add('lit');
  const stamp=String(performance.now());pad.dataset.when=stamp;
  wait(()=>{if(pad.dataset.when===stamp)pad.classList.remove('lit')},dur);
 }
 function edit(){
  clearTasks();phase='write';composing();render();tell(message);
 }
 function replay(preview=false){
  clearTasks();answer=mode===1?seq.slice().reverse():seq.slice();at=0;phase=preview?'preview':'watch';tip=-1;
  message=mode===1?'Remember the last note first.':'Follow the lights.';render();
  let i=0;
  function step(){
   if(i>=seq.length){
    if(preview){edit();return}
    phase='echo';message='Play '+seq.length+(seq.length===1?' note.':' notes.')+(mode===1?' Last one first.':'');render();tell(message);return
   }
   let k=seq[i++],gap=[980,730,490][speed];
   flash(k,gap*.7);el('speech').lastElementChild.textContent=(k+1)+' · '+titles[k];
   all('.beads i').forEach((bead,index)=>bead.classList.toggle('playing',index===i-1));
   tell(i+' of '+seq.length+', '+titles[k]);wait(step,gap);
  }
  wait(step,500);
 }
 function act(c,v){
  let k=+v;
  if(c==='cMode'&&k===mode)return;
  if(c==='cMode'){mode=k;reset();render();return}
  if(c==='cSpeed'){if(speed===k)return;speed=k;if(phase!=='watch'&&phase!=='preview')render();else all('[data-c=cSpeed]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===speed)));return}
  if(c==='start'||c==='next'){
   if(phase==='won'&&mode===2){reset();render();return}
   if(seq.length>=12)seq=[];
   seq.push(Math.floor(Math.random()*4));replay();return;
  }
  if((c==='send'||c==='replay')&&seq.length){replay();return}
  if(c==='preview'&&phase==='write'&&seq.length){replay(true);return}
  if(c==='edit'&&phase==='preview'){edit();return}
  if(c==='undo'&&phase==='write'){seq.pop();edit();return}
  if(c==='tip'&&phase==='echo'){tip=answer[at];message='Next up, '+titles[tip]+'.';render();tell(message);note(tip);return}
  if(c!=='key'||phase==='watch'||phase==='preview'||phase==='won')return;
  if(phase==='write'){
   if(seq.length===12)return;
   seq.push(k);composing();tell(titles[k]+'. '+message);
  }else if(phase==='echo'){
   tip=-1;
   if(answer[at]!==k){message='Try that spot again or tap Hint.';render();tell(message);return}
   at++;message=at+' of '+answer.length+' notes.';tell(message);
   if(at===answer.length){phase='won';message=at===12?'All twelve notes!':mode===2?'Your turn to be the composer.':'Try another note when you’re ready.'}
  }
  render();flash(k,235);if(phase==='won'){sparkle(document.querySelector('.actor'));tell('Tune complete')}
 }
 reset();return {render,act,key(e){if(/^[1-4]$/.test(e.key))act('key',String(+e.key-1));else boardKeys(e,'.musicGame .pad',2)}};
};
