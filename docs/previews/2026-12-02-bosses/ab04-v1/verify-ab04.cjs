const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {decodePNG,bounds}=require('../../2026-11-25-0x72/prepare-knight.cjs');
const dir=__dirname,collection=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'))),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
test('AB-04 manifest is preview-only with exactly three bosses and three status families',()=>{
 assert.equal(collection.runtimeIntegration,false);assert.equal(collection.nativeGR09,'unverified');assert.deepEqual(collection.assets.map(a=>a.id),['medusa','darkWizard','golem','petrifiedHero','freezeAura','magicDissipation']);assert.equal(collection.assets.reduce((n,a)=>n+a.frames.length,0),84);assert.equal(collection.aliases.wizard,'darkWizard');assert.deepEqual(collection.aliases.golemRubble,{asset:'golem',pose:'defeat'});
});
test('AB-04 sources and sheets have verified hashes and real empty alpha margins',()=>{
 for(const a of collection.assets){
  const source=fs.readFileSync(path.join(dir,a.id,a.sourceFile)),sheet=fs.readFileSync(path.join(dir,a.sheet)),image=decodePNG(sheet);assert.equal(a.generator,'built-in image_gen');assert.ok(fs.existsSync(path.join(dir,a.id,a.promptFile)));for(const r of a.references)assert.equal(hash(fs.readFileSync(path.join(dir,r.file))),r.sha256);assert.equal(hash(source),a.sourceSHA256,a.id);assert.equal(hash(sheet),a.sheetSHA256,a.id);assert.deepEqual([image.w,image.h],a.sheetSize);
  for(const f of a.frames){const frame=decodePNG(fs.readFileSync(path.join(dir,a.id,f.file)));assert.equal(hash(frame.data),f.rgbaSHA256,a.id+f.file);assert.deepEqual(bounds(frame.data,frame.w,frame.h),f.bounds);assert.deepEqual(f.anchor,a.anchor);assert.ok(f.bounds.x>=3&&f.bounds.y>=3&&f.bounds.x+f.bounds.width<=frame.w-3&&f.bounds.y+f.bounds.height<=frame.h-3,a.id+f.file);
   for(let y=0;y<frame.h;y++)for(let x=0;x<frame.w;x++){const i=(y*frame.w+x)*4,j=((f.crop[1]+y)*image.w+f.crop[0]+x)*4;assert.equal(frame.data.readUInt32BE(i),image.data.readUInt32BE(j),'sheet/frame parity');if(x<3||y<3||x>=frame.w-3||y>=frame.h-3)assert.equal(frame.data[i+3],0,'transparent padding');}
  }
 }
});
test('AB-04 boss direction/pose matrix has unique walk, cast and defeat artwork',()=>{
 for(const a of collection.assets.filter(a=>a.kind==='boss')){
  assert.equal(a.frames.length,24);assert.equal(a.density,2);
  for(const direction of ['front','back','left','right']){const f=a.frames.filter(f=>f.direction===direction);assert.deepEqual(f.map(f=>f.pose),['idle','walk-a','walk-pass','walk-b','cast','defeat']);assert.equal(new Set(f.slice(0,4).map(f=>f.rgbaSHA256)).size,4,a.id+' authored walk frames');assert.notEqual(f[4].rgbaSHA256,f[0].rgbaSHA256);assert.notEqual(f[5].rgbaSHA256,f[0].rgbaSHA256);}
  for(const sequence of Object.values(a.sequences))for(const frame of sequence)assert.ok(a.frames.some(f=>f.frame===frame));
 }
});
test('AB-04 export preserves one proportional scale and fixed feet rather than fitting each pose',()=>{
 for(const a of collection.assets){assert.ok(a.sharedScale>0);for(const f of a.frames){assert.deepEqual(f.anchor,a.anchor);if(a.kind!=='effect'){assert.equal(f.sourceAnchor[1],f.sourceBounds.y+f.sourceBounds.height);assert.equal(f.bounds.y+f.bounds.height,a.anchor[1]);}assert.ok(f.sourceBounds.x>0&&f.sourceBounds.y>0);}}
});
test('AB-04 Golem fits the current dragon envelope and the statue fits hero height',()=>{
 const g=collection.assets.find(a=>a.id==='golem'),p=collection.assets.find(a=>a.id==='petrifiedHero');const gh=g.union.height/g.density*g.worldScale,gw=g.union.width/g.density*g.worldScale;
 assert.ok(gh>=100&&gh<=110,'Golem near dragon 108 world px high');assert.ok(gw<=124,'dragon-comparable width');assert.equal(p.union.height/p.density*p.worldScale,48);assert.equal(p.frames.length,4);
 const defeated=g.frames.filter(f=>f.pose==='defeat'),idle=g.frames.filter(f=>f.pose==='idle');for(let i=0;i<4;i++)assert.ok(defeated[i].bounds.height<idle[i].bounds.height*.65,'collapsed Golem lower than standing');
});
test('AB-04 effect sequences change over four frames and do not include hidden gameplay state',()=>{
 for(const a of collection.assets.filter(a=>a.kind==='effect')){assert.deepEqual(a.sequences.effect,[0,1,2,3]);assert.equal(new Set(a.frames.map(f=>f.rgbaSHA256)).size,4);assert.ok(a.frames.every(f=>f.direction==='none'));}
 const html=fs.readFileSync(path.join(dir,'index.html'),'utf8'),js=fs.readFileSync(path.join(dir,'preview.js'),'utf8');assert.ok(!html.includes('js/game.js'));assert.ok(!/\b(fetch|localStorage|sessionStorage|setInterval)\s*\(/.test(js));assert.ok(!js.includes('Math.random'));
});
