// Hazard perception practice clips: driver's-eye scenes drawn live in 3D.
// Everything in a clip is a function of the clip time t, so a clip plays the same every time.
// Used by clips-src.js.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const {sin,cos,PI,min,max,abs,floor,hypot}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const seeded=n=>()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296};
// value at t from [[t,v,...],...]
const keys=(k,t,i=1)=>{if(t<=k[0][0])return k[0][i];for(let j=1;j<k.length;j++)if(t<=k[j][0])return lerp(k[j-1][i],k[j][i],(t-k[j-1][0])/(k[j][0]-k[j-1][0]));return k.at(-1)[i]};

// ---------- geometry with the colour baked in, so a whole street is one draw call ----------
const M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=(x,y,z)=>new T.Vector3(x,y,z);
const mat=(x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?V(s,s,s):s);
const C=new T.Color;
class Bag{
  constructor(m=new T.Matrix4){this.g=[];this.m=m}
  add(geo,color,m){let g=geo.index?geo.toNonIndexed():geo.clone();g.deleteAttribute('uv');if(m)g.applyMatrix4(m);g.applyMatrix4(this.m);
    C.set(color);const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=C.r;a[i*3+1]=C.g;a[i*3+2]=C.b}
    g.setAttribute('color',new T.BufferAttribute(a,3));if(!g.attributes.normal)g.computeVertexNormals();this.g.push(g);return this}
  box(w,h,d,color,x=0,y=0,z=0,ry=0,rx=0,rz=0){return this.add(BOX,color,mat(x,y,z,ry,rx,rz,V(w,h,d)))}
  cyl(r0,r1,h,color,x,y,z,n=12,rx=0,rz=0,ry=0){return this.add(new T.CylinderGeometry(r0,r1,h,n),color,mat(x,y,z,ry,rx,rz))}
  ball(r,color,x,y,z,sy=1,n=2){return this.add(new T.IcosahedronGeometry(r,n),color,mat(x,y,z,0,0,0,V(1,sy,1)))}
  // rough ball of leaves, with light and dark patches
  leaf(r,color,x,y,z,sy=1,n=2){const g=new T.IcosahedronGeometry(1,n).toNonIndexed(),p=g.attributes.position,N=p.count,c=new Float32Array(N*3);g.deleteAttribute('uv');C.set(color);
    for(let i=0;i<N;i++){const a=p.getX(i),b=p.getY(i),d=p.getZ(i),k=sin(a*51.3+b*87.1+d*33.7+x*3.1+z*1.7)*43758.5,h=k-floor(k),f=r*(.8+h*.36),l=.62+h*.5+b*.16;p.setXYZ(i,a*f+x,b*f*sy+y,d*f+z);c[i*3]=C.r*l;c[i*3+1]=C.g*l;c[i*3+2]=C.b*l}
    const q=g.attributes.normal;for(let i=0;i<N;i++){const k=sin(p.getX(i)*9.1+p.getY(i)*7.7)*.35,e=sin(p.getZ(i)*8.3+p.getY(i)*5.1)*.35,X=q.getX(i)+k,Y=q.getY(i)+.15,Z=q.getZ(i)+e,L=hypot(X,Y,Z);q.setXYZ(i,X/L,Y/L,Z/L)}g.applyMatrix4(this.m);g.setAttribute('color',new T.BufferAttribute(c,3));this.g.push(g);return this}
  // box whose top is smaller than its bottom: [bottom w,d] [top w,d], top shifted by dz
  taper(w0,d0,w1,d1,h,color,x=0,y=0,z=0,dz=0){const g=new T.BoxGeometry(1,1,1).toNonIndexed(),p=g.attributes.position;
    for(let i=0;i<p.count;i++){const up=p.getY(i)>0;p.setXYZ(i,p.getX(i)*(up?w1:w0),(p.getY(i)+.5)*h,p.getZ(i)*(up?d1:d0)+(up?dz:0))}g.computeVertexNormals();return this.add(g,color,mat(x,y,z))}
  mesh(material,shadow=true){const m=new T.Mesh(mergeGeometries(this.g),material);m.castShadow=shadow;m.receiveShadow=true;return m}
}
const BOX=new T.BoxGeometry(1,1,1);
const matte=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0,envMapIntensity:.55});
const shiny=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.05,envMapIntensity:1});
const glow=(c,k=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),fog:false,toneMapped:false});

// ---------- vehicles: all face -z, wheels on y=0 ----------
function lamps(o,parts){ // switchable lights: name -> [[x,y,z,w,h]...], colour
  o.lamp={};for(const[k,[c,list]]of Object.entries(parts)){const g=new T.Group;for(const[x,y,z,w=.2,h=.13]of list){const m=new T.Mesh(BOX,glow(c));m.scale.set(w,h,.06);m.position.set(x,y,z);g.add(m)}g.visible=false;o.add(g);o.lamp[k]=g}return o}
function wheels(b,list,r=.32,w=.22){for(const[x,z]of list){b.cyl(r,r,w,'#17181a',x,r,z,18,0,PI/2);b.cyl(r*.62,r*.62,w+.02,'#a9afb5',x,r,z,10,0,PI/2);b.cyl(r*.2,r*.2,w+.04,'#4c5156',x,r,z,8,0,PI/2)}}
function profile(pts,width,bevel=.07){const s=new T.Shape;pts.forEach(([z,y],i)=>i?s.lineTo(z,y):s.moveTo(z,y));const g=new T.ExtrudeGeometry(s,{depth:width-2*bevel,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,steps:1});g.translate(0,0,-(width-2*bevel)/2);g.rotateY(PI/2);return g} // shape x runs along +z... front at negative
function car(color='#9b1c22',kind='hatch'){
  const o=new T.Group,b=new Bag,L=kind==='estate'?4.6:4.1,f=-L/2,r=L/2,W=1.76;
  // rotateY(90deg) sends shape x to -z, so front points use positive x
  b.add(profile([[-r+.1,.34],[-r+.03,.62],[-r+.1,.92],[-.9,.97],[.75,.95],[1.5,.86],[r-.14,.74],[r-.05,.5],[r-.12,.3]],W),color);
  const gz=kind==='estate'?.55:.38,gd=kind==='estate'?3.1:2.5;
  b.taper(1.6,gd,1.24,gd-1.15,.5,'#10161c',0,.95,gz,.12);
  b.taper(1.3,gd-1.05,1.16,gd-1.3,.07,color,0,1.42,gz+.12);
  for(const s of[-1,1]){ // pillars
    b.box(.05,.56,.09,color,s*.72,1.19,gz+.1,0,0,s*.35);b.box(.06,.6,.13,color,s*.7,1.19,gz+gd/2-.28,0,-.42,s*.33);b.box(.05,.62,.07,color,s*.7,1.19,gz-gd/2+.36,0,.75,s*.33);
    b.box(.2,.13,.1,color,s*.98,1.02,-.62);
    b.box(.36,.14,.08,'#e9eef2',s*.62,.68,f+.07);b.box(.16,.3,.07,'#7d1016',s*.74,.8,r-.03);
  }
  b.box(1.0,.16,.07,'#15181b',0,.5,f+.05);b.box(1.5,.2,.08,'#1a1d20',0,.36,r-.05);b.box(1.5,.14,.08,'#1a1d20',0,.32,f+.09);
  b.box(.52,.11,.05,'#f3f3ee',0,.5,f);b.box(.52,.11,.05,'#f2c81d',0,.6,r+.0);
  wheels(b,[[-.79,f+.78],[.79,f+.78],[-.79,r-.76],[.79,r-.76]]);
  o.add(b.mesh(shiny()));
  return lamps(o,{brake:['#ff2417',[[-.74,.82,r+.01,.17,.26],[.74,.82,r+.01,.17,.26],[0,1.4,gz+gd/2-.44,.4,.05]]],
    left:['#ff9a00',[[-.76,.68,r+.02,.16,.1],[-.8,.68,f+.04,.16,.12]]],right:['#ff9a00',[[.75,.7,r+.03,.24,.18],[.78,.68,f+.04,.2,.14]]],
    head:['#fff6dc',[[-.6,.68,f+.03,.26,.13],[.6,.68,f+.03,.26,.13]]],tail:['#c8140c',[[-.74,.86,r+.01,.15,.1],[.74,.86,r+.01,.15,.1]]]});
}
function van(color='#eef0f1'){
  const o=new T.Group,b=new Bag,f=-2.6,r=2.6;
  b.add(profile([[-r+.08,.36],[-r+.08,2.2],[-r+.2,2.3],[1.15,2.3],[1.85,1.42],[2.45,1.16],[2.53,.6],[2.45,.36]],1.95,.08),color);
  b.box(1.6,.72,.06,'#10161c',0,1.78,-1.52,0,-.66);
  for(const s of[-1,1]){b.box(.04,.55,.85,'#10161c',s*.965,1.62,-.98);b.box(.03,.04,2.6,'#c9cdd0',s*.985,1.15,1);b.box(.26,.3,.1,'#1a1d20',s*1.08,1.5,-1.35);b.box(.3,.26,.07,'#e9eef2',s*.72,.92,f+.07);b.box(.13,.5,.06,'#7d1016',s*.88,1.05,r-.05)}
  b.box(.03,1.7,.05,'#aab0b4',0,1.3,r-.0);b.box(1.8,.2,.08,'#1a1d20',0,.42,r);b.box(1.8,.24,.08,'#1a1d20',0,.45,f+.03);b.box(.52,.11,.05,'#f2c81d',.4,.7,r+.03);b.box(.52,.11,.05,'#f3f3ee',0,.5,f-.03);
  wheels(b,[[-.86,-1.7],[.86,-1.7],[-.86,1.6],[.86,1.6]],.36);o.add(b.mesh(shiny()));
  return lamps(o,{brake:['#ff2417',[[-.88,1.2,r+.02,.13,.2],[.88,1.2,r+.02,.13,.2]]],right:['#ff9a00',[[.88,.95,r+.02,.13,.15]]],left:['#ff9a00',[[-.88,.95,r+.02,.13,.15]]],head:['#fff6dc',[[-.72,.92,f+.03,.28,.24],[.72,.92,f+.03,.28,.24]]],tail:['#c8140c',[[-.88,1.1,r+.01,.12,.1],[.88,1.1,r+.01,.12,.1]]]});
}
function bus(){
  const o=new T.Group,b=new Bag,L=10.4,r=L/2,f=-r,red='#c3161c';
  b.box(2.5,.95,L,red,0,.85,0);b.box(2.44,1.0,L-.06,'#151c22',0,1.82,0);b.box(2.5,.5,L,red,0,2.55,0);b.box(2.44,.85,L-.06,'#151c22',0,3.2,0);b.box(2.5,.55,L,red,0,3.85,0);b.box(2.3,.1,L-.3,'#e8e8e4',0,4.16,0);
  for(let z=f+1.2;z<r-.3;z+=1.45)for(const s of[-1,1]){b.box(.05,1,.1,red,s*1.23,1.82,z);b.box(.05,.85,.1,red,s*1.23,3.2,z)}
  b.box(1.9,.42,.05,'#101010',0,2.55,f-.02);b.box(1.5,.2,.06,'#ffb52b',0,2.55,f-.03);
  b.box(.62,.42,.05,'#101010',.6,2.5,r+.01);b.box(.4,.24,.06,'#ffb52b',.6,2.5,r+.02);b.box(2.2,1.0,.06,red,0,1.8,r);b.box(1.5,.6,.07,'#151c22',0,1.95,r+.01);
  b.box(.52,.11,.05,'#f2c81d',0,.85,r+.03);b.box(2.4,.25,.1,'#17191b',0,.42,r-.02);
  for(const s of[-1,1]){b.box(.18,.6,.05,'#7d1016',s*1.08,1.05,r+.01)}
  wheels(b,[[-1.1,f+2.4],[1.1,f+2.4],[-1.1,r-2.3],[1.1,r-2.3]],.48,.3);o.add(b.mesh(shiny()));
  return lamps(o,{brake:['#ff2417',[[-1.08,1.2,r+.04,.18,.22],[1.08,1.2,r+.04,.18,.22]]],right:['#ff9a00',[[1.06,1.5,r+.05,.32,.32],[1.06,3.8,r+.04,.26,.2],[1.27,1.1,f+.5,.05,.16]]],left:['#ff9a00',[[-1.08,.92,r+.04,.18,.16]]],head:['#fff6dc',[[-.95,.75,f-.02,.3,.2],[.95,.75,f-.02,.3,.2]]],tail:['#c8140c',[[-1.08,1.05,r+.03,.16,.1],[1.08,1.05,r+.03,.16,.1]]]});
}
function lorry(color='#2f6d9e'){
  const o=new T.Group,b=new Bag;
  b.box(2.5,2.75,9.6,'#e6e9ea',0,2.55,2.2);b.box(2.52,.5,9.62,color,0,2.6,2.2);b.box(2.3,.2,9.6,'#24282b',0,1.05,2.2);
  b.box(2.4,2.3,2.1,color,0,1.75,-4);b.box(2.2,.95,.06,'#10161c',0,2.25,-5.06);b.box(2.3,.5,.1,'#1c1f22',0,.7,-5.05);
  b.box(2.4,.18,.1,'#24282b',0,.72,7);b.box(.52,.11,.05,'#f2c81d',0,.95,7.03);for(let i=-2;i<=2;i++)b.box(.24,.3,.04,i%2?'#d9231d':'#ffd21c',i*.24,1.25,7.02);b.box(.04,2.6,.04,'#8d9499',0,2.55,7.02);
  for(const s of[-1,1])b.box(.3,.16,.06,'#7d1016',s*.95,.9,7.03);
  wheels(b,[[-1.05,-4.1],[1.05,-4.1],[-1.05,-1.6],[1.05,-1.6],[-1.05,3.9],[1.05,3.9],[-1.05,5.1],[1.05,5.1]],.5,.32);o.add(b.mesh(matte()));
  return lamps(o,{brake:['#ff2417',[[-.95,.9,7.06,.3,.16],[.95,.9,7.06,.3,.16]]],tail:['#c8140c',[[-.95,.9,7.05,.26,.1],[.95,.9,7.05,.26,.1]]],left:['#ff9a00',[]],right:['#ff9a00',[]],head:['#fff6dc',[]]});
}

// ---------- people: pose(phase, stride) moves the legs and arms ----------
function limb(b0,len,w,color,end){const g=new T.Group,b=new Bag;b.taper(w*.8,w*.8,w,w,len,color,0,-len,0);if(end)end(b,-len);g.add(b.mesh(matte()));g.add(new T.Group);b0.add(g);return g}
function person({top='#2f5f8f',legs='#2a2f3a',skin='#c98d64',hair='#33241a',h=1.72,skirt}={}){
  const o=new T.Group,g=new T.Group,b=new Bag;
  b.taper(.32,.2,.44,.25,.58,top,0,.86,0);b.ball(.065,top,0,1.44,0);b.cyl(.055,.06,.12,skin,0,1.47,0,8);b.ball(.118,skin,0,1.61,-.01,1.18);b.ball(.126,hair,0,1.655,.025,1.05);
  if(skirt)b.taper(.44,.4,.32,.22,.42,skirt,0,.5,0);else b.box(.34,.14,.21,legs,0,.86,0);
  g.add(b.mesh(matte()));
  const shoe=(b,y)=>b.box(.11,.08,.25,'#1b1b1d',0,y+.02,-.05),hand=(b,y)=>b.ball(.05,skin,0,y,0,1.2,1);
  const parts=[-1,1].flatMap(s=>{const l=limb(g,.84,.15,legs,shoe);l.position.set(s*.095,.86,0);const a=limb(g,.56,.1,top,hand);a.position.set(s*.27,1.4,0);a.rotation.z=s*.09;return[[l,s],[a,-s]]});
  g.scale.setScalar(h/1.76);o.add(g);
  o.pose=(p,k=.5)=>parts.forEach(([m,s])=>m.rotation.x=sin(p)*s*k);o.body=g;o.arms=[parts[1][0],parts[3][0]];o.legs=[parts[0][0],parts[2][0]];return o;
}
function cyclist(top='#e6e21a'){
  const o=new T.Group,b=new Bag,ring=new T.TorusGeometry(.33,.022,6,24),k='#1a1c1f';
  for(const z of[-.52,.52]){b.add(ring,k,mat(0,.35,z,PI/2));for(let i=0;i<4;i++)b.box(.008,.64,.008,'#9aa0a5',0,.35,z,0,i*PI/4)}
  const tube=(y0,z0,y1,z1,c='#b3202a')=>b.box(.035,hypot(y1-y0,z1-z0),.035,c,0,(y0+y1)/2,(z0+z1)/2,0,Math.atan2(z1-z0,y1-y0));
  tube(.35,.52,.35,.05);tube(.35,.05,.86,.2);tube(.35,.05,.85,-.36);tube(.8,.2,.85,-.36);tube(.35,.52,.8,.2);tube(.35,-.52,.98,-.38,k);b.box(.46,.03,.03,k,0,1.0,-.42);b.box(.14,.05,.26,k,0,.9,.22);b.box(.08,.08,.04,'#d01616',0,.8,.32);
  o.add(b.mesh(matte()));
  const p=person({top,legs:'#20242c',hair:'#e9ecef'});p.position.set(0,.06,.18);p.body.children[0].rotation.x=0;o.add(p);
  p.body.rotation.x=-.0;const torso=p.body.children[0];torso.rotation.x=-.5;torso.position.set(0,.17,.42);
  for(const a of p.arms){a.rotation.x=1.0;a.position.y=1.32;a.position.z=-.28}
  o.head=torso;o.pedal=t=>p.legs.forEach((l,i)=>{l.position.y=.92;l.rotation.x=.42+.36*sin(t+i*PI)});o.pedal(0);
  o.lookBack=k=>{torso.rotation.y=-k*.55;p.arms[1].rotation.x=lerp(1,.25,k);p.arms[1].rotation.z=lerp(.09,1.25,k)};return o;
}
function horse(color='#5b3620'){
  const o=new T.Group,b=new Bag;
  b.add(new T.CapsuleGeometry(.33,1.05,6,14),color,mat(0,1.28,0,0,PI/2));b.taper(.3,.55,.2,.28,.85,color,0,1.35,-.72,-.42);b.add(new T.CapsuleGeometry(.12,.42,4,10),color,mat(0,2.12,-1.32,0,1.0));
  b.box(.05,.16,.07,color,-.08,2.36,-1.1);b.box(.05,.16,.07,color,.08,2.36,-1.1);b.box(.05,.75,.14,'#1d120c',0,1.88,-.86,0,-.5);b.taper(.05,.06,.12,.1,.85,'#1d120c',0,.62,.92,-.1);b.box(.46,.08,.6,'#22191a',0,1.62,.05);
  o.add(b.mesh(matte()));const legs=[[-.18,-.55,0],[.18,-.55,PI],[-.18,.58,PI*1.5],[.18,.58,PI/2]].map(([x,z,p])=>{const l=limb(o,1.1,.17,color,(b,y)=>b.box(.14,.1,.17,'#1b1512',0,y+.05,0));l.position.set(x,1.1,z);return[l,p]});
  const r=person({top:'#dff02c',legs:'#d9d3c3',hair:'#15161a'});r.position.set(0,.78,.05);r.legs.forEach((l,i)=>{l.rotation.x=.45;l.rotation.z=(i?1:-1)*.42});r.arms.forEach(a=>a.rotation.x=.9);o.add(r);
  o.walk=t=>legs.forEach(([l,p])=>l.rotation.x=.3*sin(t*5+p));return o;
}

function tractor(){
  const o=new T.Group,b=new Bag,c='#2f7a34';
  b.box(.95,.75,1.9,c,0,1.25,-1.15);b.box(.8,.55,.08,'#15181a',0,1.2,-2.12);b.box(1.5,.35,1.5,'#22262a',0,1.0,.55);b.taper(1.45,1.35,1.25,1.15,1.25,'#1a232a',0,1.35,.5);b.box(1.45,.1,1.45,c,0,2.68,.5);
  for(const s of[-1,1]){for(const z of[-.1,1.1])b.box(.07,1.3,.07,c,s*.66,2,z);b.box(.42,.14,1.2,c,s*.95,1.78,.62);b.box(.12,.12,.06,'#e9eef2',s*.32,1.45,-2.12)}
  b.cyl(.05,.05,1,'#202326',.38,2,-1.5,8);
  for(const s of[-1,1]){b.cyl(.82,.82,.46,'#17181a',s*.98,.82,.75,20,0,PI/2);b.cyl(.42,.42,.49,'#d8b51d',s*.98,.82,.75,14,0,PI/2);b.cyl(.48,.48,.32,'#17181a',s*.82,.48,-1.5,18,0,PI/2);b.cyl(.25,.25,.35,'#d8b51d',s*.82,.48,-1.5,12,0,PI/2)}
  o.add(b.mesh(matte()));const g=new T.Mesh(new T.CylinderGeometry(.1,.1,.2,12),glow('#ffab1f'));g.position.set(.4,2.85,.5);o.add(g);o.beacon=t=>g.material.color.set(t%.6<.3?'#ffb52b':'#7a4c08');return o;
}
function deer(){
  const o=new T.Group,b=new Bag,c='#8a5a34';
  b.add(new T.CapsuleGeometry(.2,.7,6,12),c,mat(0,.92,0,0,PI/2));b.taper(.17,.24,.12,.15,.6,c,0,.98,-.42,-.2);b.add(new T.CapsuleGeometry(.075,.2,4,8),c,mat(0,1.6,-.76,0,1.15));b.box(.04,.15,.06,c,-.09,1.74,-.62,0,0,.5);b.box(.04,.15,.06,c,.09,1.74,-.62,0,0,-.5);b.box(.16,.2,.08,'#efe9dd',0,1.0,.56);
  for(const s of[-1,1]){b.cyl(.012,.018,.36,'#5a4632',s*.1,1.88,-.62,5,.2,-s*.45);b.cyl(.01,.012,.16,'#5a4632',s*.15,1.95,-.7,5,-.8,0)}
  o.add(b.mesh(matte()));const legs=[[-.1,-.36,0],[.1,-.36,.5],[-.1,.38,PI],[.1,.38,PI+.5]].map(([x,z,p])=>{const l=limb(o,.86,.085,c);l.position.set(x,.88,z);return[l,p]});
  o.run=(t,k=.75)=>legs.forEach(([l,p])=>l.rotation.x=k*sin(t*13+p));return o;
}
// traffic light: set('red'|'amber'|'green'); the lamps face +z, towards a driver coming up behind
function signal(){
  const o=new T.Group,b=new Bag;b.cyl(.055,.055,2.4,'#5b6166',0,1.2,0,8);b.box(.62,1.4,.06,'#f2f2ee',0,2.95,-.06);b.box(.54,1.32,.2,'#111314',0,2.95,0);o.add(b.mesh(matte()));
  const L={red:[3.36,'#ff2a1c','#34100d'],amber:[2.95,'#ffb01f','#33270c'],green:[2.54,'#22e57a','#0c2c1a']},m={};
  for(const[k,[y]]of Object.entries(L)){m[k]=new T.Mesh(new T.CircleGeometry(.155,20),glow('#222'));m[k].position.set(0,y,.115);o.add(m[k])}
  o.set=(...on)=>{for(const k in m)m[k].material.color.set(L[k][on.includes(k)?1:2])};o.set('green');return o;
}
function lollipop(){const g=new T.Group,b=new Bag;b.cyl(.025,.025,2,'#e8e8e4',0,1,0,8);b.cyl(.3,.3,.03,'#f2c81d',0,2.25,0,24,PI/2);b.cyl(.24,.24,.04,'#d4121a',0,2.25,0,24,PI/2);b.cyl(.19,.19,.05,'#f2c81d',0,2.25,0,24,PI/2);b.box(.3,.06,.06,'#111',0,2.25,0);g.add(b.mesh(matte()));return g}
// a front door on the road side that can swing: open(0..1)
function addDoor(o,color){
  const W=.89,hole=new T.Group,h=new Bag;h.box(.03,.95,1.02,'#15171a',W-.02,.95,.02);hole.add(h.mesh(matte()));o.add(hole);
  const d=new T.Group,b=new Bag;b.box(.07,.58,1.04,color,0,-.02,.52);b.box(.05,.05,.8,color,-.1,.72,.6);b.box(.05,.5,.05,color,-.05,.5,.98);b.box(.02,.42,.72,'#1a232b',-.06,.5,.6);b.box(.02,.5,.94,'#2b2f34',-.045,-.02,.52);d.add(b.mesh(shiny()));d.position.set(W,.68,-.5);o.add(d);
  o.open=k=>{hole.visible=d.visible=k>0;d.rotation.y=k*1.15};o.open(0);return o;
}

// ---------- the road: a line that can bend, measured in metres from the start ----------
class Road{
  constructor(len,bends=[]){this.p=[];let x=0,z=0,h=0;for(let s=0;s<=len+60;s++){this.p.push([x,z,h]);let k=0;for(const[a,b,c]of bends)if(s>=a&&s<b)k=c*sin(PI*(s-a)/(b-a));h+=k;x+=sin(h);z-=cos(h)}this.len=len}
  at(s,lat=0){if(s<0)return{x:lat,z:-s,h:0};const i=clamp(floor(s),0,this.p.length-2),k=s-i,a=this.p[i],b=this.p[i+1],h=lerp(a[2],b[2],k);return{x:lerp(a[0],b[0],k)+cos(h)*lat,z:lerp(a[1],b[1],k)+sin(h)*lat,h}}
  put(o,s,lat,turn=0,y=0){const p=this.at(s,lat);o.position.set(p.x,y,p.z);o.rotation.y=-p.h-turn;return o} // turn: clockwise from the road direction
  m(s,lat,turn=0,y=0){const p=this.at(s,lat);return mat(p.x,y,p.z,-p.h-turn)}
  strip(l0,l1,s0,s1,y0,y1=y0,step=2){const v=[],q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d);for(let s=s0;s<s1;s+=step){const e=min(s1,s+step),P=(s,l,y)=>{const p=this.at(s,l);return[p.x,y,p.z]};q(P(s,l0,y0),P(s,l1,y1),P(e,l1,y1),P(e,l0,y0))}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g}
}
const gaps=(s0,s1,cuts)=>{const out=[];let a=s0;for(const[c,w]of[...cuts].sort((x,y)=>x[0]-y[0])){if(c-w>a)out.push([a,c-w]);a=max(a,c+w)}if(a<s1)out.push([a,s1]);return out};

// ---------- scenery ----------
const BRICK=['#8f4a35','#9c5940','#7c4231','#a5674b','#87503f'],PAINT=['#ece6d8','#dfe3e2','#e9d9b8','#d5dfe6'],DOOR=['#1f3f5f','#7a1f22','#22553a','#23262b','#5a3b6b'];
function house(b,rnd,w=6.2,shop){ // front faces +x at x=0, runs along z
  const h=5.4,d=8,wall=rnd()<.68?BRICK[floor(rnd()*5)]:PAINT[floor(rnd()*4)],white='#eceae4',glass='#26323c';
  b.box(d,h,w,wall,-d/2,h/2,0);
  const roof=new T.Shape([new T.Vector2(-d/2-.35,0),new T.Vector2(d/2+.35,0),new T.Vector2(0,2.5)]);const rg=new T.ExtrudeGeometry(roof,{depth:w,bevelEnabled:false});rg.translate(-d/2,h,-w/2);b.add(rg,['#55504e','#6d4438','#4b4d52'][floor(rnd()*3)]);
  b.box(.8,1.5,.9,wall,-d/2,h+2.6,-w/2+.5);b.cyl(.12,.14,.4,'#a65f42',-d/2,h+3.5,-w/2+.4,8);
  const win=(y,z,ww,hh)=>{b.box(.12,hh+.16,ww+.16,white,0,y,z);b.box(.14,hh,ww/2-.05,glass,.01,y,z-ww/4);b.box(.14,hh,ww/2-.05,glass,.01,y,z+ww/4);b.box(.2,.08,ww+.3,white,.05,y-hh/2-.1,z)};
  win(4.1,-w*.23,1.3,1.25);win(4.1,w*.25,1.3,1.25);
  if(shop){b.box(.3,.75,w-.3,shop,.1,2.95,0);b.box(.12,.22,w*.55,'#f4f1e6',.24,2.95,0);b.box(.1,2.1,w-.8,'#33434f',.02,1.5,-.0);b.box(.14,2.1,.08,white,.04,1.5,w*.18);b.box(.14,2.1,.08,white,.04,1.5,-w*.18);b.box(.2,.45,w-.7,shop,.02,.25,0)}
  else{b.taper(1.5,2.3,1.2,1.8,2.5,white,0,0,-w*.2);b.box(.06,1.25,1.7,glass,.7,1.65,-w*.2);win(1.6,-w*.2,.01,.01);b.box(.14,2.1,.95,DOOR[floor(rnd()*5)],0,1.08,w*.3);b.box(.1,2.3,1.15,white,-.0,1.13,w*.3)}
}
function tree(b,rnd,x,z,h=6.5){const g=['#3d6b2c','#4a7a33','#35602b','#587f36'];b.cyl(.1,.2,h*.5,'#5a4632',x,h*.25,z,8);for(let i=0;i<9;i++){const a=rnd()*6.3,r=rnd()*h*.2;b.leaf(h*(.13+rnd()*.09),g[floor(rnd()*4)],x+cos(a)*r,h*(.52+rnd()*.38),z+sin(a)*r,.85,h>7?2:3)}}
function lampPost(b,s){b.cyl(.06,.1,7,'#7c8388',0,3.5,0,8);b.box(1.5,.08,.1,'#7c8388',s*.7,7,0);b.box(.6,.1,.24,'#d9dcd6',s*1.4,6.96,0)}

const GREY='#55585b',WHITE='#e9e9e4',YEL='#e5b91c';
class World{
  constructor(def){
    this.def=def;this.rnd=seeded(def.seed||7);this.scene=new T.Scene;this.road=new Road(def.len,def.bends);this.road.s0=-(def.pre||0)*def.speed[0][1]-5;this.b=new Bag;this.flat=new Bag;this.act=[];this.hz={};
    let s=0;this.S=[0];for(let i=0;i<def.dur*60+60;i++){s+=keys(def.speed,i/60)/60;this.S.push(s)}
  }
  s(t){if(t<0)return t*this.def.speed[0][1];const x=clamp(t*60,0,this.S.length-2),i=floor(x);return lerp(this.S[i],this.S[i+1],x-i)}
  add(o,f){this.scene.add(o);if(f)this.act.push(f);return o}
  still(o,s,lat,turn=0){this.scene.add(this.road.put(o,s,lat,turn));return o}
  // moving along a path of [time, distance, side]; the heading follows the movement
  drive(o,path,y=0,back=false){const at=t=>{const j=clamp(path.findIndex(k=>k[0]>t)-1,0,path.length-2),n=t>=path.at(-1)[0]?path.length-2:j,a=path[max(0,n-1)],b=path[n],c=path[n+1],d=path[min(path.length-1,n+2)],h=c[0]-b[0],u=(t-b[0])/h;
      const f=i=>{const mb=n?(c[i]-a[i])/(c[0]-a[0]):(c[i]-b[i])/h,mc=d!==c?(d[i]-b[i])/(d[0]-b[0]):(c[i]-b[i])/h;if(u<0)return b[i]+mb*(t-b[0]);if(u>1)return c[i]+mc*(t-c[0]);const u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[i]+(u3-2*u2+u)*h*mb+(3*u2-2*u3)*c[i]+(u3-u2)*h*mc};return[f(1),f(2)]};
    let turn=null;this.add(o,t=>{const[s,l]=at(t),[s1,l1]=at(t+.12),[s0,l0]=at(t-.12),ds=s1-s0,dl=l1-l0;if(hypot(ds,dl)>.02||turn===null)turn=hypot(ds,dl)>.004?Math.atan2(dl,ds):turn??0;this.road.put(o,s,l,turn,y)});o.at=at;return o}
  // oncoming vehicles that pass you at these times
  traffic(times,v,lat){const c=['#9b1c22','#c9cdd0','#274f86','#2b2e33','#e8e8e4'];return times.map((t,i)=>{const o=(i+this.def.seed)%4===3?van():car(c[(i+this.def.seed)%5],i%2?'estate':'hatch');return this.oncoming(o,this.s(t)+v*t,v,lat)})}
  // straight along the road with its own speed over time [[t,v],...]
  run(o,speed,s0,lat){const p=[s0];for(let i=0;i<this.def.dur*30+60;i++)p.push(p[i]+keys(speed,i/30)/30);return this.add(o,t=>{if(t<0)return this.road.put(o,s0+t*speed[0][1],lat);const x=clamp(t*30,0,p.length-2),i=floor(x);this.road.put(o,lerp(p[i],p[i+1],x-i),lat)})}
  oncoming(o,s0,v,lat=1.75,t0=0){return this.add(o,t=>this.road.put(o,s0-v*(t-t0),lat,PI))}
  walk(p,s0,v,lat,phase=0){const rate=5.2*max(.6,abs(v)/1.3);return this.add(p,t=>{this.road.put(p,s0+v*t,lat,v<0?PI:0,.12);p.pose(t*rate+phase,.45)})}
  // tarmac, kerbs, pavements, lines. half: half road width. cuts: side roads [distance, side, half width]
  street({half=3.5,pave=2.4,cuts=[],centre='dash',verge='#6d8a45',edge}={}){
    const r=this.road,L=r.len,f=this.flat;this.half=half;this.cuts=cuts;
    f.add(r.strip(-half-pave-70,half+pave+70,r.s0-40,L,-.05,-.05,4),verge);
    this.tar=r.strip(-half,half,r.s0-20,L,0);
    for(const side of[-1,1]){const my=cuts.filter(c=>c[1]===side).map(c=>[c[0],c[2]||3.2]);
      if(pave)for(const[a,b]of gaps(r.s0,L,my)){const i=half*side,o=(half+pave)*side,k=(half+.15)*side,q=(x,y,...z)=>side>0?r.strip(x,y,...z):r.strip(y,x,...z);
        f.add(q(k,o,a,b,.12),'#a3a19b');f.add(q(i,k,a,b,.121),'#c0beb8');f.add(side>0?r.strip(i,i+.001,a,b,0,.12):r.strip(i-.001,i,a,b,.12,0),'#8f8d88');
        for(let s=a+1;s<b;s+=1.8)f.add(q(k,o,s,s+.02,.124),'#8a8882')}
      for(const[c,w]of my){const m=r.m(c,side*(half+20),0);f.add(BOX,GREY,m.clone().multiply(mat(0,-.02,0,0,0,0,V(40,.05,w*2))));
        for(let i=0;i<2;i++)for(let z=-w+.4;z<w-.2;z+=.9)if((z<0)===(side>0?false:true)||true)f.add(BOX,WHITE,r.m(c+z,side*(half+.35+i*.32)).multiply(mat(0,.006,0,0,0,0,V(.16,.01,.55))));
        for(const e of[-1,1])if(pave)f.add(BOX,'#a3a19b',r.m(c+e*(w+pave/2),side*(half+pave+18)).multiply(mat(0,.05,0,0,0,0,V(36,.14,pave))))}
    }
    const dash=(l,on,off,w=.1)=>{for(let s=r.s0;s<L;s+=on+off)f.add(r.strip(l-w/2,l+w/2,s,s+on,.012),WHITE)};
    if(centre==='dash')dash(0,2,4);if(centre==='hazard')dash(0,4,2);if(centre==='lanes')dash(0,2,7,.12);
    if(edge)for(const s of[-1,1])f.add(r.strip(s*(half-.25)-.06,s*(half-.25)+.06,r.s0-20,L,.012),WHITE);
  }
  yellow(side,a,b){const f=this.flat;for(const d of[.25,.45])f.add(this.road.strip(side*(this.half-d)-.04,side*(this.half-d)+.04,a,b,.013),YEL)}
  row(side,a,b,{back=5,shops=false,wall=true}={}){const r=this.road;a=Math.min(a,r.s0);const cut=this.cuts.filter(c=>c[1]===side).map(c=>[c[0],(c[2]||3.2)+3.4]);
    for(const[s0,s1]of gaps(a,b,cut)){const n=max(1,floor((s1-s0)/6.3)),w=(s1-s0)/n;for(let i=0;i<n;i++){const s=s0+w*(i+.5),lat=side*(this.half+2.4+back),B=new Bag(r.m(s,lat,side>0?PI:0));house(B,this.rnd,w,shops&&['#1d4d3a','#7b2230','#26405f','#c28a22','#3b3b40'][floor(this.rnd()*5)]);this.b.g.push(...B.g);
        if(wall&&!shops){const W=new Bag(r.m(s,side*(this.half+2.55)));W.box(.24,.75,w-1.3,BRICK[floor(this.rnd()*5)],0,.45,-.6);if(this.rnd()<.6)W.box(.55,1.25,w-1.6,['#3c6430','#48702f'][floor(this.rnd()*2)],side*.5,.7,-.6);this.b.g.push(...W.g)}}}}
  posts(side,step=32,off=12){const c=this.cuts;for(let s=off+Math.ceil(this.road.s0/step)*step;s<this.road.len;s+=step)if(!c.some(k=>k[1]===side&&abs(k[0]-s)<5)){const B=new Bag(this.road.m(s,side*(this.half+.5)));lampPost(B,-side);this.b.g.push(...B.g)}}
  trees(side,step,d0,d1,h=6.5,a=0,b=this.road.len){if(a<=0)a=this.road.s0;for(let s=a+3;s<b;s+=step*(.6+this.rnd()*.8)){if(this.cuts.some(k=>k[1]===side&&abs(k[0]-s)<6))continue;const p=this.road.at(s,side*(this.half+d0+this.rnd()*(d1-d0)));tree(this.b,this.rnd,p.x,p.z,h*(.75+this.rnd()*.5))}}
  hedge(side,d,h,a=0,b=this.road.len){if(a<=0)a=this.road.s0;for(let s=a;s<b;s+=1.6){const p=this.road.at(s,side*(this.half+d+this.rnd()*.3));this.b.leaf(1.15,['#3f662c','#4b7432','#37592a','#557a35'][floor(this.rnd()*4)],p.x,h*.45,p.z,h/2.1,2)}}
  sign(s,lat,draw){const c=document.createElement('canvas');c.width=c.height=128;draw(c.getContext('2d'));const m=new T.Mesh(new T.PlaneGeometry(.75,.75),new T.MeshBasicMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace}),transparent:true,color:this.def.dark?'#999':'#ddd'}));this.road.put(m,s,lat,0,2.4);this.scene.add(m);const B=new Bag(this.road.m(s,lat));B.cyl(.04,.04,2.4,'#8d9397',0,1.2,-.05,8);this.b.g.push(...B.g)}
  finish(){
    const f=this.flat.mesh(matte(),false);this.scene.add(f);if(this.b.g.length)this.scene.add(this.b.mesh(matte()));
    const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),r=seeded(3);x.fillStyle='#fff';x.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const v=150+r()*105|0;x.fillStyle=`rgba(${v},${v},${v},.55)`;x.fillRect(r()*256,r()*256,1.6,1.6)}for(let i=0;i<9;i++){x.fillStyle=`rgba(60,60,64,${.04+r()*.05})`;x.beginPath();x.ellipse(r()*256,r()*256,20+r()*40,14+r()*30,0,0,7);x.fill()}
    const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=8;const p=this.tar.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)/3.2;uv[i*2+1]=p.getZ(i)/3.2}this.tar.setAttribute('uv',new T.BufferAttribute(uv,2));
    const wet=this.def.rain;const m=new T.Mesh(this.tar,new T.MeshStandardMaterial({map:tx,color:wet?'#3b3f43':'#66645f',roughness:wet?.32:.95,envMapIntensity:wet?.75:.25}));m.receiveShadow=true;m.position.y=.002;this.scene.add(m);
  }
}

// ---------- sky, used for the background and for reflections ----------
function sky(kind){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512),r=seeded(11);
  const k={day:['#3f7fc4','#8fbfe6','#dfeaf0','#7d8a78'],soft:['#8a9db0','#b3c0cb','#dde2e4','#82897c'],rain:['#474f59','#6a737c','#8f979c','#50554f']}[kind];g.addColorStop(0,k[0]);g.addColorStop(.36,k[1]);g.addColorStop(.5,k[2]);g.addColorStop(.52,k[3]);g.addColorStop(1,k[3]);x.fillStyle=g;x.fillRect(0,0,1024,512);
  const n=kind==='day'?15:26;for(let i=0;i<n;i++){const cx=r()*1024,cy=95+r()*125,w=40+r()*80;for(let j=0;j<16;j++){const px=cx+(r()-.5)*w*2,py=cy+(r()-.5)*w*.28,R=10+r()*w*.32;for(const o of[-1024,0,1024]){const q=x.createRadialGradient(px+o,py,0,px+o,py,R),a=kind==='rain'?.1:.34;q.addColorStop(0,kind==='rain'?`rgba(70,76,84,${a})`:`rgba(255,255,255,${a})`);q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(px+o-R,py-R,R*2,R*2)}}}
  const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;return t}
export {T,World,Bag,tractor,deer,signal,lollipop,addDoor,car,van,bus,lorry,person,cyclist,horse,sky,keys,clamp,lerp,ease,matte,shiny,mat,V,BOX,glow,PI,sin,cos,WHITE,seeded};
