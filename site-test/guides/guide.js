/* The two guides: moving along the line, the panels, and the small tools on each page.
   The pages are a plain sideways scroller, so swiping works on its own; this adds the buttons, the keys and the birds. */
(function(){
'use strict';
var d=document,body=d.body,slug=body.getAttribute('data-slug');
function $(s,r){return (r||d).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
var still=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(min-width:900px) and (min-aspect-ratio:11/10),(max-height:520px) and (min-aspect-ratio:3/2)');
var track=$('#guide'),pages=$$('.pg'),last=pages.length-1,cur=-1,want=0,idle,sliding=0,touching=false;
var next=$('#go-next'),back=$('#go-back'),where=$('#where'),line=$('.ln'),live=$('#live'),runner=$('.ln img');
var side=function(a){return a[wide.matches?1:0]};                              // [phone, laptop] places

/* ---------- along the line ---------- */
function indexOf(id){for(var i=0;i<=last;i++)if(pages[i].id===id)return i;return /^\d+$/.test(id)&&id>0&&id<=last+1?id-1:-1}   // numbers too: the first version of the ADHD guide used them
function arrive(i){
  if(i===cur)return;
  var first=cur<0;cur=i;
  pages.forEach(function(p,k){p.inert=k!==i});
  for(var k=i;k<=Math.min(last,i+2);k++)$$('img[loading]',pages[k]).forEach(function(m){m.loading='eager'});
  back.disabled=i===0;next.disabled=i===last||(i===0&&wide.matches);
  $('span',next).textContent=i===0?'Begin':'Next';
  line.style.setProperty('--p',(i/last*100).toFixed(1)+'%');
  where.innerHTML='<b>'+(i+1)+'</b> of '+(last+1);
  var p=pages[i],t=$('h1,h2',p).textContent.trim();
  $$('#toc a[href^="#"]').forEach(function(a){if(a.getAttribute('href')==='#'+p.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(!first){
    live.textContent='Page '+(i+1)+' of '+(last+1)+': '+t;
    try{history.replaceState(null,'',i?'#'+p.id:location.pathname+location.search)}catch(e){}
    if(!still.matches&&runner.animate)runner.animate([{transform:'none'},{transform:'translateY(-9px)'},{transform:'none'}],{duration:420,easing:'ease-out'});
  }
  var im=$('.im img',p),show=function(){p.classList.add('on');fit(p);p.dispatchEvent(new Event('arrive'))};
  if(im&&im.decode&&!im.complete)im.decode().then(show,show);else show();
}
/* The buttons and keys slide the page themselves: Safari cannot change its mind halfway through its own smooth scroll,
   so three quick taps on Next would stop at the wrong page. A finger always takes over. */
function spot(i){return pages[i].offsetLeft-pages[0].offsetLeft}
function halt(){if(sliding){cancelAnimationFrame(sliding);sliding=0;track.style.scrollSnapType=''}}
function go(i,jump){
  i=Math.max(0,Math.min(last,i));want=i;halt();clearTimeout(idle);
  var a=track.scrollLeft,b=spot(i),t0=0;
  if(jump||still.matches||Math.abs(i-cur)>2){track.scrollLeft=b;arrive(i);return}
  track.style.scrollSnapType='none';
  sliding=requestAnimationFrame(function f(now){
    t0=t0||now;var q=Math.min(1,(now-t0)/480);
    track.scrollLeft=a+(b-a)*(1-Math.pow(1-q,3));
    if(q<1)sliding=requestAnimationFrame(f);else{sliding=0;track.style.scrollSnapType='';arrive(i)}
  });
}
track.addEventListener('scroll',function(){
  var i=Math.round(track.scrollLeft/track.clientWidth);
  if(i>=0&&i<=last)arrive(i);
  clearTimeout(idle);if(!sliding)idle=setTimeout(function(){if(touching)return;want=cur;if(Math.abs(track.scrollLeft-spot(cur))>1.5)go(cur)},260);
},{passive:true});
track.addEventListener('touchstart',function(){touching=true;halt()},{passive:true});
['touchend','touchcancel'].forEach(function(n){track.addEventListener(n,function(){touching=false},{passive:true})});
track.addEventListener('wheel',halt,{passive:true});
next.addEventListener('click',function(){go(want+1)});
back.addEventListener('click',function(){go(want-1)});
$$('[data-go]').forEach(function(b){b.addEventListener('click',function(){go(+b.getAttribute('data-go'));if(d.activeElement===b)next.focus({preventScroll:true})})});
d.addEventListener('keydown',function(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||$('dialog[open]'))return;
  var k=e.key,to=k==='ArrowRight'||k==='PageDown'?want+1:k==='ArrowLeft'||k==='PageUp'?want-1:k==='Home'?0:k==='End'?last:null;
  if(to===null)return;
  e.preventDefault();go(to,k==='Home'||k==='End');
});
d.addEventListener('click',function(e){
  var a=e.target.closest('a[href^="#"]');if(!a)return;
  var i=indexOf(a.getAttribute('href').slice(1));if(i<0)return;
  e.preventDefault();var g=a.closest('dialog');if(g)g.close();go(i,true);
  var h=$('h1,h2',pages[i]);h.tabIndex=-1;h.focus({preventScroll:true});
});
addEventListener('hashchange',function(){var i=indexOf(location.hash.slice(1));if(i>=0&&i!==cur)go(i,true)});
new ResizeObserver(function(){halt();track.scrollLeft=track.clientWidth*Math.max(0,cur);next.disabled=cur===last||(cur===0&&wide.matches);pages.forEach(fit)}).observe(track);

/* a soft fade under words that go on below the edge */
function fit(p){
  var b=$('.bd',p);if(!b||getComputedStyle(b).display==='contents')return;
  b.classList.toggle('of',b.scrollHeight>b.clientHeight+3);b.classList.toggle('end',b.scrollTop+b.clientHeight>=b.scrollHeight-4);
  if(b.scrollHeight>b.clientHeight+3){b.tabIndex=0;b.setAttribute('role','group');b.setAttribute('aria-labelledby',p.getAttribute('aria-labelledby'))}else b.removeAttribute('tabindex');
}
$$('.bd').forEach(function(b){b.addEventListener('scroll',function(){fit(b.closest('.pg'))},{passive:true});b.addEventListener('toggle',function(){fit(b.closest('.pg'))},true)});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){pages.forEach(fit)});

/* ---------- text size: kept on this device, and shared by the guides on the website ---------- */
var sizes=$$('.tz button'),size=0;
function grow(i){size=i;[1,2].forEach(function(k){d.documentElement.classList.toggle('t'+k,k===i)});sizes.forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i))});pages.forEach(fit)}
sizes.forEach(function(b,i){b.addEventListener('click',function(){grow(i);try{localStorage.setItem('rahmah:size',i)}catch(e){}})});
try{size=+localStorage.getItem('rahmah:size')||0}catch(e){}
grow(size===1||size===2?size:0);

/* ---------- panels ---------- */
var from=null;
function open(id,by){var g=d.getElementById(id);from=by||null;if(g.showModal)g.showModal();else g.setAttribute('open','');$('.db',g).scrollTop=0;
  if(id==='toc'){var c=$('[aria-current]',g);if(c){c.scrollIntoView({block:'center'});c.focus({preventScroll:true})}}
  if(id==='notes')$$('.was',g).forEach(function(s){s.hidden=s.getAttribute('data-for')!==pages[Math.max(0,cur)].id})}
$$('[data-open]').forEach(function(b){b.addEventListener('click',function(){open(b.getAttribute('data-open'),b)})});
$$('dialog').forEach(function(g){
  $('[data-close]',g).addEventListener('click',function(){g.close()});
  g.addEventListener('click',function(e){if(e.target===g)g.close()});
  g.addEventListener('close',function(){if(from&&(d.activeElement===body||g.contains(d.activeElement)))from.focus({preventScroll:true})});   // Safari does not hand the focus back by itself
});
$$('.mr>summary').forEach(function(s){s.addEventListener('click',function(e){
  var g=$('#more');if(!g.showModal)return;
  e.preventDefault();var p=s.closest('.pg');
  $('h2',g).textContent=$('h2',p).textContent;$('.db',g).innerHTML=s.parentNode.querySelector('.mt').innerHTML;
  g.className=g.className.replace(/ c-\w+/,'')+' '+p.className.match(/c-\w+/)[0];open('more',s);
})});
addEventListener('beforeprint',function(){$$('details').forEach(function(x){if(!x.open){x.open=true;x.__shut=1}})});
addEventListener('afterprint',function(){$$('details').forEach(function(x){if(x.__shut){x.open=false;x.__shut=0}})});

/* tap a bird and it hops */
track.addEventListener('click',function(e){var b=e.target.closest('.b');if(!b)return;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')});

/* ---------- choosing things ---------- */
function press(group,i){$$('button',group).forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i))})}
function show(p,i){$$('.sx',p).forEach(function(s){s.classList.toggle('on',+s.getAttribute('data-i')===i)});fit(p)}
$$('[data-picks]').forEach(function(g){
  var p=g.closest('.pg'),art=$('.art',p),how=art.getAttribute('data-grow'),order=[],key='wavelength-'+slug+'-'+g.getAttribute('data-picks'),keep=g.hasAttribute('data-save');
  function draw(){
    $$('button',g).forEach(function(b,i){b.setAttribute('aria-pressed',String(order.indexOf(i)>=0))});
    if(how==='flock')$$('.b',art).forEach(function(b){b.classList.toggle('in',+b.getAttribute('data-i')<=order.length&&b.getAttribute('data-i')!=='0')});
    if(how==='grow')$$('.fl:not(.tiny)',art).forEach(function(f,i){f.classList.toggle('in',order.indexOf(i)>=0)});
    if(how==='juggle'){
      var h=JSON.parse($('.balls',art).getAttribute('data-held'));
      $$('.ball',art).forEach(function(b,i){
        var n=order.indexOf(i);b.classList.toggle('held',n>=0);
        if(!b.__s)b.__s=b.getAttribute('style');b.setAttribute('style',b.__s);
        if(n>=0){b.style.setProperty('--l',h[0][n][0]);b.style.setProperty('--t',h[0][n][1]);b.style.setProperty('--L',h[1][n][0]);b.style.setProperty('--T',h[1][n][1])}
      });
    }
  }
  if(keep){try{order=(JSON.parse(localStorage.getItem(key)||localStorage.getItem(slug+':'+g.getAttribute('data-picks')))||[]).filter(function(x){return x>=0&&x<$$('button',g).length})}catch(e){order=[]}}
  $$('button',g).forEach(function(b,i){b.addEventListener('click',function(){
    var n=order.indexOf(i);if(n>=0)order.splice(n,1);else order.push(i);draw();
    if(keep){try{localStorage.setItem(key,JSON.stringify(order))}catch(e){}}
  })});
  draw();
});

/* the worry wave: leave or stay */
$$('[data-wave]').forEach(function(g){var p=g.closest('.pg');$$('button',g).forEach(function(b,i){b.addEventListener('click',function(){press(g,i);p.setAttribute('data-v',i);show(p,i)})})});

/* a bird that hops from place to place */
function place(h,at){h.style.setProperty('--l',at[0][0]);h.style.setProperty('--t',at[0][1]);h.style.setProperty('--L',at[1][0]);h.style.setProperty('--T',at[1][1])}
function hopTo(h,at){h.classList.add('fly');place(h,at)}
$$('[data-tabs]').forEach(function(g){
  var p=g.closest('.pg'),h=$('[data-steps]',p),S=h&&JSON.parse(h.getAttribute('data-steps'));
  function step(ol,k){$$('button',ol).forEach(function(b,i){if(i===k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});if(h)hopTo(h,[S[0][k],S[1][k]])}
  $$('button',g).forEach(function(b,i){b.addEventListener('click',function(){press(g,i);show(p,i);if(h)step($('.sx.on',p),0)})});
  $$('.ladder button',p).forEach(function(b){b.addEventListener('click',function(){step(b.closest('ol'),+b.getAttribute('data-step'))})});
});

/* four ways to settle */
$$('[data-grow=pads]').forEach(function(g){
  var p=g.closest('.pg'),pads=$$('.pad',p);
  function pick(i){show(p,i);pads.forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i));b.classList.toggle('on',k===i);b.classList.remove('go')});void p.offsetWidth;pads[i].classList.add('go')}
  pads.forEach(function(b){b.addEventListener('click',function(){pick(+b.getAttribute('data-i'))})});
});

/* breathing with the bird: in for five, out for seven */
$$('[data-breathe]').forEach(function(btn){
  var p=btn.closest('.pg'),h=$('[data-ride]',p),R=JSON.parse(h.getAttribute('data-ride')),word=$('b',btn),num=$('i',btn),raf=0,t0=0;
  function at(f){return R.map(function(a){var x=f*(a.length-1),i=Math.min(a.length-2,Math.floor(x)),q=x-i;return [a[i][0]+(a[i+1][0]-a[i][0])*q,a[i][1]+(a[i+1][1]-a[i][1])*q]})}
  function tick(now){
    var s=((now-t0)/1000)%12,out=s>=5,n=out?Math.floor(s-5)+1:Math.floor(s)+1,w=out?'Breathe out':'Breathe in';
    if(word.textContent!==w)word.textContent=w;if(num.textContent!==String(n))num.textContent=n;
    place(h,at(still.matches?(out?0:5/12):s/12));raf=requestAnimationFrame(tick);
  }
  function stop(){cancelAnimationFrame(raf);raf=0;btn.setAttribute('aria-pressed','false');place(h,at(0))}
  btn.addEventListener('click',function(){if(raf)return stop();btn.setAttribute('aria-pressed','true');t0=performance.now();raf=requestAnimationFrame(tick)});
  leaving(p,function(){if(raf)stop()});
});

/* thirty seconds of movement */
$$('[data-break]').forEach(function(btn){
  var p=btn.closest('.pg'),b=$('.clock b',p),run=$('.runner',p),li=$$('.brk li',p),raf=0,t0=0;
  function tick(now){
    var s=(now-t0)/1000,n=Math.max(0,Math.ceil(30-s));
    if(b.textContent!==String(n))b.textContent=n;
    if(!still.matches)run.style.setProperty('--a',(s/30*360*3%360).toFixed(1)+'deg');
    li.forEach(function(x,i){x.classList.toggle('now',i===Math.min(3,Math.floor(s/7.5)))});
    if(s>=30){stop();b.textContent='0';live.textContent='Thirty seconds are up.';return}
    raf=requestAnimationFrame(tick);
  }
  function stop(){cancelAnimationFrame(raf);raf=0;btn.setAttribute('aria-pressed','false');b.textContent='30';run.style.setProperty('--a','0deg');li.forEach(function(x){x.classList.remove('now')})}
  btn.addEventListener('click',function(){if(raf)return stop();btn.setAttribute('aria-pressed','true');t0=performance.now();raf=requestAnimationFrame(tick)});
  leaving(p,function(){if(raf)stop()});
});
function leaving(p,f){new IntersectionObserver(function(e){if(!e[e.length-1].isIntersecting)f()},{root:track,threshold:.2}).observe(p)}

/* when, then: the bird hops from the first hill to the second */
$$('[data-hop]').forEach(function(h){
  var P=JSON.parse(h.getAttribute('data-hop')),p=h.closest('.pg'),wait;
  function run(){clearTimeout(wait);h.classList.remove('fly');place(h,[P[0][0],P[1][0]]);wait=setTimeout(function(){hopTo(h,[P[0][1],P[1][1]])},still.matches?0:1500)}
  p.addEventListener('arrive',run);h.style.pointerEvents='auto';h.addEventListener('click',run);
});

/* ---------- begin ---------- */
var start=indexOf(location.hash.slice(1));
go(start>0?start:0,true);
})();
