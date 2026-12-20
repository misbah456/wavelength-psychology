/* Room 12. World units are metres, Y is up. All geometry and sign art are local. */
'use strict';
function buildSchool(T){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(51,1.5,.045,43);
 scene.background=new T.Color(0xfff0d4);
 scene.fog=new T.Fog(0xffe6c7,4.6,20);
 const hall=new T.Group(),room=new T.Group();scene.add(hall,room);
 const mats=new Map(),geos=new Map(),maps=new Set(),batches=[],cast=[],paper='#fff3cd',ink='#244565',teal='#158779',gold='#ffba38',wood='#d48a4f',coral='#e96a4b',sage='#78c5b3',cream='#fff9eb';
 const geo=(key,gen)=>{if(!geos.has(key))geos.set(key,gen());return geos.get(key)};
 const mat=c=>{if(typeof c!=='string')return c;if(!mats.has(c))mats.set(c,new T.MeshLambertMaterial({color:c}));return mats.get(c)};
 function group(p,x=0,y=0,z=0,ry=0){let g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g}
 function mesh(p,geometry,c,x,y,z){
  const m=new T.Mesh(geometry,mat(c));p.add(m);m.position.set(x,y,z);return m
 }
 function box(p,c,x,y,z,w,h,d,r=0){
  if(r){let a=Math.min(r,w*.499,h*.499,d*.499);return mesh(p,geo([w,h,d,a].join(':'),()=>new T.RoundedBoxGeometry(w,h,d,1,a)),c,x,y,z)}
  let m=mesh(p,geo('b',()=>new T.BoxGeometry()),c,x,y,z);m.scale.set(w,h,d);return m
 }
 function ball(p,c,x,y,z,w,h=w,d=w,segments=12){
  let m=mesh(p,geo('s'+segments,()=>new T.SphereGeometry(1,segments,Math.ceil(segments*.68))),c,x,y,z);m.scale.set(w,h,d);return m
 }
 function cyl(p,c,x,y,z,r,h,bottom=r,n=16){
  let m=mesh(p,geo('c'+n+':'+(bottom/r),()=>new T.CylinderGeometry(1,bottom/r,1,n)),c,x,y,z);m.scale.set(r,h,r);return m
 }
 function ring(p,c,x,y,z,r,thickness){
  return mesh(p,geo('r'+r+':'+thickness,()=>new T.TorusGeometry(r,thickness,8,32)),c,x,y,z)
 }
 function rod(p,c,a,b,r){
  let from=new T.Vector3(...a),to=new T.Vector3(...b),v=to.clone().sub(from),m=cyl(p,c,...from.clone().lerp(to,.5).toArray(),r,v.length(),r,10);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
 }
 function art(w,h,paint,transparent=false){
  let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;let ctx=canvas.getContext('2d');paint(ctx,w,h);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;maps.add(texture);
  let m=new T.MeshBasicMaterial({map:texture,transparent,depthWrite:!transparent});mats.set(texture,m);return m
 }
 function plane(p,material,x,y,z,w,h){let m=mesh(p,geo('p',()=>new T.PlaneGeometry()),material,x,y,z);m.scale.set(w,h,1);return m}
 const soft=art(128,128,c=>{let a=c.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'rgba(66,35,48,.38)');a.addColorStop(.55,'rgba(66,35,48,.21)');a.addColorStop(1,'rgba(66,35,48,0)');c.fillStyle=a;c.fillRect(0,0,128,128)},true);
 function shadow(p,x,z,w,d,y=.009){let m=plane(p,soft,x,y,z,w,d);m.rotation.x=-Math.PI/2;return m}
 function text(c,s,x,y,size,color,font='Trebuchet MS'){
  c.font='bold '+size+'px "'+font+'", sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)
 }
 function circle(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function star(c,x,y,r,col){c.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5;let R=i%2?r*.49:r;c.lineTo(x+Math.sin(a)*R,y-Math.cos(a)*R)}c.closePath();c.fillStyle=col;c.fill()}
 function label(p,s,x,y,z,w,h,bg,fg){
  let H=160,W=Math.ceil(w/h*H);
  return plane(p,art(W,H,c=>{c.fillStyle=bg;c.fillRect(0,0,W,H);text(c,s,W/2,83,Math.min(112,W/(.68*s.length)),fg)}),x,y,z,w,h)
 }
 // Bake rigid parts together, leaving joints, decals and transparent contact shadows separate.
 function bake(g){
  g.updateWorldMatrix(true,true);const inv=g.matrixWorld.clone().invert(),parts=[],remove=[];
  g.traverse(m=>{if(!m.isMesh||!m.material.isMeshLambertMaterial||m.material.vertexColors)return;
   let part=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
   part.applyMatrix4(inv.clone().multiply(m.matrixWorld));
   const n=part.attributes.position.count,colors=new Float32Array(n*3);
   for(let i=0;i<n;i++)m.material.color.toArray(colors,i*3);
   part.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(part);remove.push(m);
  });
  if(!parts.length)return;
  const combined=T.mergeGeometries(parts);if(!combined)return;
  remove.forEach(m=>m.removeFromParent());parts.forEach(x=>x.dispose());batches.push(combined);
  mesh(g,combined,solid,0,0,0)
 }
 const solid=new T.MeshLambertMaterial({vertexColors:true});
 // Daylight in world space, with the bars of the window frames, softer near the aisle.
 // This keeps the light stable as the camera looks around, with no shadow-map pass.
 solid.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vRoom;\n'+shader.vertexShader.replace('#include <project_vertex>',
    'vRoom = (modelMatrix * vec4(transformed,1.0)).xyz;\n#include <project_vertex>');
  shader.fragmentShader='varying vec3 vRoom;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float hall=step(-.1,vRoom.z);
   float fromWindow=vRoom.x+mix(4.8,3.2,hall);
   float pane=vRoom.z-fromWindow*.47;
   float frame=abs(fract((pane+mix(8.751,-3.363,hall))/mix(1.466,1.069,hall))-.5);
   float shaft=(1.-smoothstep(.38,.50,frame))*smoothstep(mix(-8.95,3.13,hall),mix(-8.61,3.55,hall),pane)
      *(1.-smoothstep(mix(-1.65,7.5,hall),mix(-1.23,7.83,hall),pane));
   float light=shaft*(1.-smoothstep(2.8,5.8,fromWindow))*(1.-smoothstep(2.6,3.4,vRoom.y+fromWindow*.52));
   float edge=min(3.66-vRoom.y,min(mix(4.8,3.2,hall)-abs(vRoom.x),mix(vRoom.z+9.6,abs(vRoom.z),hall)));
   float ao=mix(.69,1.,smoothstep(.0,.63,edge));
   float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   outgoingLight=outgoingLight*ao*mix(vec3(.9,.915,1.02),vec3(1.45,1.28,1.04),light);
   outgoingLight+=vec3(.10,.064,.039)*rim*(1.-smoothstep(1.,8.,fromWindow));
   #include <opaque_fragment>`);
 };

 function plant(p,x,y,z,s=1){
  const g=group(p,x,y,z);g.scale.setScalar(s);shadow(g,0,0,.95,.78);
  cyl(g,'#d47750',0,.22,0,.24,.43,.18);cyl(g,'#ef9260',0,.405,0,.261,.09);cyl(g,'#593829',0,.458,0,.219,.02);
  for(let j=0;j<11;j++){let a=j*2.4,h=.68+.19*Math.cos(j*1.77),v=group(g,0,.44,0,a);
   let f=group(v,0,0,0);f.rotation.z=-.39-.46*Math.cos(j*1.9);ball(f,['#238267','#559947','#85b554','#337e46'][j%4],0,h*.47,0,.098,h*.57,.052,9)
  }
 }
 function book(p,x,y,z,color,s=1){
  let g=group(p,x,y,z);g.scale.setScalar(s);box(g,color,0,.024,0,.305,.049,.22,.009);
  box(g,paper,.012,.024,.002,.289,.032,.22);box(g,cream,.04,.05,0,.145,.002,.055);return g
 }
 function flags(p,x,y,z,w,n){
  for(let j=0;j<n;j++){
   const a=(j/n-.5)*w,b=((j+1)/n-.5)*w,dy=t=>.99*(t/w)**2-.18,mid=(a+b)/2;
   rod(p,'#946044',[x+a,y+dy(a),z],[x+b,y+dy(b),z],.009);
   let g=group(p,x+mid,y+dy(mid),z);
   g.rotation.z=Math.atan((dy(b)-dy(a))/(b-a));
   const r=w/n*.43,tri=new T.BufferGeometry();
   tri.setAttribute('position',new T.Float32BufferAttribute([-r,0,0,0,-r*1.61,0,r,0,0],3));tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,.5,1,1,0],2));tri.computeVertexNormals();
   geos.set('flag'+geos.size,tri);mesh(g,tri,[coral,gold,'#38a89d','#729dc8','#fb996a'][j%5],0,0,0)
  }
 }
 function poster(p,x,y,z,i,w=.65){
  const m=art(220,278,c=>{
   c.fillStyle=[paper,'#e0f2f8','#fff2de','#fee3d7'][i%4];c.fillRect(0,0,220,278);
   if(i%4===0){for(let j=0;j<5;j++){c.strokeStyle=[coral,gold,'#4ea876','#639dc4',paper][j];c.lineWidth=16;c.beginPath();c.arc(110,176,84-j*16,Math.PI,2*Math.PI);c.stroke()}text(c,'BE KIND',110,222,31,ink)}
   if(i%4===1){circle(c,161,63,34,gold);for(let j=0;j<3;j++){c.fillStyle=[teal,'#5dab74','#86bd68'][j];c.beginPath();c.moveTo(j*87-74,197);c.lineTo(j*87+31,67+j*32);c.lineTo(j*87+138,197);c.fill()}text(c,'EXPLORE',110,232,32,ink)}
   if(i%4===2){star(c,110,112,91,gold);circle(c,95,110,6,ink);circle(c,125,110,6,ink);c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.arc(110,117,10,0,Math.PI);c.stroke();text(c,'SHINE',110,230,34,ink)}
   if(i%4===3){for(let j=0;j<6;j++)circle(c,110+Math.sin(j*Math.PI/3)*44,110+Math.cos(j*Math.PI/3)*44,32,'#e97262');circle(c,110,110,31,gold);text(c,'GROW',110,228,34,ink)}
  });
  plane(p,m,x,y,z,w,w*1.26).rotation.z=(i%3-1)*.074;
  box(p,'#f2cb84',x,y+w*.61,z+.007,w*.27,.061,.01).rotation.z=.12
 }
 function windowWall(p,x,z,w,n){
  const g=group(p,x,0,z,Math.PI/2);
  let sky=art(1280,620,c=>{c.scale(2,2);
   const fill=c.createLinearGradient(0,0,0,310);fill.addColorStop(0,'#8ad9fb');fill.addColorStop(.8,'#fffdcc');c.fillStyle=fill;c.fillRect(0,0,640,310);
   for(let j=0;j<8;j++)circle(c,37+j*119,74+Math.sin(j*12)*33,38,'#fffef1');
   for(let j=0;j<17;j++){const xx=22+j*40,yy=174+Math.cos(j*4.5)*48;
    c.fillStyle='#82533a';c.fillRect(xx,yy,11,210);circle(c,xx,yy,57,['#89ba54','#569d65','#89bf71'][j%3]);circle(c,xx+13,yy-16,41,'#acd372');circle(c,xx+22,yy-31,21,'#c0df79')}
   c.fillStyle='#92c766';c.fillRect(0,245,640,65);
   // Playground towers, winding slide, swing set and a white fence.
   for(let x=0;x<640;x+=17){c.fillStyle='#fff2c7';c.fillRect(x,222,6,42)}
   c.fillRect(0,231,640,6);c.fillRect(0,251,640,6);
   const line=(stroke,width,...pts)=>{c.beginPath();c.lineCap='round';c.strokeStyle=stroke;c.lineWidth=width;for(let [u,v] of pts)c.lineTo(u,v);c.stroke()};
   for(const x of [64,317,567]){
    for(let i of [-1,1])line('#326870',8,[x+i*34,285],[x+i*34,154]);
    line('#d55b40',15,[x-45,156],[x,121],[x+45,156]);
    line('#f4ba42',21,[x-31,211],[x+31,211]);
    line('#ea7050',15,[x,219],[x-44,267],[x-69,270]);
    line('#ffb854',6,[x,214],[x-44,262],[x-69,265])
   }
   for(let x of [165,417]){
    for(let i of [0,72])line('#297b83',6,[x+i-15,279],[x+i,195],[x+i+15,279]);
    line('#da7348',9,[x,193],[x+72,193]);
    line('#6e564a',3,[x+22,198],[x+22,252],[x+49,252],[x+49,198]);line('#f2aa30',8,[x+19,252],[x+53,252])
   }
  });
  plane(g,sky,0,2.01,.015,w,2.18);
  for(let j=0;j<=n;j++)box(g,cream,-w/2+j*w/n,2.01,.079,.105,2.32,.15);
  for(let y of [.91,2.6,3.1])box(g,cream,0,y,.084,w+.13,.102,.16);
  box(g,wood,0,.879,.155,w+.18,.095,.36,.022);
  for(let j=0;j<n;j++){
   const f=group(g,-w/2+(j+.5)*w/n,.012,0);
   if(j===0||j===n-1)plant(f,0,.92,.17,.39)
  }
 }
 const hemi=new T.HemisphereLight(0xfff7ed,0xffd2c6,1.96);scene.add(hemi);
 const sun=new T.DirectionalLight(0xfff2d1,2.22);sun.position.set(-6,5,3);scene.add(sun);
 const fill=new T.DirectionalLight(0xb9e2ff,.99);fill.position.set(4,2,-6);scene.add(fill);
 const pitch=Math.PI/2;
 function floor(p,w,d,x,z,s=1){
  // Staggered maple boards with a narrow bevel. Grain is seeded for stable playback.
  const colors=['#edbe89','#edbd87','#f3c992','#f4ce9a','#e9b581','#ebbd8d'];
  for(let j=0;j<2*d;j++){
   const side=w*s/2,start=-side+(j%3)*.8;
   for(let i=-1;i<w/3;i++){
    let a=Math.max(-side,start+i*2.4),b=Math.min(side,start+(i+1)*2.4);
    if(b<=a+.001)continue;
    box(p,colors[(i*23+j*17+24)%6],x+(a+b)/2,-.03,z+(j-d+.5)*s/2,b-a-.006,.06,s/2-.006)
   }
  }
  box(p,'#b38566',x,-.063,z,w*s,.06,d*s)
 }
 function wall(p,x,z,width,angle){
  const g=group(p,x,0,z,angle);
  box(g,'#fff1cf',0,1.85,-.095,width,3.7,.19);
  box(g,'#83caba',0,.57,.01,width,1.14,.022);
  box(g,'#457f79',0,.072,.03,width,.144,.067);
  box(g,'#398d82',0,1.13,.035,width,.087,.071);
  box(g,paper,0,3.51,.02,width,.15,.06);
  for(let x=-width/2+.18;x<width/2;x+=.292)box(g,'#73b9ad',x,.64,.023,.012,.92,.01);
  return g
 }
 floor(hall,8,13,0,5.2,.8);
 wall(hall,2,0,2.4,0);wall(hall,-2,0,2.4,0);wall(hall,-3.2,5.2,10.4,pitch);wall(hall,3.2,5.2,10.4,-pitch);
 box(hall,cream,0,3.7,5.2,6.4,.12,10.4);
 box(hall,cream,0,3.1,-.08,1.61,1.2,.16);
 const lamp=new T.MeshBasicMaterial({color:'#fffef4'});mats.set('lamp',lamp);
 for(let i=0;i<4;i++){
  box(hall,'#d2cbb4',0,3.604,1.7+2.42*i,1.94,.08,.65,.035);
  box(hall,lamp,0,3.55,1.7+2.42*i,1.84,.04,.56)
 }
 // A framed doorway with a working left hinge and a real opening into the classroom.
 for(let s of [-1,1]){box(hall,'#16625c',s*.85,1.28,.016,.16,2.56,.28,.028);box(hall,'#f5bb58',s*.98,1.275,.03,.085,2.55,.19)}
 box(hall,'#17655c',0,2.54,.02,1.88,.15,.28,.025);
 box(hall,'#206464',0,2.892,.083,1.94,.5,.13,.063);
 label(hall,'ROOM  12',0,2.89,.153,1.66,.393,'#206464',cream);
 const hinge=group(scene,-.77,0,0),door=group(hinge,.77,0,0);
 box(door,'#239581',0,1.245,0,1.535,2.49,.116,.034);
 box(door,'#1b756a',0,1.75,.064,.88,1,.06,.045);
 box(door,'#9ad8de',0,1.75,.101,.749,.863,.016);
 box(door,'#d8f4ec',-.12,1.82,.116,.065,.665,.01).rotation.z=-.54;
 box(door,'#f6b83c',.593,.977,.106,.113,.36,.102,.046);rod(door,gold,[.593,1,.175],[.375,1,.175],.04);
 box(door,'#1d776f',0,.232,.061,1.29,.286,.026);
 label(door,'Welcome!',0,1.049,.091,.888,.241,paper,'#115f57').rotation.z=.066;
 bake(door);
 const lockers=(side,start,n)=>{
  const g=group(hall,side*3.13,0,start,-side*pitch),space=.625;
  for(let j=0;j<n;j++){
   let x=side*j*space;
   box(g,'#326674',x,1.07,.235,.624,2.14,.5);
   const col=['#328fa0','#45a9b0','#6fc5be','#4389a1','#54acb4'][j%5];
   box(g,col,x,1.096,.511,.607,2.03,.071,.029);
   for(let h of [.238,1.767])for(let k=0;k<4;k++)box(g,'#24576a',x,h+.047*k,.551,.28,.023,.014);
   box(g,ink,x+.195,1.048,.556,.112,.268,.025,.012);
   box(g,'#e5ece1',x+.193,1.068,.586,.036,.177,.064,.012);
   box(g,cream,x,1.53,.552,.198,.091,.012);
   if(j<4)label(g,String(j+11+side*3),x,1.533,.561,.17,.075,cream,ink);
   if(j===1||j===4||j===7)poster(g,x,1.29,.564,j,.255);
   shadow(g,x,.5,.98,.6)
  }
 };
 lockers(1,1.19,14);lockers(-1,1.33,3);
 windowWall(hall,-3.19,5.501,4.276,4);windowWall(hall,-3.19,9,2.36,2);
 plant(hall,-1.35,0,.45);plant(hall,2.56,0,.48,.9);
 for(let i=0;i<2;i++)poster(hall,-2.536+.834*i,1.83,.062,i,.73);
 box(hall,wood,1.997,1.803,.08,1.63,1.21,.08,.03);box(hall,'#e8a961',1.997,1.803,.134,1.51,1.09,.035);
 poster(hall,1.674,1.85,.174,2,.586);poster(hall,2.328,1.716,.174,3,.59);
 flags(hall,0,3.54,.495,6.3,15);
 for(let j=0;j<3;j++){const g=group(hall,0,.016,2.28+j*.935);for(let i of [-1,1])box(g,'#4da498',i*.111,0,0,.312,.007,.106,.003).rotation.y=-i*.55}
 // A row of cubbies, each with its own canvas bag and enamel badge.
 function satchel(p,x,y,z,col,angle){
  const g=group(p,x,y,z,angle);
  ring(g,ink,0,.26,-.035,.072,.016);
  box(g,col,0,.025,0,.345,.43,.214,.078);
  box(g,col,0,-.061,.108,.307,.21,.101,.048);
  box(g,paper,0,-.007,.163,.263,.012,.01);
  ball(g,cream,.065,.136,.101,.052,.052,.013);
  ball(g,gold,.065,.136,.114,.032,.032,.008);
  for(let i of [-1,1])box(g,ink,i*.14,.074,-.095,.044,.25,.096,.02)
 }
 for(let i of [2,5,8,10]){
  const z=1.19+i*.625;rod(hall,ink,[2.54,1.13,z],[2.34,1.16,z],.018);
  satchel(hall,2.36,.837,z,[coral,teal,gold,'#977ccb'][i%4],-pitch+.17)
 }
 for(let j=0;j<3;j++){
  book(hall,2.15,j*.052,1.36,[teal,gold,coral][j]).rotation.y=.22*j
 }
 // A paper garden above the lockers.
 const mural=group(hall,3.15,0,5.55,-pitch);
 for(let j=0;j<14;j++){
  let x=-4.23+j*.635,y=2.56+.18*Math.sin(j*2.5),r=.095+.033*Math.cos(j);
  rod(mural,'#398766',[x,2.12,.025],[x,y,.025],.014);
  ball(mural,'#72ae73',x+.06,2.29,.029,.096,.043,.02).rotation.z=.5;
  for(let k=0;k<5;k++)ball(mural,[coral,'#ef9b85',gold,'#97abde'][j%4],x+r*Math.sin(k*1.257),y+r*Math.cos(k*1.257),.042,r*.83,r*.83,.025,8);
  ball(mural,paper,x,y,.067,r*.8,r*.8,.023)
 }
 bake(hall);
 // Room 12 looks onto the playground. An open aisle leads to the round rug.
 floor(room,12,12,0,-4.8,.8);wall(room,0,-9.6,9.6,0);wall(room,-4.8,-4.8,9.6,pitch);wall(room,4.8,-4.8,9.6,-pitch);
 wall(room,2.82,-.21,4,Math.PI);wall(room,-2.82,-.21,4,Math.PI);
 windowWall(room,-4.795,-5.086,7.33,5);
 box(room,'#fff4d5',0,3.68,-4.8,9.7,.1,9.6);
 for(let i of [-2.6,0,2.6])for(let k of [-3,-6,-8.6]){
  box(room,'#d3cdbb',i,3.572,k,1.71,.072,.433);box(room,lamp,i,3.525,k,1.61,.024,.375)
 }
 const blackboard=art(1000,366,(c,w,h)=>{
  c.fillStyle='#195952';c.fillRect(0,0,w,h);text(c,'Welcome to Room 12',500,147,84,'#fff6cf','Georgia');
  text(c,'Draw    ·    Play    ·    Explore',500,262,43,'#d4f2c6');
  for(let i=0;i<8;i++)star(c,68+i*124,48+Math.sin(i*3.1)*8,18,i%2?'#f2ca63':'#ff9974')
 });
 box(room,wood,0,1.92,-9.477,4.59,1.8,.17,.04);plane(room,blackboard,0,1.92,-9.378,4.45,1.66);
 box(room,'#ba7944',0,1.052,-9.301,4.67,.073,.309);
 box(room,cream,.87,1.12,-9.228,.174,.048,.06);
 flags(room,0,3.45,-9.12,9.32,19);
 const clock=art(300,300,c=>{circle(c,150,150,149,coral);circle(c,150,150,131,cream);for(let i=1;i<=12;i++)text(c,i,150+104*Math.sin(i*Math.PI/6),150-104*Math.cos(i*Math.PI/6),32,ink);
 c.beginPath();c.moveTo(111,174);c.lineTo(150,150);c.lineTo(150,62);c.strokeStyle=ink;c.lineWidth=10;c.lineCap='round';c.stroke()},true);
 plane(room,clock,-3.35,2.66,-9.44,.893,.893);
 poster(room,3.015,2.066,-9.457,0,.92);poster(room,4.015,2.082,-9.457,1,.92);
 const artWall=group(room,4.69,0,-4.88,-pitch);
 box(artWall,'#c88c54',0,2.021,0,5.85,1.74,.116);
 box(artWall,'#f5c973',0,2.021,.059,5.65,1.57,.044);
 for(let i=0;i<6;i++)poster(artWall,-2.29+i*.91,2.02,.089,i,.755);
 function shelf(x,z,a){
  const g=group(room,x,0,z,a);shadow(g,0,.11,2.56,1);
  box(g,'#985737',0,.54,-.188,2,1.08,.057);
  for(let y of [.07,.542,1.018])box(g,wood,0,y,0,2.045,.077,.456,.022);
  for(let t of [-1,0,1])box(g,wood,t*.983,.54,0,.073,1.08,.45,.022);
  for(let row=0;row<2;row++)for(let i=0;i<16;i++){
   let x=-.867+.112*i+(i>7?.076:0),h=.252+.124*(.5+.5*Math.cos(i*4.4+row)),y=.108+row*.474;
   box(g,[teal,gold,coral,'#6993ba','#7768a3','#a7c957'][(i+row*3)%6],x,y+h/2,0,.096,h,.284);
   box(g,paper,x,y+.075,.144,.079,.018,.008)
  }
 }
 shelf(3.42,-9,0);shelf(-3.42,-9,0);shelf(4.38,-4.9,-pitch);shelf(4.38,-7.41,-pitch);
 plant(room,-4.027,1.068,-8.976,.687);plant(room,-4.19,0,-3.117);plant(room,4.17,0,-2.84);plant(room,4.3,1.07,-6.98,.713);
 function desk(x,z,rot,col){
  const g=group(room,x,0,z,rot);
  shadow(g,0,0,2.1,1.46);
  for(let i of [-1,1])for(let j of [-1,1])cyl(g,'#4f7982',.52*i,.373,j*.262,.038,.746);
  box(g,wood,0,.711,0,1.306,.107,.785,.033);box(g,'#ffcd87',0,.778,0,1.35,.079,.806,.028);
  book(g,-.252,.822,.126,col).rotation.y=.201;
  box(g,cream,.212,.826,-.022,.319,.008,.393).rotation.y=-.26;
  rod(g,'#eb862b',[.081,.837,.103],[.262,.837,.213],.014);
  cyl(g,col,-.441,.919,-.215,.089,.21,.078);
  for(let j=0;j<5;j++)rod(g,[coral,teal,gold,'#6892ce',ink][j],[-.44,.91,-.209],[-.44+.11*Math.sin(j*3),1.11+j*.019,-.18+.044*Math.cos(j*2)],.014);
  for(let s of [-1,1])for(let i of [-1,1])cyl(g,ink,.216*s,.234,.726+.193*i,.024,.47);
  box(g,col,0,.474,.726,.575,.085,.552,.042);
  box(g,col,0,.676,.967,.575,.489,.076,.034);
 }
 for(let j=0;j<3;j++){desk(-3.12,-2.161-2.39*j,.27,j%2?coral:teal);desk(3.081,-2.28-2.348*j,-.265,j%2?teal:gold)}
 desk(-1.356,-7.484,.07,'#3771a4');desk(1.13,-7.532,-.126,'#de6643');
 const rug=group(room,0,.017,-4.51);
 cyl(rug,'#e89c54',0,0,0,2.179,.023,2.179,72);
 cyl(rug,'#fff0ba',0,.015,0,2.085,.012,2.085,64);
 cyl(rug,'#66b8af',0,.027,0,2,.014,2,64);
 for(let i=0;i<24;i++)cyl(rug,i%2?'#f7d87e':'#d6ebc5',1.818*Math.sin(i*Math.PI/12),.037,1.818*Math.cos(i*Math.PI/12),.06,.01,.06,10);
 for(let i=0;i<3;i++)ring(rug,'#92d3bb',0,.033,0,.74+i*.348,.016).rotation.x=pitch;
 const basket=group(room,0,.047,-5.4);
 shadow(basket,0,0,1.065,.848);
 cyl(basket,'#e77540',0,.15,0,.358,.296,.282,32);
 cyl(basket,'#963f35',0,.303,0,.344,.009,.332,32);
 for(let y of [.076,.18,.313])ring(basket,y>.3?'#ffd37d':'#ffb443',0,y,0,.287+y*.24,.023).rotation.x=pitch;
 for(let j=0;j<16;j++){let a=j*Math.PI/8;rod(basket,'#f5935a',[.29*Math.sin(a),.025,.29*Math.cos(a)],[.358*Math.sin(a),.302,.358*Math.cos(a)],.008)}
 // Desk details, globes, a model solar system, and a little art station.
 for(let i of [-1,1]){
  satchel(room,3.08*i,.56,-3.39,i<0?gold:teal,-.24*i);
  for(let j=0;j<4;j++)book(room,3.17*i,1.062+j*.043,-8.993,[teal,coral,gold,ink][j],.86).rotation.y=.18*j
 }
 const globe=group(room,-2.72,1.06,-8.93);
 cyl(globe,ink,0,.043,0,.154,.082);cyl(globe,wood,0,.122,0,.036,.137);
 ring(globe,gold,0,.44,0,.301,.018).rotation.z=.26;
 ball(globe,'#5cb2d1',0,.44,0,.267,.267,.267,24);
 for(let i=0;i<19;i++){
  const a=group(globe,0,.44,0,i*2.43);a.rotation.x=.87*Math.sin(i*2.34);
  ball(a,'#88bf67',0,0,.229,.105,.088,.046,9)
 }
 for(let j=0;j<4;j++){
  const g=group(room,4.37,1.056,-5.63+j*.418);
  cyl(g,[gold,coral,'#7c91cf',teal][j],.0,.11,0,.148,.22,.119);
  for(let i=0;i<6;i++)rod(g,[gold,ink,wood,coral,teal,cream][i],[0,.12,0],[.096*Math.sin(i),.353+.05*Math.sin(i*7),.105*Math.cos(i)],.016)
 }
 for(let j=0;j<7;j++){
  const g=group(room,-3.67+j*1.18,3.62,-6.7+.4*Math.sin(j*2));
  const h=.43+.26*Math.cos(j*2.35),r=.095+.045*Math.sin(j*3.6);
  cyl(g,ink,0,-h/2,0,.004,h,.004,5);
  ball(g,[coral,gold,'#699ac4','#96b46d'][j%4],0,-h,0,r,r,r,16);
  if(j%3===1)ring(g,cream,0,-h,0,r*1.54,.014).rotation.x=1.26
 }
 bake(room);
 // A hand-folded crane and brass bell swing from a string with a damped response.
 const crane=group(room,-3.43,3.58,-4.37);
 cyl(crane,ink,0,-.57,0,.005,1.14);
 ball(crane,gold,0,-1.09,0,.043);
 const bird=group(crane,0,-1.17,0,.4);
 ball(bird,coral,0,0,0,.139,.071,.063);
 for(let j of [-1,1])ball(bird,paper,-.04,.074,j*.117,.112,.032,.176).rotation.x=-j*.59;
 rod(bird,coral,[.08,0,0],[.141,.148,0],.027);rod(bird,gold,[.14,.145,0],[.22,.117,0],.018);
 bake(crane);
 const windmills=[];
 for(let [parent,x,y,z] of [[hall,-2.94,1.43,4.72],[room,-4.52,1.48,-4.72],[room,-4.53,1.4,-6.44]]){
  const stick=group(parent,x,y,z,.99);cyl(stick,wood,0,-.235,0,.014,.547);
  bake(stick);
  const wheel=group(stick,0,0,.033);windmills.push(wheel);
  for(let i=0;i<6;i++){
   const vane=group(wheel);vane.rotation.z=i*Math.PI/3;
   ball(vane,[coral,gold,teal][i%3],0,.135,0,.064,.115,.022).rotation.y=.45
  }
  ball(wheel,paper,0,0,.027,.045);bake(wheel)
 }

 // A few motes in the light near the sill. One shared material for the whole scene.
 const glow=art(48,48,c=>{
  const f=c.createRadialGradient(24,24,0,24,24,24);
  f.addColorStop(0,'rgba(255,255,229,.88)');f.addColorStop(.28,'rgba(255,248,195,.62)');f.addColorStop(1,'rgba(255,241,194,0)');
  c.fillStyle=f;c.fillRect(0,0,48,48)
 },true);
 const flecks=[];
 for(let i=0;i<32;i++){
  const h=i<14,x=(h?-1.65:-3.46)+.89*Math.sin(i*2.342),y=1.49+1.192*Math.sin(i*1.893),z=(h?4.37:-4.85)+1.74*Math.cos(i*1.312);
  const sz=.018+.022*(.5+.5*Math.sin(i*3.2));
  const m=plane(h?hall:room,glow,x,y,z,sz,sz);
  m.userData={x,y};m.rotation.y=h?.15:.65;flecks.push(m)
 }
 // Rigged storybook characters. Each head turns, lids blink, and limbs pivot at the shoulder and hip.
 function person(parent,x,z,yaw,skin,hair,shirt,pants,style,scale=1,player=false){
  const g=group(parent,x,player?0:.048,z,yaw);g.scale.setScalar(scale);
  const shade=shadow(g,0,0,.96,.704,.015),body=group(g,0,.477,0),head=group(body,0,.671,.005);
  const eyes=[],arms=[],legs=[],brows=[],shins=[],elbows=[],soles=[];
  const dark='#302438',sole='#fff1d8';
  cyl(body,shirt,0,.235,0,.18,.422,.214,20);
  ball(body,shirt,0,.408,0,.192,.088,.178);
  ball(body,pants,0,.016,0,.204,.108,.158);
  cyl(body,skin,0,.48,0,.084,.174);
  ring(body,cream,0,.467,0,.105,.013).rotation.x=pitch;
  if(style===4){for(let y of [.107,.163])ring(body,'#ffda88',0,y,0,.212-y*.072,.016).rotation.x=pitch}
  // Clothes read as different silhouettes even across the room.
  if(style===5){
   cyl(body,'#284d67',0,-.018,0,.218,.172,.249,28);ring(body,'#334c5f',0,.061,0,.216,.011).rotation.x=pitch;
   for(let j of [-1,1])ball(body,'#ffeacd',.05*j,.422,.169,.054,.042,.013).rotation.z=.65*j;
   for(let j=0;j<3;j++)ball(body,'#ffc462',0,.342-.074*j,.178+.007*j,.013)
  }
  if(style===1){
   cyl(body,'#285a75',0,.088,0,.205,.214,.219,28);box(body,'#285a75',0,.185,.148,.288,.19,.145,.028);
   for(let j of [-1,1]){
    rod(body,'#285a75',[.122*j,.256,.171],[.121*j,.455,.11],.031);
    ball(body,'#ffcd54',.119*j,.26,.207,.023)
   }
   box(body,'#397490',0,.143,.223,.158,.109,.017,.005);
   ball(body,gold,0,.144,.233,.03,.03,.007)
  }
  if(style===5){const tag=group(body,.104,.31,.158,.52);box(tag,paper,0,0,0,.112,.066,.02,.008);box(tag,teal,0,0,.011,.073,.012,.006)}
  else if(!player&&style!==1){ball(body,paper,-.039,.29,.197,.051,.046,.011);ball(body,paper,.021,.298,.192,.039,.037,.01)}
  for(let side of [-1,1]){
   let l=group(g,.105*side,.493,0);legs.push(l);
   // Knee and ankle pivots let the sole stay level through the support phase.
   const lower=group(l,0,-.209,0),foot=group(lower,0,-.181,0);
   shins.push(lower);soles.push(foot);
   cyl(l,pants,0,-.1,0,.091,.202,.096);
   ball(l,pants,0,-.199,0,.092,.086,.092);
   cyl(lower,pants,0,-.079,0,.094,.167,.077);
   cyl(lower,cream,0,-.154,0,.08,.036);
   box(foot,sole,0,-.069,.052,.182,.072,.29,.033);
   box(foot,style%2?coral:teal,0,-.023,.046,.184,.108,.281,.049);
   for(let k=0;k<2;k++)box(foot,cream,0,.028,.051+.046*k,.103,.012,.018,.005);
   let a=group(body,.183*side,.385,0);arms.push(a);
   const fore=group(a,0,-.191,0);elbows.push(fore);
   ball(a,shirt,0,-.044,0,.085,.126,.093);
   cyl(a,style===5?shirt:skin,0,-.138,0,.062,.124,.056,12);
   ball(fore,style===5?shirt:skin,0,0,0,.058);
   cyl(fore,style===5?shirt:skin,0,-.065,0,.057,.135,.05,12);
   if(style===5||style===1)cyl(fore,style===1?gold:cream,0,-.111,0,.057,.037);
   ball(fore,skin,0,-.163,.012,.066,.081,.068);
   ball(fore,skin,-.044*side,-.142,.053,.034,.046,.034);
   bake(foot);bake(lower);bake(l);bake(fore);bake(a)
  }
  ball(head,skin,0,.06,0,.29,.299,.272,32);
  ball(head,skin,0,.005,.258,.022,.017,.017);
  for(let s of [-1,1]){
   ball(head,skin,.273*s,.046,.006,.064,.075,.049);
   const cheek=ball(head,style===1?'#cf705e':style===5?'#d77a63':'#ef967c',.15*s,-.017,.221,.047,.022,.009);cheek.rotation.y=s*.576;
   let e=group(head,.109*s,.046,.254,s*.375);eyes.push(e);
   ball(e,'#392837',0,0,0,.031,.037,.013,18);
   ball(e,'#fff7df',-.009,.012,.012,.009,.009,.004);
   const brow=group(head,.109*s,.129,.245,s*.408);brows.push(brow);
   for(let j=-2;j<2;j++){
    const arc=k=>[k*.016,.005-.002*k*k,0];
    rod(brow,hair,arc(j),arc(j+1),.007)
   }
   if(style===1||style===3){
    for(let j of [-1,0,1])ball(head,style===1?'#eb9965':'#b46246',s*(.151+j*.018),-.014-.005*(j%2),.232-j*.011,.005)
   }
   bake(brow);
   if(style===2||style===5){let r=ring(head,style===5?'#542f39':'#364869',.109*s,.05,.277,.076,.008);r.rotation.y=.32*s;rod(head,'#433950',[s*.177,.056,.253],[s*.304,.075,.06],.008)}
   bake(e)
  }
  if(style===2||style===5)rod(head,dark,[-.035,.06,.3],[.035,.06,.3],.008);
  for(let i=-3;i<3;i++){let pt=t=>[.017*t,-.066+.00265*t*t,.25+.00035*t*t];rod(head,'#572f33',pt(i),pt(i+1),.0075)}
  ball(head,hair,0,.218,-.041,.307,.213,.299,20);
  ball(head,hair,0,.112,-.125,.301,.289,.224,20);
  if(style===0||style===1){
   for(let i=0;i<13;i++){const t=i*.4833;ball(head,hair,Math.sin(t)*.243,.261+.027*Math.sin(t*3),Math.cos(t)*.237-.015,.106,.113,.105)}
   if(style===1){for(let s of [-1,1]){
    ball(head,gold,.245*s,.33,-.067,.119,.106,.128);
    ball(head,hair,.284*s,.389,-.093,.156,.15,.16);
    for(let j=0;j<6;j++)ball(head,hair,.284*s+.093*Math.sin(j*1.047),.389+.093*Math.cos(j*1.047),-.047,.078,.079,.09)
   }
   const pin=group(head,.233,.238,.196,.72);
   for(let i=0;i<5;i++)ball(pin,cream,.04*Math.sin(i*1.257),.04*Math.cos(i*1.257),0,.028);
   ball(pin,gold,0,0,.017,.027)
   }
  }else{
   for(let s of [-1,1])ball(head,hair,s*.251,.172,.093,.055,.128,.09);
   ball(head,hair,.074,.287,.176,.199,.094,.123).rotation.z=-.333;
   ball(head,hair,-.147,.255,.151,.106,.086,.124).rotation.z=.53;
   if(style===3||style===5){ball(head,hair,0,-.026,-.174,.308,.331,.163);ball(head,hair,.044,.421,-.143,.164,.144,.146)}
   if(style===4){ball(head,teal,0,.336,-.012,.317,.149,.305);ball(head,teal,0,.309,.23,.282,.031,.182);ball(head,gold,0,.479,0,.044)}
  }
  if(style===3){
   ball(head,'#df7189',-.197,.223,.228,.066,.027,.018).rotation.z=.46;
   ball(head,gold,-.206,.196,.228,.052,.018,.016).rotation.z=.46
  }
  if(style===5){
   for(let j of [-1,1])ball(head,gold,j*.302,-.012,.046,.021)
  }
  if(player){
   box(body,'#c37529',0,.274,-.228,.417,.525,.221,.09);
   box(body,'#ffbb35',0,.284,-.256,.4,.491,.232,.094);
   box(body,'#f6922a',0,.182,-.376,.352,.2,.063,.029);box(body,'#ffe5a1',0,.238,-.413,.314,.018,.01);
   ball(body,'#fff3c3',-.083,.401,-.366,.057,.057,.015);ball(body,coral,-.083,.401,-.38,.032,.031,.01);
   for(let s of [-1,1]){box(body,wood,.162*s,.419,-.061,.063,.145,.325,.029);box(body,teal,.208*s,.234,-.22,.078,.157,.114,.032)}
   ring(body,wood,0,.526,-.238,.072,.017);
   box(body,cream,.09,.125,-.411,.085,.048,.011);
   box(body,ink,.09,.125,-.418,.048,.012,.005);
   for(let j of [-1,1])rod(body,teal,[j*.13,.381,-.36],[j*.13,.322,-.369],.011)
  }
  // Bake the fixed parts without absorbing any movable child joints.
  // A crescent smile rests on the curved face. No mechanical lip-sync.
  const mouth=group(head,0,-.054,.255);
  ball(mouth,'#682c38',0,-.009,0,.044,.022,.008);
  ball(mouth,'#e57c79',0,-.02,.006,.026,.008,.004);bake(mouth);
  const moving=[...eyes,...brows,mouth];moving.forEach(m=>head.remove(m));bake(head);moving.forEach(m=>head.add(m));
  body.remove(head,...arms);bake(body);body.add(head,...arms);
  if(!player){
   head.scale.setScalar(style===5?.91:1.055);
   shadow(g,.18,-.06,1.38,.608,.014);
   for(let j of [-1,1])shadow(g,j*.108,.058,.414,.483,.018)
  }
  let rig={g,body,head,mouth,arms,legs,eyes,shade,style,player,brows,shins,soles,elbows};cast.push(rig);return rig
 }
 const hero=person(scene,-.4,5.14,Math.PI,'#bc7748','#452d2c','#35989b','#30547b',0,1,true);
 const jay=person(room,-1.19,-4.16,1.02,'#ae623d','#39252a','#ef7440','#414779',1,.978);
 const mira=person(room,1.036,-4.83,-.94,'#d88d57','#3c2732','#9871c3','#2d5c71',3,1.02);
 const leo=person(room,.685,-6.205,-.94,'#f0b885','#ac5830','#2a8b98','#67476e',2,.965);
 const sam=person(room,-1.02,-5.96,.97,'#d48f5a','#42302c','#fdad25','#345676',4,.923);
 const teacher=person(scene,2.275,-5.561,-.73,'#b87550','#473139','#268674','#333e59',5,1.221);
 const toy=group(scene,0,0,0),toyShade=shadow(scene,0,0,.47,.42,.065);
 ball(toy,'#ff693e',0,0,0,.123,.123,.123,20);
 for(let a of [0,pitch])ring(toy,'#ffe087',0,0,0,.122,.009).rotation.y=a;bake(toy);
 const target=new T.Vector3();
 const views={
  start:[0,1.655,8.68,0,1.05,0,48],
  door:[0,1.62,4.45,.15,1.326,0,53],
  lockers:[.478,1.486,4.066,1.63,1.41,1.027,61],
  welcome:[0,1.421,3.54,.523,1.29,.49,56],
  room:[0,1.32,-1.02,0,1.11,-5.4,56],
  jay:[-.04,1.29,-2.22,-.91,1.171,-4.144,40],
  teacher:[2.23,1.42,-3.45,2.59,1.36,-5.606,46],
  game:[0,1.232,-2.006,0,.715,-5.208,59],
  window:[-2.43,1.315,-3.09,-3.84,1.2,-4.44,58],
  end:[-.035,1.448,-2.014,0,1.067,-5.236,60]
 };
 const pose={hx:-.4,hz:5.14,angle:Math.PI,walk:0,phase:0,door:0,adult:0,first:false,noisy:0,still:false,wave:false,view:'start',ball:[.87,1,-4.35]};
 function frame(t,aspect,v=views[pose.view],pan=0,tilt=0){
  const q=pose,enter=q.first;
  cam.aspect=aspect;cam.fov=v[6]+Math.min(16,Math.max(0,(1.43-aspect)*30));
  cam.position.set(...v.slice(0,3));target.set(...v.slice(3,6));cam.lookAt(target);cam.rotateY(-pan);cam.rotateX(tilt);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  hinge.rotation.y=q.door*1.55;hero.g.position.set(q.hx,0,q.hz);hero.g.rotation.y=q.angle;hero.g.visible=!enter;
  teacher.g.position.set(2.43-1.279*q.adult,.006,-5.561+6.237*q.adult);
  teacher.g.rotation.y=q.adult?-.484:q.view==='teacher'?-.21:-.73;
  crane.rotation.z=.085*Math.sin(1.91*t)+.016*Math.cos(2.74*t);
  crane.rotation.z+=.14*Math.sin(q.breeze||0);
  bird.rotation.y=.42+.58*Math.sin(1.072*t)+.43*Math.sin(q.breeze||0);
  flecks.forEach((m,i)=>{
   m.position.y=m.userData.y+.092*Math.sin(t*.63+i);
   m.position.x=m.userData.x+.173*Math.cos(t*.38+i*3);
   m.visible=!q.still&&!q.quiet;
  });
  windmills.forEach((m,i)=>m.rotation.z=i+t*.42+.44*Math.sin(t*.86+i)+(q.breeze||0));
  room.visible=enter||q.door>.02;hall.visible=cam.position.z>-.28;hinge.visible=hall.visible;
  toy.visible=toyShade.visible=enter&&!q.hideBall;
  toy.position.set(...q.ball);toy.rotation.set(-q.ball[2]*3.4,q.ball[0],q.ball[1]*2.4);
  toyShade.position.set(q.ball[0],.069,q.ball[2]);toyShade.scale.set(.45+q.ball[1]*.12,.38+q.ball[1]*.09,1);
  cast.forEach(({g,body,head,mouth,arms,legs,eyes,player,brows,shins,soles,elbows},i)=>{
   if(!g.visible||(!enter&&i>0))return;
   const a=i*2.19+t*(1.39+i*.063),swing=q.walk*Math.sin(q.phase),elapsed=q.elapsed??2;
   const focus=i===1&&q.wave||i===5&&(q.adult||q.view==='teacher');
   const beat=q.still?0:Math.sin(a);
   const turn=focus?Math.min(1,elapsed*2.7):0;
   const wave=focus&&!q.still?Math.max(0,Math.min(1,(elapsed-.12)*3,(2.1-elapsed)*2.3)):0;
   const ramp=wave*wave*(3-2*wave);
   const laugh=i===1&&!focus&&!q.still&&q.noisy>.2&&Math.sin(t*1.14-.7)>.63;
   const reacting=q.reaction||0;
   // Vary each child's attention with the conversation and the ball's arc.
   if(i>0&&i<5&&q.view==='game'){
    const desired=Math.atan2(q.ball[0]-g.position.x,q.ball[2]-g.position.z);
    const delta=desired-g.rotation.y;
    g.userData.look=schoolClamp(Math.atan2(Math.sin(delta),Math.cos(delta)),-.66,.66)
   }
   body.position.y=.477+(player?-swing*swing*.061:beat*.007+(laugh?.014*Math.sin(a*6):0));
   body.rotation.z=player?swing*.04:.012*beat+(i%2?.028:-.025);
   body.rotation.y=player?-.082*swing:.04*beat;
   body.rotation.x=player?q.walk*.09:focus?.045:.018;
   if(i===1)g.rotation.y=1.02-.38*turn;
   head.rotation.z=player?-.022*swing:.026*beat+(focus?-.087*turn:0);
   head.rotation.x=player?-.05:(i===5?.092:.036)+.023*Math.sin(1.61*a)
     +(laugh?.055*Math.cos(a*6)-.08:0)+(q.view==='game'&&i<5?q.track*.25:0);
   // Children follow one another and the ball. Only the speaker turns toward us.
   const gaze=[0,.36,-.51,-.25,.18,-.34];
   head.rotation.y=player?.043*swing:gaze[i]*(1-turn)+beat*(focus?.042:.104)+
    (i===1?-turn*.127:i===5?turn*.114:0);
   if(i>0&&i<5&&q.view==='game')head.rotation.y=g.userData.look;
   const blink=(t+i*1.31)%(3.64+.28*i);
   const open=q.still?1:Math.min(1,Math.abs(blink-.097)/.089);
   eyes.forEach(e=>e.scale.y=laugh?.18:.065+.935*open);
   brows.forEach(e=>e.position.y=.129+.01*ramp+.005*beat);
   mouth.visible=!q.still&&laugh||focus&&elapsed<1.65||reacting>.2&&i===1;
   mouth.scale.y=.92+.08*beat;
   for(let j=0;j<2;j++){
    const side=j?1:-1,step=side*swing,fold=q.walk*Math.max(0,-side*Math.cos(q.phase));
    if(player){
     // Two-link inverse kinematics. The support foot stays on the ground.
     const stride=step*.211,rise=.083*fold;
     const drop=.39-.061*step*step-rise;
     const knee=Math.acos(schoolClamp((stride*stride+drop*drop-.209**2-.181**2)/(2*.209*.181),-1,1));
     const hip=Math.atan2(stride,drop)-Math.atan2(.181*Math.sin(knee),.209+.181*Math.cos(knee));
     legs[j].position.y=.493-.061*step*step;
     legs[j].rotation.x=hip;shins[j].rotation.x=knee;soles[j].rotation.x=-hip-knee+.21*fold
    }
    arms[j].rotation.x=player?-step*.43+.08:.07+.066*Math.sin(a+j);
    arms[j].rotation.z=side*(player?.215:.227+.04*beat);
    elbows[j].rotation.x=player?-.23-.16*q.walk:-.28-.075*beat;
    elbows[j].rotation.z=0;
   }
   if(i===1||i===5){
    arms[1].rotation.z+=ramp*(1.48+.067*Math.sin(t*5.8));
    arms[1].rotation.x-=ramp*.32;
    elbows[1].rotation.z=ramp*(1.19+.28*Math.sin(t*8.4));
    if(i===5)elbows[0].rotation.x=-.85;
    if(i===1&&!focus&&q.view!=='game'){
     elbows[0].rotation.x=-.68+.24*beat-.5*reacting;
     head.rotation.y-=.31*(1-q.noisy)
    }
   }
   if(i===1&&reacting){
    elbows[1].rotation.x-=1.21*reacting;
    arms[1].rotation.z+=.58*reacting;
    head.rotation.z-=.132*reacting
   }
   if(i===1&&q.tossing){arms[1].rotation.z=.47;arms[1].rotation.x=-1.73*q.tossing}
   if(i===2&&q.view!=='game'){
    arms[0].rotation.x=-.68;arms[0].rotation.z=-.12;elbows[0].rotation.x=-1.15;
    arms[1].rotation.x=-.7;arms[1].rotation.z=.06;elbows[1].rotation.x=-1.02;
    elbows[0].rotation.z=.48;elbows[1].rotation.z=-.46
   }
   if(i===3){elbows[0].rotation.x=-1.04;arms[0].rotation.z=-.38+.09*beat}
   if(i===4){elbows[1].rotation.x=-.89;arms[1].rotation.z=.45+.17*beat}
  });
  if(q.view!=='game'&&toy.visible){
   toy.position.set(.686,.837+.009*Math.sin(t*1.43),-4.57);
   toyShade.position.set(.686,.066,-4.57)
  }

 }
 function project(x,y,z){let v=new T.Vector3(x,y,z).project(cam);return [(v.x+1)*.5,(1-v.y)*.5,v.z]}
 function dispose(){
  geos.forEach(m=>m.dispose());batches.forEach(m=>m.dispose());solid.dispose();mats.forEach(m=>m.dispose());maps.forEach(m=>m.dispose())
 }
 return {scene,cam,views,pose,frame,project,dispose};
}
