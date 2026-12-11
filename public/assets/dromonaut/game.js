(() => {
  'use strict';
  const canvas = document.querySelector('#game');
  const ctx = canvas.getContext('2d', { alpha: false });
  const W = canvas.width, H = canvas.height, TAU = Math.PI * 2;
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x,y,w,h,r){r=Math.min(r,w/2,h/2);this.beginPath();this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();return this};
  }
  const teams = [
    {name:'TOMEY GENERAL',short:'TOMEY',number:8,color:'#d60d30',logo:'tomey',slogan:'The parent company. Built to lead.',skill:1},
    {name:'ALL BY DEVOLL',short:'DEVOLL',number:2,color:'#f5b91b',logo:'devoll',slogan:'Keeping Manistee County moving!',skill:.64},
    {name:'CHANCE 2 FURNITURE',short:'CHANCE 2',number:3,color:'#8225c7',logo:'chance',slogan:'Giving good furniture a second chance.',skill:.60},
    {name:'ISAIZ COMPUTER SERVICES',short:'COMPUTER',number:4,color:'#04bdbe',logo:'computer',slogan:'Computer services from the Tomey family.',skill:.67},
    {name:'FANTASTIC TALES',short:'FANTASTIC',number:5,color:'#b5bcc4',logo:'fantastic',slogan:'Adventure is only a story away.',skill:.72},
    {name:'WGM RADIO',short:'WGM RADIO',number:6,color:'#ff5975',logo:'wgm',slogan:'Tune in to a different era.',skill:.62}
  ];
  const logos = Object.fromEntries(teams.map(t => { const im=new Image(); im.src=`assets/logos/${t.logo}.png`; return [t.logo,im]; }));
  const keys = Object.create(null);
  const state = {scene:'title',menu:0,selection:0,difficulty:1,sponsor:1,elapsed:0,speed:0,playerDistance:0,lane:0,laneTarget:0,shake:0,finishHold:0,particles:[],cars:[],results:[],flash:0,last:0};
  const lapsToWin=10, lapLength=2700, TOTAL=lapLength*lapsToWin;
  const menuItems=['START RACE','DIFFICULTY: NORMAL','HOW TO PLAY'];
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,t)=>a+(b-a)*t;
  const mod=(n,m)=>((n%m)+m)%m;
  const rand=(a,b)=>a+Math.random()*(b-a);
  const color=(t,a=1)=>{let c=t.replace('#','');let n=parseInt(c,16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
  function roundRect(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
  function label(s,x,y,size=18,fill='#f1f4ef',align='left',weight=700){ctx.fillStyle=fill;ctx.textAlign=align;ctx.textBaseline='top';ctx.font=`${weight} ${size}px Inter,system-ui,sans-serif`;ctx.fillText(s,x,y)}
  function center(s,y,size=18,fill='#f1f4ef',weight=700){label(s,W/2,y,size,fill,'center',weight)}
  function panel(x,y,w,h,fill='#0a1821d9',stroke='#ffffff24',r=12){roundRect(x,y,w,h,r,fill,stroke)}
  function logo(t,x,y,size){const im=logos[t.logo];if(im&&im.complete&&im.naturalWidth){ctx.save();ctx.beginPath();ctx.arc(x+size/2,y+size/2,size/2,0,TAU);ctx.clip();ctx.drawImage(im,x,y,size,size);ctx.restore();ctx.lineWidth=2;ctx.strokeStyle='#ffffff50';ctx.beginPath();ctx.arc(x+size/2,y+size/2,size/2-1,0,TAU);ctx.stroke()}else{ctx.fillStyle=t.color;ctx.beginPath();ctx.arc(x+size/2,y+size/2,size/2,0,TAU);ctx.fill();label(String(t.number),x+size/2,y+size/3,size/3,'#fff','center',900)}}
  function gradient(y1,y2,c1,c2){const g=ctx.createLinearGradient(0,y1,0,y2);g.addColorStop(0,c1);g.addColorStop(1,c2);return g}
  function titleBackdrop(){ctx.fillStyle=gradient(0,H,'#071622','#1b4040');ctx.fillRect(0,0,W,H);const sky=ctx.createLinearGradient(0,0,0,340);sky.addColorStop(0,'#112a3a');sky.addColorStop(.55,'#34727a');sky.addColorStop(1,'#f5a351');ctx.fillStyle=sky;ctx.fillRect(0,0,W,315);
    for(let i=0;i<11;i++){const x=((i*127+state.elapsed*8)%1200)-100,y=70+(i*61)%150;ctx.fillStyle='rgba(239,246,234,.09)';ctx.beginPath();ctx.ellipse(x,y,72,15,0,0,TAU);ctx.fill()}
    ctx.fillStyle='#263c3e';ctx.beginPath();ctx.moveTo(0,310);for(let x=0;x<=W;x+=80)ctx.lineTo(x,240+Math.sin(x*.013)*28+Math.cos(x*.023)*14);ctx.lineTo(W,360);ctx.lineTo(0,360);ctx.fill();ctx.fillStyle='#17604b';ctx.fillRect(0,320,W,220);
    roadPoly(460,278,120,520,500,760,'#3d4549');roadPoly(460,278,10,520,500,760,'#e0d4b8');roadPoly(460,278,4,520,500,760,'#334b50');
    for(let i=0;i<12;i++)tree((i*113+state.elapsed*45)%1100-70,292+(i%3)*27,.5+(i%4)*.12,'#1a483e');
  }
  function roadPoly(cxTop,yTop,halfTop,cxBottom,yBottom,halfBottom,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(cxTop-halfTop,yTop);ctx.lineTo(cxTop+halfTop,yTop);ctx.lineTo(cxBottom+halfBottom,yBottom);ctx.lineTo(cxBottom-halfBottom,yBottom);ctx.closePath();ctx.fill()}
  function tree(x,y,s,tone){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#563c2e';ctx.fillRect(-4,0,8,30);ctx.fillStyle=tone;for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(0,-53+j*18);ctx.lineTo(-25,5+j*8);ctx.lineTo(25,5+j*8);ctx.closePath();ctx.fill()}ctx.restore()}
  function car(x,y,scale,t,angle=0,number=t.number){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    ctx.shadowColor='#02070a';ctx.shadowBlur=18;ctx.shadowOffsetY=8;
    roundRect(-45,-66,90,126,25,'#10171b','#d6e0dd55');ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    const body=ctx.createLinearGradient(-45,-20,45,30);body.addColorStop(0,t.color);body.addColorStop(.5,t.color);body.addColorStop(1,'#11161b');
    ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(-42,35);ctx.lineTo(-39,-23);ctx.quadraticCurveTo(-34,-42,-21,-49);ctx.lineTo(-15,-63);ctx.quadraticCurveTo(0,-70,17,-61);ctx.lineTo(34,-44);ctx.lineTo(41,-16);ctx.lineTo(43,34);ctx.quadraticCurveTo(0,54,-42,35);ctx.closePath();ctx.fill();
    roundRect(-22,-53,44,30,9,'#8ed4de','#d9fbff88',1);roundRect(-26,-18,52,43,11,'#f5f0df','#ffffff55',1);label(String(number),0,-11,25,'#111820','center',900);
    ctx.fillStyle='#090e12';ctx.fillRect(-46,-36,8,35);ctx.fillRect(38,-36,8,35);ctx.fillRect(-42,28,8,26);ctx.fillRect(34,28,8,26);
    roundRect(-26,38,16,6,3,'#fff3cc');roundRect(10,38,16,6,3,'#ff5037');
    ctx.fillStyle='#f7f0d4';ctx.beginPath();ctx.moveTo(-36,4);ctx.lineTo(-25,-2);ctx.lineTo(-25,2);ctx.lineTo(-36,9);ctx.fill();
    if(logos[t.logo]?.complete&&logos[t.logo].naturalWidth){ctx.save();ctx.globalAlpha=.9;ctx.beginPath();ctx.ellipse(0,27,13,7,0,0,TAU);ctx.clip();ctx.drawImage(logos[t.logo],-11,16,22,22);ctx.restore()}
    ctx.restore();
  }
  function drawTitle(){titleBackdrop();panel(42,31,295,48,'#06131dd9','#ffffff28',13);label('DROMONAUT',62,38,30,'#f4df99','left',950);label('TOMEY GENERAL RACING CHAMPIONSHIP',63,69,12,'#8cd1cc','left',800);
    // Hero car and illuminated starting grid.
    car(676,365,1.42,teams[0],-.08,8);for(let i=0;i<7;i++){const x=410+i*68;ctx.fillStyle=i%2?'#101b20':'#f4f3e8';ctx.fillRect(x,400,34,13);ctx.fillStyle=i%2?'#f4f3e8':'#101b20';ctx.fillRect(x,413,34,13)}
    panel(45,153,315,294,'#06141ee8','#d4e8db25',19);label('THE FLAG IS YOURS.',71,179,27,'#f5f1e6','left',850);label('Six company teams. Ten laps. One winner.',72,219,15,'#b1c9c9','left',550);
    menuItems.forEach((item,i)=>{const y=278+i*53;const shown=i===1?`DIFFICULTY: ${['EASY','NORMAL','HARD'][state.difficulty]}`:item;panel(69,y,264,42,i===state.menu?'#a96b1b':'#112832',i===state.menu?'#f8d67a':'#ffffff18',10);label(i===state.menu?'›':'',86,y+5,27,'#ffe589');label(shown,112,y+12,15,i===state.menu?'#fff0bd':'#e1e8e3','left',800)});
    label('↑ / ↓ choose     ENTER select',70,407,12,'#91adaf','left',650);
    panel(632,56,276,72,'#07141ec9','#ffffff25',12);label('THE TOMEY GENERAL',652,72,12,'#8bd4cf','left',800);label('RACING CHAMPIONSHIP',652,93,18,'#fff1ca','left',850);
  }
  function drawSelect(){titleBackdrop();center('CHOOSE YOUR COMPANY',43,27,'#f3e8ca',900);center('Each team brings its own pace. The road decides the rest.',78,14,'#a9c4c1',600);
    const cols=3,cardW=264,cardH=156,gap=18,startX=57,startY=125;teams.forEach((t,i)=>{const x=startX+(i%cols)*(cardW+gap),y=startY+Math.floor(i/cols)*(cardH+gap),active=i===state.selection;panel(x,y,cardW,cardH,active?'#102831f0':'#08151edc',active?t.color:'#ffffff22',14);if(active){ctx.strokeStyle=color(t.color,.9);ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,cardW-2,cardH-2)}logo(t,x+16,y+17,62);label(t.name,x+91,y+25,active?16:14,active?'#fff':'#cbd6d1','left',850);label(`CAR #${t.number}`,x+92,y+49,12,t.color,'left',750);ctx.fillStyle=t.color;roundRect(x+20,y+101,cardW-40,8,4,'#ffffff18');roundRect(x+20,y+101,(cardW-40)*t.skill,8,4,t.color);label('RACE PACE',x+20,y+117,10,'#9ab2b0','left',700);car(x+205,y+90,.35,t,0,t.number)});
    panel(57,478,846,38,'#08151ed9','#ffffff1b',10);label('← / → browse teams',77,488,13,'#cddbd5','left',700);label('ENTER race',482,488,13,'#ffe28a','center',850);label('ESC back',879,488,13,'#cddbd5','right',700);
  }
  function pathCurve(z){return Math.sin(z*.0019)*.54+Math.sin(z*.00083+1.2)*.72+Math.sin(z*.0041)*.1}
  function roadCenterAt(z){return pathCurve(z)*120}
  function scenerySky(){const g=ctx.createLinearGradient(0,0,0,225);g.addColorStop(0,'#102738');g.addColorStop(.65,'#397780');g.addColorStop(1,'#f1a25b');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    // Soft sunset haze and distant ridges.
    const sun=ctx.createRadialGradient(690,152,8,690,152,150);sun.addColorStop(0,'#ffe2a2aa');sun.addColorStop(1,'#ffc07800');ctx.fillStyle=sun;ctx.fillRect(500,0,380,300);
    ctx.fillStyle='#2c5150';ctx.beginPath();ctx.moveTo(0,226);for(let x=0;x<=W;x+=40)ctx.lineTo(x,172+Math.sin(x*.008)*25+Math.cos(x*.019)*14);ctx.lineTo(W,300);ctx.lineTo(0,300);ctx.fill();
    ctx.fillStyle='#1e5548';ctx.beginPath();ctx.moveTo(0,255);for(let x=0;x<=W;x+=32)ctx.lineTo(x,209+Math.sin(x*.01+2)*20);ctx.lineTo(W,315);ctx.lineTo(0,315);ctx.fill();
  }
  function project(seg, z){const p=clamp((z)/(1900),0,1),persp=p*p;const y=mix(188,523,persp);const half=mix(18,472,persp);const x=W/2+seg.cx*persp;return {x,y,half,p:persp}}
  function segmentRoad(a,b,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(a.x-a.half,a.y);ctx.lineTo(a.x+a.half,a.y);ctx.lineTo(b.x+b.half,b.y);ctx.lineTo(b.x-b.half,b.y);ctx.closePath();ctx.fill()}
  function roadsideTree(x,y,scale,seed){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.fillStyle='#5a422d';ctx.fillRect(-5,-25,10,35);const shade=seed%2?'#174a3c':'#1e5b43';ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(0,-94);ctx.lineTo(-36,-17);ctx.lineTo(37,-17);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(0,-67);ctx.lineTo(-44,0);ctx.lineTo(43,0);ctx.closePath();ctx.fill();ctx.restore()}
  function grandstand(x,y,s,sign){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#4b514e';ctx.fillRect(-40,-45,80,46);for(let row=0;row<4;row++)for(let k=0;k<10;k++){ctx.fillStyle=['#ffcf7c','#e4534f','#e6ede1','#3ea7a3'][((k+row+sign)%4)];ctx.fillRect(-35+k*7,-39+row*8,4,4)}ctx.fillStyle='#d8d7c7';ctx.fillRect(-48,-48,96,4);ctx.restore()}
  function drawTrack(){scenerySky();const travel=state.playerDistance;const cameraCurve=roadCenterAt(travel+1000)+state.laneTarget*30;const segments=[];for(let i=0;i<=45;i++){const z=i*48+0.1;const world=travel+z;segments.push({z,cx:roadCenterAt(world)-cameraCurve})}
    // Grass bands add strong movement and depth cues.
    for(let i=0;i<segments.length-1;i++){const a=segments[i],b=segments[i+1],pa=project(a,a.z),pb=project(b,b.z),band=(Math.floor((travel+a.z)/92)%2);ctx.fillStyle=band?'#276d4b':'#1f6546';ctx.fillRect(0,pa.y,W,Math.max(1,pb.y-pa.y+1));
      const rumble=(Math.floor((travel+a.z)/68)%2)?'#f3e9d1':'#c23636';segmentRoad(pa,pb,'#6b6b59');segmentRoad({x:pa.x,y:pa.y,half:pa.half*1.035},{x:pb.x,y:pb.y,half:pb.half*1.035},rumble);segmentRoad({x:pa.x,y:pa.y,half:pa.half},{x:pb.x,y:pb.y,half:pb.half},band?'#42494a':'#3d4447');
      const stripe=(Math.floor((travel+a.z)/260)%2)===0;if(stripe){for(let lane=1;lane<=2;lane++){const ax=pa.x-pa.half+(pa.half*2/3)*lane,bx=pb.x-pb.half+(pb.half*2/3)*lane;ctx.strokeStyle='#f5eacb99';ctx.lineWidth=Math.max(.6,pa.p*2);ctx.beginPath();ctx.moveTo(ax,pa.y);ctx.lineTo(bx,pb.y);ctx.stroke()}}
      // Roadside markers and trees move toward the player as the road advances.
      if(Math.floor((travel+a.z)/420)!==Math.floor((travel+a.z-48)/420)){const sideX=pa.x+pa.half*1.22;const size=clamp(pa.p*1.35,.18,1.3);if(Math.floor((travel+a.z)/1260)%3===0){grandstand(sideX,pa.y,size,Math.floor(travel+a.z));grandstand(pa.x-pa.half*1.22,pa.y,size,Math.floor(travel+a.z)+1)}else{roadsideTree(sideX,pa.y,size,Math.floor(travel+a.z));roadsideTree(pa.x-pa.half*1.22,pa.y,size,Math.floor(travel+a.z)+1)}}
      // Sponsor boards across the outside barrier.
      if(Math.floor((travel+a.z)/850)!==Math.floor((travel+a.z-48)/850)&&pa.p>.12){const bx=pa.x+pa.half*1.14,by=pa.y-22*pa.p;ctx.save();ctx.translate(bx,by);ctx.scale(pa.p,pa.p);roundRect(-38,-14,76,24,4,'#07141df2','#b6d6c633',2);label(['TOMEY GENERAL','ALL BY DEVOLL','WGM RADIO'][Math.floor((travel+a.z)/850)%3],0,-7,9,'#f4db89','center',900);ctx.restore()}
    }
    // Start/finish stripe, tied to the actual lap boundary.
    const toLine=lapLength-mod(travel,lapLength);if(toLine<1900){const z=toLine;const p=project({cx:roadCenterAt(travel+z)-cameraCurve},z);if(p.p>.012){ctx.fillStyle='#f5f0df';ctx.fillRect(p.x-p.half,p.y-3*p.p,p.half*2,Math.max(2,8*p.p));for(let n=0;n<12;n++){if(n%2===0){ctx.fillStyle='#15232a';ctx.fillRect(p.x-p.half+n*p.half*2/12,p.y-3*p.p,p.half*2/12,8*p.p)}}}}
  }
  function drawRival(c){let gap=mod(c.distance-state.playerDistance+TOTAL/2,TOTAL)-TOTAL/2;if(gap<100||gap>1800)return;const rel=gap/1800,p=1-rel,y=mix(424,204,p*p),roadHalf=mix(80,18,p),cx=W/2+(pathCurve(state.playerDistance+gap)-pathCurve(state.playerDistance+1000))*120*p;const x=cx+(c.lane-1)*roadHalf*.64;car(x,y,mix(.2,.82,p),c.team,(c.lane-1)*-.025,c.team.number)}
  function hud(){panel(20,18,212,74,'#07131dd9','#ffffff24',13);label('LAP',37,31,12,'#9fb7b5','left',800);label(`${Math.min(lapsToWin,Math.floor(state.playerDistance/lapLength)+1)} / ${lapsToWin}`,37,49,25,'#fff1cc','left',900);label('POSITION',149,31,11,'#9fb7b5','left',800);const rank=1+state.cars.filter(c=>c.distance>state.playerDistance).length;label(`${rank} / ${teams.length}`,149,51,21,rank===1?'#f7d66f':'#f2f4ed','left',850);
    panel(744,18,196,74,'#07131dd9','#ffffff24',13);label('SPEED',764,31,12,'#9fb7b5','left',800);label(`${Math.round(state.speed)} MPH`,764,49,24,'#fff1cc','left',900);label('10 LAP SPRINT',923,76,10,'#c4d5d0','right',750);
    panel(20,475,920,46,'#07131dc9','#ffffff20',12);label('←  →  STEER',42,490,13,'#e6efea','left',800);label('↑  GAS',280,490,13,'#a3dfd7','left',800);label('↓  BRAKE',410,490,13,'#f19d8c','left',800);label('ESC  PAUSE',917,490,13,'#d1ded9','right',750);
    // Floating race feedback.
    if(state.shake>0)label('WALL CONTACT',W/2,135,13,'#ffd66e','center',900);
  }
  function drawRace(){drawTrack();state.cars.slice().sort((a,b)=>b.distance-a.distance).forEach(drawRival);const team=teams[state.selection];const steering=state.lane-state.laneTarget;const playerX=W/2+state.lane*95;car(playerX,433,1.19,team,-steering*.09,team.number);
    // Headlights and road glow make the player car sit inside the world.
    const glow=ctx.createRadialGradient(playerX,430,15,playerX,430,160);glow.addColorStop(0,'#ffd75a18');glow.addColorStop(1,'#ffd75a00');ctx.fillStyle=glow;ctx.fillRect(playerX-160,270,320,230);hud();
  }
  function drawSponsor(){titleBackdrop();center('TODAY’S RACE IS SPONSORED BY',69,15,'#f4df9b',850);const t=teams[state.sponsor];panel(280,112,400,286,'#08151edc','#ffffff28',20);logo(t,412,139,136);center(t.name,288,23,t.color,900);center(t.slogan,324,14,'#cedbd4',600);panel(338,355,284,39,'#a56a1c','#ffe59a',10);center('GET READY FOR THE GREEN FLAG',366,12,'#fff2c5',850)}
  function drawCountdown(){drawRace();panel(346,203,268,122,'#06141eea','#ffffff35',18);center('GET READY',222,17,'#b8cfca',850);center(String(Math.max(1,Math.ceil(3-state.finishHold))),256,43,'#ffe28e',900)}
  function drawResults(){titleBackdrop();panel(240,36,480,467,'#07131ded','#ffffff28',20);center('CHECKERED FLAG',57,13,'#9bd4cd',850);center(state.results[0]?.team===teams[state.selection]?'VICTORY!':'RACE RESULTS',82,30,'#ffe39a',950);state.results.forEach((c,i)=>{const y=139+i*47;panel(280,y,400,39,i===0?'#263c32':'#102029',i===0?c.team.color:'#ffffff19',9);roundRect(293,y+7,27,25,6,c.team.color);label(String(i+1),306,y+10,14,'#fff','center',900);label(c.team.name,333,y+11,14,'#f0f3ed','left',850);label(c.team.number===teams[state.selection].number?'YOU':`#${c.team.number}`,664,y+11,11,c.team.color,'right',850)});center('ENTER replay    ESC main menu',459,13,'#a9c3bf',700)}
  function drawPause(){drawRace();panel(335,197,290,142,'#06141eed','#ffffff38',18);center('PAUSED',220,23,'#ffe393',900);center('ENTER  RESUME',269,14,'#fff',800);center('ESC  MAIN MENU',301,13,'#a9c3bf',700)}
  function drawHelp(){titleBackdrop();panel(185,58,590,416,'#06141eeb','#ffffff28',18);center('HOW TO PLAY',84,27,'#f5df9b',900);[
    ['STEER','← / → or A / D'],['ACCELERATE','↑ or W'],['BRAKE','↓ or S'],['SELECT / CONFIRM','ENTER or 5'],['PAUSE / BACK','ESC'],['RACE GOAL','Finish ten laps ahead of the other teams']
  ].forEach((row,i)=>{const y=143+i*47;label(row[0],231,y,12,'#94b7b3','left',850);label(row[1],422,y-2,16,'#eef2ea','left',700)});center('Touch players can use the on-screen controls.',436,13,'#a7c1bd',600);center('ENTER or ESC to return',494,12,'#ffe49b',750)}
  function render(){ctx.setTransform(1,0,0,1,0,0);if(state.shake>0&&state.scene==='race'){ctx.translate(rand(-state.shake,state.shake),rand(-state.shake,state.shake))}switch(state.scene){case'title':drawTitle();break;case'select':drawSelect();break;case'sponsor':drawSponsor();break;case'countdown':drawCountdown();break;case'race':drawRace();break;case'pause':drawPause();break;case'results':drawResults();break;case'help':drawHelp();break;}}
  function createRace(){state.elapsed=0;state.speed=0;state.playerDistance=0;state.lane=0;state.laneTarget=0;state.finishHold=3;state.cars=teams.filter((_,i)=>i!==state.selection).map((team,i)=>({team,distance:-i*34-25,lane:(i%3),speed:120+team.skill*45+state.difficulty*8,decision:rand(.7,2)}));state.scene='countdown'}
  function choose(){if(state.scene==='title'){if(state.menu===0)state.scene='select';else if(state.menu===1)state.difficulty=(state.difficulty+1)%3;else state.scene='help'}else if(state.scene==='select'){state.sponsor=(state.selection+1)%teams.length;state.scene='sponsor';setTimeout(()=>{if(state.scene==='sponsor')createRace()},1800)}else if(state.scene==='countdown'){state.scene='race';state.finishHold=0}else if(state.scene==='pause'){state.scene='race'}else if(state.scene==='results'){state.scene='select'}else if(state.scene==='help'){state.scene='title'}}
  function back(){if(state.scene==='race'){state.scene='pause';for(const k in keys)keys[k]=false}else if(state.scene==='pause'||state.scene==='select'||state.scene==='help'||state.scene==='results'){state.scene='title'}}
  function press(k){const key=k.toLowerCase();if(['enter',' ','5'].includes(key)){choose();return}if(['escape','backspace'].includes(key)){back();return}
    if(state.scene==='title'){if(key==='arrowup'||key==='w'||key==='2')state.menu=(state.menu+menuItems.length-1)%menuItems.length;if(key==='arrowdown'||key==='s'||key==='8')state.menu=(state.menu+1)%menuItems.length}
    else if(state.scene==='select'){if(key==='arrowleft'||key==='a'||key==='4')state.selection=mod(state.selection-1,teams.length);if(key==='arrowright'||key==='d'||key==='6')state.selection=mod(state.selection+1,teams.length)}
    else if(state.scene==='race'){if(key==='arrowleft'||key==='a'||key==='4')state.laneTarget=clamp(state.laneTarget-1,-1,1);if(key==='arrowright'||key==='d'||key==='6')state.laneTarget=clamp(state.laneTarget+1,-1,1)}
  }
  function advance(dt){state.elapsed+=dt;state.shake=Math.max(0,state.shake-dt*12);state.flash=Math.max(0,state.flash-dt);
    if(state.scene==='sponsor')return;
    if(state.scene==='countdown'){state.finishHold-=dt;if(state.finishHold<=0)state.scene='race';return}
    if(state.scene!=='race')return;
    const throttle=keys.arrowup||keys.w||keys['2'];const brake=keys.arrowdown||keys.s||keys['8'];
    const target=throttle?194:brake?65:132;state.speed=mix(state.speed,target,clamp(dt*(throttle?0.62:brake?1.4:.2),0,1));
    state.lane=mix(state.lane,state.laneTarget,clamp(dt*8,0,1));
    const curve=Math.abs(pathCurve(state.playerDistance+450)-pathCurve(state.playerDistance+1800));if(curve>.65&&state.speed>155){state.speed-=30*dt;state.shake=Math.max(state.shake,.8)}
    const prev=state.playerDistance;state.playerDistance+=state.speed*dt*1.7;
    if(Math.abs(state.lane)>1.35){state.lane=clamp(state.lane,-1.45,1.45);state.speed=Math.max(55,state.speed-75*dt);state.shake=Math.max(state.shake,.9)}
    state.cars.forEach(c=>{c.decision-=dt;if(c.decision<=0){c.decision=rand(.75,1.8);if(Math.random()<.36)c.lane=clamp(c.lane+(Math.random()<.5?-1:1),0,2)}const aiTarget=115+c.team.skill*52+state.difficulty*7+Math.sin(state.elapsed*.7+c.team.number)*4;c.speed=mix(c.speed,aiTarget,clamp(dt*.28,0,1));c.distance+=c.speed*dt*1.7});
    const lap=Math.floor(state.playerDistance/lapLength);if(lap>=lapsToWin){state.playerDistance=TOTAL;state.scene='results';state.results=[{team:teams[state.selection],distance:TOTAL},...state.cars.map(c=>({team:c.team,distance:c.distance}))].sort((a,b)=>b.distance-a.distance)}
    // Checkpoint twinkle at the line; the lap counter naturally wraps at the start/finish stripe.
    if(Math.floor(prev/lapLength)!==Math.floor(state.playerDistance/lapLength))state.flash=.35;
  }
  function frame(ms){const dt=clamp((ms-state.last)/1000||0,0,.04);state.last=ms;if(state.scene==='race')advance(dt);else state.elapsed+=dt;render();requestAnimationFrame(frame)}
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','enter',' ','backspace','escape','w','a','s','d','2','4','5','6','8'].includes(k)){e.preventDefault();if(!keys[k])press(e.key);keys[k]=true}});
  window.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(state.scene==='race')state.scene='pause'});
  document.querySelectorAll('[data-key]').forEach(btn=>{const key=btn.dataset.key.toLowerCase();btn.addEventListener('pointerdown',e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);if(!keys[key])press(btn.dataset.key);keys[key]=true});for(const type of ['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(type,()=>{keys[key]=false})});
  canvas.addEventListener('pointerdown',e=>{if(state.scene==='select'){const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(y>120&&y<460){const col=clamp(Math.floor((x-57)/282),0,2),row=clamp(Math.floor((y-125)/174),0,1),pick=row*3+col;if(pick<teams.length)state.selection=pick;else choose()}else choose()}else if(state.scene==='title')choose()});
  requestAnimationFrame(frame);
})();
