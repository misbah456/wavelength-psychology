/* In-page artwork shared by Brain Buttons and the separate cocoa experiment.
   Joint positions are calculated from the beat. The small paths are the character's limbs. */
const PipArt=(()=>{
let serial=0;
const svg=(view,content,cl='',fit='xMidYMid meet')=>'<svg class="'+cl+'" viewBox="'+view+'" preserveAspectRatio="'+fit+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
const grad=(id,a,b)=>'<linearGradient id="'+id+'" x2="0%" y2="100%"><stop stop-color="'+a+'"/><stop offset="100%" stop-color="'+b+'"/></linearGradient>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const line=(s,w,c,cl='')=>'<path class="'+cl+'" d="'+s+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const star=(x,y,z,color='#fff7c2')=>'<path transform="translate('+x+' '+y+') scale('+z+')" fill="'+color+'" d="M0-18Q2-2 14 0Q2 2 0 18Q-2 2-14 0Q-2-2 0-18"/>';
function brain(){
 const t='pip'+serial++;
 let head='M0-69C12-87 49-82 54-59C76-60 91-40 85-22C109-8 98 26 83 32C83 59 51 72 29 65C16 79-17 80-31 65C-58 74-86 53-84 31C-105 19-104-13-84-24C-89-45-72-65-52-61C-44-81-14-87 0-69Z';
 return '<defs>'+grad(t,'#ffb89d','#f98372')+grad(t+'s','#299d91','#0c6466')+'</defs>'+
 '<g class="p-skeleton" stroke-linejoin="round">'+[0,1].map(i=>'<g class="p-leg">'+line('M0 0',14,'#9c483a')+line('M0 0',10,'#ee8c69')+'<g class="p-foot"><rect x="-14" y="-9" width="30" height="18" rx="8" fill="#177573" stroke="#125251" stroke-width="2.5"/><path d="M-13 2h28q0 6-7 6H-6q-6 0-7-6" fill="#fff4cd"/>'+line('M0 -6l-2 4m7-4-2 4',2,'#fffce4')+'</g></g>').join('')+
 [0,1].map(()=>'<g class="p-arm">'+line('M0 0',15,'#b65343')+line('M0 0',11,'#fd9e7d')+'<g class="p-hand"><path d="M-8 6C-17-4-8-15 1-11Q12-9 9-1C16-2 13 9 5 10Q-4 13-8 6" fill="#ffac88" stroke="#bd5946" stroke-width="2.3"/></g></g>').join('')+
 '<g class="p-head"><path d="'+head+'" stroke="#b95348" stroke-width="3.4" fill="url(#'+t+')"/>'+
 '<g opacity=".9">'+line('M0-67Q-10-50 0-42Q12-32 5-25M-52-60C-54-42-34-37-31-21M54-59C58-36 28-44 32-21M-84-23Q-58-36-60-8M85-22Q63-32 61-10M-83 31Q-65 35-62 47M83 32Q62 36 59 49M-28 65Q-33 51-44 53M30 65Q28 53 41 51',5,'#d36859')+
 line('M-41-61Q-33-73-19-66M-72-39Q-69-48-60-49M15-63Q28-71 39-61M65-46l5 6M-85 3l1-6',6,'#ffd9bf')+'</g>'+
 '<g fill="#eb6e63"><ellipse cx="-50" cy="27" rx="16" ry="9"/><ellipse cx="50" cy="27" rx="16" ry="9"/></g>'+
 '<g class="p-open">'+[-32,32].map(x=>circle(x,8,10.5,'#382934')+circle(x-3,4,3.6,'#fff')+circle(x+3,11,1.6,'#fff7ed')).join('')+'</g>'+
 '<g class="p-closed" opacity="0">'+line('M-42 9q10 10 20 0M22 9q10 10 20 0',4.7,'#3f2731')+'</g>'+
 line('M-11 26Q0 39 11 26',4.5,'#402739','p-mouth')+'<ellipse class="p-blow" cy="27" rx="6" ry="6.5" fill="#592f36" opacity="0"/>'+
 '<path d="M-45 62Q-8 75 39 63L34 79Q0 97-41 77Z" fill="url(#'+t+'s)" stroke="#145954" stroke-width="2.5"/><path d="M33 69Q47 49 70 59Q63 75 43 74Q59 78 56 95Q35 93 33 69" fill="#228780" stroke="#175952" stroke-width="2.7"/>'+circle(35,71,9,'#26a099')+circle(1,76,5.5,'#ffd070')+'</g></g>';
}
function figure(){return svg('-176 -162 352 330','<ellipse class="p-shadow" cy="141" rx="81" ry="10" fill="#324349" opacity=".15"/>'+brain(),'pipFigure')}
function puppet(root){
 const one=s=>root.querySelector(s),parts=s=>Array.from(root.querySelectorAll(s)),set=(n,k,v)=>{if(n.getAttribute(k)!==String(v))n.setAttribute(k,v)};
 const head=one('.p-head'),eyes=one('.p-open'),closed=one('.p-closed'),mouth=one('.p-mouth'),blow=one('.p-blow'),shade=one('.p-shadow');
 const limbs=parts('.p-leg,.p-arm').map(el=>[el.querySelectorAll('path'),el.lastElementChild]);
 return function pose(t,move='wave',beat=0,power=0,still=false){
  let w=still?0:Math.sin(t*2.6),r=still?0:Math.sin(t*5.3),s=Math.sin(beat*Math.PI),a=(1-Math.cos(beat*Math.PI*2))/2;
  let x=0,y=5+w*3,tilt=2*w,up=0,knee=0,reach=0,shut=false,purse=false,arm=0;
  if(move==='reach'){y=8-17*a;arm=a;reach=s*8}
  if(move==='jump'){up=Math.pow(a,.73)*39;y=7-up+(1-a)*9;arm=a;knee=(1-a)*8}
  if(move==='bend'){y=3+35*a;knee=17*a;tilt=-9*a}
  if(move==='sway'){x=s*32;y+=a*4;tilt=17*s;arm=.4;reach=s*56}
  if(move==='listen'){tilt=12+3*w;y+=w*4}
  if(move==='smell'){shut=true;tilt=-4*power;y+=8-15*power}
  if(move==='cool'){purse=true;tilt=6;y+=12+7*power;x=6}
  if(move==='rest'){shut=true;tilt=0}
  if(move==='yay'){arm=1;tilt=4*w}
  if(move==='watch'){tilt=-4+w*3}
  if(!still&&t%4.3>4.13)shut=true;
  const tx=(xx,yy,angle)=>'translate('+xx.toFixed(1)+' '+yy.toFixed(1)+') rotate('+angle.toFixed(1)+')';
  set(head,'transform',tx(x,y,tilt));set(eyes,'opacity',+!shut);set(closed,'opacity',+shut);
  set(mouth,'opacity',+!purse);set(blow,'opacity',+purse);
  if(shade)set(shade,'rx',80-up*.6);
  function limb(i,bx,by,mx,my,ex,ey,ang){
    const [paths,end]=limbs[i],d='M'+[bx,by].map(Math.round).join(' ')+'Q'+[mx,my,ex,ey].map(Math.round).join(' ');
    set(paths[0],'d',d);set(paths[1],'d',d);set(end,'transform',tx(ex,ey,ang))
  }
  for(let i=0;i<2;i++){
   let dir=i?1:-1;
   limb(i,x+dir*27,y+62,dir*(36+knee)+x*.5,104-up,dir*(39+up*.19),132-up,dir*(4+up*.32));
   let ex=x+dir*(107+arm*18),ey=y+62-144*arm+dir*reach,mx=x+dir*(104+arm*12),my=y+28-44*arm+dir*reach*.5;
   if(move==='wave'&&i){ex=130+r*10;ey=y-26+4*w;my=y+40;mx=125}
   if(move==='listen'&&i){ex=100;ey=y+5;mx=126;my=y+54}
   if(move==='bend'){ey=y+64+20*a;ex=dir*(108-38*a)}
   if(move==='smell'||move==='cool'){ey=94;ex=dir*92}
   limb(i+2,x+dir*68,y+28,mx,my,ex,ey,dir*20);
  }
 }
}
function mug(hue,id){
 return '<g><defs>'+grad(id,hue,'#145963')+'</defs><ellipse cy="81" rx="88" ry="13" fill="#965338" opacity=".23"/><ellipse cy="76" rx="87" ry="14" fill="#fff5de" stroke="#e1b788" stroke-width="3"/>'+
 line('M47 13C101-3 95 59 48 57',16,'#145963')+line('M47 13C101-3 95 59 48 57',11,hue)+
 '<path d="M-57 0Q-55 76-31 77Q-3 84 32 76Q55 75 57 0Z" fill="url(#'+id+')" stroke="#13545a" stroke-width="3"/><ellipse rx="57" ry="14" fill="#fff4df" stroke="#155258" stroke-width="3"/><ellipse cy="2" rx="50" ry="10" fill="#763921"/>'+
 '<g fill="#ffeedd"><rect x="-30" y="-7" width="19" height="12" rx="4" transform="rotate(10)"/><rect x="2" y="-9" width="19" height="12" rx="4" transform="rotate(-16)"/><rect x="23" y="0" width="14" height="8" rx="3"/></g>'+
 '<path d="M0 60Q-37 33-17 28Q-6 23 0 34Q10 20 20 30Q30 40 0 60" fill="#ffe0aa"/>'+line('M-44 20l3 16',5,'#fff6')+'</g>'
}
function cafe(){
 const id='k'+serial++;
 return svg('0 0 580 402','<g transform="translate(173 140) scale(1.28)">'+brain()+'</g>'+
 '<path d="M-800 262L1380 262V600H-800Z" fill="#d59664"/><path d="M-800 262H1380M-800 327H1380M-800 395H1380" stroke="#ba7751" stroke-width="4"/><path d="M-800 267H1380M-800 331H1380" stroke="#f5be81" stroke-width="5"/>'+
 '<g transform="translate(269 247) scale(.87)">'+mug('#27ada4',id+'a')+'</g><g transform="translate(416 268) scale(1.21)">'+mug('#4a97c8',id+'b')+'</g>'+
 '<g class="c-steam" fill="none" stroke="white" stroke-linecap="round">'+Array.from({length:6},(_,i)=>'<path stroke-width="'+(i<3?7:10)+'"/>').join('')+'</g>'+
 '<g class="c-wind" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0"><path d="M194 199Q213 188 249 191T326 167M194 205q52-4 64-1t55-6M196 211q28 9 58 4"/></g>','pipCafe','xMidYMax meet')
}
function steam(root){
 const paths=Array.from(root.querySelectorAll('.c-steam path')),wind=root.querySelector('.c-wind');
 return function(t,force,cool=0,still=false){
  wind.setAttribute('opacity',.9*force);
  paths.forEach((path,i)=>{
   const j=i%3,x=(i<3?269:416)+(j-1)*(i<3?17:23),y=i<3?235:250;
   const wave=Math.sin(t*3+i*1.4),dx=(i<3?97:121)*force,dy=(i<3?51:94)*(1-.52*force)*(1-.47*cool),sw=wave*10;
   path.setAttribute('d','M'+x+' '+y+'c'+[sw+dx*.13,-dy*.32,-14+dx*.7,-dy*.5,dx*.75+sw,-dy*.7].join(' ')+'s'+[dx*.25+10,-dy*.3,dx*.26-sw,-dy*.46].join(' '));
   path.setAttribute('opacity',(.69+wave*.14)*(1-.66*cool)*(1-.29*force));
  })
 }
}
return {figure,puppet,cafe,steam,svg,star,grad,circle,mug};
})();
