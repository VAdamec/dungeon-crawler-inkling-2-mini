// Same-seed old/new generation parity; the explicit saved profile selects rules.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../../..'),before='/tmp/dungeon-schedule-before',prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0],sha=v=>crypto.createHash('sha256').update(JSON.stringify(v)).digest('hex');
function make(base,profile){const factory=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(base,'tests')),g=factory(713,true,'town',false,null,null);g.run(`state.campaignId=${JSON.stringify(profile)};render=()=>{};draw=()=>{};playSound=()=>{};`);return g;}
const rows=[];
for(const profile of ['legacy-2.1','milestones-20-v1']){
 const a=make(before,profile),b=make(root,profile);
 for(let depth=1;depth<=100;depth++){
  const get=g=>{g.run(`enterFloor(${depth},false,true);clearBossIntro()`);return g.json('({floor:{...state.floors[state.depth],visited:[...state.visited]},monsters:state.monsters,nextRng:Array.from({length:4},()=>Math.random())})');};
  const old=get(a),now=get(b);assert.deepEqual(now,old,profile+':'+depth);rows.push({profile,depth,exactFloorEncounterNextRng:true,sha256:sha(now)});
 }
}
fs.writeFileSync(path.join(__dirname,'compatibility.json'),JSON.stringify({seed:713,rows,scope:'200 old/new generated floors/encounters and subsequent RNG values, explicit saved profiles; not human balance',nativeGR09:'unverified'},null,2)+'\n');console.log('SCHEDULE_COMPATIBILITY_OK 200 old/new floor and next-RNG matches');
