// Development-only paired browser measurements. Runtime has no dependency on this file.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),{performance}=require('node:perf_hooks');
const assert=require('node:assert/strict'),{chromium}=require('/opt/homebrew/lib/node_modules/playwright');
(async()=>{const [base,current,out]=process.argv.slice(2);if(!out)throw Error('Usage: node check-gr09-performance.cjs baseline-dir candidate-dir output-dir');fs.mkdirSync(out,{recursive:true});
 const http=require('node:http'),roots={baseline:base,candidate:current},allowed=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js'];
 const server=http.createServer((req,res)=>{const [,variant,...parts]=req.url.split('?')[0].split('/'),name=parts.join('/');if(!roots[variant]||!allowed.includes(name)){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':name.endsWith('.html')?'text/html':name.endsWith('.css')?'text/css':'text/javascript','Cache-Control':'no-store'});res.end(fs.readFileSync(path.join(roots[variant],name)));});await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({channel:'chrome',headless:true});try{const samples=[],errors=[],remote=[];
 for(let trial=0;trial<3;trial++)for(const [variant,root]of (trial%2?[['candidate',current],['baseline',base]]:[['baseline',base],['candidate',current]])){
  const context=await browser.newContext({viewport:{width:1450,height:1100}}),p=await context.newPage(),cdp=await context.newCDPSession(p);await cdp.send('Performance.enable');
  p.on('pageerror',e=>errors.push(variant+': '+e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin))remote.push(r.url());});
  await context.route('**/favicon.ico',r=>r.fulfill({status:204,body:''}));await p.addInitScript(()=>{let seed=713;Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);window.setInterval=()=>0;window.gr09Canvases=[];const create=document.createElement.bind(document);document.createElement=(name,...a)=>{const el=create(name,...a);if(name.toLowerCase()==='canvas')gr09Canvases.push(new WeakRef(el));return el;};});
  const start=performance.now();await p.goto(origin+'/'+variant+'/index.html');await context.setOffline(true);await p.locator('#startGame').waitFor({state:'visible'});const launchMs=performance.now()-start;
  const cold=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));await p.locator('#startGame').click();await p.evaluate(()=>{state.audio.enabled=false;});
  const scenes=[];
  for(const [label,depth,biome]of [['town',0,'town'],['crypt',1,'crypt'],['cavern',2,'cavern'],['kitchen',3,'kitchen'],['tavern',7,'tavern'],['throne',50,'throne'],['dragon',100,'throne']]){
   const draw=await p.evaluate(({depth,biome})=>{if(depth)enterFloor(depth,false,true);else enterTown();clearBossIntro();clearBossDefeat();clearMovementAnimation();if(state.boss){state.player.x=state.boss.x+2;state.player.y=state.boss.y;updateCamera();revealAroundPlayer();}state.helpOpen=true;
    for(let i=0;i<20;i++){state.motion.time=i/9;draw();renderMinimap();}state.motion.time=0;const times=[];
    for(let i=0;i<100;i++){const t=performance.now();draw();renderMinimap();times.push(performance.now()-t);}times.sort((a,b)=>a-b);
    const saved=drawDungeonTile;let tiles=0;drawDungeonTile=(...a)=>{tiles++;saved(...a);};draw();drawDungeonTile=saved;
    return {p50:times[50],p95:times[95],max:times[99],tiles,player:[state.player.x,state.player.y],depth:state.depth,durable:JSON.stringify(captureSaveData(state,{createdAt:'2026-12-02T18:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false})),pixels:canvas.toDataURL()};},{depth,biome});
   await cdp.send('HeapProfiler.collectGarbage');const metrics=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
   const cache=await p.evaluate(()=>{const seen=new Set();let decodedBytes=0;function walk(v){if(!v||typeof v!=='object'||seen.has(v))return;seen.add(v);if(ArrayBuffer.isView(v)){decodedBytes+=v.byteLength;return;}if(v instanceof HTMLCanvasElement)return;for(const x of v instanceof Map?v.values():Object.values(v))walk(x);}walk(state.art);
    const canvases=[...new Set(gr09Canvases.map(r=>r.deref()).filter(Boolean))];return {liveCacheCanvases:canvases.length,canvasRGBABytes:canvases.reduce((n,c)=>n+c.width*c.height*4,0),decodedBytes};});const crypto=require('node:crypto'),hash=s=>crypto.createHash('sha256').update(s).digest('hex');draw.durableSha256=hash(draw.durable);draw.pixelSha256=hash(draw.pixels);delete draw.durable;delete draw.pixels;scenes.push({label,...draw,...cache,jsHeapBytes:metrics.JSHeapUsedSize});
  }
  const candidateArt=[];
  if(variant==='candidate')for(const [label,depth]of [['medusa',40],['wizard',60],['golem',80]]){
    const result=await p.evaluate(({label,depth})=>{
      if(!window.perfRules){window.perfRules=campaignRules;campaignRules=function(id){return arguments.length?window.perfRules(id):MILESTONE_CAMPAIGN;};}
      state.campaignId=MILESTONE_CAMPAIGN_ID;state.helpOpen=false;enterFloor(depth,false,true);clearBossIntro();clearBossDefeat();state.helpOpen=true;
      state.player.x=state.boss.x+2;state.player.y=state.boss.y;updateCamera();revealAroundPlayer();
      const times=[];for(let i=0;i<20;i++)draw();for(let i=0;i<100;i++){const at=performance.now();draw();renderMinimap();times.push(performance.now()-at);}times.sort((a,b)=>a-b);
      const role=monsterVisual(state.boss).sprite;for(const dir of ['front','back','left','right'])for(let f=0;f<6;f++)drawSpriteAnchored(role,100,100,2,f,dir);
      return {label,role,p50:times[50],p95:times[95],max:times[99]};
    },{label,depth});candidateArt.push(result);
  }
  let candidateArtCache=null;
  if(variant==='candidate'){
   candidateArtCache=await p.evaluate(()=>{
    const live=()=>new Set(gr09Canvases.map(r=>r.deref()).filter(Boolean)).size;
    const roles=['bossMedusa','bossDarkWizard','golem','petrifiedHero','freezeAura','magicDissipation'];let frames=0;
    const paint=scale=>{for(const role of roles){const ch=ART_RUNTIME.characters[role];if(ch){for(const [dir,rows]of Object.entries(ch.dirs))for(let f=0;f<rows.length;f++)drawSpriteAnchored(role,100,100,scale,f,dir);}else for(let f=0;f<ART_RUNTIME.items[role].frames.length;f++)drawSpriteAnchored(role,100,100,scale,f);}};
    paint(2);const warmed=live();for(let i=0;i<20;i++)paint(1+i/10);const first=live();for(let i=0;i<20;i++)paint(3+i/10);const second=live();
    if(first!==warmed||second!==first)throw Error('candidate scale cache growth');
    for(const role of roles){const ch=ART_RUNTIME.characters[role];frames+=ch?Object.values(ch.dirs).reduce((n,r)=>n+r.length,0):ART_RUNTIME.items[role].frames.length;}
    return {frames,warmedCanvases:warmed,afterVariedScales:first,afterMoreScales:second,scaleIndependent:true};
   });
   await cdp.send('HeapProfiler.collectGarbage');candidateArtCache.jsHeapBytes=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value])).JSHeapUsedSize;
  }
  const plateau=await p.evaluate(()=>{const live=()=>new Set(gr09Canvases.map(r=>r.deref()).filter(Boolean)).size;const before=live();for(let i=0;i<500;i++){draw();renderMinimap();}return {before,after:live()};});assert.equal(plateau.before,plateau.after,'stable scene cache must plateau');
  const scaleStress=await p.evaluate(()=>{const live=()=>new Set(gr09Canvases.map(r=>r.deref()).filter(Boolean)).size;const before=live();for(let i=0;i<200;i++)drawSprite('knight',100,100,1+i/100,i%4,'back');const first=live();for(let i=0;i<200;i++)drawSprite('knight',100,100,4+i/100,i%4,'back');return {addedFirst:first-before,addedSecond:live()-first};});if(variant==='candidate'){assert.ok(scaleStress.addedFirst<=4);assert.equal(scaleStress.addedSecond,0,'cinematic scales must not grow source cache');}
  let animation=null;if(trial===0){await p.bringToFront();await p.evaluate(()=>{enterFloor(1,false,true);clearBossIntro();clearBossDefeat();state.helpOpen=false;state.consoleOpen=false;state.pause=null;state.player.x=40;state.player.y=30;updateCamera();state.monsters=[{id:999,x:41,y:30,hp:20,maxHp:20,sprite:'bat'}];state.companion=null;state.hazards=[];clearMovementAnimation();window.gr09Paints=[];window.gr09Draw=draw;draw=()=>{gr09Paints.push(performance.now());gr09Draw();};requestMotionFrame();});await p.waitForTimeout(2100);
   animation=await p.evaluate(()=>{stopMotionAnimation();draw=gr09Draw;const t=gr09Paints;return {paints:t.length,spanMs:t.at(-1)-t[0],fps:(t.length-1)*1000/(t.at(-1)-t[0]),motionSeconds:state.motion.time};});assert.ok(animation.fps<=31,'animation 30fps cap');assert.ok(animation.fps>=15,'headless animation remains active');}
  const files=['index.html','style.css','js/game.js','js/sprites.js',...(fs.existsSync(path.join(root,'js/art-runtime.js'))?['js/art-runtime.js']:[])];
  const source=files.filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n');const compileMs=await p.evaluate(source=>{const t=performance.now();new Function(source);return performance.now()-t;},source);
  samples.push({variant,trial,launchMs,initialScriptMs:cold.ScriptDuration*1000,constructorCompileMs:compileMs,sourceBytes:Object.fromEntries(files.map(f=>[f,fs.statSync(path.join(root,f)).size])),scenes,candidateArt,candidateArtCache,plateau,scaleStress,animation});await context.close();
 }
 const summary={};for(const variant of ['baseline','candidate']){const rows=samples.filter(r=>r.variant===variant),median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)];summary[variant]={launchMedianMs:median(rows.map(r=>r.launchMs)),initialScriptMedianMs:median(rows.map(r=>r.initialScriptMs)),constructorCompileMedianMs:median(rows.map(r=>r.constructorCompileMs)),sourceBytes:Object.values(rows[0].sourceBytes).reduce((a,b)=>a+b,0),scenes:rows[0].scenes.map(s=>({label:s.label,p50MedianMs:median(rows.map(r=>r.scenes.find(x=>x.label===s.label).p50)),p95MedianMs:median(rows.map(r=>r.scenes.find(x=>x.label===s.label).p95)),canvasRGBABytes:s.canvasRGBABytes,decodedBytes:s.decodedBytes,jsHeapBytes:s.jsHeapBytes})),animation:rows[0].animation,scaleStress:rows[0].scaleStress};}
 for(let t=0;t<3;t++){const a=samples.find(s=>s.variant==='baseline'&&s.trial===t),b=samples.find(s=>s.variant==='candidate'&&s.trial===t);for(let i=0;i<7;i++){assert.equal(a.scenes[i].durableSha256,b.scenes[i].durableSha256,'matched legacy durable '+a.scenes[i].label);assert.equal(a.scenes[i].pixelSha256,b.scenes[i].pixelSha256,'matched legacy pixels '+a.scenes[i].label);}}
 assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);assert.ok(summary.candidate.scenes.every(s=>s.p95MedianMs<1000/30),'candidate draw budget');
 const report={date:'2026-12-02',nativeGR09:'unverified',baseline:'pre-AB07 worktree snapshot /tmp/dungeon-ab07-before; not released2.1.0',transport:'restricted loopback HTTP; offline after bootstrap; no native file URL observation',browser:await browser.version(),viewport:[1450,1100],seed:713,trials:3,method:'Same Chrome process/machine, pre-AB07 versus current AB08 source, fresh contexts, alternating order, warm filesystem; intervals disabled. Seven matched seeded scenes, 20 warmups/100 draw+minimap samples. Canvas figures are RGBA backing-size estimates, not GPU/RSS. V8 heap from forced-GC CDP; typed arrays counted separately. Constructor compile is lazy-function diagnostic, not isolated eager parse time. Fresh-page launch includes parse/execute/layout; this is not cold-machine startup.',summary,samples,errors,remote};fs.writeFileSync(path.join(out,'performance.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(summary));
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}})().catch(e=>{console.error(e);process.exitCode=1;});
