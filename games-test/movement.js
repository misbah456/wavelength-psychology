'use strict';
modules['stop-and-go']=opts=>{
 let mode=opts.mode??0,pace=opts.pace??0,stage='start',pos=0,rule=0,sign=1,signals=[],msg='',steps=0;
 const count=10;
 function rider(){
  const progress=stage==='done'?100:Math.round(pos/count*100);
  return scene(['hill','dusk','camp'][mode],
    `<div class="journey">${dots(count,pos)}<b>${pos} / ${count}</b></div>
    <div class="road"><span class="line"></span><span class="flag">${icon('flag')}</span>
    <div id="rider" style="left:${progress}%">${img(stage==='done'?'Fern-Wave':sign?'Fern-Wave':'Fern-Rest')}<i></i></div></div>`,'trail');
 }
 function ruleLine(){return rule?'Tap the square. Wait on the arrow.':'Tap the arrow. Wait on the square.'}
 function legend(){
  const shape=s=>'<i aria-hidden="true" class="'+(s?'goArrow':'stopSquare')+'"></i>'+(s?'Arrow':'Square');
  return '<div class="trailLegend"><span>'+shape(!rule)+' <b>Tap</b></span><span>'+shape(rule)+' <b>Wait</b></span></div>';
 }
 function panel(){
  if(stage==='start')return label('Fern’s trail')+'<h2>Ready to roll?</h2>'+
   group('rules',['Classic','Opposite','Switch'],mode,'Rules')+legend()+(mode===2?hint('The rules swap after five signs.'):'')+
   group('pace',['My pace','Steady','Quick'],pace,'Pace')+hint(pace?'For Wait, let the timer run out without tapping.':'Choose Tap or Wait. Take all the time you need.')+b('go','Start trail','primary');
  if(stage==='swap')return label('Halfway')+'<h2>Switch the rule!</h2>'+legend()+hint('Show someone the new sign for Tap, or try it on your own.')+b('resumeRide','I’m ready','primary');
  if(stage==='done')return label('At the flag')+'<h2>Fern made it!</h2>'+hint(mode===2?'You tried both rules. Which one would you teach a friend?':steps===count?'You spotted every sign. Want to swap rules?':'Ten signs together. Want to lead the next round?')+row(b('newTrail','Change rules','soft'),b('go','Roll again','primary'));
  const live=stage==='sign';
  return label(rule?'Opposite rule':'Classic rule')+legend()+`
   <div class="signBox">${b('drive',sign?'<i class="goArrow"></i>':'<i class="stopSquare"></i>','sign '+(sign?'green':'red')+(live?'':' still'),'sign','aria-label="'+(sign?'Arrow':'Square')+' sign" aria-disabled="'+!live+'"')}
   ${live&&pace?'<div class="meter"><i style="animation-duration:'+duration()+'ms"></i></div>':''}</div>`+
   row(b('drive','Tap','primary','tap','aria-disabled="'+!live+'" aria-keyshortcuts="ArrowRight"'),pace?b('untimed','My pace','soft'):b('stay','Wait','soft','','aria-disabled="'+!live+'" aria-keyshortcuts="ArrowLeft"'))+
   `<p class="feedback">${live?(pace?'For Wait, let the sign pass.':'Tap or wait?'):msg}</p>`;
 }
 function render(){
  draw(shell(rider(),panel(),'roadGame'));
 }
 function update(){
  const r=el('rider'),pct=pos*10;
  r.style.left=pct+'%';r.classList.toggle('rolling',stage==='response'&&msg==='Rolling!');
  r.querySelector('img').src='art/Fern-'+(stage==='done'||sign?'Wave':'Rest')+'.webp';
  document.querySelector('.journey').innerHTML=dots(count,pos)+'<b>'+pos+' / '+count+'</b>';
  preserve(document.querySelector('.controls'),panel());
 }
 const duration=()=>pace===1?2800:1580;
 function next(){
  if(pos===count){stage='done';update();bravo('At the flag!');return}
  if(mode===2&&pos===5&&!rule){stage='swap';rule=1;update();tell('Rule swap. '+ruleLine());return}
  sign=signals[pos];stage='sign';update();tell((pos+1)+' of '+count+'. '+(sign?'Arrow':'Square'));note(sign?3:0,.16);
  if(pace)wait(()=>choose(false),duration());
 }
 function choose(tapped){
  if(stage!=='sign')return;
  clearTasks();const shouldTap=!!sign!==!!rule,correct=shouldTap===tapped;stage='response';
  if(correct){steps++;msg=tapped?'Rolling!':'Nice pause.';Play.sfx.good()}
  else msg=(sign?'Arrow':'Square')+' means '+(shouldTap?'Tap.':'Wait.')+(mode===2&&pos===4||pos===count-1?'':' Try the next one.');
  pos++;update();tell(msg);wait(next,correct?800:1650);
 }
 function act(c,v){
  if(c==='rules')mode=+v;
  if(c==='pace')pace=+v;
  if(c==='newTrail'){stage='start';sign=1;pos=0}
  if(c==='untimed'&&pace){
   pace=0;
   if(stage==='sign')clearTasks();
   update();tell('No timer. Choose Tap or Wait.');return;
  }
  if(c==='go'){
   pos=steps=0;rule=mode===1?1:0;
   signals=[1-rule,...shuffle([0,0,1,1]),...shuffle([0,0,1,1,rule])];
   next();return;
  }
  if(c==='resumeRide'){next();return}
  if(c==='drive'||c==='stay'){choose(c==='drive');return}
  rule=Number(mode===1);render();
 }
 rule=Number(mode===1);
 return {render,act,key(e){if(stage==='sign'&&(e.key==='ArrowRight'||!pace&&e.key==='ArrowLeft')){e.preventDefault();choose(e.key==='ArrowRight')}}};
};

