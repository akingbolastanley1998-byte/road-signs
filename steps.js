// Theory test steps 1 to 5. r = rules to learn [picture, heading, text]; q = [question, right answer, [wrong answers], why, picture]
const STEPS=(()=>{
const box=(x,bg='#4b5157')=>`<svg viewBox="0 0 96 120" aria-hidden="true"><rect width="96" height="120" fill="${bg}"/>${x}</svg>`;
const W='#fff',Y='#ffd200',R='#e8202a',A='#ff9d00',G='#19b45a';
const kerb='<path fill="#b9bfc4" d="M0 0h20v120H0z"/><path fill="#8c9399" d="M17 0h5v120h-5z"/>';
const ln=(x,c,d)=>`<path d="M${x} 0v120" stroke="${c}" stroke-width="4" ${d?`stroke-dasharray="${d}"`:''}/>`;
const dots=(x,c)=>[12,36,60,84,108].map(y=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join('');
const studs=on=>box(`<path fill="#3d7a4a" d="M0 0h12v120H0zM84 0h12v120H84z"/>`+[[18,R],[38,W],[58,W],[78,A]].map(([x,c])=>dots(x,!on||on===c?c:'#6d747b')).join(''),'#22272b');
const slip=box(`<path fill="#3d7a4a" d="M0 0h8v120H0z"/><path fill="#22272b" d="M0 0h30v120H0z"/>${dots(32,G)}${dots(62,W)}<path d="M16 100V34M8 46l8-14 8 14" fill="none" stroke="#fff" stroke-width="4"/>`,'#22272b');
const light=(r,a,g,x='')=>box(`<rect x="28" y="8" width="40" height="104" rx="10" fill="#111"/>`+[[28,r,'#ff2b2b'],[60,a,'#ffb000'],[92,g,'#21d366']].map(([y,o,c])=>`<circle cx="48" cy="${y}" r="13" fill="${o?c:'#3a3f44'}"/>`).join('')+x,'#aebac4');
const rays='<path d="M20 48l-9-6M18 60H7M20 72l-9 6M76 48l9-6M78 60h11M76 72l9 6" stroke="#15191d" stroke-width="4"/>';
const arrow=box(`<rect x="8" y="8" width="38" height="104" rx="10" fill="#111"/><rect x="50" y="76" width="38" height="36" rx="10" fill="#111"/><circle cx="27" cy="28" r="12" fill="#ff2b2b"/><circle cx="27" cy="60" r="12" fill="#3a3f44"/><circle cx="27" cy="93" r="12" fill="#3a3f44"/><path d="M80 94H60M68 85l-9 9 9 9" fill="none" stroke="#21d366" stroke-width="5"/>`,'#aebac4');
const zebra=box(`<path d="M8 60h80" stroke="#fff" stroke-width="34" stroke-dasharray="10 8"/><path d="M14 0l-6 10 10 12-10 14M82 0l6 10-10 12 10 14M14 120l-6-10 10-12-10-14M82 120l6-10-10-12 10-14" fill="none" stroke="#fff" stroke-width="3"/>`);
const zig=c=>box(kerb+`<path d="M32 0l10 20-10 20 10 20-10 20 10 20-10 20" fill="none" stroke="${c}" stroke-width="4"/>`);
const junction=box(`<path fill="#5d8a5f" d="M0 0h20v28H0zM76 0h20v28H76zM0 92h20v28H0zM76 92h20v28H76z"/><path d="M20 28h56v64H20zM20 28l56 64M76 28L20 92M39 28l37 42M58 28l18 21M20 49l37 43M20 70l19 22M57 28L20 70M38 28L20 49M76 49L39 92M76 70L58 92" fill="none" stroke="${Y}" stroke-width="2.5"/>`);
const giveway=box(`<path fill="#5d8a5f" d="M0 48h20v72H0zM76 48h20v72H76z"/><path d="M20 50h28M20 57h28" stroke="#fff" stroke-width="4" stroke-dasharray="7 4"/><path d="M48 66v54" stroke="#fff" stroke-width="3" stroke-dasharray="12 7"/><path d="M34 112l-8-26h16z" fill="none" stroke="#fff" stroke-width="3"/>`);
const stop=box(`<path fill="#5d8a5f" d="M0 48h20v72H0zM76 48h20v72H76z"/><path d="M20 53h28" stroke="#fff" stroke-width="8"/><path d="M48 66v54" stroke="#fff" stroke-width="3" stroke-dasharray="12 7"/><text x="34" y="92" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">STOP</text>`);
const chev=box(`<path d="M34 0v120M62 0v120" stroke="#fff" stroke-width="4"/><path d="M34 26l14-14 14 14M34 52l14-14 14 14M34 78l14-14 14 14M34 104l14-14 14 14" fill="none" stroke="#fff" stroke-width="5"/>`);
const bike=box(`<path d="M10 34h76M10 74h76" stroke="#fff" stroke-width="6"/><circle cx="36" cy="58" r="8" fill="none" stroke="#fff" stroke-width="3"/><circle cx="60" cy="58" r="8" fill="none" stroke="#fff" stroke-width="3"/><path d="M36 58l8-14h12l4 14M44 44l6 14h-14" fill="none" stroke="#fff" stroke-width="3"/>`);
const fit=(t,max)=>Math.min(max,Math.floor(136/String(t).length)); // keeps tile text inside the tile
const big=(a,b,bg='#005ea8')=>box(`<text x="48" y="66" font-size="${fit(a,40)}" font-weight="800" fill="#fff" text-anchor="middle">${a}</text><text x="48" y="92" font-size="${fit(b,15)}" font-weight="600" fill="#fff" text-anchor="middle">${b}</text>`,bg);
const limit=n=>box(`<circle cx="48" cy="60" r="42" fill="#e31017"/><circle cx="48" cy="60" r="32" fill="#fff"/><text x="48" y="73" font-size="36" font-weight="800" text-anchor="middle" fill="#111">${n}</text>`,'#dfe4e8');
const nsl=box(`<circle cx="48" cy="60" r="42" fill="#111"/><circle cx="48" cy="60" r="40" fill="#fff"/><path d="M22 91 74 29" stroke="#111" stroke-width="13"/>`,'#dfe4e8');
const round=box(`<circle cx="48" cy="60" r="38" fill="#4b5157"/><circle cx="48" cy="60" r="16" fill="#5d8a5f"/><path d="M34 98h28v22H34zM34 0h28v22H34z" fill="#4b5157"/><path d="M41 118v-14" stroke="${Y}" stroke-width="6"/><path d="M80 52a33 33 0 0 1-12 34M64 82l3 6 7 0" fill="none" stroke="#fff" stroke-width="4"/>`,'#5d8a5f');
const cross=box(`<path fill="#5d8a5f" d="M0 0h30v42H0zM66 0h30v42H66zM0 78h30v42H0zM66 78h30v42H66z"/><text x="48" y="72" font-size="36" font-weight="800" fill="#fff" text-anchor="middle">?</text>`);
const redx=box('<rect x="12" y="24" width="72" height="72" rx="6" fill="#111"/><path d="M28 40l40 40M68 40 28 80" stroke="#ff2b2b" stroke-width="9"/>','#aebac4');
const sos=box(`<rect x="8" y="14" width="80" height="92" rx="6" fill="#005ea8" stroke="#fff" stroke-width="3"/><rect x="20" y="28" width="56" height="34" rx="4" fill="#ff8a00"/><text x="48" y="53" font-size="22" font-weight="800" fill="#111" text-anchor="middle">SOS</text><path d="M48 70v24M39 85l9 10 9-10" fill="none" stroke="#fff" stroke-width="5"/>`,'#dfe4e8');
const lanes=box(ln(8,W)+ln(34,W,'12 10')+ln(60,W,'12 10')+ln(88,W)+`<rect x="13" y="62" width="17" height="34" rx="5" fill="${Y}"/><path d="M21 52V22M14 32l7-11 7 11" fill="none" stroke="${Y}" stroke-width="4"/>`);
const P=box('<rect x="14" y="26" width="68" height="68" rx="6" fill="#005ea8"/><text x="48" y="78" font-size="52" font-weight="800" fill="#fff" text-anchor="middle">P</text>','#dfe4e8');
const bikegap=box(ln(6,W)+`<rect x="60" y="40" width="24" height="46" rx="7" fill="${Y}"/><path d="M18 44v38" stroke="#fff" stroke-width="5"/><circle cx="18" cy="62" r="6" fill="#fff"/><path d="M27 63h28M33 57l-6 6 6 6M49 57l6 6-6 6" fill="none" stroke="#fff" stroke-width="3"/>`);
const one=(c,n)=>box(kerb+ln(30,c)+(n>1?ln(39,c):''));
const steps=[
{n:'Colours and lines on the road',s:'Studs, yellow and red lines, zigzags, boxes',
hook:'Red is the left edge, amber is the middle barrier. The more paint there is, the stricter the rule.',
r:[
[studs(),'Studs, from left to right','<b>Red</b> on the left edge. <b>White</b> between lanes. <b>Amber</b> by the central reservation, on your right.'],
[slip,'Green studs','Green means go off or come on. They mark slip roads and lay-bys. Green and yellow studs together mean a temporary layout, such as road works.'],
[box(ln(48,W,'30 8')),'Long dashes, short gaps','Danger ahead. When the white dashes get longer, a hazard is coming.'],
[box(ln(43,W)+ln(53,W,'16 12')),'Solid white line on your side','Don\'t cross it, except to turn into a side road or property, or to pass something stationary or very slow. If the line nearest you is broken, you may cross when it is safe.'],
[chev,'Stripes or arrowheads','They keep traffic apart. Solid edge: enter only in an emergency. Broken edge: only if necessary and safe.'],
[one(Y,2),'Yellow lines','Yellow says <b>no waiting</b>. Two lines means at any time. One line means at the times on the sign.'],
[one(R,2),'Red lines','Red is stricter: <b>no stopping</b>. Two lines means at any time.'],
[zig(W),'Zigzags','White zigzags are by a crossing: never park, never overtake the front vehicle. Yellow zigzags are by a school: keep clear.'],
[junction,'Yellow box','Don\'t enter until your exit is clear. One exception: turning right, when only oncoming traffic is stopping you.'],
[giveway,'Broken lines across the road','Give way. A single thick solid line means stop, every time.']],
q:[
['On a motorway, where are the amber studs?','On the right-hand edge, by the central reservation',['On the left-hand edge of the road','Between the lanes','Where slip roads join and leave'],'Amber is by the middle barrier. Red is on the left edge.',studs(A)],
['What colour are the studs on the left edge of a motorway?','Red',['Amber','Green','White'],'Red marks the left edge. Don\'t drift over it.'],
['What do the white studs show here?','The lines between lanes',['The left edge of the road','The central reservation','The start of a slip road'],'White studs sit between lanes, or mark the middle of the road.',studs(W)],
['You see green studs at the side of a dual carriageway. What are they marking?','The edge at a slip road or lay-by',['The central reservation','The line between two lanes','A cycle lane'],'Green means you can go off or come on there.',slip],
['What do green and yellow studs together mean?','A temporary layout, such as road works',['A bus lane that is open to cars','The end of the motorway','A lay-by with a telephone'],'They mark lanes that have been moved for a while.'],
['Double white lines run along the middle. The line nearest you is solid. What does it mean?','You must not cross it, apart from a few exceptions',['You may cross it to overtake any car','You may cross it only in daylight','You may park beside it for ten minutes'],'Only the line nearest you matters. Solid means stay on your side.',box(ln(43,W)+ln(53,W,'16 12'))],
['The white dashes in the middle become longer, with smaller gaps. Why?','There is a hazard ahead',['You may now overtake freely','The speed limit is going up','A bus lane is starting'],'Long dashes warn of danger, such as a bend or junction.',box(ln(48,W,'30 8'))],
['An area has white arrowheads with solid white edges. When may you drive on it?','Only in an emergency',['When you want to overtake','When traffic is queuing','When turning round'],'Solid edge means keep out unless it is an emergency.',chev],
['What do double yellow lines mean?','No waiting at any time, unless signs say otherwise',['No waiting on weekdays only','No stopping, even to load','Parking for residents only'],'Yellow is about waiting. Two lines means at any time.',one(Y,2)],
['What do double red lines mean?','No stopping at any time',['No waiting in the evening','Loading vehicles only','Parking for 20 minutes'],'Red is stricter than yellow. Red says no stopping at all.',one(R,2)],
['When may you stop on white zigzag lines to park?','Never',['When dropping off a passenger','At night','When the crossing is empty'],'Parked cars there hide people who are crossing.',zig(W)],
['You are going straight on. When may you enter this yellow box?','When your exit is clear',['When the light has just turned green','When the car in front enters','When nobody is behind you'],'Check there is space for you on the other side first.',junction],
['You are turning right and only oncoming traffic is stopping you. May you wait in the yellow box?','Yes, if your exit is clear',['No, never wait in the box','Only if you use hazard lights','Only when the lights are red'],'Turning right is the one time you may wait inside the box.',junction],
['There is one solid white line across the end of your road and a Stop sign. What must you do?','Stop behind the line, even if the road is clear',['Slow down and go if it is clear','Give way only to buses','Stop only if a car is coming'],'Solid line means stop every time. Broken lines mean give way.',stop],
['What do these lines across the end of your road mean?','Give way to traffic on the main road',['Stop every time','You have priority','No entry'],'Broken lines: you can keep moving if the main road is clear.',giveway],
['There are yellow marks painted on the kerb. What is limited?','Loading and unloading',['Speed','Overtaking','Turning round'],'Marks on the kerb are about loading. Lines on the road are about waiting.'],
['The lights are red and there is a bicycle box marked on the road. Where must you stop?','At the first white line you reach',['At the second white line','Inside the bicycle box','Level with the traffic light'],'The box is for cyclists. Cars and motorbikes stop behind it.',bike]]},
{n:'Traffic lights and crossings',s:'What each light means and who may cross',
hook:'Only green means go, and only if the way is clear. Every other light starts with “stop”, except flashing amber.',
r:[
[light(1,0,0),'Red','Stop behind the line.'],
[light(1,1,0),'Red and amber','Still stop. Get ready, but don\'t move until green.'],
[light(0,0,1),'Green','Go only if the way is clear. Give way to people who are already crossing.'],
[light(0,1,0),'Amber alone','Stop. Carry on only if you have crossed the line, or are so close that stopping could cause a crash.'],
[arrow,'Green arrow','You may go in the direction of the arrow only, even if the main light is red.'],
[light(0,1,0,rays),'Flashing amber','Only at a pelican crossing. Give way to people on the crossing. If it is empty, go carefully.'],
[zebra,'Zebra crossing','No lights. Give way to people waiting to cross, and to people already on it.'],
[big('2 can','cross'),'Remember the names','<b>Toucan:</b> “two can” cross, walkers and cyclists. <b>Pelican:</b> has flashing amber. <b>Puffin:</b> sensors watch the people, and there is no flashing amber.'],
[box('<rect x="8" y="34" width="80" height="50" rx="10" fill="#111"/><circle cx="29" cy="59" r="15" fill="#ff2b2b"/><circle cx="67" cy="59" r="15" fill="#5a1717"/>','#aebac4'),'Two flashing red lights','Stop. You see these at level crossings, lifting bridges, airfields and fire stations.']],
q:[
['What must you do at this light?','Stop, and wait for green',['Go if the road is clear','Go, but slowly','Speed up before it turns red'],'Red and amber together still means stop.',light(1,1,0)],
['Which light comes on after red and amber?','Green',['Red','Amber alone','Flashing amber'],'The order is red, red and amber, green, amber, then red again.',light(1,1,0)],
['Which light comes on after green?','Amber alone',['Red and amber','Red','Flashing amber'],'Green, then amber alone, then red.',light(0,0,1)],
['The light is amber alone and you can stop safely. What should you do?','Stop at the line',['Carry on at the same speed','Speed up','Sound your horn and go'],'Amber means stop, unless you have crossed the line or stopping could cause a crash.',light(0,1,0)],
['The light is green but the road ahead is blocked. What should you do?','Wait until the way is clear',['Go, because it is green','Move up and wait in the junction','Sound your horn'],'Green means go only if the way is clear.',light(0,0,1)],
['The main light is red, with a green arrow pointing left. What may you do?','Go left if it is clear',['Go in any direction','Go straight on slowly','Nothing until the red light goes out'],'The arrow lets you go its way only.',arrow],
['You are at a pelican crossing and amber is flashing. What must you do?','Give way to people on the crossing',['Stop until it turns green','Go at once, people must wait','Flash your lights and go'],'Flashing amber: people on the crossing go first. If it is empty, go carefully.',light(0,1,0,rays)],
['Who is a pegasus crossing for?','Horse riders',['Cyclists only','School children only','Trams'],'It is also called an equestrian crossing.'],
['Which crossing has a flashing amber light?','Pelican',['Puffin','Toucan','Zebra'],'Puffin and toucan lights follow the normal order.'],
['Who can use a toucan crossing?','Walkers and cyclists',['Walkers only','Horse riders only','Cyclists and buses'],'Toucan: “two can” cross.'],
['Someone is waiting at a zebra crossing. What should you do?','Give way and let them cross',['Carry on, they must wait','Wave them across','Sound your horn to warn them'],'Give way to people waiting. Don\'t wave, because another driver may not stop.',zebra],
['A car has stopped at a crossing in front of you. What must you not do?','Overtake it',['Stop behind it','Leave a gap','Look for people crossing'],'It may be hiding someone who is crossing.',zebra],
['Your light turns green but an older person is still crossing. What should you do?','Wait patiently until they are across',['Drive slowly around them','Rev your engine','Sound your horn'],'People still crossing go first, even on green.'],
['All the traffic lights at a junction are broken. What should you do?','Go very carefully, as nobody has priority',['Go first if you are on the wider road','Drive as if the light were green','Turn round, the junction is closed'],'Treat it like a junction with no markings.'],
['Red lights are flashing at a level crossing. What must you do?','Stop behind the line',['Cross quickly','Cross if you can\'t see a train','Slow down and carry on'],'Two flashing red lights always mean stop.'],
['The train has gone but the red lights keep flashing. What should you do?','Keep waiting, another train may be coming',['Drive around the barrier','Cross slowly','Call the police'],'Wait until the lights go off and the barriers open.'],
['Traffic is queuing over a crossing ahead. Where should you wait?','Before the crossing, keeping it clear',['On the crossing','On the zigzag lines, to park','Beside the queue'],'Don\'t enter a crossing unless you can clear it completely.',zebra]]},
{n:'Numbers to memorise',s:'Speed limits, stopping distances, gaps',
hook:'Limits go 30, 60, 70. Gaps go 2 seconds dry, 4 wet, 20 on ice.',
r:[
[limit(30),'Street lights: 30','A road with street lights is 30 mph unless signs say otherwise. In Wales it is 20.'],
[nsl,'National limit: 60 or 70','The white sign with a black stripe. <b>Single road: 60. Dual carriageway: 70. Motorway: 70.</b>'],
[big('−10','with a trailer'),'Towing: take off 10','50 on a single road. 60 on a dual carriageway or motorway.'],
[big('23 m','at 30 mph'),'Stopping at 30','9 thinking + 14 braking = <b>23 metres</b>.'],
[big('96 m','at 70 mph'),'Stopping at 70','21 thinking + 75 braking = <b>96 metres</b>.'],
[big('× 2, 2½','start at 20 mph'),'The trick for all of them, in feet','Multiply 20 by 2. Then add a half for each 10 mph.<br>20 × 2 = 40<br>30 × 2½ = 75<br>40 × 3 = 120<br>50 × 3½ = 175<br>60 × 4 = 240<br>70 × 4½ = 315<br>In metres: 12, 23, 36, 53, 73, 96.'],
[big('2 sec','dry road'),'The gap in front','“Only a fool breaks the two-second rule.” <b>Double it when wet: 4 seconds. Ice: up to ten times.</b>'],
[big('10 m','from a junction'),'Parking','Don\'t park within 10 metres of a junction.'],
[bikegap,'Passing people','<b>Bike:</b> at least 1.5 metres, up to 30 mph. <b>Horse:</b> at least 2 metres and under 10 mph.']],
q:[
['What is the speed limit for a car on this road type: single carriageway, national limit?','60 mph',['50 mph','70 mph','40 mph'],'Single road 60, dual carriageway 70.',nsl],
['What is the national speed limit for a car on a dual carriageway?','70 mph',['60 mph','50 mph','80 mph'],'Two separate roads with a barrier or strip between them: 70.',nsl],
['What is the top speed for a car on a motorway?','70 mph',['60 mph','80 mph','75 mph'],'It is 70 unless signs show a lower limit.'],
['You are in England. There are street lights but no speed signs. What is the limit?','30 mph',['40 mph','20 mph','60 mph'],'Street lights mean 30 unless signs say otherwise. In Wales it is 20.'],
['You are towing a trailer on a motorway. What is your limit?','60 mph',['70 mph','50 mph','55 mph'],'Take 10 off the normal 70.'],
['You are towing a caravan on a single carriageway with the national limit. What is your limit?','50 mph',['60 mph','40 mph','70 mph'],'Take 10 off the normal 60.'],
['What is the overall stopping distance at 30 mph on a dry road?','23 metres (75 feet)',['12 metres (40 feet)','36 metres (118 feet)','53 metres (175 feet)'],'30 × 2½ = 75 feet, which is 23 metres.'],
['What is the overall stopping distance at 70 mph on a dry road?','96 metres (315 feet)',['73 metres (240 feet)','53 metres (175 feet)','120 metres (394 feet)'],'70 × 4½ = 315 feet, which is 96 metres.'],
['What is the overall stopping distance at 50 mph on a dry road?','53 metres (175 feet)',['36 metres (118 feet)','73 metres (240 feet)','23 metres (75 feet)'],'50 × 3½ = 175 feet, which is 53 metres.'],
['What is the overall stopping distance at 60 mph on a dry road?','73 metres (240 feet)',['53 metres (175 feet)','96 metres (315 feet)','36 metres (118 feet)'],'60 × 4 = 240 feet, which is 73 metres.'],
['What is the smallest gap to leave on a dry, fast road?','Two seconds',['One second','Four seconds','Ten seconds'],'“Only a fool breaks the two-second rule.”'],
['It is raining. What gap should you leave?','At least four seconds',['Two seconds','One second','Three seconds'],'Double the gap in the wet.'],
['How much longer can it take to stop on ice?','Up to ten times longer',['Twice as long','Three times longer','No longer, if you brake hard'],'Wet is double. Ice is up to ten times.'],
['How close to a junction may you park, if there is no marked space?','No closer than 10 metres',['No closer than 2 metres','No closer than 5 metres','No closer than 25 metres'],'Parking closer blocks the view for everyone.'],
['How much space should you leave when passing a cyclist at 30 mph or less?','At least 1.5 metres',['At least 0.5 metres','At least 1 metre','No fixed space'],'Leave more if you are going faster.',bikegap],
['How should you pass a horse?','Under 10 mph, leaving at least 2 metres',['At 20 mph, leaving 1 metre','At 30 mph, leaving 2 metres','Quickly, with a short horn'],'Slow and wide. Horses scare easily.']]},
{n:'Rules of the road',s:'Who goes first, roundabouts, overtaking, parking',
hook:'If you are changing direction or can\'t see, you wait. At a roundabout, give way to the right.',
r:[
[round,'Roundabout','Give way to traffic from your right, unless signs or lights say otherwise.'],
[big('L or R','signal'),'Signals on a roundabout','<b>First exit:</b> signal left, stay left. <b>Straight on:</b> no signal at first. <b>Right:</b> signal right, keep right. Always signal left after you pass the exit before yours.'],
[cross,'Crossroads with no signs','Nobody has priority. Slow down and be ready to stop.'],
[big('Walkers','go first'),'Turning into a side road','Give way to people crossing it, or waiting to cross it.'],
[big('Can\'t see?','Don\'t pass','#b8121b'),'Overtaking','Don\'t overtake near a bend, the top of a hill, a junction, a humpback bridge or a level crossing.'],
[big('← or →','one-way'),'One-way street','You may pass on either side. On other roads, pass on the right. You may pass on the left if the car ahead is signalling right and there is room.'],
[P,'Parking','Not near a bend, the top of a hill, a school entrance, a bus stop, or opposite a traffic island. At night, face the same way as the traffic.'],
[big('▲ away','▼ to kerb'),'Parking on a hill','Facing up: turn the wheels <b>away</b> from the kerb. Facing down: turn them <b>towards</b> the kerb.'],
[big('Reverse','into, not out'),'Reversing','Never reverse from a side road into a main road.'],
[big('MSM','every move'),'Before you turn, change lane or stop','Check your mirrors, signal, then manoeuvre. The manoeuvre has three parts: position, speed, look.']],
q:[
['Who do you give way to at a roundabout?','Traffic from your right',['Traffic from your left','Traffic behind you','Nobody, if you are going straight on'],'Unless signs or lights say something different.',round],
['When should you signal left to leave a roundabout?','After you pass the exit before yours',['As you join the roundabout','After you have left it','Only if a car is behind you'],'Too early and others think you are taking the exit before.',round],
['You are taking the first exit at a roundabout. What should you do?','Signal left and stay in the left lane',['Signal right and keep right','Don\'t signal','Use the middle lane'],'Left exit, left signal, left lane, unless signs say otherwise.',round],
['A crossroads has no signs or lines. Who has priority?','Nobody',['Traffic from the right','The bigger vehicle','Whoever is going straight on'],'Take great care and be ready to stop.',cross],
['You are turning left. Someone is waiting to cross the road you are turning into. What should you do?','Give way to them',['Turn before they step out','Sound your horn','Wave them back'],'People crossing or waiting to cross go before turning traffic.'],
['Where may you overtake on a one-way street?','On either side',['On the right only','On the left only','Nowhere'],'This is one of the most-missed questions. Both sides are allowed.'],
['On a two-way road, when may you overtake on the left?','When the car ahead is signalling right and there is room',['When the car ahead is too slow','When you are in a hurry','When there is a cycle lane'],'You can also pass on the left if the queue on your right is slower.'],
['Which place is unsafe for overtaking?','Just before the top of a hill',['On a long straight road','On a dual carriageway','In a one-way street'],'If you can\'t see what is coming, don\'t overtake.'],
['You are turning right into a side road. Oncoming traffic is close. What should you do?','Wait for a safe gap',['Turn quickly and cut the corner','Flash your lights and turn','Edge into their lane'],'You are crossing their path, so you wait.'],
['You want to cross a dual carriageway. The middle gap is too short for your car. What should you do?','Wait until you can cross both sides in one go',['Cross half and stop in the middle','Reverse into the middle','Turn left every time'],'Don\'t leave part of your car sticking out.'],
['Which way should you face when you park on the road at night?','The same way as the traffic',['Against the traffic','Either way','Towards the kerb'],'Your red reflectors at the back then show other drivers you are there.',P],
['When must you leave parking lights on at night?','On a road with a limit over 30 mph',['On every road','Only on a one-way street','Only when it rains'],'Faster roads need lights on parked cars.',P],
['Where should you not park?','Opposite a traffic island',['In a marked bay','In a car park','On your own drive'],'The road is already narrow there. You would block it.',P],
['You park facing downhill, beside a kerb. Which way should you turn the wheels?','Towards the kerb',['Away from the kerb','Straight ahead','It makes no difference'],'If the brake fails, the kerb stops the car. Facing uphill, turn them away.'],
['You are in a side road and want to join the main road. What must you not do?','Reverse out into the main road',['Stop at the line','Look both ways twice','Wait for a gap'],'Reverse into a side road or drive, never out onto a main road.'],
['How should you open your car door by the road?','Use the hand furthest from the door',['Push it open quickly','Use the hand nearest the door','Open it, then look'],'It turns your body, so you look over your shoulder and see bikes.'],
['What does MSM stand for?','Mirrors, Signal, Manoeuvre',['Mirrors, Speed, Manoeuvre','Move, Signal, Mirrors','Mirrors, Stop, Move'],'Mirrors always come first, before you signal.'],
['The manoeuvre part of MSM is split into PSL. What is PSL?','Position, Speed, Look',['Position, Signal, Look','Park, Stop, Leave','Position, Stop, Lights'],'Get in the right place, set your speed, then look before you go.']]},
{n:'Motorways',s:'Lanes, red X, emergency areas, breakdowns',
hook:'Keep left unless you are overtaking. Never reverse, never stop, and never drive under a red X.',
r:[
[lanes,'Keep left','Drive in the left lane when it is clear. The other lanes are for overtaking.'],
[big('Join','= match speed'),'Joining','Match the speed of traffic in the left lane and give way to it.'],
[redx,'Red X','The lane is closed. Don\'t drive in it.'],
[limit(50),'Limit over the lane','A number in a red ring is the law, not advice.'],
[sos,'Emergency area','Blue sign with an orange SOS phone. Emergencies only. You must use the phone before you rejoin.'],
[big('Missed it?','Next exit'),'Missed your exit','Carry on to the next one. Never reverse, and never turn round.'],
[big('Get out','on the left'),'Breaking down','Stop as far left as you can. Hazard lights on. Get out on the side away from traffic and call for help. <b>Never use a warning triangle on a motorway.</b>'],
[big('Stuck?','999','#b8121b'),'Can\'t get out safely','Stay in the car, seat belts on, hazard lights on, and call 999.'],
[big('L + ADI','dual controls'),'Learners','Only with an approved instructor, in a car with L plates and dual controls.']],
q:[
['The motorway is clear. Which lane should you drive in?','The left lane',['The middle lane','The right lane','Any lane'],'Go back to the left after you overtake.',lanes],
['What is the right-hand lane of a three-lane motorway for?','Overtaking',['Fast cars only','Normal driving','Emergency vehicles only'],'Move back to the left when it is safe.',lanes],
['You see this sign over your lane. What must you do?','Move out of that lane, it is closed',['Slow down and stay in it','Stop under the sign','Use it only to overtake'],'Red X: never drive in that lane.',redx],
['You are joining a motorway from a slip road. What should you do?','Match the traffic speed and give way to it',['Stop at the end of the slip road every time','Join first, traffic must let you in','Drive on the hard shoulder until there is a gap'],'Traffic already on the motorway goes first.'],
['You miss your exit on a motorway. What should you do?','Carry on to the next exit',['Reverse along the hard shoulder','Turn round at a gap in the middle','Stop and call for help'],'Never reverse on a motorway, not even on the slip road.'],
['When may you use an emergency area?','Only in an emergency',['To make a phone call','To let the children rest','To check your map'],'For a rest or a call, leave at the next exit or services.',sos],
['You stopped in an emergency area. What must you do before you rejoin?','Use the emergency telephone',['Reverse to build up speed','Flash your lights and go','Wait for ten minutes'],'They may need to close a lane so you can leave safely.',sos],
['Your car breaks down on a motorway. Should you put out a warning triangle?','No, never on a motorway',['Yes, 45 metres behind','Yes, 100 metres behind','Only at night'],'It is too dangerous to walk on the motorway.'],
['You have stopped on the hard shoulder. Which door should you leave by?','The one furthest from traffic',['The driver\'s door','The one nearest traffic','Stay in, always'],'In the UK that is usually the left side.'],
['You broke down in a live lane and can\'t get out safely. What should you do?','Keep your belt on, hazard lights on, call 999',['Run across to the middle','Stand behind the car','Try to repair it'],'If you can\'t leave safely, stay in and call the police.'],
['There is a number in a red ring above your lane. What is it?','A limit you must obey',['Advice only','The lowest speed allowed','The distance to the next exit'],'Red ring means don\'t: don\'t go faster than this.',limit(50)],
['You are towing a trailer on a three-lane motorway. Which lane must you normally not use?','The right-hand lane',['The left lane','The middle lane','You can use them all'],'Trailers stay out of the right-hand lane.',lanes],
['When can you drive on the hard shoulder as a normal lane?','When a speed limit is shown above it',['When traffic is slow','When you are leaving soon','At any time in the day'],'A red X or a blank sign means it is for emergencies only.'],
['Who may use a motorway?','A learner in a dual-control car with an approved instructor',['A cyclist','A learner with a parent','A person riding a horse'],'Learners need an approved instructor, L plates and dual controls.'],
['All lanes are queuing and the lane on your right is moving slower than yours. May you pass on the left?','Yes, stay in your lane and keep pace with it',['No, stop until they pass','Yes, and weave between lanes','Only on the hard shoulder'],'In queues you may keep up with your own lane. Don\'t change lanes to pass on the left.'],
['You feel tired on a motorway. What should you do?','Leave at the next exit or services and rest',['Stop on the hard shoulder and sleep','Stop in an emergency area','Drive faster to get home'],'Open a window for now, but only a proper stop fixes it.']]}
];
// Memory words. For each step: rule number -> [words, numbers of the questions that show them after an answer]
const words=[
{0:['moto<b>RWAY</b>, going left to right: <b>R</b>ed, <b>W</b>hite, <b>A</b>mber. Then <b>Y</b> for “yes, you can leave or join”, which is green.',[0,1,2,3]],
2:['Longer line, danger sign.',[6]],3:['<b>S</b>olid: <b>s</b>tay on your side.',[5]],
5:['yello<b>W</b>: no <b>W</b>aiting.',[8]],6:['re<b>D</b>: <b>D</b>on\'t stop.',[9]],7:['<b>Z</b>igzag: <b>z</b>ero parking.',[10]],
8:['<b>BOX</b>: <b>B</b>locked? Stay <b>O</b>utside. E<b>X</b>it clear? Go.',[11,12]],9:['<b>S</b>olid line across the road: <b>s</b>top.',[13]]},
{3:['<b>A</b>mber <b>a</b>lone: <b>a</b>pply the brakes.',[3]],5:['<b>PELICON</b>: <b>PE</b>destrian <b>LI</b>ght <b>CON</b>trolled. It is the one with the flashing amber light.',[6,8]],
6:['<b>Z</b>ebra: <b>z</b>ero traffic lights.',[10]],7:['<b>Tou</b>can: <b>two can</b> cross. <b>Pegasus</b> is a flying horse: that crossing is for horse riders.',[7,9]],8:['Two flashing red, stop dead.',[14]]},
{1:['<b>SI</b>ngle road: <b>si</b>xty. The others are 70.',[0,1,2]],2:['<b>TOW</b>: <b>T</b>en <b>O</b>ff <b>W</b>hen towing.',[4,5]],
6:['<b>2, 4, 20</b>: dry, wet, ice.',[10,11,12]],7:['<b>T</b> junction: <b>t</b>en metres.',[13]]},
{0:['<b>R</b>oundabout: give way to the <b>r</b>ight.',[0]],2:['<b>No</b> signs: <b>no</b>body first.',[3]],
4:['<b>BBC</b>: <b>B</b>ends, <b>B</b>rows (hilltops) and bridges, <b>C</b>rossings and crossroads. Don\'t pass at any of them.',[7]],
5:['One way, both sides OK.',[5]],7:['Facing up: “up, up and <b>away</b>”. Facing <b>d</b>own: wheels <b>d</b>rop to the kerb.',[13]],8:['Reverse <b>in</b>, drive <b>out</b>.',[14]],6:['<b>SCALP</b>: <b>S</b>afe, <b>C</b>onvenient <b>A</b>nd <b>L</b>egal <b>P</b>lace.',[12]],9:['<b>MSM</b>: <b>M</b>irrors, <b>S</b>ignal, <b>M</b>anoeuvre. Then <b>PSL</b>: <b>P</b>osition, <b>S</b>peed, <b>L</b>ook.',[16,17]]},
{0:['<b>O</b>ther lanes are for <b>o</b>vertaking.',[0,1]],1:['<b>JOIN</b>: <b>J</b>udge the speed, <b>O</b>thers go first, then <b>IN</b> to the gap.',[3]],
2:['<b>X</b>: e<b>X</b>it that lane.',[2]],4:['<b>SOS</b>: <b>S</b>top <b>O</b>nly if <b>S</b>erious.',[5,6]],5:['Missed it? Forget it. Next exit.',[4]],
6:['<b>LEFT</b>: <b>L</b>eft side, <b>E</b>mergency (hazard) lights on, <b>F</b>ar from traffic, <b>T</b>elephone.',[7,8]],7:['<b>B</b>elt on, lights <b>b</b>linking, 999.',[9]]}];
words.forEach((w,i)=>Object.entries(w).forEach(([k,[t,qs]])=>{steps[i].r[k][3]=t;for(const n of qs)steps[i].q[n][5]=t}));
return steps})();
