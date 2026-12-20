'use strict';
// Only fixed prompts are voiced. Keep Sola local and let adults opt in to
// another on-device voice. Missing audio should never trigger a surprise voice.
const Narrator=(()=>{
 const recordings=window.PipSola;
 const defaultVoice=recordings?.length===19?'pip-sola':'';
 let player=null,engine,chosen=defaultVoice;
 try{if(window.SpeechSynthesisUtterance)engine=window.speechSynthesis}catch{}
 const preferred=['ava','allison','zoe','serena','stephanie','susan','kate','karen','moira','tessa','samantha','tara','victoria','nicky','aria','jenny','zira','hazel','sara','daniel','aaron','tom','oliver','lee','david'];
 const id=v=>v.voiceURI||v.name+'-'+v.lang;
 function available(){
  let voices=[];
  try{voices=engine?.getVoices()||[]}catch{}
  const ranked=[];
  for(const v of voices){
   if(v.localService!==true || !/^en(?:[-_]|$)/i.test(v.lang))continue;
   const words=v.name.toLowerCase().split(/[^a-z]+/);
   const i=preferred.findIndex(n=>words.includes(n));
   const premium=/enhanced|premium|natural|neural|siri/i.test(v.name+' '+v.voiceURI);
   if(i<0&&!premium)continue;
   ranked.push([v,(premium?0:100)+(i<0?preferred.length:i)])
  }
  return ranked.sort((a,b)=>a[1]-b[1]).map(pair=>pair[0])
 }
 const canRead=()=>chosen==='pip-sola'||!!chosen&&available().some(v=>id(v)===chosen);
 function message(msg){const node=el('voiceNote');if(node)node.textContent=msg}
 function controls(){
  const test=el('voiceTest'),read=el('ppRead');
  if(test)test.textContent=player?.sample?'Stop':'Listen';
  if(read){
   read.hidden=!canRead();
   const playing=player&&!player.sample;
   read.textContent=playing?'Stop':'Listen';
   read.setAttribute('aria-label',playing?'Stop reading':'Listen to this prompt');
  }
 }
 function stop(){
  if(!player)return;
  const old=player;player=null;
  try{if(old.audio)old.audio.pause();else engine?.cancel()}catch{}
  controls()
 }
 function speak(text,sample=false,clip=0,requested=false){
  stop();
  if(!canRead()||document.hidden||(!sample&&(paused||(!Play.sound&&!requested))))return;
  const current=player={sample};
  function finish(failed=false){
   if(player!==current)return;
   player=null;controls();
   if(failed){
    if(sample)message('This voice couldn’t play. Try another voice or read along.');
    else tell('Pip’s voice is unavailable. '+text)
   }
  }
  controls();
  try{
   if(chosen==='pip-sola'){
    const audio=current.audio=new Audio(recordings[clip]);
    audio.onended=()=>finish();
    audio.onerror=()=>finish(true);
    audio.play().catch(()=>finish(true))
   }else{
    const v=available().find(v=>id(v)===chosen);
    const line=new SpeechSynthesisUtterance(text);
    line.voice=v;line.lang=v.lang;line.volume=.76;line.rate=.96;line.pitch=1;
    line.onend=()=>finish();line.onerror=()=>finish(true);
    engine.speak(line)
   }
  }catch{finish(true)}
 }
 function update(){
  controls();
  const select=el('voiceSelect');if(!select)return;
  const options=available().map(v=>new Option(v.name+' · '+v.lang,id(v)));
  if(defaultVoice)options.unshift(new Option('Sola · Teacher',defaultVoice));
  options.push(new Option('No narration',''));
  select.replaceChildren(...options);
  select.value=canRead()?chosen:'';
  el('voiceTest').disabled=!select.value;
  message(options.length===1?'No compatible voice was found. You can read along.':
    !select.value?'Read along with the prompts. Music and effects follow Sound.':
    (Play.sound?'Pip reads prompts in Happy thoughts and Five senses. Tap Stop to listen in your own time.':'Tap Listen for one prompt in Happy thoughts or Five senses. Turn on Sound to hear each prompt.'));
  select.onchange=()=>{stop();chosen=select.value;update()};
  el('voiceTest').onclick=()=>{
   if(player){stop();return}
   speak('Hi, I’m Pip! Imagine a wave rolling in. What does it sound like? Take your time.',true)
  }
 }
 function settings(){
  return '<div class="voiceBox"><label for="voiceSelect">Pip’s voice</label><div><select id="voiceSelect"></select><button type="button" id="voiceTest" class="soft">Listen</button></div><small id="voiceNote" role="status"></small></div>'
 }
 engine?.addEventListener?.('voiceschanged',update);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('pagehide',stop);
 return {stop,speak,settings,update,canRead,playing:()=>!!player,reset(){stop();chosen=defaultVoice}}
})();
