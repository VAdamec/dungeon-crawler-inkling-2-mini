const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('/opt/homebrew/lib/node_modules/playwright');
(async()=>{
 const root=path.resolve(__dirname,'../../..'),files=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js'];
 const server=http.createServer((req,res)=>{const m=/^\/(before|after)\/(.+)$/.exec(req.url.split('?')[0]);if(!m||!files.includes(m[2])){res.writeHead(404);res.end();return;}
 const f=path.join(m[1]==='before'?'/tmp/dungeon-ab03-before':root,m[2]);res.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html':f.endsWith('.css')?'text/css':'text/javascript'});res.end(fs.readFileSync(f));});
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok);});
 const base='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({channel:'chrome',headless:true}),errors=[],external=[],results=[];
 const shots=path.join(__dirname,'screenshots');fs.mkdirSync(shots,{recursive:true});
 try{
 for(const mobile of [false,true])for(const stage of ['before','after']){
 const c=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile});await c.route('**/favicon.ico',r=>r.fulfill({status:204,body:''}));
 await c.addInitScript(()=>{window.setInterval=()=>0;let seed=20261202;Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);});
 const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});p.on('requestfailed',r=>errors.push('failed '+r.url()));p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});
 await p.goto(base+'/'+stage+'/index.html');await p.keyboard.press('Enter');await c.setOffline(true);
 const captures=[];
 for(const id of ['marmalade','pip','dragon']){
 const snapshot=await p.evaluate(id=>{if(state.area==='town')enterDungeonFromTown();clearBossIntro();clearBossDefeat();clearMovementAnimation();
 unlockCompanion(id);activateCompanion(id);clearMovementAnimation();state.companionSpeech={text:'Half a hero. Twice the attitude.',expiresAt:state.activeTime+5};
 state.motion.time=0;updateCamera();render();stopMotionAnimation();return serializeSaveData(state,{createdAt:'2026-12-02T12:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false});},id);
 const image=await p.locator('#game').evaluate(c=>c.toDataURL());fs.writeFileSync(path.join(shots,`${stage}-${mobile?'touch':'desktop'}-${id}.png`),Buffer.from(image.split(',')[1],'base64'));captures.push({id,snapshot:JSON.parse(snapshot)});
 }
 const town=await p.evaluate(()=>{enterTown();state.companion=null;syncStarterActors();state.player.x=53;state.player.y=29;clearMovementAnimation();updateCamera();render();stopMotionAnimation();return serializeSaveData(state,{createdAt:'2026-12-02T12:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false});});
 fs.writeFileSync(path.join(shots,`${stage}-${mobile?'touch':'desktop'}-town.png`),Buffer.from((await p.locator('#game').evaluate(c=>c.toDataURL())).split(',')[1],'base64'));
 let measurements;
 if(stage==='after'){
 measurements=await p.evaluate(()=>{
  const canvas=document.createElement('canvas');canvas.width=1100;canvas.height=Object.keys(COMPANIONS).length*120+60;const g=canvas.getContext('2d');
  const rows=[];g.fillStyle='#18202a';g.fillRect(0,0,canvas.width,canvas.height);g.fillStyle='#eee';g.font='17px monospace';g.fillText('AB-03: hero / front follower / walking follower / rear follower (same world scale)',18,28);
  Math.random=()=>{throw Error('render RNG')};
  try{let row=0;for(const def of Object.values(COMPANIONS)){
    const actor=makeCompanion(def.id,0,0),v=companionVisual(actor),frames=artFrameList(artNormalizeRole(v.sprite,0,'front'),artRuntime());
    const top=0,foot=86;ctx.clearRect(0,0,1152,768);ctx.fillStyle='#18202a';ctx.fillRect(0,0,1100,120);
    ctx.fillStyle='#eee';ctx.font='16px monospace';ctx.fillText(def.name,18,top+24);
    ctx.strokeStyle='#4b606a';ctx.beginPath();ctx.moveTo(220,foot);ctx.lineTo(720,foot);ctx.stroke();
    drawSpriteAnchored('knight',260,foot,2,0,'front');
    for(const [x,frame,dir] of [[380,0,'front'],[500,1,'front'],[620,0,'back']])drawSpriteAnchored(v.sprite,x,foot,v.scale,frame,dir);
    const heights=frames.map(f=>artBounds(f).height/ART_DENSITY*v.scale),hero=spriteDimensions('knight').height*2;
    rows.push({id:def.id,sourceUnionHeight:v.size.height,scale:v.scale,unionHeight:v.size.height*v.scale,heroUnionHeight:hero,ratio:v.size.height*v.scale/hero,authoredFrameCount:frames.length,minPoseHeight:Math.min(...heights),maxPoseHeight:Math.max(...heights)});
    ctx.fillStyle='#eee';ctx.fillText(`24 / ${hero}px union`,780,top+35);ctx.fillText(`scale ${v.scale.toFixed(3)}`,780,top+60);g.drawImage(ctx.canvas,0,0,1100,120,0,60+row*120,1100,120);row++;
   }}finally{render();stopMotionAnimation();}
   return {rows,sheet:canvas.toDataURL()};
 });
 for(const r of measurements.rows)assert.equal(r.ratio,.5);
 if(!mobile)fs.writeFileSync(path.join(shots,'companion-scale-sheet.png'),Buffer.from(measurements.sheet.split(',')[1],'base64'));
 delete measurements.sheet;
 }
 results.push({mobile,stage,captures,town:JSON.parse(town),measurements});await c.close();
 }
 for(const mobile of [false,true]){const a=results.find(r=>r.mobile===mobile&&r.stage==='before'),b=results.find(r=>r.mobile===mobile&&r.stage==='after');assert.deepEqual(a.captures,b.captures);assert.deepEqual(a.town,b.town);}
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 fs.writeFileSync(path.join(__dirname,'browser.json'),JSON.stringify({browser:browser.version(),measurements:results.find(r=>r.stage==='after').measurements.rows,desktopTouchDurableParity:true,errors,external,transport:'restricted loopback HTTP; offline after bootstrap; seeded and paused captures, touch viewport emulation, not native file:// or physical mobile',nativeGR09:'unverified'},null,2)+'\n');console.log('AB03_BROWSER_OK 11 measured roles; desktop/touch before-after durable state matches');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;});
