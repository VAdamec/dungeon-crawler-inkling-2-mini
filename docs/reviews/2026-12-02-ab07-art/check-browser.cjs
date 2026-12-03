const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const {chromium}=require('/opt/homebrew/lib/node_modules/playwright');
(async()=>{
 const root=path.resolve(__dirname,'../../..'),files=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js'];
 const gold=path.join(root,'docs/reviews/2026-12-02-ab05a-compatibility'),manifest=JSON.parse(fs.readFileSync(path.join(gold,'fixture-manifest.json'))),legacy=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(gold,'fixtures/multi-floor-legacy-town.json.gz'))));
 const server=http.createServer((req,res)=>{const name=req.url.split('?')[0].slice(1);if(!files.includes(name)){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':name.endsWith('.html')?'text/html':name.endsWith('.css')?'text/css':'text/javascript'});res.end(fs.readFileSync(path.join(root,name)));});
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok);});
 const base='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({channel:'chrome',headless:true}),errors=[],external=[],results=[],shots=path.join(__dirname,'screenshots');fs.mkdirSync(shots,{recursive:true});
 function watch(p){p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});p.on('requestfailed',r=>errors.push('failed '+r.url()));p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});}
 async function pageFor(c){await c.route('**/favicon.ico',r=>r.fulfill({status:204,body:''}));await c.addInitScript(()=>{window.setInterval=()=>0;});const p=await c.newPage();watch(p);await p.goto(base+'/index.html');await c.setOffline(true);return p;}
 async function snapshot(p){return p.evaluate(context=>JSON.parse(serializeSaveData(state,context)),manifest.context);}
 async function download(p){const event=p.waitForEvent('download');await p.click('#saveGameButton');const d=await event,stream=await d.createReadStream(),parts=[];for await(const part of stream)parts.push(part);return JSON.parse(Buffer.concat(parts));}
 async function choose(p,button,dto,name='adventure.json'){await p.click(button);await p.locator('#saveLoadFile').setInputFiles({name,mimeType:'application/json',buffer:Buffer.from(typeof dto==='string'?dto:JSON.stringify(dto))});}
 try{
 for(const mobile of [false,true]){
  const options={viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile,acceptDownloads:true};const c=await browser.newContext(options),p=await pageFor(c);await p.keyboard.press('Enter');
  assert.equal(await p.evaluate(()=>state.campaignId),'legacy-2.1');const before=await snapshot(p);
  await p.keyboard.press('?');const initial=await download(p);assert.equal(initial.formatVersion,2);assert.equal(initial.run.campaignId,'legacy-2.1');assert.deepEqual(initial.run.petrification,{frozenUntil:0,protectedUntil:0});
  await choose(p,'#loadGameButton',legacy,'old-release-2.1.json');await p.waitForFunction(()=>!document.getElementById('confirmSaveLoad').disabled);assert.match(await p.textContent('#saveLoadPreview'),/Legacy campaign · Save format 1/);
  await p.screenshot({path:path.join(shots,(mobile?'touch':'desktop')+'-v1-preview.png')});await p.keyboard.press('Escape');assert.deepEqual(await snapshot(p),before,'preview Cancel leaves run unchanged');
  await choose(p,'#loadGameButton',legacy);await p.waitForFunction(()=>!document.getElementById('confirmSaveLoad').disabled);await p.click('#confirmSaveLoad');await p.waitForFunction(()=>!state.loadSession&&state.depth===2&&Object.keys(state.floors).length===15);
  const imported=await snapshot(p),expected=structuredClone(legacy);expected.formatVersion=2;expected.run.campaignId='legacy-2.1';expected.run.petrification={frozenUntil:0,protectedUntil:0};assert.deepEqual(imported,expected);
  await p.screenshot({path:path.join(shots,(mobile?'touch':'desktop')+'-legacy-loaded.png')});
  await p.keyboard.press('?');const saved=await download(p);assert.equal(saved.formatVersion,2);assert.deepEqual(saved.run,expected.run,'real downloaded v2 preserves legacy run');
  const unavailable=JSON.parse(fs.readFileSync(path.join(root,'docs/reviews/2026-12-02-ab05b2-milestones/candidate-wire-v2.json')));
  await choose(p,'#loadGameButton',JSON.stringify(unavailable)+' '.repeat(70000),'trusted-legacy-2.1.json');await p.waitForFunction(()=>document.getElementById('saveLoadStatus').textContent.includes('campaign is not available'));assert.equal(await p.isDisabled('#confirmSaveLoad'),true);
  await p.screenshot({path:path.join(shots,(mobile?'touch':'desktop')+'-unavailable.png')});await p.keyboard.press('Escape');assert.deepEqual(await snapshot(p),expected);
  const fresh=await browser.newContext(options),q=await pageFor(fresh);await choose(q,'#launchLoadGame',saved,'portable-v2.json');await q.waitForFunction(()=>!document.getElementById('confirmSaveLoad').disabled);assert.match(await q.textContent('#saveLoadPreview'),/Legacy campaign · Save format 2/);await q.click('#confirmSaveLoad');await q.waitForFunction(()=>state.started&&!state.loadSession&&state.depth===2&&Object.keys(state.floors).length===15);assert.deepEqual(await snapshot(q),expected,'fresh context v2 file load');
  results.push({mobile,initialV2Download:true,v1PreviewCancelExact:true,v1Confirmed15FloorLoadExact:true,v2DownloadExact:true,wellFormedCandidateCooperativeRefused:true,filenameIgnored:true,freshContextV2LoadExact:true});await fresh.close();await c.close();
 }
 // Isolated candidate model in this page only: explicit-ID admission stays closed.
 const c=await browser.newContext({viewport:{width:1440,height:1000}}),p=await pageFor(c);await p.keyboard.press('Enter');
 await p.evaluate(()=>{
   clearMovementAnimation();window.requestAnimationFrame=()=>1;window.cancelAnimationFrame=()=>{};window.originalRules=campaignRules;campaignRules=function(id){return arguments.length?window.originalRules(id):MILESTONE_CAMPAIGN;};
   state.campaignId=MILESTONE_CAMPAIGN_ID;enterFloor(40,false,true);clearBossIntro();
   const boss=state.boss,spot=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>({x:boss.x+x,y:boss.y+y})).find(t=>state.map[t.y][t.x]===0);
   state.player.x=spot.x;state.player.y=spot.y;state.player.hp=state.player.maxHp=10000;state.player.mp=state.player.maxMp=100;
   state.player.spells.frostbolt=true;state.equipment.weapon={name:'Fixture Bow',range:4};state.monsters=[boss];state.companion=null;state.activeTime=10.25;
   clearMovementAnimation();updateCamera();revealAroundPlayer();applyMedusaContact(boss);render();
 });
 const frozen=await p.evaluate(()=>({x:state.player.x,y:state.player.y,turn:state.turn,hp:state.boss.hp,mp:state.player.mp,status:{...state.petrification}}));
 await p.keyboard.press('ArrowUp');await p.keyboard.press('e');assert.deepEqual(await p.evaluate(()=>[state.player.x,state.player.y,state.turn,state.boss.hp]),[frozen.x,frozen.y,frozen.turn,frozen.hp]);
 await p.screenshot({path:path.join(shots,'candidate-stone-model.png')});
 await p.keyboard.press('?');await p.evaluate(()=>advanceActiveTime(100));assert.equal(await p.evaluate(()=>state.activeTime),10.25);await p.keyboard.press('Escape');
 await p.keyboard.press('v');assert.ok(await p.evaluate(()=>state.boss.hp)<frozen.hp);assert.ok(await p.evaluate(()=>state.player.mp)<frozen.mp);assert.deepEqual(await p.evaluate(()=>state.petrification),frozen.status);
 await p.evaluate(()=>advanceActiveTime(2));assert.equal(await p.evaluate(()=>isPetrified()),false);assert.equal(await p.evaluate(()=>applyMedusaContact(state.boss)),false);
 await p.evaluate(()=>advanceActiveTime(2));assert.equal(await p.evaluate(()=>applyMedusaContact(state.boss)),true);
 assert.equal(await p.evaluate(()=>{try{campaignRules(MILESTONE_CAMPAIGN_ID);return false}catch(e){return /unavailable/.test(e.message)}}),true);
 results.push({isolatedCandidateModel:true,physicalKeyboardBlocked:true,spellKeyboardAllowed:true,helpClockFrozen:true,thawAndProtectionBoundaries:true,explicitAdmissionStillClosed:true});await c.close();
 // Controlled candidate models; no production/public admission change.
 for(const mobile of [false,true]){
  const c=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile}),p=await pageFor(c);await p.keyboard.press('Enter');
  await p.evaluate(()=>{clearMovementAnimation();window.requestAnimationFrame=()=>1;window.cancelAnimationFrame=()=>{};window.ab07Rules=campaignRules;campaignRules=function(id){return arguments.length?window.ab07Rules(id):MILESTONE_CAMPAIGN;};state.campaignId=MILESTONE_CAMPAIGN_ID;});
  const rows=[];
  for(const depth of [40,60,80]){
   const prep=await p.evaluate(depth=>{
    enterFloor(depth,false,true);clearBossIntro();clearBossDefeat();const boss=state.boss;
    state.player.x=boss.x+2;state.player.y=boss.y;state.player.hp=state.player.maxHp=10000;state.player.mp=state.player.maxMp=100;state.player.spells.frostbolt=true;
    clearMovementAnimation();updateCamera();revealAroundPlayer();state.motion.directions[actorMotionKey(boss)]='left';render();
    const before=JSON.stringify(projectSaveData(state,{createdAt:'2026-12-02T18:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false}).run),random=Math.random;Math.random=()=>{throw Error('draw RNG')};
    for(let i=0;i<4;i++){state.motion.time=i*.09;draw();}Math.random=random;
    if(JSON.stringify(projectSaveData(state,{createdAt:'2026-12-02T18:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false}).run)!==before)throw Error('draw changed durable state');
    const times=[];for(let i=0;i<40;i++){const t=performance.now();draw();times.push(performance.now()-t);}times.sort((a,b)=>a-b);
    return {depth,visual:monsterVisual(boss),warmDrawMedianMs:times[20],warmDrawMaxMs:times[39]};
   },depth);
   const prefix=(mobile?'touch':'desktop')+'-'+depth;
   await p.locator('#game').screenshot({path:path.join(shots,prefix+'-arena.png')});
   if(depth===40){await p.evaluate(()=>{state.player.x=state.boss.x+1;state.player.y=state.boss.y;applyMedusaContact(state.boss);state.motion.directions.player='right';render();});await p.locator('#game').screenshot({path:path.join(shots,prefix+'-stone.png')});await p.evaluate(()=>advanceActiveTime(4));}
   if(depth===60){await p.keyboard.press('v');assert.equal(await p.evaluate(()=>state.motion.projectiles.some(q=>q.dissipates)),true);await p.evaluate(()=>{for(const q of state.motion.projectiles)q.elapsed=q.duration*.75;draw();});await p.locator('#game').screenshot({path:path.join(shots,prefix+'-dissipation.png')});}
   await p.evaluate(()=>{clearMovementAnimation();state.motion.directions[actorMotionKey(state.boss)]='left';startBossIntro(state.boss);advanceBossIntro(.7);draw();});assert.equal(await p.evaluate(()=>bossIntroScene().frame),4);assert.equal(await p.evaluate(()=>bossIntroScene().direction),'left');
   await p.locator('#game').screenshot({path:path.join(shots,prefix+'-intro.png')});await p.keyboard.press('Escape');
   await p.evaluate(()=>damageMonster(state.boss,state.boss.hp,'scripted'));const once=await p.evaluate(()=>[state.gold,state.kills,state.unlockedCompanions.length]);await p.evaluate(()=>{advanceBossDefeat(.9);draw();});assert.equal(await p.evaluate(()=>bossDefeatScene().frame),5);
   await p.locator('#game').screenshot({path:path.join(shots,prefix+'-defeat.png')});await p.keyboard.press('Escape');assert.deepEqual(await p.evaluate(()=>[state.gold,state.kills,state.unlockedCompanions.length]),once);await p.evaluate(()=>render());
   await p.locator('#game').screenshot({path:path.join(shots,prefix+'-follower.png')});assert.equal(await p.evaluate(()=>companionVisual(state.companion).scale*companionVisual(state.companion).size.height),await p.evaluate(()=>spriteDimensions('knight').height));
   rows.push({...prep,introActionFrame:4,defeatFrame:5,capturedFacing:true,readOnlyDraw:true,halfHeightFollower:true,onceOnlyRewards:true});
  }
  assert.equal(await p.evaluate(()=>{try{campaignRules(MILESTONE_CAMPAIGN_ID);return false}catch(e){return /unavailable/.test(e.message)}}),true);
  results.push({mobile,controlledCandidateArt:rows});await c.close();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 fs.writeFileSync(path.join(__dirname,'browser.json'),JSON.stringify({browser:browser.version(),results,errors,external,transport:'restricted loopback HTTP; offline after bootstrap; actual Blob downloads/FileReader/automated file-input uploads; desktop/touch emulation, not native file://, OS chooser or physical mobile',nativeGR09:'unverified'},null,2)+'\n');console.log('AB07_BROWSER_OK desktop/touch real v2 downloads, v1 cancel/confirm, 15-floor migration, unavailable cooperative import, fresh-context v2 load');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;});
