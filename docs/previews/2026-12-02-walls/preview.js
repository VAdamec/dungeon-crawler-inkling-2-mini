/* Standalone review renderer. Not a game script or runtime integration. */
const reviewScenes=WALL_REVIEW_FIXTURES.scenes;
const originalWallPainter=paintArtWallTile;
const reviewOptions=()=>({lighting:document.getElementById('lighting').value,fog:document.getElementById('fog').checked,collision:document.getElementById('collision').checked});
function withWallPainter(variant,paint){
  const old=paintArtWallTile,oldTiles=graphicsCache().tiles;
  paintArtWallTile=variant==='runtime'?originalWallPainter:variant==='after'?revisedWallPainter:baselineWallPainter;graphicsCache().tiles={};
  try{return paint();}finally{paintArtWallTile=old;graphicsCache().tiles=oldTiles;}
}
function spriteAt(name,x,y,scale=2){
  const size=spriteDimensions(name),foot=(y+1)*32;
  // Match prepared item world grounding without transparent icon padding.
  let ax=(x+.5)*32,ay=foot;
  if(size.kind==='item'){ax+=(size.anchorX-size.unionX-size.width/2)*scale;ay+=(size.anchorY-size.unionY-size.height)*scale;}
  drawSpriteAnchored(name,ax,ay,scale,0,'front');
}
function scenePixels(variant,canvas,scene,options){
  state.map=scene.map;state.biome=scene.biome;state.rooms=scene.rooms;state.depth=scene.depth;state.area='dungeon';
  ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,canvas.width,canvas.height);
  const cam=scene.camera;
  withWallPainter(variant,()=>{
    ctx.save();ctx.scale(2,2);ctx.translate(-cam.x*32,-cam.y*32);
    for(let y=Math.floor(cam.y);y<Math.ceil(cam.y+12);y++)for(let x=Math.floor(cam.x);x<Math.ceil(cam.x+18);x++)drawDungeonTile(x,y);
    for(const prop of scene.props){
      if(!prop.sprite||prop.x<cam.x-3||prop.x>cam.x+21||prop.y<cam.y-3||prop.y>cam.y+15)continue;
      const name=prop.sprite==='tombstone'&&artBiomeAt(prop.x,prop.y)==='throne'?'pillar':prop.sprite;
      spriteAt(name,prop.x,prop.y,prop.scale||2);
    }
    for(const t of scene.torches)spriteAt('torch',t.x,t.y,1.3);
    const actors=[...scene.actors,{...scene.hero,sprite:'knight',scale:2}];
    for(const actor of actors){
      ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse((actor.x+.5)*32,(actor.y+1)*32-2,11,3,0,0,Math.PI*2);ctx.fill();
      spriteAt(actor.sprite,actor.x,actor.y,actor.scale);
    }
    if(options.lighting==='torch'){
      ctx.fillStyle='rgba(5,9,16,.22)';ctx.fillRect(cam.x*32,cam.y*32,576,384);
      for(const t of scene.torches){const x=(t.x+.5)*32,y=(t.y+.5)*32,g=ctx.createRadialGradient(x,y,0,x,y,100);g.addColorStop(0,'rgba(255,176,68,.22)');g.addColorStop(1,'rgba(255,176,68,0)');ctx.fillStyle=g;ctx.fillRect(x-100,y-100,200,200);}
    }
    if(options.fog)for(let y=Math.floor(cam.y);y<Math.ceil(cam.y+12);y++)for(let x=Math.floor(cam.x);x<Math.ceil(cam.x+18);x++){
      if(Math.max(Math.abs(x-scene.hero.x),Math.abs(y-scene.hero.y))>1){ctx.fillStyle='rgba(5,6,10,.45)';ctx.fillRect(x*32,y*32,32,32);}
    }
    if(options.collision){ctx.strokeStyle='rgba(250,102,102,.6)';ctx.lineWidth=.5;for(let y=Math.floor(cam.y);y<Math.ceil(cam.y+12);y++)for(let x=Math.floor(cam.x);x<Math.ceil(cam.x+18);x++)if(scene.map[y][x]!==0)ctx.strokeRect(x*32+.5,y*32+.5,31,31);}
    ctx.restore();
  });
  return ctx.getImageData(0,0,canvas.width,canvas.height);
}
function renderPair(){
  const scene=reviewScenes[Number(document.getElementById('scene').value)||0],options=reviewOptions();
  scenePixels('before',document.getElementById('before'),scene,options);scenePixels('after',document.getElementById('after'),scene,options);
  document.getElementById('description').textContent=scene.title+' — '+scene.source+'. Camera '+scene.camera.x+', '+scene.camera.y+'.';
  const view=document.getElementById('view').value;document.getElementById('pair').classList.toggle('single',view!=='pair');
  document.getElementById('beforeFigure').hidden=view==='after';document.getElementById('afterFigure').hidden=view==='before';
  const frozen=baselineWallPainter.toString().replace('baselineWallPainter','paintArtWallTile')===originalWallPainter.toString();
  const integrated=originalWallPainter.toString().replace('paintArtWallTile','revisedWallPainter')===revisedWallPainter.toString();
  document.getElementById('status').textContent=(integrated?'Current runtime matches the approved proposal. Left panel preserves the earlier baseline. ':frozen?'Baseline matches current source. ':'Source changed since this frozen baseline; inspect fixture manifest. ')+ 'Only the wall painter differs between panels.';
}
const normalizedMasks=[...new Set(Array.from({length:256},(_,m)=>artNormalizeWallMask(m)))].sort((a,b)=>a-b);
function patternMap(mask){
  const map=Array.from({length:64},()=>Array(96).fill(0));map[2][2]=1;
  for(const [dx,dy,bit] of [[0,-1,1],[1,0,2],[0,1,4],[-1,0,8],[1,-1,16],[1,1,32],[-1,1,64],[-1,-1,128]])if(mask&bit)map[2+dy][2+dx]=1;
  return map;
}
function renderTopology(biome=document.getElementById('biome').value){
  const canvas=document.getElementById('topology'),out=canvas.getContext('2d');out.fillStyle='#11171d';out.fillRect(0,0,canvas.width,canvas.height);
  normalizedMasks.forEach((mask,i)=>{
    const x=(i%8)*216,y=Math.floor(i/8)*128;
    for(const [n,variant] of ['before','after'].entries()){
      const tile=document.createElement('canvas');tile.width=96;tile.height=96;
      const s={map:patternMap(mask),biome,depth:1,rooms:[],props:[],actors:[],torches:[],camera:{x:1,y:1},hero:{x:90,y:60}};
      state.map=s.map;state.biome=biome;state.depth=1;state.rooms=[];state.area='dungeon';ctx=tile.getContext('2d');ctx.imageSmoothingEnabled=false;
      withWallPainter(variant,()=>{ctx.save();ctx.translate(-32,-32);for(let yy=1;yy<=3;yy++)for(let xx=1;xx<=3;xx++)drawDungeonTile(xx,yy);ctx.restore();});
      out.drawImage(tile,x+n*104,y+20);out.strokeStyle='#7fa4a2';out.lineWidth=1;out.strokeRect(x+n*104+32.5,y+52.5,31,31);
    }
    out.fillStyle='#d5c6a9';out.font='11px monospace';out.fillText(mask.toString(16).padStart(2,'0')+'  current       proposed',x,y+12);
  });
}
function downloadPair(){
  const canvas=document.createElement('canvas');canvas.width=2320;canvas.height=816;const c=canvas.getContext('2d');c.fillStyle='#11171d';c.fillRect(0,0,2320,816);c.fillStyle='#e3c88f';c.font='20px sans-serif';c.fillText('BEFORE · Current walls',8,30);c.fillText('AFTER · Proposed geometry',1168,30);c.drawImage(document.getElementById('before'),0,48);c.drawImage(document.getElementById('after'),1168,48);
  const link=document.createElement('a');link.download='wall-comparison-'+reviewScenes[document.getElementById('scene').value].id+'.png';link.href=canvas.toDataURL('image/png');link.click();
}
reviewScenes.forEach((s,i)=>{const option=document.createElement('option');option.value=i;option.textContent=s.title;document.getElementById('scene').appendChild(option);});
for(const id of ['scene','lighting','fog','collision','view'])document.getElementById(id).addEventListener('change',renderPair);
document.getElementById('biome').addEventListener('change',()=>renderTopology());document.getElementById('download').addEventListener('click',downloadPair);
renderPair();renderTopology();window.wallReview={renderPair,renderTopology,scenePixels,patternMap,normalizedMasks,scenes:reviewScenes,baselineWallPainter,revisedWallPainter};
