'use strict';
const PipScenes=(()=>{
const {svg,circle:C,star:S,grad}=PipArt;
function meadow(){
 const tree=(x,y,s,f)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-9 0l4-139h10L11 0Z" fill="#936349"/>'+C(0,-153,70,f)+C(-46,-103,41,f)+C(35,-113,60,f)+'<path d="M0-46l1-83m0 37l-32-26m31 52l38-44" stroke="#296757" opacity=".64" stroke-width="7" fill="none" stroke-linecap="round"/>'+C(-40,-162,8,'#ffbe62')+C(33,-126,7,'#ffbe62')+C(-23,-105,8,'#ffbe62')+'</g>';
 const flower=(x,y,z,c)=>'<g transform="translate('+x+' '+y+') scale('+z+')"><path d="M0 25V0M0 19l-12-8" stroke="#46875f" stroke-width="3"/>'+range(5).map(i=>C(8*Math.sin(i*1.257),8*Math.cos(i*1.257),6,c)).join('')+C(0,0,5,'#ffb241')+'</g>';
 return svg('0 0 1060 600','<defs>'+grad('pipair','#89d9ef','#fff8d7')+grad('pipgrass','#cbe494','#75be82')+'</defs><path fill="url(#pipair)" d="M0 0h1060v600H0Z"/>'+
 C(834,101,70,'#fff3b975')+C(834,101,50,'#ffda77')+
 '<g fill="white" opacity=".82" class="cloudslow"><path d="M20 167q-19-22 19-33q18-47 64-30q14-26 47-19q36 2 39 38q53-5 51 40Z"/><path d="M771 156q0-28 24-25q27-43 66-12q34-4 38 16q25-3 28 21Z"/></g>'+
 '<path fill="#7bbdb1" d="M0 312Q142 136 345 315T720 290Q945 144 1060 240V590H0Z"/><path fill="#83c8a2" d="M0 333Q183 208 420 316T801 318Q973 226 1060 307V570H0Z"/>'+
 '<path fill="url(#pipgrass)" d="M0 391Q94 306 477 351T1060 312V600H0Z"/><path d="M639 600Q429 415 681 356Q536 365 463 417T324 600" fill="#f4e2a6" opacity=".74"/>'+
 tree(74,396,1.42,'#389879')+tree(942,343,1.05,'#58ac77')+tree(1043,393,1.6,'#268b76')+
 '<path fill="#6db268" d="M0 391Q247 354 536 552Q847 357 1060 401V600H0Z"/>'+
 range(63).map(i=>{let x=(i*137+32)%1060;return flower(x,402+((i*97)%168),.36+(i%7)*.15,['#fffdf7','#ffee9e','#ff9d82','#faf3df'][i%4])}).join('')+
 '<g class="ppButter"><path d="M297 237q-54-64-54-13q2 22 33 19q-36 8-12 27q25 14 33-33Q330 174 346 215Q352 242 318 241Q352 247 331 267Q306 282 297 237" fill="#f9a646" stroke="#c36229" stroke-width="3"/><path d="M297 256v-27l-7-10m7 10l6-10" stroke="#764731" stroke-width="6" fill="none" stroke-linecap="round"/>'+C(267,224,7,'#fff1b3')+C(326,223,7,'#fff1b3')+'</g>'+S(686,248,1.3)+S(736,271,.7)+S(354,213,.73),'ppBg','xMidYMid slice')
}
function room(){
 return svg('0 0 1060 600','<defs>'+grad('wallpip','#f8ce9e','#fce6bf')+grad('skywin','#70b8cb','#fff2cd')+'</defs><rect width="1060" height="600" fill="url(#wallpip)"/>'+
 range(22).map(i=>'<rect x="'+(i*54)+'" width="11" height="600" fill="#ba7f5b" opacity=".062"/>').join('')+
 '<rect x="64" y="56" width="342" height="334" rx="95" fill="url(#skywin)" stroke="#fff5da" stroke-width="22"/>'+
 C(149,139,35,'#fff1b8')+'<path d="M64 261L122 197 189 275 292 159 406 275V358H64Z" fill="#71989a"/><path d="M249 206L292 159 340 212l-23-4-23 7-18-13Z" fill="#f8fff8"/><path d="M64 283Q104 239 254 290T406 244V369H64Z" fill="#427f72"/>'+
 range(24).map(i=>C(95+i*137%270,90+i*71%185,2+i%3,'#fffbef')).join('')+
 '<path d="M239 56V355M64 219H408M54 361H420" stroke="#fff7e4" stroke-width="15"/>'+
 '<rect x="812" y="89" width="146" height="156" rx="7" fill="#fff9e4" stroke="#a86951" stroke-width="9"/>'+S(884,168,3.2,'#f4a642')+S(848,129,.79,'#c78045')+S(924,199,1,'#c78045')+
 '<path d="M893 393Q753 312 829 278Q871 268 893 393Q861 232 926 261Q954 300 905 385Q985 238 997 318Q989 344 893 393" fill="#478771"/><path d="M838 356h140l-24 121h-92Z" fill="#c25a3d"/>'+
 '<path d="M0 412H1060V600H0Z" fill="#d59664"/>','ppBg','xMidYMid slice')
}
function dance(){
 return svg('0 0 1000 600','<defs>'+grad('pipdisco','#62459a','#fc9f9c')+grad('pipfloor','#483385','#8567bf')+'</defs><path fill="url(#pipdisco)" d="M0 0h1000v600H0Z"/><path fill="url(#pipfloor)" d="M0 387H1000V600H0Z"/>'+
 '<path fill="#fff6be" opacity=".23" d="M38 0H129L521 471H87ZM920 0H993L920 471H470Z"/>'+
 range(9).map(i=>'<path stroke="#bd9fdf" stroke-width="3" opacity=".5" d="M'+i*125+' 387l'+(i-4)*170+' 240"/>').join('')+
 '<path stroke="#b2aedb" opacity=".44" stroke-width="3" d="M0 386H1000M0 419H1000M0 469H1000M0 537H1000"/>'+
 '<ellipse cx="500" cy="464" rx="263" ry="40" opacity=".27" fill="#ffeab2"/>'+range(26).map(i=>S((i*197)%1000,(i*351)%375,.43+(i%5)*.22,i%2?'#fff0ad':'#f7dbff')).join('')+
 '<path d="M0 57Q500 330 1000 57" fill="none" stroke="#432953" stroke-width="4"/>'+range(24).map(i=>{let x=(i+.5)/24;return C(x*1000,67+548*x*(1-x),10,['#fcd387','#76f0eb','#fffacf','#ffa998'][i%4])}).join(''),'ppBg','xMidYMid slice')
}
const scenery=['hill','beach','pond','camp','dusk','own'];
function place(i,mini=false){
 const bg=scenery[i];
 return bg==='beach'?svg('0 0 800 500',StoryArt.place('beach').d('day')+StoryArt.weather('clouds'),'ppBg','xMidYMid slice'):bg==='own'?(mini?icon('heart'):meadow()):'<span class="ppBg '+bg+'"></span>'
}
return {meadow,room,dance,place}
})();
