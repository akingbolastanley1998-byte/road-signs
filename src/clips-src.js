// Hazard perception practice: six clips, the tap scoring and the replay.
// Build: npm i three esbuild, then
//   npx esbuild clips-src.js --bundle --minify --format=esm --outfile=clips.js
import {T,World,Bag,tractor,deer,signal,lollipop,addDoor,car,van,bus,lorry,person,cyclist,horse,sky,keys,clamp,lerp,ease,PI,sin,WHITE,seeded} from './scene.js';

const blink=t=>t%.75<.42;
const PAINTS=['#9b1c22','#274f86','#c9cdd0','#2b2e33','#e8e8e4','#5d6b53','#7c2f4d','#3f7f8c'];
const limit=n=>x=>{x.fillStyle='#d4121a';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(64,64,46,0,7);x.fill();x.fillStyle='#111';x.font='800 56px Arial';x.textAlign='center';x.fillText(n,64,85)};
const triangle=x=>{x.fillStyle='#d4121a';x.beginPath();x.moveTo(64,6);x.lineTo(126,116);x.lineTo(2,116);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(64,34);x.lineTo(103,102);x.lineTo(25,102);x.fill();x.fillStyle='#111';x.fillRect(60,54,9,46)};
const parked=(w,list,lat)=>list.forEach(([s,k],i)=>w.still(k==='van'?van(i%2?'#eef0f1':'#2f6f55'):car(PAINTS[(i*5+(lat>0?2:0))%8],i%3?'hatch':'estate'),s,lat,lat>0?PI:0));

// fill one side with parked cars up to distance s; step is the usual space between them
function autopark(w,s,lat,step=6.6){const list=[];for(let x=w.road.s0+8;x<s-6;x+=step*(w.rnd()<.35?2.1:1)+w.rnd()*.6)list.push([x,w.rnd()<.16?'van':'']);parked(w,list,lat)}
const start=c=>c.from??-(c.pre||0);

export const CLIPS=[
{id:'ball',name:'Quiet street',sky:'day',dur:24,len:330,seed:5,lat:-1.35,
 speed:[[0,10.5],[14.7,10.5],[17,0],[21,0],[24,6]],
 hazards:[{a:13.1,b:16.1,label:'A ball, then a child',why:'The ball was your warning. A child may run after it, so you would slow down as soon as you saw the ball.'}],
 seen:'The woman on the pavement and the parked cars were hazards, but nothing about them made you slow down.',
 build(w){
  w.street({half:4.6,cuts:[[92,1,3.1]],centre:'dash'});w.row(-1,-5,330,{});w.row(1,-5,330,{});w.posts(1,34,20);w.trees(-1,30,1.6,1.9,5.5);
  const s=w.s(17)+5.6;parked(w,[[22],[28.5],[42,'van'],[60],[66.4],[88],[101],[107.5],[121],[133,'van'],[146],[152.5],[s-3.6,'van'],[s+3.9],[s+10.5],[s+24]],-3.65);parked(w,[[36],[43],[70],[118],[125],[s+9],[s+32]],3.65);
  w.still(car('#c9cdd0'),92,8.4,-PI/2);
  w.walk(person({top:'#7a4a86',hair:'#5d3a20',h:1.66}),70,1.2,-5.9);w.walk(person({top:'#394b3d',h:1.8}),140,-1.3,5.9);
  w.oncoming(car('#274f86','estate'),150,9,1.45);
  const ball=new T.Mesh(new T.IcosahedronGeometry(.19,3),new T.MeshStandardMaterial({color:'#e8401c',roughness:.5}));ball.castShadow=true;
  w.add(ball,t=>{const u=t-12.25;ball.visible=u>-1;const l=u<0?-5.6:min(5.4,-5.6+3.3*u);w.road.put(ball,s,l,0,.19+Math.abs(sin(u*5))*.38*Math.max(0,1-u/3.5)+(Math.abs(l)>4.6?.12:0));ball.rotation.x=-u*9});
  const kid=person({top:'#f0b91d',legs:'#2d4a78',hair:'#2a1a12',h:1.22});
  w.add(kid,t=>{const u=t-14.1,l=u<0?-7.2:min(6,-6.6+2.9*u);kid.visible=u>-.4;kid.userData.hidden=u<1.25;w.road.put(kid,s+.2,l,PI/2,Math.abs(l)>4.6?.12:0);kid.pose(u*13,l<6&&u>0?.85:0)});
  w.hz[0]=[ball,kid];
 }},
{id:'side',name:'Town road',sky:'soft',dur:24,len:360,seed:9,lat:-1.75,
 speed:[[0,13.2],[12.8,13.2],[15.8,3.4],[18,4.5],[24,10]],
 hazards:[{a:11.4,b:14.9,label:'A car pulling out',why:'The car in the side road on the left began to move. When it crept forward, you would lift off and get ready to brake.'}],
 seen:'The first car, waiting on the right, never moved. A car that stays still does not make you slow down.',
 build(w){
  const s=w.s(15.8)+15;w.street({half:3.6,cuts:[[84,1,3.2],[s,-1,3.3]],centre:'hazard'});w.row(-1,-5,360,{back:4});w.row(1,-5,360,{back:4});w.posts(1,36,14);w.trees(1,26,1.5,1.9,6);w.sign(30,-4.3,limit(30));w.sign(s-55,-4.3,triangle);
  w.still(car('#5d6b53'),84,7.1,-PI/2);
  const c=car('#a81d23');w.drive(c,[[0,s,-7.4],[11.2,s,-7.4],[12.6,s,-6.2],[13.6,s+.9,-4],[14.6,s+4.2,-2.2],[15.8,s+10.5,-1.75],[18,s+25,-1.75],[25,s+94,-1.75]]);c.at=null;w.hz[0]=[c];
  w.add(new T.Object3D,t=>{c.lamp.left.visible=blink(t)&&t<15.2;c.lamp.brake.visible=t<11.2});
  w.oncoming(car('#e8e8e4'),190,12.5,1.75);w.oncoming(van('#eef0f1'),300,12.5,1.75);w.oncoming(car('#274f86'),420,12,1.75);
  w.walk(person({top:'#2f6f7f'}),62,1.3,-4.9);w.walk(person({top:'#b7502e',skirt:'#2a2f3a',legs:'#c98d64',hair:'#171312'}),110,-1.2,4.9);w.walk(person({top:'#40454d',skin:'#7a4c30',hair:'#120d0a'}),s+75,-1.25,-4.9,2);
 }},
{id:'horse',name:'Country lane',sky:'day',dur:25,len:420,seed:21,lat:-1.45,
 bends:[[40,95,.017],[165,235,-.025]],speed:[[0,14],[7,14],[9,12.5],[14.4,12],[17.6,2.6],[25,2.4]],
 hazards:[{a:13.8,b:16.8,label:'Horses in the road',why:'They came into view round the bend. You would slow right down, then pass at 10 mph or less with at least 2 metres of space.'}],
 seen:'The bend itself was a warning. When you can\'t see round it, expect something to be there.',
 build(w){
  w.street({half:3,pave:0,centre:'dash',verge:'#6f9142',edge:true});w.hedge(-1,3.4,2.1);w.hedge(1,1.5,2.3);w.trees(-1,17,5,14,8.5);w.trees(1,19,5,14,8.5);w.sign(128,-3.7,x=>{triangle(x);x.fillStyle='#fff';x.fillRect(56,50,18,52);x.strokeStyle='#111';x.lineWidth=9;x.beginPath();x.moveTo(74,100);x.lineTo(74,82);x.quadraticCurveTo(74,68,54,62);x.stroke()});
  const s=w.s(17.6)+12-1.5*17.6;const H=[[horse(),0,-1.75],[horse('#8a8078'),3.6,-1.6]];for(const[h,d,l]of H)w.add(h,t=>{w.road.put(h,s+d+1.5*t,l);h.walk(t+d)});w.hz[0]=[H[0][0]];w.hzTop=2.7;
  w.oncoming(car('#c9cdd0','estate'),205,12,1.5);
 }},
{id:'street',name:'High street',sky:'soft',dur:31,len:380,seed:33,lat:-1.9,
 speed:[[0,11],[8.1,11],[10.8,0],[15,0],[18,10],[24.6,10],[27.6,1.5],[31,6.5]],
 hazards:[{a:6.5,b:9.6,label:'Someone at the zebra crossing',why:'They turned and walked up to the zebra crossing. You must give way to people waiting there, so you would slow down.'},{a:22.4,b:25.8,label:'The bus pulling out',why:'The bus started to signal, then moved. When a bus signals to leave a stop, you would slow down and let it out.'}],
 seen:'This clip had two hazards. One clip in the real test does too, so keep watching after the first one.',
 build(w){
  const z=w.s(10.8)+6.2,b0=w.s(27.6)+14.6;w.street({half:4.3,pave:3.2,centre:'hazard'});w.row(-1,-5,380,{back:.9,shops:true});w.row(1,-5,380,{back:.9,shops:true});w.posts(1,38,18);
  const f=w.flat,r=w.road;for(let l=-4;l<4;l+=1.15)f.add(r.strip(l,l+.6,z-1.4,z+1.4,.016),WHITE);
  for(const e of[-1,1])for(const l of[-4.1,-.35,.35,4.1])for(let i=0;i<6;i++){const a=z+e*(2.4+i*2.6);f.add(r.strip(l-.05+(i%2?.12:-.12),l+.05+(i%2?.12:-.12),Math.min(a,a+e*2.2),Math.max(a,a+e*2.2),.015),WHITE)}
  for(const s of[-1,1]){const B=new Bag(r.m(z+s*1.9,s*4.75));for(let i=0;i<6;i++)B.cyl(.06,.06,.42,i%2?'#f3f3ee':'#17181a',0,.33+i*.42,0,10);w.b.g.push(...B.g);const g=new T.Mesh(new T.IcosahedronGeometry(.17,3),new T.MeshBasicMaterial({color:'#ffab1f'}));w.road.put(g,z+s*1.9,s*4.75,0,2.78);w.add(g,t=>g.material.color.set(t%1.4<.7?'#ffb52b':'#a8690f'))}
  const p=person({top:'#c43c3c',legs:'#273247',hair:'#4a2f1c',h:1.7});const path=[[0,z-13,-6.9],[5.9,z-3.2,-6.4],[7,z-.2,-5.1],[7.7,z,-4.6],[8.3,z,-4.2],[14.4,z+.2,4.6],[18,z+3,6.4]];w.drive(p,path);w.add(new T.Object3D,t=>{const l=keys(path,t,2);p.position.y=Math.abs(l)>4.3?.12:0;p.pose(t*7,t>18?0:.5)});w.hz[0]=[p];
  const b=bus();w.drive(b,[[0,b0+5.2,-2.98],[23.4,b0+5.2,-2.98],[24.9,b0+7.2,-2.75],[26.4,b0+13.5,-2.15],[28.5,b0+25,-1.95],[32,b0+50,-1.95]]);w.add(new T.Object3D,t=>{b.lamp.right.visible=t>22.4&&t<27.4&&blink(t-22.4);b.lamp.brake.visible=t<23.2});w.hz[1]=[b];
  const S=new Bag(r.m(b0+9,-5));S.box(.08,2.8,.08,'#30363b',0,1.5,0);S.box(.06,.5,.45,'#c3161c',0,2.7,0);w.b.g.push(...S.g);
  w.oncoming(car('#2b2e33'),120,9,1.9,0);w.oncoming(car('#7c2f4d'),330,8.5,1.9);w.oncoming(van(),420,9,1.9);
  [['#394b6d',60,1.2,-6.3],['#8a8f55',95,-1.1,6.1],['#59405e',150,1.15,6.6],['#20242b',190,-1.3,-6.6],['#b8803a',230,-1.1,6.2]].forEach(([top,s,v,l],i)=>w.walk(person({top,h:1.6+i*.05,skin:i%2?'#8d5a3a':'#d6a27e'}),s,v,l,i));
 }},
{id:'cycle',name:'Rainy evening',sky:'rain',dark:true,rain:true,dur:22,len:320,seed:14,lat:-1.6,
 speed:[[0,10.5],[12.7,10.5],[15.2,4.9],[19,4.9],[22,6.5]],
 hazards:[{a:11,b:14.4,label:'The cyclist moving out',why:'The cyclist looked round and put an arm out because a van was parked ahead. That means they are about to move out, so you would hold back.'}],
 seen:'The parked van alone was not the hazard. The cyclist and the van together were.',
 build(w){
  w.street({half:4.2,centre:'dash',cuts:[[60,-1,3.2]]});w.row(-1,-5,320,{});w.row(1,-5,320,{});w.posts(1,30,12);w.trees(-1,28,1.6,1.9,6);
  const v0=w.s(15.2)+13.5,q=t=>v0-4.7+4.9*(t-15.2);w.still(van('#d8dadb'),v0+2,-3.2);
  const c=cyclist();const path=[[0,q(0),-3.2],[12,q(12),-3.2],[13.6,q(13.6),-2.3],[14.8,q(14.8),-1.55],[17.6,q(17.6),-1.5],[19.6,q(19.6),-2.9],[25,q(25),-3.2]];w.drive(c,path);w.add(new T.Object3D,t=>{c.pedal(t*6.5);c.lookBack(ease((t-11)/.35)*(1-ease((t-12.4)/.4)))});w.hz[0]=[c];
  for(const[s0,v,k]of[[130,9,'#c9cdd0'],[235,9.5,'#2b2e33'],[345,9,'#274f86']]){const o=car(k);o.lamp.head.visible=true;w.oncoming(o,s0,v,1.7)}
  w.walk(person({top:'#5a2f3a'}),75,1.4,5.6);
 }},
{id:'merge',name:'Dual carriageway',sky:'day',dur:23,len:760,seed:40,lat:1.85,
 speed:[[0,30],[12.9,30],[17,22.5],[23,24]],
 hazards:[{a:11.3,b:14.5,label:'The car moving into your lane',why:'It was catching up with a slow lorry, so it had to move out. The right signal came first, and you would slow down to make room.'}],
 seen:'Look well ahead on fast roads. A gap closing behind a lorry tells you what will happen next.',
 build(w){
  w.street({half:3.8,pave:0,centre:'lanes',edge:true,verge:'#7a9a4c'});const r=w.road,f=w.flat;f.add(r.strip(7.2,14.8,0,760,-.02),'#5b5e61');for(const l of[7.45,14.55])f.add(r.strip(l-.06,l+.06,0,760,0),WHITE);for(let s=2;s<760;s+=9)f.add(r.strip(10.94,11.06,s,s+2,0),WHITE);
  w.b.add(r.strip(5.4,5.401,0,760,.45,.75,4),'#aeb4b8');w.b.add(r.strip(5.4,5.401,0,760,.75,.45,4),'#aeb4b8');for(let s=1;s<760;s+=3.2)w.b.box(.1,.7,.1,'#878d91',5.45,.35,-s);
  w.trees(-1,13,7,26,9);w.trees(1,15,15,34,9);for(let s=0;s<760;s+=100){const B=new Bag(r.m(s+20,5.9));B.cyl(.09,.13,10,'#7c8388',0,5,0,8);B.box(3.4,.1,.12,'#7c8388',0,10,0);w.b.g.push(...B.g)}
  const s=w.s(12)+36,c=car('#3f7f8c'),L=lorry();w.drive(c,[[0,s-22.6*12,-1.9],[11.9,s-2.3,-1.9],[13.2,s+27.5,-.9],[14.4,s+56,1.2],[15.6,s+85.5,1.85],[24,s+308,1.85]]);w.add(new T.Object3D,t=>{c.lamp.right.visible=t>11.3&&t<15.4&&blink(t-11.3)});w.hz[0]=[c];
  w.drive(L,[[0,s+24-20.5*12+17,-1.9],[24,s+24+20.5*12+17,-1.9]]);
  const o=car('#e8e8e4','estate');w.drive(o,[[0,62,-1.9],[24,62+24*24.5,-1.9]]);
  for(let i=0;i<9;i++){const k=i%4===2?lorry('#8a3030'):i%3?car(PAINTS[i%8]):van();w.oncoming(k,90+i*150,27,i%4===2?13:i%2?9.2:13)}
 }},
// The next eight are harder: the danger comes at different times ("pre" adds seconds of normal driving first) and more things look dangerous but are not.
{id:'pull',name:'Parked cars',sky:'soft',pre:6,dur:21,len:330,seed:52,lat:-1.35,
 speed:[[0,11],[13.2,11],[16,3],[18,4],[22,8]],
 hazards:[{a:11.7,b:14.7,label:'A parked car pulling out',why:'Its right signal started to flash, then it moved. You would slow down when you saw the signal, because the driver may not wait for you.'}],
 seen:'All the other parked cars stayed still. A signal, or front wheels turning, tells you which one will move.',
 build(w){
  w.street({half:4.6,centre:'dash',cuts:[[70,1,3.2]]});w.row(-1,-5,330);w.row(1,-5,330);w.posts(1,36,16);w.trees(-1,27,1.6,1.9,6);
  const s=w.s(16)+5;autopark(w,s-20,-3.65);parked(w,[[s+13],[s+20],[s+34]],-3.65);autopark(w,s-8,3.65,17);
  const c=car('#d9dcde');w.drive(c,[[0,s,-3.65],[12.7,s,-3.65],[14,s+2.6,-3],[15.4,s+9,-1.8],[17,s+17.5,-1.4],[23,s+58,-1.4]]);w.add(new T.Object3D,t=>{c.lamp.right.visible=t>11.7&&t<16.4&&blink(t-11.7)});w.hz[0]=[c];
  w.traffic([-3,2,7],9.5,1.4);w.oncoming(car('#e8e8e4'),330,9,1.4);w.walk(person({top:'#486b8a'}),14,1.25,-5.9);w.walk(person({top:'#a5583c',hair:'#1a1210',skin:'#8d5a3a'}),140,-1.2,5.9);w.walk(person({top:'#30343c'}),118,-1.1,-5.9);
 }},
{id:'brake',name:'Following traffic',sky:'day',pre:10,dur:19,len:420,seed:61,lat:-1.75,bends:[[205,275,-.02]],
 speed:[[0,16.5],[12.7,16.5],[17,0],[21,0]],
 hazards:[{a:11.7,b:14.6,label:'The car in front braking',why:'Its brake lights came on because traffic had stopped round the bend. Brake lights ahead mean you will have to slow down too.'}],
 seen:'Stay at least two seconds behind the car in front, so you have time to stop.',
 build(w){
  w.street({half:3.6,pave:0,centre:'hazard',edge:true,verge:'#71934a'});w.hedge(-1,1.7,2.2);w.hedge(1,1.7,2.2);w.trees(-1,21,5,14,8.5);w.trees(1,17,5,14,8.5);w.sign(60,-4.2,limit(40));
  const c=car('#274f86','estate'),v=[[0,16.5],[11.7,16.5],[15.6,0],[21,0]];w.run(c,v,30,-1.8);w.hz[0]=[c];w.add(new T.Object3D,t=>{c.lamp.brake.visible=t>11.7});
  const end=30+16.5*11.7+16.5*3.9/2;[car('#c9cdd0'),van(),car('#9b1c22'),car('#2b2e33','estate')].forEach((o,i)=>{w.still(o,end+7+i*7.2,-1.8);o.lamp.brake.visible=true});
  w.traffic([-8,-4,3,9],15,1.75);w.oncoming(lorry('#8a3030'),440,14,1.8);
 }},
{id:'door',name:'Side street',sky:'day',pre:2,dur:19,len:300,seed:73,lat:-1.45,
 speed:[[0,10],[13,10],[15.6,1.2],[20,1.2]],
 hazards:[{a:12,b:14.8,label:'A car door opening',why:'The door swung open into your path and the driver got out. You would slow down, and move out only if it was safe.'}],
 seen:'When you pass parked cars, leave enough room for an open door. Look for a driver sitting inside.',
 build(w){
  w.street({half:4.5,centre:'dash'});w.row(-1,-5,300);w.row(1,-5,300);w.posts(1,33,24);w.trees(-1,31,1.6,1.9,5.5);
  const s=w.s(15.6)+12;autopark(w,s-19,-3.55);parked(w,[[s+7.5],[s+14,'van'],[s+27]],-3.55);autopark(w,s-6,3.55,19);
  const c=addDoor(car('#b0531f'),'#b0531f');w.still(c,s,-3.55);w.add(new T.Object3D,t=>c.open(ease((t-11.95)/.9)*(1-ease((t-17.6)/.7))));
  const p=person({top:'#2f4b46',legs:'#30343c'});w.add(p,t=>{p.visible=t>13;const u=ease((t-13)/1.3),k=ease((t-15.2)/1.2);w.road.put(p,s+.1-k*2.4,-2.75+u*.45-ease((t-16.6)/1)*.3,lerp(1.4,PI,k));p.pose(t*7,t>15.2&&t<17?.4:0)});w.hz[0]=[c];
  w.traffic([1,8],9,1.5);w.oncoming(car('#274f86'),245,9,1.5);w.walk(person({top:'#80407a',skirt:'#30343c',legs:'#d6a27e'}),60,1.2,-5.8);w.walk(person({top:'#3b5568'}),142,-1.2,-5.8);
 }},
{id:'lights',name:'Traffic lights',sky:'soft',pre:12,dur:18,len:320,seed:85,lat:-1.8,
 speed:[[0,11.5],[11.6,11.5],[14.6,0],[20,0]],
 hazards:[{a:10.5,b:13.3,label:'The lights changing',why:'Green turned to amber, and amber means stop. Someone was also waiting to cross, which was a clue that the lights would change.'}],
 seen:'When lights have been green for a while, expect them to change.',
 build(w){
  const z=w.s(14.6)+7;w.street({half:4.1,pave:3,centre:'hazard'});w.row(-1,-5,320,{back:1.2,shops:true});w.row(1,-5,320,{back:3});w.posts(1,38,12);
  const r=w.road,f=w.flat;f.add(r.strip(-4.1,0,z-3.4,z-3.15,.016),WHITE);for(let l=-4;l<4.1;l+=.8)for(const e of[-1.3,1.3])f.add(r.strip(l,l+.35,z+e-.06,z+e+.06,.016),WHITE);
  const L=[[-4.75,z-2.6],[4.75,z-2.6]].map(([l,s])=>{const g=signal();w.still(g,s,l);return g});w.add(new T.Object3D,t=>L.forEach(g=>g.set(t<10.5?'green':t<13.4?'amber':'red')));w.hz[0]=[L[0]];w.hzTop=6.2;
  const p=person({top:'#d8d2c4',legs:'#3a2f4a',hair:'#8a8a88',h:1.62});w.drive(p,[[-20,z,-6.8],[6,z,-6.8],[7.6,z,-4.7],[15,z,-4.6],[16,z,-4],[23,z,4.4]]);w.add(new T.Object3D,t=>{p.position.y=t<15.7?.12:0;p.pose(t*6,(t>6&&t<7.6)||t>15?.45:0)});
  w.traffic([-9,-5,1,5],10.5,1.9);const c=car('#2b2e33');w.add(c,t=>r.put(c,Math.max(z+6,z+150-10*t),1.9,PI));
  [['#394b6d',-60,1.2,-6],['#8a8f55',40,-1.1,6],['#7a3c3c',70,1.2,-6.3],['#59405e',120,-1.1,6]].forEach(([top,s,v,l],i)=>w.walk(person({top}),s,v,l,i));
 }},
{id:'turn',name:'Turning car',sky:'day',from:2.5,dur:20,len:360,seed:97,lat:-1.75,
 speed:[[0,12.5],[13,12.5],[15.6,2.8],[17,4],[21,10]],
 hazards:[{a:11.4,b:14.4,label:'A car turning across you',why:'The oncoming car had signalled right, and then it cut across to the side road. It should have waited, but you would still have to brake.'}],
 seen:'A signal from an oncoming car at a junction is your clue. It may turn before you get there.',
 build(w){
  const s=w.s(15.6)+13;w.street({half:3.7,centre:'hazard',cuts:[[s,-1,3.5],[78,-1,3.2]]});w.row(-1,-5,360,{back:4});w.row(1,-5,360,{back:4});w.posts(1,35,14);w.trees(-1,29,1.5,1.9,6);
  const c=car('#e0b321');w.drive(c,[[0,s+13+88,1.7],[9.2,s+13+14,1.7],[11.6,s+9.5,1.6],[12.6,s+6.3,1.3],[13.6,s+2.5,-.6],[14.5,s+.3,-4],[15.6,s-1.2,-9.5],[18,s-1.4,-24]]);w.add(new T.Object3D,t=>{c.lamp.right.visible=t>10.6&&t<15&&blink(t-10.6)});w.hz[0]=[c];
  w.still(car('#3f7f8c'),78,-7.3,PI/2);w.oncoming(car('#c9cdd0'),110,11.5,1.75);w.oncoming(van(),430,10.5,1.75);w.walk(person({top:'#3d6a52'}),90,1.2,-5);w.walk(person({top:'#5b5f86'}),140,-1.3,5);
 }},
{id:'tractor',name:'Farm road',sky:'day',pre:8,dur:21,len:380,seed:108,lat:-1.5,bends:[[60,120,.012]],
 speed:[[0,14.5],[12.8,14.5],[16.4,4],[22,5.2]],
 hazards:[{a:12.1,b:14.9,label:'A tractor pulling out',why:'It came out of the field gate on the right and across to your side. Farm vehicles are slow and wide, so you would slow down early.'}],
 seen:'Gaps in a hedge, mud on the road and flashing amber lights are clues that something slow is near.',
 build(w){
  const s=w.s(16.4)+4,f=w.flat,r=w.road;w.street({half:3.1,pave:0,centre:'dash',edge:true,verge:'#7d9a48'});w.hedge(-1,1.6,1.9);w.hedge(1,1.6,1.7,0,s-13);w.hedge(1,1.6,1.7,s+6);w.trees(-1,24,6,16,8.5);w.trees(1,30,7,18,8.5);
  f.add(r.strip(3.1,14,s-3,s+3,-.02),'#7b6546');f.add(r.strip(-.4,3.1,s-1.6,s+1.8,.014),'#6e6354');for(const e of[-4.4,4.4]){const B=new Bag(r.m(s+e,4.9));B.box(.2,1.4,.2,'#6b5238',0,.7,0);w.b.g.push(...B.g)}
  const c=tractor();w.drive(c,[[0,s-.4,11],[10.6,s-.4,10.5],[12.4,s,6.4],[13.8,s+1.8,2.6],[15.2,s+7,-.6],[16.8,s+14.5,-1.5],[23,s+48,-1.55]]);w.add(new T.Object3D,t=>c.beacon(t));w.hz[0]=[c];w.hzTop=3;
  w.traffic([-5,3,6.5],14,1.55);
 }},
{id:'deer',name:'Foggy woods',sky:'rain',dark:true,pre:4,dur:20,len:340,seed:119,lat:-1.55,
 speed:[[0,13],[13,13],[15.6,3],[17.6,3.5],[21,9]],
 hazards:[{a:12.2,b:14.9,label:'Deer running out',why:'One deer ran into the road, then another. Where there is one animal there are often more, so you would brake and stay slow.'}],
 seen:'In fog or at dusk, drive slowly enough to stop in the distance you can see.',
 build(w){
  const s=w.s(15.6)+10;w.street({half:3.3,pave:0,centre:'dash',edge:true,verge:'#4c5f38'});for(const e of[-1,1]){w.trees(e,6,2.2,4,9);w.trees(e,6,6,14,10)}w.sign(70,-4.1,x=>{triangle(x);x.fillStyle='#fff';x.fillRect(56,50,18,54);x.fillStyle='#111';x.fillRect(46,68,34,14);x.fillRect(74,52,7,20);x.fillRect(74,48,15,8);x.fillRect(47,80,5,20);x.fillRect(73,80,5,20)});
  const D=[[0,0],[1.5,2.6]].map(([dt,ds])=>{const d=deer(),l=t=>t<12.1+dt?-6.2:Math.min(9,-6.2+4.6*(t-12.1-dt));w.add(d,t=>{const x=l(t),u=t-12.1-dt;d.visible=u>-1.2&&x<8.9;w.road.put(d,s+ds,x,PI/2,u>0?Math.abs(sin(u*5.5))*.16:0);d.run(t,u>0?.75:0)});return d});w.hz[0]=[D[0]];w.hzTop=1.6;
  for(const x of w.traffic([0,7],13,1.65))x.lamp.head.visible=true;
 }},
{id:'school',name:'Near a school',sky:'soft',pre:7,dur:20,len:280,seed:131,lat:-1.6,
 speed:[[0,8.9],[11.8,8.9],[14.6,0],[21,0]],
 hazards:[{a:10.5,b:13.3,label:'The school crossing patrol',why:'They walked to the edge of the road with the lollipop sign. You must stop when they hold it out, so you would slow down as soon as they moved.'}],
 seen:'A school warning sign and children on the pavement mean you should already be ready to stop.',
 build(w){
  const z=w.s(14.6)+7;w.street({half:4.2,centre:'dash'});w.row(-1,-5,280);w.row(1,-5,280);w.posts(1,34,20);w.trees(-1,33,1.6,1.9,5.5,-999,z-22);w.sign(-20,-4.9,limit(20));w.sign(40,-4.9,x=>{triangle(x);x.fillStyle='#fff';x.fillRect(56,50,18,54);x.fillStyle='#111';for(const[a,h]of[[52,0],[72,8]]){x.beginPath();x.arc(a,58+h,6,0,7);x.fill();x.fillRect(a-5,65+h,10,16);x.fillRect(a-5,80+h,4,16-h);x.fillRect(a+1,80+h,4,16-h)}});
  const p=person({top:'#e4ef2a',legs:'#e4ef2a',hair:'#1b1d22',h:1.7}),q=lollipop();q.position.set(.38,0,-.12);p.add(q);const path=[[0,z-.6,-6],[10.4,z-.6,-6],[11.6,z-.6,-4.6],[13.8,z-.6,-1.2],[14.4,z-.6,-.5],[24,z-.6,-.45]];
  w.add(p,t=>{const l=keys(path,t,2),u=ease((t-13.9)/.6);w.road.put(p,z-.6,l,t<10.4?PI/2:lerp(PI/2,PI,u),l<-4.2?.12:0);p.pose(t*7,t>10.4&&t<14.2?.45:0)});w.hz[0]=[p];w.hzTop=2.2;
  [['#3b4f86','#d6a27e'],['#8c2230','#8d5a3a'],['#3b4f86','#e0b08c']].forEach(([top,skin],i)=>{const k=person({top,skin,legs:'#3c4048',h:1.2+i*.08});w.add(k,t=>{const u=Math.max(0,t-15-i*.35),l=Math.min(6,-5.5-i*.35+1.7*u);w.road.put(k,z+.9+i*.75,l,PI/2,Math.abs(l)>4.2?.12:0);k.pose(t*9+i,u>0&&l<6?.55:0)})});
  w.traffic([-4,1,6],8.5,1.7);const c=car('#9b1c22');w.add(c,t=>w.road.put(c,Math.max(z+6,z+128-8.5*t),1.7,PI));w.walk(person({top:'#4b5a44'}),20,1.2,-5.7);[['#8c2230',1.15],['#3b4f86',1.3]].forEach(([top,h],i)=>w.walk(person({top,h,legs:'#3c4048'}),52+i*1.2,1.1,-5.5-i*.5,i*2));
 }}];
function min(a,b){return a<b?a:b}

// ---------- renderer ----------
let R,skies={};
export function stage(def,canvas){
  if(!R||R.domElement!==canvas){R?.dispose();skies={};R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping}
  const w=new World(def),sc=w.scene,d=def.dark;def.build(w);w.finish();
  const bg=skies[def.sky]??=sky(def.sky);sc.background=bg;sc.environment=bg;sc.environmentIntensity=d?.55:.75;sc.backgroundIntensity=d?.75:1;R.toneMappingExposure=d?.95:1.05;
  sc.fog=new T.Fog({day:'#d3dfe6',soft:'#cfd5d8',rain:'#737b81'}[def.sky],d?25:70,d?150:def.id==='merge'?620:330);
  sc.add(new T.HemisphereLight(d?'#8d9aa8':'#cfe2f5',d?'#3b3d3a':'#7f7a68',d?.75:def.sky==='day'?1.15:1.6));
  const sun=new T.DirectionalLight(def.sky==='day'?'#fff1d6':'#eef2f6',d?.35:def.sky==='day'?2.7:1.1);sun.castShadow=!d;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-38,right:38,top:55,bottom:-25,far:140,near:1});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sc.add(sun,sun.target);
  const cam=new T.PerspectiveCamera(50,4/3,.15,900);let beam,rain;
  if(d){beam=new T.SpotLight('#fff0d2',90,48,.5,.7,1.4);sc.add(beam,beam.target)}
  if(def.rain){const n=700,p=new Float32Array(n*6),q=seeded(2);w.drops=Array.from({length:n},()=>[(q()-.5)*16,q()*8,-1.2-q()*17]);rain=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(p,3)),new T.LineBasicMaterial({color:'#cfd8df',transparent:true,opacity:.33}));rain.frustumCulled=false;cam.add(rain);sc.add(cam)}
  const tmp=new T.Vector3;
  return{w,def,
    size(W,H,dpr){R.setPixelRatio(dpr);R.setSize(W,H,false);cam.aspect=W/H;cam.fov=2*Math.atan(Math.tan(.45)/Math.max(cam.aspect,1.2))*180/PI;cam.updateProjectionMatrix()},
    draw(t){const s=w.s(t),v=(w.s(t+.05)-w.s(t-.05))*10,a=((w.s(t+.2)-w.s(t))-(w.s(t)-w.s(t-.2)))/.04,p=w.road.at(s,def.lat),q=w.road.at(s+7,def.lat);
      cam.position.set(p.x,1.28+sin(t*9)*.004*Math.min(1,v/8),p.z);cam.rotation.set(-.035+clamp(a*.0022,-.016,.01),-lerp(p.h,q.h,.6),0,'YXZ');
      sun.position.set(p.x-32,46,p.z+16);sun.target.position.set(p.x+Math.sin(p.h)*16,0,p.z-Math.cos(p.h)*16);
      if(beam){beam.position.set(p.x,.9,p.z);beam.target.position.set(p.x+Math.sin(p.h)*14,0,p.z-Math.cos(p.h)*14)}
      for(const f of w.act)f(t);
      if(rain){const P=rain.geometry.attributes.position;w.drops.forEach(([x,y,z],i)=>{const Y=((y-t*9)%8+8)%8-3.4,Z=z+((t*v*.0)%1);P.setXYZ(i*2,x,Y,Z);P.setXYZ(i*2+1,x+.01,Y+.24,Z-.05*v*.12)});P.needsUpdate=true}
      R.render(sc,cam);return R.info.render.triangles},
    // where hazard i is on the picture, 0 to 1, for the ring in the replay
    spot(i){const o=[...w.hz[i]].reverse().find(o=>o.visible&&!o.userData.hidden)||w.hz[i][0];tmp.setFromMatrixPosition(o.matrixWorld);tmp.y+=(w.hzTop||1.7)*.45;const D=tmp.distanceTo(cam.position);tmp.project(cam);return{x:tmp.x/2+.5,y:.5-tmp.y/2,r:clamp(1.9/D/cam.aspect*1.1,.035,.3),on:tmp.z<1}},
    free(){sc.traverse(o=>{o.geometry?.dispose();if(o.material&&o.material.map)o.material.map.dispose();o.material?.dispose()});sun.shadow.map?.dispose()}};
}

// ---------- scoring, like the real test: the hazard time is cut into five parts, worth 5, 4, 3, 2, 1 ----------
export function score(def,taps){
  const gap=taps.slice(1).map((t,i)=>t-taps[i]),avg=gap.reduce((a,b)=>a+b,0)/gap.length,spread=Math.sqrt(gap.reduce((a,g)=>a+(g-avg)**2,0)/gap.length);
  if(taps.length>=12||(taps.length>=6&&spread<avg*.15))return{cheat:true,each:def.hazards.map(()=>0),total:0};
  const each=def.hazards.map(h=>{const t=taps.find(t=>t>=h.a&&t<=h.b);return t===undefined?0:5-min(4,Math.floor((t-h.a)/(h.b-h.a)*5))});return{each,total:each.reduce((a,b)=>a+b,0)};
}

// ---------- full-screen player ----------
const CSS=`.hp{position:fixed;inset:0;z-index:50;background:#0d1013;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.hp .film{position:relative;overflow:hidden;background:#20262b}.hp canvas{display:block;width:100%;height:100%}
.hp .flags{min-height:34px;display:flex;gap:6px;padding:6px 10px;flex-wrap:wrap;justify-content:center}.hp .flags svg{width:20px;height:22px}
.hp .big{position:absolute;inset:0;display:grid;place-items:center;font-size:84px;font-weight:800;text-shadow:0 2px 18px #000}
.hp button{min-height:48px;border-radius:8px;border:2px solid #fff;background:#0d1013;color:#fff;font:600 17px Overpass,Arial,sans-serif;padding:8px 16px}.hp button.go{background:#ffd52e;border-color:#ffd52e;color:#15191d}
.hp .x{position:absolute;right:calc(8px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));z-index:3}
.hp .tip{padding:10px 18px;text-align:center;color:#cfd6db;max-width:36em;margin:0}
.hp .end{touch-action:auto;overflow:auto;max-height:100%;width:100%;max-width:560px;padding:20px;margin:auto}.hp .end h2{font-size:32px;margin:0 0 8px}.hp .end p{margin:0 0 12px;line-height:1.45}.hp .end .b{display:grid;gap:10px;margin-top:16px}
.hp .line{position:relative;height:30px;background:#2b3238;border-radius:6px;margin:6px 0 4px;overflow:hidden}.hp .line i{position:absolute;top:0;bottom:0;display:grid;place-items:center;font:700 13px Overpass,Arial;color:#10240f}.hp .line u{position:absolute;top:0;bottom:0;width:3px;margin-left:-1px;background:#ff3b30}
.hp .ring{position:absolute;border:4px solid #ffd52e;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 2px #0008}.hp .cap{position:absolute;left:0;right:0;bottom:0;background:#000b;padding:8px 12px;font-weight:600;text-align:center;font-size:16px;line-height:1.3}`;
const FLAG='<svg viewBox="0 0 20 22"><path d="M3 1v20" stroke="#fff" stroke-width="2.4"/><path d="M4 2h13l-4 4.5L17 11H4z" fill="#ff3b30"/></svg>',SHADE=['#7be07b','#a5e06a','#d3dd5c','#f2c94c','#f2a04c'];
let css;
export function play(id,{onScore,onNext,onClose,test}){
  const def=CLIPS.find(c=>c.id===id);if(!css){css=document.createElement('style');css.textContent=CSS;document.head.append(css)}
  const el=document.createElement('div');el.className='hp';el.setAttribute('role','dialog');el.setAttribute('aria-label',`Hazard clip: ${def.name}`);
  el.innerHTML='<button class="x" type="button">Close</button><div class="film"><canvas></canvas><div class="big">Ready</div></div><div class="flags"></div><p class="tip">Tap anywhere when something starts to make you slow down, stop or steer. Turn your phone sideways for a bigger picture.</p>'+(test?`<p class="tip">${test}</p>`:'');
  document.body.append(el);const old=document.body.style.overflow;document.body.style.overflow='hidden';
  const film=el.querySelector('.film'),cv=el.querySelector('canvas'),big=el.querySelector('.big'),flags=el.querySelector('.flags'),tip=el.querySelector('.tip');
  let st,raf,t=0,last=0,taps=[],mode='wait',dpr=Math.min(devicePixelRatio||1,2),slow=0,ring,cap;
  const fit=()=>{const a=4/3,W=innerWidth,H=innerHeight,land=W>H,room=land?H-44:H*.6;let w=W,h=w/a;if(land){h=room;w=Math.min(W,h*1.6)}film.style.width=w+'px';film.style.height=h+'px';for(const x of el.querySelectorAll('.tip'))x.hidden=land;st?.size(w,h,dpr);if(st&&mode!=='run')st.draw(mode==='count'||mode==='wait'?start(def):t)};
  const close=()=>{cancelAnimationFrame(raf);removeEventListener('resize',fit);removeEventListener('keydown',key);document.removeEventListener('visibilitychange',vis);st?.free();R?.dispose();R?.forceContextLoss?.();R=null;el.remove();document.body.style.overflow=old};
  const vis=()=>{last=0},key=e=>{if(e.key==='Escape'){close();onClose()}else if((e.key===' '||e.key==='Enter')&&mode==='run'){e.preventDefault();tap()}};
  const tap=()=>{if(mode!=='run'||help)return;taps.push(t);flags.insertAdjacentHTML('beforeend',FLAG)};
  let help=false;
  el.querySelector('.x').onclick=()=>{close();onClose()};
  el.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))tap()});
  addEventListener('resize',fit);addEventListener('keydown',key);document.addEventListener('visibilitychange',vis);
  try{st=stage(def,cv)}catch(e){big.style.fontSize='18px';big.style.padding='20px';big.textContent='This phone could not start the 3D picture. Close other apps and try again.';mode='dead';fit();return{close}}
  const loop=now=>{raf=requestAnimationFrame(loop);const dt=last?Math.min(.1,(now-last)/1000):0;last=now;
    if(mode==='count'){t+=dt;const n=3-Math.floor(t);big.textContent=n>0?n:'';if(n<=0){mode='run';t=start(def);big.hidden=true}return}
    if(mode!=='run')return;
    slow=slow*.95+dt*.05;if(slow>.034&&dpr>1&&t>start(def)+2){dpr=Math.max(1,dpr-.5);slow=0;fit()}
    let rate=1;if(help){const i=def.hazards.findIndex(h=>t>=h.a-.1&&t<=h.b),h=def.hazards[i];if(h){rate=.45;const s=st.spot(i),n=5-Math.min(4,Math.max(0,Math.floor((t-h.a)/(h.b-h.a)*5)));ring.hidden=!s.on;ring.style.left=s.x*100+'%';ring.style.top=s.y*100+'%';ring.style.width=ring.style.height=s.r*200+'%';ring.style.height='auto';ring.style.aspectRatio=1;cap.textContent=`${h.label}. Tap now for ${n}.`}else{ring.hidden=true;cap.textContent=t<def.hazards[0].a?'Watch for what changes…':'You would be slowing down now.'}}
    t+=dt*rate;if(t>=def.dur){t=def.dur;end();return}st.draw(t)};
  const begin=h=>{help=h;taps=h?taps:[];el.querySelector('.end')?.remove();for(const x of[film,flags])x.hidden=false;film.style.display='';flags.style.display='';if(!h)flags.innerHTML='';fit();
    film.querySelectorAll('.ring,.cap').forEach(x=>x.remove());if(h){film.insertAdjacentHTML('beforeend','<div class="ring" hidden></div><div class="cap"></div>');ring=film.querySelector('.ring');cap=film.querySelector('.cap');tip.hidden=true;t=Math.max(start(def),def.hazards[0].a-4);mode='run';big.hidden=true}
    else{t=0;st.draw(start(def));big.hidden=false;mode='count'}last=0};
  let result;
  const end=()=>{mode='end';if(!help){result=score(def,taps);onScore(result.total,def,result)}if(test){close();onNext();return}film.style.display='none';flags.style.display='none';tip.hidden=true;
    const m=def.hazards.length*5,pc=x=>x/(def.dur-start(def))*100+'%';const d=document.createElement('div');d.className='end';
    d.innerHTML=`<h2>${result.total} out of ${m}</h2>${result.cheat?'<p><b>Too many taps, or taps in a steady beat.</b> The real test gives 0 for that clip. Tap only when something changes.</p>':''}${def.hazards.map((h,i)=>{const early=!result.each[i]&&taps.find(t=>t>=h.a-2.5&&t<h.a);return`<p><b>${h.label}: ${result.each[i]} out of 5.</b> ${result.cheat?'':result.each[i]===5?'Great timing. ':result.each[i]?'You saw it, but a little late. ':early?'You tapped just before it started. In the test, tap again when it moves. ':'You missed this one. '}${h.why}</p>`}).join('')}
    <div class="line" role="img" aria-label="Your taps on the clip">${def.hazards.map(h=>[0,1,2,3,4].map(k=>{const s=(h.b-h.a)/5;return`<i style="left:${pc(h.a+k*s-start(def))};width:${pc(s)};background:${SHADE[k]}">${5-k}</i>`}).join('')).join('')}${taps.map(t=>`<u style="left:${pc(t-start(def))}"></u>`).join('')}</div><p style="font-size:15px;color:#cfd6db">The colours show when taps score 5, 4, 3, 2 and 1. Red lines are your taps.</p><p>${def.seen}</p>
    <div class="b"><button class="go" data-n>Next clip</button><button data-h>Watch again with help</button><button data-r>Try this clip again</button></div>`;
    el.append(d);d.querySelector('[data-n]').onclick=()=>{close();onNext()};d.querySelector('[data-h]').onclick=()=>begin(true);d.querySelector('[data-r]').onclick=()=>begin(false);d.querySelector('[data-n]').focus({preventScroll:true})};
  fit();begin(false);raf=requestAnimationFrame(loop);
  const api={close,get state(){return{t,mode,taps:[...taps],help}}};return api;
}
