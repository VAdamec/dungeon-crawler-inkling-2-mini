// Proposed wall painter. PREVIEW ONLY: never loaded by index.html/game.js.
function revisedWallPainter(c, biome, tileX, tileY, mask) {
  const rt=artRuntime(),env=rt&&(rt.environment[biome]||rt.environment.crypt);
  if(!env||!env.parts)return false;
  const {edges,corners}=artWallPlan(mask),south=!!(edges&4);
  const palette={crypt:['#62685f','#343b38'],cavern:['#686053','#393b36'],kitchen:['#796c55','#423c31'],tavern:['#74603e','#3c352b'],throne:['#88784e','#484234']}[biome]||['#62685f','#343b38'];
  const [cap,bevel]=palette;
  c.fillStyle='#1b2024';c.fillRect(0,0,32,32);
  artDrawMaterialPart(c,env.parts.top,0,0,32,32);
  c.fillStyle='rgba(5,12,20,0.4)';c.fillRect(0,0,32,32);
  // One connected cap plane. Side bevels terminate at the front-face lip,
  // rather than continuing as bright rails down the vertical face.
  const topEnd=south?14:32;
  if(edges&1){c.fillStyle=bevel;c.fillRect(0,0,32,4);c.fillStyle=cap;c.fillRect(0,1,32,2);}
  if(edges&8){c.fillStyle=bevel;c.fillRect(0,0,4,topEnd);c.fillStyle=cap;c.fillRect(1,1,2,topEnd-1);}
  if(edges&2){c.fillStyle=bevel;c.fillRect(28,0,4,topEnd);c.fillStyle=cap;c.fillRect(29,1,2,topEnd-1);}
  if(south){
    // Native-aspect crop of the existing face texture; no floor overhang.
    artDrawMaterialPart(c,env.parts.face,0,14,32,18,0,14,32,18);
    c.fillStyle=bevel;c.fillRect(0,12,32,4);
    c.fillStyle=cap;c.fillRect(0,12,32,2);
    c.fillStyle='rgba(4,8,12,.48)';c.fillRect(0,16,32,2);
    c.fillStyle='#11191d';c.fillRect(0,30,32,2);
    if(edges&8){c.fillStyle='rgba(4,8,12,.48)';c.fillRect(0,14,3,18);}
    if(edges&2){c.fillStyle='rgba(4,8,12,.48)';c.fillRect(29,14,3,18);}
  }
  // A connected, stepped inner bevel instead of an isolated bright 4x4 stud.
  for(const [x,y] of corners){
    const east=x>0,southCorner=y>0;
    for(let i=0;i<4;i++){
      c.fillStyle=bevel;c.fillRect(east?31-i:i,southCorner?28:0,1,southCorner?4-i:i+1);
    }
    c.fillStyle=cap;c.fillRect(east?29:1,southCorner?30:1,2,1);
  }
  return true;
}
