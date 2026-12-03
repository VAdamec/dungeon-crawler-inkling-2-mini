// Isolated before/after model verification; no repository runtime mutation.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../../..'),before='/tmp/dungeon-ab05b1-before',gold=path.join(root,'docs/reviews/2026-12-02-ab05a-compatibility'),manifest=JSON.parse(fs.readFileSync(path.join(gold,'fixture-manifest.json')));
const prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0];
function make(base,seed=20261202){const factory=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(base,'tests'));const g=factory(seed);g.run('render=()=>{};draw=()=>{};playSound=()=>{};');return g;}
const old=make(before),now=make(root),rows=[];
for(let depth=1;depth<=100;depth++){
 const get=g=>{g.run(`enterFloor(${depth},false,true);clearBossIntro();`);return g.json('({floor:{...state.floors[state.depth],visited:[...state.visited]},monsters:state.monsters,nextRng:Array.from({length:4},()=>Math.random())})');};const a=get(old),b=get(now);assert.deepEqual(b,a,'generation '+depth);assert.equal(now.run('state.campaignId'),'legacy-2.1');rows.push({depth,exactFloorEncounterNextRng:true,sha256:crypto.createHash('sha256').update(JSON.stringify(b)).digest('hex')});
}
const migrated=[];
for(const f of manifest.fixtures){const dto=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(gold,f.file))));now.run('window.b1=JSON.parse('+JSON.stringify(JSON.stringify(dto))+')');const expected=structuredClone(dto);expected.formatVersion=2;expected.run.campaignId='legacy-2.1';expected.run.petrification={frozenUntil:0,protectedUntil:0};
 const value=now.json(`captureSaveData(hydrateSaveData(window.b1),${JSON.stringify(manifest.context)})`);assert.deepEqual(value,expected,f.id);now.run('window.b1=JSON.parse('+JSON.stringify(JSON.stringify(value))+')');assert.deepEqual(now.json(`captureSaveData(hydrateSaveData(window.b1),${JSON.stringify(manifest.context)})`),value,f.id+' v2 reload');migrated.push({id:f.id,v1ToV2ExactDurable:true,v2ReloadExact:true});}
fs.writeFileSync(path.join(__dirname,'model.json'),JSON.stringify({generation:{seed:20261202,rows,scope:'same supplied RNG stream, rendering stubbed; no RNG persistence promise'},migrated,nativeGR09:'unverified'},null,2)+'\n');console.log('AB05B1_MODEL_OK 100 before/after fresh floors+next-RNG; 71 v1→v2→v2 exact durable round trips');
