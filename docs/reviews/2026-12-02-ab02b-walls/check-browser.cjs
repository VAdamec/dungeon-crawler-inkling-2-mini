const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm'),assert=require('node:assert/strict');
const {chromium}=require('/opt/homebrew/lib/node_modules/playwright');
(async()=>{
 const root=path.resolve(__dirname,'../../..'),prefix='docs/previews/2026-12-02-walls/';
 const runtime=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js'];
 const review=['index.html','fixtures.js','baseline-wall.js','revised-wall.js','preview.js'].map(x=>prefix+x);
 const fixture={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,prefix,'fixtures.js'),'utf8'),fixture);const scenes=fixture.window.WALL_REVIEW_FIXTURES.scenes;
 const server=http.createServer((req,res)=>{
  const name=req.url.split('?')[0].slice(1),m=/^(before|after)\/(.+)$/.exec(name);let file;
  if(m&&runtime.includes(m[2]))file=path.join(m[1]==='before'?'/tmp/dungeon-ab02b-before':root,m[2]);
  else if(review.includes(name)||['js/art-runtime.js','js/sprites.js'].includes(name))file=path.join(root,name);
  if(!file){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html':file.endsWith('.css')?'text/css':'text/javascript','Cache-Control':'no-store'});res.end(fs.readFileSync(file));
 });
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok);});
 const base='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({channel:'chrome',headless:true}),errors=[],external=[],failed=[];
 const shots=path.join(__dirname,'screenshots');fs.mkdirSync(shots,{recursive:true});
 const listen=p=>{p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});p.on('request',r=>{if(!r.url().startsWith(base)&&/^https?:/.test(r.url()))external.push(r.url());});p.on('requestfailed',r=>failed.push(r.url()));};
 try{
  const context=await browser.newContext({viewport:{width:1440,height:1000}});await context.route('**/favicon.ico',r=>r.fulfill({status:204,body:''}));
  const p=await context.newPage();listen(p);await p.goto(base+'/'+prefix+'index.html');await p.waitForFunction(()=>window.wallReview);await context.setOffline(true);
  const parity=await p.evaluate(()=>{
   if(!document.getElementById('status').textContent.startsWith('Current runtime matches the approved proposal'))throw Error('wrong runtime');
   Math.random=()=>{throw Error('render RNG')};const frozen=JSON.stringify(wallReview.scenes);let tiles=0,scenes=0;
   const canvas=()=>{const c=document.createElement('canvas');c.width=c.height=64;return c;};
   const raw=(painter,biome,mask)=>{const c=canvas(),g=c.getContext('2d',{willReadFrequently:true});g.translate(16,16);painter(g,biome,0,0,mask);return g.getImageData(0,0,64,64).data;};
   for(const biome of ['crypt','cavern','kitchen','tavern','throne'])for(let mask=0;mask<256;mask++){
    const actual=raw(paintArtWallTile,biome,mask),approved=raw(revisedWallPainter,biome,mask);
    for(let i=0;i<actual.length;i++)if(actual[i]!==approved[i])throw Error('pixel mismatch '+biome+':'+mask);
    for(let y=0;y<64;y++)for(let x=0;x<64;x++){const a=actual[(y*64+x)*4+3];if((x>=16&&x<48&&y>=16&&y<48)?a!==255:a!==0)throw Error('bounds/alpha');}tiles++;
   }
   for(const scene of wallReview.scenes)for(const options of [{lighting:'torch',fog:false,collision:false},{lighting:'neutral',fog:false,collision:false},{lighting:'torch',fog:true,collision:false}]){
    const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=1152;a.height=b.height=768;
    const actual=wallReview.scenePixels('runtime',a,scene,options),approved=wallReview.scenePixels('after',b,scene,options);
    for(let i=0;i<actual.data.length;i++)if(actual.data[i]!==approved.data[i])throw Error('scene parity '+scene.id);scenes++;
   }
   if(JSON.stringify(wallReview.scenes)!==frozen)throw Error('fixture mutation');
   return {rawMaskBiomePixelMatches:tiles,sameSceneLightingPixelMatches:scenes,opaqueBounded:true,noRenderRng:true,fixturesUnchanged:true};
  });
  await context.close();
  const results=[];
  for(const mobile of [false,true])for(const stage of ['before','after']){
   const c=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile,acceptDownloads:true});
   await c.route('**/favicon.ico',r=>r.fulfill({status:204,body:''}));
   await c.addInitScript(()=>{window.setInterval=()=>0;let seed=20261202;Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);});
   const page=await c.newPage();listen(page);await page.goto(base+'/'+stage+'/index.html');await page.keyboard.press('Enter');await c.setOffline(true);
   await page.evaluate(()=>enterDungeonFromTown());
   const captures=[];
   for(const scene of scenes.slice(0,5)){
    const result=await page.evaluate(scene=>{
     if(scene.depth!==state.depth)enterFloor(scene.depth,false,true);
     clearBossIntro();clearBossDefeat();clearMovementAnimation();
     state.player.x=scene.hero.x;state.player.y=scene.hero.y;state.monsters.forEach(m=>{m.nextAttackAt=state.activeTime+.8;});
     revealAroundPlayer();updateCamera();state.motion.time=0;render();stopMotionAnimation();
     const snapshot=JSON.parse(serializeSaveData(state,{createdAt:'2026-12-02T12:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false}));
     return {snapshot,camera:renderCamera(),floor:state.map,player:[state.player.x,state.player.y],artCached:Object.keys(state.art.tiles).filter(k=>k.includes('wall-joined-v2')).length};
    },scene);
    const image=await page.locator('#game').evaluate(c=>c.toDataURL());fs.writeFileSync(path.join(shots,`${stage}-${mobile?'touch':'desktop'}-${scene.id}.png`),Buffer.from(image.split(',')[1],'base64'));
    // Record exact pixels for wall-only before/after comparison, never alter them.
    const pixels=Buffer.from(await page.locator('#game').evaluate(c=>{const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s);}), 'base64');
    captures.push({id:scene.id,...result,pixels});
   }
   const mechanics=await page.evaluate(()=>{
    clearBossIntro();const oldArt=state.art;let candidate;for(let y=1;y<H-1&&!candidate;y++)for(let x=1;x<W-1&&!candidate;x++)if(state.map[y][x]===0)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(state.map[y+dy][x+dx]===1){candidate={x,y};break;}if(!candidate)throw Error('no wall-adjacent tile');state.player.x=candidate.x;state.player.y=candidate.y;const before=JSON.stringify({p:state.player,g:state.gold,k:state.kills,t:state.turn});
    let wall=false;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(state.map[state.player.y+dy]?.[state.player.x+dx]===1){movePlayer(dx,dy);wall=true;break;}
    const unchanged=JSON.stringify({p:state.player,g:state.gold,k:state.kills,t:state.turn})===before;
    newGame();render();stopMotionAnimation();return {blockedMoveStateUnchanged:unchanged,wallAdjacent:wall,artCacheSurvivesRestart:state.art===oldArt};
   });
   assert.equal(mechanics.wallAdjacent,true);assert.equal(mechanics.blockedMoveStateUnchanged,true);assert.equal(mechanics.artCacheSurvivesRestart,true);
   results.push({mobile,stage,captures,mechanics});await c.close();
  }
  const comparisons=[];
  for(const mobile of [false,true]){
   const before=results.find(r=>r.mobile===mobile&&r.stage==='before'),after=results.find(r=>r.mobile===mobile&&r.stage==='after');
   for(let j=0;j<before.captures.length;j++){
    const a=before.captures[j],b=after.captures[j];assert.deepEqual(a.snapshot,b.snapshot);assert.deepEqual(a.camera,b.camera);
    let wallDiff=0,otherDiff=0;for(let y=0;y<768;y++)for(let x=0;x<1152;x++){
     const i=(y*1152+x)*4;if(a.pixels[i]===b.pixels[i]&&a.pixels[i+1]===b.pixels[i+1]&&a.pixels[i+2]===b.pixels[i+2]&&a.pixels[i+3]===b.pixels[i+3])continue;
     const wx=Math.floor(b.camera.x+x/64),wy=Math.floor(b.camera.y+y/64);if(b.floor[wy]?.[wx]===1)wallDiff++;else otherDiff++;
    }
    assert.equal(otherDiff,0);assert.ok(wallDiff>0,a.id);assert.ok(b.artCached>0);
    comparisons.push({mobile,scene:a.id,exactDurableState:true,cameraEqual:true,changedWallPixels:wallDiff,changedNonWallPixels:otherDiff,revisedCacheEntries:b.artCached});
   }
  }
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(failed,[]);
  fs.writeFileSync(path.join(__dirname,'browser.json'),JSON.stringify({browser:browser.version(),parity,comparisons,mechanics:results.map(({mobile,stage,mechanics})=>({mobile,stage,...mechanics})),errors,external,failed,
   transport:'restricted loopback HTTP; offline after bootstrap; actual game.js views plus separate approved-preview parity; not native file://',nativeGR09:'unverified',setup:'Seeded generation; review hero positions; intervals stopped/animation fixed. Desktop/touch viewport emulation, not physical mobile.'},null,2)+'\n');
  console.log('AB02B_BROWSER_OK',parity.rawMaskBiomePixelMatches,'tile matches;',parity.sameSceneLightingPixelMatches,'approved scenes;',comparisons.length,'full-game pairs');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;});
