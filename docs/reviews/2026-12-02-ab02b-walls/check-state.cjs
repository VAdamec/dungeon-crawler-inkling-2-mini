const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
function probe(root,seed,kind){
 const prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0];
 const make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})',{filename:__filename})(require,path.join(root,'tests'));
 const g=make(seed,true,'dungeon');g.run('enterFloor(2,false,true);state.player.hp=37;state.player.mp=7;state.townScrolls=2;state.gold=293;state.activeTime=20;state.retreatReadyAt=0;');
 g.run(kind==='scroll'?'useTownScroll()':kind==='cheat'?'teleportTown()':"state.pause={kind:'retreat'};confirmRetreat()");
 const snapshot=()=>g.run("serializeSaveData(state,{createdAt:'2026-12-02T12:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false})");
 const arrival=snapshot();
 if(kind==='retreat')g.run('state.player.x=state.townGate.x;state.player.y=state.townGate.y;pickup()');else g.key('j');
 return {arrival:JSON.parse(arrival),returned:JSON.parse(snapshot()),nextRng:g.json('Array.from({length:8},()=>Math.random())')};
}
const rows=[];for(const seed of [42,713,20261202])for(const kind of ['scroll','cheat','retreat']){
 const before=probe('/tmp/dungeon-ab02b-before',seed,kind),after=probe(path.resolve(__dirname,'../../..'),seed,kind);
 assert.deepEqual(after,before);rows.push({seed,kind,fullDurableArrivalAndReturn:true,next8RngMatch:true});
}
fs.writeFileSync(path.join(__dirname,'state-comparison.json'),JSON.stringify({rows,nativeGR09:'unverified',scope:'Three seeds × scroll/debug/retreat before/after; exact DTO and next RNG equality. Normal rendering enabled; complete DTO and next RNG are compared, and visual inspection is separate.'},null,2)+'\n');console.log('AB02B_STATE_9_MATCH');
