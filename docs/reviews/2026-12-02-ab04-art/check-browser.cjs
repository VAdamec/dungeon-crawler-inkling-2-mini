const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('/opt/homebrew/lib/node_modules/playwright');
(async()=>{
 const root=path.resolve(__dirname,'../../..'),prefix='docs/previews/2026-12-02-bosses/ab04-v1/',allowed=new Set(['js/art-runtime.js','js/sprites.js',...['index.html','preview.js','data.js'].map(x=>prefix+x)]);
 const collection=JSON.parse(fs.readFileSync(path.join(root,prefix,'manifest.json')));for(const a of collection.assets)allowed.add(prefix+a.sheet);
 const server=http.createServer((req,res)=>{const name=req.url.split('?')[0].slice(1);if(!allowed.has(name)){res.writeHead(404);res.end();return;}const f=path.join(root,name);res.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html':f.endsWith('.png')?'image/png':'text/javascript'});res.end(fs.readFileSync(f));});
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok);});
 const base='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({channel:'chrome',headless:true}),errors=[],external=[],results=[];
 const shots=path.join(__dirname,'screenshots');fs.mkdirSync(shots,{recursive:true});
 try{
 for(const mobile of [false,true]){
  const c=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1100},isMobile:mobile,hasTouch:mobile});await c.route('**/favicon.ico',r=>r.fulfill({status:204,body:''}));const p=await c.newPage();
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});p.on('requestfailed',r=>errors.push('failed '+r.url()));p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});
  await p.goto(base+'/'+prefix+'index.html');await p.waitForFunction(()=>window.ab04Review);await c.setOffline(true);
  const probe=await p.evaluate(()=>{
   Math.random=()=>{throw Error('preview RNG')};const before=JSON.stringify(AB04_ART),out=[];
   for(const boss of ['medusa','darkWizard','golem'])for(const direction of ['front','back','left','right'])for(const pose of ['idle','walk','cast','defeat'])for(const view of ['arena','lineup','intro','defeat']){
    const o={boss,direction,pose,view,effects:true,guides:true};for(let tick=0;tick<4;tick++){const r=ab04Review.render(o,tick);if(!Number.isFinite(r.width)||r.height<=0)throw Error('geometry');}out.push({boss,direction,pose,view});
   }
   if(JSON.stringify(AB04_ART)!==before)throw Error('manifest mutated');
   return {renderedStates:out.length*4,manifestUnchanged:true,noRng:true,overflow:document.documentElement.scrollWidth>innerWidth};
  });assert.equal(probe.overflow,false);
  await p.selectOption('#boss','golem');await p.selectOption('#view','lineup');
  const before=await p.evaluate(()=>ab04Tick);await p.click('#step');assert.equal(await p.evaluate(()=>ab04Tick),before+1);
  await p.click('#play');await p.waitForTimeout(420);assert.equal(await p.getAttribute('#play','aria-pressed'),'true');assert.ok(await p.evaluate(()=>ab04Tick)>before+1);await p.click('#play');assert.equal(await p.getAttribute('#play','aria-pressed'),'false');
  if(!mobile)for(const boss of ['medusa','darkWizard','golem'])for(const view of ['arena','lineup','intro','defeat']){
   await p.selectOption('#boss',boss);await p.selectOption('#view',view);await p.selectOption('#pose',view==='defeat'?'defeat':'idle');await p.uncheck('#guides');
   fs.writeFileSync(path.join(shots,`${boss}-${view}.png`),Buffer.from((await p.locator('#scene').evaluate(c=>c.toDataURL())).split(',')[1],'base64'));
  }
  if(!mobile){
   const images=['medusa','darkWizard','golem'].map(id=>({id,data:'data:image/png;base64,'+fs.readFileSync(path.join(shots,id+'-arena.png')).toString('base64')}));
   const overview=await p.evaluate(async files=>{const out=document.createElement('canvas');out.width=1152;out.height=310;const g=out.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#111b24';g.fillRect(0,0,out.width,out.height);for(let n=0;n<files.length;n++){const image=new Image();image.src=files[n].data;await image.decode();g.drawImage(image,160,180,820,540,n*384,48,384,253);g.fillStyle='#e3ca94';g.font='20px Georgia';g.textAlign='center';g.fillText(files[n].id==='darkWizard'?'Dark Wizard':files[n].id==='medusa'?'Medusa':'Golem',n*384+192,31);}return out.toDataURL();},images);
   fs.writeFileSync(path.join(shots,'boss-overview.png'),Buffer.from(overview.split(',')[1],'base64'));
  }
  await p.selectOption('#boss','medusa');await p.selectOption('#view','arena');await p.screenshot({path:path.join(shots,mobile?'page-touch.png':'page-desktop.png'),fullPage:true});
  results.push({mobile,...probe,stepAndPlayPause:true});await c.close();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 fs.writeFileSync(path.join(__dirname,'browser.json'),JSON.stringify({browser:browser.version(),results,errors,external,transport:'restricted loopback HTTP; offline after bootstrap; desktop/touch viewport emulation, not native file:// or physical mobile',nativeGR09:'unverified'},null,2)+'\n');console.log('AB04_BROWSER_OK 1536 rendered states; desktop/touch controls; no errors, overflow or external requests');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;});
