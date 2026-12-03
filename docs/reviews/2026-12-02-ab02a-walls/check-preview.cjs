const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('/opt/homebrew/lib/node_modules/playwright');
(async()=>{
 const root=path.resolve(__dirname,'../../..'),prefix='docs/previews/2026-12-02-walls/',allowed=['js/art-runtime.js','js/sprites.js',...['index.html','fixtures.js','baseline-wall.js','revised-wall.js','preview.js'].map(x=>prefix+x)];
 const server=http.createServer((req,res)=>{const file=decodeURIComponent(req.url.split('?')[0]).slice(1);if(!allowed.includes(file)){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html':'text/javascript'});res.end(fs.readFileSync(path.join(root,file)));});
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok);});
 const browser=await chromium.launch({channel:'chrome',headless:true}),context=await browser.newContext({viewport:{width:1600,height:1100}}),page=await context.newPage(),errors=[],requests=[];
 const shots=path.join(root,prefix,'captures');fs.mkdirSync(shots,{recursive:true});
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('request',r=>requests.push(r.url()));
 await context.route('**/favicon.ico',r=>r.fulfill({status:204,body:''}));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/'+prefix+'index.html');await page.waitForFunction(()=>window.wallReview);await context.setOffline(true);
  const checks=await page.evaluate(()=>{
   if(!document.getElementById('status').textContent.startsWith('Baseline matches'))throw new Error('Frozen baseline differs');
   Math.random=()=>{throw new Error('Render RNG');};
   const frozen=JSON.stringify(wallReview.scenes),rows=[];
   if(wallReview.normalizedMasks.length!==47)throw new Error('mask count');
   for(const scene of wallReview.scenes)for(const options of [{lighting:'torch',fog:false,collision:false},{lighting:'neutral',fog:false,collision:false},{lighting:'torch',fog:true,collision:false}]){
    const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=1152;a.height=b.height=768;
    const before=wallReview.scenePixels('before',a,scene,options),after=wallReview.scenePixels('after',b,scene,options);let wallDiff=0,floorDiff=0;
    for(let y=0;y<768;y++)for(let x=0;x<1152;x++){
     const i=(y*1152+x)*4;if(before.data[i]===after.data[i]&&before.data[i+1]===after.data[i+1]&&before.data[i+2]===after.data[i+2]&&before.data[i+3]===after.data[i+3])continue;
     const wx=Math.floor(scene.camera.x+x/64),wy=Math.floor(scene.camera.y+y/64);
     if(scene.map[wy][wx]===1)wallDiff++;else floorDiff++;
    }
    if(floorDiff)throw new Error(scene.id+' changed '+floorDiff+' non-wall pixels');if(!wallDiff)throw new Error(scene.id+' no visible revision');
    rows.push({scene:scene.id,...options,changedWallPixels:wallDiff,changedNonWallPixels:floorDiff});
   }
   const patterns=[];
   for(const biome of ['crypt','cavern','kitchen','tavern','throne'])for(const mask of wallReview.normalizedMasks)for(const variant of ['before','after']){
    const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d',{willReadFrequently:true});g.translate(16,16);
    (variant==='before'?wallReview.baselineWallPainter:wallReview.revisedWallPainter)(g,biome,0,0,mask);
    const pixels=g.getImageData(0,0,64,64).data;let outside=0,transparent=0;
    for(let y=0;y<64;y++)for(let x=0;x<64;x++){const alpha=pixels[(y*64+x)*4+3];if(x>=16&&x<48&&y>=16&&y<48){if(alpha!==255)transparent++;}else if(alpha)outside++;}
    if(outside||transparent)throw new Error(JSON.stringify({biome,mask,variant,outside,transparent}));patterns.push({biome,mask,variant,opaque:true,outsidePixels:0});
   }
   if(JSON.stringify(wallReview.scenes)!==frozen)throw new Error('Fixture mutated');
   return {comparisons:rows,patternCount:patterns.length,normalizedPatterns:47,biomes:5,opaqueAndBounded:patterns.every(x=>x.opaque&&!x.outsidePixels),fixtureUnchanged:true,baselineSourceMatch:true};
  });
  // Export the exact native canvas pixels, not independently repainted mockups.
  for(let i=0;i<7;i++){
   await page.selectOption('#scene',String(i));await page.selectOption('#lighting',i>=5?'neutral':'torch');
   const name=await page.evaluate(i=>wallReview.scenes[i].id,i);
   for(const variant of ['before','after']){
    const data=await page.locator('#'+variant).evaluate(c=>c.toDataURL('image/png'));
    fs.writeFileSync(path.join(shots,name+'-'+variant+'.png'),Buffer.from(data.split(',')[1],'base64'));
   }
   const pair=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=2320;c.height=816;const g=c.getContext('2d');g.fillStyle='#11171d';g.fillRect(0,0,c.width,c.height);g.fillStyle='#e3c88f';g.font='20px sans-serif';g.fillText('BEFORE · Current',8,30);g.fillText('AFTER · Proposed',1176,30);g.drawImage(document.getElementById('before'),0,48);g.drawImage(document.getElementById('after'),1168,48);return c.toDataURL('image/png');});
   fs.writeFileSync(path.join(shots,name+'-comparison.png'),Buffer.from(pair.split(',')[1],'base64'));
  }
  for(const biome of ['crypt','cavern','kitchen','tavern','throne']){
   await page.selectOption('#biome',biome);const data=await page.locator('#topology').evaluate(c=>c.toDataURL('image/png'));fs.writeFileSync(path.join(shots,'patterns-'+biome+'.png'),Buffer.from(data.split(',')[1],'base64'));
  }
  await page.selectOption('#scene','5');await page.selectOption('#view','pair');await page.setViewportSize({width:390,height:844});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:path.join(shots,'narrow-page.png'),fullPage:true});
  assert.deepEqual(errors,[]);assert.ok(!requests.some(r=>r.endsWith('game.js')||/^https:\/\//.test(r)));
  fs.writeFileSync(path.join(__dirname,'verification.json'),JSON.stringify({browser:browser.version(),transport:'restricted loopback HTTP; offline after bootstrap; no file:// or native visibility claim',...checks,errors,loadedPaths:requests.map(u=>new URL(u).pathname),narrowNoOverflow:true,nativeGR09:'unverified'},null,2)+'\n');
  console.log('AB02A_PREVIEW_OK',checks.comparisons.length,'same-scene comparisons;',checks.patternCount,'bounded/opaque tile cases');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;});
