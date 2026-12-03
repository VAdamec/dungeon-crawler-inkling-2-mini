/* Standalone review only. No game.js, game input, saves, RNG or combat clocks. */
const ab04Assets=Object.fromEntries(AB04_ART.assets.map(a=>[a.id,a])),ab04Images={},ab04Canvas=document.getElementById('scene');
let ab04Tick=0,ab04Playing=false,ab04FrameId=null,ab04Last=null;
const ab04Options=()=>({boss:document.getElementById('boss').value,direction:document.getElementById('direction').value,pose:document.getElementById('pose').value,view:document.getElementById('view').value,effects:document.getElementById('effects').checked,guides:document.getElementById('guides').checked});
function ab04Record(id,direction,frame){const a=ab04Assets[id];return a.frames.find(f=>f.direction===direction&&f.frame===frame)||a.frames.find(f=>f.frame===frame);}
function ab04Candidate(id,x,footY,frame=0,direction='front',scale=null,guides=false){
 const a=ab04Assets[id],f=ab04Record(id,direction,frame),s=scale==null?a.worldScale:scale,k=s/a.density,[sx,sy,sw,sh]=f.crop;
 ctx.drawImage(ab04Images[id],sx,sy,sw,sh,x-a.anchor[0]*k,footY-a.anchor[1]*k,sw*k,sh*k);
 if(guides){ctx.strokeStyle='#edcb77';ctx.lineWidth=.5;ctx.strokeRect(x+(f.bounds.x-a.anchor[0])*k,footY+(f.bounds.y-a.anchor[1])*k,f.bounds.width*k,f.bounds.height*k);ctx.fillStyle='#ff8095';ctx.fillRect(x-2,footY-1,4,2);}
}
function ab04Runtime(name,x,footY,scale=2,frame=0,direction='front'){drawSpriteAnchored(name,x,footY,scale,frame,direction);}
function ab04Text(text,x,y,size=12,color='#e4d7b6'){ctx.fillStyle=color;ctx.font=size+'px monospace';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(text,x,y);}
function ab04Arena(boss){
 state.biome=boss==='golem'?'cavern':'crypt';state.map=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x<2||x>15||y<2||y>10?1:0));state.rooms=[];
 for(let y=0;y<12;y++)for(let x=0;x<18;x++)drawDungeonTile(x,y);
 for(const x of [3,14])for(const y of [3,9])ab04Runtime('pillar',(x+.5)*32,(y+1)*32,2);
 for(const x of [4,9,13])ab04Runtime('torch',(x+.5)*32,64,1.3,0);
}
function ab04Render(options=ab04Options(),tick=ab04Tick){
 ctx=ab04Canvas.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,1152,768);ctx.fillStyle='#17212b';ctx.fillRect(0,0,1152,768);ctx.save();ctx.scale(2,2);
 const a=ab04Assets[options.boss],sequence=a.sequences[options.pose],frame=options.view==='intro'?4:options.view==='defeat'?5:sequence[tick%sequence.length],dir=options.direction;
 if(options.view==='lineup'){
  ab04Text('SAME DISPLAY SCALE · HERO 48 · FOLLOWERS 24',288,72,13);
  ctx.fillStyle='#2d3940';ctx.fillRect(20,233,536,2);
  ab04Runtime('knight',64,232,2,0,dir);ab04Text('Hero',64,260);
  ab04Runtime('catCompanion',128,232,spriteDimensions('knight').height/spriteDimensions('catCompanion').height,tick%4,dir);ab04Text('Marmalade',128,260,10);
  ab04Runtime('dog',198,232,spriteDimensions('knight').height/spriteDimensions('dog').height,tick%4,dir);ab04Text('Pip',198,260,10);
  ab04Candidate(options.boss,300,232,frame,dir,null,options.guides);ab04Text(options.boss,300,260,11);
  // Existing runtime boss envelope; same source density and world scale as game.
  const dragonScale=artRuntime().characters.dragonBoss.worldScale||2;
  ab04Runtime('dragonBoss',460,232,dragonScale,tick%4,dir);ab04Text('Current dragon',460,260,10);
  const followerScale=24*2/a.union.height;ab04Candidate(options.boss,300,310,frame,dir,followerScale,options.guides);ab04Text('Follower scale mock-up',300,334,9);
 }else{
  ab04Arena(options.boss);
  const cinematic=options.view==='intro'||options.view==='defeat',defeat=options.view==='defeat',bossFrame=cinematic?(defeat?5:4):frame;
  if(cinematic){ctx.fillStyle='rgba(6,9,15,.36)';ctx.fillRect(0,0,576,384);}
  const heroX=176,heroFoot=288,bossX=368,bossFoot=256;
  ab04Runtime('knight',heroX,heroFoot,2,tick%4,dir);
  if(options.effects&&!defeat&&options.boss==='medusa'){
    ab04Candidate('freezeAura',heroX+72,heroFoot-7,tick%4,'none',1.25);
    ab04Candidate('petrifiedHero',heroX+72,heroFoot,0,dir);
  }
  ab04Runtime('catCompanion',224,320,spriteDimensions('knight').height/spriteDimensions('catCompanion').height,tick%4,dir);
  ab04Runtime('dog',128,320,spriteDimensions('knight').height/spriteDimensions('dog').height,tick%4,dir);
  ab04Candidate(options.boss,bossX,bossFoot,bossFrame,dir,null,options.guides);
  if(options.effects&&!defeat&&options.boss==='darkWizard')ab04Candidate('magicDissipation',bossX-42,bossFoot-52,tick%4,'none',2);
  if(cinematic){ctx.fillStyle='rgba(5,9,15,.84)';ctx.fillRect(0,0,576,39);ctx.fillRect(0,350,576,34);ab04Text(defeat?'DEFEAT COMPOSITION':'INTRO COMPOSITION',288,25,15);ab04Text(options.boss==='golem'?(defeat?'Stone returns to silence':'The Golem stirs'):options.boss==='medusa'?(defeat?'The serpents fall silent':'Medusa turns her gaze'):(defeat?'The shadow unravels':'The Dark Wizard waits'),288,372,12);}
 }
 ctx.restore();
 const height=a.union.height/a.density*a.worldScale,width=a.union.width/a.density*a.worldScale;
 document.getElementById('measure').textContent=`${options.boss}: ${width.toFixed(1)} × ${height.toFixed(1)} world-pixel union; hero 48 high; companions 24 high. Source density 2; boss display scale ${a.worldScale}. Frame ${frame} (${a.frames.find(f=>f.frame===frame).pose}).`;
 return {id:options.boss,frame,width,height,heroHeight:48,companionHeight:24};
}
function ab04Stop(){ab04Playing=false;if(ab04FrameId!==null)cancelAnimationFrame(ab04FrameId);ab04FrameId=null;ab04Last=null;document.getElementById('play').textContent='Play animation';document.getElementById('play').setAttribute('aria-pressed','false');}
function ab04Loop(time){ab04FrameId=null;if(!ab04Playing)return;if(document.hidden){ab04Last=null;}else if(ab04Last==null){ab04Last=time;}else if(time-ab04Last>=160){ab04Tick++;ab04Last=time;ab04Render();}ab04FrameId=requestAnimationFrame(ab04Loop);}
for(const id of ['boss','direction','pose','view','effects','guides'])document.getElementById(id).addEventListener('change',()=>{ab04Tick=0;ab04Render();});
document.getElementById('step').addEventListener('click',()=>{ab04Stop();ab04Tick++;ab04Render();});
document.getElementById('play').addEventListener('click',()=>{if(ab04Playing)ab04Stop();else{ab04Playing=true;ab04Last=null;document.getElementById('play').textContent='Pause animation';document.getElementById('play').setAttribute('aria-pressed','true');ab04FrameId=requestAnimationFrame(ab04Loop);}});
document.addEventListener('visibilitychange',()=>{ab04Last=null;});
Promise.all(AB04_ART.assets.map(a=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{ab04Images[a.id]=img;resolve();};img.onerror=()=>reject(Error('Missing sheet '+a.sheet));img.src=a.sheet;}))).then(()=>{
 for(const a of AB04_ART.assets){const f=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption');img.src=a.sheet;img.alt=a.id+' transparent frame sheet';caption.textContent=a.id+' · '+a.frames.length+' frames';f.append(img,caption);document.getElementById(a.kind==='boss'?'sheets':'fx').append(f);}
 window.ab04Review={render:ab04Render,stop:ab04Stop,assets:ab04Assets,options:ab04Options};ab04Render();document.getElementById('status').textContent='Ready · 6 families / 84 transparent frames · runtime unchanged · artwork approved 2026-12-02';
}).catch(e=>{document.getElementById('status').textContent=e.message;console.error(e);});
