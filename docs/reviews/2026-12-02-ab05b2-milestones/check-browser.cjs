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
  const unavailable=JSON.parse(fs.readFileSync(path.join(__dirname,'candidate-wire-v2.json')));
  await choose(p,'#loadGameButton',JSON.stringify(unavailable)+' '.repeat(70000),'trusted-legacy-2.1.json');await p.waitForFunction(()=>document.getElementById('saveLoadStatus').textContent.includes('campaign is not available'));assert.equal(await p.isDisabled('#confirmSaveLoad'),true);
  await p.screenshot({path:path.join(shots,(mobile?'touch':'desktop')+'-unavailable.png')});await p.keyboard.press('Escape');assert.deepEqual(await snapshot(p),expected);
  const fresh=await browser.newContext(options),q=await pageFor(fresh);await choose(q,'#launchLoadGame',saved,'portable-v2.json');await q.waitForFunction(()=>!document.getElementById('confirmSaveLoad').disabled);assert.match(await q.textContent('#saveLoadPreview'),/Legacy campaign · Save format 2/);await q.click('#confirmSaveLoad');await q.waitForFunction(()=>state.started&&!state.loadSession&&state.depth===2&&Object.keys(state.floors).length===15);assert.deepEqual(await snapshot(q),expected,'fresh context v2 file load');
  results.push({mobile,initialV2Download:true,v1PreviewCancelExact:true,v1Confirmed15FloorLoadExact:true,v2DownloadExact:true,wellFormedCandidateCooperativeRefused:true,filenameIgnored:true,freshContextV2LoadExact:true});await fresh.close();await c.close();
 }
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 fs.writeFileSync(path.join(__dirname,'browser.json'),JSON.stringify({browser:browser.version(),results,errors,external,transport:'restricted loopback HTTP; offline after bootstrap; actual Blob downloads/FileReader/automated file-input uploads; desktop/touch emulation, not native file://, OS chooser or physical mobile',nativeGR09:'unverified'},null,2)+'\n');console.log('AB05B2_BROWSER_OK desktop/touch real v2 downloads, v1 cancel/confirm, 15-floor migration, unavailable cooperative import, fresh-context v2 load');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;});
