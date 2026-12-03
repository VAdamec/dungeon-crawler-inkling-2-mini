// HTTP visual/interaction probe: serves only the public five runtime files on loopback.
// This does not open file:// or claim file-protocol/native visibility acceptance.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('/opt/homebrew/lib/node_modules/playwright');
(async()=>{
 const evidence=__dirname,root=path.resolve(__dirname,'../../..'),files=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js'];
 const roots={before:'/tmp/dungeon-ab01-before',after:root},mime={'.html':'text/html','.css':'text/css','.js':'text/javascript'};
 const server=http.createServer((req,res)=>{
  const match=/^\/(before|after)\/(.+)$/.exec(req.url.split('?')[0]);
  if(req.url.endsWith('/favicon.ico')){res.writeHead(204);res.end();return;}
  if(!match||!files.includes(match[2])){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(match[2])],'Cache-Control':'no-store'});res.end(fs.readFileSync(path.join(roots[match[1]],match[2])));
 });
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok);});
 const base='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({channel:'chrome',headless:true});
 const shots=path.join(evidence,'screenshots');fs.mkdirSync(shots,{recursive:true});
 const results=[],errors=[],external=[],failedRequests=[];
 try {
  for(const [stage,mobile,landscape,kind] of [
   ['before',false,false,'scroll'],['before',true,false,'scroll'],
   ...[false,true].flatMap(m=>['fresh','scroll','cheat','retreat'].map(k=>['after',m,false,k])),['after',true,true,'scroll']]){
   const ctx=await browser.newContext({viewport:landscape?{width:844,height:390}:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile,acceptDownloads:true});
   await ctx.addInitScript(()=>{
    const interval=setInterval;window.intervals=[];window.setInterval=(...a)=>{const id=interval(...a);intervals.push(id);return id;};
    let seed=42;Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);
    for(const k of ['getItem','setItem','removeItem','clear'])Storage.prototype[k]=()=>{throw new Error('Storage dependency');};
    indexedDB.open=()=>{throw new Error('IndexedDB dependency');};
   });
   await ctx.route('**/favicon.ico',route=>route.fulfill({status:204,body:''}));
   const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   p.on('requestfailed',r=>failedRequests.push({url:r.url(),error:r.failure()?.errorText}));
   p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base+'/'))external.push(r.url());});
   await p.goto(base+'/'+stage+'/index.html');await p.keyboard.press('Enter');await p.evaluate(()=>intervals.forEach(clearInterval));await ctx.setOffline(true);
   if(kind!=='fresh'){
    await p.evaluate(()=>{enterFloor(2,false,true);state.player.x=state.upstairs.x;state.player.y=state.upstairs.y;
     state.townScrolls=2;state.player.hp=37;state.player.mp=7;state.gold=500;state.activeTime=100;state.retreatReadyAt=0;render();canvas.focus();});
    if(kind==='scroll')await p.keyboard.press('j');
    else if(kind==='cheat'){await p.keyboard.press('~');await p.locator('#consoleInput').fill('teleportTown');await p.keyboard.press('Enter');await p.keyboard.press('Escape');}
    else {await p.keyboard.press('Enter');await p.keyboard.press('y');}
   }
   assert.equal(await p.evaluate(()=>state.area),'town');
   const data=await p.evaluate(()=>({gateInView:inRenderCamera(state.townGate.x,state.townGate.y),exit:state.townExit,open:state.townPortalOpen,
    objective:objectiveText(),hp:state.player.hp,mp:state.player.mp,scrolls:state.townScrolls,cooldown:state.retreatReadyAt,companion:state.companion&&state.companion.id,
    marker:document.querySelector('.map-gate')?.textContent||null,overflow:document.documentElement.scrollWidth>innerWidth}));
   assert.equal(data.gateInView,false);assert.equal(data.overflow,false);
   if(stage==='after'&&kind!=='fresh'){
    assert.match(data.objective,/depth 2/);assert.match(data.objective,kind==='retreat'?/Space.*◇ gate/:/Press J to return now/);
    assert.equal(data.open,kind!=='retreat');assert.ok(data.marker);assert.equal(data.mp,7);
   }
   const name=stage+'-'+(landscape?'landscape':mobile?'touch':'desktop')+'-'+kind;
   await p.screenshot({path:path.join(shots,name+'-arrival.png')});
   if(kind==='scroll'){
    // Same setup/camera/frame for before/after edge-culling captures.
    const edge=await p.evaluate(()=>{state.player.x=state.townGate.x-9;state.player.y=state.townGate.y;clearMovementAnimation();updateCamera();
     window.portalDraws=[];const draw=drawWorldSprite;drawWorldSprite=(...a)=>{if(a[0]==='townPortal')portalDraws.push(a);return draw(...a);};drawFloorDetails();
     return {tileVisible:inRenderCamera(state.townGate.x,state.townGate.y),artVisible:inArtCamera('townPortal',state.townGate.x,state.townGate.y),draws:portalDraws.length};});
    assert.equal(edge.tileVisible,false);assert.equal(edge.artVisible,true);assert.equal(edge.draws,stage==='after'?1:0);
    await p.evaluate(()=>{stopMotionAnimation();state.motion.time=0;draw();stopMotionAnimation();});
    await p.locator('#game').screenshot({path:path.join(shots,name+'-edge.png')});data.edge=edge;
   }
   if(stage==='after'&&kind!=='fresh'){
    // Real save Blob/FileReader transport, including preview Cancel and explicit commit.
    await p.keyboard.press('?');const event=p.waitForEvent('download');await p.locator('#saveGameButton').click();
    const file=path.join('/tmp','dungeon-ab01-'+name+'.json');await(await event).saveAs(file);
    const dto=JSON.parse(fs.readFileSync(file));assert.equal(dto.run.townExit.reason,kind);assert.equal(dto.run.townPortalOpen,kind!=='retreat');
    await p.locator('#loadGameButton').click();await p.locator('#saveLoadFile').setInputFiles(file);await p.waitForFunction(()=>state.loadSession?.ui.phase==='ready');
    await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>state.townExit.reason),kind);
    await p.locator('#loadGameButton').click();await p.locator('#saveLoadFile').setInputFiles(file);await p.waitForFunction(()=>state.loadSession?.ui.phase==='ready');
    await p.locator('#confirmSaveLoad').click();await p.waitForFunction(()=>!state.loadSession);
    const actual=await p.evaluate(createdAt=>JSON.parse(serializeSaveData(state,{createdAt,hidden:false,tradeOpen:false,companionOpen:false})).run,dto.createdAt);
    assert.deepEqual(actual,dto.run);data.nativeFileInputRoundTrip=true;
    await p.evaluate(()=>{state.player.x=state.merchant.x;state.player.y=state.merchant.y;render();canvas.focus();});
    await p.keyboard.press('Space');await p.locator('#tradeBuyList [data-trade-key="stock:0"]').click();await p.locator('#addTradePurchase').click();await p.locator('#cancelTrade').click();
    assert.equal(await p.evaluate(()=>state.gold),500);assert.deepEqual(await p.evaluate(()=>state.townExit),data.exit);
    const destination=await p.evaluate(()=>safeTownExitTile(state.townExit));
    if(kind==='retreat'){
     await p.evaluate(()=>{canvas.focus();});await p.keyboard.press('j');assert.equal(await p.evaluate(()=>state.area),'town');
    }
    if(kind==='retreat'||kind==='cheat'){
     await p.evaluate(()=>{state.player.x=state.townGate.x;state.player.y=state.townGate.y;render();canvas.focus();});
     await p.locator('#game').screenshot({path:path.join(shots,name+'-at-gate.png')});await p.keyboard.press('Space');
    }else{
     // J works from the spawn even though the gate is outside its viewport.
     await p.evaluate(()=>{state.player.x=state.town.spawn.x;state.player.y=state.town.spawn.y;render();canvas.focus();});await p.keyboard.press('j');
    }
    const returned=await p.evaluate(()=>({area:state.area,depth:state.depth,x:state.player.x,y:state.player.y,hp:state.player.hp,mp:state.player.mp,
     scrolls:state.townScrolls,cooldown:state.retreatReadyAt,companion:state.companion&&state.companion.id,exit:state.townExit,open:state.townPortalOpen}));
    assert.deepEqual(returned,{area:'dungeon',depth:2,...destination,hp:data.hp,mp:7,scrolls:data.scrolls,cooldown:data.cooldown,companion:data.companion,exit:null,open:false});
    assert.equal(await p.evaluate(()=>returnThroughTownPortal()),false);data.returnedOnce=true;
   }
   results.push({stage,mobile,landscape,kind,...data});await ctx.close();
  }
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(failedRequests,[]);
  fs.writeFileSync(path.join(evidence,'browser.json'),JSON.stringify({browser:browser.version(),transport:'Restricted loopback HTTP serves only five public runtime files; network set offline after load. Not file:// acceptance.',results,errors,external,failedRequests,
   nativeGR09:'unverified',setup:'Seed42; positions/resources staged, normal intervals stopped. Native keyboard/click events and Blob/FileReader transport; not native chooser Cancel/minimize, physical mobile or natural play.'},null,2)+'\n');
  console.log('AB01_BROWSER_OK',results.length,'scenarios');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;});
